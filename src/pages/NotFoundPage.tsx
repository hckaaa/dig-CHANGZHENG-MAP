import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="font-heading text-2xl text-ink-black">页面未找到</p>
      <p className="text-sm text-muted-text">该页面不存在，或城市编号有误。</p>
      <Link
        to="/"
        className="min-h-11 rounded-full bg-longmarch-red px-6 py-2.5 text-sm font-medium text-rice-white flex items-center"
      >
        返回首页
      </Link>
    </div>
  );
}
