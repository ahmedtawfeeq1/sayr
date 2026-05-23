import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const PlaylistFrontmatter = z.object({
  slug: z.string(),
  /** Arabic title of the playlist / series */
  title: z.string(),
  /** Optional Latin transliteration */
  titleLatin: z.string().optional(),
  /** Reference to a scholar by their slug (must match a file in content/scholars/) */
  scholarSlug: z.string().optional(),
  /** Free-text scholar attribution if no scholar file exists yet */
  scholarName: z.string().optional(),
  /** Playlist category slug (see lib/categories.ts) */
  category: z.string(),
  /** What this playlist targets — the "promise" */
  targetArea: z.string(),
  /** Episode 1 / gateway video — entry point so the rest queues natively */
  gateway: z.object({
    title: z.string(),
    url: z.string().url(),
    /** Optional duration in minutes */
    durationMin: z.number().optional(),
  }),
  /** For ordering within the category */
  order: z.number(),
});

export type Playlist = z.infer<typeof PlaylistFrontmatter> & { body: string };

const CONTENT_DIR = path.join(process.cwd(), "content", "playlists");

export function getAllPlaylists(): Playlist[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".md"));
  const playlists = files.map((file) => {
    const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf-8");
    const { data, content } = matter(raw);
    const parsed = PlaylistFrontmatter.parse(data);
    return { ...parsed, body: content.trim() };
  });
  return playlists.sort((a, b) => a.order - b.order);
}

export function getPlaylistBySlug(slug: string): Playlist | undefined {
  return getAllPlaylists().find((p) => p.slug === slug);
}

export function getPlaylistsByScholar(scholarSlug: string): Playlist[] {
  return getAllPlaylists().filter((p) => p.scholarSlug === scholarSlug);
}

export function getPlaylistsByCategory(categorySlug: string): Playlist[] {
  return getAllPlaylists().filter((p) => p.category === categorySlug);
}

export function getPlaylistSlugs(): string[] {
  return getAllPlaylists().map((p) => p.slug);
}
