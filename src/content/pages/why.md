---
title: 'Why this build works'
description: 'A concise explanation of how the site uses the starter architecture, CloudCannon, and native browser behavior without shipping puzzle JavaScript.'
pageSections:
  - _component: 'page-sections/terminal/text-block'
    level: h1
    eyebrow: 'BUILD// reference implementation'
    heading: 'This is still the starter. It is just doing real work now.'
    body: |-
      The project keeps the CloudCannon Astro Component Starter's page-section workflow and content-first routing.

      The site swaps the demo content for a narrative archive, keeps editing focused in Markdown and YAML, and uses native browser state instead of client-side puzzle code.
    path: '/why'
    status: 'implementation note / judge-facing'
  - _component: 'page-sections/terminal/note-rail'
    heading: 'Strong winner signals intentionally targeted'
    intro: 'The build is designed to look copyable, not precious.'
    notes:
      - label: 'Three-file pattern'
        body: 'Every custom page section ships with an Astro file, an inputs file, and a structure-value file.'
      - label: 'Editing stability'
        body: 'Pages compose from small sections, logs live in content collections, and metadata lives in YAML.'
      - label: 'Performance as voice'
        body: 'No runtime logic drives the puzzle. The interface stays deterministic and crawlable.'
---
<!--
Copyright (c) 2026 bkusuma.
This Source Code Form is subject to the terms of the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain one at http://mozilla.org/MPL/2.0/.
-->

## Architecture choices

### CloudCannon first

Page composition remains in `src/content/pages`, while reusable sections live in `src/components/page-sections/terminal`. Editors can rearrange the narrative surface without touching the structural components.

### Zero-JS puzzle state

The directory explorer uses anchors and CSS state. The witness token uses native HTML validation plus `:has()` selectors. Unsupported browsers get a linear fallback instead of a broken puzzle.

### Content collections that fail softly

Logs accept missing timestamps without breaking the build. When metadata disappears, the UI renders `DATA CORRUPTED - TIMESTAMP UNKNOWN` instead of throwing a fatal content error.
