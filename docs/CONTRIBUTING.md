# Contributing

Thank you for helping improve this project. This is the default contributing guide for the repositories of [@dcdavidev](https://github.com/dcdavidev). A repository with its own `CONTRIBUTING.md` follows that guide instead.

## Ways to Contribute

- **Report a bug:** open an issue that says what you did, what you expected and what happened. Include the smallest example that shows the problem.
- **Suggest a feature:** open an issue that describes the problem you want to solve before you write the code, so that we can agree on the approach.
- **Fix or improve something:** open a pull request. For anything larger than a small fix, open an issue first.
- **Ask a question:** see [Support](./SUPPORT.md).
- **Report a security problem:** do not open a public issue. Follow the [security policy](./SECURITY.md).

## Make a Change

1. Fork the repository and clone your fork. Set it up as described in its README.
2. Create a branch from the default branch:

   ```bash
   git switch -c fix/short-description
   ```

3. Make your change, and update the README and the docs when the behaviour changes.
4. Check your change. Most repositories use the [spellbook](https://github.com/dcdavidev/spellbook) suite and pnpm:

   ```bash
   pnpm install
   pnpm lint
   ```

   `pnpm lint:fix` fixes most lint and formatting problems for you. Run `pnpm build` and `pnpm test` too, if the repository has them.

5. Commit with a [Conventional Commits](https://www.conventionalcommits.org) message, for example `fix: handle empty input`. In the spellbook repositories, the interactive prompt writes one for you:

   ```bash
   pnpm commit
   ```

6. Push your branch and open a pull request against the default branch. Describe what changed and why, and link the issue that it closes.

CI runs the checks of the repository on your pull request.

## Code of Conduct

Everyone who takes part in these projects follows the [Code of Conduct](../CODE_OF_CONDUCT.md).
