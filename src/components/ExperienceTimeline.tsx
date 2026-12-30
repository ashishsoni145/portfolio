import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { TIMELINE } from '../data/experience';

const EASE = [0.22, 1, 0.36, 1] as const;

export function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 60%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  return (
    <section id="experience" className="relative px-5 py-24 sm:px-8 sm:py-32 md:px-12 lg:px-16">
      <div className="mx-auto max-w-[1280px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="mb-14 flex flex-col justify-between gap-4 border-b border-zinc-800/70 pb-6 sm:flex-row sm:items-end"
        >
          <div>
            <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase">
              03 / Journey
            </span>
            <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold tracking-[-0.035em] text-zinc-100 leading-[1.05]">
              Experience &amp; Education.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
            Timeline entries live in <code className="font-mono text-xs text-zinc-300">src/data/experience.ts</code> for quick editing.
          </p>
        </motion.div>

        {/* Timeline Wrapper */}
        <div ref={containerRef} className="relative mx-auto max-w-[920px] pl-8 sm:pl-12">
          {/* Static background rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-[1px] bg-zinc-800/90 sm:left-[9px]"
          />

          {/* Scroll-triggered progress fill line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY, transformOrigin: 'top center' }}
            className="absolute top-2 bottom-2 left-[7px] w-[1px] bg-zinc-100 shadow-[0_0_12px_rgba(255,255,255,0.45)] sm:left-[9px]"
          />

          <div className="space-y-10 sm:space-y-12">
            {TIMELINE.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.06, ease: EASE }}
                className="relative"
              >
                {/* Rail node */}
                <span
                  aria-hidden="true"
                  className="absolute top-2 -left-8 flex h-[15px] w-[15px] items-center justify-center rounded-full border border-zinc-600 bg-[#09090b] sm:-left-12 sm:h-[19px] sm:w-[19px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-200" />
                </span>

                <div className="obsidian-card rounded-2xl p-5 sm:p-7">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-zinc-300 uppercase">
                        {item.type}
                      </span>
                      <span className="font-mono text-xs text-zinc-500">{item.location}</span>
                    </div>
                    <span className="font-mono text-xs text-zinc-300">{item.period}</span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-zinc-100 sm:text-2xl">
                    {item.role}
                  </h3>
                  <div className="mt-0.5 text-sm font-medium text-zinc-400">
                    {item.organization}
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-zinc-400">{item.description}</p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-zinc-800/90 bg-zinc-900/60 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
