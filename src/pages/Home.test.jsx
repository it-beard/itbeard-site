import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { cleanup, render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { LangProvider } from '../lib/LangContext'
import { getPage, getSection, langsOf } from '../lib/content'
import { PROJECTS } from '../data/site'
import Home from './Home'

const ROOT = resolve(import.meta.dirname, '../..')

function show(lang = 'be') {
  localStorage.setItem('siteLang', lang)
  return render(
    <LangProvider>
      <MemoryRouter initialEntries={['/']}>
        <Home />
      </MemoryRouter>
    </LangProvider>
  )
}

beforeEach(() => localStorage.clear())
afterEach(cleanup)

describe('active projects on the home page', () => {
  it('each have a card text in both languages and a logo on disk', () => {
    for (const lang of ['be', 'en']) {
      const cards = getSection(getPage('index', lang), 'projects').subs.map((s) => s.id)
      expect([...cards].sort()).toEqual(PROJECTS.map((p) => p.id).sort())
    }
    for (const p of PROJECTS) expect(existsSync(resolve(ROOT, 'public', `.${p.image}`)), p.image).toBe(true)
  })

  it('show one language badge per language of the project', () => {
    show()
    const { langCodes, langNames, langHint } = getPage('shared', 'be').labels
    const cards = document.querySelectorAll('#projects .card')
    expect(cards).toHaveLength(PROJECTS.length)
    PROJECTS.forEach((p, i) => {
      const badges = [...cards[i].querySelectorAll('.badge-lang')]
      expect(badges.map((b) => b.textContent)).toEqual(langsOf(p).map((code) => langCodes[code]))
      expect(badges.map((b) => b.title)).toEqual(langsOf(p).map((code) => `${langHint}: ${langNames[code]}`))
    })
    // a multilingual project is really there, so the list above is not all single badges
    expect(PROJECTS.some((p) => langsOf(p).length > 1)).toBe(true)
  })
})
