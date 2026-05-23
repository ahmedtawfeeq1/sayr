"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Arrow } from "@/app/components/ornaments";
import type { Scholar } from "@/lib/scholars";
import type { Category } from "@/lib/categories";

function arabicNum(n: number) {
  return n.toLocaleString("ar-EG");
}

export function ScholarFilters({
  scholars,
  categories,
}: {
  scholars: Scholar[];
  categories: Category[];
}) {
  const [active, setActive] = useState<string>("__all");

  const visible = useMemo(() => {
    if (active === "__all") return scholars;
    return scholars.filter((s) => s.category === active);
  }, [active, scholars]);

  // Counts per category (precomputed)
  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const s of scholars) {
      if (s.category) map.set(s.category, (map.get(s.category) ?? 0) + 1);
    }
    return map;
  }, [scholars]);

  return (
    <>
      <div className="scholars__filters">
        <button
          type="button"
          className={`scholars__filter ${active === "__all" ? "is-active" : ""}`}
          onClick={() => setActive("__all")}
        >
          <span>الكلّ</span>
          <span className="t-num">{arabicNum(scholars.length)}</span>
        </button>
        {categories.map((c) => {
          const count = counts.get(c.slug) ?? 0;
          if (count === 0) return null;
          return (
            <button
              key={c.slug}
              type="button"
              className={`scholars__filter ${active === c.slug ? "is-active" : ""}`}
              onClick={() => setActive(c.slug)}
              title={c.subtitle}
            >
              <span>{c.title}</span>
              <span className="t-num">{arabicNum(count)}</span>
            </button>
          );
        })}
      </div>

      <div className="scholars__grid">
        {visible.map((s, i) => (
          <Link
            href={`/scholars/${s.slug}`}
            key={s.slug}
            className={`scholar-card scholar-card--${s.photoTone ?? (i % 2 === 0 ? "a" : "b")}`}
          >
            <div className="scholar-card__photo ph">
              <span className="ph__label">صورة</span>
              <span className="scholar-card__photo-num t-num">
                {(i + 1).toLocaleString("ar-EG").padStart(2, "٠")}
              </span>
              {s.status === "rahimahu-llah" && (
                <span className="scholar-card__rh">رحمه الله</span>
              )}
            </div>
            <div className="scholar-card__body">
              {s.days && <div className="t-sans scholar-card__days">{s.days}</div>}
              <h3 className="t-display scholar-card__name">{s.name}</h3>
              <div className="t-sans scholar-card__role">{s.role}</div>
              <div className="rule" style={{ margin: "16px 0" }} />
              <div className="scholar-card__foot">
                {s.topics && (
                  <div className="t-sans scholar-card__topics">{s.topics}</div>
                )}
                <span className="scholar-card__more">
                  <Arrow size={14} />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {visible.length === 0 && (
        <p
          className="t-text-loose"
          style={{
            textAlign: "center",
            color: "var(--ink-mute)",
            padding: "48px 0",
          }}
        >
          لا يوجد علماء في هذه المحطّة بَعد.
        </p>
      )}
    </>
  );
}
