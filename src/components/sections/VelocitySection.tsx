import React from 'react';
import type { PortfolioData } from '../../types/portfolio';

export interface VelocitySectionProps {
  data: PortfolioData['velocity'];
}

export const VelocitySection: React.FC<VelocitySectionProps> = ({ data }) => {
  return (
    <section
      id="velocity"
      data-section="1"
      className="relative min-h-screen flex items-center px-6 py-24"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Half: Reserved completely clear for the 3D Monolith */}
        <div className="hidden lg:block lg:col-span-5 pointer-events-none" aria-hidden="true" />

        {/* Right Half: Velocity Copy + Frosted-Glass Technical Specification Table */}
        <div className="lg:col-span-6 lg:col-start-7 flex flex-col gap-6">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#888888] mb-3">
              01 · Engineering Velocity & Stack
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-[1.08] text-balance mb-3">
              {data.headline}
            </h2>
            <p className="text-sm sm:text-base text-[#9a9aa0] leading-relaxed max-w-xl">
              {data.subtext}
            </p>
          </div>

          <div className="glass-surface rounded-lg overflow-hidden shadow-2xl">
            <div className="px-5 py-3.5 border-b border-white/[0.08] flex items-center justify-between">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/85">
                Technical Architecture Benchmarks
              </span>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#888888]">
                Prod Spec
              </span>
            </div>

            <div className="divide-y divide-white/[0.08]">
              {data.specs.map((spec) => (
                <div
                  key={spec.id}
                  className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 hover:bg-white/[0.03] transition-colors"
                >
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#888888]">
                    {spec.label}
                  </span>
                  <span className="font-mono-tech text-xs sm:text-[13px] text-white font-medium sm:text-right">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
