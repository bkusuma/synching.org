<!--
Copyright (c) 2026 bkusuma.
This Source Code Form is subject to the terms of the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain one at http://mozilla.org/MPL/2.0/.
-->
# Synching DOT Org

Synching DOT Org is a browser-based archival ARG and narrative engine built on the CloudCannon Astro Component Starter. The project keeps the starter's content-first architecture, but replaces the demo site with a decommissioned continuity archive that players explore through directory metadata, sync logs, and CSS-only unlock states.

## What is inside

- Static Astro routes for `/`, `/root/`, `/logs/`, `/archive/`, `/field-guide/`, `/why/`, and `/blog/`
- Content collections for narrative logs and system metadata
- CloudCannon-friendly page sections that follow the starter's three-file pattern
- Zero-JS puzzle state for directory reveals and witness-token unlocks
- A 403 failure route for direct navigation to withheld material
- A legacy fallback mode for browsers without `:has()` support

## Build notes

The site preserves the starter's content architecture and editing flow. Styling is implemented with native CSS tokens rather than introducing a new Tailwind dependency layer, which keeps the shipped runtime lean and avoids changing the starter's build surface in an offline environment.

## Commands

```bash
npm ci
npm run build
npm run qa
```

## Editing model

- Page layouts and route-level composition live in `src/content/pages`
- Narrative logs live in `src/logs`
- System node metadata lives in `src/system_metadata`
- Reusable page sections live in `src/components/page-sections/terminal`
- Atomic ARG UI components live in `src/components/ui`

## Licensing

New development in this repository is provided under MPL 2.0. The project originated from the CloudCannon Astro Component Starter, which is MIT-licensed upstream. See `UPSTREAM_NOTICE.md`.
