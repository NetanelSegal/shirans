import { MessageCircle, Phone } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from '@/constants/contact';
import { trackContactClick } from '@/lib/analytics';
import { cn } from '@/lib/cn';

/**
 * WhatsApp and call as two round icon buttons, for the navbar. Most ad clicks
 * come from phones, where these are the shortest path to a conversation.
 */
export function NavQuickContact({ className }: { className?: string }) {
  const circle =
    'inline-flex size-10 items-center justify-center rounded-full border border-on-dark/40 text-on-dark transition-colors duration-150 ease-out hover-capable:hover:border-on-dark hover-capable:hover:bg-on-dark/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-dark';
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <a
        href={WHATSAPP_HREF}
        target='_blank'
        rel='noopener noreferrer'
        aria-label='שליחת הודעת וואטסאפ לשירן'
        title='וואטסאפ'
        className={circle}
        onClick={() => trackContactClick('whatsapp', 'navbar')}
      >
        <MessageCircle className='size-5' strokeWidth={1.5} aria-hidden />
      </a>
      <a
        href={PHONE_HREF}
        aria-label={`התקשרו לשירן ${PHONE_DISPLAY}`}
        title={PHONE_DISPLAY}
        className={circle}
        onClick={() => trackContactClick('phone', 'navbar')}
      >
        <Phone className='size-5' strokeWidth={1.5} aria-hidden />
      </a>
    </div>
  );
}
