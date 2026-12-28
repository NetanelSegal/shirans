import cover from '@/assets/plot-guide/page-01.webp';
import summary from '@/assets/plot-guide/page-28.webp';
import example from '@/assets/plot-guide/page-08.webp';
import setbacks from '@/assets/plot-guide/page-10.webp';
import payments from '@/assets/plot-guide/page-14.webp';
import questions from '@/assets/plot-guide/page-22.webp';

/** Real pages of the guide, 760 × 1076. Replace them when the PDF changes. */
export const GUIDE_COVER = { url: cover, alt: 'שער המדריך: אל תחתמו. מה לבדוק לפני חתימה על מגרש' };

export const GUIDE_PAGES = [
  { url: setbacks, alt: 'עמוד מהמדריך: שרטוט של מגרש וקווי הבניין שלו' },
  { url: payments, alt: 'עמוד מהמדריך: טבלה של כל מי שמשלמים לו חוץ מהמוכר' },
  { url: example, alt: 'עמוד מהמדריך: דוגמה להמחשה ומה לבדוק בפועל' },
  { url: questions, alt: 'עמוד מהמדריך: דף שאלות למוכר, להדפסה' },
  { url: summary, alt: 'עמוד מהמדריך: הצ׳ק־ליסט המסכם' },
];
