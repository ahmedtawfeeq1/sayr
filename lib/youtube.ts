/**
 * Helpers for working with YouTube URLs without an API key.
 * Thumbnails on i.ytimg.com are public CDN assets and don't require auth.
 */

export type ThumbQuality =
  | "default" // 120×90
  | "mqdefault" // 320×180
  | "hqdefault" // 480×360
  | "sddefault" // 640×480
  | "maxresdefault"; // 1280×720 (not always available)

/** Extract the 11-char video ID from any common YouTube URL form. Returns null
 * for search-result URLs, channel pages, or anything else without a video ID. */
export function getVideoId(url: string): string | null {
  try {
    const u = new URL(url);
    // youtu.be/<id>
    if (u.hostname.includes("youtu.be")) {
      const id = u.pathname.slice(1).split("/")[0];
      return id && id.length >= 8 ? id : null;
    }
    // youtube.com/watch?v=<id>
    if (u.pathname === "/watch") {
      const v = u.searchParams.get("v");
      return v && v.length >= 8 ? v : null;
    }
    // youtube.com/embed/<id> | /shorts/<id> | /v/<id>
    const m = u.pathname.match(/^\/(?:embed|shorts|v)\/([A-Za-z0-9_-]{8,})/);
    if (m) return m[1];
    return null;
  } catch {
    return null;
  }
}

/** Returns a public CDN thumbnail URL, or null if no video ID. */
export function getThumbnail(
  url: string,
  quality: ThumbQuality = "hqdefault",
): string | null {
  const id = getVideoId(url);
  if (!id) return null;
  return `https://i.ytimg.com/vi/${id}/${quality}.jpg`;
}

/** True if URL points to a specific video. False for search/channel pages. */
export function isDirectVideo(url: string): boolean {
  return getVideoId(url) !== null;
}

/** Embed-friendly URL for iframe src. Returns the original URL if unparseable. */
export function toEmbedUrl(url: string): string {
  const id = getVideoId(url);
  return id ? `https://www.youtube.com/embed/${id}` : url;
}
