import { ProjectBrief } from './types';

export function formatBriefSummary(brief: ProjectBrief): string {
  return `# ${brief.title}

` +
    `## Summary
${brief.summary}

` +
    `## Why it feels real
${brief.whyItFeelsReal}

` +
    `## Stack
- ${brief.stack.join('\n- ')}

` +
    `## Constraint
${brief.constraint}

` +
    `## Story prompt
${brief.storyPrompt}
`;
}

export function formatBriefCard(brief: ProjectBrief): string {
  return `${brief.title} — ${brief.mood}
${brief.summary}
Tags: ${brief.domains.join(', ')} • ${brief.recommendedDays}
`;
}
