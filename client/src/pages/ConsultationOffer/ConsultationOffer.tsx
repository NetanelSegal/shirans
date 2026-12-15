import { Navigate, useParams } from 'react-router-dom';
import PageSeo from '@/components/Seo/PageSeo';
import { ServiceStructuredData } from '@/components/Seo/StructuredData';
import EnterAnimation from '@/components/animations/EnterAnimation';
import { OfferTile } from '@/components/FixedPriceServices/OfferTile';
import { ButtonLink, buttonStyles } from '@/components/ui/Button';
import { Faq } from '@/components/ui/Faq';
import { IconCircle, LineIcon } from '@/components/ui/LineIcon';
import { PageHero } from '@/components/ui/PageHero';
import { Photo } from '@/components/ui/Photo';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ShekelAmount } from '@/components/ui/ShekelAmount';
import { buildWhatsAppHref } from '@/constants/contact';
import { getPageMeta, type StaticPagePath } from '@/constants/pageMeta';
import { SITE_IMAGES } from '@/constants/siteImages';
import { EXPERIENCE_STATS } from '@/data/home-content';
import {
  CONSULTATIONS_PATH,
  SHARED_FAQ,
  buildOrderMessage,
  getFixedPriceService,
  lowestPrice,
  offerPath,
  servicesInStage,
  type FixedPriceService,
} from '@/data/fixed-price-services';
import Testimonials from '@/pages/Home/components/Testimonials';
import { getOfferLanding } from '@/data/offer-landings';
import { MistakesSection } from '@/components/FixedPriceServices/landing/MistakesSection';
import { GallerySection } from '@/components/FixedPriceServices/landing/GallerySection';
import { PackagesSection } from '@/components/FixedPriceServices/landing/PackagesSection';
import { StickyOrderBar } from '@/components/FixedPriceServices/landing/StickyOrderBar';
import { LandingHero } from '@/components/FixedPriceServices/landing/LandingHero';
import { KitchenDeliverables } from '@/components/FixedPriceServices/landing/kitchen/KitchenDeliverables';
import { cn } from '@/lib/cn';

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * One fixed-price service as a landing page of its own, built to be promoted
 * on its own (an ad, a story link): the price and the order button sit on the
 * first screen, then why, what's included, how it works, proof and questions.
 */
function OfferPage({ service }: { service: FixedPriceService }) {
  const path = offerPath(service);
  const meta = getPageMeta(path as StaticPagePath);
  const orderHref = buildWhatsAppHref(buildOrderMessage(service));
  const faq = [...service.faq, ...SHARED_FAQ];
  const related = servicesInStage(service.stage).filter((s) => s.slug !== service.slug);
  /** A promoted service gets the selling blocks; the rest keep the plain page. */
  const landing = getOfferLanding(service.slug);
  const fromPrice = service.prices.length > 1;

  return (
    <>
      <PageSeo title={meta.title} description={meta.description} path={path} />
      <ServiceStructuredData name={service.title} description={meta.description} path={path} faq={faq} />
      {landing ? (
        <LandingHero
          titleId={`${service.slug}-hero-title`}
          eyebrow={landing.hero.eyebrow}
          title={landing.headline}
          subtitle={service.subtitle}
          fromAmount={lowestPrice(service)}
          priceNote={landing.hero.priceNote}
          orderHref={orderHref}
          image={SITE_IMAGES[service.image]}
          detailImage={landing.hero.detailImage}
          deliverables={landing.hero.deliverables}
          watermark={landing.hero.watermark}
        />
      ) : (
        <PageHero
          titleId={`${service.slug}-hero-title`}
          image={SITE_IMAGES[service.image]}
          title={landing?.headline ?? service.title}
          subtitle={service.subtitle}
          size={landing ? 'tall' : 'page'}
        >
          <p className='flex flex-wrap items-baseline gap-x-3 gap-y-1 text-on-dark'>
            {fromPrice && <span className='text-small text-on-dark/85'>החל מ-</span>}
            <ShekelAmount value={service.prices[0].amount} className='text-h2' />
            <span className='text-small text-on-dark/85'>{service.format}</span>
          </p>
          <ul className='flex flex-wrap gap-x-6 gap-y-2'>
            {EXPERIENCE_STATS.map((stat) => (
              <li key={stat.label} className='flex items-baseline gap-2 text-on-dark'>
                <span className='text-h3 font-semibold' dir='ltr'>{stat.value}</span>
                <span className='text-small text-on-dark/85'>{stat.label}</span>
              </li>
            ))}
          </ul>
          <div className='mt-3 flex flex-wrap gap-3'>
            <ButtonLink to={orderHref} variant='light'>
              להזמנה בוואטסאפ
            </ButtonLink>
            {landing && (
              <a href='#packages' className={buttonStyles({ variant: 'outline' })}>
                לחבילות ולמחירים
              </a>
            )}
          </div>
        </PageHero>
      )}

      {landing && <MistakesSection id={`${service.slug}-mistakes-heading`} mistakes={landing.mistakes} />}
      {landing?.showcase === 'kitchen' && <KitchenDeliverables />}
      {landing && <PackagesSection id={`${service.slug}-packages-heading`} packages={landing.packages} />}

      {/* Why it matters. */}
      {!landing && (
      <Section aria-labelledby={`${service.slug}-intro-heading`}>
        <EnterAnimation>
          <div className='grid items-center gap-10 md:grid-cols-2 md:gap-16'>
            <Photo
              image={SITE_IMAGES[service.introImage]}
              sizes='(min-width: 768px) 50vw, 100vw'
              className='aspect-[4/3] w-full object-cover shadow-card'
            />
            <div className='flex flex-col gap-5'>
              <SectionHeading id={`${service.slug}-intro-heading`} title={service.intro.title} align='start' />
              {service.intro.body.map((paragraph) => (
                <p key={paragraph} className='max-w-measure text-body text-ink-muted'>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </EnterAnimation>
      </Section>
      )}

      {landing && (
        <GallerySection
          id={`${service.slug}-gallery-heading`}
          gallery={landing.gallery}
          beforeAfter={landing.beforeAfter}
        />
      )}

      {/* What you get. */}
      {!landing && (
      <Section tone='soft' aria-labelledby={`${service.slug}-includes-heading`}>
        <EnterAnimation>
          <SectionHeading id={`${service.slug}-includes-heading`} title='מה מקבלים' className='mb-10 md:mb-14' />
          <ul
            className={cn(
              'grid gap-px bg-line/70 sm:grid-cols-2',
              service.includes.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3',
            )}
          >
            {service.includes.map((item) => (
              <li key={item.title} className='flex flex-col items-center gap-3 bg-surface-soft px-5 py-8 text-center'>
                <LineIcon name={item.icon} className='size-9 text-accent' />
                <h3 className='text-h3 text-ink'>{item.title}</h3>
                <p className='text-small text-ink-muted'>{item.description}</p>
              </li>
            ))}
          </ul>
        </EnterAnimation>
      </Section>
      )}

      {/* How it works, beside the price. */}
      <Section
        tone={landing ? 'soft' : 'surface'}
        container={landing ? 'narrow' : 'default'}
        aria-labelledby={`${service.slug}-steps-heading`}
      >
        <EnterAnimation>
          <div className={cn('grid gap-12', !landing && 'lg:grid-cols-[1.2fr_1fr] lg:gap-16')}>
            <div>
              <SectionHeading
                id={`${service.slug}-steps-heading`}
                title='איך זה עובד'
                align='start'
                className='mb-8'
              />
              <ol className='relative'>
                <span aria-hidden className='absolute bottom-6 top-6 start-6 w-px bg-line' />
                {service.steps.map((step, index) => (
                  <li key={step.title} className='relative grid grid-cols-[3rem_1fr] gap-x-5 py-4 md:gap-x-8'>
                    <IconCircle variant='soft' className='relative z-10 self-start text-body font-semibold'>
                      <span dir='ltr'>{pad(index + 1)}</span>
                    </IconCircle>
                    <div className='flex flex-col gap-1 pt-2'>
                      <h3 className='text-h3 text-ink'>{step.title}</h3>
                      <p className='max-w-measure text-body text-ink-muted'>{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {!landing && (
            <aside
              aria-labelledby={`${service.slug}-price-heading`}
              className='flex flex-col gap-5 self-start bg-primary-deep p-7 text-on-dark md:p-9'
            >
              <h2 id={`${service.slug}-price-heading`} className='text-h3'>
                המחיר
              </h2>
              <dl className='flex flex-col gap-3'>
                {service.prices.map((price) => (
                  <div key={price.amount} className='flex items-baseline justify-between gap-4 border-b border-on-dark/20 pb-3'>
                    <dt className='text-small text-on-dark/85'>{price.label ?? service.format}</dt>
                    <dd className='text-h2'>
                      <ShekelAmount value={price.amount} />
                    </dd>
                  </div>
                ))}
              </dl>
              {service.prices.length > 1 && <p className='text-small text-on-dark/85'>{service.format}</p>}
              {service.note && <p className='text-small font-semibold'>{service.note}</p>}
              <p className='text-small text-on-dark/85'>ממשיכים לפרויקט מלא? הסכום יורד מהמחיר.</p>
              <a href={orderHref} target='_blank' rel='noopener noreferrer' className={buttonStyles({ variant: 'light', className: 'self-start' })}>
                להזמנה בוואטסאפ
              </a>
            </aside>
            )}
          </div>
        </EnterAnimation>
      </Section>

      <Section container='narrow' containerClassName='max-w-5xl' aria-labelledby={`${service.slug}-testimonials-heading`}>
        <EnterAnimation>
          <SectionHeading id={`${service.slug}-testimonials-heading`} title='מה אומרים לקוחות' className='mb-10' />
          <Testimonials />
        </EnterAnimation>
      </Section>

      <Section container='narrow' aria-labelledby={`${service.slug}-faq-heading`}>
        <SectionHeading id={`${service.slug}-faq-heading`} title='שאלות נפוצות' align='start' className='mb-8' />
        <Faq items={faq} />
      </Section>

      {landing && (
        <Section tone='dark' aria-labelledby={`${service.slug}-closing-heading`}>
          <div className='flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between'>
            <SectionHeading
              id={`${service.slug}-closing-heading`}
              tone='dark'
              title={landing.closing.title}
              subtitle={landing.closing.body}
              align='start'
            />
            <ButtonLink to={orderHref} variant='light' size='lg' className='shrink-0'>
              להזמנה בוואטסאפ
            </ButtonLink>
          </div>
        </Section>
      )}

      {related.length > 0 && (
        <Section tone='soft' aria-labelledby={`${service.slug}-related-heading`}>
          <SectionHeading
            id={`${service.slug}-related-heading`}
            title='עוד באותו שלב'
            align='start'
            action={
              <ButtonLink to={CONSULTATIONS_PATH} variant='text' arrow>
                לכל השירותים
              </ButtonLink>
            }
            className='mb-8 md:mb-10'
          />
          <ul className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            {related.map((other) => (
              <li key={other.slug}>
                <OfferTile service={other} />
              </li>
            ))}
          </ul>
        </Section>
      )}

      {landing && <StickyOrderBar amount={service.prices[0].amount} from={fromPrice} href={orderHref} />}
    </>
  );
}

/** Resolves the slug from the URL; an unknown one falls back to the hub. */
export default function ConsultationOffer() {
  const { slug = '' } = useParams();
  const service = getFixedPriceService(slug);
  if (!service) return <Navigate to={CONSULTATIONS_PATH} replace />;
  return <OfferPage service={service} />;
}
