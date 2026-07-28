import { PROJECT_INFO } from '../../data/project';

export function Footer() {
  return (
    <footer className="border-t border-warm-beige bg-rice-white px-6 py-8 text-center">
      <p className="mx-auto max-w-3xl text-xs leading-relaxed text-muted-text">
        {PROJECT_INFO.contentDisclaimer}
      </p>
    </footer>
  );
}
