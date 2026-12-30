import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { StatusBadge } from '@/components/StatusBadge';
import { KineticTextReveal } from '@/components/ui/kinetic-text-reveal';
import { projects } from '@/data/projects';

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const project = projects.find((entry) => entry.id === id);

  if (!project) {
    return (
      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-primary)]/70 px-5 sm:px-7 py-20 space-y-6">
        <p className="font-mono text-xs tracking-[0.12em] uppercase text-[var(--text-secondary)]">
          404 // PROJECT ENTRY NOT FOUND
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-3.5 py-2 border border-[var(--border-hairline)] font-mono text-xs tracking-[0.08em] uppercase text-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>BACK TO PROJECTS</span>
        </Link>
      </section>
    );
  }

  return (
    <article className="border-b-2 border-[var(--border-major)]">
      {/* Top Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b-2 border-[var(--border-major)] bg-[var(--bg-primary)]/75">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.08em] uppercase text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>BACK TO PROJECTS</span>
        </Link>

        <div className="flex items-center gap-2.5 font-mono text-[0.6875rem] tracking-[0.1em] uppercase text-[var(--text-secondary)]">
          <span className="text-[var(--text-primary)] font-semibold">
            {project.code}
          </span>
          <span>{'//'}</span>
          <span>{project.category}</span>
          <span>{'//'}</span>
          <span>{project.year}</span>
        </div>
      </div>

      {/* Project Header */}
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_320px] border-b-2 border-[var(--border-major)]">
        <div className="p-4 py-8 sm:p-7 md:py-12 border-b-2 md:border-b-0 md:border-r-2 border-[var(--border-major)] bg-[var(--bg-primary)]/60 space-y-4">
          <StatusBadge status={project.status} prefix="STATUS" />
          <h1 className="font-sans text-[clamp(1.75rem,7vw,3rem)] font-extrabold leading-[1.02] tracking-[-0.03em] uppercase text-[var(--text-primary)]">
            <KineticTextReveal
              text={project.title.split(' ').slice(0, -1).join(' ')}
              splitBy="words"
              direction="up"
              distance={22}
              stagger={0.055}
              delay={0.08}
              blur={false}
              maskClassName="pb-1"
            />{' '}
            <span className="inline-flex items-baseline whitespace-nowrap">
              <KineticTextReveal
                text={project.title.split(' ').slice(-1).join(' ')}
                splitBy="words"
                direction="up"
                distance={22}
                stagger={0.055}
                delay={0.2}
                blur={false}
                maskClassName="pb-1"
              />
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.15, delay: 0.45 }}
                className="inline-block w-[0.42ch] h-[0.76em] ml-2 bg-[var(--text-primary)] terminal-cursor shrink-0"
                aria-hidden="true"
              />
            </span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl"
          >
            {project.description ?? project.summary}
          </motion.p>
        </div>

        {/* Direct Links & Stack Sidebar */}
        <aside className="p-5 sm:p-7 bg-[var(--bg-primary)]/75 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <h2 className="font-mono text-xs font-semibold tracking-[0.1em] uppercase text-[var(--text-primary)]">
              TECH STACK
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 border border-[var(--border-hairline)] font-mono text-[0.6875rem] tracking-[0.08em] uppercase text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between px-4 py-2.5 border border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-primary)] font-mono text-xs font-semibold tracking-[0.08em] uppercase hover:bg-transparent hover:text-[var(--text-primary)] transition-colors"
              >
                <span>OPEN REPOSITORY</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between px-4 py-2.5 border border-[var(--border-hairline)] font-mono text-xs font-medium tracking-[0.08em] uppercase text-[var(--text-primary)] hover:border-[var(--text-primary)] transition-colors"
              >
                <span>LIVE DEPLOYMENT</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </aside>
      </div>

      {/* Optional Thumbnail Banner */}
      {project.thumbnail && (
        <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-primary)]/80 p-5 sm:p-7">
          <img
            src={project.thumbnail}
            alt={`${project.title} screenshot`}
            className="w-full max-h-[520px] object-cover border border-[var(--border-hairline)]"
          />
        </div>
      )}

      {/* Architecture & Implementation Breakdown */}
      {project.architecture.length > 0 && (
        <div className="p-5 sm:p-7 bg-[var(--bg-primary)]/65 space-y-4">
          <h2 className="font-mono text-xs sm:text-sm font-semibold tracking-[0.1em] uppercase text-[var(--text-primary)]">
            ARCHITECTURE &amp; NOTES
          </h2>
          <ul className="space-y-3 max-w-3xl">
            {project.architecture.map((point, index) => (
              <li
                key={point}
                className="flex items-start gap-3 font-mono text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed"
              >
                <span className="text-[var(--text-primary)] shrink-0">
                  {String(index + 1).padStart(2, '0')}.
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
