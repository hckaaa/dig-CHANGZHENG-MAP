import { cities, routeSegments } from '../../data/cities';
import { CHINA_BOUNDS, project } from '../../utils/geoProjection';
import { getCityStatus, STATUS_COLOR } from '../../utils/cityStatus';
import type { CityId } from '../../types';
import { Lock } from 'lucide-react';

interface MapFallbackProps {
  currentCityId: CityId | null;
  unlockedCities: CityId[];
  completedCities: CityId[];
  onSelectCity?: (id: CityId) => void;
}

/**
 * Elegant SVG placeholder route map used when ECharts or the GeoJSON asset
 * fails to load. Guarantees the page never shows a blank/broken map.
 */
export function MapFallback({
  currentCityId,
  unlockedCities,
  completedCities,
  onSelectCity,
}: MapFallbackProps) {
  const points = new Map(cities.map((c) => [c.id, project(c.coordinates, CHINA_BOUNDS)]));

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-rice-white paper-texture">
      <svg
        viewBox={`0 0 ${CHINA_BOUNDS.width} ${CHINA_BOUNDS.height}`}
        className="w-full h-full max-w-md"
        role="img"
        aria-label="学习路线简化地图：青岛、济南、瑞金、遵义、会宁"
      >
        <rect
          x={4}
          y={4}
          width={CHINA_BOUNDS.width - 8}
          height={CHINA_BOUNDS.height - 8}
          rx={16}
          fill="none"
          stroke="#465A58"
          strokeOpacity={0.25}
          strokeWidth={1}
        />
        {/* decorative contour lines */}
        {[0.2, 0.45, 0.7].map((t) => (
          <path
            key={t}
            d={`M 10 ${CHINA_BOUNDS.height * t} Q ${CHINA_BOUNDS.width / 2} ${
              CHINA_BOUNDS.height * t + 20
            }, ${CHINA_BOUNDS.width - 10} ${CHINA_BOUNDS.height * t - 10}`}
            fill="none"
            stroke="#465A58"
            strokeOpacity={0.12}
            strokeWidth={1}
          />
        ))}

        {routeSegments.map((seg) => {
          const from = points.get(seg.from);
          const to = points.get(seg.to);
          if (!from || !to) return null;
          const isPursuit = seg.kind === 'pursuit';
          const midX = (from[0] + to[0]) / 2 + (to[1] - from[1]) * 0.15;
          const midY = (from[1] + to[1]) / 2 - (to[0] - from[0]) * 0.15;
          return (
            <path
              key={seg.id}
              d={`M ${from[0]} ${from[1]} Q ${midX} ${midY} ${to[0]} ${to[1]}`}
              fill="none"
              stroke={isPursuit ? '#B42318' : '#D6A84B'}
              strokeWidth={isPursuit ? 2 : 1.5}
              strokeDasharray={isPursuit ? undefined : '4 4'}
              strokeLinecap="round"
              opacity={0.85}
            />
          );
        })}

        {cities.map((city) => {
          const [x, y] = points.get(city.id)!;
          const status = getCityStatus({
            cityId: city.id,
            currentCityId,
            isUnlocked: unlockedCities.includes(city.id),
            isCompleted: completedCities.includes(city.id),
          });
          const color = STATUS_COLOR[status];
          return (
            <g
              key={city.id}
              transform={`translate(${x}, ${y})`}
              role={onSelectCity ? 'button' : undefined}
              tabIndex={onSelectCity ? 0 : undefined}
              onClick={() => onSelectCity?.(city.id)}
              onKeyDown={(e) => {
                if (onSelectCity && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  onSelectCity(city.id);
                }
              }}
              style={{ cursor: onSelectCity ? 'pointer' : 'default' }}
              aria-label={`${city.name}：${status === 'locked' ? '未解锁' : status === 'completed' ? '已完成' : status === 'current' ? '当前城市' : '已解锁'}`}
            >
              <circle
                r={status === 'current' ? 8 : 6}
                fill={color}
                stroke="#24211D"
                strokeOpacity={0.3}
                strokeWidth={1}
                opacity={status === 'locked' ? 0.45 : 1}
              />
              <text
                y={-12}
                textAnchor="middle"
                fontSize={11}
                fontFamily="var(--font-body)"
                fill="#24211D"
                opacity={status === 'locked' ? 0.5 : 0.9}
              >
                {city.name}
              </text>
              {status === 'locked' && (
                <foreignObject x={-6} y={-6} width={12} height={12}>
                  <Lock size={12} color="#24211D" strokeWidth={2.5} aria-hidden="true" />
                </foreignObject>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
