# NightOwl Lab Usage

NightOwl Lab runs as both a library and a CLI so you can either pull in lists of briefs or quickly print a set from your terminal.

## CLI options
- `-n <count>` — Generate a small stack of briefs. It defaults to `1` so you can keep things lightweight.
- `--mode=summary|card` — Choose whether you want the rich Markdown summary (`summary`) or a quick overview line (`card`).
- `--dry` — Skip the narrative section and only print the title paired with the story prompt.
- `-h` / `--help` — Print this helper and exit.

## Libraries
Import `craftBrief` for custom logic, then call `formatBriefSummary` or `formatBriefCard` when you want to render the output for docs, a journal, or a quick playful commit message.

## Workflow tips
- Keep a folder of past runs so you can reuse a favorite constraint later.
- Run NightOwl Lab after a long commute to capture that fresh energy in the story prompt.
- Pair it with a short journal note that reflects on why the constraint matters.
