import { ideaSeeds } from '../data/ideas';
import { storyHooks } from '../data/storyHooks';
import { Domain, IdeaSeed, ProjectBrief } from '../types';

const durationNotes = [
  'Tunnel a few evenings until the first beta feels ready.',
  'Treat it like a study sprint—two long weekends with no distraction.',
  'Use it as a rainy-day plan across three micro-sessions in the same week.',
  'Dedicate one monthly hack night and keep the rest as sketch notes.'
];

const flowNotes = [
  'Start with a quick mock-up, then move to a single working endpoint.',
  'Map the state before writing code, so the flow stays tidy.',
  'Ship the interface before the analytics to keep momentum up.',
  'Prototype in the console and only later wrap it with a UI.'
];

const domainTags: Record<Domain, string[]> = {
  ai: ['generative', 'assistant', 'agent'],
  web: ['experience', 'dashboard', 'web-story'],
  bot: ['chatty', 'workflow', 'listener'],
  tools: ['workflow', 'automation', 'helper'],
  trading: ['signals', 'strategy', 'risk-lite'],
  script: ['cron', 'batch', 'ops'],
  science: ['lab', 'sim', 'field-notebook'],
  infra: ['ops', 'deploy', 'craft'],
  learning: ['course', 'journal', 'guide']
};

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function splitStack(stack: string): string[] {
  return stack.split(/[,+]/).map((chunk) => chunk.trim()).filter(Boolean);
}

function buildTitle(seed: IdeaSeed): string {
  const tone = seed.mood.split(' ').map((part) => part[0].toUpperCase() + part.slice(1)).join(' ');
  const descriptor = pickRandom(domainTags[seed.domain] ?? []);
  return `${tone} ${descriptor ?? 'Pulse'}`;
}

function buildSummary(seed: IdeaSeed): string {
  const flow = pickRandom(flowNotes);
  return `A ${seed.mood} experiment in ${seed.domain} that leans on ${seed.stack} so I can ${seed.constraint.toLowerCase()}. ${flow}`;
}

function buildWhy(seed: IdeaSeed): string {
  const detail = seed.companion ? `It feels honest because of ${seed.companion}.` : 'It feels honest because it matches a real notebook note.';
  return `${detail} Keeping the constraint in mind keeps it human.`;
}

function buildStoryPrompt(seed: IdeaSeed): string {
  const duration = pickRandom(durationNotes);
  const hook = pickRandom(storyHooks);
  return `Narrate the night when you followed the constraint (“${seed.constraint}”) and used ${seed.stack} to finish ${duration.toLowerCase()} ${hook}.`;
}

export function craftBrief(seedOverride?: IdeaSeed): ProjectBrief {
  const seed = seedOverride ?? pickRandom(ideaSeeds);
  const stack = splitStack(seed.stack);
  const extraStack = pickRandom(['Playwright', 'Supabase', 'ChatGPT', 'DaisyUI', 'Redis']);

  return {
    title: buildTitle(seed),
    summary: buildSummary(seed),
    whyItFeelsReal: buildWhy(seed),
    mood: seed.mood,
    domains: [seed.domain],
    stack: [...stack, extraStack].filter(Boolean),
    constraint: seed.constraint,
    recommendedDays: pickRandom(durationNotes),
    storyPrompt: buildStoryPrompt(seed)
  };
}
