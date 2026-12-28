import type { ReactNode } from 'react';
import { Logo } from '@/components/Brand/Logo';
import { Container } from '@/components/ui/Section';
import { EMAIL, PHONE_DISPLAY, PHONE_HREF } from '@/constants/contact';

/**
 * The frame of a landing page that stands apart from the site: Shiran's logo,
 * the page, and who to contact. No menu and no links into the site, so the
 * only thing to do here is order. The privacy policy stays, as on every page.
 */
export function StandaloneFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <header className='absolute inset-x-0 top-0 z-10 text-on-dark'>
        <Container className='flex h-nav items-center'>
          <Logo className='h-10 md:h-11' />
        </Container>
      </header>
      <main className='min-h-[60svh] overflow-x-clip'>{children}</main>
      <footer className='border-t border-line/60 bg-surface text-small text-ink-muted'>
        <Container className='flex flex-wrap items-center gap-x-6 gap-y-3 py-8'>
          <p>© {new Date().getFullYear()} שירן גלעד, אדריכלות ועיצוב פנים</p>
          <a href={PHONE_HREF} className='underline-offset-4 hover-capable:hover:underline'>
            {PHONE_DISPLAY}
          </a>
          <a href={`mailto:${EMAIL}`} className='underline-offset-4 hover-capable:hover:underline'>
            {EMAIL}
          </a>
          <a href='/privacy' target='_blank' rel='noopener' className='underline underline-offset-4'>
            מדיניות פרטיות
          </a>
        </Container>
      </footer>
    </>
  );
}
