import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { LangProvider } from '../lib/LangContext'
import { consent } from '../lib/consent'
import { ANALYTICS_ABOUT_URL } from '../data/site'
import Footer from './Footer'
import CookieBar from './CookieBar'

// the site as a visitor from `timeZone` opens it; the Google tag and the page reload are faked
function open(timeZone, { lang = 'be', hostname = 'itbeard.com' } = {}) {
  localStorage.setItem('siteLang', lang)
  const startAnalytics = vi.fn()
  const reload = vi.fn()
  consent.start({ hostname, timeZone, startAnalytics, reload })
  render(
    <LangProvider>
      <MemoryRouter>
        <Footer />
        <CookieBar />
      </MemoryRouter>
    </LangProvider>
  )
  return { startAnalytics, reload }
}

const bar = () => document.querySelector('.cookie-bar')
const settings = () => screen.queryByRole('button', { name: 'Налады cookie' })

beforeEach(() => localStorage.clear())
afterEach(cleanup)

describe('the cookie bar', () => {
  it('asks a visitor from the EU, with two equal buttons and a link to what Google gets', () => {
    const { startAnalytics } = open('Europe/Warsaw')
    expect(screen.getByRole('region', { name: 'Файлы cookie' })).toBe(bar())
    expect(bar()).toHaveTextContent('Можна палічыць ваш візіт праз Google Analytics?')
    const [no, yes] = [...bar().querySelectorAll('button')]
    expect([no.textContent, yes.textContent]).toEqual(['Ня трэба', 'Дазволіць'])
    expect(no.className).toBe(yes.className)
    const more = screen.getByRole('link', { name: 'Падрабязьней' })
    expect(more).toHaveAttribute('href', ANALYTICS_ABOUT_URL)
    expect(more).toHaveAttribute('target', '_blank')
    // shown by the site, it neither says «currently» nor takes the focus
    expect(bar().querySelector('.cookie-now')).toBeNull()
    expect(bar()).not.toHaveFocus()
    expect(startAnalytics).not.toHaveBeenCalled()
  })

  it('goes away with the answer, and «Allow» is what starts the statistics', async () => {
    const { startAnalytics } = open('Europe/Warsaw')
    await userEvent.click(screen.getByRole('button', { name: 'Дазволіць' }))
    expect(bar()).toBeNull()
    expect(startAnalytics).toHaveBeenCalledTimes(1)
    expect(localStorage.getItem('siteAnalytics')).toBe('yes')
    cleanup()

    localStorage.clear()
    const second = open('Europe/Warsaw')
    await userEvent.click(screen.getByRole('button', { name: 'Ня трэба' }))
    expect(bar()).toBeNull()
    expect(second.startAnalytics).not.toHaveBeenCalled()
    expect(localStorage.getItem('siteAnalytics')).toBe('no')
  })

  it('does not bother a visitor from elsewhere, who can still switch the statistics off in the footer', async () => {
    const { startAnalytics, reload } = open('Europe/Minsk')
    expect(bar()).toBeNull()
    expect(startAnalytics).toHaveBeenCalledTimes(1)

    await userEvent.click(settings())
    expect(bar()).toHaveTextContent('Цяпер: дазволена.')
    expect(bar()).toHaveFocus()
    await userEvent.click(screen.getByRole('button', { name: 'Ня трэба' }))
    expect(bar()).toBeNull()
    expect(reload).toHaveBeenCalledTimes(1)
  })

  it('opened from the footer after a refusal, says so', async () => {
    localStorage.setItem('siteAnalytics', 'no')
    const { startAnalytics } = open('Europe/Warsaw')
    expect(bar()).toBeNull()
    await userEvent.click(settings())
    expect(bar()).toHaveTextContent('Цяпер: не дазволена.')
    expect(startAnalytics).not.toHaveBeenCalled()
  })

  it('and the footer link are absent where the site counts nothing', () => {
    open('Europe/Warsaw', { hostname: 'localhost' })
    expect(bar()).toBeNull()
    expect(settings()).toBeNull()
  })

  it('is translated', () => {
    open('Europe/Warsaw', { lang: 'en' })
    expect(screen.getByRole('region', { name: 'Cookies' })).toHaveTextContent('May I count your visit with Google Analytics?')
    expect(screen.getByRole('button', { name: 'No thanks' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Allow' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Learn more' })).toBeInTheDocument()
  })
})
