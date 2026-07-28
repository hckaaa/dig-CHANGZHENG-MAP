import { Sparkles } from 'lucide-react';

interface YouthActionCardProps {
  action: string;
}

export function YouthActionCard({ action }: YouthActionCardProps) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="rounded-xl border border-victory-gold/40 bg-victory-gold/10 p-5">
        <div className="flex items-center gap-2 text-victory-gold">
          <Sparkles size={18} aria-hidden="true" />
          <h2 className="font-heading text-lg font-semibold text-ink-black">青春行动卡</h2>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ink-black/85">{action}</p>
        <p className="mt-2 text-xs text-muted-text">
          本项目不需要提交表单，你可以在自己的笔记或日记中记录这个行动。
        </p>
      </div>
    </section>
  );
}
