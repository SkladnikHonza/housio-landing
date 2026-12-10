// Rychla kontrola jednoho prekladu clanku proti ceskemu originalu.
//   node scripts/over-preklad.mjs <jazyk> <slug> [<slug> ...]
// Hlida syntaxi (esbuild) a kostru: kotvy H2, odkazy, ramecky, pocet FAQ
// a zdroju, sekce v META. Plnou kontrolu dela src/clanky/preklady.test.js.

import fs from 'node:fs'
import path from 'node:path'
import * as esbuild from 'esbuild'

const [jazyk, ...slugy] = process.argv.slice(2)
const KOREN = path.join(process.cwd(), 'src', 'clanky')
let chyby = 0

const vytahni = (t) => ({
  h2: [...t.matchAll(/<H2 id="([a-z0-9-]+)"/g)].map((m) => m[1]).join(','),
  sekce: [...t.matchAll(/\{\s*id:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]).join(','),
  clanky: [...t.matchAll(/<OdkazClanek slug="([a-z0-9-]+)"/g)].map((m) => m[1]).sort().join(','),
  hesla: [...t.matchAll(/<OdkazHeslo slug="([a-z0-9-]+)"/g)].map((m) => m[1]).sort().join(','),
  kalkulacky: [...t.matchAll(/<OdkazKalkulacka slug="([a-z0-9-]+)"/g)].map((m) => m[1]).sort().join(','),
  ramecky: [...t.matchAll(/<Ramecek druh="([a-z]+)"/g)].map((m) => m[1]).join(','),
  faq: (t.match(/\botazka:/g) || []).length,
  slug: (t.match(/slug:\s*'([a-z0-9-]+)'/) || [])[1],
  upozorneni: t.includes('<Upozorneni aktualizovano='),
})

for (const slug of slugy) {
  const soubor = path.join(KOREN, 'preklady', jazyk, `${slug}.jsx`)
  if (!fs.existsSync(soubor)) { console.log(`✗ ${jazyk}/${slug}: soubor chybi`); chyby++; continue }
  const tr = fs.readFileSync(soubor, 'utf8')
  const cz = fs.readFileSync(path.join(KOREN, `${slug}.jsx`), 'utf8')
  const problemy = []
  try {
    await esbuild.transform(tr, { loader: 'jsx', jsx: 'automatic' })
  } catch (e) {
    problemy.push('syntaxe: ' + e.message.split('\n').slice(0, 3).join(' '))
  }
  const a = vytahni(tr); const b = vytahni(cz)
  for (const k of Object.keys(b)) {
    if (a[k] !== b[k]) problemy.push(`${k}: preklad=${JSON.stringify(a[k])} original=${JSON.stringify(b[k])}`)
  }
  // Zbytky ceskeho textu (krome jazyku, kde diakritika patri).
  if (!['sk', 'cs'].includes(jazyk)) {
    const bezTagu = tr.replace(/^import.*$/m, '').replace(/slug(=|:\s*)["'][^"']*["']/g, '')
    const ceske = bezTagu.match(/\b\S*[ěřůťď]\S*\b/gi)?.filter((w) => !/Sb\.|zákon|§/.test(w)) || []
    if (ceske.length > 25) problemy.push(`hodne ceskych slov (${ceske.length}), napr.: ${ceske.slice(0, 8).join(' ')}`)
  }
  if (problemy.length) { chyby++; console.log(`✗ ${jazyk}/${slug}\n  - ${problemy.join('\n  - ')}`) }
  else console.log(`✓ ${jazyk}/${slug}`)
}
process.exit(chyby ? 1 : 0)
