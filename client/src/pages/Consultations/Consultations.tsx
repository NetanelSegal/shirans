import PageSeo from '@/components/Seo/PageSeo';
import { FixedPriceCard } from '@/components/FixedPriceServices/FixedPriceCard';
import { ButtonLink } from '@/components/ui/Button';
import { Faq } from '@/components/ui/Faq';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getPageMeta } from '@/constants/pageMeta';
import { SITE_IMAGES } from '@/constants/siteImages';
import { cn } from '@/lib/cn';
import { FIXED_PRICE_FAQ, FIXED_PRICE_GROUPS, FIXED_PRICE_STEPS } from '@/data/fixed-price-services';

const PATH = '/consultations';

export default function Consultations() {
  const meta = getPageMeta(PATH);

  return (
    <>
      <PageSeo title={meta.title} description={meta.description} path={PATH} />
      <PageHero
        titleId='consultations-hero-title'
        image={SITE_IMAGES.kitchenIsland}
        title='פגישות ושירותים במחיר קבוע'
        subtitle='צריכים עזרה בשלב מסוים? פגישה ממוקדת, מחיר ידוע מראש, ותשובות שאפשר לעבוד איתן.'
      />

      <Section tone='sunken' spacing='tight' aria-label='איך זה עובד'>
        <ol className='grid gap-8 md:grid-cols-3'>
          {FIXED_PRICE_STEPS.map((step, index) => (
            <li key={step.title} className='flex flex-col gap-2'>
              <span className='text-h2 text-accent'>{index + 1}</span>
              <h2 className='text-h3 text-ink'>{step.title}</h2>
              <p className='text-body text-ink-muted'>{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {FIXED_PRICE_GROUPS.map((group, index) => (
        <Section
          key={group.id}
          tone={index % 2 === 1 ? 'soft' : 'surface'}
          aria-labelledby={`${group.id}-heading`}
        >
          <SectionHeading
            id={`${group.id}-heading`}
            title={group.title}
            subtitle={group.subtitle}
            align='start'
            className='mb-8 md:mb-12'
          />
          <ul
            className={cn(
              'grid gap-6 md:grid-cols-2',
              group.services.length === 3 && 'xl:grid-cols-3',
            )}
          >
            {group.services.map((service) => (
              <li key={service.id}>
                <FixedPriceCard service={service} />
              </li>
            ))}
          </ul>
        </Section>
      ))}

      <Section tone='dark' aria-labelledby='credit-heading'>
        <div className='flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between'>
          <SectionHeading
            id='credit-heading'
            tone='dark'
            title='ממשיכים לפרויקט מלא? הסכום יורד מהמחיר'
            subtitle='כל שירות כאן הוא גם הצעד הראשון לבית שלכם.'
            align='start'
          />
          <ButtonLink to='/services' variant='light' arrow>
            לכל שירותי התכנון
          </ButtonLink>
        </div>
      </Section>

      <Section container='narrow' aria-labelledby='faq-heading'>
        <SectionHeading id='faq-heading' title='שאלות נפוצות' align='start' className='mb-8' />
        <Faq items={FIXED_PRICE_FAQ} />
      </Section>
    </>
  );
}
