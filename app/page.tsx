import Link from "next/link";
import { Arrow, HeroQuarter, PlayIcon, StarMark, Divider } from "@/app/components/ornaments";
import { STATIONS, DAYS, dayIsLive, getDayContent, arabicNum } from "@/lib/path";
import { getAllScholars, getScholarBySlug } from "@/lib/scholars";
import { getThumbnail } from "@/lib/youtube";

export default function Home() {
  const scholars = getAllScholars();
  const liveCount = DAYS.filter((d) => dayIsLive(d.slug)).length;

  // Pick the "today" feature card — first live day's content
  const featureDay = DAYS.find((d) => dayIsLive(d.slug));
  const featureContent = featureDay ? getDayContent(featureDay.slug) : null;
  const featureScholar = featureContent
    ? getScholarBySlug(featureContent.video.scholarSlug)
    : null;

  return (
    <div className="home">
      {/* ─── Hero ─────────────────────────── */}
      <section className="home__hero">
        <div className="home__hero-corner">
          <HeroQuarter size={420} opacity={0.4} />
        </div>
        <div className="home__hero-inner">
          <div className="eyebrow-row">
            <span className="dot" />
            <span>سَيْر · ثلاثون يومًا</span>
          </div>

          <h1 className="t-display home__h1">
            خريطتُك للعودةِ
            <br />
            إلى الله، خطوةً بخطوة.
          </h1>

          <p className="t-text-loose home__lede">
            ثلاثون يومًا، مرتّبةً كرحلة. في كلِّ يومٍ آيةٌ تَتأمَّلها، حديثٌ تَحفظه،
            درسٌ قصيرٌ مع عالمٍ تثقُ به، وسؤالٌ تكتبُ جوابَه في دفترك.
            ابدأ من حيث أنت — على مهلِك.
          </p>

          <div className="home__hero-cta">
            <Link className="btn btn--primary" href="/path/al-3awda/yawm-1">
              ابدأ اليومَ الأوّل
              <Arrow size={14} color="var(--ivory)" />
            </Link>
            <Link className="btn btn--ghost" href="/about">
              <PlayIcon size={14} />
              تَعرَّف على المنهج
            </Link>
          </div>

          <div className="home__hero-meta">
            <div>
              <span className="t-num" style={{ fontSize: 36 }}>٣٠</span>
              <span className="t-sans" style={{ color: "var(--ink-mute)", marginInlineStart: 10 }}>يومًا</span>
            </div>
            <div>
              <span className="t-num" style={{ fontSize: 36 }}>{arabicNum(scholars.length)}</span>
              <span className="t-sans" style={{ color: "var(--ink-mute)", marginInlineStart: 10 }}>عالِمًا وداعية</span>
            </div>
            <div>
              <span className="t-num" style={{ fontSize: 36 }}>٤</span>
              <span className="t-sans" style={{ color: "var(--ink-mute)", marginInlineStart: 10 }}>محطّات</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Today card ───────────────────── */}
      {featureContent && featureDay && (
        <section className="home__today">
          <div className="section-head">
            <span className="label">يومُك</span>
            <span className="line" />
          </div>

          <div className="today-card">
            <div className="today-card__media">
              {(() => {
                const thumb = getThumbnail(featureContent.video.url, "hqdefault");
                return thumb ? (
                  <img
                    src={thumb}
                    alt={featureContent.video.title}
                    loading="lazy"
                    className="today-card__img"
                  />
                ) : (
                  <div className="ph ph--video" style={{ width: "100%", height: "100%" }}>
                    <span className="ph__label">فيديو</span>
                  </div>
                );
              })()}
              <Link
                href={`/path/al-3awda/${featureDay.slug}`}
                className="today-card__play"
                aria-label="افتح اليوم"
              >
                <PlayIcon size={20} color="var(--ink)" />
              </Link>
              {featureContent.video.durationMin && (
                <span className="today-card__chrono">
                  {arabicNum(featureContent.video.durationMin)} دقيقة
                </span>
              )}
            </div>

            <div className="today-card__body">
              <div className="today-card__meta">
                <span className="tag tag--gold">
                  المحطّة الأولى · {STATIONS[0].title}
                </span>
                <span className="tag">اليوم {arabicNum(featureDay.num)} من ٣٠</span>
              </div>

              <h2 className="t-display today-card__title">{featureContent.title}</h2>

              <p className="t-text today-card__lede">{featureContent.summary}</p>

              {featureScholar && (
                <div className="today-card__scholar">
                  <div
                    className="ph ph--square"
                    style={{ width: 44, height: 44, borderRadius: "50%" }}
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
                    <div className="t-display" style={{ fontSize: 17, fontWeight: 500 }}>
                      {featureScholar.name}
                    </div>
                  </div>
                </div>
              )}

              <div className="today-card__actions">
                <Link className="btn btn--primary" href={`/path/al-3awda/${featureDay.slug}`}>
                  افتح اليوم
                  <Arrow size={14} color="var(--ivory)" />
                </Link>
                <Link className="btn btn--quiet" href="/path/al-3awda">
                  تَخطَّى · انتقل لِيومٍ آخر
                </Link>
              </div>
            </div>
          </div>
          <p
            className="t-sans"
            style={{ marginTop: 18, color: "var(--ink-mute)", fontSize: 13 }}
          >
            {arabicNum(liveCount)} من ٣٠ يومًا متاحة الآن — والبقيّة قريبًا إن شاء الله
          </p>
        </section>
      )}

      {/* ─── 4 محطات ──────────────────────── */}
      <section className="home__stations">
        <div className="home__stations-header">
          <div className="eyebrow-row">
            <span className="dot" />
            <span>المحطّات الأربع</span>
          </div>
          <h2 className="t-display home__stations-title">
            الطريقُ ليس قفزةً، بل أربعُ محطّاتٍ
            <br />
            تَستريحُ عند كلِّ واحدةٍ منها.
          </h2>
        </div>

        <div className="stations">
          {STATIONS.map((s) => (
            <article key={s.num} className="station">
              <div className="station__n t-num">{arabicNum(s.num)}</div>
              <div className="station__body">
                <div className="t-sans station__sub">{s.range}</div>
                <h3 className="t-display station__title">{s.title}</h3>
                <p className="t-text station__text">{s.sub}</p>
              </div>
              <div className="station__mark">
                <StarMark size={22} color="var(--gold-500)" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ─── Scholars strip ────────────────── */}
      <section className="home__scholars">
        <div className="section-head">
          <span className="label">رفاقُ الطريق</span>
          <span className="line" />
        </div>

        <div className="home__scholars-row">
          <h2 className="t-display home__scholars-title">
            {arabicNum(scholars.length)} مشايخَ ودعاةٍ
            <br />
            يَمشُون معك يومًا بيوم.
          </h2>
          <Link
            className="btn btn--quiet"
            href="/scholars"
            style={{ color: "var(--teal-800)" }}
          >
            تَعرَّف عليهم جميعًا
            <Arrow size={14} color="var(--teal-800)" />
          </Link>
        </div>

        <div className="home__scholars-grid">
          {scholars.slice(0, 4).map((s) => (
            <Link
              key={s.slug}
              href={`/scholars/${s.slug}`}
              className={`scholar-mini scholar-mini--${s.photoTone ?? "a"}`}
            >
              <div className="ph ph--portrait scholar-mini__photo">
                <span className="ph__label">صورة</span>
              </div>
              <div className="scholar-mini__body">
                {s.days && <div className="t-sans scholar-mini__days">{s.days}</div>}
                <h4 className="t-display scholar-mini__name">{s.name}</h4>
                <div className="t-sans scholar-mini__role">{s.role}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── Manhaj teaser ────────────────── */}
      <section className="home__manhaj">
        <Divider />
        <div className="home__manhaj-inner">
          <div
            className="eyebrow-row"
            style={{ justifyContent: "center", marginBottom: 24 }}
          >
            <span>المنهج</span>
          </div>
          <p className="t-display-light home__manhaj-text">
            نُؤمنُ أنّ العودةَ إلى اللهِ ليست حَدَثًا واحدًا تَنتظرُه؛
            بل طريقٌ تَسلُكُه على مَهَل. ولأنّك إنسانٌ — لا تطبيقٌ — صَمَّمنا
            الثلاثين يومًا لتُناسبَ يومَك الحقيقيّ، لا اليومَ الذي تَتمنّى أن يكون.
          </p>
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <Link className="btn btn--ghost" href="/about">
              اقرأ المنهج كاملًا
              <Arrow size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
