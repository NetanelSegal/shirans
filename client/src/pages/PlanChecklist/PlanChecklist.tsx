import { Check } from 'lucide-react';
import { AboutShiran } from '@/components/Campaign/AboutShiran';
import { CampaignHeading } from '@/components/Campaign/CampaignHeading';
import { GuideHero } from '@/components/Campaign/GuideHero';
import { OrderButtons } from '@/components/Campaign/OrderButtons';
import { OrderForm } from '@/components/Campaign/OrderForm';
import { PaySteps } from '@/components/Campaign/PaySteps';
import { ProjectTiles } from '@/components/Campaign/ProjectTiles';
import { QuestionPanel } from '@/components/Campaign/QuestionPanel';
import { ReviewTiles } from '@/components/Campaign/ReviewTiles';
import { CHECKLIST_COVER, CHECKLIST_PAGES } from '@/components/PlanChecklist/checklistPages';
import { RoomFit } from '@/components/PlanChecklist/RoomFit';
import { UnsaidList } from '@/components/PlanChecklist/UnsaidList';
import PageSeo from '@/components/Seo/PageSeo';
import { ServiceStructuredData } from '@/components/Seo/StructuredData';
import { Carousel } from '@/components/ui/Carousel';
import { Faq } from '@/components/ui/Faq';
import { Photo } from '@/components/ui/Photo';
import { Section } from '@/components/ui/Section';
import { ShekelAmount } from '@/components/ui/ShekelAmount';
import { getPageMeta } from '@/constants/pageMeta';
import { SITE_IMAGES } from '@/constants/siteImages';
import {
  PLAN_CHECKLIST_TOPICS,
  PLAN_CHECKLIST_DISCLAIMER,
  PLAN_CHECKLIST_FAQ,
  PLAN_CHECKLIST_INCLUDED,
  PLAN_CHECKLIST_ORDER_HREF,
  PLAN_CHECKLIST_PATH,
  PLAN_CHECKLIST_PAY_HREF,
  PLAN_CHECKLIST_PAY_ID,
  PLAN_CHECKLIST_PRICE,
  PLAN_CHECKLIST_QUESTIONS,
  PLAN_CHECKLIST_STEPS,
  planChecklistAbout,
  planChecklistClosing,
  planChecklistCost,
  planChecklistHero,
} from '@/data/plan-checklist';

/**
 * The landing page of Shiran's paid checklist for families about to approve a house plan: a
 * campaign page, in the look of /plot-guide. No download here:
 * the buyer leaves a phone and email, pays on Grow's page, and she sends the PDF herself.
 */
export default function PlanChecklist() {
  const meta = getPageMeta(PLAN_CHECKLIST_PATH);

  return (
    <>
      <PageSeo title={meta.title} description={meta.description} path={PLAN_CHECKLIST_PATH} />
      <ServiceStructuredData
        name={planChecklistHero.name}
        description={meta.description}
        path={PLAN_CHECKLIST_PATH}
        faq={PLAN_CHECKLIST_FAQ}
        price={PLAN_CHECKLIST_PRICE}
      />

      <GuideHero
        id='plan-checklist'
        {...planChecklistHero}
        price={PLAN_CHECKLIST_PRICE}
        orderHref={PLAN_CHECKLIST_ORDER_HREF}
        payHref={`#${PLAN_CHECKLIST_PAY_ID}`}
        cover={CHECKLIST_COVER}
        behind={[CHECKLIST_PAGES[0].url, CHECKLIST_PAGES[1].url]}
      />

      <Section spacing='tight' aria-labelledby='plan-checklist-questions'>
        <CampaignHeading id='plan-checklist-questions'>רגע לפני שמאשרים.</CampaignHeading>
        <QuestionPanel items={PLAN_CHECKLIST_QUESTIONS} image={SITE_IMAGES.openPlanLiving} />
      </Section>

      <Section spacing='tight' aria-labelledby='plan-checklist-unsaid' className='pt-0'>
        <CampaignHeading id='plan-checklist-unsaid' sub='מה שלא מדברים עליו בזמן התכנון, פוגשים אחרי שנכנסים לגור.'>
          שקט בפגישה. רעש בבית.
        </CampaignHeading>
        <UnsaidList />
        <div className='relative isolate mt-3 flex flex-col items-start gap-5 overflow-hidden rounded-tile p-6 text-on-dark md:mt-4 md:p-12'>
          <Photo image={SITE_IMAGES.processStep5} alt='' className='absolute inset-0 -z-20 size-full' />
          <div aria-hidden className='absolute inset-0 -z-10 bg-primary-deep/80' />
          <h3 className='text-balance text-mega'>
            <ShekelAmount value={planChecklistCost.amount} className='block' />
            {planChecklistCost.title}
          </h3>
          <p className='max-w-measure text-lead'>{planChecklistCost.text}</p>
          <OrderButtons href={PLAN_CHECKLIST_ORDER_HREF} payHref={`#${PLAN_CHECKLIST_PAY_ID}`} />
        </div>
      </Section>

      <Section spacing='tight' aria-labelledby='plan-checklist-fit' className='pt-0'>
        <CampaignHeading id='plan-checklist-fit' sub='חדר של 3.50 על 3.20 מטר. הכניסו רהיטים, ותראו מה נשאר.'>
          איזה חדר גדול. נכון?
        </CampaignHeading>
        <RoomFit />
      </Section>

      <Section spacing='tight' aria-labelledby='plan-checklist-about' className='pt-0'>
        <AboutShiran id='plan-checklist-about' title={planChecklistAbout.title} text={planChecklistAbout.short} />
      </Section>

      <Section spacing='tight' aria-labelledby='plan-checklist-testimonials' className='pt-0'>
        <CampaignHeading id='plan-checklist-testimonials'>משפחות מספרות עליי.</CampaignHeading>
        <ReviewTiles />
      </Section>

      <Section spacing='tight' aria-labelledby='plan-checklist-projects' className='pt-0'>
        <CampaignHeading id='plan-checklist-projects'>בתים שתכננתי.</CampaignHeading>
        <ProjectTiles linked={false} />
      </Section>

      <Section spacing='tight' aria-labelledby='plan-checklist-inside' className='pt-0'>
        <CampaignHeading id='plan-checklist-inside' sub='שלושה עמודים מתוך תשעה.'>
          הציצו פנימה.
        </CampaignHeading>
        <Carousel
          label='עמודים מהצ׳ק־ליסט'
          items={CHECKLIST_PAGES}
          getKey={(page) => page.url}
          itemClassName='basis-[78%] sm:basis-[45%] lg:basis-[calc(33.333%-1rem)]'
          renderItem={(page) => (
            <img
              src={page.url}
              alt={page.alt}
              width={760}
              height={1076}
              loading='lazy'
              className='h-auto w-full rounded-panel border border-line'
            />
          )}
        />
      </Section>

      <Section spacing='tight' aria-labelledby='plan-checklist-topics' className='pt-0'>
        <CampaignHeading id='plan-checklist-topics'>78 בדיקות. כל הבית.</CampaignHeading>
        <ul className='mb-3 grid grid-cols-2 gap-3 md:mb-4 md:gap-4 lg:grid-cols-4'>
          {PLAN_CHECKLIST_TOPICS.map((topic) => (
            <li key={topic.title} className='rounded-tile bg-surface-raised p-5 md:p-6'>
              <h3 className='text-h3 font-extrabold text-ink'>{topic.title}</h3>
              <p className='mt-1 text-small text-ink-muted'>{topic.text}</p>
            </li>
          ))}
        </ul>
        <div className='grid gap-8 rounded-tile bg-primary-deep p-6 text-on-dark md:grid-cols-2 md:p-10'>
          <div className='flex flex-col items-start justify-between gap-6'>
            <ShekelAmount value={PLAN_CHECKLIST_PRICE} className='text-mega' />
            <OrderButtons href={PLAN_CHECKLIST_ORDER_HREF} payHref={`#${PLAN_CHECKLIST_PAY_ID}`} />
          </div>
          <ul className='flex flex-col gap-3'>
            {PLAN_CHECKLIST_INCLUDED.map((item) => (
              <li key={item} className='flex items-start gap-3 text-lead leading-snug'>
                <Check aria-hidden strokeWidth={2.5} className='mt-1 size-5 shrink-0' />
                {item}
              </li>
            ))}
          </ul>
          <p className='border-t border-on-dark/25 pt-5 text-small text-on-dark/85 md:col-span-2'>{PLAN_CHECKLIST_DISCLAIMER}</p>
        </div>
      </Section>

      <Section id={PLAN_CHECKLIST_PAY_ID} spacing='tight' aria-labelledby='plan-checklist-steps' className='scroll-mt-nav pt-0'>
        <CampaignHeading id='plan-checklist-steps'>איך מזמינים?</CampaignHeading>
        <OrderForm
          id='plan-checklist'
          product={planChecklistHero.name}
          price={PLAN_CHECKLIST_PRICE}
          helpHref={PLAN_CHECKLIST_ORDER_HREF}
        >
          <PaySteps steps={PLAN_CHECKLIST_STEPS} payHref={PLAN_CHECKLIST_PAY_HREF} price={PLAN_CHECKLIST_PRICE} />
        </OrderForm>
      </Section>

      <Section spacing='tight' container='narrow' aria-labelledby='plan-checklist-faq' className='pt-0'>
        <CampaignHeading id='plan-checklist-faq'>שאלות נפוצות</CampaignHeading>
        <Faq items={PLAN_CHECKLIST_FAQ} />
      </Section>

      <Section spacing='tight' aria-labelledby='plan-checklist-closing' className='pt-0'>
        <div className='relative isolate flex min-h-[32rem] flex-col items-start justify-end gap-6 overflow-hidden rounded-tile p-6 text-on-dark md:p-12'>
          <Photo image={SITE_IMAGES.houseEvening} className='absolute inset-0 -z-20 size-full' />
          <div aria-hidden className='absolute inset-0 -z-10 bg-gradient-to-t from-primary-deep/95 via-primary-deep/50 to-primary-deep/10' />
          <h2 id='plan-checklist-closing' className='max-w-4xl text-balance text-mega'>
            {planChecklistClosing.lines.map((line) => (
              <span key={line} className='block'>
                {line}
              </span>
            ))}
          </h2>
          <OrderButtons href={PLAN_CHECKLIST_ORDER_HREF} payHref={`#${PLAN_CHECKLIST_PAY_ID}`} />
        </div>
      </Section>
    </>
  );
}
