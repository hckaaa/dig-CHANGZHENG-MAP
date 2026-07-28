import { useEffect, useState } from 'react';
import { echarts } from '../utils/echartsSetup';

let registered = false;
let registerPromise: Promise<boolean> | null = null;

async function registerChinaMap(): Promise<boolean> {
  if (registered) return true;
  if (registerPromise) return registerPromise;

  registerPromise = (async () => {
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}maps/china.json`);
      if (!res.ok) throw new Error(`Failed to load map: ${res.status}`);
      const geoJson = await res.json();
      echarts.registerMap('china', geoJson);
      registered = true;
      return true;
    } catch {
      registered = false;
      return false;
    }
  })();

  return registerPromise;
}

/**
 * Loads the local China GeoJSON and registers it with ECharts once.
 * Returns 'loading' | 'ready' | 'error' so callers can render an SVG
 * fallback instead of leaving a blank chart.
 */
export function useChinaMapRegistration() {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>(
    registered ? 'ready' : 'loading',
  );

  useEffect(() => {
    let cancelled = false;
    registerChinaMap().then((ok) => {
      if (!cancelled) setStatus(ok ? 'ready' : 'error');
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return status;
}
