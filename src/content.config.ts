/*
Copyright (c) 2026 bkusuma.
This Source Code Form is subject to the terms of the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain one at http://mozilla.org/MPL/2.0/.
*/

import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";

const contentBlockSchema = z.object({ _component: z.string() }).passthrough();

const pageSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  keywords: z.array(z.string()).optional(),
  image: z.string().optional(),
  canonical: z.string().optional(),
  pageSections: z.array(contentBlockSchema).default([]),
});

const blogPostSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  author: z.string().default("bkusuma"),
  image: z.string().optional(),
  tags: z.array(z.string()).default([]),
});

const logSchema = z.object({
  title: z.string(),
  synch_id: z.string(),
  timestamp: z.coerce.date().optional().nullable(),
  status: z.enum(["synched", "synced", "corrupted", "hidden", "withheld"]).default("synched"),
  summary: z.string().optional().default(""),
  speaker: z.string().optional().default("ROOT//"),
});

const systemNodeSchema = z.object({
  node_path: z.string(),
  label: z.string().optional().default(""),
  access_level: z.number().int().default(0),
  is_riddle_node: z.boolean().default(false),
  hint_text: z.string().default(""),
  description: z.string().optional().default(""),
  status: z.enum(["visible", "hidden", "withheld", "restricted"]).default("visible"),
  panel_title: z.string().optional().default(""),
  panel_copy: z.string().optional().default(""),
  cta_label: z.string().optional().default(""),
  cta_href: z.string().optional().default(""),
});

const pagesCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
  schema: pageSchema,
});

const blogCollection = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/blog" }),
  schema: blogPostSchema,
});

const logsCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/logs" }),
  schema: logSchema,
});

const systemNodesCollection = defineCollection({
  loader: glob({ pattern: "**/*.yml", base: "./src/system_metadata" }),
  schema: systemNodeSchema,
});

export const collections = {
  pages: pagesCollection,
  blog: blogCollection,
  logs: logsCollection,
  systemNodes: systemNodesCollection,
};
