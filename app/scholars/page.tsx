import { Divider } from "@/app/components/ornaments";
import { ScholarFilters } from "@/app/components/scholar-filters";
import { getAllScholars } from "@/lib/scholars";
import { arabicNum } from "@/lib/path";
import { CHANNEL_CATEGORIES } from "@/lib/categories";

export const metadata = {
  title: "العلماء — سَيْر",
  description:
    "رفاقُ الطريق — قائمةٌ مُنتقاة من المشايخ والدعاة الذين يصاحبونك في الرحلة.",
};

export default function ScholarsPage() {
  const scholars = getAllScholars();

  return (
    <div className="scholars">
      <section className="scholars__head">
        <div className="scholars__head-inner">
          <div className="eyebrow-row">
            <span className="dot" />
            <span>رفاقُ الطريق · {arabicNum(scholars.length)} عالِمًا وداعية</span>
          </div>
          <h1 className="t-display scholars__h1">
            المعرفةُ صحبة.
            <br />
            هؤلاء يَمشُون معك.
          </h1>
          <p className="t-text-loose scholars__lede">
            مجموعةٌ مُنتقاة من المشايخ والدعاة، من مدارسَ مختلفة، يُشاركونَك
            يومًا بيومٍ من الثلاثين. كلٌّ منهم يَفتحُ بابًا — لا يُغلِق غيرَه.
          </p>
        </div>
      </section>

      <section style={{ padding: "0 64px 80px" }}>
        <ScholarFilters scholars={scholars} categories={CHANNEL_CATEGORIES} />
      </section>

      <section className="scholars__note">
        <Divider />
        <p className="t-text-loose scholars__note-text">
          نَحرِصُ أن نَعرضَ آراءَ هؤلاء كما هي — لا نَجمَعُ بينها إن اختَلَفَت،
          ولا نَخفي اختلافًا حين يَكون. القَصدُ أن تَسمَعَ، تَفهَم، ثم تَختار.
        </p>
      </section>
    </div>
  );
}
