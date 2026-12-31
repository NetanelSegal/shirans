import { lazy, useState, type ComponentType } from 'react';

type PageModule = { default: ComponentType };

export type LazyPage = ComponentType & { preload: () => Promise<void> };

/**
 * React.lazy for a page, plus `preload()` to fetch the page's code ahead of
 * the first render. A preloaded page renders at once: React.lazy alone would
 * still show the loader for a moment, even with the code already there.
 */
export function lazyPage(load: () => Promise<PageModule>): LazyPage {
  const Lazy = lazy(load);
  let loaded: ComponentType | null = null;

  function Page() {
    // Chosen once per mount, so a late preload never remounts the page.
    const [Component] = useState<ComponentType>(() => loaded ?? Lazy);
    return <Component />;
  }

  return Object.assign(Page, {
    preload: async () => {
      loaded = (await load()).default;
    },
  });
}
