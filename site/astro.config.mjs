// Static site: build output in dist/, deployable to Cloudflare Pages (root: site).
import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  trailingSlash: "always",
  build: { format: "directory" },
  // The site reads ../skills and ../docs at build time.
  vite: { server: { fs: { allow: [".."] } } },
});
