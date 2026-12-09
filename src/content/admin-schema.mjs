import { z } from "zod";

const language = z.object({ en: z.string(), fr: z.string(), es: z.string() }).strict();
const languageList = z.object({ en: z.array(z.string()), fr: z.array(z.string()), es: z.array(z.string()) }).strict();
const media = z.string().regex(/^$|^\/media\/[A-Za-z0-9_./%-]+$/);
const pdf = z.string().regex(/^$|^\/media\/[A-Za-z0-9_./%-]+\.pdf$/i);
const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const date = z.string().refine((value) => !value || (/^\d{4}-\d{2}-\d{2}/.test(value) && !Number.isNaN(Date.parse(value))), "Use an ISO date or leave empty");
const spaces = z.array(z.enum(["presentation", "nautic-development"]));
const record = z.object({
  id,
  status: z.enum(["draft", "published"]),
  visible: z.boolean(),
  order: z.number().int().min(0),
  spaces,
});

const records = (item) => z.object({ items: z.array(item) }).strict().superRefine((data, context) => {
  const ids = data.items.map((entry) => entry.id);
  if (new Set(ids).size !== ids.length) context.addIssue({ code: "custom", message: "Duplicate stable ID" });
});

export const profileSchema = z.object({
  firstName: z.string().trim().min(1), lastName: z.string().trim().min(1), displayName: z.string().trim().min(1),
  photo: media, photoAlt: language, signature: language, title: language, subtitle: language,
  shortBio: language, fullBio: language, location: language, mobility: language,
  spokenLanguages: z.array(z.object({ code: id, level: language, visible: z.boolean() }).strict()),
  education: z.array(z.object({ id, qualification: language, institution: language, period: z.string(), visible: z.boolean() }).strict()),
  cv: pdf, showPhoto: z.boolean(), showLocation: z.boolean(), showEducation: z.boolean(),
  showLanguages: z.boolean(), showCv: z.boolean(),
  spaceVariants: z.array(z.object({ space: z.enum(["presentation", "nautic-development"]), title: language, shortBio: language }).strict()),
}).strict().superRefine((profile, context) => {
  if (profile.showPhoto && profile.photo && Object.values(profile.photoAlt).some((alt) => !alt.trim())) {
    context.addIssue({ code: "custom", message: "Visible profile photo requires EN, FR and ES alternative text" });
  }
});

export const expertiseSchema = records(record.extend({
  title: language, category: z.string(), shortDescription: language, description: language,
  skills: languageList, methods: z.array(z.string()), benefits: language,
  icon: z.string(), image: media, imageAlt: language, featured: z.boolean(),
}).strict());

export const industrySchema = records(record.extend({
  sector: language, title: language, description: language, challenges: language,
  expertiseIds: z.array(id), applications: language, contributions: languageList, benefits: language,
  image: media, imageAlt: language,
}).strict());

export const experienceSchema = records(record.extend({
  title: language, organization: z.string(), showOrganization: z.boolean(), sector: z.string(), region: z.string(),
  startDate: date, endDate: date, ongoing: z.boolean(), context: language,
  responsibilities: language, expertiseIds: z.array(id), skillsAcquired: language,
  lessons: language, achievements: language, results: language, image: media,
}).strict());

const stage = z.object({
  id, title: language, date, place: z.string(), description: language,
  photos: z.array(media), observations: language, lessons: language,
  status: z.enum(["draft", "published"]), visible: z.boolean(),
}).strict();

export const journeySchema = records(record.extend({
  title: language, description: language, journeyType: z.string(), departure: z.string(), destination: z.string(),
  plannedDeparture: date, actualDeparture: date, plannedArrival: date, actualArrival: date,
  estimatedDuration: z.string(), actualDuration: z.string(),
  journeyStatus: z.enum(["planned", "ongoing", "completed", "postponed", "cancelled"]),
  boatType: z.string(), image: media, gallery: z.array(media), observations: language,
  lessons: language, skills: z.array(z.string()), stages: z.array(stage),
}).strict()).superRefine((data, context) => {
  for (const item of data.items) {
    if (item.status === "published" && item.visible && item.journeyStatus === "completed" && !item.actualArrival) {
      context.addIssue({ code: "custom", message: "A completed journey requires its actual arrival date" });
    }
  }
});

export const insightsSchema = records(record.extend({
  slug: id, title: language, subtitle: language, summary: language, body: language,
  author: z.string(), createdAt: date, publishedAt: date, updatedAt: date,
  category: z.string(), tags: z.array(z.string()), image: media, imageAlt: language,
  sources: z.array(z.string()), relatedIds: z.array(id), seoTitle: language,
  seoDescription: language, ogImage: media, featured: z.boolean(),
}).strict()).superRefine((data, context) => {
  const publishedSlugs = data.items.filter((item) => item.status === "published").map((item) => item.slug);
  if (new Set(publishedSlugs).size !== publishedSlugs.length) context.addIssue({ code: "custom", message: "Duplicate article slug" });
});

export const opportunitiesSchema = z.object({
  visible: z.boolean(), spaces, title: language, intro: language,
  availability: z.enum(["unconfirmed", "available", "unavailable", "by-arrangement"]),
  availableFrom: date, collaborationTypes: z.array(z.enum(["employment", "consulting", "freelance", "project", "partnership"])),
  roles: language, missions: language, sectors: language, regions: language, mobility: language,
  remoteWork: z.enum(["unconfirmed", "yes", "no", "hybrid"]),
  workingLanguages: z.array(z.string()), cta: language, contactUrl: z.string().regex(/^$|^#[a-z0-9-]+$|^\/[a-z0-9/-]*$|^https:\/\//),
}).strict();

const highlight = z.object({ id, title: language, description: language }).strict();
const profileHighlight = highlight.extend({ icon: z.string() }).strict();
const cta = z.object({ targetSection: z.enum(["expertise", "contact"]), label: language }).strict();
export const nauticEditorialSchema = z.object({
  version: z.literal("1.0"),
  space: z.literal("nautic-development"),
  hero: z.object({
    tagline: language, headline: languageList, subtitle: language, description: language,
    primaryCTA: cta, secondaryCTA: cta, highlights: z.array(highlight),
  }).strict(),
  professionalProfile: z.object({
    sectionTitle: language, headline: language, paragraphs: languageList,
    highlights: z.array(profileHighlight),
  }).strict(),
  expertiseHeader: z.object({ sectionTitle: language, valueLabel: language }).strict(),
  industryHeader: z.object({
    positioning: z.literal("potential-contributions"), sectionTitle: language,
    headline: language, paragraphs: languageList, contributionsLabel: language,
  }).strict(),
}).strict();

export const adminSchemas = {
  profile: profileSchema,
  expertise: expertiseSchema,
  "industry-applications": industrySchema,
  experience: experienceSchema,
  "maritime-journey": journeySchema,
  insights: insightsSchema,
  opportunities: opportunitiesSchema,
  "nautic-editorial": nauticEditorialSchema,
};

export function publicItems(collection, locale, space) {
  return collection.items.filter((item) => item.status === "published" && item.visible &&
    item.spaces.includes(space) && item.title[locale]?.trim())
    .sort((a, b) => a.order - b.order);
}
