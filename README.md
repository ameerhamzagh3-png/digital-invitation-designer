# Digital Invitation Designer — Claude Skill

A reusable Claude skill for planning and building premium digital wedding/event invitations, Save the Dates, opening pages, design variants and RSVP experiences.

## What it teaches Claude

- How to teardown reference templates without copying protected artwork/copy.
- How to invent genuinely different styles, formats, versions and variants.
- How to design opening pages: wax-seal envelope, gates, curtains, book, passport/ticket, arch/lattice, lanterns, scratch, frosted glass, split panels, origami, vinyl, map journey and photo curtain.
- How to prepare a consistent original asset family before coding.
- How to build in stages: cover/hero → opening ritual → sections → interactions/RSVP → QA/preview.
- How to report PASS / FAIL / NOT TESTED honestly.

## Install in Claude Code — personal skill (recommended)

Install it once and use it in every project:

```bash
mkdir -p ~/.claude/skills
git clone https://github.com/ameerhamzagh3-png/digital-invitation-designer.git ~/.claude/skills/digital-invitation-designer
```

Then start a new Claude Code session and invoke it with:

```text
/digital-invitation-designer
```

Or ask naturally:

```text
Use digital-invitation-designer to plan six new luxury invitation variants with different opening pages.
```

Claude may also load it automatically when the request matches the skill description.

Update it later with:

```bash
git -C ~/.claude/skills/digital-invitation-designer pull
```

## Install in Claude Code — project skill

From inside a project where you want the skill committed/shared with that repo:

```bash
mkdir -p .claude/skills
git clone https://github.com/ameerhamzagh3-png/digital-invitation-designer.git .claude/skills/digital-invitation-designer
```

Then start Claude Code in that project and use `/digital-invitation-designer`.

## Use with Claude chat

If your Claude interface supports uploading skills, upload the zip file. If not, paste the contents of `SKILL.md` at the start of the conversation and attach the reference files when needed.

## Folder structure

```text
digital-invitation-designer/
  SKILL.md
  README.md
  references/
    style-library.md
    opening-library.md
    asset-system.md
    implementation-qa.md
  assets/
    design-brief-template.md
    variant-matrix-template.md
    theme-config-template.ts
  scripts/
    validate_design_brief.py
```

## Example prompts

- “Use digital-invitation-designer to create six invitation variants: pearl, garden, theatre, Riviera, minimal and South Asian multi-event.”
- “Plan three opening pages for a luxury wedding invitation and recommend one.”
- “Build an original pearl-stationery invitation like this reference. Stage 1 cover/hero first.”
- “Audit this invitation demo and explain why it feels generic.”
- “Turn this full invitation into a Save the Date, RSVP-only and bilingual multi-event version.”

## Validate a design brief

```bash
python3 scripts/validate_design_brief.py path/to/design-brief.md
```

The validator is read-only and checks required planning sections/fields.
