import PageSeo from '@/components/Seo/PageSeo';
import { StagePicker } from '@/components/FixedPriceServices/StagePicker';
import { ButtonLink } from '@/components/ui/Button';
import { Faq } from '@/components/ui/Faq';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getPageMeta } from '@/constants/pageMeta';
import { SITE_IMAGES } from '@/constants/siteImages';
import { CONSULTATIONS_PATH, SHARED_FAQ } from '@/data/fixed-price-services';

/**
 * The hub: the visitor picks the stage they are in and sees only the few
 * services made for it. Each tile leads to that service's own landing page.
 */
export default function Consultations() {
  const meta = getPageMeta(CONSULTATIONS_PATH);

  return (
    <>
      <PageSeo title={meta.title} description={meta.description} path={CONSULTATIONS_PATH} />
      <PageHero
        titleId='consultations-hero-title'
        image={SITE_IMAGES.poolHouse}
        title='שירותים במחיר קבוע'
        subtitle='עזרה ממוקדת בדיוק בשלב שבו אתם נמצאים. מחיר ידוע מראש, בזום או אצלכם, בכל הארץ.'
      />

      <Section aria-labelledby='stage-heading'>
        <SectionHeading
          id='stage-heading'
          title='באיזה שלב אתם?'
          align='start'
          className='mb-8 md:mb-10'
        />
        <StagePicker />
      </Section>

      <Section tone='dark' spacing='tight' aria-labelledby='credit-heading'>
        <div className='flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between'>
          <SectionHeading
            id='credit-heading'
            tone='dark'
            title='ממשיכים לפרויקט מלא? הסכום יורד מהמחיר'
            align='start'
          />
          <ButtonLink to='/services' variant='light' arrow>
            לליווי מלא
          </ButtonLink>
        </div>
      </Section>

      <Section container='narrow' aria-labelledby='faq-heading'>
        <SectionHeading id='faq-heading' title='שאלות נפוצות' align='start' className='mb-8' />
        <Faq items={SHARED_FAQ} />
      </Section>
    </>
  );
}
