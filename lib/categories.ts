/**
 * Category taxonomy for سَيْر · sayr.
 *
 * Two parallel category sets — one for scholars/channels, one for playlists.
 * Each entity references a category by slug. Renaming a category here updates
 * every entity that references it.
 */

export type ChannelCategorySlug =
  | "channel-tazkiyah"
  | "channel-intellectual"
  | "channel-psychology"
  | "channel-sharia"
  | "channel-media";

export type PlaylistCategorySlug =
  | "playlist-tazkiyah"
  | "playlist-dunia-din"
  | "playlist-intellectual"
  | "playlist-scriptural"
  | "playlist-grounding";

export type Category = {
  slug: ChannelCategorySlug | PlaylistCategorySlug;
  /** Roman numeral / letter as shown in the directory (I, II, … or A, B, …) */
  label: string;
  /** Arabic display name */
  title: string;
  /** Arabic subtitle / focus */
  subtitle: string;
  /** English focus, kept for reference */
  focus: string;
};

export const CHANNEL_CATEGORIES: Category[] = [
  {
    slug: "channel-tazkiyah",
    label: "I",
    title: "علم النفس والتزكية وأمراض العصر",
    subtitle: "إتقان حلقات السلوك، وكسر الإدمان الرقمي، وإحياء التركيز.",
    focus: "Human Psychology, Tazkiyah & Modern Pitfalls",
  },
  {
    slug: "channel-intellectual",
    label: "II",
    title: "البناء الفكري والعقلية الاستراتيجية",
    subtitle: "إزالة التشوّش الإدراكي، وكشف المغالطات، والتفكير البنائي.",
    focus: "Intellectual Architecture & Deep Strategic Mindset",
  },
  {
    slug: "channel-psychology",
    label: "III",
    title: "التكامل النفسي وفقه النفس",
    subtitle: "إعادة بناء عالمٍ داخليٍّ متّزن.",
    focus: "Psychological Integration & Fiqh of the Self",
  },
  {
    slug: "channel-sharia",
    label: "IV",
    title: "أصول الشريعة والتأسيس على الواقع",
    subtitle: "التعلّم من الخرائط الكلاسيكية للمنطق الإسلامي.",
    focus: "Foundations of Sharia & Reality Anchoring",
  },
  {
    slug: "channel-media",
    label: "V",
    title: "الإعلام الاستراتيجي والتعزيز السلوكي",
    subtitle: "وثائقيّات، حوارات، ومخطّطات اجتماعيّة معيشة.",
    focus: "Strategic Media & Behavioral Reinforcement",
  },
];

export const PLAYLIST_CATEGORIES: Category[] = [
  {
    slug: "playlist-tazkiyah",
    label: "A",
    title: "المخطّط النفسي والروحي",
    subtitle: "التزكية: تشخيص العوائق، وإعادة هندسة القلب.",
    focus: "The Psychological & Spiritual Blueprint (Tazkiyah)",
  },
  {
    slug: "playlist-dunia-din",
    label: "B",
    title: "هندسة الواقع — الدنيا تلتقي بالدين",
    subtitle: "العلاقات، المهنة، الإنتاجية، وبناء يوميّاتٍ متماسكة.",
    focus: "Real-World Architecture (Dunia Meets Din)",
  },
  {
    slug: "playlist-intellectual",
    label: "C",
    title: "المناعة الفكرية وفيزياء الحضارة",
    subtitle: "تفكيك الأيديولوجيّات، وبناء حصانةٍ معرفيّة.",
    focus: "Intellectual Immunity & Civilization Physics",
  },
  {
    slug: "playlist-scriptural",
    label: "D",
    title: "إتقان النصّ وتحويل الإطار",
    subtitle: "القرآن والحديث: قراءةً، تدبّرًا، وانعكاسًا على الحياة.",
    focus: "Scriptural Mastery & Paradigm Shifting",
  },
  {
    slug: "playlist-grounding",
    label: "E",
    title: "التأسيس المطلق والانطلاقة المنظومية",
    subtitle: "الإفاقة، فقه الواجبات، والبناء العمليّ.",
    focus: "Absolute Grounding & Systemic Launch",
  },
];

export const ALL_CATEGORIES: Category[] = [
  ...CHANNEL_CATEGORIES,
  ...PLAYLIST_CATEGORIES,
];

export function getCategory(slug: string): Category | undefined {
  return ALL_CATEGORIES.find((c) => c.slug === slug);
}
