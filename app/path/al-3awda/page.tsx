import Link from "next/link";
import { Arrow, StarSolid, Divider, StarMark } from "@/app/components/ornaments";
import {
  STATIONS,
  DAYS,
  dayIsLive,
  getDayContent,
  arabicNum,
} from "@/lib/path";
import { getScholarBySlug } from "@/lib/scholars";

export const metadata = {
  title: "الطريق — العودة إلى الله · سَيْر",
  description:
    "أربعُ محطّات، ثلاثون يومًا. كلُّ يومٍ مدّتُه نحو ربعِ ساعة. ابدأ من اليوم الأوّل، أو ارجِع لِيومٍ سَبَق.",
};

type DayState = "done" | "today" | "next" | "coming";

function dayState(num: number, live: boolean): DayState {
  if (!live) return "coming";
  // Simple stateful rule for v1 — first live day is "today", rest are "next".
  return num === 1 ? "today" : "next";
}

export default function PathOverviewPage() {
  const liveCount = DAYS.filter((d) => dayIsLive(d.slug)).length;
  const pct = (liveCount / 30) * 100;

  return (
    <div className="path">
      {/* Page header */}
      <section className="path__head">
        <div className="path__head-inner">
          <div className="eyebrow-row">
            <span className="dot" />
            <span>الطريق · ثلاثون يومًا</span>
          </div>
          <h1 className="t-display path__h1">المسار، كاملًا.</h1>
          <p className="t-text-loose path__lede">
            أربعُ محطّات، ثلاثون يومًا. كلُّ يومٍ مدّتُه نحو ربعِ ساعة.
            ابدأ من اليوم الأوّل، أو ارجِع لِيومٍ سَبَق — الطريقُ مفتوحٌ
            لا تَلزَمُك سرعة.
          </p>

          <div className="path__progress">
            <div className="path__progress-row">
              <span className="t-sans path__progress-label">متاحٌ الآن</span>
              <span className="t-num path__progress-count">
                {arabicNum(liveCount)} / ٣٠ يومًا
              </span>
            </div>
            <div className="path__progress-bar">
              <span style={{ width: `${pct}%` }} />
            </div>
            <div className="path__progress-row">
              <span
                className="t-sans"
                style={{ color: "var(--ink-mute)", fontSize: 12 }}
              >
                البقيّةُ قريبًا إن شاء الله
              </span>
              <Link
                href="/path/al-3awda/yawm-1"
                className="t-sans"
                style={{ color: "var(--teal-800)", fontSize: 13 }}
              >
                ابدأ من اليوم الأوّل ←
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="path__timeline">
        {STATIONS.map((st, si) => {
          const days = DAYS.filter((d) => d.station === st.num);
          return (
            <div key={st.num} className={`station-block station-block--${st.num}`}>
              <div className="station-block__head">
                <div className="station-block__num">
                  <span className="t-num">{arabicNum(st.num)}</span>
                  <span className="t-sans">محطّة</span>
                </div>
                <div className="station-block__title">
                  <div
                    className="t-sans"
                    style={{
                      fontSize: 12,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "var(--ink-mute)",
                    }}
                  >
                    {st.range}
                  </div>
                  <h2
                    className="t-display"
                    style={{ fontSize: 56, margin: "6px 0 8px", fontWeight: 500 }}
                  >
                    {st.title}
                  </h2>
                  <p
                    className="t-text"
                    style={{ fontSize: 17, color: "var(--ink-soft)", margin: 0 }}
                  >
                    {st.sub}
                  </p>
                </div>
                <div className="station-block__mark">
                  <StarSolid size={48} color="var(--gold-500)" />
                </div>
              </div>

              <ol className="days">
                <div className="days__spine" />
                {days.map((d) => {
                  const live = dayIsLive(d.slug);
                  const state = dayState(d.num, live);
                  const content = live ? getDayContent(d.slug) : null;
                  const scholar = content
                    ? getScholarBySlug(content.video.scholarSlug)
                    : null;

                  const displayTitle =
                    content?.title ?? d.title ?? "موضوعٌ قادم";
                  const Card = (
                    <div className="day__card">
                      <div className="day__head">
                        <span className="t-num day__n">يوم {arabicNum(d.num)}</span>
                        {state === "today" && <span className="tag tag--teal">اليوم</span>}
                        {state === "next" && <span className="tag">التالي</span>}
                        {state === "done" && <span className="tag tag--gold">مُكتَمَل</span>}
                        {state === "coming" && (
                          <span className="tag tag--coming">قريبًا</span>
                        )}
                      </div>
                      <h3 className="t-display day__title">{displayTitle}</h3>
                      <div className="day__meta">
                        {scholar && (
                          <>
                            <span className="t-sans">مع {scholar.name}</span>
                            <span className="day__dot" />
                          </>
                        )}
                        <span className="t-sans">
                          {content?.video.durationMin
                            ? `${arabicNum(content.video.durationMin)} دقيقة`
                            : "—"}
                        </span>
                      </div>
                    </div>
                  );

                  return (
                    <li key={d.slug} className={`day day--${state}`}>
                      <div className="day__node">
                        {state === "done" && (
                          <svg
                            viewBox="0 0 16 16"
                            width="14"
                            height="14"
                            fill="none"
                            stroke="var(--ivory)"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M3 8l3.5 3.5L13 5" />
                          </svg>
                        )}
                        {state === "today" && (
                          <StarSolid size={14} color="var(--ivory)" />
                        )}
                      </div>
                      {live ? (
                        <Link
                          href={`/path/al-3awda/${d.slug}`}
                          style={{ textDecoration: "none", color: "inherit" }}
                        >
                          {Card}
                        </Link>
                      ) : (
                        Card
                      )}
                    </li>
                  );
                })}
              </ol>

              {si < STATIONS.length - 1 && (
                <div className="station-block__divider">
                  <Divider />
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* End-of-path note */}
      <section className="path__end">
        <div className="path__end-inner">
          <StarMark size={32} color="var(--gold-500)" stroke={1.4} />
          <h3
            className="t-display"
            style={{ fontSize: 36, margin: "24px 0 12px", fontWeight: 500 }}
          >
            ثم ماذا بعدَ اليومِ الثلاثين؟
          </h3>
          <p
            className="t-text-loose"
            style={{ fontSize: 17, margin: 0 }}
          >
            الثلاثونَ نقطةُ بدايةٍ، لا نهاية. ستَجِدُ بعدها مكتبةً مفتوحةً،
            ودعوةً لِتُرافِقَ غيرَك في طريقهم.
          </p>
        </div>
      </section>
    </div>
  );
}
