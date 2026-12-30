import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Download, Command } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Magnetic } from './MagneticButton';

interface HeroProps {
  onOpenCommand: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ onOpenCommand }: HeroProps) {
  const { scrollY } = useScroll();
  const contentY = useTransform(scrollY, [0, 560], [0, 64]);
  const contentOpacity = useTransform(scrollY, [0, 480], [1, 0.18]);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-between px-5 pt-28 pb-10 sm:px-8 sm:pt-36 md:px-12 lg:px-16"
    >
      {/* Subtle monochrome top ambient wash (no purple, no grid lines) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[440px] w-[92vw] max-w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.065)_0%,rgba(255,255,255,0.015)_42%,transparent_72%)] blur-2xl"
      />

      {/* Top metadata line */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
        className="mx-auto flex w-full max-w-[1280px] items-center justify-between border-b border-zinc-800/70 pb-4 font-mono text-[11px] tracking-[0.08em] text-zinc-400 uppercase"
      >
        <span>{PROFILE.role}</span>
        <span className="hidden sm:inline">{PROFILE.location}</span>
      </motion.div>

      {/* Center Display Hero */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="mx-auto my-auto flex w-full max-w-[1280px] flex-col py-14 sm:py-16"
      >
        {/* Oversized Name — masked staggered reveal */}
        <h1 className="font-display font-bold tracking-[-0.045em] text-zinc-100 leading-[0.92] text-[clamp(3.15rem,11.2vw,9.2rem)]">
          <span className="block overflow-hidden pb-1">
            <motion.span
              className="block"
              initial={{ y: '108%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.85, delay: 0.14, ease: EASE }}
            >
              AASHISH
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-2">
            <motion.span
              className="flex flex-wrap items-baseline gap-x-4 text-zinc-300"
              initial={{ y: '108%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.85, delay: 0.24, ease: EASE }}
            >
              <span>SONI</span>
              <span
                aria-hidden="true"
                className="font-mono text-[clamp(0.8rem,1.4vw,1.1rem)] font-normal tracking-[0.06em] text-zinc-500"
              >
                /01—2026
              </span>
            </motion.span>
          </span>
        </h1>

        {/* Kinetic tagline with interactive hover highlights on key words */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.42, ease: EASE }}
          className="mt-8 max-w-[720px] font-display text-[clamp(1.25rem,2.6vw,2.15rem)] font-normal leading-[1.28] tracking-[-0.025em] text-zinc-400"
        >
          Building <span className="hero-word cursor-default">fast</span>{' '}
          <span className="hero-word cursor-default">web experiences</span> and{' '}
          <span className="hero-word cursor-default">intelligent tools</span> — from resilient
          full-stack systems to clean, tactile interfaces.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.56, ease: EASE }}
          className="mt-10 flex flex-wrap items-center gap-3.5 sm:gap-4"
        >
          <Magnetic strength={0.18}>
            <a
              id="hero-view-work-btn"
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-zinc-100 px-6 py-3 text-sm font-medium text-zinc-950 transition-all duration-300 hover:bg-white hover:shadow-[0_0_28px_rgba(255,255,255,0.2)]"
            >
              <span>View Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </Magnetic>

          <Magnetic strength={0.18}>
            <a
              id="hero-download-resume-btn"
              href={PROFILE.resumeUrl}
              download="Aashish-Soni-Resume.pdf"
              className="group inline-flex items-center gap-2 rounded-full border border-zinc-700/90 bg-zinc-900/50 px-6 py-3 text-sm font-medium text-zinc-100 backdrop-blur-sm transition-all duration-300 hover:border-zinc-400 hover:bg-zinc-900"
            >
              <Download className="h-4 w-4 text-zinc-400 transition-transform duration-300 group-hover:translate-y-0.5 group-hover:text-zinc-100" />
              <span>Download Resume</span>
            </a>
          </Magnetic>

          <button
            id="hero-command-hint"
            type="button"
            onClick={onOpenCommand}
            className="hidden items-center gap-2 rounded-full px-3.5 py-2.5 font-mono text-xs text-zinc-500 transition-colors hover:text-zinc-200 md:inline-flex"
          >
            <span>Press</span>
            <kbd className="inline-flex items-center gap-0.5 rounded border border-zinc-800 bg-zinc-900/90 px-1.5 py-0.5 text-[10px] text-zinc-300">
              <Command className="h-2.5 w-2.5" />K
            </kbd>
            <span>to navigate</span>
          </button>
        </motion.div>
      </motion.div>

      {/* Bottom baseline bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.72, ease: EASE }}
        className="mx-auto flex w-full max-w-[1280px] items-end justify-between border-t border-zinc-800/70 pt-4 font-mono text-[11px] text-zinc-500"
      >
        <div className="flex items-center gap-6">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-200"
          >
            GitHub ↗
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="hidden transition-colors hover:text-zinc-200 sm:inline"
          >
            {PROFILE.email}
          </a>
        </div>

        <a
          href="#about"
          aria-label="Scroll to About section"
          className="group flex items-center gap-2.5 text-zinc-400 transition-colors hover:text-zinc-100"
        >
          <span className="tracking-[0.08em] uppercase">Scroll</span>
          <span className="relative h-6 w-[1px] overflow-hidden bg-zinc-800">
            <motion.span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-3 bg-zinc-200"
              animate={{ y: [-12, 24] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </span>
        </a>
      </motion.div>
    </section>
  );
}
