import { cities } from '../../data/cities';
import type { CityId } from '../../types';
import { getCityStatus } from '../../utils/cityStatus';
import { Check, Lock } from 'lucide-react';

interface RouteProgressProps {
  currentCityId: CityId | null;
  unlockedCities: CityId[];
  completedCities: CityId[];
  onSelectCity?: (id: CityId) => void;
}

export function RouteProgress({
  currentCityId,
  unlockedCities,
  completedCities,
  onSelectCity,
}: RouteProgressProps) {
  return (
    <nav aria-label="学习路线进度" className="overflow-x-auto scrollbar-hide">
      <ol className="flex min-w-max items-center gap-1.5 px-1 py-2 sm:gap-2">
        {cities.map((city, idx) => {
          const status = getCityStatus({
            cityId: city.id,
            currentCityId,
            isUnlocked: unlockedCities.includes(city.id),
            isCompleted: completedCities.includes(city.id),
          });
          const isLast = idx === cities.length - 1;
          const clickable = status !== 'locked' && Boolean(onSelectCity);

          return (
            <li key={city.id} className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                disabled={!clickable}
                onClick={() => onSelectCity?.(city.id)}
                aria-current={status === 'current' ? 'step' : undefined}
                className={`flex min-h-11 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm ${
                  status === 'current'
                    ? 'border-victory-gold bg-victory-gold/15 text-ink-black'
                    : status === 'completed'
                      ? 'border-longmarch-red/40 bg-longmarch-red/10 text-longmarch-red'
                      : status === 'unlocked'
                        ? 'border-warm-beige bg-rice-white text-ink-black'
                        : 'border-warm-beige/60 bg-rice-white/60 text-muted-text opacity-60'
                } ${clickable ? 'cursor-pointer hover:border-longmarch-red/50' : 'cursor-default'}`}
              >
                {status === 'completed' && <Check size={13} aria-hidden="true" />}
                {status === 'locked' && <Lock size={12} aria-hidden="true" />}
                <span>
                  {city.order}. {city.name}
                </span>
              </button>
              {!isLast && (
                <span className="h-px w-4 shrink-0 bg-warm-beige sm:w-6" aria-hidden="true" />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
