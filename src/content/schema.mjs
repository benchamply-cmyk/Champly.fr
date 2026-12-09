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
    educationTitle: text,
    languagesTitle: text,
  }).strict(),
}).strict().superRefine((site, context) => {
  const ids = site.presentation.sections.map((section) => section.id);
  if (new Set(ids).size !== ids.length) {
    context.addIssue({ code: "custom", message: "Duplicate profile section ids" });
  }
});

const colour = z.string().regex(/^#[0-9a-fA-F]{6}$/);
const palette = z.object({
  background: colour,
  text: colour,
  muted: colour,
  surface: colour,
  primary: colour,
  secondary: colour,
  accent: colour,
  border: colour,
  button: colour,
  buttonText: colour,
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
  brandName: text,
  signature: z.object({ en: z.string(), fr: z.string(), es: z.string() }).strict(),
  logoAlt: mediaPath,
  logoLight: mediaPath,
  logoDark: mediaPath,
  favicon: z.string().regex(/^\/favicon\.svg$|^\/media\/[A-Za-z0-9_./%-]+$/),
  heroImages: z.array(mediaPath),
  headingFont: z.enum(["Arial, Helvetica, sans-serif", "Georgia, 'Times New Roman', serif"]),
  bodyFont: z.enum(["Arial, Helvetica, sans-serif", "Georgia, 'Times New Roman', serif"]),
  baseFontPx: z.number().int().min(14).max(20),
  typeScale: z.number().min(1).max(1.5),
  headingWeight: z.number().int().min(400).max(800),
  bodyWeight: z.number().int().min(300).max(700),
  lineHeight: z.number().min(1.2).max(2),
  letterSpacingEm: z.number().min(-0.05).max(0.1),
  buttonStyle: z.enum(["outline", "solid"]),
  borderStyle: z.enum(["solid", "none"]),
  shadowStyle: z.enum(["none", "soft"]),
  maxWidthPx: z.number().int().min(800).max(1440),
  density: z.enum(["compact", "comfortable"]),
  cardStyle: z.enum(["outlined", "filled"]),
  animationsEnabled: z.boolean(),
  animationIntensity: z.enum(["subtle", "normal"]),
  defaultTheme: z.enum(["light", "dark", "system"]),
  followSystem: z.boolean(),
  showThemeToggle: z.boolean(),
  light: palette,
  dark: palette,
}).strict();

export const configSchema = z.object({
  contactEmail: z.email(),
  showEmail: z.boolean(),
  phone: z.string(), showPhone: z.boolean(),
  linkedin: z.union([z.literal(""), z.url().regex(/^https:\/\//)]), showLinkedin: z.boolean(),
  github: z.union([z.literal(""), z.url().regex(/^https:\/\//)]), showGithub: z.boolean(),
  otherLinks: z.array(z.object({ label: z.string(), url: z.url().regex(/^https:\/\//), visible: z.boolean() }).strict()),
  cv: z.string().regex(/^$|^\/media\/[A-Za-z0-9_./%-]+\.pdf$/i), showCv: z.boolean(),
  title: z.object({ en: z.string(), fr: z.string(), es: z.string() }).strict(),
  text: z.object({ en: z.string(), fr: z.string(), es: z.string() }).strict(),
  emailLabel: z.object({ en: z.string(), fr: z.string(), es: z.string() }).strict(),
  formEnabled: z.boolean(), formName: z.string().regex(/^[a-z0-9-]+$/),
  formLabels: z.object({
    name: z.object({ en: text, fr: text, es: text }).strict(),
    email: z.object({ en: text, fr: text, es: text }).strict(),
    message: z.object({ en: text, fr: text, es: text }).strict(),
    submit: z.object({ en: text, fr: text, es: text }).strict(),
  }).strict(),
}).strict();

export const spacesSchema = z.object({ spaces: z.array(z.object({
  id: z.enum(["home", "presentation", "nautic-development"]),
  kind: z.literal("hash").default("hash"),
  hash: z.string().default(""),
  internalName: text,
  label: z.object({ en: z.string(), fr: z.string(), es: z.string() }).strict(),
  description: z.object({ en: z.string(), fr: z.string(), es: z.string() }).strict(),
  destinationType: z.literal("anchor"),
  url: z.enum(["/", "#presentation", "#nautic-development"]),
  icon: z.string(), image: mediaPath,
  mobile: z.boolean(), tablet: z.boolean(), desktop: z.boolean(),
  inMenu: z.boolean(), inPortal: z.boolean(),
  status: z.enum(["draft", "published"]),
  visible: z.boolean(),
  order: z.number().int().min(0),
}).strict()).length(3),
sections: z.array(z.object({
  id: z.enum(["hero", "professional-profile", "expertise", "industry-applications", "contact"]),
  component: z.enum(["hero", "professional-profile", "expertise", "industry-applications", "contact"]),
  space: z.literal("nautic-development"),
  order: z.number().int().min(0), visible: z.boolean(),
}).strict()).length(5),
}).strict().superRefine((config, context) => {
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
    if (space.url !== (space.id === "home" ? "/" : "#" + space.id)) {
      context.addIssue({ code: "custom", message: "Unexpected URL for " + space.id });
    }
  }
  const sections = config.sections;
  if (new Set(sections.map((section) => section.id)).size !== sections.length) context.addIssue({ code: "custom", message: "Duplicate section ID" });
  if (new Set(sections.map((section) => section.order)).size !== sections.length) context.addIssue({ code: "custom", message: "Duplicate section order" });
  if (sections.some((section) => section.id !== section.component)) context.addIssue({ code: "custom", message: "Section ID must match an implemented component" });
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
