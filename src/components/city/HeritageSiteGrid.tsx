import { useState } from 'react';
import { MapPin } from 'lucide-react';
import type { HeritageSite } from '../../types';
import { ContentReviewBadge } from '../common/ContentReviewBadge';
import { SourceList } from '../common/SourceList';

interface HeritageSiteGridProps {
  sites: HeritageSite[];
}

function SiteThumbnail({ site }: { site: HeritageSite }) {
  const [failed, setFailed] = useState(false);

  if (!site.image || failed) {
    return (
      <div
        className="flex h-36 items-center justify-center rounded-lg bg-warm-beige/50 text-muted-text"
        aria-hidden="true"
      >
        <MapPin size={24} />
      </div>
    );
  }

  return (
    <div className="h-36 overflow-hidden rounded-lg bg-warm-beige/50">
      <img
        src={site.image}
        alt={`${site.name}外景`}
        loading="lazy"
        className="h-full w-full object-cover"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

export function HeritageSiteGrid({ sites }: HeritageSiteGridProps) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h2 className="font-heading text-xl font-semibold text-ink-black sm:text-2xl">
        革命旧址与纪念馆
      </h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {sites.map((site) => (
          <article
            key={site.id}
            className="rounded-xl border border-warm-beige bg-rice-white p-4"
          >
            <SiteThumbnail site={site} />
            <div className="mt-3 flex items-center gap-2">
              <h3 className="font-heading text-sm font-semibold text-ink-black">{site.name}</h3>
              <ContentReviewBadge />
            </div>
            <p className="mt-1 text-xs text-muted-text">{site.type}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-black/85">{site.summary}</p>
            {site.address && <p className="mt-1 text-xs text-muted-text">地址：{site.address}</p>}
            {site.coordinates && (
              <p className="text-xs text-muted-text">
                坐标：{site.coordinates[0]}, {site.coordinates[1]}
              </p>
            )}
            <SourceList sources={site.sources} />
          </article>
        ))}
      </div>
    </section>
  );
}
