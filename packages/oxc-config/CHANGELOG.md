# @cutting/eslint-config

## 1.5.0

### Minor Changes

- bb27488: Add `cutting/no-stub-global`, which bans `vi.stubGlobal` in test files. Add `@cutting/use-get-parent-size/testing`, a `ResizeObserver` stub with `resizeTo` for tests. The `@cutting/devtools` test setup file now implements `window.scrollTo`.

## 1.4.0

### Minor Changes

- b056822: Add six rules for test files: `no-text-queries`, `no-fire-event`, `no-callback-called`, `no-wait-timeout`, `no-aria-state-assert` and `no-translated-role-name`. Update oxlint to 1.100.0, oxfmt to 0.85.0 and eslint-plugin-storybook to 11.1.2.

## 1.3.0

### Minor Changes

- 0a7b337: bump typescript to 7.1.2

## 1.2.2

### Patch Changes

- af9e59e: update oxc dependencies

## 1.2.1

### Patch Changes

- 2b251dc: minor packag update

## 1.2.0

### Minor Changes

- ad80068: add no-vi-mock lint rule for tests and update dependencies across the monorepo

## 1.1.0

### Minor Changes

- 45e6e83: upgrade dependencies, configure jscpd reporting and plan-file ignores, use cryptographic randomness for random images, and clean up TypeScript suppressions and comments

## 1.0.1

### Patch Changes

- e262415: Build with TypeScript 7.0.2.

## 1.0.0

### Major Changes

- 66a0cad: Replace ESLint and Prettier with Oxlint and oxfmt. `./eslint` and `./react` now export Oxlint configs, and the new `./oxfmt` export is an oxfmt config. Consumers must replace `eslint.config.mjs` with a root `oxlint.config.ts` and `oxfmt.config.ts`, and change lint scripts to `oxlint ./src --fix && oxfmt ./src`.

## 5.12.0

### Minor Changes

- 7cec844: update react to 19.3.1

## 5.11.0

### Minor Changes

- 63528c0: update eslint

## 5.10.0

### Minor Changes

- d5970c3: upgrade react to 19.2.8

## 5.9.0

### Minor Changes

- 5dd8f8f: upgrade pnpm to 11.26.0 and dependency upgrade apart from typescript 7 (pinned at 6.0.3 until typescript-eslint supports the TS 7.1 API), migrate the devtools bundler from rollup to rolldown: declarations now come from rolldown-plugin-dts and minification from rolldown instead of terser, and packages type-check with tsc --noEmit before bundling

## 5.8.0

### Minor Changes

- c702763: upgrade @visx to 4

## 5.7.1

### Patch Changes

- 88e84cb: add changeset for patch version bump to update react and related dependencies across all packages

## 5.7.0

### Minor Changes

- d91afd0: bump

## 5.6.0

### Minor Changes

- 98caae6: upgrade to typescript 6.0

## 5.6.0

### Minor Changes

- af733ed: again again again

## 5.6.0

### Minor Changes

- 510343b: revert

## 5.6.0

### Minor Changes

- 54f4b15: again
- 958b9fa: again
- de29d47: cu
- 5108680: again
- bf42836: upgrade react to 19.2.3
- cf8b2f2: shit

## 5.5.0

### Minor Changes

- c69a4bb: update react to 19.2.0

## 5.4.0

### Minor Changes

- 8e62b3f: cunt

## 5.3.0

### Minor Changes

- b3a8f90: bump react to 17.1.1
- 10a1082: update

## 5.2.0

### Minor Changes

- 7b27210: react 19.1.0

## 5.1.0

### Minor Changes

- 27b80a8: update react to 19

## 5.0.0

### Major Changes

- b2b9339: update eslint to 9.9.0

## 4.46.0

### Minor Changes

- 935f348: add eslint simple sort plugin

## 4.45.10

### Patch Changes

- 0f6945d: upgrade pnpm to 9.4.0

## 4.45.9

### Patch Changes

- 86c6bb0: update pnpm to 9.2.0

## 4.45.8

### Patch Changes

- 857cd84: update all dependencies

## 4.45.7

### Patch Changes

- 8af3233: rollback @typescript-eslint/eslint-plugin to 7.7.0 so fixAll on save works in vscode

## 4.45.6

### Patch Changes

- f8374ed: update dependencies and pnpm to 8.15.7

## 4.45.5

### Patch Changes

- 2fb3912: update dependencies

## 4.45.4

### Patch Changes

- 2f5abbc: update to pnpm 8.15.4

## 4.45.3

### Patch Changes

- 71ee424: add no-unused-vars rule

## 4.45.2

### Patch Changes

- 00126046: bump everything

## 4.45.1

### Patch Changes

- 9d181d61: update major dependencies

## 4.45.0

### Minor Changes

- 2235ce16: update @typescript-eslint packages

## 4.44.1

### Patch Changes

- e2d4179f: update dependencies

## 4.44.0

### Minor Changes

- 2cbd4b74: bump all dependencies, pnpm and update renovate

## 4.43.1

### Patch Changes

- 7405910f: fix use-get-parentsize constant resizing problem

## 4.43.0

### Minor Changes

- f429be7a: upgrade to node 18

## 4.42.0

### Minor Changes

- 6927f7bd: remove babel completely

## 4.41.0

### Minor Changes

- d0f474b0: Release new esm versions of packages

## 4.40.1

### Patch Changes

- afb80318: bump

## 4.40.0

### Minor Changes

- a38ea904: reset changelogs
