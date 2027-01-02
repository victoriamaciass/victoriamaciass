import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface ScrollPosition {
  x: number;
  y: number;
}

const STORAGE_KEY = 'vm_scroll_positions_v2';
const MAX_STORED_ENTRIES = 60;

function readStorageMap(): Record<string, ScrollPosition> {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, ScrollPosition>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function getStorageFallback(key: string): ScrollPosition | undefined {
  const parsed = readStorageMap();
  const pos = parsed[key];
  if (pos && typeof pos.x === 'number' && typeof pos.y === 'number') {
    return pos;
  }
  return undefined;
}

function writeStorageFallback(positions: Map<string, ScrollPosition>): void {
  try {
    const existing = readStorageMap();
    const merged = new Map<string, ScrollPosition>(Object.entries(existing));
    for (const [k, v] of positions.entries()) {
      merged.set(k, v);
    }
    const entries = Array.from(merged.entries()).slice(-MAX_STORED_ENTRIES);
    const obj: Record<string, ScrollPosition> = {};
    for (const [k, v] of entries) {
      obj[k] = v;
    }
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
  } catch {
    // Ignorar errores de acceso a sessionStorage
  }
}

function getReloadKey(pathname: string, search: string): string {
  return `reload:${pathname}${search}`;
}

function isBrowserReloadNavigation(): boolean {
  if (typeof window === 'undefined' || !window.performance?.getEntriesByType) {
    return false;
  }
  const entries = window.performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
  return entries[0]?.type === 'reload';
}

function instantScrollTo(x: number, y: number): void {
  const html = document.documentElement;
  const prevBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = 'auto';
  window.scrollTo({
    top: y,
    left: x,
    behavior: 'instant' as ScrollBehavior,
  });
  html.style.scrollBehavior = prevBehavior;
}

function scrollToHashElement(hash: string): boolean {
  if (!hash || hash === '#') return false;
  const rawId = hash.slice(1);
  let targetId = rawId;
  try {
    targetId = decodeURIComponent(rawId);
  } catch {
    targetId = rawId;
  }
  if (!targetId) return false;

  const element = document.getElementById(targetId);
  if (!element) return false;

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  element.scrollIntoView({
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });
  return true;
}

/**
 * Gestión global del scroll en React Router:
 * - Respeta la restauración nativa del navegador (`history.scrollRestoration` no se fuerza a 'manual').
 * - Al recargar una página o volver atrás/adelante en el historial (POP), nunca ejecuta
 *   `window.scrollTo(0, 0)` y conserva la posición previa con respaldo en sessionStorage.
 * - En navegaciones internas normales (PUSH / REPLACE) hacia otra ruta, lleva al inicio o al ancla #id.
 */
export const ScrollToTop: React.FC = () => {
  const location = useLocation();
  const navigationType = useNavigationType();

  const positionsRef = useRef<Map<string, ScrollPosition>>(new Map());
  const settledEntryKeyRef = useRef<string | null>(null);
  const settledPathRef = useRef<string | null>(null);
  const isInitialMountRef = useRef<boolean>(true);
  const isProgrammaticScrollRef = useRef<boolean>(false);
  const allowSavingRef = useRef<boolean>(false);

  const entryKey =
    location.key && location.key !== 'default'
      ? location.key
      : `${location.pathname}${location.search}${location.hash}`;

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const saveCurrentPosition = () => {
      if (isProgrammaticScrollRef.current || !allowSavingRef.current) return;

      const activeKey = settledEntryKeyRef.current;
      const activePath = settledPathRef.current;
      if (!activeKey || !activePath) return;

      const currentBrowserPath = `${window.location.pathname}${window.location.search}`;
      if (currentBrowserPath !== activePath) return;

      const pos: ScrollPosition = {
        x: window.scrollX || document.documentElement.scrollLeft || 0,
        y: window.scrollY || document.documentElement.scrollTop || 0,
      };

      positionsRef.current.set(activeKey, pos);
      positionsRef.current.set(
        getReloadKey(window.location.pathname, window.location.search),
        pos
      );
      if (positionsRef.current.size > MAX_STORED_ENTRIES) {
        const oldestKey = positionsRef.current.keys().next().value;
        if (oldestKey !== undefined) {
          positionsRef.current.delete(oldestKey);
        }
      }
      writeStorageFallback(positionsRef.current);
    };

    const handleUserScrollCancel = () => {
      if (isProgrammaticScrollRef.current) {
        isProgrammaticScrollRef.current = false;
      }
    };

    window.addEventListener('scroll', saveCurrentPosition, { passive: true });
    window.addEventListener('pagehide', saveCurrentPosition);
    window.addEventListener('beforeunload', saveCurrentPosition);
    window.addEventListener('wheel', handleUserScrollCancel, { passive: true });
    window.addEventListener('touchstart', handleUserScrollCancel, { passive: true });

    return () => {
      window.removeEventListener('scroll', saveCurrentPosition);
      window.removeEventListener('pagehide', saveCurrentPosition);
      window.removeEventListener('beforeunload', saveCurrentPosition);
      window.removeEventListener('wheel', handleUserScrollCancel);
      window.removeEventListener('touchstart', handleUserScrollCancel);
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (typeof window === 'undefined') return;

    const currentPath = `${location.pathname}${location.search}`;
    const prevPath = settledPathRef.current;
    const isSameDocumentPath = prevPath === currentPath;
    const reloadKey = getReloadKey(location.pathname, location.search);

    let rafId: number | null = null;
    let rafId2: number | null = null;

    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      settledEntryKeyRef.current = entryKey;
      settledPathRef.current = currentPath;

      if (location.hash) {
        allowSavingRef.current = true;
        scrollToHashElement(location.hash);
        return;
      }

      const isReload = isBrowserReloadNavigation();
      if (isReload || navigationType === 'POP') {
        const saved =
          positionsRef.current.get(entryKey) ??
          getStorageFallback(entryKey) ??
          (isReload ? getStorageFallback(reloadKey) : undefined);

        // Si el navegador ya restauró nativamente una posición > 0, no la sobrescribimos.
        if (saved && saved.y > 0 && window.scrollY === 0) {
          isProgrammaticScrollRef.current = true;
          instantScrollTo(saved.x, saved.y);
          rafId = window.requestAnimationFrame(() => {
            if (isProgrammaticScrollRef.current) {
              instantScrollTo(saved.x, saved.y);
            }
            rafId2 = window.requestAnimationFrame(() => {
              if (isProgrammaticScrollRef.current && Math.abs(window.scrollY - saved.y) > 4) {
                instantScrollTo(saved.x, saved.y);
              }
              isProgrammaticScrollRef.current = false;
              allowSavingRef.current = true;
            });
          });
          return () => {
            if (rafId !== null) window.cancelAnimationFrame(rafId);
            if (rafId2 !== null) window.cancelAnimationFrame(rafId2);
            isProgrammaticScrollRef.current = false;
            allowSavingRef.current = true;
          };
        }
      }

      // Nunca forzamos scrollTo(0, 0) en el montaje inicial.
      allowSavingRef.current = true;
      return;
    }

    // Navegación dentro de la misma ruta hacia o desde un ancla #id
    if (isSameDocumentPath && location.hash) {
      settledEntryKeyRef.current = entryKey;
      settledPathRef.current = currentPath;

      if (navigationType === 'POP') {
        const saved = positionsRef.current.get(entryKey) ?? getStorageFallback(entryKey);
        if (saved) {
          isProgrammaticScrollRef.current = true;
          instantScrollTo(saved.x, saved.y);
          rafId = window.requestAnimationFrame(() => {
            isProgrammaticScrollRef.current = false;
            allowSavingRef.current = true;
          });
          return () => {
            if (rafId !== null) window.cancelAnimationFrame(rafId);
            isProgrammaticScrollRef.current = false;
            allowSavingRef.current = true;
          };
        }
      }

      allowSavingRef.current = true;
      scrollToHashElement(location.hash);
      return;
    }

    if (navigationType === 'POP') {
      const saved =
        positionsRef.current.get(entryKey) ??
        getStorageFallback(entryKey) ??
        getStorageFallback(reloadKey);
      settledEntryKeyRef.current = entryKey;
      settledPathRef.current = currentPath;

      if (saved) {
        isProgrammaticScrollRef.current = true;
        instantScrollTo(saved.x, saved.y);
        rafId = window.requestAnimationFrame(() => {
          if (isProgrammaticScrollRef.current) {
            instantScrollTo(saved.x, saved.y);
          }
          rafId2 = window.requestAnimationFrame(() => {
            isProgrammaticScrollRef.current = false;
            allowSavingRef.current = true;
          });
        });
      } else if (location.hash) {
        allowSavingRef.current = true;
        scrollToHashElement(location.hash);
      } else {
        allowSavingRef.current = true;
      }
    } else {
      // Navegación interna normal (PUSH / REPLACE) hacia otra página
      settledEntryKeyRef.current = entryKey;
      settledPathRef.current = currentPath;

      if (location.hash && scrollToHashElement(location.hash)) {
        const pos = { x: window.scrollX || 0, y: window.scrollY || 0 };
        positionsRef.current.set(entryKey, pos);
        positionsRef.current.set(reloadKey, pos);
        writeStorageFallback(positionsRef.current);
        allowSavingRef.current = true;
      } else {
        isProgrammaticScrollRef.current = true;
        instantScrollTo(0, 0);
        const zeroPos = { x: 0, y: 0 };
        positionsRef.current.set(entryKey, zeroPos);
        positionsRef.current.set(reloadKey, zeroPos);
        writeStorageFallback(positionsRef.current);
        rafId = window.requestAnimationFrame(() => {
          if (isProgrammaticScrollRef.current) {
            instantScrollTo(0, 0);
          }
          isProgrammaticScrollRef.current = false;
          allowSavingRef.current = true;
        });
      }
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (rafId2 !== null) window.cancelAnimationFrame(rafId2);
      isProgrammaticScrollRef.current = false;
    };
  }, [entryKey, location.pathname, location.search, location.hash, navigationType]);

  return null;
};
