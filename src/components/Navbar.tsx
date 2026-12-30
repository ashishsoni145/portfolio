import { useState, useEffect } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Command } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface NavbarProps {
  onOpenCommand: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenCommand }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex flex-col items-center px-4 pt-4 sm:px-6 sm:pt-5">
        <motion.nav
          aria-label="Primary navigation"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className={`relative flex w-full max-w-[920px] items-center justify-between rounded-full border px-3 py-2 transition-all duration-300 sm:px-4 ${
            scrolled
              ? 'border-zinc-700/80 bg-zinc-950/80 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl'
              : 'border-zinc-800/80 bg-zinc-950/55 backdrop-blur-md'
          }`}
        >
          {/* Left: Monogram + subtle availability pill on desktop */}
          <div className="flex items-center gap-3">
            <a
              id="nav-home-link"
              href="#home"
              aria-label="Go to top"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-700/80 bg-zinc-900 font-display text-xs font-bold tracking-tight text-zinc-100 transition-colors hover:border-zinc-400 hover:bg-zinc-100 hover:text-zinc-950"
            >
              {PROFILE.monogram}
            </a>

            <div className="hidden items-center gap-2 rounded-full border border-zinc-800/90 bg-zinc-900/70 px-2.5 py-1 md:flex">
              <span className="status-pulse relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              <span className="font-mono text-[10px] tracking-[0.04em] text-zinc-300 whitespace-nowrap">
                {PROFILE.availability}
              </span>
            </div>
          </div>

          {/* Center: Desktop links */}
          <div className="hidden items-center gap-1 sm:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                id={`nav-${link.label.toLowerCase()}`}
                href={link.href}
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-400 transition-colors duration-200 hover:bg-zinc-800/60 hover:text-zinc-100"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right: Cmd+K trigger + mobile menu button */}
          <div className="flex items-center gap-2">
            {/* Compact pulsing availability indicator on small screens */}
            <div className="flex items-center gap-1.5 rounded-full border border-zinc-800/80 bg-zinc-900/70 px-2.5 py-1 md:hidden">
              <span className="status-pulse relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span className="font-mono text-[10px] text-zinc-300 whitespace-nowrap">Available</span>
            </div>

            <button
              id="nav-command-trigger"
              type="button"
              onClick={onOpenCommand}
              aria-label="Open command palette"
              className="flex h-8 items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900/80 px-2.5 text-xs text-zinc-400 transition-colors hover:border-zinc-600 hover:text-zinc-100"
            >
              <Command className="h-3.5 w-3.5" />
              <span className="hidden font-mono text-[10px] sm:inline">K</span>
            </button>

            <button
              id="nav-mobile-toggle"
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900/80 text-zinc-300 transition-colors hover:border-zinc-600 hover:text-zinc-100 sm:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>

          {/* Subtle scroll progress hairline along bottom edge of pill */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX, transformOrigin: '0% 50%' }}
            className="pointer-events-none absolute right-5 bottom-0 left-5 h-[1px] bg-gradient-to-r from-zinc-600 via-zinc-100 to-zinc-600 opacity-60"
          />
        </motion.nav>
      </header>

      {/* Mobile Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-zinc-950/75 backdrop-blur-md sm:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="mx-4 mt-20 overflow-hidden rounded-2xl border border-zinc-800 bg-[#0d0d10]/95 p-3 shadow-2xl"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link, idx) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-zinc-200 transition-colors hover:bg-zinc-900"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-zinc-500">0{idx + 1}</span>
                  </a>
                ))}
              </div>
              <div className="mt-3 border-t border-zinc-800/80 pt-3 px-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="status-pulse relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="font-mono text-[11px] text-zinc-400">{PROFILE.availability}</span>
                </div>
                <span className="font-mono text-[10px] text-zinc-500">{PROFILE.location}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
