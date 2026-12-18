import React, { useEffect, useState } from 'react';
import { CheckCircle2, Copy, Linkedin, Loader2, Mail, MapPin, Type } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';
import { PWAInstallButton } from './PWAInstallButton';

interface BookingFooterSectionProps {
  prefilledTopic: string;
  largeText: boolean;
  onToggleLargeText: () => void;
}

const WEB3FORMS_ACCESS_KEY = '6f300bd2-6c33-4c25-9d9f-5136f6eb634c';

export const BookingFooterSection: React.FC<BookingFooterSectionProps> = ({
  prefilledTopic,
  largeText,
  onToggleLargeText,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(prefilledTopic || '15-Min Chemistry Call');
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefilledTopic) {
      setTopic(prefilledTopic);
      setSubmitted(false);
    }
  }, [prefilledTopic]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const nextErrors: { name?: string; email?: string; message?: string } = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (!message.trim()) {
      nextErrors.message = 'Please add a short note on what you would like to discuss.';
    }

    if (nextErrors.name || nextErrors.email || nextErrors.message) {
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setSubmitError('');
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('access_key', WEB3FORMS_ACCESS_KEY);
      formData.append('subject', `Chemistry Call Enquiry — ${topic}`);
      formData.append('from_name', `${name.trim()} via ${SITE_CONFIG.coachName}`);
      formData.append('name', name.trim());
      formData.append('email', email.trim());
      formData.append(
        'message',
        `Selected Topic: ${topic}\n\nMessage:\n${message.trim()}`
      );

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const result = (await response.json()) as { success?: boolean; message?: string };

      if (response.ok && result.success) {
        setSubmitted(true);
      } else {
        setSubmitError(
          result.message || 'We could not send your enquiry right now. Please try again or email directly.'
        );
      }
    } catch {
      setSubmitError(
        'Network issue while sending your enquiry. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const summaryBlock = `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\nMessage: ${message}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryBlock);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="border-t border-[#E4E4E7] bg-[#F8FAFC] text-[#18181B]">
      <div className="mx-auto max-w-[1160px] px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-semibold text-[#B91C1C]">
                Book a 15-Min Chemistry Call
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#18181B] text-balance sm:text-4xl">
                Let’s talk.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#52525B]">
                Send a short note and I’ll reply within one business day with times for a 15-minute call.
              </p>

              <div className="mt-8 space-y-4 border-t border-[#E4E4E7] pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
                  <span className="font-medium text-[#18181B]">{SITE_CONFIG.locationNote}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="font-medium text-[#18181B] hover:text-[#B91C1C] underline underline-offset-4"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Linkedin className="h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
                  <a
                    href={SITE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#18181B] hover:text-[#B91C1C] underline underline-offset-4"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <PWAInstallButton />
              <button
                type="button"
                aria-pressed={largeText}
                onClick={onToggleLargeText}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E4E4E7] bg-white px-3.5 py-2 text-xs font-medium text-[#18181B] hover:bg-[#F4F4F5] transition-colors whitespace-nowrap"
              >
                <Type className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{largeText ? 'Larger Text: On' : 'Larger Text'}</span>
              </button>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E4E4E7] bg-white p-6 sm:p-8">
              {submitted ? (
                <div className="space-y-5" role="status" aria-live="polite">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#B91C1C]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#18181B]">
                        Enquiry sent — thank you, {name}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#52525B]">
                        Your Chemistry Call note has been sent. We’ll reply to {email} within one business day.
                      </p>
                    </div>
                  </div>

                  <pre className="overflow-x-auto rounded-lg border border-[#E4E4E7] bg-[#F8FAFC] p-4 font-mono text-xs leading-relaxed text-[#18181B]">
                    {summaryBlock}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#B91C1C] bg-white px-4 py-2 text-sm font-semibold text-[#B91C1C] hover:bg-[#FEF2F2] transition-colors"
                    >
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>{copied ? 'Copied' : 'Copy Summary'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setName('');
                        setEmail('');
                        setMessage('');
                        setSubmitted(false);
                      }}
                      className="min-h-[44px] px-3 py-2 text-sm font-semibold text-[#52525B] hover:text-[#18181B] underline underline-offset-4"
                    >
                      Send Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  action="https://api.web3forms.com/submit"
                  method="POST"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />

                  {(fieldErrors.name || fieldErrors.email || fieldErrors.message || submitError) && (
                    <div
                      role="alert"
                      className="rounded-lg border border-[#B91C1C] bg-[#FEF2F2] px-4 py-3 text-sm font-medium text-[#991B1B]"
                    >
                      {submitError || 'Please complete the highlighted fields before submitting.'}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="booking-name" className="block text-sm font-semibold text-[#18181B]">
                        Name <span aria-hidden="true" className="text-[#B91C1C]">*</span>
                      </label>
                      <input
                        id="booking-name"
                        name="name"
                        type="text"
                        required
                        aria-invalid={!!fieldErrors.name}
                        aria-describedby={fieldErrors.name ? 'booking-name-error' : undefined}
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder="Aoife Byrne"
                        className={`mt-1.5 min-h-[44px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#18181B] placeholder:text-[#71717A] focus:border-[#B91C1C] focus:outline-none ${
                          fieldErrors.name ? 'border-[#B91C1C]' : 'border-[#D4D4D8]'
                        }`}
                      />
                      {fieldErrors.name && (
                        <p id="booking-name-error" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-email" className="block text-sm font-semibold text-[#18181B]">
                        Email <span aria-hidden="true" className="text-[#B91C1C]">*</span>
                      </label>
                      <input
                        id="booking-email"
                        name="email"
                        type="email"
                        required
                        aria-invalid={!!fieldErrors.email}
                        aria-describedby={fieldErrors.email ? 'booking-email-error' : undefined}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: undefined }));
                        }}
                        placeholder="aoife@company.ie"
                        className={`mt-1.5 min-h-[44px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#18181B] placeholder:text-[#71717A] focus:border-[#B91C1C] focus:outline-none ${
                          fieldErrors.email ? 'border-[#B91C1C]' : 'border-[#D4D4D8]'
                        }`}
                      />
                      {fieldErrors.email && (
                        <p id="booking-email-error" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="booking-topic" className="block text-sm font-semibold text-[#18181B]">
                      Topic
                    </label>
                    <input
                      id="booking-topic"
                      name="topic"
                      type="text"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D4D4D8] bg-white px-3.5 py-2.5 text-sm text-[#18181B] focus:border-[#B91C1C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="booking-message" className="block text-sm font-semibold text-[#18181B]">
                      Message <span aria-hidden="true" className="text-[#B91C1C]">*</span>
                    </label>
                    <textarea
                      id="booking-message"
                      name="message"
                      rows={3}
                      required
                      aria-invalid={!!fieldErrors.message}
                      aria-describedby={fieldErrors.message ? 'booking-message-error' : undefined}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (fieldErrors.message) {
                          setFieldErrors((p) => ({ ...p, message: undefined }));
                        }
                      }}
                      placeholder="A short note on your team or preferred call times."
                      className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#18181B] placeholder:text-[#71717A] focus:border-[#B91C1C] focus:outline-none ${
                        fieldErrors.message ? 'border-[#B91C1C]' : 'border-[#D4D4D8]'
                      }`}
                    />
                    {fieldErrors.message && (
                      <p id="booking-message-error" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#B91C1C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#991B1B] disabled:opacity-70 transition-colors sm:w-auto sm:text-base"
                  >
                    {isSubmitting && (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    )}
                    <span>{isSubmitting ? 'Sending...' : 'Book a Chemistry Call'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#E4E4E7] pt-8 text-xs text-[#71717A] sm:flex-row sm:items-center">
          <p>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.coachName} · Executive Coaching Dublin &amp; Leadership Coach Ireland
          </p>
          <nav aria-label="Footer quick links" className="flex flex-wrap items-center gap-6">
            <a href="#services" className="hover:text-[#18181B] transition-colors">
              Services
            </a>
            <a href="#results" className="hover:text-[#18181B] transition-colors">
              Results
            </a>
            <a href="#quiz" className="hover:text-[#18181B] transition-colors">
              Free Quiz
            </a>
            <a href="#faqs" className="hover:text-[#18181B] transition-colors">
              FAQs
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};
