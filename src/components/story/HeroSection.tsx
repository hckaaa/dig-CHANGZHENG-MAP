import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PROJECT_INFO } from '../../data/project';
import { RouteOverview } from '../story/RouteOverview';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useLearningProgress } from '../../app/LearningProgressContext';

export function HeroSection() {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();
  const { setMode } = useLearningProgress();

  const startLearning = () => {
    setMode('learning');
    navigate('/map');
  };

  const startExploring = () => {
    setMode('explore');
    navigate('/map');
  };

  return (
    <section className="relative overflow-hidden border-b border-warm-beige bg-rice-white paper-texture px-4 pt-14 pb-10 text-center sm:pt-20 sm:pb-14">
      <div className="mx-auto max-w-3xl">
        <motion.p
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-4 font-heading text-xs tracking-[0.3em] text-muted-text"
        >
          档案编号 · YOUTH-LM-2026
        </motion.p>

        <motion.h1
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-heading text-3xl font-semibold leading-tight text-ink-black sm:text-4xl md:text-5xl"
        >
          {PROJECT_INFO.title}
        </motion.h1>

        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mx-auto mt-4 max-w-xl text-sm text-muted-text sm:text-base"
        >
          {PROJECT_INFO.subtitle}
        </motion.p>

        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-ink-black/80 sm:text-[15px]"
        >
          {PROJECT_INFO.guideText}
        </motion.p>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <button
            type="button"
            onClick={startLearning}
            className="min-h-11 w-full rounded-full bg-longmarch-red px-7 py-3 text-sm font-medium text-rice-white shadow-sm transition-transform hover:scale-[1.02] sm:w-auto"
          >
            开启学习路线
          </button>
          <button
            type="button"
            onClick={startExploring}
            className="min-h-11 w-full rounded-full border border-mountain-teal px-7 py-3 text-sm font-medium text-mountain-teal transition-colors hover:bg-mountain-teal/5 sm:w-auto"
          >
            自由探索
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <RouteOverview />
      </motion.div>
    </section>
  );
}
