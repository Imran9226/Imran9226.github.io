import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-slate-200/80 bg-slate-50 py-20 dark:border-slate-800/70 dark:bg-[#070B14] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
            Professional Experience
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Career Timeline &amp; Technical Responsibilities
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Progressive experience supporting end-user computing, retail branch infrastructure, networking, CCTV surveillance, and IT operations.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-12 space-y-8 before:absolute before:top-3 before:bottom-3 before:left-4 before:w-px before:bg-slate-200 dark:before:bg-slate-800 sm:before:left-6">
          {EXPERIENCES.map((exp, index) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="relative pl-12 sm:pl-16"
            >
              {/* Timeline marker */}
              <div
                aria-hidden="true"
                className={`absolute top-6 left-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 sm:left-3.5 ${
                  exp.current
                    ? 'border-sky-500 bg-sky-500/20 dark:border-sky-400 dark:bg-sky-400/20'
                    : 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    exp.current ? 'bg-sky-500 dark:bg-sky-400' : 'bg-slate-400 dark:bg-slate-600'
                  }`}
                />
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all hover:border-slate-300 dark:border-slate-800 dark:bg-[#0D1526] dark:hover:border-slate-700 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300">
                          Current Role
                        </span>
                      )}
                    </div>
                    <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-sky-600 dark:text-sky-400">
                      <Briefcase className="h-4 w-4 shrink-0" />
                      <span>{exp.company}</span>
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 sm:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1 font-mono text-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-sky-500" />
                      {exp.duration}
                    </span>
                    {exp.location && (
                      <span className="inline-flex items-center gap-1.5 px-1">
                        <MapPin className="h-3.5 w-3.5 text-slate-400" />
                        {exp.location}
                      </span>
                    )}
                  </div>
                </div>

                <ul className="mt-6 grid gap-2.5 border-t border-slate-100 pt-5 dark:border-slate-800/80 sm:grid-cols-2">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-500/85 dark:text-sky-400/85" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
