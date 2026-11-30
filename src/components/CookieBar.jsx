import { useEffect, useRef } from 'react'
import { useLang } from '../lib/LangContext'
import { getPage } from '../lib/content'
import { consent, useConsent } from '../lib/consent'
import { ANALYTICS_ABOUT_URL } from '../data/site'

// The question about visit statistics (see src/lib/consent.js): one sentence and two buttons of
// equal weight — to refuse is as easy as to allow. The site shows it only where the cookies of
// the statistics need consent. It stands at the very end of the page and sticks to the bottom of
// the screen, so it does not cover the footer. Answered — gone. «Cookie settings» in the footer
// opens it again from any country: then it also says whether the statistics are on now.
export default function CookieBar() {
  const { lang } = useLang()
  const { cookies } = getPage('shared', lang)
  const { open, manual, on } = useConsent()
  const bar = useRef(null)

  // Opened from the footer — the focus goes to the bar: otherwise it has yet to be found with a
  // keyboard or a screen reader. Shown by the site — the focus stays: the page has just opened.
  useEffect(() => {
    if (open && manual) bar.current?.focus()
  }, [open, manual])

  if (!open) return null
  return (
    <section className="cookie-bar" ref={bar} tabIndex={-1} aria-label={cookies.title}>
      <div className="container cookie-bar-inner">
        <p className="cookie-text">
          {cookies.text}{' '}
          <a href={ANALYTICS_ABOUT_URL} target="_blank" rel="noopener">
            {cookies.more}
          </a>
          {manual && <span className="cookie-now">{on ? cookies.nowOn : cookies.nowOff}</span>}
        </p>
        <div className="cookie-actions">
          <button type="button" className="btn btn-secondary" onClick={() => consent.choose('no')}>
            {cookies.decline}
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => consent.choose('yes')}>
            {cookies.allow}
          </button>
        </div>
      </div>
    </section>
  )
}
