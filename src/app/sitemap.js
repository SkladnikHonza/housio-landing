import { routing } from '@/i18n/routing'
import { adresa, hreflangMapa, BASE } from '@/lib/seo'
import { CLANKY, jazykyClanku, jazykyBlogu } from '@/clanky'
import { KALKULACKY } from '@/kalkulacky'
import { HESLA } from '@/encyklopedie'
import { FUNKCE } from '@/funkce'
import { SROVNANI } from '@/srovnani'

// Sitemapa se generuje z routing.locales a seznamu níž, ne ručně.
// Dřív byla staticky v public/sitemap.xml a zastarala — chyběla v ní
// polština, chorvatština i stránky /partneri a /bezpecnost.

const STRANKY = [
  { cesta: '', changeFrequency: 'weekly', priority: 1 },
  { cesta: '/partneri', changeFrequency: 'monthly', priority: 0.8 },
  { cesta: '/kontakt', changeFrequency: 'monthly', priority: 0.6 },
  { cesta: '/bezpecnost', changeFrequency: 'monthly', priority: 0.5 },
  { cesta: '/smazani-uctu', changeFrequency: 'yearly', priority: 0.4 },
]

export default function sitemap() {
  const dnes = new Date()

  const kalkulacky = [
    { url: `${BASE}/kalkulacky`, lastModified: dnes, changeFrequency: 'monthly', priority: 0.7 },
    ...KALKULACKY.map((k) => ({
      url: `${BASE}/kalkulacky/${k.slug}`,
      lastModified: dnes,
      changeFrequency: 'monthly',
      priority: 0.7,
    })),
  ]

  const encyklopedie = [
    { url: `${BASE}/encyklopedie`, lastModified: dnes, changeFrequency: 'monthly', priority: 0.6 },
    ...HESLA.map((h) => ({
      url: `${BASE}/encyklopedie/${h.slug}`,
      lastModified: dnes,
      changeFrequency: 'yearly',
      priority: 0.5,
    })),
  ]

  const funkce = [
    { url: `${BASE}/funkce`, lastModified: dnes, changeFrequency: 'monthly', priority: 0.8 },
    ...FUNKCE.map((f) => ({
      url: `${BASE}/funkce/${f.slug}`,
      lastModified: dnes,
      changeFrequency: 'monthly',
      priority: 0.7,
    })),
  ]

  const srovnani = [
    { url: `${BASE}/srovnani`, lastModified: dnes, changeFrequency: 'monthly', priority: 0.7 },
    ...SROVNANI.map((s) => ({
      url: `${BASE}/srovnani/${s.slug}`,
      lastModified: dnes,
      changeFrequency: 'monthly',
      priority: 0.7,
    })),
  ]

  // Blog: kazdy clanek v kazdem jazyce, ve kterem ma preklad, s hreflangem
  // jen na existujici verze.
  const mapa = (jazyky, cesta) => ({
    ...Object.fromEntries(jazyky.map((l) => [l, adresa(l, cesta)])),
    'x-default': adresa(jazyky.includes('en') ? 'en' : 'cs', cesta),
  })
  const jazykyRozcestniku = jazykyBlogu()
  const clanky = [
    ...jazykyRozcestniku.map((l) => ({
      url: adresa(l, '/blog'),
      lastModified: dnes,
      changeFrequency: 'weekly',
      priority: l === 'cs' ? 0.7 : 0.6,
      alternates: { languages: mapa(jazykyRozcestniku, '/blog') },
    })),
    ...CLANKY.flatMap((c) => {
      const jazyky = jazykyClanku(c.slug)
      return jazyky.map((l) => ({
        url: adresa(l, `/blog/${c.slug}`),
        lastModified: new Date(c.upraveno || c.datum),
        changeFrequency: 'yearly',
        priority: l === 'cs' ? 0.6 : 0.5,
        alternates: { languages: mapa(jazyky, `/blog/${c.slug}`) },
      }))
    }),
  ]

  const stranky = STRANKY.flatMap(({ cesta, changeFrequency, priority }) =>
    routing.locales.map((locale) => ({
      url: adresa(locale, cesta),
      lastModified: dnes,
      changeFrequency,
      // Výchozí jazyk má u každé stránky mírně vyšší prioritu než mutace.
      priority: locale === routing.defaultLocale ? priority : priority - 0.1,
      alternates: { languages: hreflangMapa(cesta) },
    })),
  )

  return [...stranky, ...funkce, ...srovnani, ...kalkulacky, ...clanky, ...encyklopedie]
}
