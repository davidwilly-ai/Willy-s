'use client'

import { useSyncExternalStore } from 'react'

const KEY = 'willys-consent-v1'
const EVENT = 'willys-consent-change'

/** `external`: user allows content from third parties (e.g. OpenStreetMap). Nothing else is tracked. */
export type Consent = { external: boolean; at: string }

function read(): string | null {
  try {
    return window.localStorage.getItem(KEY)
  } catch {
    return null
  }
}

export function saveConsent(external: boolean) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ external, at: new Date().toISOString() }))
  } catch {
    /* storage unavailable — choice only lasts for this page view */
  }
  window.dispatchEvent(new Event(EVENT))
}

export function resetConsent() {
  try {
    window.localStorage.removeItem(KEY)
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event(EVENT))
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb)
  window.addEventListener('storage', cb)
  return () => {
    window.removeEventListener(EVENT, cb)
    window.removeEventListener('storage', cb)
  }
}

/** Raw stored string, `undefined` on the server (so the banner never flashes for returning visitors). */
export function useConsentRaw(): string | null | undefined {
  return useSyncExternalStore(subscribe, read, () => undefined)
}

export function useConsent(): Consent | null | undefined {
  const raw = useConsentRaw()
  if (raw === undefined) return undefined
  if (raw === null) return null
  try {
    return JSON.parse(raw) as Consent
  } catch {
    return null
  }
}
