import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ResetProgressDialogProps {
  onConfirmReset: () => void;
}

export function ResetProgressDialog({ onConfirmReset }: ResetProgressDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const closeBtn = dialogRef.current?.querySelector<HTMLElement>('button');
    closeBtn?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [isOpen]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        className="flex min-h-11 items-center gap-1.5 rounded-full border border-warm-beige px-3.5 py-1.5 text-xs text-muted-text hover:border-longmarch-red/40 hover:text-longmarch-red sm:text-sm"
      >
        <RotateCcw size={14} /> 重置学习进度
      </button>

      {createPortal(
        <AnimatePresence>
          {isOpen && (
            <>
              <motion.div
                className="fixed inset-0 z-[60] bg-ink-black/40"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.2 }}
                onClick={() => setIsOpen(false)}
                aria-hidden="true"
              />
              <motion.div
                ref={dialogRef}
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="reset-dialog-title"
                aria-describedby="reset-dialog-desc"
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: reducedMotion ? 0 : 0.2 }}
                className="fixed left-1/2 top-1/2 z-[60] w-[min(90vw,380px)] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-rice-white p-6 shadow-xl"
              >
                <h2 id="reset-dialog-title" className="font-heading text-lg text-ink-black">
                  确认重置学习进度？
                </h2>
                <p id="reset-dialog-desc" className="mt-2 text-sm text-muted-text">
                  此操作会清除已完成城市、已解锁城市等本地保存的学习进度，且无法恢复。
                </p>
                <div className="mt-5 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="min-h-11 rounded-full border border-warm-beige px-4 py-2 text-sm text-ink-black"
                  >
                    取消
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onConfirmReset();
                      setIsOpen(false);
                    }}
                    className="min-h-11 rounded-full bg-longmarch-red px-4 py-2 text-sm font-medium text-rice-white"
                  >
                    确认重置
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
