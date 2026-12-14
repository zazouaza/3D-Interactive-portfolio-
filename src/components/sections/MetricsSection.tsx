import React, { useEffect, useRef, useState } from 'react';
import type { PortfolioData } from '../../types/portfolio';
import { formatMetricValue } from '../../utils/choreography';

export interface MetricsSectionProps {
  data: PortfolioData['metrics'];
  reducedMotion: boolean;
}

export const MetricsSection: React.FC<MetricsSectionProps> = ({
  data,
  reducedMotion,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [counts, setCounts] = useState<string[]>(() =>
    data.items.map((item) => item.displayValue),
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEntered) return;

    if (reducedMotion) {
      setCounts(data.items.map((item) => item.displayValue));
      return;
    }

    let rafId = 0;
    const duration = 1200;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setCounts(
        data.items.map((item) =>
          formatMetricValue(
            item.target,
            t,
            item.decimals,
            item.prefix,
            item.suffix,
          ),
        ),
      );
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setCounts(data.items.map((item) => item.displayValue));
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [hasEntered, data.items, reducedMotion]);

  const leftItems = data.items.slice(0, 2);
  const rightItems = data.items.slice(2, 4);

  return (
    <section
      ref={sectionRef}
      id="metrics"
      data-section="2"
      className="relative min-h-screen flex items-center px-6 py-24"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Flank: Eyebrow + Headline + First 2 Metrics */}
        <div className="lg:col-span-3 flex flex-col gap-5">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#888888] mb-3">
              02 · Production Impact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-[1.08] text-balance">
              {data.headline}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {leftItems.map((item, idx) => (
              <div
                key={item.id}
                className="glass-surface rounded-lg px-6 py-5 flex flex-col items-start text-left"
              >
                <span
                  data-testid={`metric-value-${item.id}`}
                  className="font-mono-tech text-3xl sm:text-4xl font-semibold text-white tracking-tight mb-1.5"
                >
                  {counts[idx]}
                </span>
                <span className="text-xs sm:text-sm text-[#9a9aa0] leading-snug">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Center Stage: Completely unobstructed open window for the giant 3D Monolith & Particle Wave */}
        <div
          className="hidden lg:block lg:col-span-6 min-h-[55vh] pointer-events-none"
          aria-hidden="true"
        />

        {/* Right Flank: Remaining 2 Metrics */}
        <div className="lg:col-span-3 flex flex-col gap-4 lg:pt-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {rightItems.map((item, idx) => (
              <div
                key={item.id}
                className="glass-surface rounded-lg px-6 py-5 flex flex-col items-start text-left"
              >
                <span
                  data-testid={`metric-value-${item.id}`}
                  className="font-mono-tech text-3xl sm:text-4xl font-semibold text-white tracking-tight mb-1.5"
                >
                  {counts[idx + 2]}
                </span>
                <span className="text-xs sm:text-sm text-[#9a9aa0] leading-snug">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
