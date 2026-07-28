import { useEffect, useMemo, useRef } from 'react';
//import ReactECharts from 'echarts-for-react/lib/core';
// 1. 先将原来的导入重命名为一个临时变量（例如 ReactEChartsImport）
import ReactEChartsImport from 'echarts-for-react/lib/core';
// 2. 增加一步兼容性判断：如果是被 Vite 包装过的默认导出（带有 .default），就取 .default；否则取原对象
const ReactECharts = (ReactEChartsImport as any).default || ReactEChartsImport;
import { echarts } from '../../utils/echartsSetup';
import { cities, routeSegments } from '../../data/cities';
import { useChinaMapRegistration } from '../../hooks/useChinaMapRegistration';
import { useMapFocus } from '../../hooks/useMapFocus';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getCityStatus, STATUS_COLOR } from '../../utils/cityStatus';
import { MapFallback } from './MapFallback';
import type { CityId } from '../../types';

interface ChinaRouteMapProps {
  currentCityId: CityId | null;
  unlockedCities: CityId[];
  completedCities: CityId[];
  onSelectCity: (id: CityId) => void;
  className?: string;
}

export function ChinaRouteMap({
  currentCityId,
  unlockedCities,
  completedCities,
  onSelectCity,
  className,
}: ChinaRouteMapProps) {
  const mapStatus = useChinaMapRegistration();
  const { getFocusFor } = useMapFocus();
  const reducedMotion = useReducedMotion();
  const chartRef = useRef<any>(null);

  const statusByCity = useMemo(() => {
    const map = new Map<CityId, ReturnType<typeof getCityStatus>>();
    cities.forEach((c) => {
      map.set(
        c.id,
        getCityStatus({
          cityId: c.id,
          currentCityId,
          isUnlocked: unlockedCities.includes(c.id),
          isCompleted: completedCities.includes(c.id),
        }),
      );
    });
    return map;
  }, [currentCityId, unlockedCities, completedCities]);

  const option = useMemo(() => {
    const markerData = cities.map((c) => {
      const status = statusByCity.get(c.id)!;
      return {
        name: c.name,
        value: [...c.coordinates, 1],
        itemStyle: { color: STATUS_COLOR[status] },
        status,
      };
    });

    const lineData = routeSegments.map((seg) => {
      const from = cities.find((c) => c.id === seg.from)!;
      const to = cities.find((c) => c.id === seg.to)!;
      const fromDone = completedCities.includes(seg.from);
      const toDone = completedCities.includes(seg.to);
      const segmentComplete = fromDone && toDone;
      const segmentActive = currentCityId === seg.to || currentCityId === seg.from;
      const isPursuit = seg.kind === 'pursuit';
      const isUnlockedSeg = unlockedCities.includes(seg.to);

      return {
        coords: [from.coordinates, to.coordinates],
        lineStyle: {
          color: isPursuit ? '#B42318' : '#D6A84B',
          width: isPursuit ? 2.5 : 1.75,
          type: isPursuit ? 'solid' : 'dashed',
          opacity: !isUnlockedSeg ? 0.25 : segmentComplete ? 0.9 : segmentActive ? 0.75 : 0.4,
          curveness: 0.2,
        },
      };
    });

    const focus = getFocusFor(currentCityId);

    return {
      animationDurationUpdate: reducedMotion ? 0 : 700,
      animationEasingUpdate: 'cubicInOut',
      geo: {
        map: 'china',
        roam: false,
        center: focus.center,
        zoom: focus.zoom,
        itemStyle: {
          areaColor: '#F5F0E6',
          borderColor: '#B7AD97',
          borderWidth: 0.6,
        },
        emphasis: {
          itemStyle: { areaColor: '#EFE6D2' },
          label: { show: false },
        },
        select: { itemStyle: { areaColor: '#EFE6D2' } },
      },
      series: [
        {
          type: 'lines',
          coordinateSystem: 'geo',
          data: lineData,
          silent: true,
          zlevel: 1,
        },
        !reducedMotion && {
          type: 'lines',
          coordinateSystem: 'geo',
          zlevel: 2,
          silent: true,
          effect: {
            show: true,
            period: 6,
            trailLength: 0.4,
            symbol: 'circle',
            symbolSize: 5,
            color: '#D6A84B',
          },
          lineStyle: { width: 0, curveness: 0.2 },
          data: routeSegments
            .filter((seg) => unlockedCities.includes(seg.to) && !completedCities.includes(seg.to))
            .map((seg) => {
              const from = cities.find((c) => c.id === seg.from)!;
              const to = cities.find((c) => c.id === seg.to)!;
              return { coords: [from.coordinates, to.coordinates] };
            }),
        },
        {
          type: 'effectScatter',
          coordinateSystem: 'geo',
          zlevel: 3,
          symbolSize: (_value: number[], params: { data?: { status?: string } }) =>
            params.data?.status === 'current' ? 16 : 11,
          rippleEffect: reducedMotion
            ? { scale: 1, brushType: 'fill' }
            : { scale: 2.4, brushType: 'stroke' },
          showEffectOn: 'render',
          label: {
            show: true,
            position: 'top',
            formatter: '{b}',
            color: '#24211D',
            fontFamily: 'var(--font-body)',
            fontSize: 12,
            distance: 8,
          },
          itemStyle: {
            borderColor: '#24211D',
            borderWidth: 1,
            opacity: (params: { data?: { status?: string } }) =>
              params.data?.status === 'locked' ? 0.45 : 1,
          },
          data: markerData,
        },
      ].filter(Boolean),
    };
  }, [statusByCity, currentCityId, unlockedCities, completedCities, getFocusFor, reducedMotion]);

  useEffect(() => {
    const chart = chartRef.current;
    return () => {
      chart?.getEchartsInstance()?.dispose();
    };
  }, []);

  if (mapStatus === 'error') {
    return (
      <div className={className}>
        <MapFallback
          currentCityId={currentCityId}
          unlockedCities={unlockedCities}
          completedCities={completedCities}
          onSelectCity={onSelectCity}
        />
      </div>
    );
  }

  if (mapStatus === 'loading') {
    return (
      <div
        className={`${className ?? ''} flex items-center justify-center bg-rice-white paper-texture`}
        role="status"
        aria-live="polite"
      >
        <span className="text-muted-text text-sm animate-slow-pulse">地图加载中…</span>
      </div>
    );
  }

  return (
    <div className={className}>
      <ReactECharts
        ref={chartRef}
        echarts={echarts}
        option={option}
        notMerge={false}
        lazyUpdate
        style={{ width: '100%', height: '100%' }}
        onEvents={{
          click: (params: { name?: string }) => {
            const city = cities.find((c) => c.name === params.name);
            if (city) onSelectCity(city.id);
          },
        }}
        opts={{ renderer: 'canvas' }}
      />
    </div>
  );
}
