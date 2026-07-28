import { PROJECT_INFO } from '../data/project';
import { HeroSection } from '../components/story/HeroSection';

export function HomePage() {
  return (
    <div>
      <HeroSection />

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <h2 className="font-heading text-xl font-semibold text-ink-black sm:text-2xl">
          学习路线定位
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-text sm:text-[15px]">
          {PROJECT_INFO.positioningStatement}
        </p>

        <h2 className="mt-10 font-heading text-xl font-semibold text-ink-black sm:text-2xl">
          五个章节主题
        </h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2">
          {PROJECT_INFO.chapters.map((chapter) => (
            <li
              key={chapter.order}
              className="flex items-start gap-3 rounded-xl border border-warm-beige bg-rice-white/60 p-4"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-longmarch-red/10 font-heading text-sm text-longmarch-red">
                {chapter.order}
              </span>
              <div>
                <p className="text-sm font-medium text-ink-black">{chapter.name}</p>
                <p className="mt-0.5 text-xs text-muted-text">{chapter.theme}</p>
              </div>
            </li>
          ))}
        </ol>

        <h2 className="mt-10 font-heading text-xl font-semibold text-ink-black sm:text-2xl">
          操作提示
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-text">
          <li>选择"开启学习路线"将按顺序解锁青岛、济南、瑞金、遵义、会宁五个章节。</li>
          <li>选择"自由探索"可以随时查看任意城市，不影响学习模式下已保存的进度。</li>
          <li>学习进度会自动保存在本机浏览器中，刷新页面后依然保留。</li>
        </ul>
      </section>
    </div>
  );
}
