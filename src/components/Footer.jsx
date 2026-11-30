import { Link } from 'react-router-dom'
import { useLang } from '../lib/LangContext'
import { getPage, mdInline } from '../lib/content'
import { consent, useConsent } from '../lib/consent'
import Md from '../lib/Md'
import SocialLinks from './SocialLinks'

// The last line, «Cookie settings», lets a visitor change the answer about visit statistics at any
// moment. It is there only where the site counts visits at all (see src/lib/consent.js).
export default function Footer() {
  const { lang } = useLang()
  const { footer, cookies } = getPage('shared', lang)
  const { asks } = useConsent()

  return (
    <footer id="footer">
      <div className="container footer-inner">
        <div className="footer-contacts">
          <SocialLinks ids={['telegram', 'whatsapp', 'email']} />
          <Link to="/support" className="footer-support">
            {footer.support}
          </Link>
        </div>
        <div className="footer-small">
          <p>
            <Link to="/sites">{footer.sites}</Link>
          </p>
          <Md tag="p" html={mdInline(footer.github)} />
          {footer.note && <Md tag="p" html={mdInline(footer.note)} />}
          {asks && (
            <p>
              <button type="button" className="link-btn" onClick={consent.reopen}>
                {cookies.settings}
              </button>
            </p>
          )}
        </div>
      </div>
    </footer>
  )
}
