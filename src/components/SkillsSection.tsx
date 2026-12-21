import { motion } from 'framer-motion';
import { Cctv, Cpu, Database, MonitorCheck, Network, Server } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio';

const ICON_MAP: Record<SkillCategory['iconName'], typeof MonitorCheck> = {
  MonitorCheck,
  Network,
  Server,
  Cctv,
  Database,
  Cpu,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-slate-200/80 bg-white py-20 dark:border-slate-800/70 dark:bg-[#0B1120] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
              Technical Competencies
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl lg:text-[2rem]">
              Core IT Infrastructure &amp; Support Capabilities
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Organized across end-user support, networking, Windows administration, surveillance hardware, and SQL Server fundamentals.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = ICON_MAP[category.iconName];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.01 }}
                transition={{ duration: 0.22, delay: Math.min(index * 0.025, 0.1) }}
                whileHover={{ y: -3 }}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-all hover:border-sky-500/40 hover:bg-white hover:shadow-lg hover:shadow-slate-200/40 dark:border-slate-800 dark:bg-[#0F172A]/85 dark:hover:border-sky-400/40 dark:hover:bg-[#111B33] dark:hover:shadow-black/30"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-500/20 bg-sky-500/10 text-sky-600 transition-colors group-hover:bg-sky-500 group-hover:text-white dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-400 dark:group-hover:bg-sky-400 dark:group-hover:text-slate-950">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-slate-200/90 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-900/90 dark:text-slate-200"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>

                {category.note && (
                  <p className="mt-auto border-t border-slate-200/80 pt-4 text-xs italic text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    {category.note}
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
