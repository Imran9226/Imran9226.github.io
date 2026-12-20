import { MapPin } from 'lucide-react';
import { CONTACT_DETAILS, NAV_LINKS, SITE_META, type SocialLinkItem } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

interface FooterProps {
  onPendingSocial: (social: SocialLinkItem) => void;
}

export function Footer({ onPendingSocial }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-white py-12 dark:border-slate-800/80 dark:bg-[#050811]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold text-sky-400 dark:border dark:border-slate-800">
                IU
              </span>
              <div>
                <p className="text-base font-bold text-slate-900 dark:text-white">
                  {SITE_META.name}
                </p>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {SITE_META.shortRole} • {SITE_META.location}
                </p>
              </div>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-xs font-medium text-slate-600 transition-colors hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            {CONTACT_DETAILS.socialLinks.map((social) => {
              const Icon = social.id === 'linkedin' ? LinkedInIcon : GitHubIcon;
              if (social.href) {
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-sky-500/40 hover:text-sky-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-sky-400/40 dark:hover:text-sky-400"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              }
              return (
                <button
                  key={social.id}
                  type="button"
                  onClick={() => onPendingSocial(social)}
                  title={social.label}
                  aria-label={`${social.label} profile`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-sky-500/40 hover:text-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-slate-800 dark:text-slate-400 dark:hover:border-sky-400/40 dark:hover:text-sky-400"
                >
                  <Icon className="h-4 w-4" />
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-slate-200/80 pt-6 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-500 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {SITE_META.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-sky-500" />
            <span>{SITE_META.location}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
