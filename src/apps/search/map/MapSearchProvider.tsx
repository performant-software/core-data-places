import { ReactNode, useCallback, useEffect, useRef } from 'react';
import { useGeoSearch, useInfiniteHits, useInstantSearch, useSearchBox } from 'react-instantsearch';
import { PersistentSearchStateContextProvider } from '@performant-software/core-data';

const DEBUG = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('debug-search');

const debug = (...args: unknown[]) => {
  if (DEBUG) {
    console.log('[search]', Math.round(performance.now()), ...args);
  }
};

/**
 * Says whether the passed results are those of the page that the search state points at. Once a later page has
 * been requested, InstantSearch points `results._state` at the new search state, so the two page numbers differ
 * until that page arrives.
 */
const isCurrentPage = (results: any) => (
  !!results && !results.__isArtificial && (results._state?.page || 0) === (results.page || 0)
);

const MapSearchProvider = (props: { children: ReactNode }) => {
  const geoSearch = useGeoSearch();
  const infiniteHits = useInfiniteHits();
  const searchBox = useSearchBox();
  const { status } = useInstantSearch();

  const latest = useRef(infiniteHits);
  latest.current = infiniteHits;

  useEffect(() => {
    const { results, isLastPage } = infiniteHits;
    debug('results', { page: results?.page, nbPages: results?.nbPages, isLastPage, status });
  }, [infiniteHits.results]);

  /**
   * Asks for the next page only when no other page has been asked for since the latest results arrived.
   */
  const showMore = useCallback(() => {
    // Temporary workaround for performant-software/react-components#618, which moves this check into the core-data
    // package. The package asks for the next page on a timer each time its cache changes, and the first page can
    // change the cache twice. Two timers then ask for two pages at once, and the hits of one page are lost. Remove
    // this once the package carries the fix.
    const { results, showMore: showNextPage } = latest.current;
    const forward = isCurrentPage(results);

    debug('showMore', { page: results?.page, statePage: results?._state?.page, forward });

    if (forward) {
      showNextPage();
    }
  }, []);

  return (
    <PersistentSearchStateContextProvider
      infiniteHits={{ ...infiniteHits, showMore }}
      geoSearch={geoSearch}
      searchBox={searchBox}
    >
      { props.children }
    </PersistentSearchStateContextProvider>
  )
};

export default MapSearchProvider;
