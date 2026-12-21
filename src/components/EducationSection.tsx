import { motion } from 'framer-motion';
import { Award, BookOpen, GraduationCap, Info } from 'lucide-react';
import { EDUCATION, TRAININGS } from '../data/portfolio';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-slate-200/80 bg-white py-20 dark:border-slate-800/70 dark:bg-[#0B1120] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
            Academic Background &amp; Learning
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl lg:text-[2rem]">
            Education &amp; Professional Development
          </h2>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Education column */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-2.5">
              <GraduationCap className="h-5 w-5 text-sky-500" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Academic Qualifications
              </h3>
            </div>

            <div className="space-y-4">
              {EDUCATION.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.01 }}
                  transition={{ duration: 0.22, delay: idx * 0.03 }}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-colors hover:border-sky-500/40 dark:border-slate-800 dark:bg-[#0F172A]/85 dark:hover:border-sky-400/35"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="min-w-0 flex-1 text-base font-bold text-slate-900 dark:text-white">
                      {item.degree}
                    </h4>
                    <span className="shrink-0 whitespace-nowrap rounded-lg bg-white px-2.5 py-1 font-mono text-xs font-medium text-slate-700 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                    {item.institution}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-sky-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-sky-700 dark:bg-sky-400/10 dark:text-sky-300">
                    <Award className="h-3.5 w-3.5" />
                    <span>{item.result}</span>
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Training & Professional Development column */}
          <div className="lg:col-span-5">
            <div className="mb-5 flex items-center gap-2.5">
              <BookOpen className="h-5 w-5 text-sky-500" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Training &amp; Professional Development
              </h3>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-[#0F172A]/85">
              <ul className="space-y-3">
                {TRAININGS.map((training) => (
                  <li
                    key={training.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900/90"
                  >
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {training.title}
                    </span>
                    <span className="text-right text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {training.category}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-300/60 bg-amber-50/80 p-3.5 text-xs leading-relaxed text-amber-900 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <p>
                  These items reflect structured training and continuous study in infrastructure, networking, and databases — they are not listed as verified external certifications.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
