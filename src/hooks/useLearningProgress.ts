import { useCallback, useEffect, useMemo, useState } from 'react';
import { PROJECT_INFO } from '../data/project';
import { cityOrder } from '../data/cities';
import type { AppMode, CityId, LearningProgressState } from '../types';

const STORAGE_KEY = PROJECT_INFO.storageKey;
const CURRENT_VERSION = 1;

const createDefaultState = (): LearningProgressState => ({
  version: CURRENT_VERSION,
  mode: 'learning',
  completedCities: [],
  unlockedCities: [cityOrder[0]],
  lastVisitedCity: null,
  hasSeenIntro: false,
});

const isCityId = (value: unknown): value is CityId =>
  typeof value === 'string' && (cityOrder as string[]).includes(value);

function sanitize(raw: unknown): LearningProgressState {
  const fallback = createDefaultState();
  if (!raw || typeof raw !== 'object') return fallback;

  const data = raw as Partial<LearningProgressState> & Record<string, unknown>;

  const mode: AppMode = data.mode === 'explore' ? 'explore' : 'learning';

  const completedCities = Array.isArray(data.completedCities)
    ? data.completedCities.filter(isCityId)
    : [];

  let unlockedCities = Array.isArray(data.unlockedCities)
    ? data.unlockedCities.filter(isCityId)
    : [];

  // Ensure unlocked set is at least consistent with completed cities and includes the first city
  const derivedUnlocked = new Set<CityId>([cityOrder[0], ...unlockedCities, ...completedCities]);
  // Anything completed implies the next city should be unlocked too
  completedCities.forEach((id) => {
    const idx = cityOrder.indexOf(id);
    if (idx >= 0 && idx + 1 < cityOrder.length) {
      derivedUnlocked.add(cityOrder[idx + 1]);
    }
  });
  unlockedCities = cityOrder.filter((id) => derivedUnlocked.has(id));

  const lastVisitedCity = isCityId(data.lastVisitedCity) ? data.lastVisitedCity : null;
  const hasSeenIntro = typeof data.hasSeenIntro === 'boolean' ? data.hasSeenIntro : false;

  return {
    version: CURRENT_VERSION,
    mode,
    completedCities,
    unlockedCities,
    lastVisitedCity,
    hasSeenIntro,
  };
}

function loadState(): LearningProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    return sanitize(parsed);
  } catch {
    return createDefaultState();
  }
}

function persist(state: LearningProgressState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // storage unavailable — ignore
  }
}

export function useLearningProgress() {
  const [state, setState] = useState<LearningProgressState>(() => loadState());

  useEffect(() => {
    persist(state);
  }, [state]);

  const isUnlocked = useCallback(
    (id: CityId) => state.mode === 'explore' || state.unlockedCities.includes(id),
    [state.mode, state.unlockedCities],
  );

  const isCompleted = useCallback((id: CityId) => state.completedCities.includes(id), [
    state.completedCities,
  ]);

  const completeCity = useCallback((id: CityId) => {
    setState((prev) => {
      const idx = cityOrder.indexOf(id);
      const nextCity = idx >= 0 ? cityOrder[idx + 1] : undefined;
      const completedCities = prev.completedCities.includes(id)
        ? prev.completedCities
        : [...prev.completedCities, id];
      const unlockedCities = nextCity && !prev.unlockedCities.includes(nextCity)
        ? [...prev.unlockedCities, nextCity]
        : prev.unlockedCities;
      return {
        ...prev,
        completedCities,
        unlockedCities,
        lastVisitedCity: id,
      };
    });
  }, []);

  const visitCity = useCallback((id: CityId) => {
    setState((prev) => ({ ...prev, lastVisitedCity: id }));
  }, []);

  const setMode = useCallback((mode: AppMode) => {
    setState((prev) => ({ ...prev, mode }));
  }, []);

  const markIntroSeen = useCallback(() => {
    setState((prev) => (prev.hasSeenIntro ? prev : { ...prev, hasSeenIntro: true }));
  }, []);

  const resetProgress = useCallback(() => {
    const fresh = createDefaultState();
    setState(fresh);
  }, []);

  const progressRatio = useMemo(
    () => state.completedCities.length / cityOrder.length,
    [state.completedCities.length],
  );

  const isRouteComplete = state.completedCities.length === cityOrder.length;

  return {
    state,
    isUnlocked,
    isCompleted,
    completeCity,
    visitCity,
    setMode,
    markIntroSeen,
    resetProgress,
    progressRatio,
    isRouteComplete,
  };
}
