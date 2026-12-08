import { readFileSync } from "node:fs";
import { siteSchema, spacesSchema, themeSchema, configSchema, contrastRatio } from "../src/content/schema.mjs";

const load = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const locales = ["en", "fr", "es"];

for (const locale of locales) {
  const content = siteSchema.parse(load("../src/content/site." + locale + ".json"));
  if (content.locale !== locale) {
    throw new Error("Locale mismatch in " + locale);
  }
  if (process.env.CONTEXT === "production" && content.editorialStatus !== "validated") {
    throw new Error("Production content has not been validated: " + locale);
  }
}

const spaces = spacesSchema.parse(load("../src/config/spaces.json")).spaces;
if (!spaces.find((space) => space.id === "home")?.visible) {
  throw new Error("The portal must remain visible");
}

const theme = themeSchema.parse(load("../src/config/theme.json"));
configSchema.parse(load("../src/config/site.json"));
for (const mode of ["light", "dark"]) {
  const palette = theme[mode];
  for (const background of ["background", "surface"]) {
    for (const foreground of ["text", "muted"]) {
      const ratio = contrastRatio(palette[background], palette[foreground]);
      if (ratio < 4.5) {
        throw new Error(mode + " " + foreground + " on " + background + " contrast " + ratio.toFixed(2) + " is below 4.5");
      }
    }
  }
}

console.log("Content, spaces and theme are valid. Text contrast meets WCAG AA.");
