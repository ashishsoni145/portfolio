import { useEffect, useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import {
  PROFILE,
  TECH_STACK,
  STACK_GROUPS,
  CONTRIBUTION_PATTERN,
  type StackGroup,
} from '../data/profile';

const EASE = [0.22, 1, 0.36, 1] as const;

function handleCardSpotlight(e: MouseEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
}

function LiveDelhiClock() {
  const [timeStr, setTimeStr] = useState('--:--:--');
  const [dateStr, setDateStr] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTimeStr(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: PROFILE.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now)
      );
      setDateStr(
        new Intl.DateTimeFormat('en-IN', {
          timeZone: PROFILE.timezone,
          weekday: 'short',
          day: '2-digit',
          month: 'short',
        }).format(now)
      );
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div>
      <div className="font-mono text-[clamp(2.2rem,4vw,3.1rem)] font-medium tracking-[-0.04em] text-zinc-100 tabular-nums leading-none">
        {timeStr}
      </div>
      <div className="mt-2 font-mono text-xs text-zinc-500">
        {dateStr} · {PROFILE.timezoneLabel}
      </div>
    </div>
  );
}

const cellShade = [
  'bg-zinc-900 border-zinc-800/80',
  'bg-zinc-800/90 border-zinc-700/60',
  'bg-zinc-600/80 border-zinc-500/50',
  'bg-zinc-400/90 border-zinc-300/60',
  'bg-zinc-100 border-white/80',
];

export function BentoAbout() {
  const [activeGroup, setActiveGroup] = useState<StackGroup>('All');

  const rowOne = TECH_STACK.slice(0, 10);
  const rowTwo = TECH_STACK.slice(10);

  return (
    <section id="about" className="relative px-5 py-24 sm:px-8 sm:py-32 md:px-12 lg:px-16">
      <div className="mx-auto max-w-[1280px]">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="mb-12 flex flex-col justify-between gap-4 border-b border-zinc-800/70 pb-6 sm:flex-row sm:items-end"
        >
          <div>
            <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase">
              01 / About &amp; Stack
            </span>
            <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold tracking-[-0.035em] text-zinc-100 leading-[1.05]">
              Engineering with quiet precision.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
            Focused on durable architecture, sub-second interaction latency, and clean developer
            ergonomics.
          </p>
        </motion.div>

        {/* Asymmetric 12-col Bento Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
          {/* Card 1: Punchy Bio Card (col-span-7) */}
          <motion.div
            onMouseMove={handleCardSpotlight}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="obsidian-card sheen-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 md:col-span-7"
          >
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-[0.1em] text-zinc-500 uppercase">
                Profile
              </span>
              <span className="font-mono text-[11px] text-zinc-500">01</span>
            </div>

            <div className="relative z-10 my-8">
              <p className="font-display text-xl font-medium leading-[1.35] tracking-[-0.02em] text-zinc-100 sm:text-2xl">
                {PROFILE.bioLead}
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                {PROFILE.bioBody}
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap gap-2 border-t border-zinc-800/80 pt-5">
              {['Full-Stack Web', 'App Development', 'AI Automations', 'UI Motion'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-zinc-800 bg-zinc-900/70 px-3 py-1 font-mono text-[11px] text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 2: Location & Live Local Time Clock Card (col-span-5) */}
          <motion.div
            onMouseMove={handleCardSpotlight}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
            className="obsidian-card sheen-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 md:col-span-5"
          >
            {/* Subtle orbital meridian lines SVG background */}
            <svg
              aria-hidden="true"
              viewBox="0 0 280 280"
              className="pointer-events-none absolute -right-14 -bottom-14 h-64 w-64 text-zinc-700/35"
            >
              <circle cx="140" cy="140" r="115" fill="none" stroke="currentColor" strokeWidth="1" />
              <circle
                cx="140"
                cy="140"
                r="82"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              <ellipse cx="140" cy="140" rx="115" ry="44" fill="none" stroke="currentColor" strokeWidth="1" />
              <ellipse cx="140" cy="140" rx="44" ry="115" fill="none" stroke="currentColor" strokeWidth="1" />
              <circle cx="176" cy="96" r="4" fill="#f4f4f5" />
            </svg>

            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.1em] text-zinc-500 uppercase">
                <MapPin className="h-3.5 w-3.5 text-zinc-400" />
                <span>Local Time</span>
              </div>
              <span className="font-mono text-[11px] text-zinc-500">02</span>
            </div>

            <div className="relative z-10 my-8">
              <LiveDelhiClock />
            </div>

            <div className="relative z-10 flex items-end justify-between border-t border-zinc-800/80 pt-5">
              <div>
                <div className="font-display text-lg font-medium text-zinc-100">
                  {PROFILE.location}
                </div>
                <div className="font-mono text-[11px] text-zinc-500">{PROFILE.coordinates}</div>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-zinc-400 uppercase tracking-wider">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Online
              </span>
            </div>
          </motion.div>

          {/* Card 3: Interactive Tech Stack Marquee / Pills (col-span-8) */}
          <motion.div
            onMouseMove={handleCardSpotlight}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
            className="obsidian-card sheen-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 md:col-span-8"
          >
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[11px] tracking-[0.1em] text-zinc-500 uppercase">
                Core Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
                {STACK_GROUPS.map((group) => {
                  const active = activeGroup === group;
                  return (
                    <button
                      key={group}
                      type="button"
                      onClick={() => setActiveGroup(group)}
                      className={`rounded-full border px-2.5 py-1 font-mono text-[10px] transition-all duration-200 ${
                        active
                          ? 'border-zinc-200 bg-zinc-100 text-zinc-950'
                          : 'border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200'
                      }`}
                    >
                      {group}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dual marquee rows with subtle edge fade */}
            <div className="marquee-container relative z-10 mt-8 mb-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <div className="marquee-track-left gap-2.5 pb-2.5">
                {[...rowOne, ...rowOne].map((item, idx) => {
                  const highlighted = activeGroup === 'All' || activeGroup === item.group;
                  return (
                    <span
                      key={`${item.name}-${idx}`}
                      className={`mr-2.5 inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs whitespace-nowrap transition-all duration-300 ${
                        highlighted
                          ? 'border-zinc-700/90 bg-zinc-900/90 text-zinc-100 hover:border-zinc-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.12)]'
                          : 'border-zinc-900 bg-zinc-950/60 text-zinc-600 opacity-50'
                      }`}
                    >
                      <span
                        className={`h-1 w-1 rounded-full ${
                          highlighted ? 'bg-zinc-300' : 'bg-zinc-700'
                        }`}
                      />
                      {item.name}
                    </span>
                  );
                })}
              </div>

              <div className="marquee-track-right gap-2.5">
                {[...rowTwo, ...rowTwo].map((item, idx) => {
                  const highlighted = activeGroup === 'All' || activeGroup === item.group;
                  return (
                    <span
                      key={`${item.name}-${idx}`}
                      className={`mr-2.5 inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs whitespace-nowrap transition-all duration-300 ${
                        highlighted
                          ? 'border-zinc-700/90 bg-zinc-900/90 text-zinc-100 hover:border-zinc-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.12)]'
                          : 'border-zinc-900 bg-zinc-950/60 text-zinc-600 opacity-50'
                      }`}
                    >
                      <span
                        className={`h-1 w-1 rounded-full ${
                          highlighted ? 'bg-zinc-300' : 'bg-zinc-700'
                        }`}
                      />
                      {item.name}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between border-t border-zinc-800/80 pt-4 font-mono text-[11px] text-zinc-500">
              <span>Hover to pause · Filter to highlight domain</span>
              <span>20 tools</span>
            </div>
          </motion.div>

          {/* Card 4: Quick Coding / GitHub Highlights Card (col-span-4) */}
          <motion.div
            onMouseMove={handleCardSpotlight}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.16, ease: EASE }}
            className="obsidian-card sheen-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 md:col-span-4"
          >
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-[0.1em] text-zinc-500 uppercase">
                GitHub Pulse
              </span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open GitHub profile"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400 transition-colors hover:text-zinc-100"
              >
                <span>{PROFILE.githubHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Minimal monochrome contribution matrix */}
            <div className="relative z-10 my-6">
              <div
                aria-label="Coding activity pattern"
                className="grid grid-cols-14 gap-1"
              >
                {CONTRIBUTION_PATTERN.map((level, i) => (
                  <span
                    key={i}
                    className={`aspect-square rounded-[3px] border transition-transform duration-200 hover:scale-125 ${cellShade[level]}`}
                  />
                ))}
              </div>
              <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-zinc-500">
                <span>Shipping cadence</span>
                <span className="flex items-center gap-1">
                  Less
                  {cellShade.map((cls, i) => (
                    <span key={i} className={`inline-block h-2 w-2 rounded-[2px] border ${cls}`} />
                  ))}
                  More
                </span>
              </div>
            </div>

            {/* Compact monochrome highlights */}
            <div className="relative z-10 grid grid-cols-2 gap-3 border-t border-zinc-800/80 pt-5">
              {PROFILE.stats.slice(0, 2).map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-xl font-semibold tracking-tight text-zinc-100">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
