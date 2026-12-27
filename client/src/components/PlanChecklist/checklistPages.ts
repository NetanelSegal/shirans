import cover from '@/assets/plan-checklist/page-1.webp';
import living from '@/assets/plan-checklist/page-4.webp';
import rooms from '@/assets/plan-checklist/page-5.webp';
import meeting from '@/assets/plan-checklist/page-9.webp';

/** Real pages of the checklist, 760 × 1076. Replace them when the PDF changes. Only three of the inside pages are shown: the rest is what people pay for. */
export const CHECKLIST_COVER = { url: cover, alt: 'שער הצ׳ק־ליסט: אל תאשרו. מה לבדוק בתוכנית לפני שמאשרים אותה' };

export const CHECKLIST_PAGES = [
  { url: living, alt: 'עמוד מהצ׳ק־ליסט: בדיקות של הסלון, פינת האוכל והמטבח, עם מקום לסמן סגור או לתקן' },
  { url: rooms, alt: 'עמוד מהצ׳ק־ליסט: בדיקות של חדרי השינה והממ״ד' },
  { url: meeting, alt: 'עמוד מהצ׳ק־ליסט: מקום לרשום מה לתקן לפני הפגישה' },
];
