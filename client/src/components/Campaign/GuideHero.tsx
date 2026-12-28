import { RotatingHeadline } from '@/components/Campaign/RotatingHeadline';
import { OrderButtons } from '@/components/Campaign/OrderButtons';
import { Container } from '@/components/ui/Section';
import { ShekelAmount } from '@/components/ui/ShekelAmount';

interface GuideHeroProps {
  /** Prefix of the heading's id, unique to the page. */
  id: string;
  name: string;
  /** Shown one at a time; the first is the one search engines and screen readers get. */
  questions: string[];
  subtitle: string;
  price: number;
  orderHref: string;
  payHref: string;
  cover: { url: string; alt: string };
  /** The two pages that peek out behind the cover: the right one, then the left. */
  behind: [string, string];
}

const PAGE = 'absolute top-0 aspect-[760/1076] w-full rounded-card shadow-overlay';

/** The first screen: a question people ask themselves, the guide itself, the price and the order button. */
export function GuideHero({ id, name, questions, subtitle, price, orderHref, payHref, cover, behind }: GuideHeroProps) {
  const [right, left] = behind;
  return (
    <section
      aria-labelledby={`${id}-title`}
      className='relative isolate overflow-hidden rounded-b-tile bg-primary-deep text-on-dark'
    >
      <Container className='grid items-center gap-x-10 pb-10 pt-[calc(var(--nav-height)+1.25rem)] lg:min-h-svh lg:grid-cols-[1.15fr_1fr]'>
        <div className='lg:self-end'>
          <RotatingHeadline id={`${id}-title`} name={name} questions={questions} />
        </div>

        <div className='mx-auto my-8 w-44 sm:w-60 lg:row-span-2 lg:w-[min(20rem,20vw,48svh)] lg:-translate-x-6'>
          <div className='relative aspect-[760/1076]'>
            <img src={left} alt='' className={`${PAGE} -translate-x-[38%] translate-y-[5%] -rotate-[9deg]`} />
            <img src={right} alt='' className={`${PAGE} translate-x-[38%] translate-y-[5%] rotate-[9deg]`} />
            <img src={cover.url} alt={cover.alt} width={760} height={1076} className={PAGE} />
          </div>
        </div>

        <div className='flex flex-col gap-5 lg:mt-8 lg:self-start'>
          <p className='max-w-measure text-lead text-on-dark/85'>{subtitle}</p>
          <div className='flex flex-wrap items-center gap-x-6 gap-y-4'>
            <ShekelAmount value={price} className='text-h1 font-bold' />
            <OrderButtons href={orderHref} payHref={payHref} />
          </div>
        </div>
      </Container>
    </section>
  );
}
