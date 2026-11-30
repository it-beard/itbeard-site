import { afterEach, describe, expect, it } from 'vitest'
import { ANALYTICS_ID } from '../data/site'
import { analyticsHere, startAnalytics, tagUrl } from './analytics'

const tags = () => [...document.querySelectorAll('script[src*="googletagmanager"]')]

afterEach(() => {
  tags().forEach((s) => s.remove())
  delete window.dataLayer
})

describe('visit statistics', () => {
  it('are counted on the real address of the site only', () => {
    expect(analyticsHere('itbeard.com')).toBe(true)
    expect(analyticsHere('localhost')).toBe(false)
    expect(analyticsHere('formananova.itbeard.com')).toBe(false)
    // jsdom runs the tests on localhost
    expect(analyticsHere()).toBe(false)
  })

  it('are off altogether when the site has no counter', () => {
    expect(analyticsHere('itbeard.com', '')).toBe(false)
  })

  it('start the way Google’s snippet does: its file once, and the «js» command in the queue', () => {
    expect(tags()).toHaveLength(0)
    startAnalytics()
    startAnalytics()
    expect(tags().map((s) => s.src)).toEqual([`https://www.googletagmanager.com/gtm.js?id=${ANALYTICS_ID}`])
    expect(tagUrl()).toBe(tags()[0].src)
    expect(tags()[0].async).toBe(true)
    // the tag wants the `arguments` object itself in the queue, not an array
    expect(window.dataLayer).toHaveLength(1)
    const [command] = window.dataLayer
    expect(Array.isArray(command)).toBe(false)
    expect(command[0]).toBe('js')
    expect(command[1]).toBeInstanceOf(Date)
  })
})
