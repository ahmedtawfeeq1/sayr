import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { Arrow, StarMark, Divider } from "@/app/components/ornaments";
import { getAllScholars, getScholarBySlug } from "@/lib/scholars";
import { getPlaylistsByScholar } from "@/lib/playlists";
import { arabicNum, DAYS, STATIONS, dayIsLive, getDayContent } from "@/lib/path";
import { getCategory } from "@/lib/categories";

export function generateStaticParams() {
  return getAllScholars().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const scholar = getScholarBySlug(slug);
  if (!scholar) return {};
  return {
    title: `${scholar.name} — سَيْر`,
    description: scholar.summary,
  };
}

export default async function ScholarProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const scholar = getScholarBySlug(slug);
  if (!scholar) notFound();

  // Find which days reference this scholar (via day video.scholarSlug)
  const theirDays = DAYS.filter((d) => dayIsLive(d.slug))
    .map((d) => {
      const c = getDayContent(d.slug);
      return c && c.video.scholarSlug === scholar.slug
        ? { num: d.num, slug: d.slug, title: c.title, dur: c.video.durationMin }
        : null;
    })
    .filter(Boolean) as {
    num: number;
    slug: string;
    title: string;
    dur?: number;
  }[];

  const station = scholar.station
    ? STATIONS.find((s) => s.num === scholar.station)
    : null;
  const tone = scholar.photoTone ?? "a";
  const category = scholar.category ? getCategory(scholar.category) : null;
  const playlists = getPlaylistsByScholar(scholar.slug);

  return (
    <div className="sc">
      <div className="day__crumbs">
        <Link href="/scholars" className="t-sans day__back">
          <Arrow size={14} dir="back" />
          كلُّ العلماء
        </Link>
        <div className="day__crumbs-trail t-sans">
          <span>العلماء</span>
          <span className="day__crumbs-dot">·</span>
          <span style={{ color: "var(--ink)" }}>{scholar.name}</span>
        </div>
      </div>

      {/* ─── Hero ──────────────────────────── */}
      <section className="sc__hero">
        <div className="sc__hero-left">
          <div className={`ph ph--portrait sc__photo sc__photo--${tone}`}>
            <span className="ph__label">صورة</span>
          </div>
          <div className="sc__photo-num t-num">
            {scholar.order.toLocaleString("ar-EG").padStart(2, "٠")}
          </div>
        </div>

        <div className="sc__hero-right">
          <div className="eyebrow-row">
            <span className="dot" />
            <span>
              {scholar.role}
              {station && ` · ${station.title}`}
            </span>
          </div>
          <h1 className="t-display sc__h1">{scholar.name}</h1>
          <p className="t-display-light sc__sub">{scholar.title}</p>

          <div className="sc__meta">
            {scholar.days && (
              <div className="sc__meta-cell">
                <span className="t-num sc__meta-n">
                  {arabicNum(theirDays.length)}
                </span>
                <span className="t-sans sc__meta-l">أيّامٌ في الطريق</span>
              </div>
            )}
            <div className="sc__meta-cell">
              <span className="t-num sc__meta-n">{arabicNum(scholar.channels.length)}</span>
              <span className="t-sans sc__meta-l">قنواتٌ وروابط</span>
            </div>
            <div className="sc__meta-cell">
              <span className="t-num sc__meta-n">{arabicNum(scholar.startHere.length)}</span>
              <span className="t-sans sc__meta-l">مدخلٌ مُختار</span>
            </div>
          </div>

          <div style={{ display: "flex", gap: 14, marginTop: 36, flexWrap: "wrap" }}>
            {scholar.startHere[0] && (
              <a
                className="btn btn--primary"
                href={scholar.startHere[0].url}
                target="_blank"
                rel="noopener noreferrer"
              >
                ابدأ من هنا
                <Arrow size={14} color="var(--ivory)" />
              </a>
            )}
            <Link className="btn btn--ghost" href="/path/al-3awda">
              في الطريق
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Bio + pull-quote ──────────────── */}
      <section className="sc__bio">
        <div className="sc__bio-left">
          <div className="section-head">
            <span className="label">عن الشيخ</span>
            <span className="line" />
          </div>
          <p className="t-text-loose sc__bio-p">{scholar.summary}</p>
          {scholar.body && (
            <div className="sc__bio-body t-text-loose">
              <ReactMarkdown>{scholar.body}</ReactMarkdown>
            </div>
          )}

          <div className="section-head" style={{ marginTop: 56 }}>
            <span className="label">مداخلُ مُختارة</span>
            <span className="line" />
          </div>
          <ol className="sc__refs">
            {scholar.startHere.map((pick, i) => (
              <li key={pick.url} className="sc__ref">
                <span className="t-num sc__ref-n">
                  {(i + 1).toLocaleString("ar-EG")}.
                </span>
                <div>
                  <a
                    href={pick.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="t-display sc__ref-t"
                  >
                    {pick.title}
                  </a>
                  {pick.note && <div className="t-sans sc__ref-a">{pick.note}</div>}
                </div>
              </li>
            ))}
          </ol>

          <div className="section-head" style={{ marginTop: 56 }}>
            <span className="label">القنوات والروابط</span>
            <span className="line" />
          </div>
          <ul className="sc__channels">
            {scholar.channels.map((ch) => (
              <li key={ch.url}>
                <a
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sc__channel"
                >
                  <span className="diamond" />
                  <span>{ch.label}</span>
                  <Arrow size={12} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {scholar.pullQuote && (
          <aside className="sc__quote-col">
            <figure className="sc__quote">
              <div className="sc__quote-mark">
                <StarMark size={26} color="var(--gold-500)" stroke={1.4} />
              </div>
              <blockquote className="t-display sc__quote-text">
                {scholar.pullQuote.text}
              </blockquote>
              {scholar.pullQuote.cite && (
                <figcaption className="t-sans sc__quote-cite">
                  {scholar.pullQuote.cite}
                </figcaption>
              )}
            </figure>
          </aside>
        )}
      </section>

      {/* ─── Their playlists / series ─────── */}
      {playlists.length > 0 && (
        <section className="sc__days">
          <div className="section-head">
            <span className="label">سلاسلُه</span>
            <span className="line" />
            <span
              className="t-sans"
              style={{ fontSize: 12, color: "var(--ink-mute)" }}
            >
              {arabicNum(playlists.length)}
              {playlists.length === 1 ? " سلسلة" : " سلاسل"}
            </span>
          </div>
          <ol className="sc__days-list">
            {playlists.map((p, i) => {
              const cat = getCategory(p.category);
              return (
                <li key={p.slug} className="sc__day">
                  <div
                    className="day-badge"
                    style={{
                      background: "var(--teal-50)",
                      borderColor: "transparent",
                    }}
                  >
                    <span className="lbl" style={{ color: "var(--teal-800)" }}>
                      سلسلة
                    </span>
                    <span className="n" style={{ color: "var(--teal-800)" }}>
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

      {/* ─── Their days ────────────────────── */}
      {theirDays.length > 0 && (
        <section className="sc__days">
          <div className="section-head">
            <span className="label">أيّامُه في الطريق</span>
            <span className="line" />
          </div>
          <ol className="sc__days-list">
            {theirDays.map((d) => (
              <li key={d.num} className="sc__day">
                <div
                  className="day-badge is-today"
                  style={{
                    background: "var(--gold-200)",
                    borderColor: "transparent",
                  }}
                >
                  <span className="lbl" style={{ color: "var(--gold-700)" }}>
                    يوم
                  </span>
                  <span className="n" style={{ color: "var(--gold-700)" }}>
                    {arabicNum(d.num)}
                  </span>
                </div>
                <div className="sc__day-body">
                  <h3 className="t-display sc__day-t">{d.title}</h3>
                  <div className="t-sans sc__day-meta">
                    {d.dur ? `${arabicNum(d.dur)} دقيقة` : "—"}
                  </div>
                </div>
                <Link className="sc__day-arrow" href={`/path/al-3awda/${d.slug}`}>
                  <Arrow size={16} />
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}

      {scholar.status === "rahimahu-llah" && (
        <section style={{ padding: "0 64px 64px" }}>
          <Divider />
          <p
            className="t-display-light"
            style={{
              textAlign: "center",
              fontSize: 24,
              color: "var(--ink-soft)",
              marginTop: 32,
            }}
          >
            رَحِمَهُ الله رَحمةً واسعة، وجَزاهُ عن المُسلمين خيرَ الجزاء.
          </p>
        </section>
      )}
    </div>
  );
}
