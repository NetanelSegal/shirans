import type { FaqItem } from '@/components/ui/Faq';
import { buildWhatsAppHref } from '@/constants/contact';

/**
 * "מה לבדוק לפני חתימה על מגרש": Shiran's paid digital guide (PDF, 30 pages).
 * Price, audience and chapters are from her brief of 27.12.2026. The PDF itself
 * is not in the repo or on the site: buyers get it by email after paying. The
 * page and the build-time HTML (src/prerender) both read this file.
 */

export const PLOT_GUIDE_PATH = '/plot-guide';
export const PLOT_GUIDE_PRICE = 149;

/** For questions only. Orders go through Grow, whose page requires the buyer's name, phone and email. */
export const PLOT_GUIDE_ORDER_HREF = buildWhatsAppHref(
  'היי שירן, יש לי שאלה על המדריך "מה לבדוק לפני חתימה על מגרש": ',
);

/** Her fixed-amount payment page at Grow. The price is set there too: change both together. */
export const PLOT_GUIDE_PAY_HREF = 'https://pay.grow.link/ODk2ODE~21fdab578f3389d52a1b3effd30415e8-NDUyMDc5NA';

/** Where the order buttons jump to: the payment steps. */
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

/** The article that ends with a box offering the guide: same subject, same readers. */
export const PLOT_GUIDE_ARTICLE_SLUG = 'buying-plot-checklist';

export const plotGuideArticleBox = {
  title: 'עומדים לחתום על מגרש?',
  text: 'במדריך שלי, 30 עמודים, תמצאו מה לבקש, ממי, ומה לעשות עם התשובה.',
  cta: 'למדריך',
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

/** Grow takes the payment, and a script in Shiran's Google account emails the files within minutes. */
export const PLOT_GUIDE_STEPS = [
  { title: 'משלמים 149 ₪', text: 'בביט או בכרטיס אשראי, בעמוד מאובטח של Grow. כותבים בו את המייל שאליו יישלח המדריך.' },
  { title: 'מקבלים את המדריך', text: 'המדריך מגיע למייל שלכם תוך כמה דקות. פותחים, מדפיסים ומתחילים לבדוק.' },
];

/** Shiran's refund terms, chosen on 27.12.2026. Shown right under the payment steps, before anyone pays. */
export const PLOT_GUIDE_REFUND =
  'המדריך הוא קובץ דיגיטלי שנשלח מיד, ולכן אי אפשר לבטל את הקנייה אחרי שנשלח. לא קיבלתם, הקובץ לא נפתח או חויבתם פעמיים? כתבו לי בוואטסאפ או במייל, ואתקן או אחזיר את מלוא הסכום.';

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
    answer: 'משלמים 149 ₪ בעמוד מאובטח, וממלאים בו שם, טלפון ומייל. תוך כמה דקות המדריך מגיע למייל שלכם בשני קבצי PDF, לטלפון ולהדפסה. לא הגיע? בדקו בספאם או כתבו לי.',
  },
  {
    question: 'איך אפשר לשלם?',
    answer: 'בביט, בכרטיס אשראי, ב־Apple Pay, ב־Google Pay או ב־PayBox. התשלום נעשה בעמוד של חברת הסליקה Grow, ופרטי הכרטיס לא מגיעים אליי.',
  },
  {
    question: 'כבר חתמנו. זה עדיין רלוונטי?',
    answer: 'חלק ממנו כן, למשל קווי בניין, היטלים ומועדי בנייה. אבל הוא נכתב למי שעוד לא חתם, ושם הוא עוזר הכי הרבה.',
  },
];

export const plotGuideClosing = { lines: ['קודם בודקים.', 'אחר כך חותמים.'] };
