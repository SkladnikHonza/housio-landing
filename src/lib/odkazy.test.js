import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { APLIKACE, ODKAZ_PRIHLASENI, ODKAZ_REGISTRACE, odkazNaPlan } from './odkazy'

describe('odkazy do aplikace', () => {
  it('registrace nese ?registrace=1, bez nej by se otevrelo prihlaseni', () => {
    expect(ODKAZ_REGISTRACE).toContain('registrace=1')
  })

  it('prihlaseni je hola adresa aplikace', () => {
    expect(ODKAZ_PRIHLASENI).toBe(APLIKACE)
  })

  it('oba odkazy vedou na housio.online, ne nekam jinam', () => {
    for (const odkaz of [ODKAZ_PRIHLASENI, ODKAZ_REGISTRACE]) {
      expect(new URL(odkaz).hostname).toBe('www.housio.online')
    }
  })
})

describe('odkazNaPlan', () => {
  it('Free jde na registraci, nema co platit', () => {
    expect(odkazNaPlan('free', 'CZK')).toBe(ODKAZ_REGISTRACE)
    expect(odkazNaPlan(null, 'CZK')).toBe(ODKAZ_REGISTRACE)
  })

  it('placene plany nesou plan i menu', () => {
    const u = new URL(odkazNaPlan('pro', 'EUR'))
    expect(u.searchParams.get('plan')).toBe('pro')
    expect(u.searchParams.get('mena')).toBe('EUR')
    expect(u.searchParams.get('billing')).toBe('mesicne')
  })

  it('kazdy odkaz z ceniku otevre registraci, ne prihlaseni', () => {
    // Aplikace prepne na registraci pri ?registrace=1 NEBO ?plan=...
    // (housio/src/lib/vybranyPlan.js). Zadny plan nesmi skoncit na holé adrese.
    for (const plan of ['free', 'basic', 'pro', 'business']) {
      const u = new URL(odkazNaPlan(plan, 'CZK'))
      const otevreRegistraci = u.searchParams.get('registrace') === '1' || !!u.searchParams.get('plan')
      expect(otevreRegistraci, `plan ${plan} vede na prihlaseni`).toBe(true)
    }
  })
})

// --- Pojistka proti navratu te chyby -------------------------------------
//
// „Vyzkouset zdarma" v hlavicce, uvodu i paticce drive vedlo na holou adresu
// housio.online, takze novy zajemce dostal prihlasovaci formular. Aby se to
// nevratilo, holy odkaz se nikam nepise rucne — jen pres konstanty vyse.

function souboryZdroje(dir, nalezene = []) {
  for (const polozka of readdirSync(dir)) {
    if (polozka === 'node_modules' || polozka.startsWith('.')) continue
    const cesta = join(dir, polozka)
    if (statSync(cesta).isDirectory()) souboryZdroje(cesta, nalezene)
    else if (/\.(js|jsx)$/.test(cesta) && !cesta.endsWith('odkazy.js')) nalezene.push(cesta)
  }
  return nalezene
}

describe('zadny soubor nepise holou adresu aplikace rucne', () => {
  it('href na housio.online jde vzdy pres lib/odkazy', () => {
    const viniky = []
    for (const soubor of souboryZdroje('src')) {
      const obsah = readFileSync(soubor, 'utf-8')
      // Holá adresa jako href — bez cesty i bez parametru.
      if (/href=["']https:\/\/(www\.)?housio\.online["']/.test(obsah)) {
        viniky.push(soubor)
      }
    }
    expect(viniky, `pouzij ODKAZ_REGISTRACE nebo ODKAZ_PRIHLASENI v: ${viniky.join(', ')}`).toEqual([])
  })
})
