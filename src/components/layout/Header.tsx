import { Link, useLocation } from 'react-router-dom';
import { PROJECT_INFO } from '../../data/project';

export function Header() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className="sticky top-0 z-40 border-b border-warm-beige/70 bg-rice-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link
          to="/"
          className="font-heading text-sm font-semibold tracking-wide text-ink-black sm:text-base"
        >
          {PROJECT_INFO.title}
        </Link>
        {!isHome && (
          <nav className="flex items-center gap-4 text-sm text-muted-text">
            <Link to="/map" className="min-h-11 flex items-center hover:text-longmarch-red">
              总览地图
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
