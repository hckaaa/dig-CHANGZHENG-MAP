import { motion } from 'framer-motion';
import { Lock, ArrowRight, Eye } from 'lucide-react';
import type { CityChapter } from '../../types';
import { getCityStatus } from '../../utils/cityStatus';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface StoryChapterCardProps {
  city: CityChapter;
  isActive: boolean;
  isUnlocked: boolean;
  isCompleted: boolean;
  isCurrent: boolean;
  onViewSummary: () => void;
  onEnterChapter: () => void;
}

export function StoryChapterCard({
  city,
  isActive,
  isUnlocked,
  isCompleted,
  isCurrent,
  onViewSummary,
  onEnterChapter,
}: StoryChapterCardProps) {
  const reducedMotion = useReducedMotion();
  const status = getCityStatus({
    cityId: city.id,
    currentCityId: isCurrent ? city.id : null,
    isUnlocked,
    isCompleted,
  });

  return (
    <motion.article
      id={`chapter-${city.id}`}
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
      transition={{ duration: 0.5 }}
      className={`rounded-2xl border p-5 transition-colors sm:p-6 ${
        isActive
          ? 'border-longmarch-red/40 bg-rice-white shadow-md'
          : 'border-warm-beige bg-rice-white/70'
      }`}
      aria-current={isActive ? 'true' : undefined}
    >
      <div className="flex items-center gap-2 text-xs text-muted-text">
        <span className="font-heading">第 {city.order} 章</span>
        <span aria-hidden="true">·</span>
        <span>{city.province}</span>
        {status === 'locked' && (
          <span className="ml-auto inline-flex items-center gap-1 text-muted-text">
            <Lock size={12} /> 未解锁
          </span>
        )}
        {status === 'completed' && (
          <span className="ml-auto rounded-full bg-longmarch-red/10 px-2 py-0.5 text-longmarch-red">
            已完成
          </span>
        )}
      </div>

      <h3 className="mt-2 font-heading text-xl font-semibold text-ink-black sm:text-2xl">
        {city.name} · {city.chapterTitle}
      </h3>
      <p className="mt-1 text-sm italic text-muted-text">{city.lead}</p>

      <p className="mt-3 text-sm leading-relaxed text-ink-black/85">
        {city.introduction.slice(0, 120)}…
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {city.keywords.map((kw) => (
          <span
            key={kw.title}
            className="rounded-full border border-longmarch-red/30 bg-longmarch-red/5 px-3 py-1 text-xs text-longmarch-red"
          >
            {kw.title}
          </span>
        ))}
      </div>

      <dl className="mt-4 grid gap-2 text-xs text-muted-text sm:grid-cols-2">
        <div>
          <dt className="font-medium text-ink-black/70">代表性历史事件</dt>
          <dd>{city.events[0]?.title}</dd>
        </div>
        <div>
          <dt className="font-medium text-ink-black/70">代表性纪念馆/旧址</dt>
          <dd>{city.sites[0]?.name}</dd>
        </div>
      </dl>

      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onViewSummary}
          className="flex min-h-11 items-center gap-1.5 rounded-full border border-warm-beige px-4 py-2 text-sm text-ink-black hover:border-longmarch-red/40"
        >
          <Eye size={15} /> 查看城市概要
        </button>
        <button
          type="button"
          disabled={status === 'locked'}
          onClick={onEnterChapter}
          className={`flex min-h-11 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium ${
            status === 'locked'
              ? 'cursor-not-allowed bg-warm-beige text-muted-text'
              : 'bg-longmarch-red text-rice-white'
          }`}
        >
          {status === 'locked' ? <Lock size={15} /> : <ArrowRight size={15} />}
          进入沉浸章节
        </button>
      </div>
    </motion.article>
  );
}
