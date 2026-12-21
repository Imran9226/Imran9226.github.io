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
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl lg:text-[2rem]">
            Career Timeline &amp; Technical Responsibilities
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Progressive experience supporting end-user computing, retail branch infrastructure, networking, CCTV surveillance, and IT operations.
          </p>
        </div>

        {/* Polished Vertical Timeline */}
        <div className="relative mt-12 space-y-8 sm:space-y-10">
          {/* Continuous gradient spine */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-4 w-0.5 bg-gradient-to-b from-sky-500 via-sky-500/40 to-slate-200 dark:to-slate-800 sm:left-5"
          />

          {EXPERIENCES.map((exp, index) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.01 }}
              transition={{ duration: 0.22, delay: index * 0.04 }}
              className="relative pl-12 sm:pl-16"
            >
              {/* Timeline node indicator */}
              <div
                aria-hidden="true"
                className={`absolute top-6 left-0 flex h-8 w-8 items-center justify-center rounded-full border-2 font-mono text-[11px] font-bold shadow-xs sm:left-0.5 sm:h-9 sm:w-9 ${
                  exp.current
                    ? 'border-sky-500 bg-sky-500 text-white ring-4 ring-sky-500/15 dark:border-sky-400 dark:bg-sky-400 dark:text-slate-950 dark:ring-sky-400/15'
                    : 'border-slate-300 bg-white text-slate-600 dark:border-slate-700 dark:bg-[#0D1526] dark:text-slate-300'
                }`}
              >
                {String(index + 1).padStart(2, '0')}
              </div>

              <div
                className={`rounded-2xl border bg-white p-6 shadow-xs transition-all hover:shadow-md dark:bg-[#0D1526] sm:p-8 ${
                  exp.current
                    ? 'border-sky-500/35 ring-1 ring-sky-500/10 hover:border-sky-500/50 dark:border-sky-400/30 dark:hover:border-sky-400/45'
                    : 'border-slate-200/90 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-sky-500 dark:bg-sky-400" />
                          Current Role
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-sky-600 dark:text-sky-400">
                      <Briefcase className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{exp.company}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 sm:flex-col sm:items-end sm:gap-1.5">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 font-mono text-slate-700 dark:bg-slate-800/85 dark:text-slate-200">
                      <Calendar className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
                      {exp.duration}
                    </span>
                    {exp.location && (
                      <span className="inline-flex items-center gap-1.5 px-1">
                        <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        {exp.location}
                      </span>
                    )}
                  </div>
                </div>

                <ul className="mt-6 grid gap-x-6 gap-y-2.5 border-t border-slate-100 pt-5 dark:border-slate-800/80 md:grid-cols-2">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-sky-500/85 dark:text-sky-400/85"
                        aria-hidden="true"
                      />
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
