import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'predavaci-protokol',
  nadpis: 'Odovzdávací protokol k bytu v Česku: čo doň napísať, aby si ho nepotreboval',
  perex: 'Nepovinný papier, ktorý rozhoduje spory o kauciu. Čo zapísať, ako fotiť, prečo sú stavy meradiel dôležitejšie než popis stavu stien a ako vyzerá protokol pri vracaní bytu.',
  tema: 'smlouva',
  datum: '2026-10-01',
  minut: 7,
  sekce: [
    { id: 'proc', nadpis: 'Prečo ho robiť, keď nie je povinný' },
    { id: 'co', nadpis: 'Čo do protokolu patrí' },
    { id: 'meridla', nadpis: 'Meradlá: najdôležitejší riadok protokolu' },
    { id: 'fotky', nadpis: 'Ako fotiť, aby to bolo na niečo' },
    { id: 'konec', nadpis: 'Protokol pri vracaní bytu' },
    { id: 'chyby', nadpis: 'Čoho sa vyvarovať' },
  ],
  faq: [
    {
      otazka: 'Je odovzdávací protokol povinný?',
      odpoved: 'Nie, zákon ho nevyžaduje. V praxi však rozhoduje spory o kauciu a o vyúčtovanie — bez neho nepreukážeš, v akom stave bol byt na začiatku a aké boli stavy meradiel.',
    },
    {
      otazka: 'Čo ak nájomca protokol odmietne podpísať?',
      odpoved: 'Bez podpisu má protokol slabšiu váhu, ale nie nulovú — zaobstaraj fotodokumentáciu s dátumom a prizvi svedka. Odmietnutie podpisu je samo osebe signál, že do nájmu ísť nemusíš.',
    },
    {
      otazka: 'Musí byť protokol súčasťou zmluvy?',
      odpoved: 'Nemusí, ale je to praktické. Ako príloha zmluvy je jasné, na čo sa vzťahuje, a nájomca ho podpisuje spolu so zmluvou.',
    },
    {
      otazka: 'Ako dlho protokol a fotky uschovávať?',
      odpoved: 'Minimálne do vysporiadania zábezpeky a vyúčtovania po skončení nájmu, radšej dlhšie. Spory o škodu sa môžu objaviť aj s odstupom a digitálny archív nič nestojí.',
    },
  ],
  zdroje: ['prax podľa § 2235 a nasl. českého Občianskeho zákonníka'],
}

export default function PredavaciProtokol() {
  return (
    <>
      <Perex>
        Odovzdávací protokol (předávací protokol) je nepovinný papier, ktorý rozhodne väčšinu sporov
        o kauciu. Keď ho máš, takmer nikdy ho nepotrebuješ — pretože sa nie je o čom hádať. Keď ho
        nemáš, platíš.
      </Perex>

      <Shrnuti>
        <li>Bez protokolu nepreukážeš, že škoda vznikla počas nájomcu, a zo zábezpeky strhnúť nemôžeš.</li>
        <li>Stavy meradiel sú dôležitejšie než popis stien — bez nich je prvé vyúčtovanie odhad.</li>
        <li>Foť s dátumom, celok aj detail, a fotky prilož k protokolu.</li>
        <li>Rovnaký protokol urob aj pri vracaní bytu.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="proc">Prečo ho robiť, keď nie je povinný</H2>
      <P>
        Na konci nájmu sa riešia dve otázky: koľko vody a tepla nájomca spotreboval a čo v byte
        rozbil. Na oboje odpovedá protokol z prvého dňa. Bez neho stojí tvrdenie proti tvrdeniu —
        a keďže dôkazné bremeno nesie ten, kto si chce niečo strhnúť zo zábezpeky, prehráš ty.
      </P>
      <P>
        Je to pätnásť minút práce pri odovzdaní bytu. Nie je to formalita pre právnikov, je to doklad,
        z ktorého sa počítajú peniaze.
      </P>

      <H2 id="co">Čo do protokolu patrí</H2>
      <Seznam>
        <Polozka><strong>Dátum a čas odovzdania</strong> a kto bol prítomný.</Polozka>
        <Polozka><strong>Označenie bytu</strong> a zmluvy, ku ktorej sa protokol vzťahuje.</Polozka>
        <Polozka><strong>Stavy všetkých meradiel</strong> vrátane výrobných čísel.</Polozka>
        <Polozka><strong>Počet odovzdaných kľúčov</strong> od bytu, domu, schránky, pivnice a prípadných čipov.</Polozka>
        <Polozka><strong>Súpis vybavenia</strong> — spotrebiče vrátane typu, nábytok, osvetlenie.</Polozka>
        <Polozka><strong>Stav miestností</strong> stručne a konkrétne, vrátane už existujúcich závad.</Polozka>
        <Polozka><strong>Stav čistoty</strong> — kedy bol byt naposledy vymaľovaný, stav podláh.</Polozka>
        <Polozka><strong>Podpisy oboch strán</strong> a poznámka, že fotky tvoria prílohu.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Existujúce závady do protokolu patria tiež. Keď zapíšeš „prasklina na dlaždici v kúpeľni“,
          chrániš tým seba aj nájomcu — a na konci nájmu sa o ňu nebudete preťahovať.
        </p>
      </Ramecek>

      <H2 id="meridla">Meradlá: najdôležitejší riadok protokolu</H2>
      <Tabulka
        hlavicka={['Meradlo', 'Čo zapísať', 'Prečo']}
        radky={[
          ['Studená voda', 'stav v m³ + výrobné číslo', 'rozúčtovanie vody a stočného'],
          ['Teplá voda', 'stav v m³ + výrobné číslo', 'teplá voda sa rozúčtováva zvlášť'],
          ['Elektrina', 'stav + číslo elektromera + EAN', 'prepis odberného miesta'],
          ['Plyn', 'stav + číslo plynomera + EIC', 'prepis odberného miesta'],
          ['Teplo / indikátory', 'stav na indikátoroch', 'pomerné rozdelenie nákladov na teplo'],
        ]}
      />
      <P>
        Keď je odberné miesto vedené priamo na nájomcu, prepis u dodávateľa rieš v ten istý deň ako
        odovzdanie — inak ti príde faktúra za energie, ktoré spotreboval niekto iný.
      </P>

      <H2 id="fotky">Ako fotiť, aby to bolo na niečo</H2>
      <Seznam>
        <Polozka><strong>Každú miestnosť z rohu</strong>, aby bolo vidieť celok.</Polozka>
        <Polozka><strong>Detail každej zapísanej závady</strong> — a jednu fotku z odstupu, aby bolo jasné, kde je.</Polozka>
        <Polozka><strong>Displeje meradiel</strong> tak, aby boli čitateľné čísla aj výrobné číslo.</Polozka>
        <Polozka><strong>Spotrebiče vrátane typových štítkov.</strong></Polozka>
        <Polozka><strong>Nefiltrovať a needitovať</strong> — originály s dátumom vyhotovenia.</Polozka>
      </Seznam>
      <P>
        Fotky ulož tam, kde ich nájdeš aj o tri roky. Telefón sa stratí, e-mail sa zmaže.
      </P>

      <H2 id="konec">Protokol pri vracaní bytu</H2>
      <P>
        Rovnaký postup, len opačne. Byt prevezmi osobne a protokolárne, zapíš stavy meradiel
        a stav bytu, prevezmi všetky kľúče a doplň, čo treba opraviť alebo doúčtovať.
      </P>
      <Seznam cislovany>
        <Polozka>Prejdi byt podľa protokolu z nasťahovania, položku po položke.</Polozka>
        <Polozka>Odfoť rovnaké miesta ako na začiatku.</Polozka>
        <Polozka>Zapíš konečné stavy meradiel a nahlás ich dodávateľom.</Polozka>
        <Polozka>Spíš, čo je nad rámec bežného opotrebenia, a daj to nájomcovi podpísať.</Polozka>
        <Polozka>Do protokolu uveď, kedy a ako vysporiadaš <OdkazClanek slug="jistota-kauce">zábezpeku</OdkazClanek>.</Polozka>
      </Seznam>

      <H2 id="chyby">Čoho sa vyvarovať</H2>
      <Seznam>
        <Polozka><strong>Všeobecné formulácie.</strong> „Byt je v dobrom stave“ nedokazuje nič.</Polozka>
        <Polozka><strong>Chýbajúce výrobné čísla meradiel.</strong> Bez nich sa nespozná, že sa meradlo vymenilo.</Polozka>
        <Polozka><strong>Protokol bez podpisov.</strong> Nepodpísaný papier má na súde polovičnú váhu.</Polozka>
        <Polozka><strong>Fotky bez dátumu.</strong> Vždy sa dá namietnuť, že vznikli až neskôr.</Polozka>
        <Polozka><strong>Jedno vyhotovenie.</strong> Obaja ho podpíšete, obaja si ho odnesiete.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Protokol aj fotky si v Housiu nahráš k tej konkrétnej nehnuteľnosti, takže sa nehľadajú
          v e-maile spred dvoch rokov. Stavy meradiel sa zapisujú ako odpočty, z ktorých sa potom
          počíta <OdkazClanek slug="vyuctovani-sluzeb">vyúčtovanie</OdkazClanek> — a všetko to
          vyjde v jednom exporte, keď bude treba niečo dokladať.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1. 10. 2026" zdroje={META.zdroje} />
    </>
  )
}
