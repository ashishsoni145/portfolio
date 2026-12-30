import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Copy,
  Check,
  ArrowUpRight,
  ArrowUp,
  Send,
  Github,
  Linkedin,
  Mail,
  Loader2,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Magnetic } from './MagneticButton';

interface ContactFooterProps {
  onCopyEmail: () => void;
  onNotify: (text: string, tone?: 'success' | 'error') => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ContactFooter({ onCopyEmail, onNotify }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleCopy = () => {
    onCopyEmail();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg('Please include a short message (at least 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const resp = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website,
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        const msg = data.error || 'Unable to send message right now. Please email me directly.';
        setErrorMsg(msg);
        onNotify(msg, 'error');
        return;
      }

      setSubmitted(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      onNotify('Message sent! I will reply soon.', 'success');
    } catch {
      const fallback = 'Network error while sending. Please copy my email directly.';
      setErrorMsg(fallback);
      onNotify(fallback, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer
      id="contact"
      className="relative border-t border-zinc-800/80 px-5 pt-24 pb-10 sm:px-8 sm:pt-32 md:px-12 lg:px-16"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Kinetic CTA + One-Click Copy Email */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase">
                04 / Contact
              </span>
              <h2 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.8rem)] font-bold leading-[0.98] tracking-[-0.04em] text-zinc-100">
                Let&apos;s build
                <br />
                something{' '}
                <span className="hero-word cursor-default text-zinc-400">memorable.</span>
              </h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
                Open to internships, full-stack roles, freelance builds, and collaborative AI
                automation projects. Usually replies within 24 hours.
              </p>

              {/* One-click Copy Email Button */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Magnetic strength={0.14}>
                  <button
                    id="copy-email-btn"
                    type="button"
                    onClick={handleCopy}
                    className="group inline-flex items-center gap-3 rounded-full border border-zinc-700 bg-zinc-900/80 px-5 py-3 text-sm font-medium text-zinc-100 transition-all duration-300 hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950"
                  >
                    <span className="font-mono text-xs sm:text-sm">{PROFILE.email}</span>
                    {copied ? (
                      <Check className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Copy className="h-4 w-4 text-zinc-400 transition-colors group-hover:text-zinc-950" />
                    )}
                  </button>
                </Magnetic>
              </div>
            </div>

            {/* Social Icon Links */}
            <div className="mt-12 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.2}>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950 text-zinc-400 transition-colors hover:border-zinc-400 hover:text-zinc-100"
                >
                  <Github className="h-4 w-4" />
                </a>
              </Magnetic>
              <Magnetic strength={0.2}>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950 text-zinc-400 transition-colors hover:border-zinc-400 hover:text-zinc-100"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </Magnetic>
              <Magnetic strength={0.2}>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950 text-zinc-400 transition-colors hover:border-zinc-400 hover:text-zinc-100"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </Magnetic>
              <Magnetic strength={0.2}>
                <a
                  href={PROFILE.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950 font-mono text-xs font-semibold text-zinc-400 transition-colors hover:border-zinc-400 hover:text-zinc-100"
                >
                  𝕏
                </a>
              </Magnetic>
            </div>
          </motion.div>

          {/* Right: Inline Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            className="obsidian-card rounded-2xl p-6 sm:p-8 lg:col-span-6"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="flex min-h-[340px] flex-col items-start justify-center"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                    <Check className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-zinc-100">
                    Message received.
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-400">
                    Thanks for reaching out! Your inquiry has been logged and I&apos;ll get back to
                    your inbox shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-7 inline-flex items-center gap-2 rounded-full border border-zinc-700 px-5 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-400 hover:text-white"
                  >
                    <span>Send another message</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-[11px] tracking-[0.1em] text-zinc-500 uppercase">
                      Send a Note
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500">Direct Inbox</span>
                  </div>

                  {/* Hidden honeypot input */}
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-[10px] tracking-wider text-zinc-400 uppercase"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        maxLength={100}
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-950/90 px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-zinc-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-[10px] tracking-wider text-zinc-400 uppercase"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        maxLength={160}
                        placeholder="you@domain.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-950/90 px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-zinc-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block font-mono text-[10px] tracking-wider text-zinc-400 uppercase"
                    >
                      Subject <span className="text-zinc-600">(Optional)</span>
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      maxLength={140}
                      placeholder="Project inquiry or role..."
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-950/90 px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-zinc-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-[10px] tracking-wider text-zinc-400 uppercase"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      maxLength={3000}
                      placeholder="Tell me a little about what you're building or looking for..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full resize-none rounded-xl border border-zinc-800 bg-zinc-950/90 px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-zinc-500 focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs text-zinc-300 border-l border-zinc-500 pl-3">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    id="contact-submit-btn"
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-zinc-100 px-6 py-3 text-sm font-medium text-zinc-950 transition-all duration-300 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-zinc-800/70 pt-6 font-mono text-[11px] text-zinc-500 sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} {PROFILE.displayName}. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>{PROFILE.location}</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-zinc-100"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
