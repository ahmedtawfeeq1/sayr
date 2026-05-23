"use client";

import { useEffect, useState } from "react";

export type ThemeId = "official" | "hadiqa-light" | "hadiqa-dark";

const THEMES: { id: ThemeId; label: string; glyph: string; hint: string }[] = [
  { id: "official", label: "رسميّ", glyph: "◆", hint: "الفِيرُوزيّ والذهبيّ" },
  { id: "hadiqa-light", label: "حديقة", glyph: "✿", hint: "السّاج والعَسَل" },
  { id: "hadiqa-dark", label: "ليل", glyph: "☾", hint: "حديقةُ الليل" },
];

const STORAGE_KEY = "sayr-theme";

function applyTheme(t: ThemeId) {
  const root = document.documentElement;
  if (t === "official") {
    // Default theme = no attribute; :root rules apply
    root.removeAttribute("data-theme");
  } else {
    root.setAttribute("data-theme", t);
  }
}

export function ThemeSwitcher() {
  const [theme, setTheme] = useState<ThemeId>("official");
  const [open, setOpen] = useState(false);

  // Hydrate from localStorage on mount
  useEffect(() => {
    const saved = (localStorage.getItem(STORAGE_KEY) as ThemeId | null) ?? "official";
    setTheme(saved);
    // Theme is already applied by the inline no-flash script in layout.tsx
  }, []);

  const choose = (t: ThemeId) => {
    setTheme(t);
    localStorage.setItem(STORAGE_KEY, t);
    applyTheme(t);
    setOpen(false);
  };

  const current = THEMES.find((t) => t.id === theme) ?? THEMES[0];

  return (
    <div className="theme-switcher">
      <button
        type="button"
        className="theme-switcher__btn"
        aria-label="تبديل الثيم"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        title={`الثيم الحاليّ: ${current.label}`}
      >
        <span className="theme-switcher__glyph" aria-hidden="true">
          {current.glyph}
        </span>
        <span className="theme-switcher__label">{current.label}</span>
      </button>

      {open && (
        <>
          <button
            type="button"
            className="theme-switcher__backdrop"
            aria-label="إغلاق"
            onClick={() => setOpen(false)}
          />
          <div className="theme-switcher__menu" role="menu">
            <p className="theme-switcher__menu-label t-sans">المظهر</p>
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                role="menuitemradio"
                aria-checked={theme === t.id}
                className={`theme-switcher__option ${
                  theme === t.id ? "is-active" : ""
                }`}
                onClick={() => choose(t.id)}
              >
                <span className="theme-switcher__option-glyph" aria-hidden="true">
                  {t.glyph}
                </span>
                <span>
                  <span className="theme-switcher__option-label">{t.label}</span>
                  <span className="theme-switcher__option-hint">{t.hint}</span>
                </span>
                {theme === t.id && (
                  <span className="theme-switcher__check" aria-hidden="true">
                    ✓
                  </span>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
