import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { MessageCircle, RotateCcw } from 'lucide-react';
import type { CostCalculatorAnswers } from '@shirans/shared';
import Image from '@/components/ui/Image';
import { ShekelAmount } from '@/components/ui/ShekelAmount';
import { Eyebrow } from '@/components/ui/SectionHeading';
import { buttonStyles } from '@/components/ui/Button';
import resultHero from '@/assets/calculator/result-hero.webp';
import { AnimatedShekels } from '../AnimatedShekels';
import { describeHouse, perSqm } from '../houseSummary';

interface ResultHeroProps {
  estimate: number;
  answers: CostCalculatorAnswers;
  whatsappHref: string;
}

/**
 * The moment the visitor waited for: a full-bleed house, and their number
 * rolling up over it. The number is the largest thing on the page and the only
 * thing that moves on arrival; everything else fades in after it, in order.
 */
export function ResultHero({ estimate, answers, whatsappHref }: ResultHeroProps) {
  const reduceMotion = useReducedMotion();
  const rise = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] as const },
        };

  return (
    <section
      aria-labelledby="result-title"
      className="relative -mx-gutter flex min-h-[92svh] items-end overflow-hidden bg-primary-deep pb-16 pt-nav md:pb-20 lg:items-center"
    >
      <Image src={resultHero} alt="" className="absolute inset-0 size-full object-cover" />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-primary-deep via-primary-deep/70 to-primary-deep/30 lg:bg-gradient-to-l lg:from-primary-deep/95 lg:via-primary-deep/75 lg:to-primary-deep/10"
      />

      <div className="relative w-full px-gutter">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <motion.div {...rise(0)}>
              <Eyebrow rule tone="dark">ההערכה הראשונית שלכם מוכנה</Eyebrow>
            </motion.div>
            <motion.h1 id="result-title" className="mt-5 text-h2 text-balance text-on-dark" {...rise(0.1)}>
              זה סדר הגודל לבניית הבית שלכם
            </motion.h1>

            <AnimatedShekels
              value={estimate}
              fromZero
              className="mt-6 block text-display leading-none text-on-dark md:mt-8"
            />

            <motion.p className="mt-4 text-lead text-on-dark/80" {...rise(1.4)}>
              כ-<ShekelAmount value={perSqm(estimate, answers.builtAreaSqm)} className="font-semibold text-on-dark" /> למ״ר בנוי, לפני מע״מ
            </motion.p>

            <motion.ul className="mt-6 flex flex-wrap gap-2" aria-label="הנתונים שמסרתם" {...rise(1.6)}>
              {describeHouse(answers).map((fact) => (
                <li
                  key={fact}
                  className="rounded-full border border-on-dark/30 bg-on-dark/10 px-4 py-1.5 text-small text-on-dark backdrop-blur-sm"
                >
                  {fact}
                </li>
              ))}
            </motion.ul>

            <motion.div
              className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
              data-track-placement="calculator_result_hero"
              {...rise(1.8)}
            >
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles({ variant: 'light', size: 'lg' })}
              >
                <MessageCircle className="size-5 shrink-0" aria-hidden />
                לדבר עם שירן על המספר
              </a>
              <Link to="/calculator" className={buttonStyles({ variant: 'outline', size: 'lg' })}>
                <RotateCcw className="size-4 shrink-0" aria-hidden />
                לחשב מחדש
              </Link>
            </motion.div>

            <motion.p className="mt-8 max-w-xl text-small leading-relaxed text-on-dark/60" {...rise(2)}>
              ההערכה נועדה לתת נקודת פתיחה בלבד. היא אינה הצעת מחיר, כתב כמויות
              או אומדן מקצועי לפרויקט הספציפי.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
