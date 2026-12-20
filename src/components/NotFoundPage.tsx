import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { SITE_META } from '../data/portfolio';

interface NotFoundPageProps {
  onReturnHome: () => void;
}

export function NotFoundPage({ onReturnHome }: NotFoundPageProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center dark:bg-[#070B14]">
      <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-[#0D1526]">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-400">
          <ShieldAlert className="h-6 w-6" />
        </div>
        <p className="mt-4 font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
          Error 404
        </p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
          Page Not Found
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          The requested path does not exist on {SITE_META.name}&apos;s portfolio. Return to the main page to view experience, technical skills, and contact details.
        </p>
        <button
          type="button"
          onClick={onReturnHome}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Portfolio</span>
        </button>
      </div>
    </main>
  );
}
