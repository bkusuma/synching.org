/*
Copyright (c) 2026 bkusuma.
This Source Code Form is subject to the terms of the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain one at http://mozilla.org/MPL/2.0/.
*/
export interface ContentBlock {
  _component: string;
  [key: string]: unknown;
}

export interface SocialLink {
  icon: string;
  link: string;
  label?: string;
}

export interface NavButton {
  text?: string;
  href?: string;
  [key: string]: unknown;
}

export interface SegmentOption {
  value: string;
  label?: string;
  checked?: boolean;
  icon?: string;
}

export interface ContentSelectorItem {
  title?: string;
  contentSections?: ContentBlock[];
  _component?: string;
  [key: string]: unknown;
}
