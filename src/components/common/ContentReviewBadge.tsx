interface ContentReviewBadgeProps {
  className?: string;
}

export function ContentReviewBadge({ className }: ContentReviewBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border border-longmarch-red/40 bg-longmarch-red/5 px-2.5 py-0.5 text-[11px] font-medium text-longmarch-red ${className ?? ''}`}
    >
      内容待审核
    </span>
  );
}
