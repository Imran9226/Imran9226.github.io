import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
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
import { ResumeModal } from './components/ResumeModal';
import { NotFoundPage } from './components/NotFoundPage';
import { SITE_META } from './data/portfolio';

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

  const handleDownloadResume = useCallback(async () => {
    const base = import.meta.env.BASE_URL || '/';
    const cleanBase = base.endsWith('/') ? base : `${base}/`;
    const pdfUrl = `${cleanBase}${SITE_META.cvPath}`;

    try {
      const response = await fetch(pdfUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.toLowerCase().includes('application/pdf')) {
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
        <NotFoundPage onReturnHome={handleReturnHome} />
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
          <HeroSection onDownloadResume={handleDownloadResume} />
          <AboutSection />
          <ExperienceSection />
          <SkillsSection />
          <ProjectsSection />
          <EducationSection />
          <ContactSection onDownloadResume={handleDownloadResume} />
        </main>

        <Footer />
        <BackToTop />
        <ResumeModal open={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
      </div>
    </MotionConfig>
  );
}
