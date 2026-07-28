import { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { LoadingState } from './components/common/LoadingState';
import { HomePage } from './pages/HomePage';
import { LearningProgressProvider } from './app/LearningProgressContext';

const MapPage = lazy(() => import('./pages/MapPage').then((m) => ({ default: m.MapPage })));
const CityPage = lazy(() => import('./pages/CityPage').then((m) => ({ default: m.CityPage })));
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

const TITLES: Record<string, string> = {
  '/': '青年版长征精神学习路线',
  '/map': '总览地图 | 青年版长征精神学习路线',
};

function useDocumentTitle() {
  const location = useLocation();
  useEffect(() => {
    const known = TITLES[location.pathname];
    if (known) {
      document.title = known;
    }
  }, [location.pathname]);
}

function ScrollToTop() {
  const location = useLocation();
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.hash]);
  return null;
}

function App() {
  useDocumentTitle();

  return (
    <div className="flex min-h-screen flex-col bg-rice-white font-body text-ink-black">
      <ScrollToTop />
      <Header />
      <ErrorBoundary>
        <Suspense fallback={<LoadingState label="页面加载中…" />}>
          <main className="flex-1">
            <LearningProgressProvider>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/map" element={<MapPage />} />
                <Route path="/city/:cityId" element={<CityPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </LearningProgressProvider>
          </main>
        </Suspense>
      </ErrorBoundary>
      <Footer />
    </div>
  );
}

export default App;
