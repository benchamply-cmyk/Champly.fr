import { readFileSync } from "node:fs";
import { siteSchema, spacesSchema, themeSchema, configSchema, contrastRatio } from "../src/content/schema.mjs";
import { adminSchemas } from "../src/content/admin-schema.mjs";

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
const admin = Object.fromEntries(Object.entries(adminSchemas).map(([name, schema]) => [name, schema.parse(load("../src/content/admin/" + name + ".json"))]));
const requiredDescription = { expertise: "shortDescription", "industry-applications": "description", experience: "context", "maritime-journey": "description", insights: "summary" };
for (const name of ["expertise", "industry-applications", "experience", "maritime-journey", "insights"]) {
  for (const item of admin[name].items) {
    if (item.status !== "published" || !item.visible) continue;
    if (name === "insights" && !item.publishedAt) throw new Error("Published article " + item.id + " needs a publication date");
    for (const locale of locales) {
      if (!item.title[locale]?.trim() || !item[requiredDescription[name]][locale]?.trim()) throw new Error(name + " " + item.id + " has incomplete " + locale + " text");
    }
    if (item.image && locales.some((locale) => !item.imageAlt?.[locale]?.trim()) && ["expertise", "industry-applications", "insights"].includes(name)) {
      throw new Error(name + " " + item.id + " has an image without alternative text");
    }
  }
}
const editorial = admin["nautic-editorial"];
for (const locale of locales) {
  if (editorial.hero.headline[locale].length !== 3 || editorial.professionalProfile.paragraphs[locale].length !== 3) {
    throw new Error("Nautic editorial V1.0 requires three headline lines and three profile paragraphs in " + locale);
  }
  const required = [editorial.hero.tagline, editorial.hero.subtitle, editorial.hero.description,
    editorial.professionalProfile.sectionTitle, editorial.professionalProfile.headline,
    editorial.expertiseHeader.sectionTitle, editorial.expertiseHeader.valueLabel,
    editorial.industryHeader.sectionTitle, editorial.industryHeader.headline, editorial.industryHeader.contributionsLabel];
  if (required.some((field) => !field[locale]?.trim()) || editorial.hero.headline[locale].some((line) => !line.trim()) ||
    editorial.professionalProfile.paragraphs[locale].some((paragraph) => !paragraph.trim())) {
    throw new Error("Nautic editorial V1.0 has missing " + locale + " text");
  }
}
const publishedExpertiseIds = new Set(admin.expertise.items.map((item) => item.id));
for (const item of [...admin["industry-applications"].items, ...admin.experience.items]) {
  if (item.expertiseIds?.some((id) => !publishedExpertiseIds.has(id))) throw new Error("Unknown expertise reference in " + item.id);
}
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
  if (contrastRatio(palette.button, palette.buttonText) < 4.5) {
    throw new Error(mode + " button text contrast is below 4.5");
  }
}

console.log("Content, CMS collections, navigation and theme are valid. Text contrast meets WCAG AA.");
