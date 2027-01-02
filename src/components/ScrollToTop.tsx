import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface ScrollPosition {
  x: number;
  y: number;
}

const STORAGE_KEY = 'vm_scroll_positions_v2';
const LEGACY_STORAGE_KEYS: readonly string[] = [
  'vm_scroll_positions_v1',
  'vm_scroll_positions',
];
const MAX_STORED_ENTRIES = 80;

const INTERACTION_SCROLL_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
  'Spacebar',
]);

function isValidScrollPosition(value: unknown): value is ScrollPosition {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.x === 'number' &&
    typeof candidate.y === 'number' &&
    Number.isFinite(candidate.x) &&
    Number.isFinite(candidate.y) &&
    candidate.x >= 0 &&
    candidate.y >= 0
  );
}

function readMapFromStorageKey(storageKey: string): Record<string, ScrollPosition> {
  try {
    const raw = window.sessionStorage.getItem(storageKey);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};

    const result: Record<string, ScrollPosition> = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (isValidScrollPosition(v)) {
        result[k] = { x: v.x, y: v.y };
      }
    }
    return result;
  } catch {
    return {};
  }
}

function getStoragePosition(key: string): ScrollPosition | undefined {
  const current = readMapFromStorageKey(STORAGE_KEY);
  if (current[key]) return current[key];

  // Recuperación compatible con claves de almacenamiento anteriores (solo lectura)
  for (const legacyKey of LEGACY_STORAGE_KEYS) {
    const legacy = readMapFromStorageKey(legacyKey);
    if (legacy[key]) return legacy[key];
  }

  return undefined;
}

function writeStoragePositions(positions: Map<string, ScrollPosition>): void {
  try {
    const existing = readMapFromStorageKey(STORAGE_KEY);
    const merged = new Map<string, ScrollPosition>(Object.entries(existing));
    for (const [k, v] of positions.entries()) {
      if (isValidScrollPosition(v)) {
        merged.set(k, v);
      }
    }

    const entries = Array.from(merged.entries()).slice(-MAX_STORED_ENTRIES);
    const serialized: Record<string, ScrollPosition> = {};
    for (const [k, v] of entries) {
      serialized[k] = v;
    }
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(serialized));
  } catch {
    // Ignorar errores de acceso o cuota de sessionStorage
  }
}

function getReloadKey(pathname: string, search: string): string {
  return `reload:${pathname}${search}`;
}

function getEntryKey(
  location: Pick<ReturnType<typeof useLocation>, 'key' | 'pathname' | 'search' | 'hash'>
): string {
  if (location.key && location.key !== 'default') {
    return location.key;
  }
  return `${location.pathname}${location.search}${location.hash}`;
}

function isBrowserReloadNavigation(): boolean {
  if (typeof window === 'undefined' || !window.performance?.getEntriesByType) {
    return false;
  }
  const entries = window.performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
  return entries[0]?.type === 'reload';
}

function getCurrentScroll(): ScrollPosition {
  return {
    x: window.scrollX || document.documentElement.scrollLeft || 0,
    y: window.scrollY || document.documentElement.scrollTop || 0,
  };
}

function getMaxScrollY(): number {
  const scrollHeight = Math.max(
    document.documentElement.scrollHeight,
    document.body ? document.body.scrollHeight : 0
  );
  return Math.max(0, scrollHeight - window.innerHeight);
}

function instantScrollTo(x: number, y: number): void {
  const html = document.documentElement;
  const prevBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = 'auto';
  try {
    window.scrollTo({
      top: y,
      left: x,
      behavior: 'instant' as ScrollBehavior,
    });
  } catch {
    window.scrollTo(x, y);
  }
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
 * Gestión única y global de restauración del scroll para React Router:
 * - Toma control único mediante `history.scrollRestoration = 'manual'` para evitar
 *   competencias con la restauración nativa temprana del navegador.
 * - Restaura la posición guardada independientemente de `window.scrollY === 0`.
 * - Sincroniza la restauración con la estabilización real del DOM, fuentes (`document.fonts.ready`),
 *   evento `load` y cambios de altura (`ResizeObserver`), sin usar `setTimeout` arbitrarios.
 * - Se cancela inmediatamente ante cualquier interacción manual del visitante.
 * - En recargas con `#hash`, prioriza la posición de lectura guardada si existe.
 * - En navegación Atrás/Adelante (`POP`), identifica cada entrada por `entryKey` sin mezclar visitas.
 * - Protege `sessionStorage` para no sobrescribir una posición válida con cero al recargar o descargar.
 */
export const ScrollToTop: React.FC = () => {
  const location = useLocation();
  const navigationType = useNavigationType();

  const positionsRef = useRef<Map<string, ScrollPosition>>(new Map());
  const settledEntryKeyRef = useRef<string | null>(null);
  const settledPathRef = useRef<string | null>(null);
  const lastConfirmedPosRef = useRef<ScrollPosition>({ x: 0, y: 0 });
  const isInitialMountRef = useRef<boolean>(true);
  const isRestoringRef = useRef<boolean>(false);
  const isUnloadingRef = useRef<boolean>(false);
  const allowSavingRef = useRef<boolean>(false);
  const pendingSaveRafRef = useRef<number | null>(null);

  const entryKey = getEntryKey(location);

  // Control único de history.scrollRestoration mientras la aplicación está montada.
  useIsomorphicLayoutEffect(() => {
    if (typeof window === 'undefined' || !('scrollRestoration' in window.history)) {
      return;
    }
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => {
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  // Listeners globales de persistencia y ciclo de vida de recarga / BFCache.
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const persistPosition = (source: 'scroll' | 'unload') => {
      if (isRestoringRef.current || !allowSavingRef.current) return;

      const activeKey = settledEntryKeyRef.current;
      const activePath = settledPathRef.current;
      if (!activeKey || !activePath) return;

      const currentBrowserPath = `${window.location.pathname}${window.location.search}`;
      if (currentBrowserPath !== activePath) return;

      if (source === 'scroll' && isUnloadingRef.current) return;

      const pos = getCurrentScroll();
      const reloadKey = getReloadKey(window.location.pathname, window.location.search);

      if (source === 'unload') {
        isUnloadingRef.current = true;
        // Evitar sobrescribir una posición válida (> 0) con cero durante la descarga o recarga.
        const existingSaved =
          positionsRef.current.get(activeKey) ??
          getStoragePosition(activeKey) ??
          getStoragePosition(reloadKey);
        if (pos.y === 0 && (existingSaved?.y ?? 0) > 0 && lastConfirmedPosRef.current.y > 0) {
          return;
        }
      } else {
        lastConfirmedPosRef.current = pos;
      }

      positionsRef.current.set(activeKey, pos);
      positionsRef.current.set(reloadKey, pos);
      if (positionsRef.current.size > MAX_STORED_ENTRIES) {
        const oldestKey = positionsRef.current.keys().next().value;
        if (oldestKey !== undefined) {
          positionsRef.current.delete(oldestKey);
        }
      }
      writeStoragePositions(positionsRef.current);
    };

    const handleScroll = () => {
      if (isRestoringRef.current || !allowSavingRef.current || isUnloadingRef.current) {
        return;
      }
      if (pendingSaveRafRef.current !== null) return;
      pendingSaveRafRef.current = window.requestAnimationFrame(() => {
        pendingSaveRafRef.current = null;
        persistPosition('scroll');
      });
    };

    const handleUnload = () => {
      if (pendingSaveRafRef.current !== null) {
        window.cancelAnimationFrame(pendingSaveRafRef.current);
        pendingSaveRafRef.current = null;
      }
      persistPosition('unload');
    };

    const handlePageShow = () => {
      isUnloadingRef.current = false;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pagehide', handleUnload);
    window.addEventListener('beforeunload', handleUnload);
    window.addEventListener('pageshow', handlePageShow);

    return () => {
      if (pendingSaveRafRef.current !== null) {
        window.cancelAnimationFrame(pendingSaveRafRef.current);
        pendingSaveRafRef.current = null;
      }
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pagehide', handleUnload);
      window.removeEventListener('beforeunload', handleUnload);
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, []);

  // Restauración sincronizada con la estabilización real del documento y cancelable por el usuario.
  useIsomorphicLayoutEffect(() => {
    if (typeof window === 'undefined') return;

    const currentPath = `${location.pathname}${location.search}`;
    const prevKey = settledEntryKeyRef.current;
    const prevPath = settledPathRef.current;
    const isSameDocumentPath = prevPath === currentPath;
    const reloadKey = getReloadKey(location.pathname, location.search);

    // Si estamos cambiando de entrada mientras no restaurábamos, guardar la última posición confirmada de la entrada anterior.
    if (
      !isInitialMountRef.current &&
      prevKey &&
      prevPath &&
      prevKey !== entryKey &&
      allowSavingRef.current &&
      !isRestoringRef.current &&
      !isUnloadingRef.current
    ) {
      const prevPos = lastConfirmedPosRef.current;
      positionsRef.current.set(prevKey, prevPos);
      const prevReloadKey = `reload:${prevPath}`;
      positionsRef.current.set(prevReloadKey, prevPos);
      writeStoragePositions(positionsRef.current);
    }

    // Helper de restauración continua ligada a eventos reales (ResizeObserver, fonts.ready, load, rAF).
    const beginRestoration = (target: ScrollPosition): (() => void) => {
      let stopped = false;
      let loadDone = document.readyState === 'complete';
      let fontsDone = !document.fonts || document.fonts.status === 'loaded';
      let rafId: number | null = null;
      let settleRafId: number | null = null;
      let resizeObserver: ResizeObserver | null = null;

      isRestoringRef.current = true;
      allowSavingRef.current = false;

      const cleanupListeners = () => {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        if (settleRafId !== null) {
          window.cancelAnimationFrame(settleRafId);
          settleRafId = null;
        }
        if (resizeObserver) {
          resizeObserver.disconnect();
          resizeObserver = null;
        }
        window.removeEventListener('load', handleLoad);
        window.removeEventListener('wheel', handleUserInteraction, { capture: true });
        window.removeEventListener('touchstart', handleUserInteraction, { capture: true });
        window.removeEventListener('pointerdown', handleUserInteraction, { capture: true });
        window.removeEventListener('keydown', handleKeyInteraction, { capture: true });
      };

      const finish = () => {
        if (stopped) return;
        stopped = true;
        cleanupListeners();
        isRestoringRef.current = false;
        allowSavingRef.current = true;
        lastConfirmedPosRef.current = getCurrentScroll();
      };

      const applyTarget = () => {
        if (stopped) return;
        const maxY = getMaxScrollY();
        const goalY = Math.min(target.y, maxY);
        const current = getCurrentScroll();
        if (Math.abs(current.y - goalY) > 1 || Math.abs(current.x - target.x) > 1) {
          instantScrollTo(target.x, goalY);
        }
      };

      const tryComplete = () => {
        if (stopped) return;
        applyTarget();
        if (loadDone && fontsDone) {
          if (settleRafId !== null) {
            window.cancelAnimationFrame(settleRafId);
          }
          settleRafId = window.requestAnimationFrame(() => {
            settleRafId = null;
            applyTarget();
            finish();
          });
        }
      };

      const handleLoad = () => {
        loadDone = true;
        tryComplete();
      };

      const handleUserInteraction = () => {
        finish();
      };

      const handleKeyInteraction = (event: KeyboardEvent) => {
        if (INTERACTION_SCROLL_KEYS.has(event.key)) {
          finish();
        }
      };

      // Aplicación inmediata en layout effect (sin depender de window.scrollY === 0).
      applyTarget();

      // Re-aplicación en el siguiente frame para cubrir montajes/rotaciones en useEffect (p. ej. /sobre-la-autora).
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        tryComplete();
      });

      // Observar cambios reales de altura del documento hasta que load + fuentes se estabilicen.
      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(() => {
          if (!stopped) {
            applyTarget();
          }
        });
        resizeObserver.observe(document.documentElement);
        if (document.body) {
          resizeObserver.observe(document.body);
        }
      }

      if (!loadDone) {
        window.addEventListener('load', handleLoad, { once: true });
      }

      if (!fontsDone && document.fonts?.ready) {
        document.fonts.ready.then(() => {
          fontsDone = true;
          tryComplete();
        });
      }

      window.addEventListener('wheel', handleUserInteraction, { passive: true, capture: true });
      window.addEventListener('touchstart', handleUserInteraction, { passive: true, capture: true });
      window.addEventListener('pointerdown', handleUserInteraction, { passive: true, capture: true });
      window.addEventListener('keydown', handleKeyInteraction, { capture: true });

      return () => {
        if (!stopped) {
          stopped = true;
          cleanupListeners();
          isRestoringRef.current = false;
        }
      };
    };

    // 1. Montaje inicial de la aplicación (recarga, entrada directa o regreso externo).
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      isUnloadingRef.current = false;
      settledEntryKeyRef.current = entryKey;
      settledPathRef.current = currentPath;

      const isReload = isBrowserReloadNavigation();
      const saved =
        positionsRef.current.get(entryKey) ??
        getStoragePosition(entryKey) ??
        (isReload ? getStoragePosition(reloadKey) : undefined);

      // En una recarga con posición guardada válida, prevalece sobre el ancla #hash.
      if (isReload && saved && (saved.y > 0 || saved.x > 0)) {
        lastConfirmedPosRef.current = saved;
        return beginRestoration(saved);
      }

      // En entrada directa (o recarga sin posición guardada) con #hash, desplazarse al ancla.
      if (location.hash) {
        isRestoringRef.current = false;
        allowSavingRef.current = true;
        scrollToHashElement(location.hash);
        lastConfirmedPosRef.current = getCurrentScroll();
        return;
      }

      // Si es POP inicial (p. ej. vuelta al documento) y existe posición para esta entrada exacta.
      if ((isReload || navigationType === 'POP') && saved && (saved.y > 0 || saved.x > 0)) {
        lastConfirmedPosRef.current = saved;
        return beginRestoration(saved);
      }

      // Entrada directa normal sin posición guardada ni #hash: no forzamos scrollTo(0, 0).
      isRestoringRef.current = false;
      allowSavingRef.current = true;
      lastConfirmedPosRef.current = getCurrentScroll();
      return;
    }

    // 2. Navegación Atrás / Adelante (POP) dentro de la SPA: solo usa la clave exacta de esa entrada.
    if (navigationType === 'POP') {
      settledEntryKeyRef.current = entryKey;
      settledPathRef.current = currentPath;

      const saved = positionsRef.current.get(entryKey) ?? getStoragePosition(entryKey);
      if (saved) {
        lastConfirmedPosRef.current = saved;
        return beginRestoration(saved);
      }

      if (location.hash) {
        isRestoringRef.current = false;
        allowSavingRef.current = true;
        scrollToHashElement(location.hash);
        lastConfirmedPosRef.current = getCurrentScroll();
        return;
      }

      isRestoringRef.current = false;
      allowSavingRef.current = true;
      lastConfirmedPosRef.current = getCurrentScroll();
      return;
    }

    // 3. Navegación interna nueva (PUSH / REPLACE) hacia un ancla dentro de la misma ruta.
    if (isSameDocumentPath && location.hash) {
      settledEntryKeyRef.current = entryKey;
      settledPathRef.current = currentPath;
      isRestoringRef.current = false;
      allowSavingRef.current = true;
      scrollToHashElement(location.hash);
      lastConfirmedPosRef.current = getCurrentScroll();
      return;
    }

    // 4. Navegación interna nueva (PUSH / REPLACE) hacia otra ruta.
    settledEntryKeyRef.current = entryKey;
    settledPathRef.current = currentPath;
    isRestoringRef.current = false;

    if (location.hash && scrollToHashElement(location.hash)) {
      const pos = getCurrentScroll();
      lastConfirmedPosRef.current = pos;
      positionsRef.current.set(entryKey, pos);
      positionsRef.current.set(reloadKey, pos);
      writeStoragePositions(positionsRef.current);
      allowSavingRef.current = true;
      return;
    }

    const zeroPos: ScrollPosition = { x: 0, y: 0 };
    lastConfirmedPosRef.current = zeroPos;
    positionsRef.current.set(entryKey, zeroPos);
    positionsRef.current.set(reloadKey, zeroPos);
    writeStoragePositions(positionsRef.current);
    instantScrollTo(0, 0);
    allowSavingRef.current = true;

    let resetCancelled = false;
    const cancelReset = () => {
      resetCancelled = true;
      window.removeEventListener('wheel', cancelReset, { capture: true });
      window.removeEventListener('touchstart', cancelReset, { capture: true });
      window.removeEventListener('pointerdown', cancelReset, { capture: true });
      window.removeEventListener('keydown', cancelResetKey, { capture: true });
    };
    const cancelResetKey = (event: KeyboardEvent) => {
      if (INTERACTION_SCROLL_KEYS.has(event.key)) {
        cancelReset();
      }
    };

    window.addEventListener('wheel', cancelReset, { passive: true, capture: true });
    window.addEventListener('touchstart', cancelReset, { passive: true, capture: true });
    window.addEventListener('pointerdown', cancelReset, { passive: true, capture: true });
    window.addEventListener('keydown', cancelResetKey, { capture: true });

    const resetRafId = window.requestAnimationFrame(() => {
      if (!resetCancelled && allowSavingRef.current && getCurrentScroll().y > 0) {
        if (lastConfirmedPosRef.current.y === 0) {
          instantScrollTo(0, 0);
        }
      }
      cancelReset();
    });

    return () => {
      window.cancelAnimationFrame(resetRafId);
      cancelReset();
    };
  }, [entryKey, location.pathname, location.search, location.hash, navigationType]);

  return null;
};
