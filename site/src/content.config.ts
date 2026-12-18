// The packs are rendered straight from the skill's references folder.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";

const packs = defineCollection({
  loader: glob({ pattern: "*.md", base: "../skills/claude-learnings/references" }),
});

export const collections = { packs };
