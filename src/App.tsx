import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { PortfolioData } from './types/portfolio';
import { computeSceneChoreography } from './utils/choreography';
import { detectSoftwareWebGL } from './utils/webglDetect';
import { PortfolioCanvas } from './components/scene/PortfolioCanvas';
import { TopNav } from './components/ui/TopNav';
import { HeroSection } from './components/sections/HeroSection';
import { VelocitySection } from './components/sections/VelocitySection';
import { MetricsSection } from './components/sections/MetricsSection';
import { PrinciplesSection } from './components/sections/PrinciplesSection';
import { EcosystemSection } from './components/sections/EcosystemSection';
import { ClosingSection } from './components/sections/ClosingSection';
import { ProjectsModal } from './components/modals/ProjectsModal';
import { ResumeModal } from './components/modals/ResumeModal';
import { ContactModal } from './components/modals/ContactModal';

gsap.registerPlugin(ScrollTrigger);

export const PORTFOLIO_DATA: PortfolioData = {
  identity: {
    name: 'ALEXANDER VANCE',
    brandHandle: 'VANCE.DEV',
    role: 'Principal Full-Stack & Distributed Systems Engineer',
    email: 'hello@vance.dev',
    location: 'San Francisco, CA',
    availability: 'Open to Senior Roles & Architecture Advisory',
    copyrightYear: '2026',
  },
  hero: {
    headline: 'Resilient systems built for scale & zero downtime.',
    subtext:
      'Full-Stack & Distributed Systems Software Engineer crafting high-throughput backends, cloud-native infrastructure, and interactive web architectures.',
    primaryCta: '[ VIEW PROJECTS ]',
    secondaryCta: '[ RESUME / CV ]',
  },
  velocity: {
    headline: 'Ship features in hours — not weeks.',
    subtext:
      'Streamlining CI/CD pipelines, automating cloud deployments, and architecting strictly typed, maintainable codebases.',
    specs: [
      {
        id: 'frontend',
        label: 'Frontend Architecture',
        value: 'React 19 / Next.js / TypeScript / WebGL',
      },
      {
        id: 'backend',
        label: 'Backend & Distributed',
        value: 'Go / Node.js / Rust / gRPC',
      },
      {
        id: 'data',
        label: 'Data & Storage',
        value: 'PostgreSQL / Redis / Kafka',
      },
      {
        id: 'cloud',
        label: 'Cloud & DevOps',
        value: 'AWS / Kubernetes / Docker / Terraform',
      },
      {
        id: 'latency',
        label: 'P99 API Latency',
        value: '< 18ms',
      },
    ],
  },
  metrics: {
    headline: 'Code that performs in production',
    items: [
      {
        id: 'uptime',
        target: 99.99,
        decimals: 2,
        prefix: '',
        suffix: '%',
        displayValue: '99.99%',
        label: 'Uptime across prod clusters',
      },
      {
        id: 'requests',
        target: 1.4,
        decimals: 1,
        prefix: '',
        suffix: 'M+',
        displayValue: '1.4M+',
        label: 'Daily active requests handled',
      },
      {
        id: 'repos',
        target: 42,
        decimals: 0,
        prefix: '',
        suffix: '',
        displayValue: '42',
        label: 'Open-source repos & packages',
      },
      {
        id: 'cost',
        target: 65,
        decimals: 0,
        prefix: '-',
        suffix: '%',
        displayValue: '-65%',
        label: 'Cloud infrastructure cost reduction',
      },
    ],
  },
  principles: {
    headline: 'Engineered by design',
    items: [
      {
        id: 'type-safety',
        icon: 'shield-check',
        label: 'End-to-End Type Safety',
        detail: 'Strict schemas from database migrations to WebGL client state.',
      },
      {
        id: 'zero-trust',
        icon: 'lock',
        label: 'Zero-Trust Security',
        detail: 'mTLS service meshes, short-lived tokens, and isolated workloads.',
      },
      {
        id: 'cicd',
        icon: 'git-branch',
        label: 'Automated CI/CD',
        detail: 'Canary rollouts, immutable artifacts, and sub-3-minute pipelines.',
      },
      {
        id: 'edge',
        icon: 'zap',
        label: 'Edge-Cached Delivery',
        detail: 'Global anycast routing with deterministic cache invalidation.',
      },
      {
        id: 'observability',
        icon: 'activity',
        label: 'Full Observability',
        detail: 'OpenTelemetry traces, structured logs, and SLO burn-rate alerts.',
      },
    ],
  },
  ecosystem: {
    eyebrow: "TECHNOLOGIES & PLATFORMS I'VE SHIPPED WITH",
    technologies: [
      { id: 'aws', name: 'AWS', category: 'Cloud' },
      { id: 'kubernetes', name: 'Kubernetes', category: 'Orchestration' },
      { id: 'postgresql', name: 'PostgreSQL', category: 'Database' },
      { id: 'typescript', name: 'TypeScript', category: 'Language' },
      { id: 'docker', name: 'Docker', category: 'Containers' },
      { id: 'redis', name: 'Redis', category: 'In-Memory' },
      { id: 'rust', name: 'Rust', category: 'Systems' },
      { id: 'vercel', name: 'Vercel', category: 'Edge' },
    ],
  },
  closing: {
    headline: "Let's build something extraordinary.",
    subtext:
      'Currently open to senior software engineering roles, technical architecture advisory, and select builds.',
    primaryCta: '[ START A CONVERSATION ]',
    secondaryCta: '[ GITHUB ]',
  },
  socials: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    x: 'https://x.com',
  },
  projects: [
    {
      id: 'aegis-mesh',
      title: 'Aegis Control Plane',
      category: 'Distributed Systems',
      year: '2026',
      summary:
        'Multi-region gRPC edge router and adaptive rate-limiting mesh sustaining 1.4M+ daily requests across 14 availability zones with sub-18ms P99 latency.',
      architectureNotes: [
        'Implemented lock-free token-bucket state synchronization in Rust using CRDT gossip over QUIC.',
        'Zero-downtime blue/green Envoy config hot-reloading backed by etcd watch streams.',
        'Automated chaos fault-injection suite verifying graceful circuit breaking under 40% node loss.',
      ],
      impactMetrics: [
        { label: 'P99 Latency', value: '14.2ms' },
        { label: 'Peak Throughput', value: '82k rps' },
        { label: 'Availability', value: '99.99%' },
      ],
      stack: ['Rust', 'Go', 'gRPC', 'Envoy', 'Kubernetes', 'Terraform'],
      liveUrl: 'https://github.com',
      githubUrl: 'https://github.com',
    },
    {
      id: 'chronos-stream',
      title: 'Chronos Event Ledger',
      category: 'Cloud Infrastructure',
      year: '2025',
      summary:
        'High-throughput financial event ingestion pipeline processing idempotent ledger mutations with deterministic replay and real-time anomaly detection.',
      architectureNotes: [
        'Partitioned Kafka consumer topology in Go with outbox-pattern transactional guarantees in PostgreSQL.',
        'Tiered S3 Parquet cold compaction reducing storage footprint and AWS compute spend by 65%.',
        'End-to-end OpenTelemetry distributed tracing from edge ingestion down to storage shards.',
      ],
      impactMetrics: [
        { label: 'Cost Reduction', value: '-65%' },
        { label: 'Daily Events', value: '48M+' },
        { label: 'Replay Speed', value: '1.2M/min' },
      ],
      stack: ['Go', 'Kafka', 'PostgreSQL', 'Redis', 'AWS EKS', 'OpenTelemetry'],
      liveUrl: 'https://github.com',
      githubUrl: 'https://github.com',
    },
    {
      id: 'orbital-canvas',
      title: 'Orbital Telemetry Studio',
      category: 'Developer Tooling',
      year: '2025',
      summary:
        'Browser-based WebGL2 & TypeScript observability cockpit streaming live cluster topology graphs, memory flamegraphs, and latency heatmaps at 60fps.',
      architectureNotes: [
        'Binary WebSocket framing decoded inside dedicated Web Workers to keep main UI thread under 4ms.',
        'Instanced Three.js node rendering supporting 25,000+ concurrent service edges without GC spikes.',
        'Strict TypeScript schema codegen shared directly between Rust telemetry collectors and React 19 UI.',
      ],
      impactMetrics: [
        { label: 'Render Budget', value: '< 4ms' },
        { label: 'Graph Nodes', value: '25,000+' },
        { label: 'Bundle Size', value: '118 KB' },
      ],
      stack: ['React 19', 'TypeScript', 'Three.js', 'WebSockets', 'Web Workers'],
      liveUrl: 'https://github.com',
      githubUrl: 'https://github.com',
    },
    {
      id: 'kestrel-ci',
      title: 'Kestrel Ephemeral Runners',
      category: 'Cloud Infrastructure',
      year: '2024',
      summary:
        'On-demand Firecracker microVM build orchestrator cutting monorepo CI wait times from 22 minutes to under 3 minutes with content-addressed layer caching.',
      architectureNotes: [
        'Custom snapshot warm-pool daemon booting isolated Linux microVMs in 140ms.',
        'Distributed NVMe remote build cache with cryptographic provenance attestations.',
        'Declarative GitHub Actions & Terraform modules adopted across 18 engineering squads.',
      ],
      impactMetrics: [
        { label: 'VM Boot Time', value: '140ms' },
        { label: 'CI Speedup', value: '7.4x' },
        { label: 'Cache Hit Rate', value: '94%' },
      ],
      stack: ['Go', 'Firecracker', 'Docker', 'AWS', 'Terraform', 'TypeScript'],
      liveUrl: 'https://github.com',
      githubUrl: 'https://github.com',
    },
  ],
  resume: {
    summary:
      'Principal Full-Stack & Distributed Systems Engineer with 9+ years designing low-latency backend services, Kubernetes cloud infrastructure, and precision TypeScript/WebGL web platforms.',
    education: {
      degree: 'M.S. in Computer Science (Distributed Systems)',
      institution: 'University of California, Berkeley',
      year: '2017',
    },
    competencies: [
      'Distributed Systems & Consensus',
      'TypeScript / React 19 / Next.js / WebGL',
      'Go & Rust High-Throughput Services',
      'PostgreSQL Internals & Event Sourcing',
      'Kubernetes / AWS / Terraform',
      'Zero-Trust mTLS & OpenTelemetry',
    ],
    experience: [
      {
        role: 'Principal Systems Architect',
        company: 'Helios Cloud Infrastructure',
        period: '2023 — Present',
        location: 'San Francisco, CA',
        highlights: [
          'Architected multi-region Rust/Go edge control plane handling 1.4M+ daily requests at <18ms P99.',
          'Consolidated fragmented AWS workloads onto auto-scaled EKS spot fleets, reducing infra spend by 65%.',
          'Standardized end-to-end TypeScript & Protobuf contracts across 14 product and platform squads.',
        ],
      },
      {
        role: 'Staff Software Engineer',
        company: 'Vanguard Data Platforms',
        period: '2020 — 2023',
        location: 'San Francisco, CA',
        highlights: [
          'Led migration from monolithic Python APIs to event-driven Go & Kafka microservices with 99.99% uptime.',
          'Built real-time React + WebGL cluster telemetry dashboard used daily by 400+ SREs and engineers.',
        ],
      },
      {
        role: 'Senior Full-Stack Engineer',
        company: 'Northstar Labs',
        period: '2017 — 2020',
        location: 'Seattle, WA',
        highlights: [
          'Designed PostgreSQL sharding layer and Redis read-through cache sustaining 40x traffic spikes.',
          'Automated zero-downtime CI/CD pipelines with Terraform and Docker across staging and prod.',
        ],
      },
    ],
  },
};

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<number>(0);

  const [activeSection, setActiveSection] = useState<number>(0);
  const [projectsOpen, setProjectsOpen] = useState<boolean>(false);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [contactOpen, setContactOpen] = useState<boolean>(false);

  const [isSoftwareGl] = useState<boolean>(() => detectSoftwareWebGL());
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.dataset.softwareGl = isSoftwareGl ? 'true' : 'false';
  }, [isSoftwareGl]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    document.body.dataset.section = String(activeSection);
  }, [activeSection]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;
        const { activeSectionIndex } = computeSceneChoreography(self.progress);
        setActiveSection((prev) =>
          prev === activeSectionIndex ? prev : activeSectionIndex,
        );
      },
    });

    const onScrollFallback = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      scrollProgressRef.current = p;
      const { activeSectionIndex } = computeSceneChoreography(p);
      setActiveSection((prev) =>
        prev === activeSectionIndex ? prev : activeSectionIndex,
      );
    };

    window.addEventListener('scroll', onScrollFallback, { passive: true });
    return () => {
      trigger.kill();
      window.removeEventListener('scroll', onScrollFallback);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen bg-[#050505] text-white"
    >
      {/* Fixed 3D WebGL Scrollytelling Background */}
      <PortfolioCanvas
        scrollProgressRef={scrollProgressRef}
        isSoftwareGl={isSoftwareGl}
        reducedMotion={reducedMotion}
      />

      {/* Subtle CSS Film Grain Overlay */}
      <div className="film-grain-overlay" aria-hidden="true" />

      {/* Fixed Top Navigation */}
      <TopNav
        brandHandle={PORTFOLIO_DATA.identity.brandHandle}
        activeSection={activeSection}
        onOpenContact={() => setContactOpen(true)}
      />

      {/* 6 Full-Viewport Scroll Sections */}
      <main className="relative z-10">
        <HeroSection
          data={PORTFOLIO_DATA.hero}
          role={PORTFOLIO_DATA.identity.role}
          onOpenProjects={() => setProjectsOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <VelocitySection data={PORTFOLIO_DATA.velocity} />

        <MetricsSection
          data={PORTFOLIO_DATA.metrics}
          reducedMotion={reducedMotion}
        />

        <PrinciplesSection data={PORTFOLIO_DATA.principles} />

        <EcosystemSection data={PORTFOLIO_DATA.ecosystem} />

        <ClosingSection
          data={PORTFOLIO_DATA.closing}
          identity={PORTFOLIO_DATA.identity}
          socials={PORTFOLIO_DATA.socials}
          onOpenContact={() => setContactOpen(true)}
        />
      </main>

      {/* Interactive Modals */}
      <ProjectsModal
        open={projectsOpen}
        projects={PORTFOLIO_DATA.projects}
        onClose={() => setProjectsOpen(false)}
      />

      <ResumeModal
        open={resumeOpen}
        identity={PORTFOLIO_DATA.identity}
        resume={PORTFOLIO_DATA.resume}
        onClose={() => setResumeOpen(false)}
      />

      <ContactModal
        open={contactOpen}
        emailAddress={PORTFOLIO_DATA.identity.email}
        nameOwner={PORTFOLIO_DATA.identity.name}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
