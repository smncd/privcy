# privcy

## 0.12.5

### Patch Changes

- 75b9781: Fix linting issues
- 75b9781: Fix linter findings

## 0.12.4

### Patch Changes

-

## 0.12.3

### Patch Changes

- d24f2cf: Reload when selected categories differ, not just when the number of allowed categories shrink"
- f37961f: Improve HTML sanitizing. Reconstruct the DOM rather than trying to filter out the bad elements and attributes

## 0.12.2

### Patch Changes

- 8ae5180: Remove dummy data package

## 0.12.1

### Patch Changes

- 49de53e: Upgrade dependencies

## 0.12.0

### Minor Changes

- 2092965: Semi-Breaking*: Consent Record. Stores a anonymous record of the users consent action, with info such as timestamp, method of consent, and status for each category. (*Users will be re-prompted for consent)

### Patch Changes

- 4a7fa54: Simplify categories hash
- e641792: Restructure `src` dir
- 9eb26e3: Move `@privcy/dom` to dev deps to avoid install errors
- b5643dd: move cookie functions to separate file
- a1e1026: Restructure tests

## 0.11.6

### Patch Changes

- eccd44a: Optimise `#updateConsentCookies()` method
- 79f7a11: Use new `@privcy/dom` package
- bae3405: Add further test cases
- 74cc704: Gracefully handle invalid `data-privcy` attributes
- Updated dependencies [871d5cd]
  - @privcy/dom@0.1.0

## 0.11.5

### Patch Changes

- 0ecf82b: Fix broken 0.11.4 build

## 0.11.4

### Patch Changes

- 720a7a4: Add new attribute `data-customizing`, to indicate what mode privcy is in"
- b35f62f: Fix incorrect CSS export path
- bc7114c: Turn `customizing` into `view`
- 9d24842: Optimise and test the `reactive()` function.
- 10ff248: Introduce testing
- 05baf35: Fix some low hanging bugs and optimisations
- e3fd61f: Use DOMParser for improved string-to-html parsing.

## 0.11.3

### Patch Changes

- 34806fb: Only reload when pressing reject button if some categories are already loaded

## 0.11.2

### Patch Changes

- 3278fa0: Make sure scripts run on enabling. When disabling, reload the current tab to make sure execution is stopped.

## 0.11.1

### Patch Changes

- 635b422: Bump dependencies
