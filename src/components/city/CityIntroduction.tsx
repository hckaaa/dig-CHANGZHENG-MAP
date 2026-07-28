import type { CityChapter } from '../../types';

interface CityIntroductionProps {
  city: CityChapter;
}

export function CityIntroduction({ city }: CityIntroductionProps) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h2 className="font-heading text-xl font-semibold text-ink-black sm:text-2xl">城市简介</h2>
      <p className="mt-3 text-sm leading-relaxed text-ink-black/85 sm:text-[15px]">
        {city.introduction}
      </p>
      <div className="mt-4 rounded-lg border border-warm-beige bg-warm-beige/25 px-4 py-3 text-xs leading-relaxed text-muted-text sm:text-sm">
        {city.historicalRole}
      </div>
    </section>
  );
}
