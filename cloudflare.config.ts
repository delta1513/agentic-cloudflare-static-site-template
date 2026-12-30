import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "agentic-cloudflare-static-site-template",
    compatibilityDate: "2026-09-29",
    assets: {
      notFoundHandling: "404-page",
      htmlHandling: "auto-trailing-slash",
    },
  },
});
