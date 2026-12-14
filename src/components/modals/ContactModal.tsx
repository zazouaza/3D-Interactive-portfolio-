import React, { useEffect, useState } from 'react';
import { Check, Copy, Send, X } from 'lucide-react';
import {
  validateContactForm,
  type ContactFormErrors,
} from '../../utils/validation';

export interface ContactModalProps {
  open: boolean;
  emailAddress: string;
  nameOwner: string;
  onClose: () => void;
}

const TOPICS = [
  'Senior Engineering Role',
  'Architecture Advisory',
  'Distributed Systems Build',
  'General Inquiry',
];

export const ContactModal: React.FC<ContactModalProps> = ({
  open,
  emailAddress,
  nameOwner,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [deliveryId, setDeliveryId] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const check = validateContactForm({ name, email, topic, message });
    if (!check.valid) {
      setErrors(check.errors);
      setSubmitError(null);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          topic,
          message: message.trim(),
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        id?: string | null;
        error?: string;
        errors?: ContactFormErrors;
      } | null;

      if (!response.ok || !data?.ok) {
        if (data?.errors) {
          setErrors(data.errors);
        }
        setSubmitError(
          data?.error ||
            'Unable to send consultation request right now. Please try direct email.',
        );
        return;
      }

      setDeliveryId(data.id ?? null);
      setSubmitted(true);
    } catch {
      setSubmitError(
        'Network error while sending consultation request. Please check your connection or use direct email.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic(TOPICS[0]);
    setMessage('');
    setErrors({});
    setSubmitError(null);
    setDeliveryId(null);
    setSubmitted(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#0a0a0c] border border-white/15 rounded-lg overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-white/[0.1] flex items-center justify-between gap-4">
          <h2
            id="contact-modal-title"
            className="font-mono-tech text-xs uppercase tracking-[0.2em] text-white"
          >
            Start a Conversation
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#888888] hover:text-white px-3 py-1.5 rounded-sm border border-white/10 hover:border-white/30 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {/* Direct Email Copy Strip */}
          <div className="mb-6 p-4 rounded-sm border border-white/10 bg-white/[0.02] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#888888] mb-1">
                Direct Channel
              </p>
              <p className="font-mono-tech text-sm text-white select-all">
                {emailAddress}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] px-4 py-2 rounded-sm border border-white/15 bg-white/[0.04] text-white hover:bg-white/[0.1] transition-colors shrink-0 cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          {submitted ? (
            <div
              className="py-8 text-center border border-white/10 bg-white/[0.02] rounded-sm px-6"
              role="status"
            >
              <div className="w-10 h-10 rounded-full border border-white/25 bg-white/10 flex items-center justify-center mx-auto mb-4">
                <Check className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-semibold text-white mb-2">
                Consultation request sent to {nameOwner}
              </h3>
              <p className="text-sm text-[#888888] max-w-md mx-auto mb-6">
                Thank you, {name}. Your consultation inquiry regarding{' '}
                <span className="text-white">{topic}</span> has been delivered.
                Expect a direct reply at <span className="text-white">{email}</span>.
              </p>
              {deliveryId && (
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#666666] mb-6">
                  Ref · {deliveryId}
                </p>
              )}
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="font-mono-tech text-xs uppercase tracking-[0.14em] px-5 py-2.5 rounded-sm border border-white/15 text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                >
                  Send Another
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="font-mono-tech text-xs uppercase tracking-[0.14em] px-5 py-2.5 rounded-sm bg-white text-[#050505] font-medium hover:bg-white/90 transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#888888] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Alex Rivera"
                    className="w-full px-3.5 py-2.5 rounded-sm bg-[#050505] border border-white/15 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-white/50"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-400" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#888888] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="alex@company.com"
                    className="w-full px-3.5 py-2.5 rounded-sm bg-[#050505] border border-white/15 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-white/50"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#888888] mb-1.5"
                >
                  Engagement Scope
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-sm bg-[#050505] border border-white/15 text-sm text-white focus:outline-none focus:border-white/50"
                >
                  {TOPICS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#888888] mb-1.5"
                >
                  Project / Role Brief
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder="Share timeline, architecture context, or role details..."
                  className="w-full px-3.5 py-2.5 rounded-sm bg-[#050505] border border-white/15 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-white/50 resize-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-400" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="p-3.5 rounded-sm border border-red-400/30 bg-red-950/30 text-xs text-red-200 leading-relaxed"
                >
                  {submitError}
                </div>
              )}

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={isSubmitting}
                  className="font-mono-tech text-xs uppercase tracking-[0.14em] px-5 py-2.5 rounded-sm border border-white/15 text-[#888888] hover:text-white disabled:opacity-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.16em] px-6 py-2.5 rounded-sm bg-white text-[#050505] font-medium hover:bg-white/90 disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
