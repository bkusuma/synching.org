/*
Copyright (c) 2026 bkusuma.
This Source Code Form is subject to the terms of the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain one at http://mozilla.org/MPL/2.0/.
*/

import MarkdownIt from "markdown-it";

const markdown = MarkdownIt({
  html: false,
  linkify: true,
  breaks: true,
});

export function renderMarkdown(value = ""): string {
  return markdown.render(value);
}

export function renderInlineMarkdown(value = ""): string {
  return markdown.renderInline(value);
}
