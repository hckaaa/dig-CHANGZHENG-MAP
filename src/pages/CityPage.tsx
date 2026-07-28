import { useParams, Navigate, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { getCityById } from '../data/cities';
import { useLearningProgress } from '../app/LearningProgressContext';
import { CityHero } from '../components/city/CityHero';
import { CityIntroduction } from '../components/city/CityIntroduction';
import { HistoricalTimeline } from '../components/city/HistoricalTimeline';
import { HeritageSiteGrid } from '../components/city/HeritageSiteGrid';
import { SpiritKeywords } from '../components/city/SpiritKeywords';
import { YouthStorySection } from '../components/city/YouthStorySection';
import { YouthActionCard } from '../components/city/YouthActionCard';
import { ChapterCompletion } from '../components/city/ChapterCompletion';
import type { CityId } from '../types';

export function CityPage() {
  const { cityId } = useParams<{ cityId: string }>();
  const city = cityId ? getCityById(cityId) : undefined;
  const { isUnlocked, isCompleted, completeCity, visitCity, isRouteComplete } =
    useLearningProgress();

  useEffect(() => {
    if (city) {
      document.title = `${city.name} · ${city.chapterTitle} | 青年版长征精神学习路线`;
      visitCity(city.id);
    }
  }, [city, visitCity]);

  if (!city) {
    return <Navigate to="/map" replace />;
  }

  const unlocked = isUnlocked(city.id as CityId);
  const completed = isCompleted(city.id as CityId);

  if (!unlocked) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="font-heading text-xl text-ink-black">完成上一站学习后即可解锁本章。</p>
        <Link
          to="/map"
          className="min-h-11 flex items-center rounded-full bg-longmarch-red px-6 py-2.5 text-sm font-medium text-rice-white"
        >
          返回总览地图
        </Link>
      </div>
    );
  }

  return (
    <article>
      <CityHero city={city} />
      <CityIntroduction city={city} />
      <HistoricalTimeline events={city.events} />
      <HeritageSiteGrid sites={city.sites} />
      <SpiritKeywords keywords={city.keywords} />
      <YouthStorySection story={city.youthStory} />
      <YouthActionCard action={city.actionProposal} />
      <ChapterCompletion
        city={city}
        isCompleted={completed}
        isRouteComplete={isRouteComplete}
        onComplete={() => completeCity(city.id as CityId)}
      />
    </article>
  );
}
