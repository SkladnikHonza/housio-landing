import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'hypoteka-na-investicni-byt',
  nadpis: 'Hypotéka na investičný byt v Česku: čo sa od apríla 2026 zmenilo',
  perex: 'ČNB odporučila bankám pri investičných hypotékach prísnejšie limity — LTV 70 % a DTI 7. Čo to znamená pre tretí byt v poradí, čo sa počíta ako investičná hypotéka a prečo je úrok daňovo niečo iné ako splátka.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'limity', nadpis: 'Aké limity dnes platia' },
    { id: 'investicni', nadpis: 'Čo je investičná hypotéka' },
    { id: 'doporuceni', nadpis: 'Odporúčanie nie je zákaz' },
    { id: 'prijem', nadpis: 'Počíta banka nájomné ako príjem' },
    { id: 'dane', nadpis: 'Úrok áno, splátka nie' },
    { id: 'rizika', nadpis: 'Čoho sa pri finančnej páke báť' },
  ],
  faq: [
    {
      otazka: 'Aké limity pre hypotéky teraz platia záväzne?',
      odpoved: 'Záväzná je len horná hranica LTV: 80 % hodnoty založenej nehnuteľnosti, pri žiadateľoch mladších ako 36 rokov financujúcich vlastné bývanie 90 %. Ukazovatele DTI a DSTI zostávajú podľa rozhodnutia bankovej rady ČNB deaktivované, teda bez záväznej hornej hranice.',
    },
    {
      otazka: 'Čo presne ČNB odporučila pri investičných hypotékach?',
      odpoved: 'V tlačovej správe z 27. 11. 2025 odporučila poskytovateľom uplatňovať od 1. apríla 2026 pri investičných hypotekárnych úveroch obozretnejšiu úroveň LTV 70 % a DTI 7. Je to odporúčanie, nie záväzná vyhláška — banky sa ním však v praxi riadia.',
    },
    {
      otazka: 'Kedy je hypotéka podľa ČNB investičná?',
      odpoved: 'Podľa definície z tej istej správy ide o úver poskytnutý na kúpu tretej a ďalšej obytnej nehnuteľnosti, alebo na kúpu obytnej nehnuteľnosti určenej na prenájom. Nerozhoduje teda len tvoj zámer, ale aj to, koľko nehnuteľností už máš.',
    },
    {
      otazka: 'Môžem si úroky z hypotéky odpočítať od príjmu z prenájmu?',
      odpoved: 'Ak uplatňuješ skutočné výdavky, áno — úroky z úveru na kúpu prenajímanej nehnuteľnosti sú daňovo uznateľný výdavok. Splátka istiny výdavkom nie je, len znižuje dlh. Pri výdavkovom paušále si nemôžeš odpočítať nič navyše, paušál pokrýva všetko.',
    },
    {
      otazka: 'Zohľadní banka nájomné, ktoré z bytu budem mať?',
      odpoved: 'Väčšinou čiastočne — banky typicky uznávajú len časť očakávaného nájomného a často až po doložení podpísanej nájomnej zmluvy. Na plný príjem z neprenajatého bytu nespoliehaj; pri prvom investičnom byte počítaj s tým, že úver musíš utiahnuť z ostatných príjmov.',
    },
    {
      otazka: 'Mám si brať hypotéku, keď mám na byt celú sumu?',
      odpoved: 'Je to otázka na porovnanie úroku s výnosom, nie na univerzálnu odpoveď. Keď je úrok nižší ako čistý výnos bytu, páka ti výnos z vlastných peňazí zvyšuje. Keď vyšší, znižuje ho. A pri každej páke platí, že zväčšuje aj stratu.',
    },
  ],
  zdroje: [
    'ČNB, tlačová správa z 27. 11. 2025 (odporúčanie k investičným hypotekárnym úverom)',
    'ČNB, stanovenie hornej hranice úverových ukazovateľov LTV, DTI a DSTI',
    '§ 24 českého zákona o daniach z príjmov',
  ],
}

export default function HypotekaNaInvesticniByt() {
  return (
    <>
      <Perex>
        Od apríla 2026 banky pri investičných hypotékach počítajú prísnejšie. Nie je to zákon ani vyhláška,
        je to odporúčanie Českej národnej banky (ČNB) — v praxi sa však podľa neho úvery schvaľujú.
      </Perex>

      <Shrnuti>
        <li>Záväzné je len LTV 80 % (90 % do 36 rokov na vlastné bývanie).</li>
        <li>DTI a DSTI zostávajú deaktivované, bez záväznej hranice.</li>
        <li>Pri investičných hypotékach ČNB odporúča LTV 70 % a DTI 7 od 1. 4. 2026.</li>
        <li>Investičná = tretí a ďalší byt, alebo byt určený na prenájom.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="limity">Aké limity dnes platia</H2>
      <Tabulka
        hlavicka={['Ukazovateľ', 'Čo meria', 'Záväzná hranica']}
        radky={[
          ['LTV', 'úver ÷ hodnota založenej nehnuteľnosti', '80 %, pri žiadateľoch do 36 rokov na vlastné bývanie 90 %'],
          ['DTI', 'celkový dlh ÷ ročný čistý príjem', 'deaktivované — bez záväznej hranice'],
          ['DSTI', 'mesačné splátky ÷ mesačný čistý príjem', 'deaktivované — bez záväznej hranice'],
        ]}
      />
      <P>
        To, že DTI a DSTI nemajú záväznú hranicu, neznamená, že ich banka nepočíta. Počíta,
        len podľa vlastných pravidiel. Deaktivácia znamená, že ju k nim nenúti ČNB.
      </P>

      <H2 id="investicni">Čo je investičná hypotéka</H2>
      <P>
        Definícia z odporúčania ČNB je konkrétna a stojí za prečítanie, pretože sa netýka len ľudí,
        ktorí o sebe hovoria „investor“. Investičná hypotéka je úver poskytnutý:
      </P>
      <Seznam>
        <Polozka><strong>na kúpu tretej a ďalšej obytnej nehnuteľnosti</strong>, alebo</Polozka>
        <Polozka><strong>na kúpu obytnej nehnuteľnosti určenej na prenájom.</strong></Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Prvá podmienka je tá, ktorá prekvapí. Máš byt, v ktorom bývaš, chalupu po babke
          a kupuješ si menší byt pre dcéru na štúdiá? Je to tretia obytná nehnuteľnosť — a banka
          podľa odporúčania siahne po prísnejšom limite, aj keď o žiadnu investíciu nejde.
        </p>
      </Ramecek>
      <P>
        Rozdiel v praxi: pri bežnej hypotéke doložíš 20 % z ceny, pri investičnej 30 %. Pri byte za
        4 500 000 Kč je to 900 000 Kč oproti 1 350 000 Kč — o 450 000 Kč vlastných peňazí navyše.
      </P>

      <H2 id="doporuceni">Odporúčanie nie je zákaz</H2>
      <P>
        ČNB v tej istej správe z 27. novembra 2025 nechala kapitálové rezervy bez zmeny a limity
        pri investičných hypotékach vydala ako <strong>odporúčanie</strong>, nie ako záväznú hranicu.
        Sama k tomu poznamenala, že právna záväznosť by bola pre rovnaké podmienky na trhu zásadná —
        teda že by ju uprednostnila.
      </P>
      <P>
        Pre teba z toho plynie praktická vec: <strong>banky sa líšia</strong>. Odporúčanie si každá
        implementuje po svojom a niektorá môže byť ústretovejšia. Má teda zmysel pýtať sa viac ako jednej,
        a pýtať sa konkrétne: „Považujete tento úver za investičný podľa odporúčania ČNB?“
      </P>

      <H2 id="prijem">Počíta banka nájomné ako príjem</H2>
      <P>
        Čiastočne a opatrne. Typický postup je, že banka uzná len časť očakávaného nájomného —
        zvyšok si necháva ako rezervu na neobsadenosť a náklady. A často chce vidieť podpísanú
        nájomnú zmluvu, nie odhad z inzerátov.
      </P>
      <P>
        Pri prvom investičnom byte preto počítaj s tým, že úver musíš utiahnuť zo svojich ostatných
        príjmov. Až pri ďalšom ti história platieb z prvého bytu pomôže — a tam sa hodí mať
        príjmy doložené, nie len tvrdené.
      </P>
      <Ramecek druh="priklad">
        <p>
          Byt za 4 500 000 Kč, nájomné 18 000 Kč mesačne. Banka uzná 70 % nájomného, teda
          12 600 Kč. Splátka hypotéky na 3 150 000 Kč (LTV 70 %) na 25 rokov pri 4,5 % je zhruba
          17 500 Kč. Rozdiel 4 900 Kč mesačne musíš utiahnuť z vlastných príjmov — a to je stav,
          keď je byt prenajatý.
        </p>
      </Ramecek>

      <H2 id="dane">Úrok áno, splátka nie</H2>
      <P>
        Toto je najčastejšia chyba v daňovom priznaní z prenájmu. Splátka hypotéky má dve časti
        a daňovo sa správajú úplne inak.
      </P>
      <Tabulka
        hlavicka={['Časť splátky', 'Daňovo', 'Prečo']}
        radky={[
          ['Úrok', 'uznateľný výdavok', 'je to cena za požičané peniaze'],
          ['Istina', 'nie je výdavok', 'len splácaš dlh, majetok ti zostáva'],
          ['Poplatky za vedenie úveru', 'uznateľný výdavok', 'súvisia s dosiahnutím príjmu'],
          ['Poistenie nehnuteľnosti', 'uznateľný výdavok', 'súvisí s prenajímaným majetkom'],
        ]}
      />
      <P>
        Uplatniť úrok môžeš len pri <OdkazHeslo slug="skutecne-vydaje">skutočných výdavkoch</OdkazHeslo>.
        Pri <OdkazHeslo slug="vydajovy-pausal">výdavkovom paušále</OdkazHeslo> (výdajový paušál) je v paušále
        zahrnuté všetko a nič navyše si neodpočítaš — čo pri byte na hypotéku obvykle znamená,
        že sa paušál neoplatí. Obe varianty porovnáva
        článok <OdkazClanek slug="dane-z-pronajmu">o daniach z prenájmu</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Nezamieňaj si to s odpočtom úrokov z úveru na <strong>vlastnú bytovú potrebu</strong>{' '}
          podľa <Zakon>§ 15</Zakon>, ktorý si ľudia odpočítavajú od základu dane za bývanie.
          Pri byte, ktorý prenajímaš, ide o inú vec: úrok je výdavkom na dosiahnutie príjmu
          podľa <Zakon>§ 24</Zakon>.
        </p>
      </Ramecek>

      <H2 id="rizika">Čoho sa pri finančnej páke báť</H2>
      <P>
        Hypotéka zväčšuje výsledok oboma smermi. Čo sa stane, keď sa niečo pokazí:
      </P>
      <Seznam>
        <Polozka>
          <strong>Prázdny byt.</strong> Nájomné nechodí, splátka áno. Tri mesiace bez nájomcu
          pri byte, kde splátka prevyšuje nájomné, znamená vziať peniaze odinakiaľ.
        </Polozka>
        <Polozka>
          <strong>Koniec fixácie.</strong> Úrok sa mení, splátka tiež. Byt, ktorý pri 2,5 % zarábal,
          pri 5,5 % prerába — a ty s tým do konca fixácie nič neurobíš.
        </Polozka>
        <Polozka>
          <strong>Neplatiaci nájomca.</strong> Vymáhanie trvá mesiace a splátka beží celý čas.
          Postup opisuje <OdkazClanek slug="neplatici-najemnik">článok o neplatiacom nájomcovi</OdkazClanek>,
          ale ani najrýchlejší postup ti peniaze nevráti hneď.
        </Polozka>
        <Polozka>
          <strong>Pokles ceny.</strong> Pri LTV 70 % stačí pokles o 30 % a dlh sa rovná hodnote.
          Pri refinancovaní to banka uvidí.
        </Polozka>
      </Seznam>
      <P>
        Nič z toho nie je dôvod hypotéku nebrať. Je to dôvod mať rezervu — a za rozumnú sa pri byte
        na úver považuje aspoň polročná splátka bokom, plus rezerva na opravu.
      </P>

      <Ramecek druh="housio">
        <p>
          V Housiu vedieš pri byte príjmy aj výdavky vrátane úrokov a poistného, takže na konci roka
          máš podklad pre skutočné výdavky pokope a nemusíš ho skladať z výpisov. Z ročného
          prehľadu zároveň uvidíš, koľko mesiacov bol byt obsadený.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7. 10. 2026" zdroje={META.zdroje} />
    </>
  )
}
