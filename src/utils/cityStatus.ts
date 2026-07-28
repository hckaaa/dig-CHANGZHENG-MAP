import type { CityId } from '../types';

export type CityStatus = 'locked' | 'unlocked' | 'completed' | 'current';

export function getCityStatus(params: {
  cityId: CityId;
  currentCityId: CityId | null;
  isUnlocked: boolean;
  isCompleted: boolean;
}): CityStatus {
  const { cityId, currentCityId, isUnlocked, isCompleted } = params;
  if (!isUnlocked) return 'locked';
  if (cityId === currentCityId) return 'current';
  if (isCompleted) return 'completed';
  return 'unlocked';
}

export const STATUS_COLOR: Record<CityStatus, string> = {
  locked: '#9a948a',
  unlocked: '#f5f0e6',
  completed: '#b42318',
  current: '#d6a84b',
};
