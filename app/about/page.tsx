import Link from "next/link";
import { Arrow, HeroQuarter, Divider } from "@/app/components/ornaments";
import { getAllScholars } from "@/lib/scholars";
import { arabicNum } from "@/lib/path";

export const metadata = {
  title: "المنهج — سَيْر ",
  description:
    "ما الذي نَفعَلُه، ولِمَ نَفعَلُه هكذا. منهجُنا في صناعة المحتوى ومصادرنا.",
};

const PILLARS = [
  {
    n: "أوّلًا",
    t: "بِبَطء، لا بسُرعة.",
    p: "الكثيرُ من المحتوى الدينيّ اليوم يَدفعُك للسرعة: ختمةٌ في أسبوع، خُلاصاتٌ في دقيقة. نَختار البطء. أربعَ عشرةَ دقيقة في اليوم تَكفي، إذا كانت ممتلِئة.",
  },
  {
    n: "ثانيًا",
    t: "بِصُحبَةِ عُلماءَ، لا بِتدوينٍ آليّ.",
    p: "كلّ يومٍ من الثلاثين يَحمِلُه عالِمٌ أو داعيةٌ باسمه ووجهه. لا نَستخدم أصواتًا توليديّة، ولا نَستعير محتوى من غيرِ إذن. الصحبةُ معروفة.",
  },
  {
    n: "ثالثًا",
    t: "مجّانيٌّ يَبقى مجّانيًّا.",
    p: "هذا مشروعٌ غيرُ ربحيّ. لا اشتراك، لا إعلانات، لا «نُسخة مميَّزة». من أراد أن يَدعَمَ المشروعَ فعَلَ، ومن لم يَستَطِع وَجَدَ كلَّ شيءٍ مفتوحًا له.",
  },
];

const STEPS = [
  { n: "١", t: "سؤالُ المحطّة", p: "كلُّ يومٍ يَنطلِقُ من سؤالٍ حقيقيٍّ يَواجهُه شابٌّ أو شابّةٌ اليوم." },
  { n: "٢", t: "الآيةُ والحديث", p: "نَختار آيةً قصيرةً وحديثًا معتمَدًا — لا أكثر. لا حشو." },
  { n: "٣", t: "اختيارُ المُعلِّم", p: "نَختار للمُتابع عالِمًا أو داعيةً معروفًا تُسجَّل أو يُختار له من إنتاجه ما يُلائم اليوم." },
  { n: "٤", t: "وقفةٌ هادئة", p: "لا موسيقى تَصويريّة، لا قَطَعات سريعة. الصوتُ والوجهُ وحدَهما." },
  { n: "٥", t: "سؤالٌ تَكتُبه", p: "يَنتهي كلُّ يومٍ بسؤالٍ تَكتُبُ جوابَه في دفترِك. الإجابةُ خاصّةٌ بك." },
];

export default function AboutPage() {
  const scholars = getAllScholars();
  return (
    <div className="ab">
      {/* Hero */}
      <section className="ab__hero">
        <div className="ab__hero-corner">
          <HeroQuarter size={380} opacity={0.32} />
        </div>
        <div className="ab__hero-inner">
          <div className="eyebrow-row">
            <span className="dot" />
            <span>المَنهَج</span>
          </div>
          <h1 className="t-display ab__h1">
            ما الذي نَفعَلُه،
            <br />
            ولِمَ نَفعَلُه هكذا.
          </h1>
          <p className="t-display-light ab__lede">
            نُؤمنُ أنّ العودةَ إلى الله ليست حَدَثًا، بل طريق.
            نَصنعُ هذا الطريقَ من القرآنِ والسنّة، بِصُحبَةِ عُلماءَ معتَبَرين،
            ونَفتَحُه مجّانًا لكلِّ من أراد.
          </p>
        </div>
      </section>

      {/* 3 pillars */}
      <section className="ab__pillars">
        {PILLARS.map((p, i) => (
          <article key={i} className="ab__pillar">
            <span className="t-sans ab__pillar-n">{p.n}</span>
            <h3 className="t-display ab__pillar-t">{p.t}</h3>
            <p className="t-text-loose ab__pillar-p">{p.p}</p>
          </article>
        ))}
      </section>

      {/* Method */}
      <section className="ab__method">
        <div className="ab__method-head">
          <div className="eyebrow-row">
            <span className="dot" />
            <span>منهجُنا في صناعة المحتوى</span>
          </div>
          <h2 className="t-display ab__method-h">
            خمسُ خطواتٍ لكلِّ يومٍ من الثلاثين.
          </h2>
        </div>
        <ol className="ab__steps">
          {STEPS.map((s) => (
            <li key={s.n} className="ab__step">
              <span className="t-num ab__step-n">{s.n}</span>
              <h4 className="t-display ab__step-t">{s.t}</h4>
              <p className="t-text ab__step-p">{s.p}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Sources */}
      <section className="ab__sources">
        <div className="ab__sources-inner">
          <div className="eyebrow-row">
            <span className="dot" />
            <span>المَصادِر</span>
          </div>
          <h2 className="t-display ab__sources-h">من أين نَأخُذُ كلامَنا.</h2>
          <p className="t-text-loose ab__sources-p">
            نَستَنِدُ في كلِّ يومٍ على القرآنِ والسنّةِ أوّلًا، ثم على ما اعتَمَدَه
            عُلماءُ الأمّةِ المُعتَمَدون. حين نَنقُل، نَذكُر. وحين نَختار،
            نَذكُر لماذا اختَرنا.
          </p>
          <div className="ab__sources-grid">
            <div className="ab__source">
              <div className="t-sans ab__source-l">المَصدَرُ الأصليّ</div>
              <div className="t-display ab__source-t">القرآنُ الكريم</div>
              <div className="t-sans ab__source-m">مُصحَفُ المدينةِ — رواية حفص</div>
            </div>
            <div className="ab__source">
              <div className="t-sans ab__source-l">السنّةُ النبويّة</div>
              <div className="t-display ab__source-t">الكتُبُ الستّة</div>
              <div className="t-sans ab__source-m">بأرقامها · مع الإسنادِ المختصر</div>
            </div>
            <div className="ab__source">
              <div className="t-sans ab__source-l">من المعاصرين</div>
              <div className="t-display ab__source-t">
                {arabicNum(scholars.length)} عالِمًا وداعية
              </div>
              <div className="t-sans ab__source-m">تَجِدُهم في صفحةِ العلماء</div>
            </div>
            <div className="ab__source">
              <div className="t-sans ab__source-l">منهجُ الاختيار</div>
              <div className="t-display ab__source-t">أهلُ السنّة</div>
              <div className="t-sans ab__source-m">إدراجٌ ≠ موافقةٌ على كلِّ قول</div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="ab__close">
        <Divider />
        <div className="ab__close-inner">
          <p className="t-display-light ab__close-text">
            نَحنُ مَجموعةٌ صغيرةٌ من المتطوّعين، اجتَمَعنا حولَ هذا السؤال:
            <em> كيف نَجعَلُ العودةَ إلى اللهِ أيسَرَ على شابٍّ تائهٍ في زحام يومه؟</em>
          </p>
          <p className="t-text-loose ab__close-p">
            هذا جوابُنا، حتّى الآن. ولأنّك قرَأتَ إلى هنا، نَدعوكَ أن تَبدأ.
            الطريقُ مفتوح.
          </p>
          <div className="ab__close-cta">
            <Link className="btn btn--primary" href="/path/al-3awda/yawm-1">
              ابدأ اليومَ الأوّل
              <Arrow size={14} color="var(--ivory)" />
            </Link>
            <Link className="btn btn--ghost" href="/scholars">
              تَعرَّف على العلماء
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
