import type { FaqItem } from '@/components/ui/Faq';
import { buildWhatsAppHref } from '@/constants/contact';

/**
 * "מה לבדוק לפני חתימה על מגרש": Shiran's paid digital guide (PDF, 30 pages).
 * Price, audience and chapters are from her brief of 27.12.2026. The PDF itself
 * is not in the repo or on the site: she sends it to buyers on WhatsApp. The
 * page and the build-time HTML (src/prerender) both read this file.
 */

export const PLOT_GUIDE_PATH = '/plot-guide';
export const PLOT_GUIDE_PRICE = 149;

export const PLOT_GUIDE_ORDER_HREF = buildWhatsAppHref(
  'היי שירן, אשמח להזמין את המדריך "מה לבדוק לפני חתימה על מגרש" ב־149 ₪.',
);

export const plotGuideHero = {
  name: 'המדריך: מה לבדוק לפני חתימה על מגרש',
  /** Shown one at a time as the hero's headline; the first is the one search engines and screen readers get. */
  questions: [
    'הבית שלנו בכלל נכנס פה?',
    'המוכר אמר שאפשר. מישהו בדק?',
    'כמה עוד נשלם אחרי המגרש?',
    'לוחצים לחתום השבוע?',
  ],
  subtitle: 'את הבית אפשר לתקן על הנייר. את המגרש כבר לא. מדריך של 30 עמודים שאומר לכם מה לבקש, ממי, ומה לעשות עם התשובה.',
};

/** What families ask themselves before they sign, and Shiran's answer on the back of each cube. */
export const PLOT_GUIDE_QUESTIONS = [
  {
    question: 'מה אם נחתום ונגלה שאי אפשר?',
    answer: 'המידע קיים, והוועדה חייבת לתת אותו בכתב. במדריך יש הודעה מוכנה לשליחה.',
  },
  { question: 'למה הוא זול מהשכנים?', answer: 'לפעמים זו מציאה. לפעמים זה שיפוע. בודקים לפני.' },
  { question: 'זה שלנו, או חכירה?', answer: 'שני מגרשים צמודים יכולים להיות שתי עסקאות שונות. תדעו איפה לבדוק.' },
  { question: 'ומה עם כל ההיטלים?', answer: 'טבלה אחת: מה משלמים, למי, ומה סוגרים בחוזה.' },
  { question: 'את מי בכלל שואלים?', answer: 'שלושה דפי שאלות להדפסה: למוכר, לוועדה ולאנשי המקצוע.' },
];

/** The sample plot the visitor stretches. The area stays the same; only its width changes. */
export const SAMPLE_PLOT = { area: 500, side: 3, front: 5, minWidth: 11, maxWidth: 25, startWidth: 12 };

export const PLOT_GUIDE_CHAPTERS = [
  { title: 'מה התב״ע באמת מאפשרת', text: 'מה מותר לבנות, ואיפה זה כתוב.' },
  { title: 'זכויות בנייה וקווי בניין', text: 'כמה בית באמת נכנס במגרש.' },
  { title: 'עלויות פיתוח והיטלים', text: 'מה משלמים חוץ ממחיר המגרש.' },
  { title: 'רמ״י, חכירה ובעלות', text: 'מה בעצם אתם קונים.' },
  { title: 'מה לשאול לפני חתימה', text: 'דפי שאלות להדפסה, עם מקום לתשובות.' },
  { title: 'טעויות שעולות כסף', text: 'שמונה טעויות, ומה עושים במקום.' },
];

export const PLOT_GUIDE_INCLUDED = [
  '30 עמודים, קצר וברור, נוח גם בטלפון',
  'בכל פרק: הסבר, דוגמה ומה לבדוק בפועל',
  'הודעות מוכנות לשליחה לוועדה ולרשות',
  'דפי שאלות וצ׳ק־ליסט מסכם להדפסה',
];

export const PLOT_GUIDE_STEPS = [
  { title: 'כותבים לי בוואטסאפ', text: 'לוחצים על הכפתור. ההודעה כבר כתובה.' },
  { title: 'משלמים 149 ₪', text: 'בביט או בהעברה.' },
  { title: 'מקבלים את המדריך', text: 'קובץ PDF ישר לוואטסאפ. פותחים, מדפיסים ומתחילים לבדוק.' },
];

export const plotGuideAbout = {
  title: 'מי כתבה את המדריך',
  short: 'אדריכלית ומעצבת פנים. מתכננת בתים פרטיים ודירות יוקרה, ומלווה משפחות מהתכנון ועד המפתח.',
};

export const PLOT_GUIDE_FAQ: FaqItem[] = [
  {
    question: 'למי המדריך מתאים?',
    answer: 'למשפחות שעומדות לקנות מגרש לבית פרטי בישראל, ורוצות לדעת מה לבדוק לפני שהן חותמות. לא צריך שום ידע מוקדם.',
  },
  {
    question: 'זה מחליף עורך דין, שמאי או אדריכל?',
    answer: 'לא. זה מידע כללי שעוזר לכם להגיע אליהם עם השאלות והמסמכים הנכונים. את המגרש שלכם בודקים עם אנשי מקצוע.',
  },
  {
    question: 'המידע מעודכן?',
    answer: 'החוקים והמספרים נבדקו בדצמבר 2026 מול הנוסחים המעודכנים, והמקורות רשומים בסוף המדריך. חוקים ותעריפים משתנים, ולכן בודקים שוב מול הרשות לפני שחותמים.',
  },
  {
    question: 'איך מקבלים אותו?',
    answer: 'כותבים לי בוואטסאפ, משלמים בביט או בהעברה, ואני שולחת לכם את קובץ ה־PDF.',
  },
  {
    question: 'כבר חתמנו. זה עדיין רלוונטי?',
    answer: 'חלק ממנו כן, למשל קווי בניין, היטלים ומועדי בנייה. אבל הוא נכתב למי שעוד לא חתם, ושם הוא עוזר הכי הרבה.',
  },
];

export const plotGuideClosing = { lines: ['קודם בודקים.', 'אחר כך חותמים.'] };
