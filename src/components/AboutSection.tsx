import { motion } from 'framer-motion';
import { Building2, Cctv, Database, GraduationCap, MapPin, Network } from 'lucide-react';
import { ABOUT_PARAGRAPHS, FOCUS_PILLARS, SITE_META } from '../data/portfolio';

const PILLAR_ICONS = [Building2, Network, Cctv, Database] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-slate-200/80 bg-white py-20 dark:border-slate-800/70 dark:bg-[#0B1120] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45 }}
          className="grid gap-12 lg:grid-cols-12 lg:items-start"
        >
          {/* Left column: Narrative introduction */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
              About Me
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Practical IT Support Built on Reliability &amp; Hands-On Operations
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Verified factual summary pills */}
            <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 dark:border-slate-800 sm:grid-cols-3">
              <div>
                <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <Building2 className="h-3.5 w-3.5 text-sky-500" />
                  Current Position
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  Executive – IT
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-sky-500" />
                  Location
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {SITE_META.location}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <GraduationCap className="h-3.5 w-3.5 text-sky-500" />
                  Degree
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  BSc in CSE
                </dd>
              </div>
            </dl>
          </div>

          {/* Right column: Core operational pillars */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {FOCUS_PILLARS.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-colors hover:border-sky-500/40 dark:border-slate-800 dark:bg-[#0F172A]/80 dark:hover:border-sky-400/35"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
