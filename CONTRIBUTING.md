# Contributing to Played

Contributions are welcome through the official repository:

<https://github.com/Tenkayro/Played>

## Contribution process

1. Create a GitHub fork only for preparing your contribution.
2. Do not publish releases, packages, compiled JARs, or standalone distributions from the fork.
3. Make a focused change and test it locally with `bun run build`.
4. Submit the change as a pull request to the official repository.

## Local development

Install JDK 25 and Bun, then run `bun install --frozen-lockfile` from the repository root.

- `bun run client` starts the Minecraft 26.4.1 Fabric development client.
- `bun run test` runs the unit tests. `bun run build` also builds the JAR in `build/libs`.
- `bun run release` opens the interactive release tool for maintainers.

## Contribution license

By intentionally submitting code, documentation, assets, or another contribution, you confirm that you have the right to provide it and agree to the contribution terms in section 2 of the [Played Source-Available License](LICENSE).

Those terms allow Tenkayro to use, modify, publish, distribute, sublicense, and relicense accepted contributions as part of Played. You retain copyright in your original contribution.

Do not submit material copied from another project unless its license permits inclusion and you clearly identify its source and license.
