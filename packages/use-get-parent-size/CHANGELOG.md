# @cutting/use-get-parent-size

## 2.19.0

### Minor Changes

- bb27488: Add `cutting/no-stub-global`, which bans `vi.stubGlobal` in test files. Add `@cutting/use-get-parent-size/testing`, a `ResizeObserver` stub with `resizeTo` for tests. The `@cutting/devtools` test setup file now implements `window.scrollTo`.

## 2.18.1

### Patch Changes

- b056822: Add six rules for test files: `no-text-queries`, `no-fire-event`, `no-callback-called`, `no-wait-timeout`, `no-aria-state-assert` and `no-translated-role-name`. Update oxlint to 1.100.0, oxfmt to 0.85.0 and eslint-plugin-storybook to 11.1.2.

## 2.18.0

### Minor Changes

- 0a7b337: bump typescript to 7.1.2

## 2.17.1

### Patch Changes

- 2b251dc: minor packag update

## 2.17.0

### Minor Changes

- ad80068: add no-vi-mock lint rule for tests and update dependencies across the monorepo

## 2.16.1

### Patch Changes

- 63e67ce: Fix useParentSize creating a new ResizeObserver on every resize. The hook now reads the ref in an effect and keeps one observer for each element. While the ref is not attached to an element, the hook returns `initialValues` and observes the element after the render that attaches it.

## 2.16.0

### Minor Changes

- 45e6e83: upgrade dependencies, configure jscpd reporting and plan-file ignores, use cryptographic randomness for random images, and clean up TypeScript suppressions and comments

### Patch Changes

- Updated dependencies [45e6e83]
  - @cutting/assert@0.9.0

## 2.15.1

### Patch Changes

- e262415: Build with TypeScript 7.0.2.
- Updated dependencies [e262415]
  - @cutting/assert@0.8.1

## 2.15.0

### Minor Changes

- 7cec844: update react to 19.3.1

## 2.14.0

### Minor Changes

- 10e3303: upgrade to react 19.3.0

## 2.13.0

### Minor Changes

- 63528c0: update eslint

### Patch Changes

- Updated dependencies [63528c0]
  - @cutting/assert@0.8.0

## 2.12.0

### Minor Changes

- d5970c3: upgrade react to 19.2.8

## 2.11.1

### Patch Changes

- Updated dependencies [db41edb]
  - @cutting/assert@0.7.1

## 2.11.0

### Minor Changes

- 5dd8f8f: upgrade pnpm to 11.26.0 and dependency upgrade apart from typescript 7 (pinned at 6.0.3 until typescript-eslint supports the TS 7.1 API), migrate the devtools bundler from rollup to rolldown: declarations now come from rolldown-plugin-dts and minification from rolldown instead of terser, and packages type-check with tsc --noEmit before bundling

### Patch Changes

- Updated dependencies [5dd8f8f]
  - @cutting/assert@0.7.0

## 2.10.0

### Minor Changes

- c702763: upgrade @visx to 4

## 2.9.1

### Patch Changes

- 88e84cb: add changeset for patch version bump to update react and related dependencies across all packages
- Updated dependencies [88e84cb]
  - @cutting/assert@0.6.1

## 2.9.0

### Minor Changes

- d91afd0: bump

### Patch Changes

- Updated dependencies [d91afd0]
  - @cutting/assert@0.6.0

## 2.8.0

### Minor Changes

- 98caae6: upgrade to typescript 6.0

### Patch Changes

- Updated dependencies [98caae6]
  - @cutting/assert@0.5.0

## 2.8.0

### Minor Changes

- af733ed: again again again

### Patch Changes

- Updated dependencies [af733ed]
  - @cutting/assert@0.5.0

## 2.8.0

### Minor Changes

- 510343b: revert

### Patch Changes

- Updated dependencies [510343b]
  - @cutting/assert@0.5.0

## 2.8.0

### Minor Changes

- 54f4b15: again
- 958b9fa: again
- de29d47: cu
- 5108680: again
- bf42836: upgrade react to 19.2.3
- cf8b2f2: shit

### Patch Changes

- Updated dependencies [54f4b15]
- Updated dependencies [958b9fa]
- Updated dependencies [de29d47]
- Updated dependencies [5108680]
- Updated dependencies [cf8b2f2]
  - @cutting/assert@0.5.0

## 2.7.0

### Minor Changes

- c69a4bb: update react to 19.2.0

### Patch Changes

- Updated dependencies [c69a4bb]
  - @cutting/assert@0.4.0

## 2.6.0

### Minor Changes

- 8e62b3f: cunt

### Patch Changes

- Updated dependencies [8e62b3f]
  - @cutting/assert@0.3.0

## 2.5.0

### Minor Changes

- b3a8f90: bump react to 17.1.1
- 10a1082: update

### Patch Changes

- Updated dependencies [10a1082]
  - @cutting/assert@0.2.0

## 2.4.0

### Minor Changes

- 7b27210: react 19.1.0

## 2.3.0

### Minor Changes

- fac6b45: introduce new jsx.d.ts to @cutting/useful-types

## 2.2.0

### Minor Changes

- 27b80a8: update react to 19

## 2.1.16

### Patch Changes

- 0f6945d: upgrade pnpm to 9.4.0

## 2.1.15

### Patch Changes

- 86c6bb0: update pnpm to 9.2.0

## 2.1.14

### Patch Changes

- 857cd84: update all dependencies

## 2.1.13

### Patch Changes

- 6000f90: upgrade to pnpm 9.1.0

## 2.1.12

### Patch Changes

- f8374ed: update dependencies and pnpm to 8.15.7
- Updated dependencies [f8374ed]
  - @cutting/assert@0.1.4

## 2.1.11

### Patch Changes

- df504df: update pnpm to 8.15.5

## 2.1.10

### Patch Changes

- 2fb3912: update dependencies
- Updated dependencies [2fb3912]
  - @cutting/assert@0.1.3

## 2.1.9

### Patch Changes

- 2f5abbc: update to pnpm 8.15.4
- Updated dependencies [2f5abbc]
  - @cutting/assert@0.1.2

## 2.1.8

### Patch Changes

- Updated dependencies [04ca1e3]
  - @cutting/assert@0.1.1

## 2.1.7

### Patch Changes

- 165f0cf: add .js to imports

## 2.1.6

### Patch Changes

- 00126046: bump everything

## 2.1.5

### Patch Changes

- 9d181d61: update major dependencies

## 2.1.4

### Patch Changes

- 45397d9a: major dependency update

## 2.1.3

### Patch Changes

- 7058f9e4: useIsomorphicLayoutEffect

## 2.1.2

### Patch Changes

- 0f482989: Use 500 for debounceDelay default

## 2.1.1

### Patch Changes

- f0d92534: remove @cutting/util from use-get-parent-size

## 2.1.0

### Minor Changes

- 406f9e7e: add callback option to useParentSize

## 2.0.2

### Patch Changes

- e2d4179f: update dependencies
- Updated dependencies [e2d4179f]
  - @cutting/util@4.58.2

## 2.0.1

### Patch Changes

- 79c7b329: return whole DOMRect

## 2.0.0

### Major Changes

- f369fc43: return the entire DOMRect instead of just width and height

## 1.27.1

### Patch Changes

- Updated dependencies [b743bae4]
  - @cutting/util@4.58.1

## 1.27.0

### Minor Changes

- 2cbd4b74: bump all dependencies, pnpm and update renovate

### Patch Changes

- Updated dependencies [2cbd4b74]
  - @cutting/util@4.58.0

## 1.26.2

### Patch Changes

- f80075f8: rename cuttoff to maxDifference

## 1.26.1

### Patch Changes

- 7405910f: fix use-get-parentsize constant resizing problem
- Updated dependencies [7405910f]
  - @cutting/util@4.57.1

## 11.26.0

### Minor Changes

- f429be7a: upgrade to node 18

### Patch Changes

- Updated dependencies [f429be7a]
  - @cutting/hooks@4.55.0
  - @cutting/util@4.57.0

## 1.25.0

### Minor Changes

- 907b7c62: bump versions

### Patch Changes

- Updated dependencies [907b7c62]
  - @cutting/hooks@4.54.0
  - @cutting/util@4.56.0

## 1.24.2

### Patch Changes

- Updated dependencies [dbc72c3b]
  - @cutting/util@4.55.1
  - @cutting/hooks@4.53.1

## 1.24.1

### Patch Changes

- Updated dependencies [073230cb]
  - @cutting/hooks@4.53.0

## 1.24.0

### Minor Changes

- 6927f7bd: remove babel completely

### Patch Changes

- Updated dependencies [6927f7bd]
  - @cutting/util@4.55.0
  - @cutting/hooks@4.52.1

## 1.23.0

### Minor Changes

- 3c3e166a: replace flex with css grid for main layouts

### Patch Changes

- @cutting/hooks@4.52.0
- @cutting/util@4.54.0

## 1.22.0

### Minor Changes

- 6d9b0d40: remove @vanilla-extract/babel-plugin

### Patch Changes

- Updated dependencies [6d9b0d40]
  - @cutting/hooks@4.52.0
  - @cutting/util@4.54.0

## 1.21.0

### Minor Changes

- 7100e435: kill webpack

### Patch Changes

- Updated dependencies [7100e435]
  - @cutting/hooks@4.51.0
  - @cutting/util@4.53.0

## 1.20.0

### Minor Changes

- d0f474b0: Release new esm versions of packages

### Patch Changes

- Updated dependencies [d0f474b0]
  - @cutting/hooks@4.50.0
  - @cutting/util@4.52.0

## 1.19.3

### Patch Changes

- Updated dependencies [1781542e]
  - @cutting/util@4.51.0
  - @cutting/hooks@4.49.3

## 1.19.2

### Patch Changes

- Updated dependencies [f732b2a7]
  - @cutting/hooks@4.49.2
  - @cutting/util@4.50.2

## 1.19.1

### Patch Changes

- afb80318: bump
- Updated dependencies [afb80318]
  - @cutting/hooks@4.49.1
  - @cutting/util@4.50.1

## 1.19.0

### Minor Changes

- a38ea904: reset changelogs

### Patch Changes

- Updated dependencies [a38ea904]
  - @cutting/hooks@4.49.0
  - @cutting/util@4.50.0
