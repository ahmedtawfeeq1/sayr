"use client";

import { useEffect, useState } from "react";
import { Arrow, StarMark } from "@/app/components/ornaments";

/* ─── Scroll progress bar at top ──────────────────────────────── */

export function ScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setPct(total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="day__progress" aria-hidden="true">
      <span className="day__progress-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

/* ─── Saveable wrapper — exposes a "save" affordance on hover ── */

export function Saveable({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  const [saved, setSaved] = useState(false);
  return (
    <div className={`saveable ${saved ? "is-saved" : ""}`}>
      {children}
      <button
        type="button"
        className="saveable__btn"
        aria-label={label}
        onClick={() => setSaved((s) => !s)}
      >
        <StarMark size={12} color="currentColor" stroke={1.6} />
        <span>{saved ? "محفوظٌ" : label}</span>
      </button>
    </div>
  );
}

/* ─── Mood pills + journal textarea ───────────────────────────── */

const MOODS = [
  { glyph: "◐", label: "هادئ" },
  { glyph: "۞", label: "مُتأمِّل" },
  { glyph: "∽", label: "مُشوَّش" },
  { glyph: "✦", label: "متفائل" },
];

function arabicNum(n: number) {
  return n.toLocaleString("ar-EG");
}

export function JournalCard({
  prompt,
}: {
  prompt: { lead: string; question: string; body?: string };
}) {
  const [mood, setMood] = useState<string | null>(null);
  const [text, setText] = useState("");

  return (
    <article className="day__journal">
      <div className="day__journal-card">
        <div className="day__journal-mark">
          <StarMark size={28} color="var(--gold-500)" stroke={1.4} />
        </div>
        <div className="t-sans day__journal-eyebrow">
          دفترُ الرفيق · وقفةُ كتابة
        </div>
        <h3 className="t-display day__journal-q">
          {prompt.lead}:
          <br />
          <em>{prompt.question}</em>
        </h3>
        {prompt.body && <p className="t-text day__journal-p">{prompt.body}</p>}

        <div className="day__journal-mood">
          <span className="t-sans day__journal-mood-l">كيف تَشعُر الآن؟</span>
          <div className="day__journal-mood-row">
            {MOODS.map((m) => (
              <button
                key={m.label}
                type="button"
                className={`day__mood ${mood === m.label ? "is-on" : ""}`}
                onClick={() => setMood((cur) => (cur === m.label ? null : m.label))}
              >
                <span className="day__mood-g">{m.glyph}</span>
                <span className="day__mood-l">{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        <textarea
          className="day__journal-input t-text"
          placeholder="اُكتب هنا… سَتُحفَظ كتاباتُك تلقائيًّا."
          dir="rtl"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="day__journal-foot">
          <span className="t-sans day__journal-count">
            {arabicNum(text.length)} حَرف · مَحفوظٌ تلقائيًّا
          </span>
          <a className="btn btn--gold" href="#">
            افتح دفتري كاملًا
            <Arrow size={14} color="var(--ink)" />
          </a>
        </div>
      </div>
    </article>
  );
}

/* ─── Complete-day toggle ─────────────────────────────────────── */

export function CompleteDay({ dayNumArabic }: { dayNumArabic: string }) {
  const [done, setDone] = useState(false);
  return (
    <article className="day__complete">
      <div className="day__complete-card">
        <div>
          <div className="t-sans day__complete-eyebrow">
            انتهيتَ من اليومِ {dayNumArabic}
          </div>
          <h3 className="t-display day__complete-h">
            {done ? "تَمَّ — في طريقك ↑" : "هل تَختِمُه؟"}
          </h3>
          <p className="t-text day__complete-p">
            {done
              ? "سيَفتَحُ لك يومًا جديدًا غدًا، إن شاء الله."
              : "سنُعَلِّمُه مُكتَمِلًا في طريقك، وسيَفتَحُ لك يومًا جديدًا غدًا."}
          </p>
        </div>
        <button
          type="button"
          className={`day__complete-btn ${done ? "is-done" : ""}`}
          onClick={() => setDone((d) => !d)}
        >
          {done ? "مُكتَمَل ✓" : "اكتمل اليوم"}
          {!done && <Arrow size={14} color="var(--ivory)" />}
        </button>
      </div>
    </article>
  );
}

/* ─── Video chapter list — visual selector only ───────────────── */

export function ChapterList({
  chapters,
}: {
  chapters: { time: string; label: string }[];
}) {
  const [active, setActive] = useState(1); // mock active = second item
  return (
    <div className="day__player-chapters">
      <div className="t-sans day__player-label">فصول</div>
      {chapters.map((c, i) => {
        const isActive = i === active;
        const isPast = i < active;
        return (
          <button
            key={i}
            type="button"
            className={`day__chapter ${isActive ? "is-active" : ""} ${
              isPast ? "is-past" : ""
            }`}
            onClick={() => setActive(i)}
          >
            <span className="t-num day__chapter-t">{c.time}</span>
            <span className="t-sans day__chapter-l">{c.label}</span>
            {isActive && (
              <span className="day__chapter-eq" aria-hidden="true">
                <i /><i /><i />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
