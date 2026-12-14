import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import type { ProjectCaseStudy } from '../../types/portfolio';
import { filterProjectsByCategory } from '../../utils/validation';

export interface ProjectsModalProps {
  open: boolean;
  projects: ProjectCaseStudy[];
  onClose: () => void;
}

export const ProjectsModal: React.FC<ProjectsModalProps> = ({
  open,
  projects,
  onClose,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeId, setActiveId] = useState<string>(projects[0]?.id ?? '');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const filteredProjects = useMemo(
    () => filterProjectsByCategory(projects, selectedCategory),
    [projects, selectedCategory],
  );

  const activeProject = useMemo(() => {
    return (
      filteredProjects.find((p) => p.id === activeId) ??
      filteredProjects[0] ??
      projects[0]
    );
  }, [filteredProjects, activeId, projects]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open || !activeProject) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80"
      role="dialog"
      aria-modal="true"
      aria-labelledby="projects-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[88vh] bg-[#0a0a0c] border border-white/15 rounded-lg overflow-hidden flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/[0.1] flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <h2
              id="projects-modal-title"
              className="font-mono-tech text-xs uppercase tracking-[0.2em] text-white whitespace-nowrap"
            >
              Engineering Case Studies
            </h2>
            <span className="hidden sm:inline text-xs text-[#888888]">
              {filteredProjects.length} selected architectures
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close projects showcase"
            className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#888888] hover:text-white px-3 py-1.5 rounded-sm border border-white/10 hover:border-white/30 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="px-6 py-3 border-b border-white/[0.08] flex items-center gap-2 overflow-x-auto">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  const next = filterProjectsByCategory(projects, cat);
                  if (next[0]) setActiveId(next[0].id);
                }}
                className={`font-mono-tech text-[11px] uppercase tracking-[0.14em] px-3.5 py-1.5 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#050505] font-medium'
                    : 'text-[#888888] hover:text-white bg-white/[0.03] border border-white/10'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Body Split */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Project Selector Rail */}
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-white/[0.08] divide-y divide-white/[0.06]">
            {filteredProjects.map((project, idx) => {
              const isSelected = project.id === activeProject.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveId(project.id)}
                  className={`w-full text-left px-6 py-5 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-white/[0.07]'
                      : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#888888]">
                      0{idx + 1} · {project.year}
                    </span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#888888]">
                      {project.category}
                    </span>
                  </div>
                  <p className="font-display text-base font-semibold text-white">
                    {project.title}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Case Study Detail */}
          <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-8">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.14em] text-[#888888] mb-3">
                <span>{activeProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeProject.year}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4">
                {activeProject.title}
              </h3>

              <p className="text-sm sm:text-base text-[#b3b3b3] leading-relaxed mb-8">
                {activeProject.summary}
              </p>

              {/* Impact Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
                {activeProject.impactMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="border border-white/10 bg-white/[0.02] rounded-sm px-4 py-3.5"
                  >
                    <p className="font-mono-tech text-xl font-semibold text-white mb-1">
                      {metric.value}
                    </p>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#888888]">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Architecture Notes */}
              <div className="mb-8">
                <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#888888] mb-3">
                  Architecture & Systems Notes
                </h4>
                <ul className="space-y-2.5">
                  {activeProject.architectureNotes.map((note, i) => (
                    <li
                      key={i}
                      className="text-sm text-white/85 leading-relaxed flex items-start gap-3"
                    >
                      <span
                        className="font-mono-tech text-xs text-[#888888] mt-0.5 shrink-0"
                        aria-hidden="true"
                      >
                        0{i + 1}
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack (clean typographic list) */}
              <div>
                <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#888888] mb-2">
                  Core Stack
                </h4>
                <p className="font-mono-tech text-xs text-white/90 leading-relaxed">
                  {activeProject.stack.join(' · ')}
                </p>
              </div>
            </div>

            {/* Links */}
            <div className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-4">
              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.14em] px-5 py-2.5 rounded-sm bg-white text-[#050505] font-medium hover:bg-white/90 transition-colors"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.14em] px-5 py-2.5 rounded-sm border border-white/15 bg-white/[0.04] text-white hover:bg-white/[0.1] transition-colors"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Source Repository</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
