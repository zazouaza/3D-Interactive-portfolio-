import React from 'react';
import type { PortfolioData } from '../../types/portfolio';

export interface ClosingSectionProps {
  data: PortfolioData['closing'];
  identity: PortfolioData['identity'];
  socials: PortfolioData['socials'];
  onOpenContact: () => void;
}

export const ClosingSection: React.FC<ClosingSectionProps> = ({
  data,
  identity,
  socials,
  onOpenContact,
}) => {
  return (
    <section
      id="closing"
      data-section="5"
      className="relative min-h-screen flex flex-col justify-between px-6 pt-28 pb-10"
    >
      <div aria-hidden="true" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Half: Clear stage for dissolving monolith & caustic rays */}
        <div className="hidden lg:block lg:col-span-5 pointer-events-none" aria-hidden="true" />

        {/* Right Half: Closing CTA */}
        <div className="lg:col-span-6 lg:col-start-7 flex flex-col items-start text-left">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#888888] mb-4">
            {identity.availability}
          </p>

          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.06] text-balance mb-5">
            {data.headline}
          </h2>

          <p className="text-sm sm:text-base text-[#9a9aa0] max-w-lg leading-relaxed mb-8">
            {data.subtext}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenContact}
              className="font-mono-tech text-xs uppercase tracking-[0.16em] px-6 py-3 rounded-sm bg-white text-[#050505] font-medium hover:bg-white/90 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {data.primaryCta}
            </button>

            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech text-xs uppercase tracking-[0.16em] px-6 py-3 rounded-sm glass-surface text-white hover:bg-white/[0.08] hover:border-white/30 transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              {data.secondaryCta}
            </a>
          </div>
        </div>
      </div>

      {/* Minimal Bottom Footer */}
      <footer className="max-w-7xl mx-auto w-full pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#888888]">
          © {identity.copyrightYear} {identity.name} · {identity.location}
        </p>

        <div className="flex items-center gap-6">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#888888] hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#888888] hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={socials.x}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#888888] hover:text-white transition-colors"
          >
            X
          </a>
        </div>
      </footer>
    </section>
  );
};
