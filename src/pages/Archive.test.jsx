import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ARCHIVE_PROJECTS } from '../data/site'
import { LangProvider } from '../lib/LangContext'
import Archive from './Archive'

function show(lang) {
  localStorage.setItem('siteLang', lang)
  return render(
    <LangProvider>
      <MemoryRouter initialEntries={['/archive']}>
        <Archive />
      </MemoryRouter>
    </LangProvider>
  )
}

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.useRealTimers()
})

describe('project archive', () => {
  it.each(['be', 'en'])('renders every card in %s with its logo and status', (lang) => {
    show(lang)
    const cards = [...document.querySelectorAll('.card-archived')]
    expect(cards.map((card) => card.id)).toEqual(ARCHIVE_PROJECTS.map((p) => p.id))
    for (const card of cards) {
      const src = card.querySelector('img').getAttribute('src')
      expect(existsSync(resolve(import.meta.dirname, '../../public', `.${src}`)), src).toBe(true)
    }
    expect(document.getElementById('multitrack-switcher')).toHaveClass('card-dormant')
    expect(document.getElementById('lex-kartynnik')).not.toHaveClass('card-dormant')
    expect(document.getElementById('formananova')).not.toHaveClass('card-dormant')
  })

  it.each([
    ['be', 'з красавіка 2023', 'скончаны ў сьнежні 2026', 'скончаны ў студзені 2027', '3 гады'],
    ['en', 'since April 2023', 'finished in December 2026', 'finished in January 2027', '3 years'],
  ])('shows months in %s and counts full years before the April anniversary', (lang, start, lex, advent, age) => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2027, 2, 31))
    show(lang)
    expect(document.querySelector('#multitrack-switcher .range-chip')).toHaveTextContent(start)
    expect(document.querySelector('#multitrack-switcher .card-duration')).toHaveTextContent(age)
    expect(document.querySelector('#lex-kartynnik .card-closed')).toHaveTextContent(lex)
    expect(document.querySelector('#formananova .card-closed')).toHaveTextContent(advent)
    expect(document.querySelector('#formananova .card-duration')).toBeNull()
  })
})
