'use client';

import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

let mediaQuery: MediaQueryList | undefined;

const getMediaQuery = () => {
  if (typeof window === 'undefined') return undefined;
  if (!mediaQuery) mediaQuery = window.matchMedia(QUERY);
  return mediaQuery;
};

const subscribe = (callback: () => void) => {
  const query = getMediaQuery();
  if (!query) return () => {};
  query.addEventListener('change', callback);
  return () => query.removeEventListener('change', callback);
};

const getSnapshot = () => getMediaQuery()?.matches ?? false;

const getServerSnapshot = () => false;

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}