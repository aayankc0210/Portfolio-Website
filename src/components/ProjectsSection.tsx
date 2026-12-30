import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Crosshair } from '@/components/Crosshair';
import { StatusBadge } from '@/components/StatusBadge';
import { KineticTextReveal } from '@/components/ui/kinetic-text-reveal';
import { projects } from '@/data/projects';
import { isInitialBoot } from '@/lib/bootState';

export function ProjectsSection() {
  const [coldBoot] = useState(isInitialBoot);

  return (
    <section
      id="projects"
      className="relative border-b-2 border-[var(--border-major)]"
    >
      <Crosshair position="bottom-left" />
      <Crosshair position="bottom-right" />

      {/* Section Header */}
      <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-5 border-b border-[var(--border-hairline)] bg-[#080808]/80">
        <h2 className="font-mono text-xs sm:text-sm font-semibold tracking-[0.03em] uppercase text-[var(--text-primary)]">
          <KineticTextReveal
            text="01 // PROJECTS"
            splitBy="words"
            direction="up"
            distance={12}
            stagger={0.04}
            delay={coldBoot ? 0.85 : 0.18}
            blur={false}
            maskClassName="pb-0"
          />
        </h2>
        <span className="font-mono text-[0.6875rem] tracking-[0.02em] uppercase text-[var(--text-secondary)]">
          <KineticTextReveal
            text={`[${String(projects.length).padStart(2, '0')} ENTRIES]`}
            splitBy="characters"
            direction="up"
            distance={8}
            stagger={0.018}
            delay={coldBoot ? 0.95 : 0.22}
            blur={false}
            maskClassName="pb-0"
          />
        </span>
      </div>

      {/* Hairline Architectural Thumbnail Grid */}
      {projects.length === 0 ? (
        <div className="px-5 sm:px-7 py-20 text-center bg-[var(--bg-primary)]/60">
          <p className="font-mono text-xs tracking-[0.04em] uppercase text-[var(--text-secondary)]">
            <KineticTextReveal
              text="INDEX EMPTY // AWAITING PROJECT ENTRIES"
              splitBy="words"
              direction="up"
              distance={12}
              stagger={0.04}
              delay={1.0}
              blur={false}
              maskClassName="pb-0"
            />
          </p>
        </div>
      ) : (
        <div className="overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 -mr-px -mb-px">
            {projects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: (coldBoot ? 0.9 : 0.22) + idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col justify-between border-r border-b border-[var(--border-hairline)] bg-[var(--bg-primary)]/60 hover:bg-[#0D0D0D]/85 transition-colors cursor-pointer"
              >
              <div>
                {/* Thumbnail Area */}
                <div className="block border-b border-[var(--border-hairline)] overflow-hidden">
                  {project.thumbnail ? (
                    <img
                      src={project.thumbnail}
                      alt={`${project.title} preview`}
                      className="w-full aspect-[16/9] object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-300"
                    />
                  ) : (
                    <div className="w-full aspect-[16/9] bg-[#080808] flex flex-col justify-between p-4">
                      <div className="flex items-center justify-between font-mono text-[0.625rem] tracking-[0.03em] uppercase text-[var(--text-secondary)]">
                        <span>{project.code}</span>
                        <span>{project.category}</span>
                      </div>
                      <span className="font-mono text-[0.6875rem] tracking-[0.04em] uppercase text-[var(--text-secondary)]/70">
                        PREVIEW // {project.year}
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[0.6875rem] tracking-[0.02em] uppercase text-[var(--text-secondary)]">
                      {project.code} / {project.year}
                    </span>
                    <StatusBadge status={project.status} />
                  </div>

                  {/* Stretched link makes the entire card clickable while keeping external REPO independent */}
                  <Link
                    to={`/projects/${project.id}`}
                    className="block after:absolute after:inset-0 after:z-0"
                  >
                    <h3 className="font-sans text-lg sm:text-xl font-bold tracking-[-0.02em] uppercase text-[var(--text-primary)] mb-2 group-hover:underline underline-offset-4">
                      {project.title}
                    </h3>
                  </Link>
                  <p className="font-sans text-sm text-[var(--text-secondary)] leading-relaxed">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 border border-[var(--border-hairline)] font-mono text-[0.625rem] tracking-[0.02em] uppercase text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[var(--border-hairline)]">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.02em] uppercase text-[var(--text-primary)] group-hover:underline underline-offset-4">
                    <span>READ MORE</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="relative z-10 inline-flex items-center gap-1 font-mono text-[0.6875rem] tracking-[0.02em] uppercase text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      <span>REPO</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
              </motion.article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
