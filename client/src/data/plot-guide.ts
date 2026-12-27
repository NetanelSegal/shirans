import type { FaqItem } from '@/components/ui/Faq';
import { PHONE_DISPLAY, buildWhatsAppHref } from '@/constants/contact';

/**
 * "מה לבדוק לפני חתימה על מגרש": Shiran's paid digital guide (PDF, 30 pages).
 * Price, audience and chapters are from her brief of 27.12.2026. The PDF itself
 * is not in the repo or on the site: she sends it to buyers on WhatsApp. The
 * page and the build-time HTML (src/prerender) both read this file.
 */

export const PLOT_GUIDE_PATH = '/plot-guide';
export const PLOT_GUIDE_PRICE = 149;

/** For questions. Ordering goes through the form, so Shiran has every buyer's phone and email. */
export const PLOT_GUIDE_ORDER_HREF = buildWhatsAppHref(
  'היי שירן, יש לי שאלה על המדריך "מה לבדוק לפני חתימה על מגרש": ',
);

/** Sent after paying in Bit, so Shiran can match the payment and send the PDF. */
export const PLOT_GUIDE_PAID_HREF = buildWhatsAppHref(
  'היי שירן, העברתי 149 ₪ בביט עבור המדריך "מה לבדוק לפני חתימה על מגרש". אשמח לקבל אותו. שם המשלם/ת: ',
);

/** Where the order buttons jump to: the order form, and after it the payment steps. */
export const PLOT_GUIDE_PAY_ID = 'plot-guide-pay';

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

/** What families ask themselves before they sign, and Shiran's answer under each. */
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
  'גם גרסה להדפסה, על רקע לבן',
];

/** Shown under the price, before anyone orders. The full wording is on page 29 of the guide. */
export const PLOT_GUIDE_DISCLAIMER =
  'המדריך הוא מידע כללי ולא ייעוץ משפטי, שמאי או מיסויי. אני לא עורכת דין, לא שמאית ולא יועצת מס. ההחלטה והאחריות עליה הן שלכם, ולפני שחותמים בודקים את המגרש עם אנשי מקצוע.';

/** Payment is a manual Bit transfer to Shiran's phone; there is no payment provider behind it. */
export const PLOT_GUIDE_STEPS = [
  { title: 'מעבירים 149 ₪ בביט', text: `פותחים את ביט ומעבירים למספר ${PHONE_DISPLAY}, שירן גלעד.` },
  { title: 'כותבים לי ששילמתם', text: 'לוחצים על הכפתור. ההודעה כבר כתובה, רק מוסיפים שם.' },
  { title: 'מקבלים את המדריך', text: 'אני שולחת לכם את ה־PDF לוואטסאפ או למייל. פותחים, מדפיסים ומתחילים לבדוק.' },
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
    answer: 'לא. אני לא עורכת דין, לא שמאית ולא יועצת מס, והמדריך הוא מידע כללי ולא ייעוץ. הוא עוזר לכם להגיע לאנשי המקצוע עם השאלות והמסמכים הנכונים. ההחלטה לקנות והאחריות עליה הן שלכם, ואני לא אחראית לנזק או להוצאה שייגרמו מהסתמכות על המדריך.',
  },
  {
    question: 'המידע מעודכן?',
    answer: 'החוקים והמספרים נבדקו בדצמבר 2026 מול הנוסחים המעודכנים, והמקורות רשומים בסוף המדריך. חוקים ותעריפים משתנים, ולכן בודקים שוב מול הרשות לפני שחותמים.',
  },
  {
    question: 'איך מקבלים אותו?',
    answer: 'משאירים שם, טלפון ומייל, מעבירים 149 ₪ בביט ולוחצים "שילמתי". אני שולחת לכם את המדריך כקובץ PDF, בגרסה לטלפון ובגרסה להדפסה.',
  },
  {
    question: 'אין לי ביט. אפשר לשלם אחרת?',
    answer: 'כן, בהעברה בנקאית. כתבו לי בוואטסאפ ואשלח לכם את הפרטים.',
  },
  {
    question: 'כבר חתמנו. זה עדיין רלוונטי?',
    answer: 'חלק ממנו כן, למשל קווי בניין, היטלים ומועדי בנייה. אבל הוא נכתב למי שעוד לא חתם, ושם הוא עוזר הכי הרבה.',
  },
];

export const plotGuideClosing = { lines: ['קודם בודקים.', 'אחר כך חותמים.'] };
