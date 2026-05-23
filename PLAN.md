# دُنيا و دِين — Dunia & Din

> خريطتك للعودة إلى الله، خطوة بخطوة.

A guided Arabic-language roadmap for any Muslim who feels lost in dunia and wants to return. The product is **the path**, not a content library.

---

## 1. Positioning

**Persona:** A Muslim — likely 18-40, Arabic-speaking, often in Egypt or wider MENA/diaspora — who feels disconnected from Allah, drowning in dunia, doesn't know where to start. They are not actively studying; they are searching for a thread to pull.

**Promise:** We don't dump content on you. We hand you a sequenced, day-by-day path with one trusted scholar's voice at a time. Finish the path, you've moved.

**Differentiation vs existing sites (muslimroadmap.com, aboutislam, e-hoopoe):**
- Arabic-first, not English-first
- Path-driven, not topic-tag-cloud
- Curated voice (not crowdsourced)
- Egyptian/Levantine du3ah scene as primary input, not global English speakers

---

## 2. v1 Scope (locked)

**Ships:**
1. Scholar directory — 5 profiles
2. One 30-day path — "العودة إلى الله" — first **10 days live**, rest marked *قريباً*
3. Homepage with clear "ابدأ الرحلة" CTA

**Deferred to v1.5+:**
- User accounts + progress tracking (Supabase)
- Additional paths (إصلاح الصلاة، تزكية النفس، 30 يوم مع القرآن)
- Daily anchor (`/today`)
- Push notifications / email
- Search

**Explicitly out of scope for v1:**
- Forums / community
- Q&A with sheikhs / fatwa requests
- Prayer times, qibla, hijri calendar
- Donations
- Mobile app

---

## 3. Scholar Shortlist (locked for v1)

| # | الشيخ | Role | Primary channel |
|---|---|---|---|
| 1 | الشيخ أمجد سمير | Tazkiyah & wake-up | https://www.youtube.com/@amgad_samir |
| 2 | الشيخ سمير مصطفى | Khutbah / zuhd & ghaflah | https://www.youtube.com/@samirmoustafa |
| 3 | الشيخ هاني حلمي | Tarbiyah, khushu3, structured return series | https://www.youtube.com/channel/UCPipC0QJsF63WxUb-jfonNg |
| 4 | الإمام الشعراوي رحمه الله | Daily Quran خواطر | https://www.youtube.com/@alsharawiofficial |
| 5 | الشيخ أبو إسحاق الحويني رحمه الله | Hadith voice | https://www.youtube.com/@aboishaqalheweny |

**Editorial criteria** (published on `/about`):
- Sunni mainstream (Ahl al-Sunnah wa-l-Jama3a)
- Az-har / recognized traditional training OR widely-accepted dawah credentials
- Curator (Ahmed) personally listens and vouches for inclusion
- Inclusion ≠ endorsement of every position; selection is based on best fit for the "return to Allah" path

---

## 4. "العودة إلى الله" — 30-Day Path Outline

| Week | Theme | Goal |
|---|---|---|
| W1 (D1-7) | الإفاقة — Awakening | Break denial; see where you are |
| W2 (D8-14) | التوبة — Returning | Mechanics + emotional act of turning back |
| W3 (D15-21) | البناء — Building | First small habits: salah on time, dhikr, Quran 10min |
| W4 (D22-30) | الثبات — Steadfastness | Survive the naksa; the long road; handoff |

### Day atom (every day has all 5)

1. **عنوان اليوم** — one-line framing
2. **آية** — ayah + 1-line context
3. **حديث أو أثر** — with source
4. **مقطع فيديو** — 5–12 min clip from one of the 5 scholars
5. **تأمل + خطوة عملية + دعاء**

### Day 1 outline (sample, to be drafted in full)

- **Title:** أنت لست وحدك
- **Ayah:** *﴿قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ﴾* (الزمر: 53)
- **Hadith:** *"إن الله يبسط يده بالليل ليتوب مسيء النهار..."* (مسلم)
- **Video:** short clip from الشيخ أمجد سمير on الرجوع إلى الله
- **Reflection:** متى آخر مرة شعرت فيها أنك قريب من الله؟
- **Action:** اجلس 5 دقائق وحدك، قل "يا رب" بصدق، بدون طلب محدد
- **Du3a:** *اللهم إني أسألك من فضلك ورحمتك...*

---

## 5. Information Architecture

```
/                          الرئيسية — pitch + CTA to path
/path/al-3awda             "العودة إلى الله" — overview + 30-day list
/path/al-3awda/yawm-1      individual day page (yawm-1 .. yawm-30)
/scholars                  directory grid
/scholars/[slug]           sheikh profile
/about                     manhaj / who curates / criteria
```

**Slug convention:** transliterated Arabic (e.g. `amgad-samir`, `al-3awda`, `yawm-1`). Avoids URL encoding issues and stays clean for sharing.

---

## 6. Tech Architecture

**Frontend / framework:**
- Next.js 15 (App Router) + TypeScript
- Tailwind CSS with `dir="rtl"` and `lang="ar"` on `<html>`
- shadcn/ui (RTL-configured)
- Deployed on Vercel

**Content (v1):**
- MDX files in repo: `/content/scholars/*.mdx`, `/content/paths/al-3awda/day-*.mdx`
- Frontmatter-driven typed loaders (zod schemas)
- No database needed for v1

**Content (v1.5+):**
- Migrate content to Supabase Postgres
- Add `users`, `path_progress`, `lesson_completion` tables
- Supabase Auth (email + Google)

**Arabic typography:**
- UI body: **Tajawal** (Google Fonts)
- Display headings: **Reem Kufi** or **Cairo Bold**
- Quran ayah blocks: **Amiri** (Naskh, traditional)

**Embeds:**
- YouTube via lite-youtube-embed or native iframe with `loading="lazy"`
- Fallback message on broken/removed videos

---

## 7. Brand — Design System (Claude-Design v1)

**Name:** دنيا و دين (Dunia & Din)
**Tagline:** خريطتُك للعودةِ إلى الله، خطوةً بخطوة
**Voice:** warm, hopeful, non-judgmental. Brother/sister, not preacher.
**Authoritative source:** `duniawadin_design_system/` in the repo — tokens.css, screens.css, ornaments.jsx, 6 screen mockups. Ported in full to `app/globals.css` + `app/components/ornaments.tsx`.

**Palette (ivory + teal + gold):**
- Ivory: `#F6F1E7` bg · `#EFE8D9` cards · `#E5DCC8` hairlines
- Teal: `#0E3A45` darkest · `#0F4C5C` primary CTA · `#2E6E7E` secondary · `#DFE9EB` tinted
- Gold: `#A0823C` deep · `#C9A961` accent · `#E8DAB3` tinted
- Ink: `#1F1A12` / `#4A4136` / `#8B8170` / `#B6AC97`
- Signal rust: `#B5552E` (for "قريبًا" only)

**Typography (all 3 Thmanyah typefaces, self-hosted):**
- `--ff-display` = **Thmanyah Display** — headlines, ayah, hadith
- `--ff-text` = **Thmanyah Text** — body copy (default)
- `--ff-sans` = **Thmanyah Sans** — UI chrome only
- Thmanyah license note: see brand-decisions memory for the "compiled/packaged" reading. LICENSE.pdf shipped beside fonts.

**Vocabulary (design-locked):**
- "محطّات" (stations), not weeks. 4 stations: **النيّة، التطهير، المعرفة، الاستمرار**
- Day ranges: 1–7, 8–14, 15–22, 23–30
- "دفتر الرفيق" (companion journal) — concept for the day's reflective prompt

**Visuals:**
- 8-fold star is the brand mark (BrandLockup)
- AyahFrame (gold corner brackets) wraps Quran ayat and du'a
- Three gold diamonds in the Divider ornament
- `.ph` placeholder pattern for unphotographed scholars (no people photos in v1)

**Domain candidates (to verify):**
- `duniawadin.com` (primary)
- `duniadin.com`
- `dunia-din.com`
- `al3awda.com`

---

## 8. Risks & Mitigations

| Risk | Mitigation |
|---|---|
| Picking sheikhs is contentious | Explicit criteria page; curator-owned voice; no claim of being exhaustive |
| Editorial burden of 30 days | Ship 10 + قريباً; one day per session is realistic |
| YouTube video deletion | Lazy embeds + broken-link fallback; track in CMS phase 2 |
| Arabic typography pitfalls (kashida, line height, mixed RTL/LTR) | Test on Day 1 sample before broad build; use proven fonts |
| Scope creep into community/forums | PLAN.md explicit out-of-scope list |
| Solo maintainer (you) burns out | v1 ships intentionally small; no auth/DB until users exist |

---

## 9. Build Sequence

1. ✅ Plan locked (this doc)
2. **Scaffold Next.js + Tailwind + RTL + Arabic fonts**
3. Set up MDX content pipeline + zod-typed loaders
4. Build base layout (header, footer, dir=rtl, font loading)
5. Build `/scholars` directory + 5 profile pages
6. Build `/path/al-3awda` overview + Day 1 fully drafted
7. Build homepage with hero + CTAs
8. Draft days 2-10
9. Domain + deploy to Vercel
10. Soft launch; feedback loop before days 11-30
