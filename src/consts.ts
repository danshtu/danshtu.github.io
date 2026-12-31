import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
  NAME: "danshtu",
  EMAIL: "mrdanilkos@gmail.com",
  NUM_POSTS_ON_HOMEPAGE: 3,
  NUM_PROJECTS_ON_HOMEPAGE: 3,
};

export const HOME: Metadata = {
  TITLE: "Daniel Shtunyuk",
  DESCRIPTION: "Daniel Shtunyuk is a software engineer in Charlotte, North Carolina.",
};

export const BLOG: Metadata = {
  TITLE: "Writing",
  DESCRIPTION: "Posts by Daniel Shtunyuk.",
};

export const WORK: Metadata = {
  TITLE: "Work",
  DESCRIPTION: "Where Daniel Shtunyuk works, and the tools used there.",
};

export const PROJECTS: Metadata = {
  TITLE: "Projects",
  DESCRIPTION: "Projects by Daniel Shtunyuk, with links to repositories and demos.",
};

export const SOCIALS: Socials = [
  {
    NAME: "GitHub",
    HREF: "https://github.com/danshtu",
  },
];
