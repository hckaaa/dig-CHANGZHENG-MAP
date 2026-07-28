import type { AppMode } from '../../types';

interface ModeSwitcherProps {
  mode: AppMode;
  onChange: (mode: AppMode) => void;
  className?: string;
}

export function ModeSwitcher({ mode, onChange, className }: ModeSwitcherProps) {
  return (
    <div
      className={`inline-flex items-center rounded-full border border-warm-beige bg-rice-white p-1 text-xs sm:text-sm ${className ?? ''}`}
      role="group"
      aria-label="学习模式切换"
    >
      <button
        type="button"
        onClick={() => onChange('learning')}
        aria-pressed={mode === 'learning'}
        className={`min-h-11 rounded-full px-3.5 py-1.5 font-medium transition-colors ${
          mode === 'learning'
            ? 'bg-longmarch-red text-rice-white'
            : 'text-muted-text hover:text-ink-black'
        }`}
      >
        学习模式
      </button>
      <button
        type="button"
        onClick={() => onChange('explore')}
        aria-pressed={mode === 'explore'}
        className={`min-h-11 rounded-full px-3.5 py-1.5 font-medium transition-colors ${
          mode === 'explore'
            ? 'bg-mountain-teal text-rice-white'
            : 'text-muted-text hover:text-ink-black'
        }`}
      >
        自由探索
      </button>
    </div>
  );
}
