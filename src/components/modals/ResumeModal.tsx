import React, { useEffect, useState } from 'react';
import { Check, Copy, Printer, X } from 'lucide-react';
import type { PortfolioData } from '../../types/portfolio';

export interface ResumeModalProps {
  open: boolean;
  identity: PortfolioData['identity'];
  resume: PortfolioData['resume'];
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  open,
  identity,
  resume,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyPlaintext = async () => {
    const lines = [
      `${identity.name} — ${identity.role}`,
      `${identity.email} | ${identity.location}`,
      '',
      'SUMMARY',
      resume.summary,
      '',
      'EXPERIENCE',
      ...resume.experience.flatMap((exp) => [
        `${exp.role} · ${exp.company} (${exp.period})`,
        ...exp.highlights.map((h) => `- ${h}`),
        '',
      ]),
      'EDUCATION',
      `${resume.education.degree} — ${resume.education.institution} (${resume.education.year})`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[88vh] bg-[#0a0a0c] border border-white/15 rounded-lg overflow-hidden flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-white/[0.1] flex items-center justify-between gap-4">
          <h2
            id="resume-modal-title"
            className="font-mono-tech text-xs uppercase tracking-[0.2em] text-white"
          >
            Curriculum Vitae
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyPlaintext}
              className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] px-3 py-1.5 rounded-sm border border-white/15 text-white/85 hover:text-white hover:border-white/35 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Text</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] px-3 py-1.5 rounded-sm border border-white/15 text-white/85 hover:text-white hover:border-white/35 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#888888] hover:text-white px-3 py-1.5 rounded-sm border border-white/10 hover:border-white/30 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8">
          <div className="border-b border-white/[0.08] pb-6">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-1">
              {identity.name}
            </h3>
            <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#888888] mb-4">
              {identity.role} · {identity.location} · {identity.email}
            </p>
            <p className="text-sm sm:text-base text-[#b3b3b3] leading-relaxed">
              {resume.summary}
            </p>
          </div>

          <div>
            <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#888888] mb-3">
              Core Competencies
            </h4>
            <p className="font-mono-tech text-xs text-white/90 leading-relaxed">
              {resume.competencies.join(' · ')}
            </p>
          </div>

          <div>
            <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#888888] mb-5">
              Experience
            </h4>
            <div className="space-y-6">
              {resume.experience.map((exp) => (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className="border border-white/[0.08] bg-white/[0.02] rounded-sm p-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3">
                    <div>
                      <p className="font-display text-base font-semibold text-white">
                        {exp.role}
                      </p>
                      <p className="text-xs text-[#888888]">
                        {exp.company} · {exp.location}
                      </p>
                    </div>
                    <span className="font-mono-tech text-xs text-[#888888]">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {exp.highlights.map((item, i) => (
                      <li
                        key={i}
                        className="text-sm text-white/85 leading-relaxed flex items-start gap-2.5"
                      >
                        <span className="text-[#888888] font-mono-tech text-xs mt-0.5">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-white/[0.08] pt-6">
            <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#888888] mb-2">
              Education
            </h4>
            <p className="font-display text-base font-semibold text-white">
              {resume.education.degree}
            </p>
            <p className="text-xs text-[#888888] mt-1">
              {resume.education.institution} · {resume.education.year}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
