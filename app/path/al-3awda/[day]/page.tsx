import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import {
  Arrow,
  AyahFrame,
  Divider,
  StarMark,
} from "@/app/components/ornaments";
import {
  ScrollProgress,
  Saveable,
  JournalCard,
  CompleteDay,
  ChapterList,
} from "@/app/components/day-interactive";
import {
  DAYS,
  STATIONS,
  arabicNum,
  dayIsLive,
  getDayContent,
} from "@/lib/path";
import { getScholarBySlug } from "@/lib/scholars";

export function generateStaticParams() {
  return DAYS.map((d) => ({ day: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ day: string }>;
}) {
  const { day } = await params;
  const content = getDayContent(day);
  const stub = DAYS.find((d) => d.slug === day);
  if (!stub) return {};
  return {
    title: content
      ? `${content.title} — يوم ${stub.num} · سَيْر`
      : `اليوم ${stub.num} — قريبًا`,
    description: content?.summary,
  };
}

function toYouTubeEmbed(url: string): string {
  try {
    const u = new URL(url);
    let id: string | null = null;
    if (u.hostname.includes("youtu.be")) id = u.pathname.slice(1);
    else if (u.searchParams.has("v")) id = u.searchParams.get("v");
    else if (u.pathname.startsWith("/embed/"))
      id = u.pathname.replace("/embed/", "");
    return id ? `https://www.youtube.com/embed/${id}` : url;
  } catch {
    return url;
  }
}

export default async function DayPage({
  params,
}: {
  params: Promise<{ day: string }>;
}) {
  const { day } = await params;
  const stub = DAYS.find((d) => d.slug === day);
  if (!stub) notFound();

  const station = STATIONS.find((s) => s.num === stub.station)!;
  const live = dayIsLive(stub.slug);
  const prevSlug = stub.num > 1 ? `yawm-${stub.num - 1}` : null;
  const nextSlug = stub.num < 30 ? `yawm-${stub.num + 1}` : null;
  const prevStub = prevSlug ? DAYS.find((d) => d.slug === prevSlug) : null;
  const nextStub = nextSlug ? DAYS.find((d) => d.slug === nextSlug) : null;

  if (!live) {
    return (
      <div className="day">
        <div className="day__crumbs">
          <div className="day__crumbs-left">
            <Link href="/path/al-3awda" className="t-sans day__back">
              <Arrow size={14} dir="back" />
              عودة إلى الطريق
            </Link>
          </div>
          <div className="day__crumbs-trail t-sans">
            <span>المحطّة {arabicNum(station.num)}</span>
            <span className="day__crumbs-dot">·</span>
            <span>{station.title}</span>
          </div>
        </div>
        <section className="day__intro" style={{ textAlign: "center" }}>
          <div style={{ maxWidth: 560, margin: "0 auto" }}>
            <p className="eyebrow-row" style={{ justifyContent: "center" }}>
              <span className="dot" />
              <span>قريبًا</span>
            </p>
            <h1 className="t-display" style={{ fontSize: 64, margin: "24px 0 16px" }}>
              اليوم {arabicNum(stub.num)}
              {stub.title && (
                <>
                  <br />
                  <span className="t-display-light" style={{ fontSize: 36 }}>
                    {stub.title}
                  </span>
                </>
              )}
            </h1>
            <p className="t-text-loose" style={{ color: "var(--ink-soft)" }}>
              هذا اليوم قيد الإعداد — سيُتاح قريبًا إن شاء الله.
            </p>
            <div style={{ marginTop: 32 }}>
              <Link className="btn btn--primary" href="/path/al-3awda">
                <Arrow size={14} color="var(--ivory)" dir="back" />
                عودة إلى الطريق
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const content = getDayContent(day)!;
  const scholar = getScholarBySlug(content.video.scholarSlug);
  const chapters = content.video.chapters ?? [];

  return (
    <div className="day">
      <ScrollProgress />

      {/* breadcrumbs */}
      <div className="day__crumbs">
        <div className="day__crumbs-left">
          <Link href="/path/al-3awda" className="t-sans day__back">
            <Arrow size={14} dir="back" />
            عودة إلى الطريق
          </Link>
        </div>
        <div className="day__crumbs-trail t-sans">
          <span>المحطّة {arabicNum(station.num)}</span>
          <span className="day__crumbs-dot">·</span>
          <span>{station.title}</span>
          <span className="day__crumbs-dot">·</span>
          <span style={{ color: "var(--ink)" }}>اليوم {arabicNum(stub.num)}</span>
        </div>
      </div>

      {/* Title block — full width, centered */}
      <section className="day__intro">
        <div className="day__intro-inner">
          <div className="day__intro-meta">
            <div className="day__badge-row">
              <div className="day-badge is-today">
                <span className="lbl">يوم</span>
                <span className="n">{arabicNum(stub.num)}</span>
              </div>
              <div>
                <div className="t-sans day__intro-eyebrow">
                  المحطّة {arabicNum(station.num)} · {station.title}
                </div>
                {content.video.durationMin && (
                  <div className="t-sans day__intro-chrono">
                    {arabicNum(content.video.durationMin)} دقيقة ·
                    قراءةٌ تَلِيها · وقفةُ كتابة
                  </div>
                )}
              </div>
            </div>
          </div>

          <h1 className="t-display day__h1">
            {content.title}
            {content.titleLine2 && (
              <>
                <br />
                {content.titleLine2}
              </>
            )}
          </h1>

          <p className="t-text-loose day__lede">{content.summary}</p>
        </div>
      </section>

      {/* ─── Linear, single-column reading flow ─────────────────────── */}
      <section className="day__body">
        <div className="day__reading">
          {/* 1) Video — the prominent moment */}
          <article className="day__player">
            <div className="day__video">
              <iframe
                src={toYouTubeEmbed(content.video.url)}
                title={content.video.title}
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

            {/* Scholar + tools row beneath the video */}
            <div className="day__player-row">
              {scholar ? (
                <Link
                  href={`/scholars/${scholar.slug}`}
                  className="day__player-scholar"
                >
                  <div
                    className="ph ph--square"
                    style={{ width: 48, height: 48, borderRadius: "50%" }}
                  >
                    <span style={{ fontSize: 9 }}>صورة</span>
                  </div>
                  <div>
                    <div
                      className="t-sans"
                      style={{
                        fontSize: 11,
                        letterSpacing: "0.16em",
                        color: "var(--ink-mute)",
                        textTransform: "uppercase",
                      }}
                    >
                      مع
                    </div>
                    <div
                      className="t-display"
                      style={{ fontSize: 19, fontWeight: 500 }}
                    >
                      {scholar.name}
                    </div>
                  </div>
                </Link>
              ) : (
                <span />
              )}
              <div className="day__player-tools">
                <a
                  className="day__tool"
                  href={content.video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>↗</span>
                  افتح في يوتيوب
                </a>
              </div>
            </div>

            {/* Chapters as compact pills below */}
            {chapters.length > 0 && (
              <div>
                <div className="t-sans day__player-label">فصول الحلقة</div>
                <ChapterList chapters={chapters} />
              </div>
            )}
          </article>

          {/* 2) Take-away — the structured lesson points */}
          {content.points && content.points.length > 0 && (
            <article className="day__notes">
              <div className="section-head">
                <span className="label">من درسِ اليوم</span>
                <span className="line" />
              </div>
              {content.notesTitle && (
                <h2 className="t-display day__notes-h">{content.notesTitle}</h2>
              )}
              <ol className="day__points">
                {content.points.map((p, i) => (
                  <li key={i}>
                    <span className="t-num day__points-n">{arabicNum(i + 1)}</span>
                    <div>
                      <h3 className="t-display day__points-t">{p.title}</h3>
                      <p className="t-text day__points-p">{p.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </article>
          )}

          {/* 3) Ayah */}
          <article className="day__ayah">
            <div className="section-head">
              <span className="label">آيةُ اليوم</span>
              <span className="line" />
              <span
                className="t-sans"
                style={{ fontSize: 12, color: "var(--ink-mute)" }}
              >
                {content.ayah.reference}
              </span>
            </div>
            <Saveable label="احفظ هذه الآية">
              <AyahFrame>
                <p className="t-display-light day__ayah-text">
                  ﴿{content.ayah.text}﴾
                </p>
                {content.ayah.note && (
                  <>
                    <Divider />
                    <p className="t-text day__ayah-note">{content.ayah.note}</p>
                  </>
                )}
              </AyahFrame>
            </Saveable>
          </article>

          {/* 4) Hadith */}
          <article className="day__hadith">
            <div className="section-head">
              <span className="label">حديثُ اليوم</span>
              <span className="line" />
            </div>
            <Saveable label="احفظ هذا الحديث">
              <blockquote className="day__hadith-block">
                <p className="t-display-light day__hadith-text">
                  «{content.hadith.text}»
                </p>
                <footer className="t-sans day__hadith-cite">
                  — {content.hadith.source}
                </footer>
              </blockquote>
            </Saveable>
          </article>

          {/* 5) Extra body commentary, if present */}
          {content.body && (
            <article className="day__notes">
              <div className="day__notes-md">
                <ReactMarkdown>{content.body}</ReactMarkdown>
              </div>
            </article>
          )}

          {/* 6) Reflection */}
          <article className="day__notes">
            <div className="section-head">
              <span className="label">سؤالٌ للتأمُّل</span>
              <span className="line" />
            </div>
            <p
              className="t-text-loose"
              style={{ fontSize: 19, color: "var(--ink-soft)" }}
            >
              {content.reflection}
            </p>
          </article>

          {/* 7) Journal card */}
          {content.journalPrompt && <JournalCard prompt={content.journalPrompt} />}

          {/* 8) Du'a */}
          <article className="day__notes">
            <div className="section-head">
              <span className="label">دعاءُ اليوم</span>
              <span className="line" />
            </div>
            <AyahFrame>
              <p className="t-display-light day__ayah-text" style={{ fontSize: 28 }}>
                {content.dua.text}
              </p>
            </AyahFrame>
            {content.dua.source && (
              <p
                className="t-sans"
                style={{
                  textAlign: "center",
                  marginTop: 16,
                  color: "var(--ink-mute)",
                  fontSize: 13,
                }}
              >
                {content.dua.source}
              </p>
            )}
          </article>

          {/* 9) Complete day */}
          <CompleteDay dayNumArabic={arabicNum(stub.num)} />

          {/* 10) Prev / next */}
          <nav className="day__nav">
            {prevStub ? (
              <Link
                href={`/path/al-3awda/${prevStub.slug}`}
                className="day__nav-side day__nav-side--prev"
              >
                <span className="t-sans day__nav-eyebrow">
                  <Arrow size={12} dir="back" /> اليومُ السابق
                </span>
                <span className="t-display day__nav-title">
                  {prevStub.title ?? `اليوم ${arabicNum(prevStub.num)}`}
                </span>
                <span className="t-sans day__nav-meta">
                  يوم {arabicNum(prevStub.num)}
                </span>
              </Link>
            ) : (
              <div />
            )}
            {nextStub && (
              <Link
                href={`/path/al-3awda/${nextStub.slug}`}
                className="day__nav-side day__nav-side--next"
              >
                <span className="t-sans day__nav-eyebrow">
                  اليومُ التالي <Arrow size={12} />
                </span>
                <span className="t-display day__nav-title">
                  {nextStub.title ?? `اليوم ${arabicNum(nextStub.num)}`}
                </span>
                <span className="t-sans day__nav-meta">
                  يوم {arabicNum(nextStub.num)}
                </span>
              </Link>
            )}
          </nav>
        </div>
      </section>
    </div>
  );
}
