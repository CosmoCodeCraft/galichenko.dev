import { isPreviewPath } from "./src/config/indexing.mjs";
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
export default defineConfig({
  site: "https://sergeygalichenko.dev",
  output: "static",
  integrations: [
    mdx(),
    sitemap({ filter: (url) => !isPreviewPath(new URL(url).pathname) }),
  ],
});
