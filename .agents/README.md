# Agent Skills

This folder holds the [agent skills](https://agentskills.io) of the [spellbook](https://github.com/dcdavidev/spellbook) packages. They teach coding agents, such as Claude Code, Codex, Cursor and GitHub Copilot, how to set up and use the tool configurations of this repository.

## Skills

| Skill                           | Package                          | Use it to                                                                                               |
| ------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `spellbook-setup`               | `@dcdavidev/spellbookx`          | Set up the whole suite with `sbx init`: ESLint, Prettier, CSpell, Commitlint, czg, Lefthook.            |
| `spellbook-eslint-plugin`       | `@dcdavidev/eslint-plugin`       | Choose and extend the ESLint flat configurations, and follow their rules.                               |
| `spellbook-prettier-config`     | `@dcdavidev/prettier-config`     | Configure Prettier and its plugins, including the pnpm `publicHoistPattern`.                            |
| `spellbook-cspell-config`       | `@dcdavidev/cspell-config`       | Configure CSpell, add project words and fix spelling problems.                                          |
| `spellbook-commitlint-config`   | `@dcdavidev/commitlint-config`   | Check Conventional Commits with workspace scopes, and write messages that pass.                         |
| `spellbook-cz-config`           | `@dcdavidev/cz-config`           | Set up and customize the czg commit prompt.                                                             |
| `spellbook-editorconfig`        | `@dcdavidev/editorconfig`        | Add and update the `.editorconfig` file.                                                                |
| `spellbook-typescript-config`   | `@dcdavidev/typescript-config`   | Choose a `tsconfig` preset, and write code that its strict options accept.                              |
| `spellbook-vscode-config`       | `@dcdavidev/vscode-config`       | Add and update the `.vscode/` settings and extension recommendations.                                   |
| `spellbook-shared-spells`       | `@dcdavidev/shared-spells`       | Use the shared ignores, import groups, commit types and workspace discovery.                            |
| `spellbook-vuoto`               | `@dcdavidev/vuoto`               | Find and fix invisible Unicode whitespace in any file with the `vuoto` CLI or API, in CI and Git hooks. |
| `spellbook-eslint-plugin-vuoto` | `@dcdavidev/eslint-plugin-vuoto` | Report and fix invisible Unicode whitespace in JavaScript and TypeScript with ESLint.                   |

Each skill is a `SKILL.md` file in [`skills/`](./skills). The installed versions are recorded in [`skills-lock.json`](../skills-lock.json).

## Update

The skills were installed with the [`skills`](https://github.com/vercel-labs/skills) CLI. To update them to the latest version of spellbook:

```sh
npx skills add dcdavidev/spellbook
```

The CLI writes the skills to `.agents/skills/`, which Codex, Cursor and most other agents read, and links them into `.claude/skills/` for Claude Code.

## Usage

Agents load a skill when the request matches its description. You can also name it:

- _"Use the Next.js ESLint configuration with `spellbook-eslint-plugin`."_
- _"Add these words to the CSpell configuration with `spellbook-cspell-config`."_
- _"Write a commit message for my staged changes with `spellbook-commitlint-config`."_
