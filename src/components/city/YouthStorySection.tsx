import type { YouthStory } from '../../types';
import { ContentReviewBadge } from '../common/ContentReviewBadge';
import { SourceList } from '../common/SourceList';

interface YouthStorySectionProps {
  story: YouthStory;
}

export function YouthStorySection({ story }: YouthStorySectionProps) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h2 className="font-heading text-xl font-semibold text-ink-black sm:text-2xl">
        {story.isActionProposal ? '青年行动倡议' : '青年人物故事'}
      </h2>
      <div className="mt-4 rounded-xl border border-warm-beige bg-rice-white p-5">
        <div className="flex items-center gap-2">
          <h3 className="font-heading text-base font-semibold text-ink-black">{story.title}</h3>
          <ContentReviewBadge />
        </div>
        {story.personName && (
          <p className="mt-1 text-xs text-muted-text">相关人物：{story.personName}</p>
        )}
        <p className="mt-3 text-sm leading-relaxed text-ink-black/85">{story.summary}</p>
        <SourceList sources={story.sources} />
      </div>
    </section>
  );
}
