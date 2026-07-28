export function LoadingState({ label = '加载中…' }: { label?: string }) {
  return (
    <div
      className="flex min-h-[40vh] flex-col items-center justify-center gap-3 bg-rice-white paper-texture"
      role="status"
      aria-live="polite"
    >
      <div className="h-8 w-8 rounded-full border-2 border-longmarch-red/30 border-t-longmarch-red animate-spin" />
      <span className="text-sm text-muted-text">{label}</span>
    </div>
  );
}
