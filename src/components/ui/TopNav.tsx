import React from 'react';

export interface TopNavProps {
  brandHandle: string;
  activeSection: number;
  onOpenContact: () => void;
}

const NAV_ITEMS = [
  { id: 'velocity', label: 'Architecture', sectionIdx: 1 },
  { id: 'metrics', label: 'Metrics', sectionIdx: 2 },
  { id: 'principles', label: 'Principles', sectionIdx: 3 },
  { id: 'ecosystem', label: 'Ecosystem', sectionIdx: 4 },
];

export const TopNav: React.FC<TopNavProps> = ({
  brandHandle,
  activeSection,
  onOpenContact,
}) => {
  return (
    <header className="fixed top-0 inset-x-0 z-30 pointer-events-auto border-b border-white/[0.08] bg-[#050505]/75">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Minimal Geometric SVG Icon + Brand Handle */}
        <a
          href="#hero"
          className="inline-flex items-center gap-3 text-white hover:opacity-85 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-sm"
          aria-label={`${brandHandle} Home`}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0 text-white"
          >
            <polygon
              points="12,2 21,7 21,17 12,22 3,17 3,7"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <polygon
              points="12,7 16.5,9.5 16.5,14.5 12,17 7.5,14.5 7.5,9.5"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeOpacity="0.65"
            />
            <line
              x1="12"
              y1="2"
              x2="12"
              y2="7"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeOpacity="0.5"
            />
          </svg>
          <span className="font-mono-tech text-xs sm:text-sm font-medium uppercase tracking-[0.2em]">
            {brandHandle}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.sectionIdx;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`font-mono-tech text-[11px] uppercase tracking-[0.18em] transition-colors whitespace-nowrap shrink-0 py-1 border-b ${
                  isActive
                    ? 'text-white border-white/70'
                    : 'text-[#888888] border-transparent hover:text-white hover:border-white/30'
                } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenContact}
            className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.16em] px-4 py-2 rounded-sm border border-white/15 bg-white/[0.04] text-white hover:bg-white/[0.1] hover:border-white/35 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            [ GET IN TOUCH ]
          </button>
        </div>
      </div>
    </header>
  );
};
