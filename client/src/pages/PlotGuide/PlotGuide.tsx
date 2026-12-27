import { Check } from 'lucide-react';
import { AboutShiran } from '@/components/Campaign/AboutShiran';
import { CampaignHeading } from '@/components/Campaign/CampaignHeading';
import { GuideHero } from '@/components/Campaign/GuideHero';
import { OrderForm } from '@/components/Campaign/OrderForm';
import { OrderButtons } from '@/components/Campaign/OrderButtons';
import { PaySteps } from '@/components/Campaign/PaySteps';
import { ProjectTiles } from '@/components/Campaign/ProjectTiles';
import { QuestionPanel } from '@/components/Campaign/QuestionPanel';
import { ReviewTiles } from '@/components/Campaign/ReviewTiles';
import { GUIDE_COVER, GUIDE_PAGES } from '@/components/PlotGuide/guidePages';
import { PlotFit } from '@/components/PlotGuide/PlotFit';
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
  PLOT_GUIDE_CHAPTERS,
  PLOT_GUIDE_DISCLAIMER,
  PLOT_GUIDE_FAQ,
  PLOT_GUIDE_INCLUDED,
  PLOT_GUIDE_ORDER_HREF,
  PLOT_GUIDE_PATH,
  PLOT_GUIDE_PAY_HREF,
  PLOT_GUIDE_PAY_ID,
  PLOT_GUIDE_PRICE,
  PLOT_GUIDE_QUESTIONS,
  PLOT_GUIDE_STEPS,
  plotGuideAbout,
  plotGuideClosing,
  plotGuideHero,
} from '@/data/plot-guide';

/**
 * The landing page of Shiran's paid guide for families about to buy a plot: a
 * campaign page, in the look of /plan-check. No download here:
 * the buyer leaves a phone and email, pays in Bit, and she sends the PDF herself.
 */
export default function PlotGuide() {
  const meta = getPageMeta(PLOT_GUIDE_PATH);

  return (
    <>
      <PageSeo title={meta.title} description={meta.description} path={PLOT_GUIDE_PATH} />
      <ServiceStructuredData
        name={plotGuideHero.name}
        description={meta.description}
        path={PLOT_GUIDE_PATH}
        faq={PLOT_GUIDE_FAQ}
        price={PLOT_GUIDE_PRICE}
      />

      <GuideHero
        id='plot-guide'
        {...plotGuideHero}
        price={PLOT_GUIDE_PRICE}
        orderHref={PLOT_GUIDE_ORDER_HREF}
        payHref={`#${PLOT_GUIDE_PAY_ID}`}
        cover={GUIDE_COVER}
        behind={[GUIDE_PAGES[0].url, GUIDE_PAGES[3].url]}
      />

      <Section spacing='tight' aria-labelledby='plot-guide-questions'>
        <CampaignHeading id='plot-guide-questions'>רגע לפני שחותמים.</CampaignHeading>
        <QuestionPanel items={PLOT_GUIDE_QUESTIONS} image={SITE_IMAGES.processStep5} />
      </Section>

      <Section spacing='tight' aria-labelledby='plot-guide-fit' className='pt-0'>
        <CampaignHeading id='plot-guide-fit' sub='הזיזו את הפס, ותראו מה קורה לבית.'>
          אותו שטח. בית אחר.
        </CampaignHeading>
        <PlotFit />
      </Section>

      <Section spacing='tight' aria-labelledby='plot-guide-about' className='pt-0'>
        <AboutShiran id='plot-guide-about' title={plotGuideAbout.title} text={plotGuideAbout.short} />
      </Section>

      <Section spacing='tight' aria-labelledby='plot-guide-testimonials' className='pt-0'>
        <CampaignHeading id='plot-guide-testimonials'>משפחות מספרות עליי.</CampaignHeading>
        <ReviewTiles />
      </Section>

      <Section spacing='tight' aria-labelledby='plot-guide-projects' className='pt-0'>
        <CampaignHeading id='plot-guide-projects'>בתים שתכננתי.</CampaignHeading>
        <ProjectTiles linked={false} />
      </Section>

      <Section spacing='tight' aria-labelledby='plot-guide-inside' className='pt-0'>
        <CampaignHeading id='plot-guide-inside' sub='חמישה עמודים מתוך 30.'>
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

      <Section spacing='tight' aria-labelledby='plot-guide-chapters' className='pt-0'>
        <CampaignHeading id='plot-guide-chapters'>מה יש במדריך?</CampaignHeading>
        <ol className='mb-3 grid gap-3 sm:grid-cols-2 md:mb-4 md:gap-4 lg:grid-cols-3'>
          {PLOT_GUIDE_CHAPTERS.map((chapter, index) => (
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
            <ShekelAmount value={PLOT_GUIDE_PRICE} className='text-mega' />
            <OrderButtons href={PLOT_GUIDE_ORDER_HREF} payHref={`#${PLOT_GUIDE_PAY_ID}`} />
          </div>
          <ul className='flex flex-col gap-3'>
            {PLOT_GUIDE_INCLUDED.map((item) => (
              <li key={item} className='flex items-start gap-3 text-lead leading-snug'>
                <Check aria-hidden strokeWidth={2.5} className='mt-1 size-5 shrink-0' />
                {item}
              </li>
            ))}
          </ul>
          <p className='border-t border-on-dark/25 pt-5 text-small text-on-dark/85 md:col-span-2'>{PLOT_GUIDE_DISCLAIMER}</p>
        </div>
      </Section>

      <Section id={PLOT_GUIDE_PAY_ID} spacing='tight' aria-labelledby='plot-guide-steps' className='scroll-mt-nav pt-0'>
        <CampaignHeading id='plot-guide-steps'>איך מזמינים?</CampaignHeading>
        <OrderForm id='plot-guide' product={plotGuideHero.name} price={PLOT_GUIDE_PRICE} helpHref={PLOT_GUIDE_ORDER_HREF}>
          <PaySteps steps={PLOT_GUIDE_STEPS} payHref={PLOT_GUIDE_PAY_HREF} price={PLOT_GUIDE_PRICE} />
        </OrderForm>
      </Section>

      <Section spacing='tight' container='narrow' aria-labelledby='plot-guide-faq' className='pt-0'>
        <CampaignHeading id='plot-guide-faq'>שאלות נפוצות</CampaignHeading>
        <Faq items={PLOT_GUIDE_FAQ} />
      </Section>

      <Section spacing='tight' aria-labelledby='plot-guide-closing' className='pt-0'>
        <div className='relative isolate flex min-h-[32rem] flex-col items-start justify-end gap-6 overflow-hidden rounded-tile p-6 text-on-dark md:p-12'>
          <Photo image={SITE_IMAGES.stoneGableHouse} className='absolute inset-0 -z-20 size-full' />
          <div aria-hidden className='absolute inset-0 -z-10 bg-gradient-to-t from-primary-deep/95 via-primary-deep/50 to-primary-deep/10' />
          <h2 id='plot-guide-closing' className='max-w-4xl text-balance text-mega'>
            {plotGuideClosing.lines.map((line) => (
              <span key={line} className='block'>
                {line}
              </span>
            ))}
          </h2>
          <OrderButtons href={PLOT_GUIDE_ORDER_HREF} payHref={`#${PLOT_GUIDE_PAY_ID}`} />
        </div>
      </Section>
    </>
  );
}
