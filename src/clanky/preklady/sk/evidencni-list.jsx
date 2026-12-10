import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'evidencni-list',
  nadpis: 'Evidenčný list nájomného v Česku: na čo je dobrý a čo v ňom má byť',
  perex: 'Jediná príloha zmluvy, ktorú zmeníš bez dodatku — ak na ňu zmluva správne odkazuje. Čo do nej patrí, kedy ju vystaviť znova a aká veta v zmluve o tom rozhoduje.',
  tema: 'najemne',
  datum: '2026-10-01',
  minut: 6,
  sekce: [
    { id: 'co', nadpis: 'Čo to je a prečo ho viesť' },
    { id: 'veta', nadpis: 'Veta v zmluve, bez ktorej je to len papier' },
    { id: 'obsah', nadpis: 'Čo má byť v evidenčnom liste' },
    { id: 'kdy', nadpis: 'Kedy ho vystaviť znova' },
    { id: 'doruceni', nadpis: 'Ako ho doručiť' },
  ],
  faq: [
    {
      otazka: 'Je evidenčný list povinný?',
      odpoved: 'Nie. Pri nájme podľa českého Občianskeho zákonníka nemá oporu v zákone — pochádza z čias regulovaného nájomného. Je to dobrovoľná príloha zmluvy, ktorá sa však v praxi hodí.',
    },
    {
      otazka: 'Môžem ním zvýšiť nájomné?',
      odpoved: 'Evidenčný list len zapisuje výšku, ktorú si platne dohodol alebo presadil. Zvýšenie nájomného má vlastné pravidlá a samotným vystavením nového listu ho nezvýšiš.',
    },
    {
      otazka: 'Musí ho nájomca podpísať?',
      odpoved: 'Pri prvom liste sa podpis oboch strán hodí, pretože je súčasťou zmluvy. Pri neskorších zmenách záloh stačí písomné oznámenie s odôvodnením, ak to zmluva umožňuje.',
    },
    {
      otazka: 'Aký je rozdiel medzi evidenčným listom a predpisom platieb?',
      odpoved: 'Evidenčný list je dokument dohodnutý k bytu. Predpis platieb (předpis plateb) je to, čo z neho vyplýva pre konkrétny mesiac. V evidencii je praktické mať oboje — list ako dokument a predpis ako číslo, s ktorým sa porovnávajú skutočné platby.',
    },
  ],
  zdroje: ['prax podľa zákona č. 67/2013 Sb. a § 2235 a nasl. českého Občianskeho zákonníka'],
}

export default function EvidencniList() {
  return (
    <>
      <Perex>
        Evidenčný list nájomného (evidenční list) dnes nemá oporu v zákone — pochádza z čias
        regulovaného nájomného. Napriek tomu ho veľa prenajímateľov používa ďalej a má to dobrý
        dôvod: je to jediná príloha zmluvy, ktorú zmeníš bez dodatku.
      </Perex>

      <Shrnuti>
        <li>Nie je povinný, ale ušetrí ti dodatky k zmluve pri každej zmene záloh.</li>
        <li>Funguje len vtedy, keď naň zmluva výslovne odkazuje.</li>
        <li>Zálohy v ňom musia byť rozpísané po službách, nie jednou sumou.</li>
        <li>Nájomné ním nezvýšiš — to má vlastný postup.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">Čo to je a prečo ho viesť</H2>
      <P>
        Evidenčný list je jednostranový prehľad, kde je pri konkrétnom byte rozpísané nájomné,
        jednotlivé zálohy na služby a počet osôb, podľa ktorých sa zálohy počítajú. Nájomná zmluva
        naň odkazuje, a tým sa stáva jej súčasťou.
      </P>
      <P>
        Výhoda je čisto praktická. Keď sa zmení cena vody alebo sa do bytu nasťahuje ďalšia osoba,
        nemusíš podpisovať dodatok k zmluve — vystavíš nový evidenčný list s dátumom účinnosti,
        pošleš ho nájomcovi a máš doložené, odkedy platia aké zálohy.
      </P>

      <H2 id="veta">Veta v zmluve, bez ktorej je to len papier</H2>
      <Ramecek druh="vzor">
        <p>
          „Výška nájomného a záloh na služby je uvedená v evidenčnom liste, ktorý tvorí prílohu
          tejto zmluvy. Prenajímateľ je oprávnený výšku záloh na služby zmeniť pri zmene ceny služby,
          rozsahu spotreby alebo počtu osôb užívajúcich byt; novú výšku oznámi nájomcovi písomne
          s uvedením dôvodu, a to najmenej jeden kalendárny mesiac pred jej účinnosťou.“
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Bez takejto vety je nový evidenčný list len papier a zmenu záloh musíš urobiť dodatkom,
          ktorý nájomca podpíše. Keď ho podpísať odmietne, platia pôvodné zálohy ďalej.
        </p>
      </Ramecek>

      <H2 id="obsah">Čo má byť v evidenčnom liste</H2>
      <Tabulka
        hlavicka={['Položka', 'Prečo tam je']}
        radky={[
          ['Označenie bytu', 'Adresa, číslo jednotky, podlahová plocha — kvôli rozúčtovaniu podľa plochy'],
          ['Nájomca a počet osôb', 'Podľa počtu osôb sa rozúčtováva voda a odpad'],
          ['Nájomné samostatne', 'Oddelene od záloh, kvôli daniam aj vyúčtovaniu'],
          ['Zálohy po jednotlivých službách', 'Jedna súhrnná suma neumožní vyúčtovať'],
          ['Celková mesačná platba', 'To, čo má nájomca poslať'],
          ['Dátum účinnosti', 'Odkedy nové sumy platia'],
        ]}
      />
      <Ramecek druh="priklad">
        <p><strong>Evidenčný list k 1. 1. 2026 — byt 2+kk, Opavská 3, Krnov, 2 osoby, 54 m²</strong></p>
        <p>
          Nájomné 20 000 · teplo 1 800 · teplá voda 800 · studená voda 600 · elektrina spoločných
          priestorov 150 · odpad 200 · výťah a upratovanie 450
        </p>
        <p>
          Spolu mesačne <strong>24 000 Kč</strong>, splatné k 15. dňu mesiaca.
          Zálohy zodpovedajú vyúčtovaniu za rok 2025 navýšenému o 8 %.
        </p>
      </Ramecek>
      <P>
        Rozpísané zálohy sú dôležitejšie, než sa zdá. Keď je v liste len „zálohy 4 000 Kč“,
        nemáš z čoho vychádzať pri <OdkazClanek slug="vyuctovani-sluzeb">vyúčtovaní</OdkazClanek> a
        nájomca má plné právo sa pýtať, koľko z toho išlo na teplo.
      </P>

      <H2 id="kdy">Kedy ho vystaviť znova</H2>
      <Seznam>
        <Polozka>po ročnom vyúčtovaní, keď zálohy zjavne nestačia alebo sú zbytočne vysoké,</Polozka>
        <Polozka>pri zmene počtu osôb v byte,</Polozka>
        <Polozka>pri zmene ceny od dodávateľa alebo zmene záloh predpísaných spoločenstvom vlastníkov (SVJ),</Polozka>
        <Polozka>pri zmene nájomného — tam však pozor, <OdkazClanek slug="zvyseni-najmu">zvýšenie má vlastné pravidlá</OdkazClanek> a evidenčný list ho len zapisuje.</Polozka>
      </Seznam>

      <H2 id="doruceni">Ako ho doručiť</H2>
      <P>
        Písomne a tak, aby si doručenie vedel doložiť — doporučene, dátovou schránkou (datová
        schránka) alebo proti podpisu na druhom vyhotovení. Daj nájomcovi primeraný čas, typicky
        od začiatku ďalšieho mesiaca, nie spätne. A vždy napíš dôvod zmeny; „pretože“ nie je dôvod,
        „podľa vyúčtovania za rok 2025 vznikol nedoplatok 7 600 Kč“ áno.
      </P>

      <Ramecek druh="housio">
        <p>
          V Housiu zapisuješ nájomné a jednotlivé zálohy pri nehnuteľnosti ako šablónu nájmu. Z nej sa
          skladá predpis pre každý mesiac, takže evidenčný list aj vyúčtovanie stoja na rovnakých
          číslach ako mesačné platby. Keď zálohy zmeníš, nové platia od dátumu, ktorý zadáš —
          staršie mesiace zostanú tak, ako naozaj boli.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1. 10. 2026" zdroje={META.zdroje} />
    </>
  )
}
