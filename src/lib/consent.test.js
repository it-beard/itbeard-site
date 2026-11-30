import { beforeEach, describe, expect, it, vi } from 'vitest'
import { consentNeeded, createConsent } from './consent'

// a consent of its own for every test, on the site's real address, with the tag and the reload faked
function begin(timeZone, options = {}) {
  const startAnalytics = vi.fn()
  const reload = vi.fn()
  const consent = createConsent()
  consent.start({ hostname: 'itbeard.com', timeZone, startAnalytics, reload, ...options })
  return { consent, startAnalytics, reload }
}

beforeEach(() => {
  localStorage.clear()
  document.cookie.split(';').forEach((c) => (document.cookie = `${c.split('=')[0].trim()}=; Max-Age=0; Path=/`))
})

describe('where consent is needed', () => {
  it('is the European Union, the rest of the EEA and the United Kingdom, by the time zone of the device', () => {
    const asked = ['Europe/Warsaw', 'Europe/Berlin', 'Europe/Vilnius', 'Europe/Dublin', 'Asia/Nicosia', 'Atlantic/Canary']
    const overseas = ['Indian/Reunion', 'America/Martinique', 'Europe/Mariehamn']
    const sameRules = ['Atlantic/Reykjavik', 'Europe/Vaduz', 'Europe/Oslo', 'Europe/London']
    for (const zone of [...asked, ...overseas, ...sameRules]) expect(consentNeeded(zone), zone).toBe(true)
  })

  it('is not the rest of the world, Europe outside those countries included', () => {
    const zones = ['Europe/Minsk', 'Europe/Kyiv', 'Europe/Kiev', 'Europe/Moscow', 'Europe/Istanbul', 'Europe/Zurich']
    const far = ['America/New_York', 'Asia/Tbilisi', 'Asia/Tokyo', 'Australia/Sydney', 'Africa/Cairo']
    for (const zone of [...zones, ...far]) expect(consentNeeded(zone), zone).toBe(false)
  })

  it('is also wherever the zone does not say where the visitor is', () => {
    for (const zone of ['', 'UTC', 'GMT', 'Etc/GMT-3', 'CET', 'GB']) expect(consentNeeded(zone), zone).toBe(true)
  })
})

describe('consent to visit statistics', () => {
  it('is asked for where it is needed, and nothing is counted before the answer', () => {
    const { consent, startAnalytics } = begin('Europe/Warsaw')
    expect(consent.getState()).toMatchObject({ asks: true, choice: null, on: false, open: true, manual: false })
    expect(startAnalytics).not.toHaveBeenCalled()
  })

  it('is not asked for elsewhere: the statistics start at once', () => {
    const { consent, startAnalytics } = begin('Europe/Minsk')
    expect(consent.getState()).toMatchObject({ asks: true, choice: null, on: true, open: false })
    expect(startAnalytics).toHaveBeenCalledTimes(1)
  })

  it('«Allow» starts the statistics and is remembered', () => {
    const { consent, startAnalytics } = begin('Europe/Warsaw')
    consent.choose('yes')
    expect(consent.getState()).toMatchObject({ choice: 'yes', on: true, open: false })
    expect(startAnalytics).toHaveBeenCalledTimes(1)

    const next = begin('Europe/Warsaw')
    expect(next.consent.getState()).toMatchObject({ choice: 'yes', on: true, open: false })
    expect(next.startAnalytics).toHaveBeenCalledTimes(1)
  })

  it('«No thanks» keeps the tag off the page, now and on the next visit — in any country', () => {
    const { consent, startAnalytics, reload } = begin('Europe/Warsaw')
    consent.choose('no')
    expect(consent.getState()).toMatchObject({ choice: 'no', on: false, open: false })
    expect(startAnalytics).not.toHaveBeenCalled()
    // nothing was running, so there is nothing to reload the page for
    expect(reload).not.toHaveBeenCalled()

    for (const zone of ['Europe/Warsaw', 'Europe/Minsk']) {
      const next = begin(zone)
      expect(next.consent.getState()).toMatchObject({ choice: 'no', on: false, open: false })
      expect(next.startAnalytics).not.toHaveBeenCalled()
    }
  })

  it('can be taken back from the footer: the cookies of the statistics go, and the page loads anew without the tag', () => {
    const { consent, reload } = begin('Europe/Minsk')
    document.cookie = '_ga=GA1.1.1.1; Path=/'
    document.cookie = '_ga_2F0C6NYP8Z=GS1.1.1; Path=/'
    document.cookie = 'other=stays; Path=/'

    consent.reopen()
    expect(consent.getState()).toMatchObject({ open: true, manual: true, on: true })
    consent.choose('no')

    expect(document.cookie).toBe('other=stays')
    expect(reload).toHaveBeenCalledTimes(1)
    expect(localStorage.getItem('siteAnalytics')).toBe('no')
  })

  it('does not exist where nothing is counted: no question, no settings to open', () => {
    const { consent, startAnalytics } = begin('Europe/Warsaw', { hostname: 'localhost' })
    expect(consent.getState()).toMatchObject({ asks: false, open: false, on: false })
    consent.reopen()
    expect(consent.getState().open).toBe(false)
    expect(startAnalytics).not.toHaveBeenCalled()
  })

  it('works in a browser that blocks storage: the answer lasts for the visit', () => {
    const getItem = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    const setItem = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    try {
      const { consent, startAnalytics } = begin('Europe/Warsaw')
      expect(consent.getState().open).toBe(true)
      consent.choose('yes')
      expect(consent.getState()).toMatchObject({ choice: 'yes', on: true, open: false })
      expect(startAnalytics).toHaveBeenCalledTimes(1)
    } finally {
      getItem.mockRestore()
      setItem.mockRestore()
    }
  })
})
