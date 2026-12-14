import React from 'react';
import type { PortfolioData } from '../../types/portfolio';

export interface HeroSectionProps {
  data: PortfolioData['hero'];
  role: string;
  onOpenProjects: () => void;
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  data,
  role,
  onOpenProjects,
  onOpenResume,
}) => {
  return (
    <section
      id="hero"
      data-section="0"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-12 text-center overflow-hidden"
    >
      {/* Subtle atmospheric top glow */}
      <div className="hero-caustics opacity-55" aria-hidden="true" />

      <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
        <p className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#a1a1aa] mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
          {role}
        </p>

        <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-medium text-white/95 leading-[1.12] text-balance max-w-xl mb-4 drop-shadow-[0_4px_22px_rgba(0,0,0,0.95)]">
          {data.headline}
        </h1>

        <p className="text-sm sm:text-[15px] text-[#d4d4d8] max-w-md leading-relaxed mb-8 [text-shadow:0_2px_16px_rgba(0,0,0,0.95)]">
          {data.subtext}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={onOpenProjects}
            className="font-mono-tech text-[11px] uppercase tracking-[0.16em] px-5 py-2.5 rounded-sm bg-white text-[#050505] font-medium hover:bg-white/90 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white shadow-lg"
          >
            {data.primaryCta}
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="font-mono-tech text-[11px] uppercase tracking-[0.16em] px-5 py-2.5 rounded-sm glass-surface text-white hover:bg-white/[0.08] hover:border-white/30 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            {data.secondaryCta}
          </button>
        </div>
      </div>

      <div className="relative z-10 mt-14 sm:mt-20 flex flex-col items-center gap-2 text-[#888888]">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.25em]">
          Scroll to inspect architecture
        </span>
        <span className="block w-px h-7 bg-gradient-to-b from-white/40 to-transparent" aria-hidden="true" />
      </div>
    </section>
  );
};
