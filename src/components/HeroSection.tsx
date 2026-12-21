import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Cctv,
  Database,
  Download,
  Mail,
  MapPin,
  Network,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { CONTACT_DETAILS, SITE_META, type SocialLinkItem } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

interface HeroSectionProps {
  onDownloadResume: () => void;
  onPendingSocial: (social: SocialLinkItem) => void;
}

const INFRA_DOMAINS = [
  {
    icon: Network,
    label: 'Branch Networking',
    detail: 'LAN/WAN, MikroTik & PoE Switches',
  },
  {
    icon: Cctv,
    label: 'CCTV Surveillance',
    detail: 'Hikvision NVR, IP Cameras & Hik-Connect',
  },
  {
    icon: Server,
    label: 'Windows Environments',
    detail: 'Active Directory, GPO & Server Support',
  },
  {
    icon: Database,
    label: 'SQL Server Operations',
    detail: 'SSMS Queries & Database Fundamentals',
  },
];

export function HeroSection({ onDownloadResume, onPendingSocial }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const profileImageUrl = `${normalizedBase}${SITE_META.profileImagePath}`;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 bg-slate-50 pt-12 pb-20 dark:border-slate-800/70 dark:bg-[#070B14] sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle architectural infrastructure grid + restrained ambient accent */}
      <div aria-hidden="true" className="bg-infra-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl dark:bg-sky-500/12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-blue-600/8 blur-3xl dark:bg-blue-600/10"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: primary brand statement & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-2xs dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-sky-500" />
                {SITE_META.location}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-200/80 bg-sky-50/90 px-3.5 py-1.5 text-xs font-medium text-sky-800 dark:border-sky-500/25 dark:bg-sky-500/10 dark:text-sky-300">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
                {SITE_META.availabilityText}
              </span>
            </div>

            <p className="mb-3 font-mono text-xs font-medium tracking-wider text-sky-600 uppercase dark:text-sky-400">
              {SITE_META.title}
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl sm:leading-[1.12]">
              {SITE_META.heroHeading}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {SITE_META.heroSubheading}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-2xs transition-all hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
              >
                <Download className="h-4 w-4 text-sky-500" />
                <span>Download Resume</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200/60 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white"
              >
                <Mail className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social profiles */}
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-200/80 pt-6 dark:border-slate-800/80">
              <span className="text-xs font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">
                Profiles
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                {CONTACT_DETAILS.socialLinks.map((social) => {
                  const Icon = social.id === 'linkedin' ? LinkedInIcon : GitHubIcon;
                  if (social.href) {
                    return (
                      <a
                        key={social.id}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-sky-500/40 hover:text-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-500/40 dark:hover:text-sky-400"
                      >
                        <Icon className="h-3.5 w-3.5 text-sky-500" />
                        <span>{social.label}</span>
                      </a>
                    );
                  }
                  return (
                    <button
                      key={social.id}
                      type="button"
                      onClick={() => onPendingSocial(social)}
                      aria-label={`${social.label} profile`}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-sky-500/40 hover:text-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-500/40 dark:hover:text-sky-400"
                    >
                      <Icon className="h-3.5 w-3.5 text-sky-500" />
                      <span>{social.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right column: executive profile card + operational infrastructure panel */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-xl shadow-slate-200/40 backdrop-blur-md dark:border-slate-800 dark:bg-[#0D1526]/95 dark:shadow-black/40">
              {/* Profile image & identity header */}
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="relative aspect-square h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-900 shadow-md ring-2 ring-sky-500/15 dark:border-slate-700/80 sm:h-28 sm:w-28">
                  {!imageFailed ? (
                    <img
                      src={profileImageUrl}
                      alt={`${SITE_META.name}, ${SITE_META.shortRole}`}
                      width={112}
                      height={112}
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      onError={() => setImageFailed(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label={`${SITE_META.name} portrait monogram`}
                      className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950 text-xl font-bold tracking-tight text-sky-400"
                    >
                      IU
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <div className="inline-flex items-center gap-1.5 rounded-md bg-sky-500/10 px-2.5 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-400/10 dark:text-sky-300">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>Enterprise IT Support</span>
                  </div>
                  <p className="mt-2.5 text-xl font-bold text-slate-900 dark:text-white">
                    {SITE_META.name}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-600 dark:text-slate-300">
                    Executive – IT
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <Building2 className="h-3.5 w-3.5 text-slate-400" />
                    <span>Gentle Park • Dhaka, Bangladesh</span>
                  </p>
                </div>
              </div>

              {/* Divider */}
              <div className="my-5 border-t border-slate-200 dark:border-slate-800" />

              {/* Core operational environments */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Operational Scope
                  </span>
                  <span className="font-mono text-[11px] text-sky-600 dark:text-sky-400">
                    Multi-Branch IT
                  </span>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                  {INFRA_DOMAINS.map((domain) => {
                    const Icon = domain.icon;
                    return (
                      <div
                        key={domain.label}
                        className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 dark:border-slate-800/90 dark:bg-slate-900/70"
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-400">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                            {domain.label}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            {domain.detail}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
