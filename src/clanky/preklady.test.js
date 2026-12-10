import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { CLANKY } from './index'
import { PREKLADY } from './preklady'
import { routing } from '@/i18n/routing'

// Překlad musí s českým originálem sedět ve všem, co nese stavbu stránky:
// stejné kotvy obsahu, stejný počet častých dotazů, stejné odkazy na články,
// hesla a kalkulačky a patka s datem. Text se překládá, kostra ne.

const KOREN = path.join(process.cwd(), 'src', 'clanky')
const cesky = Object.fromEntries(CLANKY.map((c) => [c.slug, c]))
const zdroj = (...p) => fs.readFileSync(path.join(KOREN, ...p), 'utf8')

const odkazy = (text) => ({
  clanky: [...text.matchAll(/<OdkazClanek slug="([a-z0-9-]+)"/g)].map((m) => m[1]).sort(),
  hesla: [...text.matchAll(/<OdkazHeslo slug="([a-z0-9-]+)"/g)].map((m) => m[1]).sort(),
  kalkulacky: [...text.matchAll(/<OdkazKalkulacka slug="([a-z0-9-]+)"/g)].map((m) => m[1]).sort(),
  h2: [...text.matchAll(/<H2 id="([a-z0-9-]+)"/g)].map((m) => m[1]),
  ramecky: [...text.matchAll(/<Ramecek druh="([a-z]+)"/g)].map((m) => m[1]),
})

const PARY = Object.entries(PREKLADY).flatMap(([jazyk, moduly]) =>
  Object.entries(moduly).map(([slug, m]) => [`${jazyk}/${slug}`, jazyk, slug, m]),
)

describe('překlady článků', () => {
  it('jsou jen v jazycích webu a jen ke článkům, které existují', () => {
    for (const [jazyk, moduly] of Object.entries(PREKLADY)) {
      expect(routing.locales).toContain(jazyk)
      expect(jazyk).not.toBe('cs')
      for (const slug of Object.keys(moduly)) expect(cesky[slug], `${jazyk}/${slug}`).toBeDefined()
    }
  })

  it.each(PARY)('%s sedí s originálem', (_klic, jazyk, slug, m) => {
    const cz = cesky[slug]
    const META = m.META
    expect(typeof m.default).toBe('function')
    expect(META.slug).toBe(slug)
    expect(META.nadpis.length).toBeGreaterThan(15)
    expect(META.perex.length).toBeGreaterThan(60)
    expect(META.nadpis).not.toBe(cz.nadpis)

    expect(META.sekce.map((s) => s.id)).toEqual(cz.sekce.map((s) => s.id))
    for (const s of META.sekce) expect(s.nadpis.length).toBeGreaterThan(2)

    expect(META.faq.length).toBe(cz.faq.length)
    for (const d of META.faq) {
      expect(d.otazka.trim().endsWith('?'), d.otazka).toBe(true)
      expect(d.odpoved.length).toBeGreaterThan(40)
    }
    expect(META.zdroje?.length || 0).toBe(cz.zdroje?.length || 0)

    const tr = zdroj('preklady', jazyk, `${slug}.jsx`)
    const orig = zdroj(`${slug}.jsx`)
    expect(odkazy(tr)).toEqual(odkazy(orig))
    expect(tr).toContain('<Upozorneni aktualizovano=')
    expect(tr).toContain('<CasteDotazy dotazy={META.faq}')
    expect(tr).toContain('<Obsah sekce={META.sekce}')
  })
})
