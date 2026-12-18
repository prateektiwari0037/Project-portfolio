export type ThemeMode = 'dark' | 'light';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image?: string;
  initials: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
  bio?: string;
  skills?: string[];
  education?: string;
  contributions?: string[];
  resume?: string;
}

export type FeatureImplementationStatus = 'core' | 'planned' | 'configurable';

export interface ProjectFeature {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: string;
  status: FeatureImplementationStatus;
  statusLabel: string;
}

export type TechnologyCategory =
  'Frontend & UI' | 'Backend & Data' | 'AI & Vision' | 'Security & Comms' | 'Testing & QA';

export interface ProjectTechnology {
  id: string;
  layer: string;
  name: string;
  category: TechnologyCategory;
  purpose: string;
  details: string;
  icon: string;
  status: 'current' | 'planned';
}

export interface ArchitectureStage {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  details: string;
  icon: string;
}

export interface ProjectApplication {
  id: string;
  title: string;
  purpose: string;
  icon: string;
}

export interface ProblemChallenge {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  tagline: string;
  subtitle: string;
  attribution: string;
  description: string;
  problemStatement: {
    summary: string;
    challenges: ProblemChallenge[];
  };
  solution: {
    summary: string;
    humanInTheLoopNote: string;
    objectives: string[];
  };
  features: ProjectFeature[];
  technologies: ProjectTechnology[];
  architecture: ArchitectureStage[];
  applications: ProjectApplication[];
  screenshots: string[];
  repositoryUrl: string;
  demoUrl: string;
  demoVideoUrl?: string;
  contributors: string[];
  implementationStatus: string;
  featured: boolean;
}

export interface ContactVisibilityConfig {
  showEmail: boolean;
  showPhone: boolean;
}

export interface SiteConfig {
  teamName: string;
  primaryTagline: string;
  secondaryTagline: string;
  eyebrow: string;
  description: string;
  footerTagline: string;
  logo: string;
  siteUrl: string;
  defaultTheme: ThemeMode;
  seo: {
    title: string;
    description: string;
    ogImage: string;
  };
  contactVisibility: ContactVisibilityConfig;
  downloadConfig: {
    teamPortfolioFilename: string;
    projectBriefFilename: string;
    zipBundleFilename: string;
  };
}
