import cover from '@/assets/planning-mistakes/page-01.webp';
import measurements from '@/assets/planning-mistakes/page-04.webp';
import kitchen from '@/assets/planning-mistakes/page-05.webp';
import stairs from '@/assets/planning-mistakes/page-11.webp';
import prices from '@/assets/planning-mistakes/page-17.webp';
import checklist from '@/assets/planning-mistakes/page-18.webp';

/** Real pages of the guide, 760 × 1076. Replace them when the PDF changes. */
export const GUIDE_COVER = { url: cover, alt: 'שער המדריך: זה יעלה לכם. 9 טעויות בתכנון בית פרטי שעולות כסף' };

export const GUIDE_PAGES = [
  { url: kitchen, alt: 'עמוד מהמדריך: שני שרטוטים של מטבח עם אי, ומה קורה כשהמדיח פתוח' },
  { url: measurements, alt: 'עמוד מהמדריך: דף מידות של רהיטים והמקום שצריך סביבם' },
  { url: prices, alt: 'עמוד מהמדריך: כמה עולה אותו שינוי בזמן התכנון ואחרי הבנייה' },
  { url: stairs, alt: 'עמוד מהמדריך: שרטוט של מדרגות, מלמעלה ומהצד' },
  { url: checklist, alt: 'עמוד מהמדריך: הצ׳ק־ליסט המסכם' },
];
