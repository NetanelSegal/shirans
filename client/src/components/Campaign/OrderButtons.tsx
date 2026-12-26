import { Phone } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { PHONE_DISPLAY, PHONE_HREF } from '@/constants/contact';

/** A campaign page's two actions, always together and always on a dark band: order on WhatsApp, or call. */
export function OrderButtons({ href, label = 'להזמנה בוואטסאפ' }: { href: string; label?: string }) {
  return (
    <div className='flex flex-wrap gap-3'>
      <ButtonLink to={href} variant='light'>
        {label}
      </ButtonLink>
      <ButtonLink to={PHONE_HREF} variant='outline' aria-label={`התקשרו ${PHONE_DISPLAY}`} className='px-3.5'>
        <Phone aria-hidden strokeWidth={1.75} className='size-5' />
      </ButtonLink>
    </div>
  );
}
