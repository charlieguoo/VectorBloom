#!/usr/bin/env node
import { craftBrief } from './generator/engine';
import { formatBriefCard, formatBriefSummary } from './formatters';

type Mode = 'summary' | 'card';

const args = process.argv.slice(2);

if (args.includes('-h') || args.includes('--help')) {
  console.log('NightOwl CLI usage:');
  console.log('  -n <count>        Generate <count> briefs (default 1).');
  console.log('  --mode=<mode>     Choose "summary" or "card" presentation.');
  console.log('  --dry             Print only the title story prompts.');
  process.exit(0);
}

const countFlagIndex = args.findIndex((arg) => arg === '-n');
let count = 1;
if (countFlagIndex >= 0 && args[countFlagIndex + 1]) {
  count = parseInt(args[countFlagIndex + 1], 10);
  if (Number.isNaN(count) || count < 1) {
    count = 1;
  }
}

const modeArg = args.find((arg) => arg.startsWith('--mode='));
const mode: Mode = modeArg?.split('=')[1] === 'card' ? 'card' : 'summary';
const dry = args.includes('--dry');

const briefs = Array.from({ length: count }).map(() => craftBrief());

briefs.forEach((brief, index) => {
  if (dry) {
    console.log(`${brief.title} → ${brief.storyPrompt}`);
    return;
  }

  if (mode === 'card') {
    console.log(formatBriefCard(brief));
  } else {
    console.log(formatBriefSummary(brief));
  }

  if (index < briefs.length - 1) {
    console.log('---');
  }
});
