/*
Copyright (c) 2026 bkusuma.
This Source Code Form is subject to the terms of the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain one at http://mozilla.org/MPL/2.0/.
*/

export type NavItem = {
  name: string;
  path: string;
};

const site = {
  name: "Synching DOT Org",
  shortName: "SYNCHING.ORG",
  url: "https://synching.org",
  description:
    "A browser-based archival ARG where players inspect sync logs, file metadata, and withheld directories inside a failed 2026 continuity archive.",
  titleFormat: "{title} // Synching DOT Org",
  logoSource: "/images/logo.svg",
  logoDarkSource: "/images/logo-dark.svg",
  image: "/images/synching-og.webp",
  author: {
    name: "bkusuma",
    title: "Data Scientist | Marketer | Mathematician | Musician",
    github: "https://github.com/bkusuma",
    linkedin: "https://www.linkedin.com/in/bkusuma/",
  },
  mainNav: [
    { name: "Home", path: "/" },
    { name: "Root", path: "/root/" },
    { name: "Logs", path: "/logs/" },
    { name: "Archive", path: "/archive/" },
    { name: "Field Guide", path: "/field-guide/" },
    { name: "Why", path: "/why/" },
    { name: "Notes", path: "/blog/" },
  ] as NavItem[],
  footerText:
    "SYNCHING.ORG // decommissioned continuity archive. Some records are preserved. Others are preserved too hard.",
  socialLinks: [
    { label: "GitHub", href: "https://github.com/bkusuma" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bkusuma/" },
  ],
};

export default site;
