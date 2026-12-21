import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Info,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { CONTACT_DETAILS, type SocialLinkItem } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

interface ContactSectionProps {
  onDownloadResume: () => void;
  onPendingSocial: (social: SocialLinkItem) => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'error'; message: string }
  | { type: 'needs-integration'; message: string }
  | { type: 'success'; message: string };

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection({ onDownloadResume, onPendingSocial }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });

  const endpoint = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim();

  const handleCopyEmail = async () => {
    if (!CONTACT_DETAILS.email) return;
    try {
      await navigator.clipboard.writeText(CONTACT_DETAILS.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name || !email || !subject || !message) {
      setStatus({
        type: 'error',
        message: 'Please complete all required fields before submitting.',
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    if (!endpoint) {
      if (CONTACT_DETAILS.email) {
        const mailtoSubject = encodeURIComponent(subject);
        const mailtoBody = encodeURIComponent(
          `From: ${name} (${email})\n\n${message}`
        );
        window.location.href = `mailto:${CONTACT_DETAILS.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
        setStatus({
          type: 'success',
          message: `Opened your default email client addressed to ${CONTACT_DETAILS.email}.`,
        });
        return;
      }

      setStatus({
        type: 'needs-integration',
        message:
          'Your input is valid, but email delivery is not connected yet. Configure VITE_CONTACT_ENDPOINT (such as Formspree, Web3Forms, or an API route) before deploying live form submissions.',
      });
      return;
    }

    try {
      setSubmitting(true);
      setStatus({ type: 'idle' });
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setForm(INITIAL_FORM);
      setStatus({
        type: 'success',
        message: 'Thank you. Your message has been sent.',
      });
    } catch {
      setStatus({
        type: 'error',
        message:
          'Unable to send message right now. Please verify the configured endpoint or try again later.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-slate-50 py-20 dark:bg-[#070B14] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
            Contact
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl lg:text-[2rem]">
            Get in Touch
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Available for discussions regarding IT Support Engineer roles, enterprise infrastructure support, and technical opportunities.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Details Panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.4 }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0D1526] sm:p-7">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Contact Information
              </h3>
              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                Direct contact channels and professional profiles.
              </p>

              <dl className="mt-6 space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-400">
                    <User className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Name
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                      {CONTACT_DETAILS.name}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-400">
                    <MapPin className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Location
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                      {CONTACT_DETAILS.location}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-400">
                    <Mail className="h-4.5 w-4.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Email
                    </dt>
                    <dd className="mt-0.5 flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                      {CONTACT_DETAILS.email ? (
                        <>
                          <a
                            href={`mailto:${CONTACT_DETAILS.email}`}
                            className="break-all hover:text-sky-600 dark:hover:text-sky-400"
                          >
                            {CONTACT_DETAILS.email}
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyEmail}
                            aria-label="Copy email address"
                            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 transition-colors hover:border-sky-500/40 hover:text-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-sky-400"
                          >
                            {copiedEmail ? (
                              <>
                                <Check className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" aria-hidden="true" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </>
                      ) : (
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          Available upon direct inquiry
                        </span>
                      )}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-400">
                    <Phone className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Phone
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                      {CONTACT_DETAILS.phone ? (
                        <a
                          href={`tel:${CONTACT_DETAILS.phone}`}
                          className="hover:text-sky-600 dark:hover:text-sky-400"
                        >
                          {CONTACT_DETAILS.phone}
                        </a>
                      ) : (
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          Available upon direct inquiry
                        </span>
                      )}
                    </dd>
                  </div>
                </div>
              </dl>

              {/* Social Links */}
              <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
                <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                  Social Profiles
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {CONTACT_DETAILS.socialLinks.map((social) => {
                    const Icon = social.id === 'linkedin' ? LinkedInIcon : GitHubIcon;
                    if (social.href) {
                      return (
                        <a
                          key={social.id}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-sky-500/40 hover:text-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-sky-400/40 dark:hover:text-sky-400"
                        >
                          <Icon className="h-4 w-4 text-sky-500" />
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
                        className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-sky-500/40 hover:text-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-sky-400/40 dark:hover:text-sky-400"
                      >
                        <Icon className="h-4 w-4 text-sky-500" />
                        <span>{social.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Dedicated Resume card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0D1526]">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Curriculum Vitae
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Download PDF copy (<code className="font-mono">Imran_Uddin_CV.pdf</code>)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Contact Form Panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0D1526] sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Send a Message
              </h3>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium ${
                  endpoint || CONTACT_DETAILS.email
                    ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : 'bg-amber-500/10 text-amber-800 dark:text-amber-300'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    endpoint || CONTACT_DETAILS.email ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                />
                {endpoint
                  ? 'Endpoint Configured'
                  : CONTACT_DETAILS.email
                    ? 'Direct Email Ready'
                    : 'Integration Required'}
              </span>
            </div>

            {!endpoint && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-sky-200/80 bg-sky-50/70 p-3.5 text-xs leading-relaxed text-sky-900 dark:border-sky-500/20 dark:bg-sky-500/10 dark:text-sky-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                <p>
                  {CONTACT_DETAILS.email ? (
                    <>
                      Submitting opens your default email app pre-filled for{' '}
                      <span className="font-semibold">{CONTACT_DETAILS.email}</span> (or configure{' '}
                      <code className="rounded bg-sky-100 px-1 py-0.5 font-mono text-[11px] dark:bg-slate-800">
                        VITE_CONTACT_ENDPOINT
                      </code>{' '}
                      for direct web delivery).
                    </>
                  ) : (
                    <>
                      This form validates fields client-side and requires a backend or third-party form endpoint via{' '}
                      <code className="rounded bg-sky-100 px-1 py-0.5 font-mono text-[11px] dark:bg-slate-800">
                        VITE_CONTACT_ENDPOINT
                      </code>{' '}
                      to deliver emails.
                    </>
                  )}
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your name"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900/70 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-slate-900"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900/70 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-slate-900"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="IT Support Opportunity / Inquiry"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900/70 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-slate-900"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message here..."
                  className="mt-1.5 w-full resize-y rounded-xl border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900/70 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-slate-900"
                />
              </div>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
                    status.type === 'success'
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200'
                      : status.type === 'needs-integration'
                        ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200'
                        : 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>
                  {submitting
                    ? 'Sending...'
                    : endpoint
                      ? 'Send Message'
                      : CONTACT_DETAILS.email
                        ? 'Send via Email App'
                        : 'Send Message'}
                </span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
