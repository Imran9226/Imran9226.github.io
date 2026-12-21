import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Cctv,
  Database,
  GraduationCap,
  MapPin,
  Network,
  Server,
} from 'lucide-react';
import { ABOUT_PARAGRAPHS, FOCUS_PILLARS, SITE_META } from '../data/portfolio';

const PILLAR_ICONS = [Building2, Network, Cctv, Database] as const;

export function AboutSection() {
  const [imageFailed, setImageFailed] = useState(false);
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const aboutImageUrl = `${normalizedBase}${SITE_META.aboutImagePath}`;

  return (
    <section
      id="about"
      className="border-b border-slate-200/80 bg-white py-20 dark:border-slate-800/70 dark:bg-[#0B1120] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.01 }}
          transition={{ duration: 0.22 }}
          className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12"
        >
          {/* Left column: Narrative introduction */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
              About Me
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl lg:text-[2rem]">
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
                  <Building2 className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
                  Current Position
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  Executive – IT
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
                  Location
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {SITE_META.location}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <GraduationCap className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
                  Degree
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  BSc in CSE
                </dd>
              </div>
            </dl>
          </div>

          {/* Right column: Server room operational photo */}
          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100 shadow-lg shadow-slate-200/40 dark:border-slate-800 dark:bg-[#0F172A] dark:shadow-black/40">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900 sm:aspect-[5/4] lg:aspect-[4/3.6]">
                {!imageFailed ? (
                  <img
                    src={aboutImageUrl}
                    alt="Imran Uddin working at a mobile rack console inside a server room beside enterprise network cabinets"
                    width={520}
                    height={468}
                    loading="lazy"
                    decoding="async"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover object-[50%_20%]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-sky-400">
                    <Server className="h-12 w-12" aria-hidden="true" />
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/60 to-transparent"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 border-t border-slate-200/80 bg-white px-4 py-3 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-[#0D1526] dark:text-slate-300">
                <span className="flex items-center gap-2">
                  <Server className="h-3.5 w-3.5 shrink-0 text-sky-500" aria-hidden="true" />
                  <span>Server &amp; Infrastructure Operations</span>
                </span>
                <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
                  On-Site IT
                </span>
              </figcaption>
            </figure>
          </div>
        </motion.div>

        {/* Bottom row: 4 core operational pillars */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FOCUS_PILLARS.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index];
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.01 }}
                transition={{ duration: 0.22, delay: Math.min(index * 0.03, 0.09) }}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-colors hover:border-sky-500/40 dark:border-slate-800 dark:bg-[#0F172A]/80 dark:hover:border-sky-400/35"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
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
      </div>
    </section>
  );
}
