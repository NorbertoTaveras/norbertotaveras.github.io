export type ResumePlacement = 'header' | 'home' | 'contact' | 'footer';

export const analyticsId = 'G-48294NV7GX';
export const productionHost = 'norbertotaveras.github.io';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function isProductionSite() {
  return window.location.hostname === productionHost;
}

export function initializeGoogleAnalytics() {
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

export function trackPageView(title: string, path: string) {
  window.gtag?.('event', 'page_view', {
    page_location: window.location.href,
    page_path: path,
    page_title: title,
  });
}

export function trackResumeDownload(placement: ResumePlacement, linkText: string) {
  window.gtag?.('event', 'resume_download', {
    link_text: linkText,
    link_url: new URL('/resume.pdf', window.location.origin).toString(),
    page_path: `${window.location.pathname}${window.location.search}`,
    placement,
  });
}
