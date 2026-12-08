import { z } from "zod";

const text = z.string().trim().min(1);
const mediaPath = z.string().regex(/^$|^\/media\/[A-Za-z0-9_./%-]+$/).default("");
const card = z.object({
  title: text,
  body: text,
}).strict();

export const siteSchema = z.object({
  locale: z.enum(["en", "fr", "es"]),
  editorialStatus: z.enum(["proposed", "validated"]),
  meta: z.object({
    title: text,
    description: text,
  }).strict(),
  ui: z.object({
    skip: text,
    menu: text,
    home: text,
    presentation: text,
    nautic: text,
    contact: text,
    theme: text,
    light: text,
    dark: text,
    language: text,
    back: text,
    email: text,
    footer: text,
  }).strict(),
  home: z.object({
    eyebrow: text,
    title: text,
    intro: text,
    presentationDescription: text,
    nauticDescription: text,
    visualLabel: text,
    visualImage: mediaPath,
  }).strict(),
  presentation: z.object({
    eyebrow: text,
    title: text,
    intro: text,
    pillarsTitle: text,
    pillars: z.array(card).min(1),
    methodTitle: text,
    method: z.array(text).min(1),
    availabilityTitle: text,
    availability: text,
    contactTitle: text,
    contactText: text,
    sections: z.array(z.object({
      id: z.enum(["pillars", "method", "opportunities", "experience", "education", "languages", "contact"]),
      visible: z.boolean(),
      order: z.number().int().min(0),
    }).strict()).length(7),
    experienceTitle: text,
    experiences: z.array(z.object({
      role: text,
      organization: text,
      period: text,
      summary: text,
      visible: z.boolean(),
      order: z.number().int().min(0),
    }).strict()),
    educationTitle: text,
    education: z.array(z.object({
      qualification: text,
      institution: text,
      period: text,
      visible: z.boolean(),
      order: z.number().int().min(0),
    }).strict()),
    languagesTitle: text,
    languages: z.array(z.object({
      language: text,
      level: text,
      visible: z.boolean(),
      order: z.number().int().min(0),
    }).strict()),
  }).strict(),
  nautic: z.object({
    eyebrow: text,
    title: text,
    intro: text,
    focusTitle: text,
    focus: z.array(card).min(1),
    note: text,
    contactTitle: text,
    contactText: text,
    featureImage: mediaPath,
    featureImageAlt: z.string().default(""),
  }).strict(),
}).strict().superRefine((site, context) => {
  const ids = site.presentation.sections.map((section) => section.id);
  if (new Set(ids).size !== ids.length) {
    context.addIssue({ code: "custom", message: "Duplicate profile section ids" });
  }
  if (site.nautic.featureImage && !site.nautic.featureImageAlt.trim()) {
    context.addIssue({ code: "custom", message: "Nautic image requires alternative text" });
  }
});

const colour = z.string().regex(/^#[0-9a-fA-F]{6}$/);
const palette = z.object({
  background: colour,
  text: colour,
  muted: colour,
  surface: colour,
}).strict();

export const themeSchema = z.object({
  fontFamily: z.enum([
    "Arial, Helvetica, sans-serif",
    "Georgia, 'Times New Roman', serif",
  ]),
  radiusPx: z.number().int().min(0).max(24),
  spacingPx: z.number().int().min(12).max(40),
  mark: z.string().trim().min(1).max(3),
  logoUrl: mediaPath,
  light: palette,
  dark: palette,
}).strict();

export const configSchema = z.object({
  contactEmail: z.email(),
}).strict();

export const spacesSchema = z.object({ spaces: z.array(z.object({
  id: z.enum(["home", "presentation", "nautic-development"]),
  kind: z.literal("hash").default("hash"),
  hash: z.string().default(""),
  visible: z.boolean(),
  order: z.number().int().min(0),
}).strict()).length(3) }).strict().superRefine((config, context) => {
  const spaces = config.spaces;
  const ids = spaces.map((space) => space.id);
  if (new Set(ids).size !== ids.length) {
    context.addIssue({ code: "custom", message: "Duplicate space ids" });
  }
  if (new Set(spaces.map((space) => space.order)).size !== spaces.length) {
    context.addIssue({ code: "custom", message: "Duplicate space order values" });
  }
  for (const space of spaces) {
    const expected = space.id === "home" ? "" : space.id;
    if (space.hash !== expected) {
      context.addIssue({ code: "custom", message: "Unexpected hash for " + space.id });
    }
  }
});

export function contrastRatio(first, second) {
  const luminance = (hex) => {
    const rgb = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255);
    const linear = rgb.map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
    return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
  };
  const a = luminance(first);
  const b = luminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
