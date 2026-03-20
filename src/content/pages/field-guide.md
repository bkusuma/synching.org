---
title: 'Field Guide'
description: 'Learn how to play, what to notice, and how the archive behaves in legacy mode.'
pageSections:
  - _component: 'page-sections/terminal/text-block'
    level: h1
    eyebrow: 'GUIDE// analyst protocol'
    heading: 'The opening should be legible before it becomes difficult.'
    body: |-
      This site is designed for careful reading, not technical exploitation.

      Start from `/root/`, compare timestamps, and notice which states sound too polished. If you become stuck later, return to the clue rails rather than guessing random URLs.
    path: '/field-guide'
    status: 'guidance / spoiler-light'
  - _component: 'page-sections/terminal/note-rail'
    heading: 'Accessibility and fallback behavior'
    intro: 'The archive should remain readable even when features degrade.'
    notes:
      - label: 'No puzzle JavaScript'
        body: 'CSS handles directory reveals and the first unlock state.'
      - label: 'Legacy mode'
        body: 'Browsers without `:has()` receive a linear disclosure path and an explicit banner.'
      - label: 'Readability first'
        body: 'Background art is optional. The green-on-black terminal remains readable without it.'
---
<!--
Copyright (c) 2026 bkusuma.
This Source Code Form is subject to the terms of the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain one at http://mozilla.org/MPL/2.0/.
-->

## First-turn advice

Watch for two kinds of mismatch: wording that is too clean, and timestamps that are too late. The archive is trying to finish its own summary. Your job is to decide which contradictions deserve to remain visible.

## What you will not need

You will not need browser exploits, source editing, or external tooling to begin. Later turns may reward curiosity, but the first unlock is grounded in plain reading.
