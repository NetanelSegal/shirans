import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { StandaloneFrame } from './StandaloneFrame';
import Navbar from '../Navbar';
import Footer from '../Footer';
import PageLoader from '@/components/Loader/PageLoader';
import { ContactBand } from '@/components/Contact/ContactBand';
import { PreviewBanner } from '@/components/PreviewBanner';
import { BusinessStructuredData } from '@/components/Seo/StructuredData';
import { hasPhotoHero } from '@/constants/navigation';
import { cn } from '@/lib/cn';

/** Pages that end without the contact band: they have their own form or closing call, or are a funnel. */
const NO_CONTACT_BAND_PATHS = ['/contact', '/calculator', '/calculator/result', '/plan-check', '/login', '/register'];
/** Landing pages that stand apart from the site, with no menu and no footer links. Reached only by a direct link. */
const STANDALONE_PATHS = ['/plot-guide', '/planning-mistakes'];
const NO_FOOTER_PATHS = ['/login', '/register', '/calculator'];

export default function Layout() {
  const { pathname } = useLocation();
  const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
  const overPhoto = hasPhotoHero(path);

  if (STANDALONE_PATHS.includes(path)) {
    return (
      <>
        <BusinessStructuredData />
        <PreviewBanner />
        <StandaloneFrame>
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </StandaloneFrame>
      </>
    );
  }

  return (
    <>
      <BusinessStructuredData />
      <PreviewBanner />
      <Navbar overPhoto={overPhoto} />
      <main className={cn('min-h-[60svh] overflow-x-clip', !overPhoto && 'pt-nav')}>
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      {!NO_CONTACT_BAND_PATHS.includes(path) && <ContactBand path={path} />}
      {!NO_FOOTER_PATHS.includes(path) && <Footer />}
    </>
  );
}
