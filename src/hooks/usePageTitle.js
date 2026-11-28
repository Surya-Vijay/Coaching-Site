import { useEffect } from 'react';
import { PAGES, SITE } from '../data/content.js';

function setMeta(attr, key, content) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) { tag = document.createElement('meta'); tag.setAttribute(attr, key); document.head.appendChild(tag); }
  tag.setAttribute('content', content);
}

// Sets the browser tab title and the description / share-preview text for the current page.
// Pass the page name used in PAGES (data/content.js); '' means the home page.
export default function usePageTitle(name) {
  useEffect(() => {
    const title = name ? `${name} | ${SITE.name}` : `${SITE.name} | Coaching for Grades 6-12`;
    const description = PAGES[name || 'Home'] || PAGES.Home;
    document.title = title;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
  }, [name]);
}
