import { Check, MessageCircle, Phone } from 'lucide-react';
import PageSeo from '@/components/Seo/PageSeo';
import { Logo } from '@/components/Brand/Logo';
import { ContactForm } from '@/components/Contact/ContactForm';
import { MOBILE_CONTACT_BAR_SPACE, MobileContactBar } from '@/components/Contact/QuickContactLinks';
import { Faq } from '@/components/ui/Faq';
import { IconCircle, LineIcon, type LineIconName } from '@/components/ui/LineIcon';
import { Photo } from '@/components/ui/Photo';
import { Container, Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { buttonStyles } from '@/components/ui/Button';
import { PHONE_DISPLAY, PHONE_HREF, buildWhatsAppHref } from '@/constants/contact';
import { SITE_IMAGES } from '@/constants/siteImages';
import { trackContactClick } from '@/lib/analytics';
import { cn } from '@/lib/cn';
import Testimonials from '@/pages/Home/components/Testimonials';
import {
  LANDING_ABOUT,
  LANDING_CTA,
  LANDING_FAQ,
  LANDING_HERO,
  LANDING_INCLUDES,
  LANDING_PAINS,
  LANDING_PATH,
  LANDING_SETTINGS,
  LANDING_STEPS,
} from '@/data/landing-private-house';

/**
 * A paid-ads landing page for building a private house in a city or in a
 * settlement's expansion neighbourhood (Shiran asked to leave nachalot out).
 *
 * Built for one job — a visitor leaves their details — so it has no site menu
 * and no footer links that lead away: the form is on the first screen and
 * again at the end, with WhatsApp and call always one tap away. It is kept out
 * of search results (noindex) so it never competes with the service pages.
 * The copy lives in data/landing-private-house.ts.
 */

const WHATSAPP_HREF = buildWhatsAppHref('היי שירן, הגעתי מהאתר. אנחנו מתכננים לבנות בית פרטי ואשמח לשיחת היכרות.');

function FormCard({ id, title }: { id: string; title: string }) {
  return (
    <div id={id} className='rounded-card bg-surface-raised p-6 text-ink shadow-raised md:p-8'>
      <h2 className='text-h3 text-ink'>{title}</h2>
      <p className='mt-1 mb-5 text-small text-ink-muted'>{LANDING_HERO.formNote}</p>
      <ContactForm submitLabel={LANDING_HERO.formButton} />
    </div>
  );
}

function QuickButtons({ tone, placement }: { tone: 'dark' | 'light'; placement: string }) {
  return (
    <div className='flex flex-wrap gap-3'>
      <a
        href={WHATSAPP_HREF}
        target='_blank'
        rel='noopener noreferrer'
        className={buttonStyles({ variant: tone === 'dark' ? 'light' : 'primary' })}
        onClick={() => trackContactClick('whatsapp', placement)}
      >
        <MessageCircle className='size-5' aria-hidden />
        וואטסאפ
      </a>
      <a
        href={PHONE_HREF}
        className={buttonStyles({ variant: tone === 'dark' ? 'outline' : 'secondary' })}
        onClick={() => trackContactClick('phone', placement)}
      >
        <Phone className='size-5' aria-hidden />
        <span dir='ltr'>{PHONE_DISPLAY}</span>
      </a>
    </div>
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

      {/* Hero: the promise, proof, and the form, all on the first screen. */}
      <header className='relative isolate overflow-hidden bg-primary-deep text-on-dark'>
        <Photo
          image={SITE_IMAGES.servicePrivate}
          priority
          className='absolute inset-0 -z-20 size-full object-cover'
        />
        <div aria-hidden className='absolute inset-0 -z-10 bg-primary-deep/80' />
        <Container className='flex items-center justify-between py-5'>
          <Logo className='h-10 text-on-dark' />
          <a
            href={PHONE_HREF}
            className='hidden items-center gap-2 text-small font-semibold text-on-dark sm:inline-flex'
            onClick={() => trackContactClick('phone', 'landing_header')}
          >
            <Phone className='size-4' aria-hidden />
            <span dir='ltr'>{PHONE_DISPLAY}</span>
          </a>
        </Container>
        <Container className='grid gap-10 pt-6 pb-16 md:pb-24 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16'>
          <div className='flex flex-col gap-6'>
            <p className='text-small font-semibold text-on-dark/80'>{LANDING_HERO.eyebrow}</p>
            <h1 className='text-display text-balance text-on-dark'>{LANDING_HERO.title}</h1>
            <p className='max-w-measure text-lead text-on-dark/90'>{LANDING_HERO.subtitle}</p>
            <ul className='flex flex-col gap-3'>
              {LANDING_HERO.points.map((point) => (
                <li key={point} className='flex items-start gap-3 text-body text-on-dark'>
                  <Check aria-hidden className='mt-1 size-5 shrink-0' strokeWidth={2} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            {/* Phones get the fixed WhatsApp and call bar instead. */}
            <div className='hidden lg:block'>
              <QuickButtons tone='dark' placement='landing_hero' />
            </div>
          </div>
          <FormCard id='lead-form' title={LANDING_HERO.formTitle} />
        </Container>
      </header>

      <main>
        {/* The worries a family brings to the first meeting. */}
        <Section aria-labelledby='pains-heading'>
          <SectionHeading id='pains-heading' title={LANDING_PAINS.title} subtitle={LANDING_PAINS.subtitle} className='mb-10' />
          <ul className='grid gap-5 md:grid-cols-2'>
            {LANDING_PAINS.items.map((item) => (
              <li key={item.title} className='flex flex-col gap-2 rounded-card bg-surface-raised p-6 shadow-card'>
                <h3 className='text-h3 text-ink'>{item.title}</h3>
                <p className='text-body text-ink-muted'>{item.body}</p>
              </li>
            ))}
          </ul>
          <p className='mx-auto mt-10 max-w-measure text-center text-lead text-ink'>{LANDING_PAINS.answer}</p>
        </Section>

        {/* What Shiran does, end to end. */}
        <Section tone='soft' aria-labelledby='includes-heading'>
          <SectionHeading id='includes-heading' title={LANDING_INCLUDES.title} subtitle={LANDING_INCLUDES.subtitle} className='mb-10' />
          <ul className='grid gap-px bg-line/70 sm:grid-cols-2 lg:grid-cols-4'>
            {LANDING_INCLUDES.items.map((item) => (
              <li key={item.title} className='flex flex-col items-center gap-3 bg-surface-soft px-5 py-8 text-center'>
                <LineIcon name={item.icon as LineIconName} className='size-9 text-accent' />
                <h3 className='text-h3 text-ink'>{item.title}</h3>
                <p className='text-small text-ink-muted'>{item.body}</p>
              </li>
            ))}
          </ul>
        </Section>

        {/* City plot or a settlement's expansion neighbourhood. */}
        <Section aria-labelledby='settings-heading'>
          <div className='grid items-center gap-10 md:grid-cols-2 md:gap-16'>
            <div className='flex flex-col gap-6'>
              <SectionHeading id='settings-heading' title={LANDING_SETTINGS.title} align='start' />
              {LANDING_SETTINGS.items.map((item) => (
                <div key={item.title} className='flex flex-col gap-2'>
                  <h3 className='text-h3 text-ink'>{item.title}</h3>
                  <p className='max-w-measure text-body text-ink-muted'>{item.body}</p>
                </div>
              ))}
            </div>
            <Photo
              image={SITE_IMAGES.ctaHouse}
              sizes='(min-width: 768px) 50vw, 100vw'
              className='aspect-[4/3] w-full shadow-card'
            />
          </div>
        </Section>

        {/* The road, with honest time ranges. */}
        <Section tone='sunken' aria-labelledby='steps-heading'>
          <SectionHeading id='steps-heading' title={LANDING_STEPS.title} subtitle={LANDING_STEPS.subtitle} className='mb-10' />
          <ol className='mx-auto flex max-w-3xl flex-col'>
            {LANDING_STEPS.items.map((step, index) => (
              <li key={step.title} className='grid grid-cols-[3rem_1fr] gap-x-5 py-5 md:gap-x-8'>
                <IconCircle variant='soft' className='text-body font-semibold'>
                  <span dir='ltr'>{String(index + 1).padStart(2, '0')}</span>
                </IconCircle>
                <div className='flex flex-col gap-1 pt-2'>
                  <h3 className='text-h3 text-ink'>
                    {step.title}
                    {step.time && <span className='ms-3 text-small font-normal text-ink-muted'>{step.time}</span>}
                  </h3>
                  <p className='max-w-measure text-body text-ink-muted'>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {/* Families who built with her. */}
        <Section aria-labelledby='testimonials-heading' container='narrow' containerClassName='max-w-5xl'>
          <SectionHeading id='testimonials-heading' title='מה אומרות המשפחות' className='mb-10' />
          <Testimonials />
        </Section>

        {/* Who she is. */}
        <Section tone='soft' aria-labelledby='about-heading'>
          <div className='grid items-center gap-10 md:grid-cols-[1fr_1.3fr] md:gap-16'>
            <Photo
              image={SITE_IMAGES.shiranPortrait}
              sizes='(min-width: 768px) 40vw, 100vw'
              className='aspect-[4/5] w-full max-w-sm justify-self-center shadow-card'
            />
            <div className='flex flex-col gap-5'>
              <SectionHeading id='about-heading' title={LANDING_ABOUT.title} align='start' />
              {LANDING_ABOUT.body.map((paragraph) => (
                <p key={paragraph} className='max-w-measure text-body text-ink-muted'>
                  {paragraph}
                </p>
              ))}
              <ul className='flex flex-wrap gap-x-8 gap-y-3'>
                {LANDING_ABOUT.stats.map((stat) => (
                  <li key={stat.label} className='flex items-baseline gap-2'>
                    <span className='text-h2 text-accent-strong' dir='ltr'>
                      {stat.value}
                    </span>
                    <span className='text-small text-ink-muted'>{stat.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* Questions people ask before they call. */}
        <Section aria-labelledby='faq-heading' container='narrow'>
          <SectionHeading id='faq-heading' title='שאלות שעולות לפני שמתחילים' align='start' className='mb-8' />
          <Faq items={LANDING_FAQ} />
        </Section>

        {/* Closing: the same form again, for those who read to the end. */}
        <Section tone='dark' aria-labelledby='cta-heading'>
          <div className='grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16'>
            <div className='flex flex-col gap-5'>
              <h2 id='cta-heading' className='text-h1 text-balance text-on-dark'>
                {LANDING_CTA.title}
              </h2>
              <p className='max-w-measure text-lead text-on-dark/90'>{LANDING_CTA.body}</p>
              <QuickButtons tone='dark' placement='landing_cta' />
            </div>
            <FormCard id='lead-form-end' title={LANDING_HERO.formTitle} />
          </div>
        </Section>
      </main>

      <footer className={cn('bg-primary-deep py-6 text-center text-small text-on-dark/70')}>
        © {new Date().getFullYear()} שירן גלעד — אדריכלות ועיצוב פנים
      </footer>
      <div aria-hidden className={MOBILE_CONTACT_BAR_SPACE} />
      <MobileContactBar />
    </>
  );
}
