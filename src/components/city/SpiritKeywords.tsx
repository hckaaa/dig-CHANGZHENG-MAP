import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { SpiritKeyword } from '../../types';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface SpiritKeywordsProps {
  keywords: SpiritKeyword[];
}

export function SpiritKeywords({ keywords }: SpiritKeywordsProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h2 className="font-heading text-xl font-semibold text-ink-black sm:text-2xl">
        长征精神关键词
      </h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {keywords.map((kw, idx) => {
          const isActive = activeIdx === idx;
          return (
            <button
              key={kw.title}
              type="button"
              onClick={() => setActiveIdx(isActive ? null : idx)}
              aria-expanded={isActive}
              className={`flex min-h-11 flex-col items-center justify-center gap-1 rounded-full border-2 px-4 py-5 font-heading text-lg transition-colors ${
                isActive
                  ? 'border-longmarch-red bg-longmarch-red text-rice-white'
                  : 'border-longmarch-red/40 text-longmarch-red hover:bg-longmarch-red/5'
              }`}
              style={{ aspectRatio: '1 / 1' }}
            >
              {kw.title}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {activeIdx !== null && (
          <motion.div
            key={keywords[activeIdx].title}
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-5 space-y-3 rounded-xl border border-warm-beige bg-warm-beige/25 p-5 text-sm leading-relaxed"
          >
            <p>
              <span className="font-medium text-ink-black">含义：</span>
              {keywords[activeIdx].meaning}
            </p>
            <p>
              <span className="font-medium text-ink-black">对青年的启示：</span>
              {keywords[activeIdx].youthMessage}
            </p>
            <p>
              <span className="font-medium text-ink-black">青年行动建议：</span>
              {keywords[activeIdx].action}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
