'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import LinearProgress from '@mui/material/LinearProgress';
import { alpha, useTheme } from '@mui/material/styles';

/** Temps max en mode indeterminate si la route n'arrive jamais (sécurité). */
const INDICATE_TIMEOUT_MS = 10_000;
const BAR_HEIGHT = 3;
/** Au-dessus de theme.zIndex.appBar (1100) pour rester visible sur le header sticky. */
const BAR_Z_INDEX = 1200;

export function TopProgressBar() {
  const theme = useTheme();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const routeKey = `${pathname}?${searchParams.toString()}`;

  const [value, setValue] = useState(0);
  const [indeterminate, setIndeterminate] = useState(false);
  const indicateTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevRouteKeyRef = useRef(routeKey);

  const clearIndicateTimeout = useCallback(() => {
    if (indicateTimeoutRef.current !== null) {
      clearTimeout(indicateTimeoutRef.current);
      indicateTimeoutRef.current = null;
    }
  }, []);

  const startIndeterminate = useCallback(() => {
    clearIndicateTimeout();
    setIndeterminate(true);
    indicateTimeoutRef.current = setTimeout(() => {
      setIndeterminate(false);
      indicateTimeoutRef.current = null;
    }, INDICATE_TIMEOUT_MS);
  }, [clearIndicateTimeout]);

  // Progression du défilement (mode determinate)
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const next = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
      setValue(next);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [routeKey]);

  // Arrivée sur une nouvelle route : fin du mode indeterminate + reset
  useEffect(() => {
    if (prevRouteKeyRef.current === routeKey) return;
    prevRouteKeyRef.current = routeKey;
    clearIndicateTimeout();
    setIndeterminate(false);
    setValue(0);
  }, [routeKey, clearIndicateTimeout]);

  // Clic sur un lien interne → mode indeterminate immédiat
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest('a[href]');
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
        return;
      }

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;

      startIndeterminate();
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [startIndeterminate]);

  useEffect(() => clearIndicateTimeout, [clearIndicateTimeout]);

  const visible = indeterminate || value > 0;
  if (!visible) return null;

  // Dark mode: use lighter blue start for contrast on dark backgrounds
  const isDark = theme.palette.mode === 'dark';
  const gradientColors = isDark
    ? [`${theme.palette.primary.light}`, `${theme.palette.primary.main}`]
    : [`${theme.palette.primary.main}`, `${theme.palette.primary.dark}`];

  return (
    <LinearProgress
      aria-hidden="true"
      variant={indeterminate ? 'indeterminate' : 'determinate'}
      value={value}
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: BAR_HEIGHT,
        zIndex: BAR_Z_INDEX,
        bgcolor: alpha(theme.palette.primary.main, 0.12),
        '& .MuiLinearProgress-bar': {
          background: `linear-gradient(90deg, ${gradientColors[0]}, ${gradientColors[1]})`,
        },
        '@media (prefers-reduced-motion: reduce)': {
          '& .MuiLinearProgress-bar': {
            transition: 'none',
          },
        },
      }}
    />
  );
}
