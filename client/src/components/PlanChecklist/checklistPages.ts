import cover from '@/assets/plan-checklist/page-1.webp';
import daily from '@/assets/plan-checklist/page-2.webp';
import meeting from '@/assets/plan-checklist/page-5.webp';

/** Real pages of the checklist, 760 × 1076. Replace them when the PDF changes. Only two of the inside pages are shown: the rest is what people pay for. */
export const CHECKLIST_COVER = { url: cover, alt: 'שער הצ׳ק־ליסט: אל תאשרו. מה לבדוק בתוכנית לפני שמאשרים אותה' };

export const CHECKLIST_PAGES = [
  { url: daily, alt: 'עמוד מהצ׳ק־ליסט: בדיקות של רהיטים, מטבח וסלון, עם מקום לסמן סגור או לתקן' },
  { url: meeting, alt: 'עמוד מהצ׳ק־ליסט: מקום לרשום מה לתקן, וחמש שאלות לאדריכל' },
];
