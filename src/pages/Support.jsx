import { useState } from 'react'
import { useLang } from '../lib/LangContext'
import { getPage, getSection } from '../lib/content'
import { useTitle } from '../lib/useTitle'
import Md from '../lib/Md'
import Ornament from '../components/Ornament'
import Icon from '../components/Icon'
import { CRYPTO_WALLETS } from '../data/site'
import { STRIPE_LINKS } from '../data/stripe'

const SUPPORT_ICONS = {
  patreon: 'patreon',
  stripe: 'credit-card',
  tribute: 'telegram',
  crypto: 'bitcoin',
}

function StripeThanks({ labels }) {
  const [amount, setAmount] = useState('10')
  return (
    <div className="stripe-thanks">
      <fieldset>
        <legend>{labels.amount}</legend>
        <div className="tip-options">
          {Object.keys(STRIPE_LINKS).map((key) => (
            <label key={key}>
              <input type="radio" name="amount" value={key} checked={amount === key} onChange={() => setAmount(key)} />
              <span>{key === 'other' ? labels.other : `€${key}`}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <a className="btn btn-primary" href={STRIPE_LINKS[amount]} target="_blank" rel="noopener noreferrer">
        {amount === 'other' ? labels.enter : `${labels.pay} €${amount}`}
      </a>
    </div>
  )
}

function CopyButton({ value, labels }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      // no clipboard API (an old browser, a page not in focus): the textarea way
      const ta = document.createElement('textarea')
      ta.value = value
      document.body.appendChild(ta)
      ta.select()
      let done = false
      try {
        done = document.execCommand('copy')
      } catch {
        /* nothing copied */
      }
      ta.remove()
      if (!done) return
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <button type="button" className={`copy-btn ${copied ? 'copied' : ''}`} onClick={copy} title={labels.copy}>
      {copied ? labels.copied : labels.copy}
    </button>
  )
}

function Method({ section, children }) {
  const { id, title, html } = section
  return (
    <article id={id} className="support-card">
      <h3>
        <span className={`support-logo support-logo-${id}`} aria-hidden="true">
          <Icon name={SUPPORT_ICONS[id]} />
        </span>
        {title}
      </h3>
      <Md className="prose" html={html} />
      {children}
    </article>
  )
}

function StitchedHeart() {
  return (
    <svg className="support-heart" viewBox="0 0 116 68" fill="currentColor" aria-hidden="true">
      <path d="M34 4h16v6h6v6h4v-6h6V4h16v6h6v6h6v16h-6v6h-6v6h-6v6h-6v6h-6v6h-4v4h-4v-4h-4v-6h-6v-6h-6v-6h-6v-6h-6v-6h-6V16h6v-6h6Z" />
      <g fill="#ffe1d7">
        <path d="M55 17h6v6h6v6h6v6h-6v6h-6v6h-6v-6h-6v-6h-6v-6h6v-6h6ZM55 29v6h6v-6Z" fillRule="evenodd" />
        <path d="M31 22h5v-5h5v5h5v5h-5v5h-5v-5h-5Zm39 0h5v-5h5v5h5v5h-5v5h-5v-5h-5Z" />
      </g>
      <path d="M6 22h4v5h5v4h-5v5H6v-5H1v-4h5Zm100 0h4v5h5v4h-5v5h-4v-5h-5v-4h5ZM21 45h5v5h-5zm69 0h5v5h-5Z" />
    </svg>
  )
}

export default function Support() {
  const { lang } = useLang()
  const page = getPage('support', lang)
  const { labels } = page
  useTitle(page.title, page.description, '/support')

  return (
    <main>
      <header className="container section page-head support-head">
        <h1>{page.title}</h1>
        <Ornament />
        <Md className="prose" html={page.html} />
      </header>

      <div className="container section support-list">
        <section>
          <h2>{labels.monthly}</h2>
          <Method section={getSection(page, 'patreon')}>
            <div className="patreon-join">
              <StitchedHeart />
              <a className="btn btn-primary" href="https://www.patreon.com/itbeard" target="_blank" rel="noopener noreferrer">
                {labels.join}
              </a>
            </div>
          </Method>
        </section>

        <section id="once">
          <h2>{labels.once}</h2>
          <div className="support-once">
            <Method section={getSection(page, 'stripe')}>
              <StripeThanks labels={labels} />
            </Method>
            <Method section={getSection(page, 'tribute')}>
              <a className="support-action" href="https://telegram.me/tribute/app?startapp=dn4b" target="_blank" rel="noopener noreferrer">
                {labels.telegram} <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 13 13 3M4 3h9v9" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </a>
            </Method>
            <Method section={getSection(page, 'crypto')}>
              <details>
                <summary className="support-action">{labels.wallets} <Icon name="chevron-down" /></summary>
                <ul className="crypto-list">
                  {CRYPTO_WALLETS.map((w) => (
                    <li key={w.coin}>
                      <b>{w.coin}</b>
                      <code>{w.address}</code>
                      <CopyButton value={w.address} labels={labels} />
                    </li>
                  ))}
                </ul>
              </details>
            </Method>
          </div>
        </section>
      </div>
    </main>
  )
}
