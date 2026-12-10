import * as zvyseniNajmu from './zvyseni-najmu'
import * as evidencniList from './evidencni-list'
import * as najemniSmlouva from './najemni-smlouva'
import * as jistotaKauce from './jistota-kauce'
import * as predavaciProtokol from './predavaci-protokol'
import * as vypovedZNajmu from './vypoved-z-najmu'
import * as neplaticiNajemnik from './neplatici-najemnik'
import * as daneZPronajmu from './dane-z-pronajmu'
import * as vyuctovaniSluzeb from './vyuctovani-sluzeb'
import * as kratkodobyPronajem from './kratkodoby-pronajem'
import * as vyseNajemneho from './vyse-najemneho'
import * as podnajem from './podnajem'
import * as provereniNajemnika from './provereni-najemnika'
import * as dodatekKeSmlouve from './dodatek-ke-smlouve'
import * as povinneRevize from './povinne-revize'
import * as gdprPronajimatel from './gdpr-pronajimatel'
import * as cleneDomacnosti from './clenove-domacnosti'
import * as spolecnyNajem from './spolecny-najem'
import * as souhlasSPodnajmem from './souhlas-s-podnajmem'
import * as vynosZPronajmu from './vynos-z-pronajmu'
import * as koupeBytuNaPronajem from './koupe-bytu-na-pronajem'
import * as hypotekaNaInvesticniByt from './hypoteka-na-investicni-byt'
import * as danPriProdejiBytu from './dan-pri-prodeji-bytu'
import * as prehledVPronajmech from './prehled-v-pronajmech'
import * as drobneOpravy from './drobne-opravy'
import * as rozkazKVyklizeni from './rozkaz-k-vyklizeni'
import * as uzaverkaRoku from './uzaverka-roku-pronajimatele'
import * as vydajeZPronajmu from './vydaje-z-pronajmu'
import * as coNelzeUctovat from './co-nelze-uctovat-najemnikovi'
import * as plisenVByte from './plisen-v-byte'
import * as zavadyAOpravy from './zavady-a-opravy'
import * as zalohyNaSluzby from './zalohy-na-sluzby'
import * as danZNemovitychVeci from './dan-z-nemovitych-veci'
import * as podkladyProUcetni from './podklady-pro-ucetni'
import * as pojisteniBytu from './pojisteni-pronajimaneho-bytu'
import * as trvalyPobyt from './trvaly-pobyt-najemnika'
import * as garanceNajemneho from './garance-najemneho'
import { PREKLADY } from './preklady'
import { TEMATA_PREKLADY } from './popisky'

// Prurvodce pronajmem — jediny zdroj pravdy pro rozcestnik, detail i sitemapu.
//
// JAZYKY: originaly jsou cesky (tenhle adresar). Preklady lezi
// v preklady/<jazyk>/<slug>.jsx se stejnym slugem a registr
// preklady/index.js generuje scripts/generuj-preklady.mjs. Texty stoji na
// ceskem pravu, takze kazda prelozena stranka nahore rika, ze plati pro
// pronajem v Cesku (popisky.js → ceskePravo). Clanek bez prekladu se
// v danem jazyce neukazuje (404), cesky zustava vzdy.
//
// META.upraveno (ISO datum, nepovinne) = posledni vecna kontrola textu;
// jde do dateModified a sitemapy. Datum vydani (META.datum) se nemeni.
//
// Kazdy clanek je modul, ktery vedle komponenty exportuje i META (nadpis,
// perex, tema, sekce pro obsah a caste dotazy). Diky tomu se z jednoho mista
// skladaji strukturovana data, obsah clanku i prolinkovani.

// Poradi tematu urcuje poradi na rozcestniku.
export const TEMATA = [
  {
    id: 'najemne',
    nazev: 'Nájemné a jeho změny',
    popis: 'Kolik si říct, jak a kdy nájemné zvýšit a čím to podložit.',
  },
  {
    id: 'smlouva',
    nazev: 'Smlouva a předání bytu',
    popis: 'Co musí být na papíře, než nájemník převezme klíče.',
  },
  {
    id: 'kdo-bydli',
    nazev: 'Kdo v bytě bydlí',
    popis: 'Podnájem, spolubydlící a víc lidí na jedné smlouvě — a kdy k tomu potřebuješ souhlas.',
  },
  {
    id: 'problemy',
    nazev: 'Když se to zvrtne',
    popis: 'Neplacení, výpověď a vystěhování — krok za krokem a bez chyb, které stojí měsíce.',
  },
  {
    id: 'dane',
    nazev: 'Daně a vyúčtování',
    popis: 'Co stát chce, do kdy a co si k tomu schovávat.',
  },
  {
    id: 'provoz',
    nazev: 'Provoz a povinnosti',
    popis: 'Revize, osobní údaje a další věci, které musíš hlídat, i když se nic neděje.',
  },
  {
    id: 'investice',
    nazev: 'Byt jako investice',
    popis: 'Jestli se to vyplatí, za co se kupuje, jak se financuje a co ze zisku zbyde.',
  },
]

const MODULY = [
  // Nájemné a jeho změny
  vyseNajemneho,
  zvyseniNajmu,
  evidencniList,
  coNelzeUctovat,
  garanceNajemneho,
  // Smlouva a předání bytu
  provereniNajemnika,
  najemniSmlouva,
  dodatekKeSmlouve,
  jistotaKauce,
  predavaciProtokol,
  podnajem,
  souhlasSPodnajmem,
  cleneDomacnosti,
  spolecnyNajem,
  trvalyPobyt,
  // Když se to zvrtne
  vypovedZNajmu,
  neplaticiNajemnik,
  rozkazKVyklizeni,
  // Daně a vyúčtování
  uzaverkaRoku,
  daneZPronajmu,
  vydajeZPronajmu,
  podkladyProUcetni,
  danZNemovitychVeci,
  vyuctovaniSluzeb,
  zalohyNaSluzby,
  kratkodobyPronajem,
  // Provoz a povinnosti
  drobneOpravy,
  zavadyAOpravy,
  plisenVByte,
  pojisteniBytu,
  povinneRevize,
  gdprPronajimatel,
  prehledVPronajmech,
  // Byt jako investice
  vynosZPronajmu,
  koupeBytuNaPronajem,
  hypotekaNaInvesticniByt,
  danPriProdejiBytu,
]

export const CLANKY = MODULY.map((m) => ({ ...m.META, Obsah: m.default }))

export const SLUGY = CLANKY.map((c) => c.slug)

export function clanekPodleSlug(slug) {
  return CLANKY.find((c) => c.slug === slug) || null
}

export function clankyTematu(tema) {
  return CLANKY.filter((c) => c.tema === tema)
}

export function nazevTematu(tema) {
  return TEMATA.find((t) => t.id === tema)?.nazev || ''
}

// --- Jazykove verze -------------------------------------------------------

// Clanky v danem jazyce. Z prekladu se bere text (META + komponenta),
// tema, datum, delka a poradi zustavaji z ceskeho originalu.
export function clankyJazyka(locale) {
  if (locale === 'cs') return CLANKY
  const preklady = PREKLADY[locale] || {}
  return CLANKY.filter((c) => preklady[c.slug]).map((c) => {
    const m = preklady[c.slug]
    return { ...c, ...m.META, slug: c.slug, tema: c.tema, datum: c.datum, minut: c.minut, upraveno: c.upraveno, Obsah: m.default }
  })
}

export function clanekJazyka(locale, slug) {
  return clankyJazyka(locale).find((c) => c.slug === slug) || null
}

// Jazyky, ve kterych clanek existuje (pro hreflang a sitemapu).
export function jazykyClanku(slug) {
  return ['cs', ...Object.keys(PREKLADY).filter((l) => PREKLADY[l][slug])]
}

export function jazykyBlogu() {
  return ['cs', ...Object.keys(PREKLADY).filter((l) => Object.keys(PREKLADY[l]).length)]
}

export function temataJazyka(locale) {
  const p = TEMATA_PREKLADY[locale]
  if (!p) return TEMATA
  return TEMATA.map((t) => ({ ...t, nazev: p[t.id]?.[0] || t.nazev, popis: p[t.id]?.[1] || t.popis }))
}
