import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { LineIcon, type LineIconName } from '@/components/ui/LineIcon';
import { Photo } from '@/components/ui/Photo';
import { SERVICES } from '@/constants/services';
import { cn } from '@/lib/cn';

/**
 * "מה מתאים לכם?" — the visitor picks the situation they are in, and the
 * service made for it opens beside the choices, with why it fits and a way in.
 * Every answer points to a service page that already exists.
 */
interface Situation {
  id: string;
  icon: LineIconName;
  label: string;
  /** The service page slug this situation leads to. */
  service: string;
  why: string;
  /** A second service that often goes with it. */
  also?: string;
}

const SITUATIONS: Situation[] = [
  {
    id: 'plot',
    icon: 'home',
    label: 'יש לנו מגרש ורוצים לבנות בית',
    service: 'private-house-architecture',
    why: 'ליווי מלא מבדיקת הזכויות במגרש, דרך התכנון וההיתר, ועד שנכנסים הביתה.',
    also: 'architecture-permits',
  },
  {
    id: 'nachala',
    icon: 'leaf',
    label: 'בונים בנחלה או במושב',
    service: 'moshav-house-planning',
    why: 'בדיקת הזכויות בנחלה, תכנון שמתחשב בבית ההורים ובמבני המשק, והיתר מול הוועדה והאגודה.',
  },
  {
    id: 'extend',
    icon: 'building',
    label: 'רוצים להגדיל את הבית שלנו',
    service: 'home-extension',
    why: 'חדר, קומה, יחידת הורים או ממ"ד: בודקים כמה עוד מותר לבנות, ומתכננים תוספת שנראית כאילו הייתה שם תמיד.',
  },
  {
    id: 'interior',
    icon: 'sofa',
    label: 'צריכים רק עיצוב פנים',
    service: 'interior-design',
    why: 'תכנון החללים, נגרות, תאורה ובחירת חומרים, עד שהבית מוכן לחיות בו.',
    also: 'online-architecture-consulting',
  },
  {
    id: 'consult',
    icon: 'chat',
    label: 'לפני קנייה או החלטה גדולה',
    service: 'architectural-consulting',
    why: 'פגישה אחת שעושה סדר: מה אפשר לבנות, מה זה יעלה בערך, ומה הצעד הנכון הבא.',
  },
  {
    id: 'remote',
    icon: 'monitor',
    label: 'גרים רחוק או רוצים ליווי מהבית',
    service: 'online-architecture-consulting',
    why: 'ייעוץ ותכנון בשיחות וידאו, בקצב שלכם, עם סיכום מסודר אחרי כל פגישה.',
  },
  {
    id: 'plan',
    icon: 'checklist',
    label: 'כבר יש לנו תוכנית, ורוצים לבדוק אותה',
    service: 'plan-check',
    why: 'אני עוברת על התוכנית לפני שמאשרים, ומחזירה אותה עם הערות מסומנות: מה עובד, מה בעייתי ומה חייבים לתקן.',
  },
  {
    id: 'buying-plot',
    icon: 'document',
    label: 'עומדים לקנות מגרש',
    service: 'plot-guide',
    why: 'מדריך דיגיטלי שאומר מה לבדוק לפני שחותמים, את מי לשאול ואיזה מסמכים לבקש.',
    also: 'architectural-consulting',
  },
];

const bySlug = (slug: string) => SERVICES.find((s) => s.id === slug);

export function ServiceFinder() {
  const [picked, setPicked] = useState<string | null>(null);
  const answerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const situation = SITUATIONS.find((s) => s.id === picked);
  const service = situation && bySlug(situation.service);
  const also = situation?.also ? bySlug(situation.also) : undefined;

  return (
    <div className='grid gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-10'>
      {/* The choices */}
      <ul className='grid grid-cols-2 gap-2 self-start sm:gap-3' role='radiogroup' aria-label='מה המצב שלכם?'>
        {SITUATIONS.map((s, index) => {
          const selected = s.id === picked;
          return (
            <motion.li
              key={s.id}
              className={cn(index === SITUATIONS.length - 1 && SITUATIONS.length % 2 === 1 && 'col-span-2')}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.06, ease: [0.23, 1, 0.32, 1] }}
            >
              <button
                type='button'
                role='radio'
                aria-checked={selected}
                onClick={() => {
                  setPicked(s.id);
                  // On a phone the answer sits under the choices: bring it into view.
                  if (window.matchMedia('(max-width: 1023px)').matches) {
                    requestAnimationFrame(() =>
                      answerRef.current?.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' }),
                    );
                  }
                }}
                className={cn(
                  'group flex h-full w-full items-center gap-2.5 rounded-card border px-3 py-2.5 text-start sm:px-4 sm:py-3',
                  'transition-colors duration-200 ease-out motion-reduce:transition-none',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-dark',
                  selected
                    ? 'border-on-dark bg-on-dark text-ink'
                    : 'border-on-dark/25 bg-on-dark/5 text-on-dark hover-capable:hover:border-on-dark/60 hover-capable:hover:bg-on-dark/10',
                )}
              >
                <LineIcon
                  name={s.icon}
                  className={cn(
                    'size-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5',
                    selected ? 'text-primary' : 'text-on-dark',
                  )}
                />
                <span className='text-small font-semibold leading-snug'>{s.label}</span>
              </button>
            </motion.li>
          );
        })}
      </ul>

      {/* The answer */}
      <div
        ref={answerRef}
        className='relative min-h-80 scroll-mb-24 overflow-hidden rounded-panel bg-on-dark/5 ring-1 ring-on-dark/15'
        aria-live='polite'
      >
        <AnimatePresence mode='wait' initial={false}>
          {service && situation ? (
            <motion.article
              key={situation.id}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, transform: 'translateY(16px)' }}
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className='flex h-full flex-col'
            >
              <div className='relative aspect-[16/8] overflow-hidden'>
                <motion.div
                  className='size-full'
                  initial={reduceMotion ? false : { scale: 1.12 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
                >
                  <Photo image={service.image} sizes='(min-width: 1024px) 45vw, 100vw' className='size-full' />
                </motion.div>
                <div aria-hidden className='absolute inset-0 bg-gradient-to-t from-primary-deep/80 to-primary-deep/0' />
                <p className='absolute bottom-4 start-5 text-eyebrow font-semibold tracking-wide text-on-dark/85'>
                  השירות שמתאים לכם
                </p>
              </div>
              <div className='flex flex-1 flex-col gap-3 p-5 text-on-dark sm:p-7'>
                <h3 className='text-h2 text-on-dark'>{service.title}</h3>
                <p className='text-body text-on-dark/85'>{situation.why}</p>
                <div className='mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-2'>
                  <Link
                    to={service.href}
                    className='inline-flex items-center gap-2 rounded-full bg-on-dark px-5 py-2.5 text-small font-semibold text-ink transition-transform duration-200 hover-capable:hover:-translate-x-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-dark focus-visible:ring-offset-2 focus-visible:ring-offset-primary-deep'
                  >
                    לפרטים על השירות
                    <ArrowLeft className='size-4' strokeWidth={1.75} aria-hidden />
                  </Link>
                  {also && (
                    <Link to={also.href} className='text-small text-on-dark/80 underline underline-offset-4'>
                      הולך יחד עם: {also.title}
                    </Link>
                  )}
                </div>
              </div>
            </motion.article>
          ) : (
            <motion.div
              key='empty'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className='flex h-full min-h-80 flex-col items-center justify-center gap-3 p-8 text-center text-on-dark/75'
            >
              <LineIcon name='compass' className='size-10 text-on-dark/60' />
              <p className='text-lead text-on-dark'>בחרו את המצב שלכם</p>
              <p className='max-w-xs text-small'>ונראה לכם מיד איזה שירות נבנה בדיוק בשבילו.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
