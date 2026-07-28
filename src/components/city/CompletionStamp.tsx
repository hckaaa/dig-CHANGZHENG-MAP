import { motion, AnimatePresence } from 'framer-motion';
import { Stamp } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface CompletionStampProps {
  show: boolean;
  cityName: string;
}

export function CompletionStamp({ show, cityName }: CompletionStampProps) {
  const reducedMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.4, rotate: -15 }}
          animate={{ opacity: 1, scale: 1, rotate: -8 }}
          transition={{ duration: reducedMotion ? 0.2 : 0.5, ease: 'easeOut' }}
          className="inline-flex flex-col items-center gap-1 rounded-full border-4 border-longmarch-red px-6 py-4 text-longmarch-red"
          role="status"
          aria-live="polite"
        >
          <Stamp size={28} aria-hidden="true" />
          <span className="font-heading text-sm font-semibold">{cityName} · 已完成</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
