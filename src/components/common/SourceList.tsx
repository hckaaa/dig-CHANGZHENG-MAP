import type { SourceReference } from '../../types';

interface SourceListProps {
  sources: SourceReference[];
}

export function SourceList({ sources }: SourceListProps) {
  if (!sources.length) return null;

  return (
    <div className="mt-2 text-[11px] text-muted-text leading-relaxed">
      <span className="font-medium">资料来源：</span>
      {sources.map((source, idx) => (
        <span key={idx}>
          {source.organization ?? source.title}
          {idx < sources.length - 1 ? '；' : ''}
        </span>
      ))}
    </div>
  );
}
