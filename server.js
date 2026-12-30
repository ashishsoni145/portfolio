import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';
import { initializeApp, applicationDefault, getApps } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load Firebase project & database configuration safely
const firebaseConfigPath = path.join(__dirname, 'firebase-applet-config.json');
let firebaseConfig = {};
if (fs.existsSync(firebaseConfigPath)) {
  try {
    firebaseConfig = JSON.parse(fs.readFileSync(firebaseConfigPath, 'utf8'));
  } catch (err) {
    console.error('Failed to parse firebase-applet-config.json:', err.message);
  }
}

const projectId = process.env.GOOGLE_CLOUD_PROJECT || firebaseConfig.projectId;
const databaseId = process.env.FIRESTORE_DATABASE_ID || firebaseConfig.firestoreDatabaseId || 'portfolio-db';

let db = null;
try {
  const adminApp =
    getApps().length > 0
      ? getApps()[0]
      : initializeApp({
          projectId,
          credential: applicationDefault(),
        });
  db = getFirestore(adminApp, databaseId);
} catch (err) {
  console.warn('Firestore Admin initialization deferred:', err.message);
}

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '32kb' }));

// Minimal security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Lightweight in-memory rate limiter for contact submissions (5 requests / 10 min per IP)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map();

function isRateLimited(ipKey) {
  const now = Date.now();
  const entry = rateBuckets.get(ipKey) || [];
  const fresh = entry.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (fresh.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ipKey, fresh);
    return true;
  }
  fresh.push(now);
  rateBuckets.set(ipKey, fresh);
  // Periodic pruning
  if (rateBuckets.size > 1000) {
    for (const [k, v] of rateBuckets.entries()) {
      if (v.every((ts) => now - ts >= RATE_WINDOW_MS)) {
        rateBuckets.delete(k);
      }
    }
  }
  return false;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function escapeTelegramHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function sendTelegramNotification({ name, email, subject, message, messageId, createdAt }) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return 'not_configured';
  }

  const lines = [
    '<b>New Portfolio Inquiry</b>',
    '',
    `<b>Name:</b> ${escapeTelegramHtml(name)}`,
    `<b>Email:</b> ${escapeTelegramHtml(email)}`,
    subject ? `<b>Subject:</b> ${escapeTelegramHtml(subject)}` : null,
    '',
    escapeTelegramHtml(message),
    '',
    `<i>Ref: ${escapeTelegramHtml(messageId)} · ${escapeTelegramHtml(createdAt)}</i>`,
  ].filter((line) => line !== null);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);
  try {
    const resp = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: lines.join('\n'),
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
      signal: controller.signal,
    });
    if (!resp.ok) {
      const detail = await resp.text().catch(() => '');
      console.error('Telegram API error:', resp.status, detail.slice(0, 200));
      return 'failed';
    }
    return 'sent';
  } catch (err) {
    console.error('Telegram notification failed:', err.message);
    return 'failed';
  } finally {
    clearTimeout(timeout);
  }
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    firestoreReady: Boolean(db),
    telegramConfigured: Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID),
  });
});

app.post('/api/contact', async (req, res) => {
  const body = req.body && typeof req.body === 'object' ? req.body : {};

  // Silent honeypot filter for automated bots
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return res.status(200).json({ ok: true, id: 'accepted' });
  }

  const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
  const ipHash = crypto.createHash('sha256').update(clientIp).digest('hex').slice(0, 16);

  if (isRateLimited(ipHash)) {
    return res.status(429).json({
      ok: false,
      error: 'Too many messages sent recently. Please wait a few minutes or email me directly.',
    });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 100) {
    return res.status(400).json({ ok: false, error: 'Please enter your name (2–100 characters).' });
  }
  if (!EMAIL_RE.test(email) || email.length > 160) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  }
  if (subject.length > 140) {
    return res.status(400).json({ ok: false, error: 'Subject must be 140 characters or fewer.' });
  }
  if (message.length < 10 || message.length > 3000) {
    return res.status(400).json({
      ok: false,
      error: 'Please write a short message between 10 and 3000 characters.',
    });
  }

  if (!db) {
    return res.status(503).json({
      ok: false,
      error: 'Message delivery is temporarily unavailable. Please email aashishsonimain@gmail.com directly.',
    });
  }

  const createdAt = new Date().toISOString();
  const docRef = db.collection('contact_messages').doc();

  try {
    await docRef.set({
      name,
      email,
      subject,
      message,
      source: 'portfolio_web',
      telegramStatus: 'not_configured',
      createdAt,
      serverTimestamp: FieldValue.serverTimestamp(),
    });

    const telegramStatus = await sendTelegramNotification({
      name,
      email,
      subject,
      message,
      messageId: docRef.id,
      createdAt,
    });

    if (telegramStatus !== 'not_configured') {
      await docRef.update({ telegramStatus }).catch((err) => {
        console.warn('Could not update telegramStatus:', err.message);
      });
    }

    return res.status(201).json({
      ok: true,
      id: docRef.id,
      notified: telegramStatus === 'sent',
    });
  } catch (err) {
    console.error('Contact submission error:', err.message);
    return res.status(500).json({
      ok: false,
      error: 'Could not send your message right now. Please try emailing aashishsonimain@gmail.com.',
    });
  }
});

// Serve built Vite SPA
const distDir = path.join(__dirname, 'dist');
if (fs.existsSync(distDir)) {
  app.use(
    express.static(distDir, {
      maxAge: '1h',
      setHeaders(res, filePath) {
        if (filePath.endsWith('.html')) {
          res.setHeader('Cache-Control', 'no-cache');
        } else if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        }
      },
    })
  );

  app.get('*', (req, res) => {
    if (req.path.startsWith('/api/')) {
      return res.status(404).json({ ok: false, error: 'Not found' });
    }
    res.sendFile(path.join(distDir, 'index.html'));
  });
} else {
  app.get('/', (_req, res) => {
    res.status(200).send('Build output missing. Run `npm run build` first.');
  });
}

const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

app.listen(PORT, HOST, () => {
  console.log(`Portfolio server running at http://localhost:${PORT}`);
});
