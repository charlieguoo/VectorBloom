import { craftBrief } from '../src/generator/engine';
import { ideaSeeds } from '../src/data/ideas';
import { formatBriefCard, formatBriefSummary } from '../src/formatters';

function expect(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(message);
  }
}

const brief = craftBrief(ideaSeeds[0]);
const summary = formatBriefSummary(brief);
const card = formatBriefCard(brief);

expect(summary.includes(brief.title), 'Summary should repeat the title');
expect(card.includes(brief.mood), 'Card should mention the mood');
expect(card.includes(brief.stack[0]), 'Card should reference the stack reference');

console.log('formatters.test.ts passed');
