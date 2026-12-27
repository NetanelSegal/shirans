import { Phone } from 'lucide-react';
import { ButtonLink, buttonStyles } from '@/components/ui/Button';
import { PHONE_DISPLAY, PHONE_HREF } from '@/constants/contact';

interface OrderButtonsProps {
  href: string;
  label?: string;
  /** An in-page anchor to the payment steps. When given, ordering comes first and WhatsApp is for questions. */
  payHref?: string;
}

/** A campaign page's actions, always together and always on a dark band: order, WhatsApp, or call. */
export function OrderButtons({ href, payHref, label = payHref ? 'שאלה בוואטסאפ' : 'להזמנה בוואטסאפ' }: OrderButtonsProps) {
  return (
    <div className='flex flex-wrap gap-3'>
      {payHref && (
        <a href={payHref} className={buttonStyles({ variant: 'light' })}>
          להזמנה
        </a>
      )}
      <ButtonLink to={href} variant={payHref ? 'outline' : 'light'}>
        {label}
      </ButtonLink>
      <ButtonLink to={PHONE_HREF} variant='outline' aria-label={`התקשרו ${PHONE_DISPLAY}`} className='px-3.5'>
        <Phone aria-hidden strokeWidth={1.75} className='size-5' />
      </ButtonLink>
    </div>
  );
}
