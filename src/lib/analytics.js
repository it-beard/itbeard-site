// Visit statistics: Google Analytics through the Google tag.
//
// Google's snippet for the site is two <script>s: an outside file and a few lines right in the
// page. The site's security policy (CSP in vite.config.js) lets no inline script through, so the
// same lines run here, and the outside file is added to the page from here as well. The Google
// addresses the tag needs are allowed in vite.config.js.
//
// What is counted is set up in the Google Analytics admin, not here: page views (the tag notices
// a move between pages by the change of the address), scrolling, clicks on outside links.
//
// The tag keeps cookies in the browser, so nothing here runs on its own: consent.js starts it,
// and where the law asks for consent — only after the visitor has allowed it.
//
// Only on the site's real address: a local run, the tests and previews count nothing.
import { ANALYTICS_ID } from '../data/site'

const HOST = 'itbeard.com'

export const tagUrl = (id = ANALYTICS_ID) => `https://www.googletagmanager.com/gtm.js?id=${id}`

// whether there can be statistics here at all
export const analyticsHere = (hostname = window.location.hostname, id = ANALYTICS_ID) =>
  Boolean(id) && hostname === HOST

export function startAnalytics(id = ANALYTICS_ID) {
  const src = tagUrl(id)
  // the tag is on the page already (allowed, then «Allow» once more in the settings)
  if (document.querySelector(`script[src="${src}"]`)) return

  window.dataLayer = window.dataLayer || []
  // The tag reads its commands from the dataLayer queue and expects the `arguments` object
  // there: a plain array is skipped without a word. Hence `function`, not an arrow or push([…]).
  function gtag() {
    window.dataLayer.push(arguments)
  }
  gtag('js', new Date())

  const script = document.createElement('script')
  script.async = true
  script.src = src
  document.head.appendChild(script)
}
