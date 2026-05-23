import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Arrow,
  Divider,
  PlayIcon,
  StarMark,
} from "@/app/components/ornaments";
import {
  getAllPlaylists,
  getPlaylistBySlug,
  getPlaylistsByScholar,
} from "@/lib/playlists";
import { getScholarBySlug } from "@/lib/scholars";
import { getCategory } from "@/lib/categories";
import { arabicNum } from "@/lib/path";

export function generateStaticParams() {
  return getAllPlaylists().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const playlist = getPlaylistBySlug(slug);
  if (!playlist) return {};
  return {
    title: `${playlist.title} — سَيْر`,
    description: playlist.targetArea,
  };
}

function toYouTubeEmbed(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) {
      return `https://www.youtube.com/embed/${u.pathname.slice(1)}`;
    }
    if (u.pathname === "/watch" && u.searchParams.get("v")) {
      return `https://www.youtube.com/embed/${u.searchParams.get("v")}`;
    }
    if (u.pathname.startsWith("/embed/")) return url;
    return null;
  } catch {
    return null;
  }
}

function isSearchUrl(url: string) {
  return url.includes("/results?search_query");
}

export default async function PlaylistDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const playlist = getPlaylistBySlug(slug);
  if (!playlist) notFound();

  const scholar = playlist.scholarSlug
    ? getScholarBySlug(playlist.scholarSlug)
    : null;
  const category = getCategory(playlist.category);
  const related = scholar
    ? getPlaylistsByScholar(scholar.slug).filter((p) => p.slug !== playlist.slug)
    : [];

  const embed = toYouTubeEmbed(playlist.gateway.url);
  const isSearch = isSearchUrl(playlist.gateway.url);

  return (
    <div className="playlist-detail">
      <div className="day__crumbs">
        <div className="day__crumbs-left">
          <Link href="/playlists" className="t-sans day__back">
            <Arrow size={14} dir="back" />
            كلّ السلاسل
          </Link>
        </div>
        <div className="day__crumbs-trail t-sans">
          <span>السلاسل</span>
          {category && (
            <>
              <span className="day__crumbs-dot">·</span>
              <span>{category.title}</span>
            </>
          )}
          <span className="day__crumbs-dot">·</span>
          <span style={{ color: "var(--ink)" }}>{playlist.title}</span>
        </div>
      </div>

      <section className="playlist-detail__hero">
        <div className="playlist-detail__hero-inner">
          {category && (
            <div className="eyebrow-row">
              <span className="dot" />
              <span>
                المحطّة {category.label} · {category.title}
              </span>
            </div>
          )}
          <h1 className="t-display playlist-detail__h1">{playlist.title}</h1>
          {scholar ? (
            <Link
              href={`/scholars/${scholar.slug}`}
              className="t-display-light playlist-detail__scholar"
            >
              مع {scholar.name}
              <span style={{ color: "var(--ink-mute)" }}> — {scholar.title}</span>
            </Link>
          ) : (
            <p className="t-display-light playlist-detail__scholar">
              مع {playlist.scholarName}
            </p>
          )}
          <p className="t-text-loose playlist-detail__target">{playlist.targetArea}</p>
        </div>
      </section>

      <section className="playlist-detail__gateway">
        <div className="section-head">
          <span className="label">الحلقة الأولى</span>
          <span className="line" />
        </div>
        {embed ? (
          <div className="playlist-detail__video">
            <iframe
              src={embed}
              title={playlist.gateway.title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{
                width: "100%",
                height: "100%",
                position: "absolute",
                inset: 0,
                border: 0,
              }}
            />
          </div>
        ) : (
          <a
            href={playlist.gateway.url}
            target="_blank"
            rel="noopener noreferrer"
            className="playlist-detail__video playlist-detail__video--search"
          >
            <span className="playlist-detail__video-icon">
              <PlayIcon size={28} color="var(--ink)" />
            </span>
            <span className="playlist-detail__video-label">
              {isSearch
                ? "ابحث عن هذه السلسلة على يوتيوب"
                : "افتح في يوتيوب"}
            </span>
            <Arrow size={14} />
          </a>
        )}

        <div className="playlist-detail__video-foot">
          <h3 className="t-display playlist-detail__video-title">
            {playlist.gateway.title}
          </h3>
          <a
            href={playlist.gateway.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--ghost"
          >
            افتح في يوتيوب ↗
          </a>
        </div>

        {/* search-URL warning removed — all gateways are direct videos */}
      </section>

      {playlist.body && (
        <section className="playlist-detail__body">
          <Divider />
          <p className="t-text-loose playlist-detail__body-text">{playlist.body}</p>
        </section>
      )}

      {related.length > 0 && (
        <section className="playlist-detail__related">
          <div className="section-head">
            <span className="label">سلاسلُ أخرى مع نفس المعلّم</span>
            <span className="line" />
          </div>
          <ol className="sc__days-list">
            {related.map((p, i) => {
              const cat = getCategory(p.category);
              return (
                <li key={p.slug} className="sc__day">
                  <div
                    className="day-badge"
                    style={{
                      background: "var(--gold-200)",
                      borderColor: "transparent",
                    }}
                  >
                    <span className="lbl" style={{ color: "var(--gold-700)" }}>
                      سلسلة
                    </span>
                    <span className="n" style={{ color: "var(--gold-700)" }}>
                      {arabicNum(i + 1)}
                    </span>
                  </div>
                  <div className="sc__day-body">
                    <h3 className="t-display sc__day-t">{p.title}</h3>
                    <div className="t-sans sc__day-meta">
                      {cat?.title ?? p.category}
                    </div>
                  </div>
                  <Link className="sc__day-arrow" href={`/playlists/${p.slug}`}>
                    <Arrow size={16} />
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      <section style={{ padding: "0 64px 96px", textAlign: "center" }}>
        <StarMark size={28} color="var(--gold-500)" stroke={1.4} />
        <p
          className="t-display-light"
          style={{
            marginTop: 16,
            fontSize: 22,
            color: "var(--ink-soft)",
            maxWidth: 540,
            margin: "16px auto 0",
          }}
        >
          ابدأ بحلقةٍ واحدة، خَصِّص لها ٢٠ دقيقة، ولا تَفتح غيرَها قبل أن تَنتهي
          منها.
        </p>
      </section>
    </div>
  );
}
