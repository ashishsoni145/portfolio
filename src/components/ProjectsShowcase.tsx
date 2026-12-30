import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type Project,
  type ProjectFilter,
} from '../data/projects';

interface ProjectsShowcaseProps {
  onSelectProject: (project: Project) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const [hovered, setHovered] = useState(false);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const badgeX = useSpring(pointerX, { stiffness: 320, damping: 28 });
  const badgeY = useSpring(pointerY, { stiffness: 320, damping: 28 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set(e.clientX - rect.left);
    pointerY.set(e.clientY - rect.top);
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: EASE }}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      id={`project-card-${project.id}`}
      className="obsidian-card sheen-card group flex cursor-pointer flex-col rounded-2xl p-4 sm:p-5 focus-visible:ring-1 focus-visible:ring-zinc-200"
    >
      {/* Preview Image Frame with hover zoom + interactive floating badge */}
      <div className="relative z-10 aspect-[16/10] w-full overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-950">
        <img
          src={project.image}
          alt={`${project.title} — ${project.tagline}`}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.055]"
        />

        {/* Subtle dark vignette for depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/75 via-zinc-950/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-55"
        />

        {/* Top index & category label */}
        <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between">
          <span className="rounded-full border border-zinc-700/70 bg-zinc-950/80 px-2.5 py-1 font-mono text-[10px] tracking-wider text-zinc-200 backdrop-blur-md">
            {project.index} · {project.year}
          </span>
          <span className="rounded-full border border-zinc-700/70 bg-zinc-950/80 px-2.5 py-1 font-mono text-[10px] text-zinc-300 backdrop-blur-md">
            {project.category}
          </span>
        </div>

        {/* Cursor-tracking floating pill preview cue on desktop hover */}
        <motion.div
          aria-hidden="true"
          style={{
            x: badgeX,
            y: badgeY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          initial={false}
          animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.85 }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none absolute top-0 left-0 hidden items-center gap-1.5 rounded-full border border-zinc-200/40 bg-zinc-100 px-3.5 py-1.5 font-mono text-[11px] font-medium text-zinc-950 shadow-2xl md:flex"
        >
          <span>Case Study</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-10 mt-5 flex flex-1 flex-col px-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-zinc-100 transition-colors group-hover:text-white">
              {project.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-zinc-500">{project.tagline}</p>
          </div>
          <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900/70 text-zinc-400 transition-all duration-300 group-hover:border-zinc-300 group-hover:bg-zinc-100 group-hover:text-zinc-950">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        {/* Problem-solved summary */}
        <p className="mt-4 text-sm leading-relaxed text-zinc-400">{project.summary}</p>

        {/* Tech stack badges */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-zinc-800/90 bg-zinc-900/60 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Bottom links */}
        <div className="mt-6 flex items-center justify-between border-t border-zinc-800/80 pt-4">
          <div className="flex items-center gap-4">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-200 transition-colors hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5 text-zinc-400" />
              <span>Live Demo</span>
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-100"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Source Code</span>
            </a>
          </div>
          <span className="font-mono text-[11px] text-zinc-500 transition-colors group-hover:text-zinc-300">
            Inspect →
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsShowcase({ onSelectProject }: ProjectsShowcaseProps) {
  const [filter, setFilter] = useState<ProjectFilter>('All');

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  return (
    <section id="projects" className="relative px-5 py-24 sm:px-8 sm:py-32 md:px-12 lg:px-16">
      <div className="mx-auto max-w-[1280px]">
        {/* Header + layoutId Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="mb-12 flex flex-col justify-between gap-6 border-b border-zinc-800/70 pb-6 lg:flex-row lg:items-end"
        >
          <div>
            <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase">
              02 / Selected Work
            </span>
            <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold tracking-[-0.035em] text-zinc-100 leading-[1.05]">
              Featured Projects.
            </h2>
          </div>

          {/* Animated Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-full border border-zinc-800 bg-zinc-950/80 p-1"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  id={`filter-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(category)}
                  className={`relative rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors ${
                    active ? 'text-zinc-950' : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-zinc-100"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Project Grid */}
        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
