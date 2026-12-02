declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export function trackEvent(
  name: string,
  params?: Record<string, string | number | boolean>
) {
  if (!measurementId || typeof window === "undefined") return;
  window.gtag?.("event", name, params);
}