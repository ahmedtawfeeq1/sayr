"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLockup, Arrow } from "@/app/components/ornaments";
import { ThemeSwitcher } from "@/app/components/theme-switcher";

const LINKS = [
  { href: "/", label: "الرئيسية" },
  { href: "/path/al-3awda", label: "الطريق" },
  { href: "/scholars", label: "العلماء" },
  { href: "/playlists", label: "السلاسل" },
  { href: "/about", label: "المنهج" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isDay = pathname.startsWith("/path/al-3awda/yawm-");

  // Close drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  // Lock body scroll when drawer open
  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  return (
    <header className="nav">
      <Link href="/" className="nav__brand" aria-label="سَيْر">
        <BrandLockup size="md" href={null} />
      </Link>

      {/* Desktop nav */}
      <nav className="nav__links nav__links--desktop">
        {LINKS.map((l) => {
          const isCurrent =
            l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              className={isCurrent ? "is-current" : undefined}
            >
              {l.label}
            </Link>
          );
        })}
      </nav>

      <div className="nav__end">
        <div className="nav__theme-desktop">
          <ThemeSwitcher />
        </div>
        {isDay ? (
          <Link href="/path/al-3awda" className="nav__cta">
            احفظ تقدُّمي
          </Link>
        ) : (
          <Link href="/path/al-3awda/yawm-1" className="nav__cta">
            ابدأ الطريق
            <Arrow size={14} color="var(--ivory)" />
          </Link>
        )}

        {/* Mobile menu button */}
        <button
          type="button"
          className="nav__burger"
          aria-label={drawerOpen ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={drawerOpen}
          onClick={() => setDrawerOpen((o) => !o)}
        >
          {drawerOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M6 18L18 6" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      {drawerOpen && (
        <>
          <button
            type="button"
            className="nav__drawer-backdrop"
            aria-label="إغلاق القائمة"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="nav__drawer" role="dialog" aria-modal="true">
            <nav className="nav__drawer-links">
              {LINKS.map((l) => {
                const isCurrent =
                  l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={`nav__drawer-link ${isCurrent ? "is-current" : ""}`}
                  >
                    <span className="nav__drawer-arrow">←</span>
                    <span>{l.label}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="nav__drawer-foot">
              <p
                className="t-sans"
                style={{
                  fontSize: 11,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "var(--ink-mute)",
                  marginBottom: 12,
                }}
              >
                المظهر
              </p>
              <ThemeSwitcher />
            </div>
          </div>
        </>
      )}
    </header>
  );
}
