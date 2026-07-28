import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { cities } from '../data/cities';
import type { CityId } from '../types';
import { useLearningProgress } from '../app/LearningProgressContext';
import { useStoryIntersection } from '../hooks/useStoryIntersection';
import { ChinaRouteMap } from '../components/map/ChinaRouteMap';
import { MapLegend } from '../components/map/MapLegend';
import { StoryMapLayout } from '../components/story/StoryMapLayout';
import { StoryChapterCard } from '../components/story/StoryChapterCard';
import { RouteProgress } from '../components/progress/RouteProgress';
import { ModeSwitcher } from '../components/progress/ModeSwitcher';
import { CityDrawer } from '../components/city/CityDrawer';
import { ResetProgressDialog } from '../components/common/ResetProgressDialog';

const chapterIds = cities.map((c) => `chapter-${c.id}`);

export function MapPage() {
  const navigate = useNavigate();
  const { state, isUnlocked, isCompleted, setMode, resetProgress } = useLearningProgress();
  const activeChapterId = useStoryIntersection(chapterIds);
  const activeCityId = (activeChapterId?.replace('chapter-', '') as CityId | undefined) ?? null;

  const [drawerCityId, setDrawerCityId] = useState<CityId | null>(null);

  const openDrawer = useCallback((id: CityId) => {
    setDrawerCityId(id);
  }, []);

  const closeDrawer = useCallback(() => setDrawerCityId(null), []);

  const drawerCity = drawerCityId ? cities.find((c) => c.id === drawerCityId) ?? null : null;

  const scrollToChapter = (id: CityId) => {
    document.getElementById(`chapter-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      {state.mode === 'explore' && (
        <div className="bg-mountain-teal/10 px-4 py-2 text-center text-xs text-mountain-teal">
          当前为「自由探索模式」，可查看任意城市，不会影响学习进度。
        </div>
      )}

      <StoryMapLayout
        progress={
          <RouteProgress
            currentCityId={activeCityId}
            unlockedCities={state.unlockedCities}
            completedCities={state.completedCities}
            onSelectCity={scrollToChapter}
          />
        }
        modeSwitcher={
          <div className="flex items-center gap-2">
            <ModeSwitcher mode={state.mode} onChange={setMode} />
            <ResetProgressDialog onConfirmReset={resetProgress} />
          </div>
        }
        map={
          <ChinaRouteMap
            currentCityId={activeCityId}
            unlockedCities={state.unlockedCities}
            completedCities={state.completedCities}
            onSelectCity={openDrawer}
            className="h-full w-full"
          />
        }
        legend={
          <MapLegend
            currentCityId={activeCityId}
            unlockedCities={state.unlockedCities}
            completedCities={state.completedCities}
          />
        }
        chapters={cities.map((city) => (
          <StoryChapterCard
            key={city.id}
            city={city}
            isActive={activeCityId === city.id}
            isUnlocked={isUnlocked(city.id)}
            isCompleted={isCompleted(city.id)}
            isCurrent={activeCityId === city.id}
            onViewSummary={() => openDrawer(city.id)}
            onEnterChapter={() => {
              if (isUnlocked(city.id)) navigate(`/city/${city.id}`);
              else openDrawer(city.id);
            }}
          />
        ))}
      />

      <CityDrawer
        city={drawerCity}
        isOpen={Boolean(drawerCityId)}
        onClose={closeDrawer}
        isUnlocked={drawerCityId ? isUnlocked(drawerCityId) : false}
        isCompleted={drawerCityId ? isCompleted(drawerCityId) : false}
        isCurrent={drawerCityId === activeCityId}
      />
    </div>
  );
}
