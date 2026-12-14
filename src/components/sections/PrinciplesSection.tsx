import React from 'react';
import {
  Activity,
  GitBranch,
  Lock,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import type { EngineeringPrinciple, PortfolioData } from '../../types/portfolio';

export interface PrinciplesSectionProps {
  data: PortfolioData['principles'];
}

function renderPrincipleIcon(icon: EngineeringPrinciple['icon']) {
  const cls = 'w-4 h-4 text-white/90 shrink-0';
  switch (icon) {
    case 'shield-check':
      return <ShieldCheck className={cls} strokeWidth={1.5} aria-hidden="true" />;
    case 'lock':
      return <Lock className={cls} strokeWidth={1.5} aria-hidden="true" />;
    case 'git-branch':
      return <GitBranch className={cls} strokeWidth={1.5} aria-hidden="true" />;
    case 'zap':
      return <Zap className={cls} strokeWidth={1.5} aria-hidden="true" />;
    case 'activity':
    default:
      return <Activity className={cls} strokeWidth={1.5} aria-hidden="true" />;
  }
}

export const PrinciplesSection: React.FC<PrinciplesSectionProps> = ({ data }) => {
  return (
    <section
      id="principles"
      data-section="3"
      className="relative min-h-screen flex items-center px-6 py-24"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Half: Completely clear for the 3D Glass Cube & Monolith */}
        <div className="hidden lg:block lg:col-span-5 pointer-events-none" aria-hidden="true" />

        {/* Right Half: Headline + 5 Engineering Principles */}
        <div className="lg:col-span-6 lg:col-start-7 flex flex-col gap-6">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#888888] mb-3">
              03 · Security & Containerization
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-[1.08] text-balance">
              {data.headline}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {data.items.map((item, idx) => (
              <div
                key={item.id}
                className={`glass-surface rounded-lg px-4 py-4 flex items-start gap-3.5 hover:border-white/30 transition-colors ${
                  idx === data.items.length - 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="w-8 h-8 rounded-sm border border-white/15 bg-white/[0.04] flex items-center justify-center shrink-0 mt-0.5">
                  {renderPrincipleIcon(item.icon)}
                </div>
                <div>
                  <span className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-white font-medium mb-1">
                    {item.label}
                  </span>
                  <p className="text-xs text-[#9a9aa0] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
