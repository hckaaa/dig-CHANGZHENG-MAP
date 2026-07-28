import type { ReactNode } from 'react';

interface StoryMapLayoutProps {
  map: ReactNode;
  legend: ReactNode;
  progress: ReactNode;
  modeSwitcher: ReactNode;
  chapters: ReactNode;
}

export function StoryMapLayout({ map, legend, progress, modeSwitcher, chapters }: StoryMapLayoutProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="flex flex-col gap-3 border-b border-warm-beige py-3 sm:flex-row sm:items-center sm:justify-between">
        {progress}
        {modeSwitcher}
      </div>

      <div className="flex flex-col gap-6 py-6 lg:flex-row lg:gap-8">
        <div className="lg:w-[64%]">
          <div className="sticky top-[calc(3.5rem+1px)] z-10 h-[42vh] overflow-hidden rounded-2xl border border-warm-beige shadow-sm sm:h-[48vh] lg:h-[calc(100vh-8rem)]">
            {map}
          </div>
          <div className="mt-3 hidden lg:block">{legend}</div>
        </div>

        <div className="flex flex-col gap-5 lg:w-[36%]">{chapters}</div>
        <div className="mt-2 lg:hidden">{legend}</div>
      </div>
    </div>
  );
}
