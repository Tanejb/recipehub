import { VARIANT } from './variant'

// Microsoft Clarity se naloži samo na produkcijskih naslovih (glej index.html), drugje je klic prazen.
declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void
  }
}

/** Seji doda oznako »varianta« (A ali B), po kateri v Clarityju ločimo podatke. */
export function tagVariant() {
  window.clarity?.('set', 'varianta', VARIANT.toUpperCase())
}

/** Pošlje lasten dogodek (Smart event) v Clarity. */
export function trackEvent(name: string) {
  window.clarity?.('event', name)
}
