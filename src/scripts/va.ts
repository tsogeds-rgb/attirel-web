// Shared wrapper around Vercel Analytics `track` for attirel.com.
//
// Two jobs:
//  1. Tag every event with `paid: 'yes' | 'no'`, read from utm_medium=cpc on
//     the landing URL and remembered for the session, so paid vs organic is a
//     one-click breakdown in the free Vercel Events panel (which breaks down
//     by event property but not by UTM).
//  2. Fire nothing for sessions that look automated. December 2026 analytics
//     showed guide_scroll_depth dominated by a crawler executing our JS
//     (69% Singapore, 83% desktop Windows, identical counts per guide).
//     Scroll/view events additionally wait for a real input event, since a
//     headless browser scrolls without ever moving a pointer.
import { track as vaTrack } from '@vercel/analytics';

// Our inline scripts can run before the <Analytics /> loader (which sits at
// the end of <body>) has initialised. @vercel/analytics drops track() calls
// made before window.va exists, which lost every paid_guide_view in the first
// week of round two. Pre-create the same queue the loader would create; the
// loader adopts it (window.va = window.va || queue) and drains window.vaq.
declare global {
  interface Window {
    va?: (...args: unknown[]) => void;
    vaq?: unknown[][];
  }
}
if (typeof window !== 'undefined' && typeof window.va !== 'function') {
  window.va = function (...params: unknown[]) {
    (window.vaq = window.vaq || []).push(params);
  };
}

const PAID_KEY = 'attirel_paid';

function readPaid(): boolean {
  try {
    const medium = new URLSearchParams(window.location.search).get('utm_medium');
    if (medium && medium.toLowerCase() === 'cpc') {
      sessionStorage.setItem(PAID_KEY, '1');
      return true;
    }
    return sessionStorage.getItem(PAID_KEY) === '1';
  } catch {
    return false;
  }
}

export const paid: 'yes' | 'no' = readPaid() ? 'yes' : 'no';

const BOT_UA =
  /bot|crawl|spider|slurp|headless|phantom|lighthouse|pagespeed|pingdom|python|curl|wget|httpclient|scrapy|selenium|puppeteer|playwright/i;

export function looksAutomated(): boolean {
  try {
    const n = navigator as Navigator & { webdriver?: boolean };
    if (n.webdriver) return true;
    if (BOT_UA.test(n.userAgent || '')) return true;
    if (!n.languages || n.languages.length === 0) return true;
    // Headless Chrome reports a 0×0 outer window.
    if (window.outerWidth === 0 && window.outerHeight === 0) return true;
    return false;
  } catch {
    return false;
  }
}

const automated = looksAutomated();

// True once the visitor has produced an input event a crawler wouldn't.
let interacted = false;
const markInteracted = () => {
  interacted = true;
  for (const ev of INPUT_EVENTS) window.removeEventListener(ev, markInteracted);
};
const INPUT_EVENTS = ['pointermove', 'pointerdown', 'touchstart', 'keydown', 'wheel'] as const;
for (const ev of INPUT_EVENTS) window.addEventListener(ev, markInteracted, { passive: true, once: false });

export function hasInteracted(): boolean {
  return interacted;
}

type Props = Record<string, string | number | boolean>;

/**
 * Track an event unless the session looks automated. Adds `paid`.
 * @param requireInteraction  for passive events (views, scroll depth): also
 *   require a real input event first. Clicks are themselves interaction.
 */
export function track(name: string, props: Props = {}, requireInteraction = false): boolean {
  if (automated) return false;
  if (requireInteraction && !interacted) return false;
  vaTrack(name, { ...props, paid });
  return true;
}
