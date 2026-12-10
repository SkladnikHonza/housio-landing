// Sestavi registr prekladu clanku: src/clanky/preklady/index.js a jazyky.js.
//
// Preklad = soubor src/clanky/preklady/<jazyk>/<slug>.jsx se stejnym slugem
// jako cesky clanek. Registr se generuje, aby se 300+ importu nepsalo rucne.
// Spousti se v prebuild (package.json) a po pridani prekladu.
//
//   node scripts/generuj-preklady.mjs

import fs from 'node:fs'
import path from 'node:path'

const KOREN = path.join(process.cwd(), 'src', 'clanky', 'preklady')

const jazyky = fs
  .readdirSync(KOREN, { withFileTypes: true })
  .filter((d) => d.isDirectory() && /^[a-z]{2}$/.test(d.name))
  .map((d) => d.name)
  .sort()

const importy = []
const radky = []
for (const jazyk of jazyky) {
  const slugy = fs
    .readdirSync(path.join(KOREN, jazyk))
    .filter((f) => /^[a-z0-9-]+\.jsx$/.test(f))
    .map((f) => f.replace(/\.jsx$/, ''))
    .sort()
  if (!slugy.length) continue
  const polozky = slugy.map((slug) => {
    const id = `${jazyk}_${slug.replace(/-/g, '_')}`
    importy.push(`import * as ${id} from './${jazyk}/${slug}'`)
    return `    '${slug}': ${id},`
  })
  radky.push(`  ${jazyk}: {\n${polozky.join('\n')}\n  },`)
}

const hlavicka = '// GENEROVANY SOUBOR — needitovat rucne. Vytvari scripts/generuj-preklady.mjs.\n'

fs.writeFileSync(
  path.join(KOREN, 'index.js'),
  `${hlavicka}\n${importy.join('\n')}\n\nexport const PREKLADY = {\n${radky.join('\n')}\n}\n`,
)

// Lehky seznam jazyku pro menu a paticku (klientske komponenty) — bez
// importu clanku, at se do prohlizece netahaji texty.
const sPreklady = jazyky.filter((j) => fs.readdirSync(path.join(KOREN, j)).some((f) => f.endsWith('.jsx')))
fs.writeFileSync(
  path.join(KOREN, 'jazyky.js'),
  `${hlavicka}\nexport const JAZYKY_BLOGU = ${JSON.stringify(['cs', ...sPreklady])}\n`,
)

console.log(`preklady: ${sPreklady.map((j) => `${j} ${fs.readdirSync(path.join(KOREN, j)).filter((f) => f.endsWith('.jsx')).length}`).join(', ') || 'zadne'}`)
