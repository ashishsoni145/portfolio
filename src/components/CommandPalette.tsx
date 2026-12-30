import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  Copy,
  Download,
  ArrowUpRight,
  FolderGit2,
  Compass,
  Github,
  Mail,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS, type Project } from '../data/projects';

interface CommandAction {
  id: string;
  label: string;
  hint: string;
  group: 'Navigation' | 'Projects' | 'Actions' | 'Links';
  icon: typeof Compass;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
  onSelectProject: (project: Project) => void;
}

export function CommandPalette({
  open,
  onClose,
  onCopyEmail,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const jumpTo = (selector: string) => {
      onClose();
      window.setTimeout(() => {
        document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    };

    const list: CommandAction[] = [
      { id: 'nav-home', label: 'Go to Home', hint: 'Section', group: 'Navigation', icon: Compass, run: () => jumpTo('#home') },
      { id: 'nav-about', label: 'Go to About & Stack', hint: '01', group: 'Navigation', icon: Compass, run: () => jumpTo('#about') },
      { id: 'nav-projects', label: 'Go to Featured Projects', hint: '02', group: 'Navigation', icon: Compass, run: () => jumpTo('#projects') },
      { id: 'nav-exp', label: 'Go to Experience & Education', hint: '03', group: 'Navigation', icon: Compass, run: () => jumpTo('#experience') },
      { id: 'nav-contact', label: 'Go to Contact', hint: '04', group: 'Navigation', icon: Compass, run: () => jumpTo('#contact') },
      ...PROJECTS.map((project) => ({
        id: `proj-${project.id}`,
        label: project.title,
        hint: project.category,
        group: 'Projects' as const,
        icon: FolderGit2,
        run: () => {
          onClose();
          onSelectProject(project);
        },
      })),
      {
        id: 'act-copy-email',
        label: 'Copy Email Address',
        hint: PROFILE.email,
        group: 'Actions',
        icon: Copy,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'act-resume',
        label: 'Download Resume (PDF)',
        hint: 'resume.pdf',
        group: 'Actions',
        icon: Download,
        run: () => {
          const link = document.createElement('a');
          link.href = PROFILE.resumeUrl;
          link.download = 'Aashish-Soni-Resume.pdf';
          document.body.appendChild(link);
          link.click();
          link.remove();
          onClose();
        },
      },
      {
        id: 'lnk-github',
        label: 'Open GitHub Profile',
        hint: PROFILE.githubHandle,
        group: 'Links',
        icon: Github,
        run: () => {
          window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'lnk-mail',
        label: 'Compose Email',
        hint: 'mailto:',
        group: 'Links',
        icon: Mail,
        run: () => {
          window.location.href = `mailto:${PROFILE.email}`;
          onClose();
        },
      },
    ];
    return list;
  }, [onClose, onCopyEmail, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, filtered, activeIndex, onClose]);

  const grouped = useMemo(() => {
    const map = new Map<string, { item: CommandAction; idx: number }[]>();
    filtered.forEach((item, idx) => {
      const list = map.get(item.group) || [];
      list.push({ item, idx });
      map.set(item.group, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[110] flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-950/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[580px] overflow-hidden rounded-2xl border border-zinc-800 bg-[#0d0d10]/95 shadow-[0_24px_90px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          >
            {/* Search Header */}
            <div className="flex items-center gap-3 border-b border-zinc-800/80 px-4 py-3.5">
              <Search className="h-4 w-4 text-zinc-500" />
              <input
                ref={inputRef}
                id="command-palette-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, project, or quick action..."
                className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
              />
              <kbd className="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                ESC
              </kbd>
            </div>

            {/* Action List */}
            <div className="max-h-[360px] overflow-y-auto p-2">
              {grouped.length === 0 ? (
                <div className="px-4 py-10 text-center font-mono text-xs text-zinc-500">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                grouped.map(([group, entries]) => (
                  <div key={group} className="mb-2 last:mb-0">
                    <div className="px-3 py-1.5 font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                      {group}
                    </div>
                    {entries.map(({ item, idx }) => {
                      const Icon = item.icon;
                      const isActive = idx === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={item.run}
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                            isActive
                              ? 'bg-zinc-800/85 text-zinc-100'
                              : 'text-zinc-400 hover:bg-zinc-900'
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <Icon className="h-4 w-4 text-zinc-500" />
                            <span>{item.label}</span>
                          </span>
                          <span className="flex items-center gap-2 font-mono text-[11px] text-zinc-500">
                            <span className="hidden sm:inline">{item.hint}</span>
                            {isActive && <ArrowUpRight className="h-3.5 w-3.5 text-zinc-300" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-zinc-800/80 px-4 py-2 font-mono text-[10px] text-zinc-500">
              <span>↑↓ Navigate · ↵ Select</span>
              <span>⌘K Toggle</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
