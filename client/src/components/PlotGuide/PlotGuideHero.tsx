import { RotatingHeadline } from '@/components/Campaign/RotatingHeadline';
import { OrderButtons } from '@/components/Campaign/OrderButtons';
import { Container } from '@/components/ui/Section';
import { ShekelAmount } from '@/components/ui/ShekelAmount';
import { PLOT_GUIDE_ORDER_HREF, PLOT_GUIDE_PAY_ID, PLOT_GUIDE_PRICE, plotGuideHero } from '@/data/plot-guide';
import { GUIDE_COVER, GUIDE_PAGES } from './guidePages';

const [behindRight, , , behindLeft] = GUIDE_PAGES;
const PAGE = 'absolute top-0 aspect-[760/1076] w-full rounded-card shadow-overlay';

/** The first screen: a question people ask themselves, the guide itself, the price and the order button. */
export function PlotGuideHero() {
  return (
    <section
      aria-labelledby='plot-guide-title'
      className='relative isolate overflow-hidden rounded-b-tile bg-primary-deep text-on-dark'
    >
      <Container className='grid items-center gap-x-10 pb-10 pt-[calc(var(--nav-height)+1.25rem)] lg:min-h-svh lg:grid-cols-[1.15fr_1fr]'>
        <div className='lg:self-end'>
          <RotatingHeadline id='plot-guide-title' name={plotGuideHero.name} questions={plotGuideHero.questions} />
        </div>

        <div className='mx-auto my-8 w-44 sm:w-60 lg:row-span-2 lg:w-[min(20rem,20vw,48svh)] lg:-translate-x-6'>
          <div className='relative aspect-[760/1076]'>
            <img src={behindLeft.url} alt='' className={`${PAGE} -translate-x-[38%] translate-y-[5%] -rotate-[9deg]`} />
            <img src={behindRight.url} alt='' className={`${PAGE} translate-x-[38%] translate-y-[5%] rotate-[9deg]`} />
            <img src={GUIDE_COVER.url} alt={GUIDE_COVER.alt} width={760} height={1076} className={PAGE} />
          </div>
        </div>

        <div className='flex flex-col gap-5 lg:mt-8 lg:self-start'>
          <p className='max-w-measure text-lead text-on-dark/85'>{plotGuideHero.subtitle}</p>
          <div className='flex flex-wrap items-center gap-x-6 gap-y-4'>
            <ShekelAmount value={PLOT_GUIDE_PRICE} className='text-h1 font-bold' />
            <OrderButtons href={PLOT_GUIDE_ORDER_HREF} payHref={`#${PLOT_GUIDE_PAY_ID}`} />
          </div>
        </div>
      </Container>
    </section>
  );
}
