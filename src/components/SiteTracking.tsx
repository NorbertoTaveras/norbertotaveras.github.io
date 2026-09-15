import emailjs from '@emailjs/browser';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { pageDefinitionForPath } from '../data/site';

const productionHost = 'norbertotaveras.github.io';
const analyticsId = 'G-48294NV7GX';
const emailServiceId = 'service_cs3f46f';
const emailTemplateId = 'template_76e81ec';
const emailPublicKey = 'YgZksdc3HGmr6xHkI';
const visitorNotificationKey = 'visitor_info_sent';

let visitorNotificationStarted = false;

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function isProductionSite() {
  return window.location.hostname === productionHost;
}

function initializeGoogleAnalytics() {
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = window.gtag ?? ((...args: unknown[]) => {
    window.dataLayer.push(args);
  });

  if (!document.getElementById('google-tag-script')) {
    const script = document.createElement('script');
    script.async = true;
    script.id = 'google-tag-script';
    script.src = `https://www.googletagmanager.com/gtag/js?id=${analyticsId}`;
    document.head.append(script);

    window.gtag('js', new Date());
    window.gtag('config', analyticsId, { send_page_view: false });
  }
}

async function notifyAboutVisitor() {
  if (visitorNotificationStarted || localStorage.getItem(visitorNotificationKey) === 'true') return;
  visitorNotificationStarted = true;

  try {
    const response = await fetch('https://ipapi.co/json/', {
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) throw new Error(`Visitor lookup failed with status ${response.status}`);

    const data = await response.json() as Record<string, unknown>;
    const visitor = {
      ip: data.ip,
      city: data.city,
      region: data.region,
      country_name: data.country_name,
      postal: data.postal,
      org: data.org,
      timestamp: new Date().toLocaleString(),
      latitude: data.latitude,
      longitude: data.longitude,
    };

    await emailjs.send(emailServiceId, emailTemplateId, visitor, {
      publicKey: emailPublicKey,
      limitRate: {
        id: 'visitor-notification',
        throttle: 10_000,
      },
    });
    localStorage.setItem(visitorNotificationKey, 'true');
  } catch {
    visitorNotificationStarted = false;
  }
}

export function SiteTracking() {
  const location = useLocation();

  useEffect(() => {
    if (!isProductionSite()) return;

    initializeGoogleAnalytics();
    const page = pageDefinitionForPath(location.pathname);
    window.gtag?.('event', 'page_view', {
      page_location: window.location.href,
      page_path: `${location.pathname}${location.search}`,
      page_title: page?.title ?? document.title,
    });
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!isProductionSite()) return;
    void notifyAboutVisitor();
  }, []);

  return null;
}
