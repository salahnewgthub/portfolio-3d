import { useState } from 'react';
import useMediaQuery from './useMediaQuery';
import useReducedMotion from './useReducedMotion';

/**
 * Decides whether the Three.js hero scene may load.
 *
 * The scene chunk is ~925 kB and blocks the main thread for over a second on a
 * throttled mobile CPU, so it is not worth loading on a phone. Below 768px the
 * static fallback is shown instead, which keeps the hero looking finished
 * without paying for WebGL.
 *
 * Three conditions must all hold:
 *   - the viewport is at least 768px wide
 *   - the visitor has not asked for reduced motion
 *   - the browser has not signalled Save-Data
 *
 * The width check is a live media query, so resizing across the breakpoint
 * tears the canvas down or brings it back without a reload.
 */
const MIN_SCENE_WIDTH_QUERY = '(min-width: 768px)';

function prefersSaveData() {
  if (typeof navigator === 'undefined') {
    return false;
  }

  const connection = navigator.connection
    || navigator.mozConnection
    || navigator.webkitConnection;

  return Boolean(connection?.saveData);
}

export default function useHeroSceneAllowed() {
  const wideEnough = useMediaQuery(MIN_SCENE_WIDTH_QUERY);
  const reducedMotion = useReducedMotion();
  const [saveData] = useState(prefersSaveData);

  return wideEnough && !reducedMotion && !saveData;
}