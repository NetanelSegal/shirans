import type { Ref } from 'react';
import { CalendarDays, Clock, MessageCircle, MonitorSmartphone, ShieldCheck } from 'lucide-react';
import { buttonStyles } from '@/components/ui/Button';
import { Photo } from '@/components/ui/Photo';
import { SITE_IMAGES } from '@/constants/siteImages';
import { PHONE_HREF } from '@/constants/contact';

const ASSURANCES = [
  { icon: Clock, label: '15-20 דקות' },
  { icon: MonitorSmartphone, label: 'בטלפון או בזום' },
  { icon: ShieldCheck, label: 'ללא התחייבות' },
];

/**
 * The page ends where the visitor wants to end up: a lit house at dusk, full
 * width, and one invitation over it.
 */
export function ClosingCtaSection({
  whatsappHref,
  sectionRef,
}: {
  whatsappHref: string;
  sectionRef?: Ref<HTMLElement>;
}) {
  return (
    <section
      ref={sectionRef}
      aria-labelledby="result-cta-heading"
      className="relative -mx-gutter -mb-32 overflow-hidden bg-primary-deep"
    >
      <Photo image={SITE_IMAGES.houseEvening} sizes="100vw" className="absolute inset-0 size-full" />
      <div aria-hidden className="absolute inset-0 bg-primary-deep/70" />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-gutter py-24 text-center md:py-36">
        <p className="text-small font-semibold text-on-dark/75">הצעד הבא</p>
        <h2 id="result-cta-heading" className="mt-4 text-h1 text-balance text-on-dark">
          בואו נהפוך את המספר לבית
        </h2>
        <p className="mt-5 max-w-xl text-lead text-on-dark/80">
          בשיחת היכרות קצרה נעבור על ההערכה, נבין מה חשוב לכם ונראה איך מתחילים.
        </p>

        <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row" data-track-placement="calculator_result">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonStyles({ variant: 'light', size: 'lg' })}
          >
            <MessageCircle className="size-5 shrink-0" aria-hidden />
            שליחת הודעה בוואטסאפ
          </a>
          <a href={PHONE_HREF} className={buttonStyles({ variant: 'outline', size: 'lg' })}>
            <CalendarDays className="size-5 shrink-0" aria-hidden />
            לתיאום שיחה
          </a>
        </div>

        <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3">
          {ASSURANCES.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2 text-small text-on-dark/80">
              <Icon className="size-4 shrink-0" aria-hidden />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
