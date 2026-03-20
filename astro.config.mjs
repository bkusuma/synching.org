/*
Copyright (c) 2026 bkusuma.
This Source Code Form is subject to the terms of the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain one at http://mozilla.org/MPL/2.0/.
*/

import sitemap from "@astrojs/sitemap";
import editableRegions from "@cloudcannon/editable-regions/astro-integration";
import { defineConfig } from "astro/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mdx from "@astrojs/mdx";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  site: "https://synching.org",
  build: {
    inlineStylesheets: "always",
  },
  devToolbar: {
    enabled: false,
  },
  server: {
    port: 4321,
  },
  integrations: [editableRegions(), sitemap(), mdx()],
  vite: {
    css: {
      devSourcemap: true,
      transformer: "lightningcss",
    },
    build: {
      cssMinify: "lightningcss",
    },
    resolve: {
      alias: {
        "@components": path.resolve(__dirname, "src/components"),
        "@navigation": path.resolve(__dirname, "src/components/navigation"),
        "@page-sections": path.resolve(__dirname, "src/components/page-sections"),
        "@ui": path.resolve(__dirname, "src/components/ui"),
        "@narrative": path.resolve(__dirname, "src/components/narrative"),
        "@data": path.resolve(__dirname, "src/data"),
        "@assets": path.resolve(__dirname, "src/assets"),
        "@layouts": path.resolve(__dirname, "src/layouts"),
        "@styles": path.resolve(__dirname, "src/styles"),
        "@lib": path.resolve(__dirname, "src/lib"),
      },
    },
  },
});
