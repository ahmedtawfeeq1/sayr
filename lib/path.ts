import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

/** The four محطات of the journey. */
export const STATIONS = [
  {
    num: 1 as const,
    title: "النيّة",
    sub: "تَجلِسُ. تَفهَم لماذا أنت هنا.",
    range: "الأيام ١ — ٧",
    from: 1,
    to: 7,
  },
  {
    num: 2 as const,
    title: "التطهير",
    sub: "تُعيدُ ترتيبَ يومِك حول الصلاة.",
    range: "الأيام ٨ — ١٤",
    from: 8,
    to: 14,
  },
  {
    num: 3 as const,
    title: "المعرفة",
    sub: "تَقرأُ آياتٍ بتأمُّل، وتَلتقي عُلماء.",
    range: "الأيام ١٥ — ٢٢",
    from: 15,
    to: 22,
  },
  {
    num: 4 as const,
    title: "الاستمرار",
    sub: "تَبني عاداتٍ صغيرةً بعد الطريق.",
    range: "الأيام ٢٣ — ٣٠",
    from: 23,
    to: 30,
  },
];

export type StationNum = 1 | 2 | 3 | 4;

export const stationOf = (dayNum: number): (typeof STATIONS)[number] => {
  const found = STATIONS.find((s) => dayNum >= s.from && dayNum <= s.to);
  return found ?? STATIONS[0];
};

/** Master day map. Days with a corresponding markdown file under
 * content/paths/al-3awda/<slug>.md render full content; others render
 * a "قريبًا" placeholder. */
export const DAYS: { num: number; slug: string; station: StationNum; title?: string }[] = [
  // المحطّة ١ — النيّة (1-7)
  { num: 1, slug: "yawm-1", station: 1, title: "ما الذي تطلبه حقًّا؟" },
  { num: 2, slug: "yawm-2", station: 1, title: "الصِّدقُ مع النفس" },
  { num: 3, slug: "yawm-3", station: 1, title: "النيّةُ المُخلَصة" },
  { num: 4, slug: "yawm-4", station: 1, title: "متى أَعلَمُ أنّي عُدت؟" },
  { num: 5, slug: "yawm-5", station: 1, title: "العَبدُ الذي يَطلُب" },
  { num: 6, slug: "yawm-6", station: 1, title: "القلبُ الذي يَتحرَّك" },
  { num: 7, slug: "yawm-7", station: 1, title: "وقفةُ الأسبوع · النيّة كنزٌ" },
  // المحطّة ٢ — التطهير (8-14)
  { num: 8, slug: "yawm-8", station: 2, title: "الصلاةُ كموعدٍ، لا كواجِب" },
  { num: 9, slug: "yawm-9", station: 2, title: "ما الذي يَحجُبُ القلب؟" },
  { num: 10, slug: "yawm-10", station: 2, title: "الغيبةُ، والذنبُ الصغير" },
  { num: 11, slug: "yawm-11", station: 2 },
  { num: 12, slug: "yawm-12", station: 2 },
  { num: 13, slug: "yawm-13", station: 2 },
  { num: 14, slug: "yawm-14", station: 2 },
  // المحطّة ٣ — المعرفة (15-22)
  { num: 15, slug: "yawm-15", station: 3 },
  { num: 16, slug: "yawm-16", station: 3 },
  { num: 17, slug: "yawm-17", station: 3 },
  { num: 18, slug: "yawm-18", station: 3 },
  { num: 19, slug: "yawm-19", station: 3 },
  { num: 20, slug: "yawm-20", station: 3 },
  { num: 21, slug: "yawm-21", station: 3 },
  { num: 22, slug: "yawm-22", station: 3 },
  // المحطّة ٤ — الاستمرار (23-30)
  { num: 23, slug: "yawm-23", station: 4 },
  { num: 24, slug: "yawm-24", station: 4 },
  { num: 25, slug: "yawm-25", station: 4 },
  { num: 26, slug: "yawm-26", station: 4 },
  { num: 27, slug: "yawm-27", station: 4 },
  { num: 28, slug: "yawm-28", station: 4 },
  { num: 29, slug: "yawm-29", station: 4 },
  { num: 30, slug: "yawm-30", station: 4 },
];

const ChapterSchema = z.object({
  time: z.string(),
  label: z.string(),
});

const PointSchema = z.object({
  title: z.string(),
  body: z.string(),
});

const DayFrontmatter = z.object({
  slug: z.string(),
  num: z.number(),
  station: z.number(),
  title: z.string(),
  /** Optional second line of the title (shown after a <br/>) */
  titleLine2: z.string().optional(),
  summary: z.string(),
  ayah: z.object({
    text: z.string(),
    reference: z.string(),
    note: z.string().optional(),
  }),
  hadith: z.object({
    text: z.string(),
    source: z.string(),
  }),
  video: z.object({
    title: z.string(),
    url: z.string().url(),
    scholarSlug: z.string(),
    durationMin: z.number().optional(),
    chapters: z.array(ChapterSchema).optional(),
  }),
  /** Structured "from today's lesson" — 1-5 numbered points */
  notesTitle: z.string().optional(),
  points: z.array(PointSchema).optional(),
  reflection: z.string(),
  action: z.string(),
  /** Journal prompt — shown on the deep-teal دفتر الرفيق card */
  journalPrompt: z
    .object({
      lead: z.string(),
      question: z.string(),
      body: z.string().optional(),
    })
    .optional(),
  dua: z.object({
    text: z.string(),
    source: z.string().optional(),
  }),
});

export type DayContent = z.infer<typeof DayFrontmatter> & { body: string };

const CONTENT_DIR = path.join(process.cwd(), "content", "paths", "al-3awda");

export function getDayContent(slug: string): DayContent | null {
  const file = path.join(CONTENT_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf-8");
  const { data, content } = matter(raw);
  const parsed = DayFrontmatter.parse(data);
  return { ...parsed, body: content.trim() };
}

export function dayIsLive(slug: string): boolean {
  return fs.existsSync(path.join(CONTENT_DIR, `${slug}.md`));
}

export function arabicNum(n: number): string {
  return n.toLocaleString("ar-EG");
}
