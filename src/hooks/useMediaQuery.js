import { useCallback, useSyncExternalStore } from 'react';

/**
 * Tracks a CSS media query and stays in sync when it changes.
 *
 * useSyncExternalStore is the right primitive here: matchMedia is an external
 * store, so React reads it during render and subscribes for updates without a
 * setState inside an effect (which would cause a cascading render).
 *
 * Used to decide whether the WebGL hero scene is allowed to load at all. The
 * snapshot is read synchronously, so the first render already knows the answer
 * and the fallback never swaps out after paint.
 */
export default function useMediaQuery(query) {
  const subscribe = useCallback((onStoreChange) => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return () => {};
    }

    const mediaQuery = window.matchMedia(query);
    mediaQuery.addEventListener('change', onStoreChange);
    return () => mediaQuery.removeEventListener('change', onStoreChange);
  }, [query]);

  const getSnapshot = useCallback(() => (
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia(query).matches
      : false
  ), [query]);

  const getServerSnapshot = () => false;

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}