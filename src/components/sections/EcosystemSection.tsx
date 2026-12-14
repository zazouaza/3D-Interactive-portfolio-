import React from 'react';
import type { PortfolioData } from '../../types/portfolio';
import { TechLogoMark } from '../ui/TechLogos';

export interface EcosystemSectionProps {
  data: PortfolioData['ecosystem'];
}

export const EcosystemSection: React.FC<EcosystemSectionProps> = ({ data }) => {
  return (
    <section
      id="ecosystem"
      data-section="4"
      className="relative min-h-screen flex items-center px-6 py-24"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Half: Clear stage for receding Monolith & Particle Terrain */}
        <div className="hidden lg:block lg:col-span-5 pointer-events-none" aria-hidden="true" />

        {/* Right Half: Ecosystem Eyebrow + 2x4 Monochrome Tech Logo Grid */}
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[#888888] mb-8">
            {data.eyebrow}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {data.technologies.map((tech) => (
              <div
                key={tech.id}
                className="group glass-surface rounded-lg px-4 py-6 flex flex-col items-center justify-center gap-3 text-white/60 hover:text-white hover:border-white/30 transition-all duration-200"
              >
                <div className="transition-transform duration-200 group-hover:scale-105">
                  <TechLogoMark id={tech.id} />
                </div>
                <div className="flex flex-col items-center gap-0.5 text-center">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-white/85 group-hover:text-white transition-colors">
                    {tech.name}
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#888888]">
                    {tech.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
