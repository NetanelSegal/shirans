import { Check } from 'lucide-react';
import { AboutShiran } from '@/components/Campaign/AboutShiran';
import { BitSteps } from '@/components/Campaign/BitSteps';
import { CampaignHeading } from '@/components/Campaign/CampaignHeading';
import { GuideHero } from '@/components/Campaign/GuideHero';
import { OrderButtons } from '@/components/Campaign/OrderButtons';
import { ProjectTiles } from '@/components/Campaign/ProjectTiles';
import { QuestionPanel } from '@/components/Campaign/QuestionPanel';
import { ReviewTiles } from '@/components/Campaign/ReviewTiles';
import { GUIDE_COVER, GUIDE_PAGES } from '@/components/PlanningMistakes/guidePages';
import { RoomFit } from '@/components/PlanningMistakes/RoomFit';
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
  PLANNING_MISTAKES_CHAPTERS,
  PLANNING_MISTAKES_DISCLAIMER,
  PLANNING_MISTAKES_FAQ,
  PLANNING_MISTAKES_INCLUDED,
  PLANNING_MISTAKES_ORDER_HREF,
  PLANNING_MISTAKES_PAID_HREF,
  PLANNING_MISTAKES_PATH,
  PLANNING_MISTAKES_PAY_ID,
  PLANNING_MISTAKES_PRICE,
  PLANNING_MISTAKES_QUESTIONS,
  PLANNING_MISTAKES_STEPS,
  planningMistakesAbout,
  planningMistakesClosing,
  planningMistakesHero,
} from '@/data/planning-mistakes';

/**
 * The landing page of Shiran's paid guide for families planning a private house: a
 * campaign page, in the look of /plot-guide. No form and no download here:
 * ordering is a WhatsApp message, and she sends the PDF herself.
 */
export default function PlanningMistakes() {
  const meta = getPageMeta(PLANNING_MISTAKES_PATH);

  return (
    <>
      <PageSeo title={meta.title} description={meta.description} path={PLANNING_MISTAKES_PATH} />
      <ServiceStructuredData
        name={planningMistakesHero.name}
        description={meta.description}
        path={PLANNING_MISTAKES_PATH}
        faq={PLANNING_MISTAKES_FAQ}
        price={PLANNING_MISTAKES_PRICE}
      />

      <GuideHero
        id='planning-mistakes'
        {...planningMistakesHero}
        price={PLANNING_MISTAKES_PRICE}
        orderHref={PLANNING_MISTAKES_ORDER_HREF}
        payHref={`#${PLANNING_MISTAKES_PAY_ID}`}
        cover={GUIDE_COVER}
        behind={[GUIDE_PAGES[0].url, GUIDE_PAGES[3].url]}
      />

      <Section spacing='tight' aria-labelledby='planning-mistakes-questions'>
        <CampaignHeading id='planning-mistakes-questions'>רגע לפני שמאשרים.</CampaignHeading>
        <QuestionPanel items={PLANNING_MISTAKES_QUESTIONS} image={SITE_IMAGES.openPlanLiving} />
      </Section>

      <Section spacing='tight' aria-labelledby='planning-mistakes-fit' className='pt-0'>
        <CampaignHeading id='planning-mistakes-fit' sub='הכניסו רהיטים, ותראו מה נשאר.'>
          איזה חדר גדול. נכון?
        </CampaignHeading>
        <RoomFit />
      </Section>

      <Section spacing='tight' aria-labelledby='planning-mistakes-about' className='pt-0'>
        <AboutShiran id='planning-mistakes-about' title={planningMistakesAbout.title} text={planningMistakesAbout.short} />
      </Section>

      <Section spacing='tight' aria-labelledby='planning-mistakes-testimonials' className='pt-0'>
        <CampaignHeading id='planning-mistakes-testimonials'>משפחות מספרות עליי.</CampaignHeading>
        <ReviewTiles />
      </Section>

      <Section spacing='tight' aria-labelledby='planning-mistakes-projects' className='pt-0'>
        <CampaignHeading id='planning-mistakes-projects'>בתים שתכננתי.</CampaignHeading>
        <ProjectTiles linked={false} />
      </Section>

      <Section spacing='tight' aria-labelledby='planning-mistakes-inside' className='pt-0'>
        <CampaignHeading id='planning-mistakes-inside' sub='חמישה עמודים מתוך 20.'>
          הציצו פנימה.
        </CampaignHeading>
        <Carousel
          label='עמודים מהמדריך'
          items={GUIDE_PAGES}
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

      <Section spacing='tight' aria-labelledby='planning-mistakes-chapters' className='pt-0'>
        <CampaignHeading id='planning-mistakes-chapters'>תשע טעויות. תשעה פרקים.</CampaignHeading>
        <ol className='mb-3 grid gap-3 sm:grid-cols-2 md:mb-4 md:gap-4 lg:grid-cols-3'>
          {PLANNING_MISTAKES_CHAPTERS.map((chapter, index) => (
            <li key={chapter.title} className='flex gap-5 rounded-tile bg-surface-raised p-6 md:p-8'>
              <span aria-hidden className='w-8 shrink-0 text-h1 font-extrabold leading-none text-ink'>
                {index + 1}
              </span>
              <div>
                <h3 className='text-h3 font-bold text-ink'>{chapter.title}</h3>
                <p className='mt-1 text-body text-ink-muted'>{chapter.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className='grid gap-8 rounded-tile bg-primary-deep p-6 text-on-dark md:grid-cols-2 md:p-10'>
          <div className='flex flex-col items-start justify-between gap-6'>
            <ShekelAmount value={PLANNING_MISTAKES_PRICE} className='text-mega' />
            <OrderButtons href={PLANNING_MISTAKES_ORDER_HREF} payHref={`#${PLANNING_MISTAKES_PAY_ID}`} />
          </div>
          <ul className='flex flex-col gap-3'>
            {PLANNING_MISTAKES_INCLUDED.map((item) => (
              <li key={item} className='flex items-start gap-3 text-lead leading-snug'>
                <Check aria-hidden strokeWidth={2.5} className='mt-1 size-5 shrink-0' />
                {item}
              </li>
            ))}
          </ul>
          <p className='border-t border-on-dark/25 pt-5 text-small text-on-dark/85 md:col-span-2'>{PLANNING_MISTAKES_DISCLAIMER}</p>
        </div>
      </Section>

      <Section id={PLANNING_MISTAKES_PAY_ID} spacing='tight' aria-labelledby='planning-mistakes-steps' className='scroll-mt-nav pt-0'>
        <CampaignHeading id='planning-mistakes-steps'>איך מזמינים?</CampaignHeading>
        <BitSteps steps={PLANNING_MISTAKES_STEPS} paidHref={PLANNING_MISTAKES_PAID_HREF} />
      </Section>

      <Section spacing='tight' container='narrow' aria-labelledby='planning-mistakes-faq' className='pt-0'>
        <CampaignHeading id='planning-mistakes-faq'>שאלות נפוצות</CampaignHeading>
        <Faq items={PLANNING_MISTAKES_FAQ} />
      </Section>

      <Section spacing='tight' aria-labelledby='planning-mistakes-closing' className='pt-0'>
        <div className='relative isolate flex min-h-[32rem] flex-col items-start justify-end gap-6 overflow-hidden rounded-tile p-6 text-on-dark md:p-12'>
          <Photo image={SITE_IMAGES.houseEvening} className='absolute inset-0 -z-20 size-full' />
          <div aria-hidden className='absolute inset-0 -z-10 bg-gradient-to-t from-primary-deep/95 via-primary-deep/50 to-primary-deep/10' />
          <h2 id='planning-mistakes-closing' className='max-w-4xl text-balance text-mega'>
            {planningMistakesClosing.lines.map((line) => (
              <span key={line} className='block'>
                {line}
              </span>
            ))}
          </h2>
          <OrderButtons href={PLANNING_MISTAKES_ORDER_HREF} payHref={`#${PLANNING_MISTAKES_PAY_ID}`} />
        </div>
      </Section>
    </>
  );
}
