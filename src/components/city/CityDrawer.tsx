import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { CityChapter } from '../../types';
import { getCityStatus } from '../../utils/cityStatus';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useResponsiveLayout } from '../../hooks/useResponsiveLayout';

interface CityDrawerProps {
  city: CityChapter | null;
  isOpen: boolean;
  onClose: () => void;
  isUnlocked: boolean;
  isCompleted: boolean;
  isCurrent: boolean;
  triggerRef?: React.RefObject<HTMLElement | null>;
}

export function CityDrawer({
  city,
  isOpen,
  onClose,
  isUnlocked,
  isCompleted,
  isCurrent,
  triggerRef,
}: CityDrawerProps) {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();
  const { isMobile } = useResponsiveLayout();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      (triggerRef?.current ?? previouslyFocused)?.focus?.();
    };
  }, [isOpen, onClose, triggerRef]);

  if (!city) return null;

  const status = getCityStatus({
    cityId: city.id,
    currentCityId: isCurrent ? city.id : null,
    isUnlocked,
    isCompleted,
  });

  const panelVariants = isMobile
    ? {
        hidden: { y: '100%' },
        visible: { y: 0 },
      }
    : {
        hidden: { x: '100%' },
        visible: { x: 0 },
      };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-ink-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="city-drawer-title"
            initial={panelVariants.hidden}
            animate={panelVariants.visible}
            exit={panelVariants.hidden}
            transition={{ duration: reducedMotion ? 0 : 0.3, ease: 'easeInOut' }}
            className={`fixed z-50 flex flex-col bg-rice-white shadow-xl ${
              isMobile
                ? 'inset-x-0 bottom-0 max-h-[80vh] rounded-t-2xl'
                : 'inset-y-0 right-0 w-full max-w-[440px]'
            }`}
          >
            <div className="flex items-center justify-between border-b border-warm-beige px-5 py-4">
              <div>
                <p className="text-xs text-muted-text">第 {city.order} 站</p>
                <h2 id="city-drawer-title" className="font-heading text-lg text-ink-black">
                  {city.name} · {city.chapterTitle}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="关闭抽屉"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-text hover:bg-warm-beige/60 hover:text-ink-black"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              <p className="text-sm leading-relaxed text-ink-black/85">{city.introduction}</p>

              <div className="mt-5">
                <p className="text-xs font-medium text-muted-text">精神关键词</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {city.keywords.map((kw) => (
                    <span
                      key={kw.title}
                      className="rounded-full border border-longmarch-red/30 bg-longmarch-red/5 px-3 py-1 text-xs text-longmarch-red"
                    >
                      {kw.title}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <p className="text-xs font-medium text-muted-text">代表性事件</p>
                <ul className="mt-2 space-y-1.5 text-sm text-ink-black/85">
                  {city.events.map((event) => (
                    <li key={event.id}>· {event.title}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <p className="text-xs font-medium text-muted-text">革命旧址 / 纪念馆</p>
                <ul className="mt-2 space-y-1.5 text-sm text-ink-black/85">
                  {city.sites.map((site) => (
                    <li key={site.id}>· {site.name}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-lg bg-warm-beige/40 px-4 py-3 text-sm">
                {status === 'locked' ? (
                  <p className="text-muted-text">完成上一站学习后即可解锁本章。</p>
                ) : (
                  <p className="text-ink-black/80">
                    当前状态：{status === 'completed' ? '已完成' : status === 'current' ? '进行中' : '已解锁，尚未完成'}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2 border-t border-warm-beige px-5 py-4">
              <button
                type="button"
                disabled={status === 'locked'}
                onClick={() => {
                  onClose();
                  navigate(`/city/${city.id}`);
                }}
                className={`flex min-h-11 items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium ${
                  status === 'locked'
                    ? 'cursor-not-allowed bg-warm-beige text-muted-text'
                    : 'bg-longmarch-red text-rice-white hover:scale-[1.01]'
                }`}
              >
                {status === 'locked' ? <Lock size={15} /> : null}
                进入沉浸式章节
                {status !== 'locked' && <ArrowRight size={15} />}
              </button>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-11 flex-1 rounded-full border border-warm-beige px-4 py-2 text-sm text-muted-text hover:bg-warm-beige/40"
                >
                  关闭
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate('/map');
                  }}
                  className="min-h-11 flex-1 rounded-full border border-warm-beige px-4 py-2 text-sm text-muted-text hover:bg-warm-beige/40"
                >
                  返回全览
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body,
  );
}
