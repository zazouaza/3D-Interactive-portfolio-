export interface BenchmarkSpec {
  id: string;
  label: string;
  value: string;
}

export interface ProductionMetric {
  id: string;
  target: number;
  decimals: number;
  prefix: string;
  suffix: string;
  displayValue: string;
  label: string;
}

export interface EngineeringPrinciple {
  id: string;
  icon: 'shield-check' | 'lock' | 'git-branch' | 'zap' | 'activity';
  label: string;
  detail: string;
}

export interface EcosystemTech {
  id: string;
  name: string;
  category: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  architectureNotes: string[];
  impactMetrics: { label: string; value: string }[];
  stack: string[];
  liveUrl: string;
  githubUrl: string;
}

export interface ResumeExperience {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface PortfolioData {
  identity: {
    name: string;
    brandHandle: string;
    role: string;
    email: string;
    location: string;
    availability: string;
    copyrightYear: string;
  };
  hero: {
    headline: string;
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
  };
  velocity: {
    headline: string;
    subtext: string;
    specs: BenchmarkSpec[];
  };
  metrics: {
    headline: string;
    items: ProductionMetric[];
  };
  principles: {
    headline: string;
    items: EngineeringPrinciple[];
  };
  ecosystem: {
    eyebrow: string;
    technologies: EcosystemTech[];
  };
  closing: {
    headline: string;
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
  };
  socials: {
    github: string;
    linkedin: string;
    x: string;
  };
  projects: ProjectCaseStudy[];
  resume: {
    summary: string;
    education: {
      degree: string;
      institution: string;
      year: string;
    };
    competencies: string[];
    experience: ResumeExperience[];
  };
}
