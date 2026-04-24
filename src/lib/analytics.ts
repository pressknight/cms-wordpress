// Lightweight analytics helper. Loads GA4 + Meta Pixel only if IDs are set
// in site_settings. Provides a typed `track` helper used throughout the app.

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    _aiAnalyticsLoaded?: boolean;
  }
}

interface AnalyticsConfig {
  ga4_id?: string;
  meta_pixel_id?: string;
}

export function loadAnalytics(cfg: AnalyticsConfig) {
  if (typeof window === "undefined") return;
  if (window._aiAnalyticsLoaded) return;
  window._aiAnalyticsLoaded = true;

  // Google Analytics 4
  if (cfg.ga4_id) {
    const id = cfg.ga4_id;
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", id, { send_page_view: true });
  }

  // Meta Pixel
  if (cfg.meta_pixel_id) {
    const id = cfg.meta_pixel_id;
    /* eslint-disable */
    (function (f: any, b: Document, e: string, v: string) {
      if (f.fbq) return;
      const n: any = (f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      });
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      const t = b.createElement(e) as HTMLScriptElement;
      t.async = true;
      t.src = v;
      const s = b.getElementsByTagName(e)[0];
      s.parentNode!.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    /* eslint-enable */
    window.fbq?.("init", id);
    window.fbq?.("track", "PageView");
  }
}

export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", event, params);
    window.fbq?.("trackCustom", event, params);
  } catch {
    /* noop */
  }
}
