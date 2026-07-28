import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { CityChapter } from '../../types';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface CityHeroProps {
  city: CityChapter;
}

export function CityHero({ city }: CityHeroProps) {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden border-b border-warm-beige px-4 pt-10 pb-14 text-center sm:pt-14 sm:pb-20"
      style={{
        background: `linear-gradient(160deg, ${city.themeColors.primary}12, #F5F0E6 55%)`,
      }}
    >
      {/* decorative SVG ridge lines standing in for a location illustration */}
      <svg
        viewBox="0 0 400 160"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full opacity-25 sm:h-32"
        aria-hidden="true"
        preserveAspectRatio="none"
      >
        <path
          d="M0 120 Q 60 60 120 100 T 240 90 T 400 110 V160 H0 Z"
          fill={city.themeColors.primary}
        />
        <path
          d="M0 140 Q 80 100 160 130 T 320 120 T 400 135 V160 H0 Z"
          fill={city.themeColors.accent}
          opacity={0.5}
        />
      </svg>

      <button
        type="button"
        onClick={() => navigate('/map')}
        className="relative z-10 mx-auto mb-6 flex min-h-11 items-center gap-1.5 rounded-full border border-warm-beige bg-rice-white/80 px-4 py-2 text-sm text-muted-text hover:text-ink-black"
      >
        <ArrowLeft size={16} /> 返回总览地图
      </button>

      <motion.p
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative z-10 font-heading text-xs tracking-[0.3em] text-muted-text"
      >
        第 {city.order} 站 · {city.province}
      </motion.p>

      <motion.h1
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative z-10 mt-3 font-heading text-3xl font-semibold text-ink-black sm:text-4xl"
      >
        {city.name} · {city.chapterTitle}
      </motion.h1>

      <motion.p
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="relative z-10 mx-auto mt-4 max-w-xl text-sm italic text-muted-text sm:text-base"
      >
        {city.lead}
      </motion.p>

      <motion.p
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="relative z-10 mt-3 text-xs text-muted-text"
      >
        坐标：{city.coordinates[0].toFixed(4)}, {city.coordinates[1].toFixed(4)}
      </motion.p>
    </section>
  );
}
