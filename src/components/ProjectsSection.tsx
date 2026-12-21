import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cctv, Check, Database, Fingerprint, Info, Layers, Network } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { ProjectIllustration } from './ProjectIllustration';

const CATEGORY_ICON: Record<ProjectItem['category'], typeof Cctv> = {
  Surveillance: Cctv,
  Infrastructure: Network,
  Database: Database,
  Biometrics: Fingerprint,
};

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="projects"
      className="border-b border-slate-200/80 bg-slate-50 py-20 dark:border-slate-800/70 dark:bg-[#070B14] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
              Featured Work &amp; Operations
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl lg:text-[2rem]">
              Practical Infrastructure &amp; Support Highlights
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Summary of hands-on operational projects and day-to-day enterprise IT responsibilities across surveillance, branch networking, SQL Server operations, and biometric systems.
            </p>
          </div>

          {/* Category filter pills */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const count =
                category === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${
                    active
                      ? 'bg-slate-900 text-white shadow-xs dark:bg-sky-500 dark:text-slate-950'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                      active
                        ? 'bg-white/15 text-white dark:bg-slate-950/15 dark:text-slate-950'
                        : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Honest context note */}
        <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white/80 px-4 py-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" aria-hidden="true" />
          <span>
            Note: The entries below represent practical IT operations and workplace support areas rather than independently developed software products.
          </span>
        </div>

        {/* Project cards grid */}
        <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const Icon = CATEGORY_ICON[project.category];
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-sky-500/45 hover:shadow-lg hover:shadow-slate-200/40 dark:border-slate-800 dark:bg-[#0D1526] dark:hover:border-sky-400/40 dark:hover:shadow-black/40"
                >
                  {/* Card header strip */}
                  <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-[#0D1526]">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-400">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                        <Layers className="h-3 w-3 text-sky-500" aria-hidden="true" />
                        {project.category}
                      </span>
                    </div>
                    <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[10px] font-medium text-slate-600 dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-400">
                      {project.summaryType}
                    </span>
                  </div>

                  {/* Technical schematic illustration banner */}
                  <div className="h-36 border-b border-slate-200/80 bg-slate-50/90 px-3 py-2 dark:border-slate-800 dark:bg-[#080F1E] sm:h-40">
                    <ProjectIllustration projectId={project.id} />
                  </div>

                  {/* Card body */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.description}
                    </p>

                    <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                      <p className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        Key Activities
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {project.activities.map((activity) => (
                          <li
                            key={activity}
                            className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-500 dark:text-sky-400" aria-hidden="true" />
                            <span>{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto pt-5">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-sky-200/70 bg-sky-50/70 px-2.5 py-1 font-mono text-[11px] font-medium text-sky-800 dark:border-sky-500/20 dark:bg-sky-500/10 dark:text-sky-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
