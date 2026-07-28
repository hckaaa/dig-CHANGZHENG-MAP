import type { HistoricalEvent } from '../../types';
import { ContentReviewBadge } from '../common/ContentReviewBadge';
import { SourceList } from '../common/SourceList';

interface HistoricalTimelineProps {
  events: HistoricalEvent[];
}

export function HistoricalTimeline({ events }: HistoricalTimelineProps) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h2 className="font-heading text-xl font-semibold text-ink-black sm:text-2xl">
        红色历史事件
      </h2>
      <ol className="mt-5 space-y-5 border-l border-warm-beige pl-5">
        {events.map((event) => (
          <li key={event.id} className="relative">
            <span
              className="absolute -left-[27px] top-1.5 h-2.5 w-2.5 rounded-full bg-longmarch-red"
              aria-hidden="true"
            />
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-heading text-base font-semibold text-ink-black">
                {event.title}
              </h3>
              <ContentReviewBadge />
            </div>
            <p className="mt-1 text-xs text-muted-text">
              {event.dateLabel} · {event.location}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-black/85">{event.summary}</p>
            <p className="mt-2 text-sm leading-relaxed text-mountain-teal">
              精神启示：{event.significance}
            </p>
            <SourceList sources={event.sources} />
          </li>
        ))}
      </ol>
    </section>
  );
}
