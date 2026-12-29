import { useEffect, useState, useCallback } from 'react';

export function parseHash(rawHash = window.location.hash) {
  const cleaned = rawHash.replace(/^#/, '') || '/';
  const [pathnameRaw, queryString = ''] = cleaned.split('?');
  const pathname = pathnameRaw.startsWith('/') ? pathnameRaw : `/${pathnameRaw}`;
  const normalizedPath =
    pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
  const params = new URLSearchParams(queryString);
  return { pathname: normalizedPath, params };
}

export function buildHref(pathname, params) {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (!params) return `#${normalized}`;
  const search =
    params instanceof URLSearchParams
      ? params.toString()
      : new URLSearchParams(
          Object.entries(params).filter(
            ([, v]) => v !== undefined && v !== null && v !== ''
          )
        ).toString();
  return search ? `#${normalized}?${search}` : `#${normalized}`;
}

export function useRouter() {
  const [route, setRoute] = useState(() => parseHash());

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((pathname, params, options = {}) => {
    const href = buildHref(pathname, params);
    if (window.location.hash !== href) {
      window.location.hash = href;
    } else {
      setRoute(parseHash(href));
    }
    if (!options.preserveScroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return {
    pathname: route.pathname,
    params: route.params,
    navigate,
  };
}
