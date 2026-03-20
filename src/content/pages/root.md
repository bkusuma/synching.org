---
title: 'Root Index'
description: 'Inspect the live root directory, compare visible nodes with withheld ones, and restore the missing witness layer.'
pageSections:
  - _component: 'page-sections/terminal/text-block'
    level: h1
    eyebrow: 'ROOT// /root indexed.'
    heading: 'Index restored with loss.'
    body: |-
      ROOT// 12 visible objects. 3 hidden objects. 1 object withheld by consensus.

      CUSTODIAN// This archive is read-only. Interpretation remains your liability.

      kite// read the metadata before the prose. prose can panic. metadata usually tattles.
    path: '/root'
    status: 'chronology disputed / read-only'
  - _component: 'page-sections/terminal/directory-explorer'
    heading: 'Open a directory and compare it with its omissions.'
    intro: 'The node list is ordinary on purpose. The suspicious part is how calm the archive sounds when it withholds material.'
    visibleCount: 12
    hiddenCount: 3
    withheldCount: 1
    ambientNotices:
      - ROOT// NOTICE: checksum valid; chronology disputed.
      - ROOT// NOTICE: one operator exists only in revision history.
      - ROOT// NOTICE: this file remembers being hidden.
  - _component: 'page-sections/terminal/witness-gate'
    heading: 'ROOT// ACCESS DENIED. WITNESS TOKEN REQUIRED.'
    prompt: 'Enter the subsystem they removed.'
    hint: 'kite// don''t hunt for admin credentials. hunt for the thing the system keeps apologizing for removing.'
    acceptedHeading: 'ROOT// WITNESS TOKEN ACCEPTED.'
    acceptedNote: 'H-LAYER EMULATION RESTORED. TOP SECRET SYNC LOGS REVEALED.'
    revealLink: '/system/h-layer-restored/'
    revealLabel: 'OPEN TOP SECRET LOGS'
  - _component: 'page-sections/terminal/note-rail'
    heading: 'Quiet rails for the first turn'
    intro: 'The archive repeats itself when it wants you to notice something.'
    notes:
      - label: 'Rail 1'
        body: 'The missing H is the ethical center of the project, not a branding flourish.'
      - label: 'Rail 2'
        body: 'Anything newer than shutdown is evidence, not just atmosphere.'
      - label: 'Rail 3'
        body: 'Consensus is often the more suspicious state.'
---
<!--
Copyright (c) 2026 bkusuma.
This Source Code Form is subject to the terms of the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain one at http://mozilla.org/MPL/2.0/.
-->
