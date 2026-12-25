import type { ReactNode } from 'react';
import { Check, Minus } from 'lucide-react';
import PageSeo from '@/components/Seo/PageSeo';
import { ServiceStructuredData } from '@/components/Seo/StructuredData';
import { MarkedPlan } from '@/components/PlanCheck/MarkedPlan';
import { SummarySheet } from '@/components/PlanCheck/SummarySheet';
import EnterAnimation from '@/components/animations/EnterAnimation';
import { ButtonLink, type ButtonVariant } from '@/components/ui/Button';
import { Faq } from '@/components/ui/Faq';
import { LineIcon } from '@/components/ui/LineIcon';
import { PageHero } from '@/components/ui/PageHero';
import { Photo } from '@/components/ui/Photo';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ShekelAmount } from '@/components/ui/ShekelAmount';
import { PHONE_DISPLAY, PHONE_HREF } from '@/constants/contact';
import { getPageMeta } from '@/constants/pageMeta';
import { SITE_IMAGES } from '@/constants/siteImages';
import {
  PLAN_CHECK_DOUBTS,
  PLAN_CHECK_EXCLUDED,
  PLAN_CHECK_FAQ,
  PLAN_CHECK_INCLUDED,
  PLAN_CHECK_MOMENTS,
  PLAN_CHECK_ORDER_HREF,
  PLAN_CHECK_PATH,
  PLAN_CHECK_PRICE,
  PLAN_CHECK_STEPS,
  planCheckAbout,
  planCheckClosing,
  planCheckHero,
} from '@/data/plan-check';
import Testimonials from '@/pages/Home/components/Testimonials';

/** The page's two actions, always together: order on WhatsApp, or call. */
function OrderButtons({ tone }: { tone: 'light' | 'dark' }) {
  const [order, call]: ButtonVariant[] = tone === 'dark' ? ['light', 'outline'] : ['primary', 'secondary'];
  return (
    <div className='flex flex-wrap gap-3'>
      <ButtonLink to={PLAN_CHECK_ORDER_HREF} variant={order}>
        להזמנה בוואטסאפ
      </ButtonLink>
      <ButtonLink to={PHONE_HREF} variant={call} aria-label={`התקשרו ${PHONE_DISPLAY}`}>
        <span dir='ltr'>{PHONE_DISPLAY}</span>
      </ButtonLink>
    </div>
  );
}

/** One of the three things the client receives: its number, its name, and the thing itself. */
function Deliverable({ number, title, children }: { number: number; title: string; children: ReactNode }) {
  return (
    <div className='flex flex-col gap-5'>
      <h3 className='flex items-baseline gap-4 text-h3 text-ink'>
        <span aria-hidden className='text-h2 font-light'>
          {number}
        </span>
        {title}
      </h3>
      {children}
    </div>
  );
}

/**
 * The landing page of "בדיקת תוכנית לפני שמאשרים", built to be promoted on its
 * own: price and both ways to order on the first screen, then the deliverable
 * itself, drawn. No form: ordering is a WhatsApp message or a call.
 */
export default function PlanCheck() {
  const meta = getPageMeta(PLAN_CHECK_PATH);

  return (
    <>
      <PageSeo title={meta.title} description={meta.description} path={PLAN_CHECK_PATH} />
      <ServiceStructuredData
        name={planCheckHero.name}
        description={meta.description}
        path={PLAN_CHECK_PATH}
        faq={PLAN_CHECK_FAQ}
        price={PLAN_CHECK_PRICE}
      />

      <PageHero
        titleId='plan-check-title'
        image={SITE_IMAGES.serviceConsulting}
        size='tall'
        deepWash
        title={
          <>
            <span className='mb-4 block text-lead font-semibold'>{planCheckHero.name}</span>
            {planCheckHero.title}
          </>
        }
        subtitle={planCheckHero.subtitle}
      >
        <div className='my-2 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-on-dark/30 py-4'>
          <ShekelAmount value={PLAN_CHECK_PRICE} className='text-h1' />
          <p className='max-w-xs text-small text-on-dark/85'>{planCheckHero.credit}</p>
        </div>
        <OrderButtons tone='dark' />
      </PageHero>

      <Section aria-labelledby='plan-check-doubts'>
        <SectionHeading id='plan-check-doubts' title='מכירים את התחושה הזאת?' align='start' className='mb-8 md:mb-12' />
        <ul>
          {PLAN_CHECK_DOUBTS.map((doubt) => (
            <li
              key={doubt.question}
              className='grid gap-3 border-t border-ink py-7 md:grid-cols-2 md:gap-16 md:py-10'
            >
              <h3 className='text-balance text-h2 font-light text-ink'>{doubt.question}</h3>
              <p className='max-w-measure text-body text-ink-muted md:pt-2'>{doubt.answer}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby='plan-check-receive' className='pt-0'>
        <SectionHeading
          id='plan-check-receive'
          title='זה מה שתקבלו ממני'
          subtitle='שלושה דברים, תוך 48 שעות מהתשלום ומקבלת החומר.'
          className='mb-10 md:mb-14'
        />
        <div className='flex flex-col gap-14 md:gap-20'>
          <Deliverable number={1} title='התוכנית שלכם, עם הערות ממוספרות'>
            <MarkedPlan />
          </Deliverable>
          <Deliverable number={2} title='סיכום קצר וברור'>
            <SummarySheet />
          </Deliverable>
          <Deliverable number={3} title='שיחה של 20 דקות, בטלפון או בזום'>
            <p className='max-w-measure text-body text-ink-muted'>
              עוברים יחד על ההערות, ואתם שואלים כל מה שלא ברור. ככה אתם יודעים בדיוק מה לבקש לתקן.
            </p>
          </Deliverable>
        </div>
      </Section>

      <Section aria-labelledby='plan-check-who' className='pt-0'>
        <EnterAnimation>
          <SectionHeading id='plan-check-who' title='למי זה מתאים' subtitle='למי שיש כבר תוכנית ביד: בית פרטי, תוספת או שיפוץ.' className='mb-10 md:mb-14' />
          <ul className='grid gap-px bg-line/70 md:grid-cols-3'>
            {PLAN_CHECK_MOMENTS.map((moment) => (
              <li key={moment.title} className='flex flex-col items-center gap-3 bg-surface px-6 py-8 text-center'>
                <LineIcon name={moment.icon} className='size-9 text-accent' />
                <h3 className='text-h3 text-ink'>{moment.title}</h3>
                <p className='max-w-xs text-body text-ink-muted'>{moment.text}</p>
              </li>
            ))}
          </ul>
        </EnterAnimation>
      </Section>

      <Section tone='dark' aria-labelledby='plan-check-price'>
        <div className='grid gap-12 lg:grid-cols-2 lg:gap-20'>
          <div className='flex flex-col items-start gap-6'>
            <h2 id='plan-check-price' className='text-h2'>
              מחיר אחד, ידוע מראש
            </h2>
            <ShekelAmount value={PLAN_CHECK_PRICE} className='text-display' />
            <p className='max-w-measure text-lead text-on-dark/85'>{planCheckHero.credit}</p>
            <OrderButtons tone='dark' />
            <p className='text-small text-on-dark/85'>תשלום מראש, בביט או בהעברה.</p>
          </div>
          <div className='flex flex-col gap-8'>
            <div>
              <h3 className='mb-4 text-h3'>מה כלול</h3>
              <ul className='flex flex-col gap-3'>
                {PLAN_CHECK_INCLUDED.map((item) => (
                  <li key={item} className='flex items-start gap-3 text-body'>
                    <Check aria-hidden strokeWidth={1.5} className='mt-1 size-5 shrink-0' />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className='border-t border-on-dark/20 pt-8'>
              <h3 className='mb-4 text-h3'>מה לא כלול</h3>
              <ul className='grid gap-3 sm:grid-cols-2'>
                {PLAN_CHECK_EXCLUDED.map((item) => (
                  <li key={item} className='flex items-start gap-3 text-body text-on-dark/85'>
                    <Minus aria-hidden strokeWidth={1.5} className='mt-1 size-5 shrink-0' />
                    {item}
                  </li>
                ))}
              </ul>
              <p className='mt-4 text-small text-on-dark/85'>זו חוות דעת תכנונית.</p>
            </div>
          </div>
        </div>
      </Section>

      <Section aria-labelledby='plan-check-steps'>
        <EnterAnimation>
          <SectionHeading id='plan-check-steps' title='איך זה עובד' className='mb-10 md:mb-14' />
          <ol className='grid gap-10 md:grid-cols-3 md:gap-12'>
            {PLAN_CHECK_STEPS.map((step, index) => (
              <li key={step.title} className='flex flex-col gap-2 border-t border-ink pt-5'>
                <span aria-hidden className='text-h1 text-ink'>
                  {index + 1}
                </span>
                <h3 className='text-h3 text-ink'>{step.title}</h3>
                <p className='text-body text-ink-muted'>{step.text}</p>
              </li>
            ))}
          </ol>
        </EnterAnimation>
      </Section>

      <Section aria-labelledby='plan-check-about' className='pt-0'>
        <EnterAnimation>
          <div className='grid items-center gap-10 md:grid-cols-[1fr_1.3fr] md:gap-16'>
            <Photo
              image={SITE_IMAGES.shiranPortrait}
              sizes='(min-width: 768px) 40vw, 100vw'
              className='aspect-[4/5] w-full object-cover'
            />
            <div className='flex flex-col items-start gap-5'>
              <SectionHeading id='plan-check-about' title={planCheckAbout.title} align='start' />
              {planCheckAbout.body.map((paragraph) => (
                <p key={paragraph} className='max-w-measure text-body text-ink-muted'>
                  {paragraph}
                </p>
              ))}
              <ButtonLink to='/projects' variant='text' arrow>
                לפרויקטים שלי
              </ButtonLink>
            </div>
          </div>
        </EnterAnimation>
      </Section>

      <Section container='narrow' containerClassName='max-w-5xl' aria-labelledby='plan-check-testimonials' className='pt-0'>
        <SectionHeading
          id='plan-check-testimonials'
          title='משפחות שתכננתי להן בית מספרות'
          className='mb-10'
        />
        <Testimonials />
      </Section>

      <Section container='narrow' aria-labelledby='plan-check-faq' className='pt-0'>
        <SectionHeading id='plan-check-faq' title='שאלות נפוצות' align='start' className='mb-8' />
        <Faq items={PLAN_CHECK_FAQ} />
      </Section>

      <Section tone='dark' aria-labelledby='plan-check-closing'>
        <div className='flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between'>
          <SectionHeading
            id='plan-check-closing'
            tone='dark'
            align='start'
            title={planCheckClosing.title}
            subtitle={planCheckClosing.body}
          />
          <div className='shrink-0'>
            <OrderButtons tone='dark' />
          </div>
        </div>
      </Section>
    </>
  );
}
