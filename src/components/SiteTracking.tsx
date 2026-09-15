import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { pageDefinitionForPath } from '../data/site';
import { initializeGoogleAnalytics, isProductionSite, trackPageView } from '../lib/analytics';

export function SiteTracking() {
  const location = useLocation();

  useEffect(() => {
    if (!isProductionSite()) return;

    initializeGoogleAnalytics();
    const page = pageDefinitionForPath(location.pathname);
    trackPageView(page?.title ?? document.title, `${location.pathname}${location.search}`);
  }, [location.pathname, location.search]);

  return null;
}
