import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS, type Project } from '../data/projects';

interface ProjectDrawerProps {
  project: Project | null;
  onClose: () => void;
  onNavigate: (project: Project) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectDrawer({ project, onClose, onNavigate }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const idx = PROJECTS.findIndex((p) => p.id === project.id);
        onNavigate(PROJECTS[(idx + 1) % PROJECTS.length]);
      } else if (e.key === 'ArrowLeft') {
        const idx = PROJECTS.findIndex((p) => p.id === project.id);
        onNavigate(PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose, onNavigate]);

  const currentIndex = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIndex >= 0 ? PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const nextProject =
    currentIndex >= 0 ? PROJECTS[(currentIndex + 1) % PROJECTS.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[100] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-950/80 backdrop-blur-md"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: EASE }}
            className="relative z-10 flex h-full w-full max-w-[740px] flex-col border-l border-zinc-800 bg-[#0b0b0e] shadow-[0_0_80px_rgba(0,0,0,0.85)]"
          >
            {/* Sticky Drawer Top Bar */}
            <div className="flex items-center justify-between border-b border-zinc-800/80 px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
                <span>CASE STUDY {project.index}</span>
                <span className="text-zinc-700">/</span>
                <span>{project.category}</span>
              </div>
              <button
                id="drawer-close-btn"
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7 sm:py-8">
              <div className="overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-950">
                <img
                  src={project.image}
                  alt={project.title}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>

              <div className="mt-7">
                <h2
                  id="drawer-project-title"
                  className="font-display text-3xl font-bold tracking-[-0.035em] text-zinc-100 sm:text-4xl"
                >
                  {project.title}
                </h2>
                <p className="mt-2 text-base text-zinc-400">{project.tagline}</p>

                {/* Actions */}
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-white"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/70 px-5 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-400"
                  >
                    <Github className="h-4 w-4" />
                    <span>Source Code</span>
                  </a>
                </div>
              </div>

              {/* Metadata Grid */}
              <div className="mt-8 grid grid-cols-3 gap-4 border-y border-zinc-800/80 py-5">
                <div>
                  <div className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                    Role
                  </div>
                  <div className="mt-1 text-xs font-medium text-zinc-200 sm:text-sm">
                    {project.role}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                    Year
                  </div>
                  <div className="mt-1 font-mono text-xs text-zinc-200 sm:text-sm">
                    {project.year}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                    Timeline
                  </div>
                  <div className="mt-1 font-mono text-xs text-zinc-200 sm:text-sm">
                    {project.timeline}
                  </div>
                </div>
              </div>

              {/* Outcome Metrics */}
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-4"
                  >
                    <div className="font-display text-2xl font-semibold tracking-tight text-zinc-100">
                      {metric.value}
                    </div>
                    <div className="mt-1 font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Challenge & Solution */}
              <div className="mt-8 space-y-6">
                <div>
                  <h3 className="font-mono text-[11px] tracking-[0.12em] text-zinc-500 uppercase">
                    The Challenge
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">{project.challenge}</p>
                </div>

                <div>
                  <h3 className="font-mono text-[11px] tracking-[0.12em] text-zinc-500 uppercase">
                    The Solution
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">{project.solution}</p>
                </div>

                <div>
                  <h3 className="font-mono text-[11px] tracking-[0.12em] text-zinc-500 uppercase">
                    Architecture Highlights
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {project.architecture.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
                      >
                        <span className="mt-1 font-mono text-[10px] text-zinc-500">
                          0{idx + 1}
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-[11px] tracking-[0.12em] text-zinc-500 uppercase">
                    Stack
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 font-mono text-xs text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Prev / Next Switcher */}
            {prevProject && nextProject && (
              <div className="flex items-center justify-between border-t border-zinc-800/80 bg-zinc-950/80 px-5 py-3.5 sm:px-7">
                <button
                  type="button"
                  onClick={() => onNavigate(prevProject)}
                  className="group flex items-center gap-2 text-xs text-zinc-400 transition-colors hover:text-zinc-100"
                >
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                  <span className="font-mono">{prevProject.title}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(nextProject)}
                  className="group flex items-center gap-2 text-xs text-zinc-400 transition-colors hover:text-zinc-100"
                >
                  <span className="font-mono">{nextProject.title}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
