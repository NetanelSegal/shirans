import { motion, useReducedMotion } from 'motion/react';
import { ButtonLink } from '@/components/ui/Button';
import { Photo } from '@/components/ui/Photo';
import { Eyebrow } from '@/components/ui/SectionHeading';
import { CountUp } from '@/components/ui/StatsBand';
import { SITE_IMAGES } from '@/constants/siteImages';
import { homeAbout } from '@/data/home-content';

/** Shiran's own numbers (27.11.2026) and her Google rating — the same as the about page. */
const STATS = [
  { value: 10, label: 'שנות ניסיון' },
  { value: 40, prefix: '+', label: 'לקוחות מרוצים' },
  { value: 5, suffix: '.0', label: 'דירוג בגוגל' },
];

/**
 * The person behind the number. A large portrait with an offset frame, her
 * name set as big as a page title, and her numbers counting up as they scroll
 * in — the same language as the home page's introduction, not a grey box.
 */
export function AboutShiranSection({
  eyebrow = 'מי תלווה אתכם',
  body = [homeAbout.body],
}: {
  eyebrow?: string;
  body?: string[];
}) {
  const reduceMotion = useReducedMotion();
  const slide = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, x: 40 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: true, amount: 0.3 },
        transition: { duration: 0.9, ease: [0.23, 1, 0.32, 1] as const },
      };

  return (
    <section
      aria-labelledby="result-about-heading"
      className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-2 lg:gap-20"
    >
      <motion.div className="relative md:order-last" {...slide}>
        <div aria-hidden className="absolute -bottom-5 -end-5 hidden h-2/3 w-2/3 border border-accent/50 md:block" />
        <Photo
          image={SITE_IMAGES.shiranPortrait}
          sizes="(min-width: 768px) 45vw, 100vw"
          className="relative aspect-[4/5] w-full shadow-raised"
        />
      </motion.div>

      <div className="flex flex-col items-start">
        <Eyebrow rule>{eyebrow}</Eyebrow>
        <h2 id="result-about-heading" className="mt-4 text-h1 text-ink">
          {homeAbout.title}
        </h2>
        <p className="mt-2 text-lead text-ink-muted">{homeAbout.role}</p>
        <div className="mt-6 flex max-w-measure flex-col gap-4 text-body text-ink-muted">
          {body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <dl className="mt-10 grid w-full grid-cols-3 gap-4 border-y border-line py-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse items-start gap-2">
              <dt className="text-small text-ink-muted">{stat.label}</dt>
              <dd className="text-h1 leading-none text-ink">
                <CountUp value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>

        <ButtonLink to="/about" variant="secondary" arrow className="mt-8">
          עוד עליי
        </ButtonLink>
      </div>
    </section>
  );
}
