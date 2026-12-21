import { useEffect, useRef } from 'react';
import { FileText, FolderOpen, X } from 'lucide-react';
import { SITE_META } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#0D1526]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-400">
            <FileText className="h-5 w-5" />
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close resume notice"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <h3
          id="resume-modal-title"
          className="mt-4 text-lg font-bold text-slate-900 dark:text-white"
        >
          Resume PDF Not Available Yet
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          The downloadable PDF copy (<code className="font-mono text-xs">{SITE_META.cvPath}</code>) has not been attached yet. Please reach out through the Contact section to request a copy directly.
        </p>

        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300">
          <p className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
            <FolderOpen className="h-4 w-4 text-sky-500" />
            <span>For Portfolio Owner:</span>
          </p>
          <p className="mt-1.5 font-mono text-[11px] text-sky-700 dark:text-sky-300">
            public/{SITE_META.cvPath}
          </p>
          <p className="mt-1.5 text-slate-500 dark:text-slate-400">
            Add your PDF file at this path to enable automatic download from every Resume button.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-2.5">
          <a
            href="#contact"
            onClick={onClose}
            className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Contact Imran
          </a>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
