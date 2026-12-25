import { afterEach, expect, test } from 'vitest'
import { cleanup, fireEvent, render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { LangProvider } from '../lib/LangContext'
import { STRIPE_LINKS } from '../data/stripe'
import { CRYPTO_WALLETS } from '../data/site'
import Support from './Support'

afterEach(() => {
  cleanup()
  window.history.replaceState(null, '', '/')
  window.localStorage.removeItem('siteLang')
})

test.each(['be', 'en'])('separates Patreon membership from one-time tips (%s)', (lang) => {
  window.history.replaceState(null, '', '/support?lang=' + lang)
  const { container, getAllByRole } = render(
    <MemoryRouter initialEntries={['/support']}>
      <LangProvider><Support /></LangProvider>
    </MemoryRouter>,
  )
  const sections = getAllByRole('heading', { level: 2 }).map((node) => node.closest('section'))
  expect(sections).toHaveLength(2)
  expect(sections[0].querySelector('#patreon a').href).toBe('https://www.patreon.com/itbeard')
  expect(sections[0].textContent).toContain('Навіны Барады')
  expect([...sections[1].querySelectorAll('article')].map((node) => node.id)).toEqual(['stripe', 'tribute', 'crypto'])
  expect(container.querySelector('#tribute a').href).toBe('https://telegram.me/tribute/app?startapp=dn4b')
  expect(container.querySelectorAll('#crypto code')).toHaveLength(CRYPTO_WALLETS.length)

  const pay = container.querySelector('#stripe a')
  expect(pay.href).toBe(STRIPE_LINKS[10])
  const options = getAllByRole('radio')
  expect(options.map((option) => option.value)).toEqual(['10', '20', '50', '100', 'other'])
  for (const option of options) {
    fireEvent.click(option)
    expect(pay.href).toBe(STRIPE_LINKS[option.value])
    expect(pay.hostname).toBe('buy.stripe.com')
  }
})
