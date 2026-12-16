import { useEffect } from 'react';

const HOME_TITLE = 'Lüftungsreinigung Luzern & Zentralschweiz | Ventpro GmbH';
const HOME_DESCRIPTION =
  'Ventpro ist Ihr Ansprechpartner für Lüftungsreinigungen und Hygieneinspektionen in Luzern und der Zentralschweiz. Jetzt unverbindlich Offerte anfragen.';

function usePageMeta({ title, description, path }) {
  useEffect(() => {
    const meta = document.querySelector('meta[name="description"]');
    const previousDescription = meta?.getAttribute('content') ?? HOME_DESCRIPTION;

    document.title = title;
    if (meta) meta.setAttribute('content', description);

    let canonical = document.querySelector('link[rel="canonical"]');
    const createdCanonical = !canonical;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    const previousCanonical = canonical.getAttribute('href');
    canonical.setAttribute('href', `${window.location.origin}${path}`);

    return () => {
      document.title = HOME_TITLE;
      if (meta) meta.setAttribute('content', previousDescription);
      if (createdCanonical) {
        canonical.remove();
      } else if (previousCanonical) {
        canonical.setAttribute('href', previousCanonical);
      }
    };
  }, [title, description, path]);
}

export default usePageMeta;
