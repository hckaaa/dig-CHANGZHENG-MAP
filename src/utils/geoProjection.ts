/**
 * Simple equirectangular projection for the lightweight SVG fallback map.
 * Not geographically precise — only used to place the five city dots
 * consistently within a decorative outline when ECharts/GeoJSON fails to load.
 */
export interface ProjectionBounds {
  minLng: number;
  maxLng: number;
  minLat: number;
  maxLat: number;
  width: number;
  height: number;
  paddingX?: number;
  paddingY?: number;
}

export function project(
  [lng, lat]: [number, number],
  bounds: ProjectionBounds,
): [number, number] {
  const { minLng, maxLng, minLat, maxLat, width, height } = bounds;
  const paddingX = bounds.paddingX ?? 0;
  const paddingY = bounds.paddingY ?? 0;
  const usableW = width - paddingX * 2;
  const usableH = height - paddingY * 2;

  const x = paddingX + ((lng - minLng) / (maxLng - minLng)) * usableW;
  // lat increases upward, svg y increases downward
  const y = paddingY + (1 - (lat - minLat) / (maxLat - minLat)) * usableH;

  return [x, y];
}

export const CHINA_BOUNDS: ProjectionBounds = {
  minLng: 97,
  maxLng: 123,
  minLat: 22,
  maxLat: 42,
  width: 400,
  height: 460,
  paddingX: 24,
  paddingY: 24,
};
