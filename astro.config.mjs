// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://aryamanagrawal.github.io/compact",
  base: "compact",
  integrations: [sitemap()],
  build: { inlineStylesheets: "auto" },
});
