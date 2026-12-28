import { GUIDE_COVER } from '@/components/PlotGuide/guidePages';
import { ButtonLink } from '@/components/ui/Button';
import { ShekelAmount } from '@/components/ui/ShekelAmount';
import { PLOT_GUIDE_PATH, PLOT_GUIDE_PRICE, plotGuideArticleBox } from '@/data/plot-guide';

/** The paid plot guide, offered at the end of the article on the same subject. */
export function PlotGuideBox() {
  return (
    <aside
      aria-labelledby='plot-guide-box-title'
      className='flex items-center gap-5 rounded-panel bg-primary-deep p-5 text-on-dark sm:gap-10 sm:p-10'
    >
      <img
        src={GUIDE_COVER.url}
        alt={GUIDE_COVER.alt}
        width={760}
        height={1076}
        loading='lazy'
        className='h-auto w-28 shrink-0 sm:w-44'
      />
      <div>
        <h2 id='plot-guide-box-title' className='text-h3 font-semibold text-balance'>
          {plotGuideArticleBox.title}
        </h2>
        <p className='mt-2 text-small sm:text-body'>{plotGuideArticleBox.text}</p>
        <div className='mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-6'>
          <ShekelAmount value={PLOT_GUIDE_PRICE} className='text-h3 font-semibold' />
          <ButtonLink to={PLOT_GUIDE_PATH} variant='light' size='sm' arrow>
            {plotGuideArticleBox.cta}
          </ButtonLink>
        </div>
      </div>
    </aside>
  );
}
