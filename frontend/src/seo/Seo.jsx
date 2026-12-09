import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ROUTES, SITE_NAME, DEFAULT_IMAGE, isNoIndex } from './routes';

const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://rideeverest.com').replace(/\/$/, '');

const setMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

/** Keeps <title>, description, canonical, Open Graph and robots in step with the route. */
const Seo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
    const data = ROUTES[path];
    const noindex = isNoIndex(path) || (!data && path !== '/');
    const title = data?.title || `${SITE_NAME} | Private Luxury SUV Transportation`;
    const description = data?.description || ROUTES['/'].description;
    const url = `${SITE_URL}${path === '/' ? '' : path}`;
    const image = `${SITE_URL}${DEFAULT_IMAGE}`;

    document.title = title;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', image);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', image);

    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }, [pathname]);

  return null;
};

export default Seo;
