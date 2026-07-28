import { cities, routeSegments } from '../../data/cities';
import type { CityId } from '../../types';
import { getCityStatus } from '../../utils/cityStatus';

interface MapLegendProps {
  currentCityId: CityId | null;
  unlockedCities: CityId[];
  completedCities: CityId[];
}

const legendItems = [
  { color: '#B42318', label: '已完成 / 长征精神追寻线' },
  { color: '#D6A84B', label: '当前城市 / 青年学习集结线' },
  { color: '#F5F0E6', label: '已解锁未完成', bordered: true },
  { color: '#9a948a', label: '未解锁', muted: true },
];

export function MapLegend({ currentCityId, unlockedCities, completedCities }: MapLegendProps) {
  return (
    <div className="flex flex-col gap-3">
      <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-text">
        {legendItems.map((item) => (
          <li key={item.label} className="flex items-center gap-1.5">
            <span
              className="inline-block w-2.5 h-2.5 rounded-full"
              style={{
                backgroundColor: item.color,
                border: item.bordered ? '1px solid #B7AD97' : undefined,
                opacity: item.muted ? 0.5 : 1,
              }}
              aria-hidden="true"
            />
            {item.label}
          </li>
        ))}
      </ul>

      {/* Text alternative to the visual map, required for accessibility */}
      <details className="text-xs text-muted-text">
        <summary className="cursor-pointer select-none">文字版路线列表</summary>
        <ol className="mt-2 flex flex-col gap-1 pl-4 list-decimal">
          {cities.map((city) => {
            const status = getCityStatus({
              cityId: city.id,
              currentCityId,
              isUnlocked: unlockedCities.includes(city.id),
              isCompleted: completedCities.includes(city.id),
            });
            const statusLabel =
              status === 'locked'
                ? '未解锁'
                : status === 'completed'
                  ? '已完成'
                  : status === 'current'
                    ? '当前城市'
                    : '已解锁';
            return (
              <li key={city.id}>
                {city.order}. {city.name}（{city.chapterTitle}）— {statusLabel}
              </li>
            );
          })}
        </ol>
        <ul className="mt-2 flex flex-col gap-1 pl-4 list-disc">
          {routeSegments.map((seg) => (
            <li key={seg.id}>
              {cities.find((c) => c.id === seg.from)?.name} → {cities.find((c) => c.id === seg.to)?.name}：
              {seg.label}
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
