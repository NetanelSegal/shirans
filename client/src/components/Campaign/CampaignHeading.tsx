import type { ReactNode } from 'react';

/** A campaign page's section heading: heavy and tight, like the covers of Shiran's posts. */
export function CampaignHeading({ id, children, sub }: { id: string; children: ReactNode; sub?: string }) {
  return (
    <div className='mb-7 md:mb-12'>
      <h2 id={id} className='text-balance text-h1 font-extrabold leading-none'>
        {children}
      </h2>
      {sub && <p className='mt-4 max-w-measure text-lead text-ink-muted'>{sub}</p>}
    </div>
  );
}
