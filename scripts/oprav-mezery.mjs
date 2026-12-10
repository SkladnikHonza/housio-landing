// JSX zahazuje zalomeni radku sousedici s tagem. Kdyz radek konci
// zaviracim tagem (</strong>, </OdkazClanek>…) a dalsi radek zacina textem,
// nebo radek konci textem a dalsi zacina tagem, slova se slepi
// („20 %.Smyslem"). Skript na takova mista doplni {' '}.
//
//   node scripts/oprav-mezery.mjs soubor.jsx [...]

import fs from 'node:fs'

const TAGY = 'strong|em|OdkazClanek|OdkazHeslo|OdkazKalkulacka|Zakon'
const konecTagem = new RegExp(`</(${TAGY})>$`)
const zacatekTagem = new RegExp(`^<(${TAGY})\\b[^>]*>(.)`)

let celkem = 0
for (const soubor of process.argv.slice(2)) {
  const radky = fs.readFileSync(soubor, 'utf8').split('\n')
  let n = 0
  for (let i = 0; i < radky.length - 1; i++) {
    const a = radky[i].trimEnd()
    const b = radky[i + 1].trim()
    if (!b || a.endsWith("{' '}")) continue
    // </strong>⏎text
    if (konecTagem.test(a) && /^[\p{L}\p{N}„«"“(¿¡–—]/u.test(b)) {
      radky[i] = a + "{' '}"; n++; continue
    }
    // text⏎<strong>text (bez mezery na zacatku obsahu tagu)
    const m = b.match(zacatekTagem)
    const t = a.trim()
    if (m && m[2] !== ' ' && /[\p{L}\p{N},;:)“»]$/u.test(t) && !t.startsWith('<') && !t.startsWith('//') && !/['"`]$/.test(t) && !/[{(]$/.test(t)) {
      radky[i] = a + "{' '}"; n++
    }
  }
  if (n) { fs.writeFileSync(soubor, radky.join('\n')); celkem += n; console.log(`${soubor}: ${n}`) }
}
console.log(`doplneno mezer: ${celkem}`)
