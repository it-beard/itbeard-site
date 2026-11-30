// Consent to visit statistics.
//
// Google Analytics keeps cookies in the browser. Where that needs consent — the European Union,
// the rest of the European Economic Area and the United Kingdom — the Google tag does not get
// onto the page at all until the visitor allows it (see analytics.js): the bar at the bottom of
// the screen asks (components/CookieBar.jsx). Everywhere else the statistics start at once.
//
// The site has no backend to tell where a visitor is, so it goes by the time zone of the device:
// a zone of one of those countries — ask. When the zone says nothing (none, UTC), ask as well.
// It is an approximation: a traveller's phone keeps the zone of home.
//
// The answer is remembered in the browser and the question is not repeated. It can be changed at
// any moment and from any country: «Cookie settings» in the footer opens the same bar, which then
// also says whether the statistics are on.
//
// Where there are no statistics anyway (a local run, the tests) there is neither the question nor
// the footer link.
import { useSyncExternalStore } from 'react'
import { analyticsHere, startAnalytics } from './analytics'

const KEY = 'siteAnalytics' // 'yes' | 'no'

// A browser that blocks site data throws on any touch of localStorage.
const read = () => {
  try {
    const value = window.localStorage.getItem(KEY)
    return value === 'yes' || value === 'no' ? value : null
  } catch {
    return null
  }
}
const write = (choice) => {
  try {
    window.localStorage.setItem(KEY, choice)
  } catch {
    /* the answer lasts until the page is closed */
  }
}

// Time zones of the countries where these cookies need consent.
const CONSENT_ZONES = new Set(
  `
  Europe/Vienna Europe/Brussels Europe/Sofia Europe/Zagreb Asia/Nicosia Asia/Famagusta Europe/Nicosia
  Europe/Prague Europe/Copenhagen Europe/Tallinn Europe/Helsinki Europe/Mariehamn Europe/Paris
  Europe/Berlin Europe/Busingen Europe/Athens Europe/Budapest Europe/Dublin Europe/Rome Europe/Riga
  Europe/Vilnius Europe/Luxembourg Europe/Malta Europe/Amsterdam Europe/Warsaw Europe/Lisbon
  Atlantic/Madeira Atlantic/Azores Europe/Bucharest Europe/Bratislava Europe/Ljubljana Europe/Madrid
  Africa/Ceuta Atlantic/Canary Europe/Stockholm
  America/Cayenne America/Guadeloupe America/Martinique America/Marigot Indian/Mayotte Indian/Reunion
  Atlantic/Reykjavik Europe/Vaduz Europe/Oslo Arctic/Longyearbyen Atlantic/Jan_Mayen
  Europe/London Europe/Belfast
  `.split(/\s+/).filter(Boolean)
  // by line: the European Union (27 countries, Åland and the Portuguese and Spanish islands
  // included); the overseas departments of France; Iceland, Liechtenstein and Norway; the UK
)

const deviceTimeZone = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || ''
  } catch {
    return ''
  }
}

// Whether to ask before counting. No zone, UTC, Etc/… or a bare old name (GB, Poland, CET) do not
// say where the visitor is: better to ask once too often than to count someone who had to be asked.
export function consentNeeded(timeZone = deviceTimeZone()) {
  if (!timeZone || !timeZone.includes('/') || timeZone.startsWith('Etc/')) return true
  return CONSENT_ZONES.has(timeZone)
}

// Removes the cookies Google Analytics has put (_ga, _ga_XXXX, _gid, _gat…). Google puts them on
// the widest domain the browser allows, so they are removed at every level of the address.
function forgetCookies() {
  const names = document.cookie
    .split(';')
    .map((part) => part.split('=')[0].trim())
    .filter((name) => /^_(ga|gid|gat|gcl)/.test(name))
  const labels = window.location.hostname.split('.')
  const domains = labels.map((_, i) => labels.slice(i).join('.')).filter((domain) => domain.includes('.'))
  names.forEach((name) => {
    document.cookie = `${name}=; Max-Age=0; Path=/`
    domains.forEach((domain) => {
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${domain}`
    })
  })
}

// asks   — there are statistics here at all (then the footer has «Cookie settings»);
// choice — what the visitor answered: 'yes' | 'no' | null (not asked yet);
// on     — the statistics are on now: the Google tag is on the page;
// open   — the bar is shown;
// manual — the bar was opened by the visitor (from the footer), not by the site: then it says
//          what the state is now, and the focus moves to it.
const INITIAL = { asks: false, choice: null, on: false, open: false, manual: false }

export function createConsent() {
  let state = INITIAL
  let env = {}
  const listeners = new Set()
  const set = (patch) => {
    state = { ...state, ...patch }
    listeners.forEach((fn) => fn())
  }

  const turnOn = () => {
    env.startAnalytics()
    set({ on: true })
  }

  // The site starts. An answer given earlier works at once; with no answer the time zone decides:
  // consent needed — the bar is shown, not needed — the statistics start.
  // `options` replace what is read from the browser (the tests use that).
  function start(options = {}) {
    env = {
      hostname: window.location.hostname,
      timeZone: deviceTimeZone(),
      here: analyticsHere,
      startAnalytics,
      reload: () => window.location.reload(),
      ...options,
    }
    set(INITIAL)
    if (!env.here(env.hostname)) return
    const choice = read()
    set({ asks: true, choice })
    if (choice === 'yes') turnOn()
    else if (choice === null) {
      if (consentNeeded(env.timeZone)) set({ open: true })
      else turnOn()
    }
  }

  // The visitor's answer: 'yes' — allow, 'no' — do not.
  function choose(choice) {
    const wasOn = state.on
    write(choice)
    set({ choice, open: false, manual: false })
    if (choice === 'yes') {
      turnOn()
      return
    }
    // The statistics were already running (allowed earlier, or a country where they start
    // without a question): the Google tag is on the page and can only be stopped by loading the
    // page anew, without it. Before that the cookies it has put are removed.
    if (wasOn) {
      forgetCookies()
      env.reload()
    }
  }

  // «Cookie settings» in the footer: show the bar, with the state as it is now
  const reopen = () => {
    if (state.asks) set({ open: true, manual: true })
  }

  return {
    subscribe(fn) {
      listeners.add(fn)
      return () => listeners.delete(fn)
    },
    getState: () => state,
    start,
    choose,
    reopen,
  }
}

export const consent = createConsent()

// the consent state for components: { asks, choice, on, open, manual }
export const useConsent = () => useSyncExternalStore(consent.subscribe, consent.getState, consent.getState)
