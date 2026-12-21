import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Info, X } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { SITE_META, type SocialLinkItem } from './data/portfolio';

const ResumeModal = lazy(() =>
  import('./components/ResumeModal').then((m) => ({ default: m.ResumeModal }))
);
const NotFoundPage = lazy(() =>
  import('./components/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

type Theme = 'dark' | 'light';

const THEME_STORAGE_KEY = 'imran-portfolio-theme';

function isHomePath(pathname: string): boolean {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return (
    pathname === '/' ||
    pathname === '/index.html' ||
    normalizedPath === normalizedBase ||
    pathname === `${normalizedBase}index.html`
  );
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === 'light' || stored === 'dark') {
        return stored;
      }
    } catch {
      // Ignore storage errors
    }
    return 'dark';
  });

  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [socialNotice, setSocialNotice] = useState<SocialLinkItem | null>(null);
  const [isNotFound, setIsNotFound] = useState<boolean>(() => !isHomePath(window.location.pathname));

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const handlePopState = () => {
      setIsNotFound(!isHomePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  useEffect(() => {
    if (!socialNotice) return;
    const timer = window.setTimeout(() => setSocialNotice(null), 5000);
    return () => window.clearTimeout(timer);
  }, [socialNotice]);

  const handlePendingSocial = useCallback((social: SocialLinkItem) => {
    setSocialNotice(social);
  }, []);

  const handleDownloadResume = useCallback(async () => {
    const base = import.meta.env.BASE_URL || '/';
    const cleanBase = base.endsWith('/') ? base : `${base}/`;
    const pdfUrl = `${cleanBase}${SITE_META.cvPath}`;

    try {
      let response = await fetch(pdfUrl, { method: 'HEAD' });
      if (response.status === 405) {
        response = await fetch(pdfUrl, { method: 'GET' });
      }
      const contentType = (response.headers.get('content-type') || '').toLowerCase();
      if (
        response.ok &&
        (contentType.includes('application/pdf') || contentType.includes('application/octet-stream'))
      ) {
        const link = document.createElement('a');
        link.href = pdfUrl;
        link.download = SITE_META.cvPath;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }
    } catch {
      // Fall through to honest missing-CV modal
    }

    setResumeModalOpen(true);
  }, []);

  const handleReturnHome = useCallback(() => {
    const base = import.meta.env.BASE_URL || '/';
    window.history.pushState({}, '', base);
    setIsNotFound(false);
  }, []);

  if (isNotFound) {
    return (
      <MotionConfig reducedMotion="user">
        <Suspense fallback={null}>
          <NotFoundPage onReturnHome={handleReturnHome} />
        </Suspense>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#070B14] dark:text-slate-100">
        <a
          href="#main-content"
          className="skip-link bg-slate-900 text-white focus:outline-2 focus:outline-sky-500 dark:bg-sky-500 dark:text-slate-950"
        >
          Skip to main content
        </a>

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onDownloadResume={handleDownloadResume}
        />

        <main id="main-content">
          <HeroSection
            onDownloadResume={handleDownloadResume}
            onPendingSocial={handlePendingSocial}
          />
          <AboutSection />
          <ExperienceSection />
          <SkillsSection />
          <ProjectsSection />
          <EducationSection />
          <ContactSection
            onDownloadResume={handleDownloadResume}
            onPendingSocial={handlePendingSocial}
          />
        </main>

        <Footer onPendingSocial={handlePendingSocial} />
        <BackToTop />
        <Suspense fallback={null}>
          <ResumeModal open={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
        </Suspense>

        {socialNotice && (
          <div
            role="status"
            aria-live="polite"
            className="fixed right-5 bottom-20 z-50 flex max-w-sm items-start gap-3 rounded-2xl border border-slate-200 bg-white/95 p-4 text-xs text-slate-700 shadow-xl backdrop-blur-md dark:border-slate-700 dark:bg-[#0D1526]/95 dark:text-slate-200"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-slate-900 dark:text-white">
                {socialNotice.label} URL Not Linked Yet
              </p>
              <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-400">
                Set <code className="font-mono text-[11px]">PROFILE_CONFIG.{socialNotice.configKey}</code> in{' '}
                <code className="font-mono text-[11px]">src/data/portfolio.ts</code> to activate this button.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSocialNotice(null)}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
