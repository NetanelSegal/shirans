import { ButtonLink } from '@/components/ui/Button';
import { ShekelAmount } from '@/components/ui/ShekelAmount';
import { buildWhatsAppHref } from '@/constants/contact';
import { buildOrderMessage, type FixedPriceService } from '@/data/fixed-price-services';

/** One bookable service: who it's for, what's included, the price, and an order button. */
export function FixedPriceCard({ service }: { service: FixedPriceService }) {
  const headingId = `${service.id}-title`;

  return (
    <article
      id={service.id}
      aria-labelledby={headingId}
      className='flex h-full scroll-mt-[calc(var(--nav-height)+1.5rem)] flex-col gap-5 rounded-card bg-surface-raised p-7 shadow-card md:p-8'
    >
      <header className='flex flex-col gap-2'>
        <h3 id={headingId} className='text-h3 text-ink'>
          {service.title}
        </h3>
        <p className='text-body text-ink-muted'>{service.forWho}</p>
      </header>

      <dl className='flex flex-col gap-2 border-y border-line/70 py-4'>
        {service.prices.map((price) => (
          <div key={price.amount} className='flex items-baseline justify-between gap-4'>
            <dt className='text-small text-ink-muted'>{price.label ?? 'מחיר'}</dt>
            <dd className='text-h3 text-ink'>
              <ShekelAmount value={price.amount} />
            </dd>
          </div>
        ))}
        <p className='text-small text-ink-subtle'>{service.format}</p>
      </dl>

      <ul className='flex list-disc flex-col gap-2 ps-5 text-body text-ink-muted'>
        {service.includes.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {service.note && <p className='text-small font-semibold text-ink'>{service.note}</p>}

      <ButtonLink
        to={buildWhatsAppHref(buildOrderMessage(service))}
        variant='primary'
        size='sm'
        className='mt-auto self-start'
        aria-label={`להזמנת ${service.title} בוואטסאפ`}
      >
        להזמנה
      </ButtonLink>
    </article>
  );
}
