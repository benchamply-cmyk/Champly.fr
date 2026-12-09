import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://champly.fr",
  output: "static",
  trailingSlash: "always",
  i18n: {
    locales: ["en", "fr", "es"],
    defaultLocale: "en",
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
