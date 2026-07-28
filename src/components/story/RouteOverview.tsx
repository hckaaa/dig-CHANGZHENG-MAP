import { motion } from 'framer-motion';
import { cities, routeSegments } from '../../data/cities';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function RouteOverview() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="w-full overflow-x-auto scrollbar-hide">
      <div className="flex min-w-max items-center justify-center gap-2 px-4 py-6 sm:gap-3">
        {cities.map((city, idx) => {
          const isLast = idx === cities.length - 1;
          const segment = routeSegments[idx];
          return (
            <div key={city.id} className="flex items-center gap-2 sm:gap-3">
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reducedMotion ? 0 : idx * 0.15, duration: 0.5 }}
                className="flex flex-col items-center gap-1.5"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-longmarch-red/40 bg-rice-white font-heading text-sm text-longmarch-red sm:h-11 sm:w-11">
                  {city.order}
                </span>
                <span className="text-xs font-medium text-ink-black sm:text-sm">{city.name}</span>
              </motion.div>
              {!isLast && (
                <motion.div
                  initial={reducedMotion ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: reducedMotion ? 0 : idx * 0.15 + 0.1, duration: 0.6 }}
                  style={{ transformOrigin: 'left' }}
                  className="flex flex-col items-center gap-0.5"
                >
                  <span
                    className={`block h-px w-6 sm:w-10 ${
                      segment?.kind === 'pursuit'
                        ? 'bg-longmarch-red'
                        : 'bg-victory-gold border-t border-dashed border-victory-gold bg-transparent'
                    }`}
                  />
                </motion.div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
