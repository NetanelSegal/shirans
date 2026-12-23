import { motion, useReducedMotion } from 'motion/react';
import { Clock, Compass, Home, Lightbulb, MessageCircle, MonitorSmartphone, ShieldCheck, Users } from 'lucide-react';
import { buttonStyles } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/SectionHeading';

const ITEMS = [
  {
    icon: Users,
    title: 'שיחה אישית וממוקדת',
    description: '15-20 דקות בטלפון או בזום, שבהן נכיר את הפרויקט שלכם ונראה איך אפשר להתקדם.',
  },
  {
    icon: Lightbulb,
    title: 'מתאימים את הבית אליכם',
    description: 'תכנון מדויק לאורח החיים שלכם, לחלומות ולמסגרת התקציבית.',
  },
  {
    icon: Home,
    title: 'בודקים את התמונה המלאה',
    description: 'מגרש, תכנון, עלויות, שלבים ולוחות זמנים — כדי שתוכלו לקבל החלטות בביטחון.',
  },
  {
    icon: Compass,
    title: 'מכוונים אתכם נכון',
    description: 'עושים סדר בבחירות, מונעים טעויות יקרות וחוסכים זמן וכסף.',
  },
];

const FACTS = [
  { icon: Clock, label: '15-20 דקות' },
  { icon: MonitorSmartphone, label: 'בטלפון או בזום' },
  { icon: ShieldCheck, label: 'ללא התחייבות' },
];

/**
 * What the visitor gets from the call this page invites them to. The same
 * four points the page always had, set as a numbered sequence beside a
 * sticky heading, each rising in as it scrolls into view, instead of four
 * identical cards in a row.
 */
export function CallPreviewSection({ whatsappHref }: { whatsappHref: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="result-call-heading"
      className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20"
    >
      <div className="lg:sticky lg:top-28 lg:self-start">
        <Eyebrow rule>מה עכשיו?</Eyebrow>
        <h2 id="result-call-heading" className="mt-4 text-h1 text-balance text-ink">
          מה קורה בשיחה איתי
        </h2>
        <p className="mt-5 max-w-md text-lead text-ink-muted">
          בואו נבדוק יחד אם הבית שאתם רוצים וההערכה שקיבלתם באמת מתחברים.
        </p>
        <ul className="mt-8 flex flex-wrap gap-2">
          {FACTS.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-2 rounded-full border border-line bg-surface-raised px-4 py-1.5 text-small text-ink"
            >
              <Icon className="size-4 shrink-0" aria-hidden />
              {label}
            </li>
          ))}
        </ul>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          data-track-placement="calculator_result_call"
          className={buttonStyles({ variant: 'primary', className: 'mt-8' })}
        >
          <MessageCircle className="size-5 shrink-0" aria-hidden />
          לקבוע שיחה
        </a>
      </div>

      <ol className="flex flex-col">
        {ITEMS.map(({ icon: Icon, title, description }, index) => (
          <motion.li
            key={title}
            className="group flex gap-6 border-t border-line py-8 last:border-b md:gap-10"
            {...(reduceMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 24 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.5 },
                  transition: { duration: 0.7, delay: index * 0.08, ease: [0.23, 1, 0.32, 1] as const },
                })}
          >
            <span aria-hidden className="w-16 shrink-0 text-h1 leading-none text-ink/20 md:w-20">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-surface-sunken text-ink transition-colors duration-300 group-hover:bg-primary group-hover:text-on-dark" aria-hidden>
                  <Icon className="size-5" />
                </span>
                <h3 className="text-h3 text-ink">{title}</h3>
              </div>
              <p className="mt-3 max-w-measure text-body text-ink-muted">{description}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
