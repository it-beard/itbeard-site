import { loadAll as loadYamlAll } from 'js-yaml'
import { marked } from 'marked'

export const LANGS = ['be', 'en']

marked.use({
  breaks: true,
  hooks: {
    // external links open in a new tab
    postprocess(html) {
      return html.replace(/<a href="(https?:)/g, '<a target="_blank" rel="noopener" href="$1')
    },
  },
})

export const md = (src) => (src ? marked.parse(src) : '')
export const mdInline = (src) => (src ? marked.parseInline(src) : '')

// Text from YAML folded scalars (`key: >`): the folding already joins wrapped
// lines with spaces, so every newline left in the value was a blank line in the
// source — i.e. a paragraph break. Restore it before handing the text to marked.
export const mdText = (src) => (src ? marked.parse(String(src).replace(/\n(?!\n)/g, '\n\n')) : '')

// Month names in the genitive case for «15 сакавіка 2024» / «March 15, 2024».
const MONTHS = {
  be: ['студзеня', 'лютага', 'сакавіка', 'красавіка', 'траўня', 'чэрвеня', 'ліпеня', 'жніўня', 'верасьня', 'кастрычніка', 'лістапада', 'сьнежня'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
}

// «з красавіка» takes the genitive, «скончаны ў сьнежні» the locative.
const MONTHS_BE_LOCATIVE = ['студзені', 'лютым', 'сакавіку', 'красавіку', 'траўні', 'чэрвені', 'ліпені', 'жніўні', 'верасьні', 'кастрычніку', 'лістападзе', 'сьнежні']

export function archiveDate(project, field, lang) {
  const month = project[`${field}Month`]
  if (!month) return project[field]
  const names = lang === 'be' && field === 'closed' ? MONTHS_BE_LOCATIVE : MONTHS[lang]
  return `${names[month - 1]} ${project[field]}`
}

// Pick the noun form for a count: 1 год / 2–4 гады / 5+ гадоў, respecting 11–14.
// `forms` is { one, few, many }; English labels simply repeat the plural in few/many.
export function plural(n, forms) {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod10 === 1 && mod100 !== 11) return forms.one
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms.few
  return forms.many
}

// A project's languages as a list: `lang` is a single code or an array for multilingual projects.
export const langsOf = (p) => (Array.isArray(p.lang) ? p.lang : p.lang ? [p.lang] : [])

// Extract the four-digit year from a start value (ISO date or bare year).
export function startYear(value) {
  const m = /^(\d{4})/.exec(String(value ?? ''))
  return m ? m[1] : ''
}

// Render a project start date. A full ISO date ('2024-03-15') becomes a
// localized day-month-year string; a bare year (2024) is returned as-is.
export function formatDate(value, lang) {
  if (value == null) return ''
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value))
  if (!m) return String(value)
  const [, y, mo, d] = m
  const month = (MONTHS[lang] ?? MONTHS.be)[Number(mo) - 1]
  const day = Number(d)
  return lang === 'en' ? `${month} ${day}, ${y}` : `${day} ${month} ${y}`
}

// Build the start-date tooltip. A full date reads «Праект пачаўся 16 лютага 2023»;
// a bare year reads «Праект пачаўся ў 2025 годзе».
export function startTooltip(value, lang, labels) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(String(value))) {
    return `${labels.startedOn} ${formatDate(value, lang)}`
  }
  const { pre, post } = labels.startedInYear
  return [pre, startYear(value), post].filter(Boolean).join(' ')
}

// A frontmatter node like { be: "...", en: "..." } is a translated value:
// resolve it to the current language (falling back to Belarusian).
function isLocalized(node) {
  if (!node || typeof node !== 'object' || Array.isArray(node)) return false
  const keys = Object.keys(node)
  return keys.length > 0 && keys.every((k) => LANGS.includes(k))
}

function resolve(node, lang) {
  if (isLocalized(node)) return node[lang] ?? node.be
  if (Array.isArray(node)) return node.map((n) => resolve(n, lang))
  if (node && typeof node === 'object') {
    return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, resolve(v, lang)]))
  }
  return node
}

// Body sections: "# Title {#id}" starts a section, "## Title {#id}" a card inside it.
const HEADING = /^(#{1,2})\s+(.*?)\s*(?:\{#([A-Za-z0-9_-]+)\})?\s*$/

function parseSections(body) {
  const root = { lines: [] }
  const sections = []
  let section = null
  let target = root

  for (const line of body.split(/\r?\n/)) {
    const m = HEADING.exec(line)
    if (m) {
      const node = { title: m[2], id: m[3] || null, lines: [], subs: [] }
      if (m[1].length === 1 || !section) {
        sections.push(node)
        section = node
      } else {
        section.subs.push(node)
      }
      target = node
    } else {
      target.lines.push(line)
    }
  }

  const finish = (n) => ({
    id: n.id,
    title: n.title,
    html: md(n.lines.join('\n').trim()),
    subs: (n.subs || []).map(finish),
  })

  return { html: md(root.lines.join('\n').trim()), sections: sections.map(finish) }
}

// Body language blocks are delimited by "<!-- be -->" / "<!-- en -->" marker lines.
const LANG_MARKER = /^<!--\s*(\w{2})\s*-->\s*$/

function splitBodyByLang(body) {
  const chunks = {}
  let lang = null
  for (const line of body.split(/\r?\n/)) {
    const m = LANG_MARKER.exec(line)
    if (m && LANGS.includes(m[1])) {
      lang = m[1]
      chunks[lang] = []
    } else if (lang) {
      chunks[lang].push(line)
    } else {
      // content before the first marker is shared by all languages
      for (const l of LANGS) (chunks[l] ??= []).push(line)
    }
  }
  return Object.fromEntries(Object.entries(chunks).map(([l, lines]) => [l, lines.join('\n')]))
}

// The texts of /books (books.md and the library notes — two thirds of all the words on
// the site) are not here: src/lib/booksContent.js adds them when that page is loaded.
const files = import.meta.glob(['../../content/*.md', '!../../content/books.md', '!../../content/library.md'], {
  query: '?raw',
  import: 'default',
  eager: true,
})

const sources = {}
for (const [path, raw] of Object.entries(files)) sources[/([\w-]+)\.md$/.exec(path)[1]] = raw

// more pages, by name: { books: '---\n…' }
export function addPages(raw) {
  Object.assign(sources, raw)
}

// A page is parsed when it is first asked for, in both languages at once, and kept.
const pages = {}
function parsePage(name) {
  const raw = sources[name]
  if (raw === undefined) return undefined
  const fm = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw)
  // js-yaml 5 has no default export and load() throws on an empty or comment-only
  // document; loadAll() returns [] for it, which keeps "empty frontmatter = no meta"
  const meta = fm ? loadYamlAll(fm[1])[0] || {} : {}
  const bodies = splitBodyByLang(fm ? fm[2] : raw)
  const page = {}
  for (const lang of LANGS) {
    page[lang] = { ...resolve(meta, lang), ...parseSections(bodies[lang] ?? '') }
  }
  return page
}

export function getPage(name, lang) {
  if (!(name in pages) && name in sources) pages[name] = parsePage(name)
  return pages[name]?.[lang] ?? pages[name]?.be ?? {}
}

export function getSection(page, id) {
  return page.sections?.find((s) => s.id === id) ?? { title: '', html: '', subs: [] }
}
