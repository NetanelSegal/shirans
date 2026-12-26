import type { LineIconName } from '@/components/ui/LineIcon';
import { PLAN_CHECK_PATH, PLAN_CHECK_PRICE } from '@/data/plan-check';
import { SERVICE_PAGES } from '@/data/service-pages';
import { SITE_IMAGES, type SiteImage } from './siteImages';

export interface Service {
  /** The slug of the service's own page; also its anchor id. */
  id: string;
  /** Where the card links. */
  href: string;
  title: string;
  description: string;
  icon: LineIconName;
  image: SiteImage;
  /** Extra classes for an image that isn't a plain photo, such as the plan-check cutout. */
  imageClassName?: string;
}

/** Derived from the service pages themselves, so a card and its page can never disagree. */
const PAGE_SERVICES: Service[] = SERVICE_PAGES.filter((page) => page.listed !== false).map((page) => ({
  id: page.slug,
  href: `/${page.slug}`,
  title: page.cardTitle ?? page.title,
  description: page.cardDescription,
  icon: page.icon,
  image: page.cardImage,
}));

/** The fixed-price plan review. It has a campaign page of its own, not a service page. */
export const PLAN_CHECK_SERVICE: Service = {
  id: 'plan-check',
  href: PLAN_CHECK_PATH,
  title: 'בדיקת תוכנית',
  description: `כבר יש לכם תוכנית? לפני שמאשרים, אעבור עליה ואסמן מה לתקן. ${PLAN_CHECK_PRICE} ₪.`,
  icon: 'checklist',
  image: SITE_IMAGES.planCheckHouse,
  imageClassName: 'bg-primary-deep object-contain p-4',
};

/** What Shiran offers: the one list the home page and the services page both render. */
export const SERVICES: Service[] = [...PAGE_SERVICES, PLAN_CHECK_SERVICE];
