export type Domain = 'ai' | 'web' | 'bot' | 'tools' | 'trading' | 'script' | 'science' | 'infra' | 'learning';

export interface IdeaSeed {
  mood: string;
  domain: Domain;
  stack: string;
  constraint: string;
  companion?: string;
}

export interface ProjectBrief {
  title: string;
  summary: string;
  whyItFeelsReal: string;
  mood: string;
  domains: Domain[];
  stack: string[];
  constraint: string;
  recommendedDays: string;
  storyPrompt: string;
}
