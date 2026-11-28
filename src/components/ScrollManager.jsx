import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// New page => start at the top. Link with #section => scroll to that section.
export default function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}
