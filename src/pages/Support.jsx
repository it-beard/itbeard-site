import { useState } from 'react'
import { useLang } from '../lib/LangContext'
import { getPage, getSection } from '../lib/content'
import { useTitle } from '../lib/useTitle'
import Md from '../lib/Md'
import Ornament from '../components/Ornament'
import Icon from '../components/Icon'
import { CONTACT_LINKS, CRYPTO_WALLETS } from '../data/site'
import { STRIPE_LINKS } from '../data/stripe'

const SUPPORT_ICONS = {
  patreon: 'patreon',
  stripe: 'credit-card',
  tribute: 'telegram',
  crypto: 'bitcoin',
}

function Options({ name, title, choices, value, onChange }) {
  return (
    <fieldset>
      <legend>{title}</legend>
      <div className="tip-options">
        {Object.entries(choices).map(([key, text]) => (
          <label key={key}>
            <input type="radio" name={name} value={key} checked={value === key} onChange={() => onChange(key)} />
            <span>{text}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function StripeThanks({ labels }) {
  const [frequency, setFrequency] = useState('once')
  const [amount, setAmount] = useState('10')
  const links = STRIPE_LINKS[frequency]
  const frequencies = Object.fromEntries(Object.keys(STRIPE_LINKS).map((key) => [key, labels[key]]))
  const amounts = Object.fromEntries(Object.keys(links).map((key) => [key, key === 'other' ? labels.other : `€${key}`]))
  const changeFrequency = (key) => {
    if (!STRIPE_LINKS[key][amount]) setAmount('10')
    setFrequency(key)
  }

  return (
    <div className="stripe-thanks">
      <Options name="frequency" title={labels.frequency} choices={frequencies} value={frequency} onChange={changeFrequency} />
      <Options name="amount" title={labels.amount} choices={amounts} value={amount} onChange={setAmount} />
      {frequency !== 'once' && (
        <p role="status">
          {labels.recurring} <a href={CONTACT_LINKS.email.href}>{CONTACT_LINKS.email.text}</a>.
        </p>
      )}
      <a className="btn btn-primary" href={links[amount]} target="_blank" rel="noopener noreferrer">
        {amount === 'other' ? labels.enter : `${labels.pay} €${amount}`} · {labels[frequency]}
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

export default function Support() {
  const { lang } = useLang()
  const page = getPage('support', lang)
  useTitle(page.title, page.description, '/support')

  const sections = ['patreon', 'stripe', 'tribute', 'crypto'].map((id) => getSection(page, id))

  return (
    <main>
      <section className="container section page-head">
        <h1>{page.title}</h1>
        <Ornament />
      </section>

      <section className="container section support-list">
        <Md className="support-intro prose" html={page.html} />
        {sections.map((s) => (
          <article key={s.id} id={s.id} className="support-card">
            <div className="support-card-head">
              <span className={`support-logo support-logo-${s.id}`} aria-hidden="true">
                <Icon name={SUPPORT_ICONS[s.id]} />
              </span>
              <h2>{s.title}</h2>
            </div>
            <Md className="prose" html={s.html} />
            {s.id === 'stripe' && <StripeThanks labels={page.labels} />}
            {s.id === 'crypto' && (
              <ul className="crypto-list">
                {CRYPTO_WALLETS.map((w) => (
                  <li key={`${w.coin}-${w.address}`}>
                    <b>{w.coin}</b>
                    <code>{w.address}</code>
                    <CopyButton value={w.address} labels={page.labels} />
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </section>
    </main>
  )
}
