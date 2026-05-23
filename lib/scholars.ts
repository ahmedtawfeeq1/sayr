import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const ChannelSchema = z.object({
  label: z.string(),
  url: z.string().url(),
});

const PickSchema = z.object({
  title: z.string(),
  url: z.string().url(),
  note: z.string().optional(),
});

const ScholarFrontmatter = z.object({
  slug: z.string(),
  name: z.string(),
  title: z.string(),
  role: z.string(),
  status: z.enum(["alive", "rahimahu-llah"]),
  era: z.string(),
  birthDeath: z.string().optional(),
  summary: z.string(),
  /** Their days in الطريق, formatted Arabic: "الأيام ١ — ٣" */
  days: z.string().optional(),
  /** Comma-separated short topics: "النية · القلب" */
  topics: z.string().optional(),
  /** Channel-directory category slug (see lib/categories.ts) */
  category: z.string().optional(),
  /** Optional Latin transliteration of the name, for sorting/search */
  nameLatin: z.string().optional(),
  /** Which station number their days fall in (1–4) */
  station: z.number().optional(),
  /** Tint for placeholder photo block: "a" gold, "b" teal */
  photoTone: z.enum(["a", "b"]).optional(),
  channels: z.array(ChannelSchema),
  startHere: z.array(PickSchema).min(1),
  /** Pull-quote shown on profile page */
  pullQuote: z
    .object({
      text: z.string(),
      cite: z.string().optional(),
    })
    .optional(),
  order: z.number(),
});

export type Scholar = z.infer<typeof ScholarFrontmatter> & { body: string };

const CONTENT_DIR = path.join(process.cwd(), "content", "scholars");

export function getAllScholars(): Scholar[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".md"));
  const scholars = files.map((file) => {
    const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf-8");
    const { data, content } = matter(raw);
    const parsed = ScholarFrontmatter.parse(data);
    return { ...parsed, body: content.trim() };
  });
  return scholars.sort((a, b) => a.order - b.order);
}

export function getScholarBySlug(slug: string): Scholar | undefined {
  return getAllScholars().find((s) => s.slug === slug);
}

export function getScholarSlugs(): string[] {
  return getAllScholars().map((s) => s.slug);
}
