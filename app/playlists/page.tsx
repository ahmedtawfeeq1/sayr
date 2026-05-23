import Link from "next/link";
import { Arrow, Divider, PlayIcon, StarMark } from "@/app/components/ornaments";
import { getAllPlaylists } from "@/lib/playlists";
import { getScholarBySlug } from "@/lib/scholars";
import { PLAYLIST_CATEGORIES } from "@/lib/categories";
import { arabicNum } from "@/lib/path";
import { getThumbnail, isDirectVideo } from "@/lib/youtube";

export const metadata = {
  title: "السلاسل — سَيْر",
  description:
    "ثلاثون سلسلة مُختارة من خيرة المشايخ والدعاة — مُبَوّبة في خمس محطّات معرفيّة.",
};

function isSearchUrl(url: string) {
  return url.includes("/results?search_query");
}

export default function PlaylistsPage() {
  const playlists = getAllPlaylists();

  return (
    <div className="playlists">
      <section className="scholars__head">
        <div className="scholars__head-inner">
          <div className="eyebrow-row">
            <span className="dot" />
            <span>السلاسل · {arabicNum(playlists.length)} سلسلة مُختارة</span>
          </div>
          <h1 className="t-display scholars__h1">
            ابدأ من حيث تشعر أنّك تَحتاج.
          </h1>
          <p className="t-text-loose scholars__lede">
            خمسُ محطّاتٍ معرفيّة، ثلاثون سلسلةً مُختارة. كلّ سلسلةٍ نقطةُ دخولٍ
            تَفتحُ لك بابًا — استمع لأوّل حلقة، وتسلسلُ البقيّة تلقائيًّا.
          </p>
        </div>
      </section>

      <section style={{ padding: "0 64px 80px" }}>
        {PLAYLIST_CATEGORIES.map((cat) => {
          const inCat = playlists.filter((p) => p.category === cat.slug);
          if (inCat.length === 0) return null;
          return (
            <div key={cat.slug} className="playlist-cat">
              <header className="playlist-cat__head">
                <span className="t-num playlist-cat__letter">{cat.label}</span>
                <div>
                  <div
                    className="t-sans"
                    style={{
                      fontSize: 12,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "var(--ink-mute)",
                    }}
                  >
                    المحطّة · {cat.label}
                  </div>
                  <h2
                    className="t-display"
                    style={{ fontSize: 36, margin: "4px 0 6px", fontWeight: 500 }}
                  >
                    {cat.title}
                  </h2>
                  <p
                    className="t-text"
                    style={{ fontSize: 16, color: "var(--ink-soft)", margin: 0 }}
                  >
                    {cat.subtitle}
                  </p>
                </div>
                <span
                  className="t-sans"
                  style={{ color: "var(--ink-mute)", fontSize: 13 }}
                >
                  {arabicNum(inCat.length)}{" "}
                  {inCat.length === 1 ? "سلسلة" : "سلاسل"}
                </span>
              </header>

              <div className="playlists-grid">
                {inCat.map((p) => {
                  const scholar = p.scholarSlug
                    ? getScholarBySlug(p.scholarSlug)
                    : null;
                  const thumb = getThumbnail(p.gateway.url, "hqdefault");
                  return (
                    <Link
                      key={p.slug}
                      href={`/playlists/${p.slug}`}
                      className={`playlist-card ${thumb ? "playlist-card--thumb" : "playlist-card--pattern"}`}
                    >
                      <div className="playlist-card__media">
                        {thumb ? (
                          <img
                            src={thumb}
                            alt={p.gateway.title}
                            loading="lazy"
                            className="playlist-card__img"
                          />
                        ) : (
                          <span className="playlist-card__starmark" aria-hidden>
                            <StarMark size={56} color="var(--gold-500)" stroke={1.4} />
                          </span>
                        )}
                        <span className="playlist-card__play">
                          <PlayIcon size={22} color="var(--ink)" />
                        </span>
                        {/* search-tag removed — all gateways are now direct videos */}
                      </div>
                      <div className="playlist-card__body">
                        <div className="t-sans playlist-card__scholar">
                          {scholar ? scholar.name : p.scholarName}
                        </div>
                        <h3 className="t-display playlist-card__title">{p.title}</h3>
                        <p className="t-text playlist-card__target">{p.targetArea}</p>
                        <div className="playlist-card__foot">
                          <span className="t-sans playlist-card__cta">
                            ابدأ الحلقة الأولى
                            <Arrow size={12} />
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>

      <section className="scholars__note">
        <Divider />
        <p className="t-text-loose scholars__note-text">
          البروتوكول: لا تَفتح كلّ شيءٍ دفعةً واحدة. اختَر مسارًا معرفيًّا واحدًا
          (مثلًا: التزكية، أو حوكمة الذات)، اعزِل سلسلتَه الأساسيّة، خصِّص لها
          ٢٠ دقيقةً يوميًّا — والباقي يتراكم بنفسه.
        </p>
      </section>
    </div>
  );
}
