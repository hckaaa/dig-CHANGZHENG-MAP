import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Map as MapIcon, RotateCcw } from 'lucide-react';
import { cities, cityOrder } from '../../data/cities';
import type { CityChapter } from '../../types';
import { CompletionStamp } from './CompletionStamp';

interface ChapterCompletionProps {
  city: CityChapter;
  isCompleted: boolean;
  isRouteComplete: boolean;
  onComplete: () => void;
}

export function ChapterCompletion({
  city,
  isCompleted,
  isRouteComplete,
  onComplete,
}: ChapterCompletionProps) {
  const navigate = useNavigate();
  const [justCompleted, setJustCompleted] = useState(false);

  const idx = cityOrder.indexOf(city.id);
  const nextCity = idx >= 0 ? cities[idx + 1] : undefined;
  const isLastCity = !nextCity;

  const handleComplete = () => {
    onComplete();
    setJustCompleted(true);
  };

  const showStamp = isCompleted || justCompleted;

  if (isLastCity && isRouteComplete) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6">
        <h2 className="font-heading text-2xl font-semibold text-ink-black sm:text-3xl">
          五城学习路线已完成
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-text">
          从青岛启航，到会宁会师——你已经完整走过这条新时代青年长征精神学习路线。
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {cities.map((c) => (
            <div
              key={c.id}
              className="flex flex-col items-center gap-1 rounded-full border-2 border-longmarch-red px-4 py-3 text-longmarch-red"
            >
              <span className="font-heading text-xs font-semibold">{c.name}</span>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-ink-black/80">
          启航、求索、初心、转折、会师——五段精神主题串联成一条属于新时代青年的学习之路。愿你把这份团结奋斗的精神带入日常的学习与生活。
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate(`/city/${cities[0].id}`)}
            className="flex min-h-11 items-center gap-1.5 rounded-full border border-warm-beige px-5 py-2.5 text-sm text-ink-black hover:border-longmarch-red/40"
          >
            <RotateCcw size={15} /> 重新回顾路线
          </button>
          <button
            type="button"
            onClick={() => navigate('/map')}
            className="flex min-h-11 items-center gap-1.5 rounded-full bg-longmarch-red px-5 py-2.5 text-sm font-medium text-rice-white"
          >
            <MapIcon size={15} /> 返回总览
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6">
      <h2 className="font-heading text-xl font-semibold text-ink-black sm:text-2xl">本章精神总结</h2>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-text">
        {city.name}的{city.keywords.map((k) => k.title).join('、')}
        精神，是这一站学习路线留给我们的思考。带着这份感悟，继续走向下一站。
      </p>

      <div className="mt-6 flex justify-center">
        <CompletionStamp show={showStamp} cityName={city.name} />
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {!isCompleted && !justCompleted && (
          <button
            type="button"
            onClick={handleComplete}
            className="flex min-h-11 items-center gap-1.5 rounded-full bg-longmarch-red px-5 py-2.5 text-sm font-medium text-rice-white"
          >
            完成本章
          </button>
        )}
        <button
          type="button"
          onClick={() => navigate('/map')}
          className="flex min-h-11 items-center gap-1.5 rounded-full border border-warm-beige px-5 py-2.5 text-sm text-ink-black hover:border-longmarch-red/40"
        >
          <MapIcon size={15} /> 返回总览地图
        </button>
        {nextCity && (
          <button
            type="button"
            disabled={!(isCompleted || justCompleted)}
            onClick={() => navigate(`/city/${nextCity.id}`)}
            className={`flex min-h-11 items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium ${
              isCompleted || justCompleted
                ? 'bg-victory-gold text-ink-black'
                : 'cursor-not-allowed bg-warm-beige text-muted-text'
            }`}
          >
            前往下一站：{nextCity.name} <ArrowRight size={15} />
          </button>
        )}
      </div>

      {nextCity && (
        <p className="mt-4 text-xs text-muted-text">
          下一站预告：{nextCity.name} · {nextCity.chapterTitle}
        </p>
      )}
    </section>
  );
}
