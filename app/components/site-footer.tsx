import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="foot">
      <div>
        <div className="foot__brand">سَيْر</div>
        <div style={{ marginTop: 12, maxWidth: 280, lineHeight: 1.7 }}>
          مشروعٌ تطوّعيٌّ غيرُ ربحيّ. كلُّ المحتوى مجّانيّ، ويَبقى كذلك.
        </div>
      </div>
      <div className="foot__cols">
        <div className="foot__col">
          <strong>الطريق</strong>
          <Link href="/path/al-3awda">الأيام الثلاثون</Link>
          <Link href="/path/al-3awda">المحطّات الأربع</Link>
        </div>
        <div className="foot__col">
          <strong>عن المشروع</strong>
          <Link href="/about">المنهج</Link>
          <Link href="/scholars">العلماء</Link>
        </div>
        <div className="foot__col">
          <strong>تواصل</strong>
          <a href="mailto:salam@duniawadin.com">اكتب إلينا</a>
        </div>
      </div>
    </footer>
  );
}
