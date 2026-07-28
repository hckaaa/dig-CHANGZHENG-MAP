import { useCallback, useMemo } from 'react';
import { cities } from '../data/cities';
import type { CityId } from '../types';

export interface MapFocus {
  center: [number, number];
  zoom: number;
}

const OVERVIEW_FOCUS: MapFocus = {
  center: [111, 30],
  zoom: 1.15,
};

const CITY_ZOOM = 2.6;

export function useMapFocus() {
  const cityCenters = useMemo(() => {
    const map = new Map<CityId, [number, number]>();
    cities.forEach((c) => map.set(c.id, c.coordinates));
    return map;
  }, []);

  const getFocusFor = useCallback(
    (cityId: CityId | null): MapFocus => {
      if (!cityId) return OVERVIEW_FOCUS;
      const center = cityCenters.get(cityId);
      if (!center) return OVERVIEW_FOCUS;
      return { center, zoom: CITY_ZOOM };
    },
    [cityCenters],
  );

  return { getFocusFor, overviewFocus: OVERVIEW_FOCUS };
}
