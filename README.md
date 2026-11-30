# dcdavidev/.github

The special [`.github`](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/creating-a-default-community-health-file) repository of [@dcdavidev](https://github.com/dcdavidev). It holds the profile README and the default community health files for every repository that does not have its own. Its tooling follows [spellbook-template-monorepo](https://github.com/dcdavidev/spellbook-template-monorepo) and the [spellbook](https://github.com/dcdavidev/spellbook) suite.

## What's Inside

| File                                                                     | Purpose                                                                 |
| :----------------------------------------------------------------------- | :---------------------------------------------------------------------- |
| [`profile/README.md`](./profile/README.md)                               | The profile README shown on GitHub.                                     |
| [`CODE_OF_CONDUCT.md`](./CODE_OF_CONDUCT.md)                             | The default code of conduct (Contributor Covenant 3.0).                 |
| [`FUNDING.yml`](./FUNDING.yml)                                           | The default sponsor links (GitHub Sponsors, Ko-fi, Buy Me a Coffee, …). |
| [`docs/CONTRIBUTING.md`](./docs/CONTRIBUTING.md)                         | The default contributing guide.                                         |
| [`docs/SECURITY.md`](./docs/SECURITY.md)                                 | The default security policy.                                            |
| [`docs/SUPPORT.md`](./docs/SUPPORT.md)                                   | The default support guide.                                              |
| [`.github/ISSUE_TEMPLATE/`](./.github/ISSUE_TEMPLATE)                    | The default bug report and feature request forms.                       |
| [`.github/PULL_REQUEST_TEMPLATE.md`](./.github/PULL_REQUEST_TEMPLATE.md) | The default pull request template.                                      |

## Tooling

| Tool                                     | Configuration                                              |
| :--------------------------------------- | :--------------------------------------------------------- |
| [ESLint](https://eslint.org)             | `@dcdavidev/eslint-plugin`, in `eslint.config.mjs`         |
| [Prettier](https://prettier.io)          | `@dcdavidev/prettier-config`, in `prettier.config.mjs`     |
| [CSpell](https://cspell.org)             | `@dcdavidev/cspell-config`, in `cspell.config.mjs`         |
| [Commitlint](https://commitlint.js.org)  | `@dcdavidev/commitlint-config`, in `commitlint.config.mjs` |
| [czg](https://cz-git.qbb.sh/cli/)        | `@dcdavidev/cz-config`, in `cz.config.mjs`                 |
| [Lefthook](https://lefthook.dev)         | `lefthook.yml`                                             |
| [EditorConfig](https://editorconfig.org) | `.editorconfig`, from `@dcdavidev/editorconfig`            |
| [VS Code](https://code.visualstudio.com) | `.vscode/`, from `@dcdavidev/vscode-config`                |
| [Renovate](https://docs.renovatebot.com) | `.github/renovate.json5`                                   |

Every dependency version is set once in the `catalog` of `pnpm-workspace.yaml`. CI runs the commit message, lint, format and spelling checks on every pull request and push to `main` (`.github/workflows/code-quality.yml`).

## Getting Started

You need Node.js 26 or later and pnpm 12.23.0 (pnpm reads the version from `packageManager` in `package.json`).

```sh
pnpm install
pnpm lint
```

`pnpm install` also installs the Git hooks.

## Commands

| Command              | What it does                                                 |
| :------------------- | :----------------------------------------------------------- |
| `pnpm lint`          | Runs ESLint, CSpell and the formatting check.                |
| `pnpm lint:fix`      | Applies the ESLint and Prettier fixes, then checks spelling. |
| `pnpm fmt`           | Formats every file with Prettier.                            |
| `pnpm lint:spelling` | Checks spelling with CSpell.                                 |
| `pnpm commit`        | Writes a commit message with the interactive czg prompt.     |
