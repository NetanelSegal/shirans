import { Check } from 'lucide-react';
import { AboutShiran } from '@/components/Campaign/AboutShiran';
import { CampaignHeading } from '@/components/Campaign/CampaignHeading';
import { OrderButtons } from '@/components/Campaign/OrderButtons';
import { QuestionCubes, type QuestionTile } from '@/components/Campaign/QuestionCubes';
import { AisleSlider } from '@/components/PlanCheck/AisleSlider';
import { HouseTour } from '@/components/PlanCheck/HouseTour';
import { PlanCheckHero } from '@/components/PlanCheck/PlanCheckHero';
import { PlanDrawing } from '@/components/PlanCheck/PlanDrawing';
import { ProjectTiles } from '@/components/Campaign/ProjectTiles';
import { ReviewTiles } from '@/components/Campaign/ReviewTiles';
import PageSeo from '@/components/Seo/PageSeo';
import { ServiceStructuredData } from '@/components/Seo/StructuredData';
import { ButtonLink } from '@/components/ui/Button';
import { Faq } from '@/components/ui/Faq';
import { Photo } from '@/components/ui/Photo';
import { Section } from '@/components/ui/Section';
import { ShekelAmount } from '@/components/ui/ShekelAmount';
import { getPageMeta } from '@/constants/pageMeta';
import { SITE_IMAGES } from '@/constants/siteImages';
import {
  NOTE_KIND_LABEL,
  PLAN_CHECK_EXCLUDED,
  PLAN_CHECK_FAQ,
  PLAN_CHECK_INCLUDED,
  PLAN_CHECK_MOMENTS,
  PLAN_CHECK_ORDER_HREF,
  PLAN_CHECK_PATH,
  PLAN_CHECK_PRICE,
  PLAN_CHECK_QUESTIONS,
  PLAN_CHECK_STEPS,
  PLAN_NOTES,
  planCheckAbout,
  planCheckClosing,
  planCheckHero,
} from '@/data/plan-check';
import { cn } from '@/lib/cn';

const [good, onSite, trust, fine, forgotten] = PLAN_CHECK_QUESTIONS;

const QUESTION_TILES: QuestionTile[] = [
  { item: good, image: SITE_IMAGES.openPlanLiving, big: true },
  { item: onSite, tone: 'bg-primary text-on-dark' },
  { item: trust, tone: 'bg-surface-raised text-ink' },
  { item: fine, tone: 'bg-surface-sunken text-ink' },
  { item: forgotten, image: SITE_IMAGES.kitchenIsland },
];

const TILE = 'rounded-tile p-6 md:p-8';

/**
 * The landing page of "בדיקת תוכנית לפני שמאשרים", built to be promoted on its
 * own. It is a campaign page, so it is louder than the rest of the site: heavy
 * type, big rounded tiles, and a 3D model of the sample plan at its centre.
 * No form: ordering is a WhatsApp message or a call.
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

      <PlanCheckHero>
        <OrderButtons href={PLAN_CHECK_ORDER_HREF} />
      </PlanCheckHero>

      <Section spacing='tight' aria-labelledby='plan-check-questions'>
        <CampaignHeading id='plan-check-questions'>תשאלו את עצמכם.</CampaignHeading>
        <QuestionCubes tiles={QUESTION_TILES} />
      </Section>

      <Section spacing='tight' aria-labelledby='plan-check-game' className='pt-0'>
        <CampaignHeading id='plan-check-game' sub='מצאו אותן לפני שהן הופכות לקירות.'>
          בבית הזה מסתתרות 5 בעיות.
        </CampaignHeading>
        <HouseTour />
        <p className='mt-3 text-small text-ink-muted'>בית לדוגמה, להמחשה בלבד.</p>
      </Section>

      <Section spacing='tight' aria-labelledby='plan-check-about' className='pt-0'>
        <AboutShiran id='plan-check-about' title={planCheckAbout.title} text={planCheckAbout.short} />
      </Section>

      <Section spacing='tight' aria-labelledby='plan-check-testimonials' className='pt-0'>
        <CampaignHeading id='plan-check-testimonials'>משפחות מספרות.</CampaignHeading>
        <ReviewTiles />
      </Section>

      <Section spacing='tight' aria-labelledby='plan-check-projects' className='pt-0'>
        <CampaignHeading id='plan-check-projects'>בתים שתכננתי.</CampaignHeading>
        <ProjectTiles />
        <ButtonLink to='/projects' variant='text' arrow className='mt-6'>
          לכל הפרויקטים
        </ButtonLink>
      </Section>

      <Section spacing='tight' aria-labelledby='plan-check-receive' className='pt-0'>
        <CampaignHeading id='plan-check-receive'>מה מקבלים?</CampaignHeading>
        <div className='grid gap-3 md:gap-4 lg:grid-cols-3'>
          <div className={cn(TILE, 'flex flex-col justify-between gap-6 bg-surface-raised lg:col-span-2')}>
            <h3 className='text-h2 font-extrabold leading-none text-ink'>את התוכנית שלכם, מסומנת.</h3>
            <PlanDrawing
              shown={PLAN_NOTES.map((_, index) => index)}
              className='mx-auto h-auto w-full max-w-2xl text-ink'
            />
          </div>
          <div className={cn(TILE, 'flex flex-col gap-5 bg-surface-sunken text-ink')}>
            <h3 className='text-h2 font-extrabold leading-none'>סיכום ברור.</h3>
            <ul className='flex flex-1 flex-col justify-between gap-3'>
              {PLAN_NOTES.map((note, index) => (
                <li key={note.title} className='flex items-center gap-3 rounded-panel bg-surface-raised p-3 text-small'>
                  <span className='flex size-8 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-on-dark'>
                    {index + 1}
                  </span>
                  <span className='flex flex-col leading-snug'>
                    <span className='font-bold'>{note.short}</span>
                    <span className='text-ink-muted'>{NOTE_KIND_LABEL[note.kind]}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className='relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-tile p-6 text-on-dark md:p-8'>
            <Photo image={SITE_IMAGES.shiranKitchen} sizes='(min-width: 1024px) 33vw, 100vw' className='absolute inset-0 -z-20 size-full' />
            <div aria-hidden className='absolute inset-0 -z-10 bg-gradient-to-t from-primary-deep/95 via-primary-deep/40 to-transparent' />
            <h3 className='text-h2 font-extrabold leading-none'>ושיחה איתי.</h3>
            <p className='mt-2 text-body'>20 דקות, בטלפון או בזום.</p>
          </div>
          <div className={cn(TILE, 'grid gap-8 bg-primary-deep text-on-dark md:grid-cols-2 lg:col-span-2')}>
            <div className='flex flex-col items-start justify-between gap-6'>
              <div>
                <ShekelAmount value={PLAN_CHECK_PRICE} className='text-mega' />
                <p className='mt-3 text-balance text-lead'>{planCheckHero.credit}</p>
              </div>
              <OrderButtons href={PLAN_CHECK_ORDER_HREF} />
            </div>
            <div className='flex flex-col justify-between gap-6'>
              <ul className='flex flex-col gap-3'>
                {PLAN_CHECK_INCLUDED.map((item) => (
                  <li key={item} className='flex items-start gap-3 text-body leading-snug'>
                    <Check aria-hidden strokeWidth={2.5} className='mt-0.5 size-5 shrink-0' />
                    {item}
                  </li>
                ))}
              </ul>
              <p className='border-t border-on-dark/25 pt-4 text-small text-on-dark/85'>
                זו חוות דעת תכנונית. לא כלול: {PLAN_CHECK_EXCLUDED.join(', ')}.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section spacing='tight' aria-labelledby='plan-check-aisle' className='pt-0'>
        <CampaignHeading id='plan-check-aisle' sub='הזיזו את האי, ותראו מה כמה סנטימטרים עושים.'>
          זה הבדל קטן. עד שגרים שם.
        </CampaignHeading>
        <AisleSlider />
      </Section>

      <Section spacing='tight' aria-labelledby='plan-check-steps' className='pt-0'>
        <CampaignHeading id='plan-check-steps'>מתי כדאי לבדוק?</CampaignHeading>
        <ul className='mb-3 grid gap-3 md:mb-4 md:grid-cols-3 md:gap-4'>
          {PLAN_CHECK_MOMENTS.map((moment) => (
            <li key={moment.title} className={cn(TILE, 'bg-surface-raised')}>
              <h3 className='text-h3 font-bold text-ink'>{moment.title}</h3>
              <p className='mt-2 text-body leading-relaxed text-ink-muted'>{moment.text}</p>
            </li>
          ))}
        </ul>
        <ol aria-label='איך זה עובד' className='grid gap-8 rounded-tile bg-primary p-6 text-on-dark md:grid-cols-3 md:p-10'>
          {PLAN_CHECK_STEPS.map((step, index) => (
            <li key={step.title} className='flex gap-5 md:flex-col'>
              <span aria-hidden className='w-10 shrink-0 text-h1 font-extrabold leading-none'>
                {index + 1}
              </span>
              <div>
                <h3 className='text-h3 font-bold'>{step.title}</h3>
                <p className='mt-1 text-small text-on-dark/85'>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section spacing='tight' container='narrow' aria-labelledby='plan-check-faq' className='pt-0'>
        <CampaignHeading id='plan-check-faq'>שאלות נפוצות</CampaignHeading>
        <Faq items={PLAN_CHECK_FAQ} />
      </Section>

      <Section spacing='tight' aria-labelledby='plan-check-closing' className='pt-0'>
        <div className='relative isolate flex min-h-[32rem] flex-col items-start justify-end gap-6 overflow-hidden rounded-tile p-6 text-on-dark md:p-12'>
          <Photo image={SITE_IMAGES.houseEvening} className='absolute inset-0 -z-20 size-full' />
          <div aria-hidden className='absolute inset-0 -z-10 bg-gradient-to-t from-primary-deep/95 via-primary-deep/50 to-primary-deep/10' />
          <h2 id='plan-check-closing' className='max-w-4xl text-balance text-mega'>
            {planCheckClosing.title}
          </h2>
          <OrderButtons href={PLAN_CHECK_ORDER_HREF} />
        </div>
      </Section>
    </>
  );
}
