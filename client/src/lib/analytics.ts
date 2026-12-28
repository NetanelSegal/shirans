import { envConfig, isPreviewDeploy } from '@/config/env';

/**
 * Site measurement for Google Ads: loads Google Tag Manager or a GA4 tag, and
 * reports a lead when a visitor's form actually goes through.
 *
 * Nothing loads unless an ID is set in the env (see client/.env.example), and
 * never on a preview deploy, so test visits don't count as traffic or leads.
 * With a GTM container the conversions are wired up inside GTM; with a GA4 ID
 * alone the lead event is sent straight to GA4 (and to Google Ads, if its
 * conversion ID and label are set too).
 */

/** The event name Google uses for a lead, in both GA4 and GTM. */
const LEAD_EVENT = 'generate_lead';

/** GA4's own name for starting to pay. The payment itself happens on Grow's page, which the site can't see. */
const CHECKOUT_EVENT = 'begin_checkout';

export type LeadSource = 'contact_form' | 'cost_calculator';

type DataLayerEntry = Record<string, unknown> | IArguments;

declare global {
  interface Window {
    dataLayer?: DataLayerEntry[];
    gtag?: (...args: unknown[]) => void;
  }
}

let started = false;

function isEnabled(): boolean {
  const { gtmId, ga4Id } = envConfig.analytics;
  return !isPreviewDeploy && !!(gtmId || ga4Id);
}

function loadScript(src: string): void {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function startGtm(gtmId: string): void {
  window.dataLayer!.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  loadScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`);
}

function startGtag(tagIds: string[]): void {
  // gtag must push `arguments` itself, not an array: that is the shape gtag.js reads.
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  tagIds.forEach((id) => window.gtag!('config', id));
  loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(tagIds[0])}`);
}

/** Call once at startup. Safe to call when nothing is configured. */
export function initAnalytics(): void {
  if (started || !isEnabled()) return;
  started = true;

  window.dataLayer = window.dataLayer ?? [];
  const { gtmId, ga4Id, adsId } = envConfig.analytics;

  if (gtmId) startGtm(gtmId);
  else startGtag([ga4Id, adsId].filter(Boolean));

  document.addEventListener('click', handleLinkClick, { capture: true });
}

export type ContactChannelKind = 'whatsapp' | 'phone' | 'email';

/** Which contact channel a link opens, or null for any other link. */
function contactChannelOf(href: string): ContactChannelKind | null {
  if (href.startsWith('tel:')) return 'phone';
  if (href.startsWith('mailto:')) return 'email';
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return 'whatsapp';
  return null;
}

/** A link to one of Shiran's fixed-price payment pages at Grow. */
function isPaymentLink(href: string): boolean {
  return href.startsWith('https://pay.grow.link/');
}

/**
 * One listener for every WhatsApp, call, email and payment link on the site, so a
 * new button anywhere (a page, an article body, the footer) is measured without
 * remembering to wire it. A link can name where it sits with
 * data-track-placement; otherwise the page path stands in.
 */
function handleLinkClick(event: MouseEvent): void {
  const link = (event.target as Element | null)?.closest?.('a[href]');
  if (!link) return;
  const href = link.getAttribute('href') ?? '';
  const channel = contactChannelOf(href);
  if (!channel && !isPaymentLink(href)) return;
  const placement =
    link.closest('[data-track-placement]')?.getAttribute('data-track-placement') ??
    window.location.pathname;
  if (channel) trackContactClick(channel, placement);
  else trackPaymentClick(placement, Number(link.closest('[data-track-price]')?.getAttribute('data-track-price')));
}

/**
 * Report a tap on a payment button. Not a sale: the buyer may still leave
 * Grow's page without paying. The price comes from data-track-price.
 */
export function trackPaymentClick(placement: string, price: number): void {
  if (!isEnabled()) return;
  const params = { placement, currency: 'ILS', value: price };
  if (envConfig.analytics.gtmId) {
    window.dataLayer?.push({ event: CHECKOUT_EVENT, ...params });
    return;
  }
  window.gtag?.('event', CHECKOUT_EVENT, params);
}

/**
 * Report a tap on a WhatsApp, call or email link (sent for every such link by
 * the listener above). Not a lead by itself (the chat or
 * call may never happen), so it is its own event: in GTM/GA4 it can be marked
 * as a secondary conversion.
 */
export function trackContactClick(channel: ContactChannelKind, placement: string): void {
  if (!isEnabled()) return;
  const params = { contact_channel: channel, placement };
  if (envConfig.analytics.gtmId) {
    window.dataLayer?.push({ event: 'contact_click', ...params });
    return;
  }
  window.gtag?.('event', 'contact_click', params);
}

/**
 * Report a lead. Call only after the form was really received, never on
 * click or on a failed send, so Google Ads counts real leads only.
 */
export function trackLead(source: LeadSource): void {
  if (!isEnabled()) return;
  const { gtmId, adsId, adsLeadLabel } = envConfig.analytics;

  if (gtmId) {
    window.dataLayer?.push({ event: LEAD_EVENT, lead_source: source });
    return;
  }

  window.gtag?.('event', LEAD_EVENT, { lead_source: source });
  if (adsId && adsLeadLabel) {
    window.gtag?.('event', 'conversion', { send_to: `${adsId}/${adsLeadLabel}` });
  }
}
