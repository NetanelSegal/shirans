import { MessageCircle, Phone, Quote, Star } from 'lucide-react';
import { optimizeCloudinaryImageUrl, getMainImageUrl } from '@shirans/shared';
import PageSeo from '@/components/Seo/PageSeo';
import { Logo } from '@/components/Brand/Logo';
import { ContactForm } from '@/components/Contact/ContactForm';
import { MOBILE_CONTACT_BAR_SPACE, MobileContactBar } from '@/components/Contact/QuickContactLinks';
import { Faq } from '@/components/ui/Faq';
import { LineIcon, type LineIconName } from '@/components/ui/LineIcon';
import { Photo } from '@/components/ui/Photo';
import { Container, Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { buttonStyles } from '@/components/ui/Button';
import { PHONE_DISPLAY, PHONE_HREF, buildWhatsAppHref } from '@/constants/contact';
import { SITE_IMAGES } from '@/constants/siteImages';
import { useProjects } from '@/hooks/useProjects';
import { trackContactClick } from '@/lib/analytics';
import { cn } from '@/lib/cn';
import { splitProjectTitle } from '@/utils/projectTitle';
import Testimonials from '@/pages/Home/components/Testimonials';
import {
  LANDING_ABOUT,
  LANDING_CTA,
  LANDING_FAQ,
  LANDING_GALLERY,
  LANDING_HERO,
  LANDING_INCLUDES,
  LANDING_PAINS,
  LANDING_PATH,
  LANDING_QUOTE,
  LANDING_SETTINGS,
  LANDING_STATS,
  LANDING_STEPS,
} from '@/data/landing-private-house';

/**
 * A paid-ads landing page for building a private house in a city or in a
 * settlement's expansion neighbourhood (Shiran asked to leave nachalot out).
 *
 * Built for one job, a visitor leaving their details: no site menu, a compact
 * form across the bottom of the first screen and a full one at the end, and
 * WhatsApp and call always one tap away. Her own projects carry the page, in a
 * large mosaic near the top. Kept out of search results (noindex) so it never
 * competes with the service pages. The copy lives in data/landing-private-house.ts.
 */

const WHATSAPP_HREF = buildWhatsAppHref('היי שירן, הגעתי מהאתר. אנחנו מתכננים לבנות בית פרטי ואשמח לשיחת היכרות.');

function QuickButtons({ placement, className }: { placement: string; className?: string }) {
  return (
    <div className={cn('flex flex-wrap gap-3', className)}>
      <a
        href={WHATSAPP_HREF}
        target='_blank'
        rel='noopener noreferrer'
        className={buttonStyles({ variant: 'light' })}
        onClick={() => trackContactClick('whatsapp', placement)}
      >
        <MessageCircle className='size-5' aria-hidden />
        וואטסאפ
      </a>
      <a
        href={PHONE_HREF}
        className={buttonStyles({ variant: 'outline' })}
        onClick={() => trackContactClick('phone', placement)}
      >
        <Phone className='size-5' aria-hidden />
        <span dir='ltr'>{PHONE_DISPLAY}</span>
      </a>
    </div>
  );
}

/** Her projects, large: the first tile spans two rows on desktop. */
function ProjectMosaic() {
  const { projects, isLoading } = useProjects();
  const tiles = projects.filter((project) => getMainImageUrl(project.media)).slice(0, 5);

  if (isLoading || tiles.length === 0) {
    return (
      <div className='grid gap-3 md:grid-cols-3 md:grid-rows-2'>
        {Array.from({ length: 5 }, (_, i) => (
          <div
            key={i}
            className={cn('aspect-[4/3] animate-pulse bg-surface-sunken', i === 0 && 'md:row-span-2 md:aspect-auto')}
          />
        ))}
      </div>
    );
  }

  return (
    <ul className='grid gap-3 md:grid-cols-3 md:grid-rows-2'>
      {tiles.map((project, i) => {
        const { name, tagline } = splitProjectTitle(project.title);
        const big = i === 0;
        return (
          <li
            key={project.id}
            className={cn('group relative overflow-hidden bg-surface-sunken', big ? 'aspect-[4/5] md:row-span-2 md:aspect-auto' : 'aspect-[4/3]')}
          >
            <img
              src={optimizeCloudinaryImageUrl(getMainImageUrl(project.media), big ? 1400 : 900)}
              alt={project.title}
              loading='lazy'
              className='size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]'
            />
            <div aria-hidden className='absolute inset-0 bg-gradient-to-t from-primary-deep/85 via-primary-deep/10 to-transparent' />
            <div className='absolute inset-x-0 bottom-0 p-5 text-on-dark md:p-6'>
              <p className={cn('text-balance text-on-dark', big ? 'text-h3 md:text-h2 md:max-w-sm' : 'text-h3')}>{name}</p>
              {tagline && <p className='mt-1 text-small text-on-dark/80'>{tagline}</p>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default function PrivateHouseLanding() {
  return (
    <>
      <PageSeo
        title={LANDING_HERO.seoTitle}
        description={LANDING_HERO.seoDescription}
        path={LANDING_PATH}
        noIndex
      />

      {/* Hero: a big photo, the promise, and a slim form across the bottom. */}
      <header className='relative isolate flex min-h-[92svh] flex-col overflow-hidden bg-primary-deep text-on-dark'>
        <Photo
          image={SITE_IMAGES.servicePrivate}
          priority
          className='absolute inset-0 -z-20 size-full object-cover'
        />
        <div aria-hidden className='absolute inset-0 -z-10 bg-gradient-to-l from-primary-deep/90 via-primary-deep/60 to-primary-deep/30' />
        <Container className='flex items-center justify-between py-5'>
          <Logo className='h-10 text-on-dark' />
          <QuickButtons placement='landing_header' className='hidden md:flex' />
        </Container>

        <Container className='flex flex-1 flex-col justify-center gap-6 py-10'>
          <p className='inline-flex items-center gap-2 self-start rounded-full border border-on-dark/40 px-4 py-1.5 text-small text-on-dark'>
            <Star className='size-4 fill-current' aria-hidden />
            {LANDING_HERO.eyebrow}
          </p>
          <h1 className='max-w-3xl text-display text-balance text-on-dark'>{LANDING_HERO.title}</h1>
          <p className='max-w-2xl text-lead text-on-dark/90'>{LANDING_HERO.subtitle}</p>
        </Container>

        <div className='border-t border-on-dark/15 bg-primary-deep/70 backdrop-blur-sm'>
          <Container className='flex flex-col gap-3 py-5'>
            <p id='lead-form' className='text-body font-semibold text-on-dark'>
              {LANDING_HERO.formTitle}
            </p>
            <div className='rounded-card bg-surface-raised p-4 text-ink shadow-raised'>
              <ContactForm compact submitLabel={LANDING_HERO.formButton} />
            </div>
          </Container>
        </div>
      </header>

      <main>
        {/* Proof in numbers, big. */}
        <section aria-label='במספרים' className='bg-primary text-on-dark'>
          <Container className='grid grid-cols-2 gap-y-8 py-10 md:grid-cols-4'>
            {LANDING_STATS.map((stat) => (
              <div key={stat.label} className='flex flex-col items-center gap-1 text-center'>
                <span className='text-display leading-none text-on-dark' dir='ltr'>
                  {stat.value}
                </span>
                <span className='text-small text-on-dark/80'>{stat.label}</span>
              </div>
            ))}
          </Container>
        </section>

        {/* Her work carries the page. */}
        <Section aria-labelledby='gallery-heading'>
          <SectionHeading id='gallery-heading' title={LANDING_GALLERY.title} subtitle={LANDING_GALLERY.subtitle} className='mb-10' />
          <ProjectMosaic />
        </Section>

        {/* The worries a family brings to the first meeting. */}
        <Section tone='soft' aria-labelledby='pains-heading'>
          <SectionHeading id='pains-heading' title={LANDING_PAINS.title} className='mb-10' />
          <ol className='grid gap-5 md:grid-cols-2'>
            {LANDING_PAINS.items.map((item, i) => (
              <li key={item.title} className='flex gap-5 rounded-card bg-surface-raised p-6 shadow-card md:p-8'>
                <span className='text-display leading-none text-accent' dir='ltr' aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className='flex flex-col gap-2'>
                  <h3 className='text-h3 text-ink'>{item.title}</h3>
                  <p className='text-body text-ink-muted'>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className='mx-auto mt-12 max-w-2xl text-center text-h3 text-balance text-ink'>{LANDING_PAINS.answer}</p>
        </Section>

        {/* One real client's words, big, over one of her houses. */}
        <section aria-label='המלצה' className='relative isolate overflow-hidden bg-primary-deep text-on-dark'>
          <Photo image={SITE_IMAGES.ctaHouse} className='absolute inset-0 -z-20 size-full object-cover' />
          <div aria-hidden className='absolute inset-0 -z-10 bg-primary-deep/75' />
          <Container className='flex flex-col items-center gap-6 py-24 text-center md:py-32'>
            <Quote className='size-12 -scale-x-100 text-on-dark/70' strokeWidth={1.25} aria-hidden />
            <blockquote className='max-w-3xl text-h1 text-balance text-on-dark'>{LANDING_QUOTE.text}</blockquote>
            <p className='text-body text-on-dark/80'>— {LANDING_QUOTE.author}</p>
          </Container>
        </section>

        {/* What she does, end to end, beside her at work. */}
        <Section aria-labelledby='includes-heading'>
          <div className='grid items-center gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16'>
            <Photo
              image={SITE_IMAGES.shiranKitchen}
              sizes='(min-width: 1024px) 40vw, 100vw'
              className='aspect-[4/5] w-full shadow-card lg:order-last'
            />
            <div className='flex flex-col gap-8'>
              <SectionHeading id='includes-heading' title={LANDING_INCLUDES.title} subtitle={LANDING_INCLUDES.subtitle} align='start' />
              <ul className='grid gap-6 sm:grid-cols-2'>
                {LANDING_INCLUDES.items.map((item) => (
                  <li key={item.title} className='flex flex-col gap-2'>
                    <LineIcon name={item.icon as LineIconName} className='size-9 text-accent' />
                    <h3 className='text-h3 text-ink'>{item.title}</h3>
                    <p className='text-body text-ink-muted'>{item.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* City plot or a settlement's expansion neighbourhood: two photo cards. */}
        <Section tone='soft' aria-labelledby='settings-heading'>
          <SectionHeading id='settings-heading' title={LANDING_SETTINGS.title} className='mb-10' />
          <ul className='grid gap-5 md:grid-cols-2'>
            {LANDING_SETTINGS.items.map((item, i) => (
              <li key={item.title} className='relative isolate flex min-h-[22rem] items-end overflow-hidden text-on-dark shadow-card'>
                <Photo
                  image={i === 0 ? SITE_IMAGES.servicesHero : SITE_IMAGES.processHero}
                  sizes='(min-width: 768px) 50vw, 100vw'
                  className='absolute inset-0 -z-20 size-full object-cover'
                />
                <div aria-hidden className='absolute inset-0 -z-10 bg-gradient-to-t from-primary-deep/90 via-primary-deep/40 to-transparent' />
                <div className='flex flex-col gap-2 p-6 md:p-8'>
                  <h3 className='text-h2 text-on-dark'>{item.title}</h3>
                  <p className='max-w-measure text-body text-on-dark/90'>{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        {/* The road, as a timeline with honest ranges. */}
        <Section aria-labelledby='steps-heading'>
          <SectionHeading id='steps-heading' title={LANDING_STEPS.title} subtitle={LANDING_STEPS.subtitle} className='mb-12' />
          <ol className='grid gap-6 md:grid-cols-5 md:gap-4'>
            {LANDING_STEPS.items.map((step, i) => (
              <li key={step.title} className='relative flex flex-col gap-2 border-t-2 border-accent pt-5'>
                <span className='text-h2 leading-none text-accent-strong' dir='ltr'>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className='text-h3 text-ink'>{step.title}</h3>
                {step.time && (
                  <span className='self-start rounded-full bg-surface-sunken px-3 py-1 text-small text-ink-muted'>{step.time}</span>
                )}
                <p className='text-small text-ink-muted'>{step.body}</p>
              </li>
            ))}
          </ol>
        </Section>

        {/* Families who built with her. */}
        <Section tone='soft' aria-labelledby='testimonials-heading' container='narrow' containerClassName='max-w-5xl'>
          <SectionHeading id='testimonials-heading' title='מה אומרות המשפחות' className='mb-10' />
          <Testimonials />
        </Section>

        {/* Who she is. */}
        <Section aria-labelledby='about-heading'>
          <div className='grid items-center gap-10 md:grid-cols-[1fr_1.3fr] md:gap-16'>
            <Photo
              image={SITE_IMAGES.shiranPortrait}
              sizes='(min-width: 768px) 40vw, 100vw'
              className='aspect-[4/5] w-full max-w-sm justify-self-center shadow-card'
            />
            <div className='flex flex-col gap-5'>
              <SectionHeading id='about-heading' title={LANDING_ABOUT.title} align='start' />
              {LANDING_ABOUT.body.map((paragraph) => (
                <p key={paragraph} className='max-w-measure text-lead text-ink-muted'>
                  {paragraph}
                </p>
              ))}
              <a href='#lead-form-end' className={buttonStyles({ variant: 'primary', className: 'self-start' })}>
                בואו נדבר על הבית שלכם
              </a>
            </div>
          </div>
        </Section>

        {/* Questions people ask before they call. */}
        <Section tone='soft' aria-labelledby='faq-heading' container='narrow'>
          <SectionHeading id='faq-heading' title='שאלות שעולות לפני שמתחילים' align='start' className='mb-8' />
          <Faq items={LANDING_FAQ} />
        </Section>

        {/* Closing: the full form, for those who read to the end. */}
        <Section tone='dark' aria-labelledby='cta-heading'>
          <div className='grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16'>
            <div className='flex flex-col gap-5'>
              <h2 id='cta-heading' className='text-display text-balance text-on-dark'>
                {LANDING_CTA.title}
              </h2>
              <p className='max-w-measure text-lead text-on-dark/90'>{LANDING_CTA.body}</p>
              <QuickButtons placement='landing_cta' />
            </div>
            <div id='lead-form-end' className='rounded-card bg-surface-raised p-6 text-ink shadow-raised md:p-8'>
              <ContactForm submitLabel={LANDING_HERO.formButton} />
            </div>
          </div>
        </Section>
      </main>

      <footer className='bg-primary-deep py-6 text-center text-small text-on-dark/70'>
        © {new Date().getFullYear()} שירן גלעד — אדריכלות ועיצוב פנים
      </footer>
      <div aria-hidden className={MOBILE_CONTACT_BAR_SPACE} />
      <MobileContactBar />
    </>
  );
}
