import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vynos-z-pronajmu',
  nadpis: 'Výnos z prenájmu bytu v Česku: ako ho spočítať tak, aby neklamal',
  perex: 'Hrubý výnos ti povie, že byt zarába päť percent. Po odpočítaní toho, čo sa naozaj platí, z toho býva polovica. Ako počítať čistý výnos, čo do nákladov patrí a prečo je výnos z kapitálu iné číslo než výnos z ceny bytu.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 9,
  sekce: [
    { id: 'hruby', nadpis: 'Hrubý výnos a prečo sám osebe nestačí' },
    { id: 'cisty', nadpis: 'Čistý výnos: čo treba odpočítať' },
    { id: 'kapital', nadpis: 'Výnos z vlastného kapitálu' },
    { id: 'neobsazenost', nadpis: 'Počítaj s tým, že byt bude občas prázdny' },
    { id: 'zhodnoceni', nadpis: 'Zhodnotenie ceny nie je výnos, kým nepredáš' },
    { id: 'srovnani', nadpis: 'S čím výnos porovnávať' },
  ],
  faq: [
    {
      otazka: 'Aký výnos je pri byte dobrý?',
      odpoved: 'Univerzálne číslo neexistuje a kto ho tvrdí, predáva. Zmysluplné porovnanie je s bezrizikovou alternatívou: ak ti sporiaci účet alebo štátny dlhopis dáva podobne ako čistý výnos bytu, za riziko a prácu nedostávaš nič navyše. Rozdiel medzi nimi je to, čo ti prenájom platí za starosti.',
    },
    {
      otazka: 'Mám do výnosu počítať splátku hypotéky?',
      odpoved: 'Do čistého výnosu z ceny nehnuteľnosti nie — ten má merať nehnuteľnosť, nie spôsob financovania. Do výnosu z vlastného kapitálu áno, ale len úrokovú časť; splátka istiny nie je náklad, len presun peňazí z účtu do majetku.',
    },
    {
      otazka: 'Patria do nákladov aj odpisy?',
      odpoved: 'Do daňového výpočtu áno, do peňažného nie. Odpis znižuje daň, ale žiadne peniaze ti z účtu neodídu. Pri posudzovaní, či sa byt oplatí, počítaj hlavne s peniazmi; odpis si potom pripočítaj ako daňovú úsporu.',
    },
    {
      otazka: 'Ako počítať výnos, keď byt ešte len kupujem?',
      odpoved: 'Do obstarávacej ceny započítaj aj vedľajšie náklady — poplatok za vklad do katastra, odhad, právne služby, províziu a hlavne náklady na uvedenie bytu do stavu na prenájom. Bez nich vyjde výnos optimisticky o celé percento.',
    },
    {
      otazka: 'Má zmysel počítať výnos pri byte, ktorý už roky vlastním?',
      odpoved: 'Áno, ale nie z pôvodnej kúpnej ceny. Počítaj z dnešnej trhovej hodnoty: to je suma, ktorú v byte skutočne držíš. Byt kúpený pred desiatimi rokmi môže vykazovať krásny výnos z vtedajšej ceny a nič moc z tej dnešnej — a práve to druhé číslo rozhoduje, či ho držať ďalej.',
    },
  ],
  zdroje: ['Vlastný výpočet; použité sadzby a lehoty vychádzajú z českých daňových predpisov platných k dátumu aktualizácie.'],
}

export default function VynosZPronajmu() {
  return (
    <>
      <Perex>
        „Ten byt robí šesť percent.“ Takmer vždy je to hrubý výnos, teda ročné nájomné delené
        cenou. Čísla, ktoré z neho zostanú po dani, poistke, fonde opráv a jednom prázdnom mesiaci,
        vyzerajú úplne inak.
      </Perex>

      <Shrnuti>
        <li>Hrubý výnos = ročné nájomné ÷ obstarávacia cena vrátane vedľajších nákladov.</li>
        <li>Čistý výnos odpočítava všetko, čo ti z účtu odíde.</li>
        <li>Neobsadenosť nie je smola, ale položka v rozpočte.</li>
        <li>Zhodnotenie ceny nie je príjem, kým nepredáš.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="hruby">Hrubý výnos a prečo sám osebe nestačí</H2>
      <P>
        Hrubý výnos je najjednoduchšie číslo, aké o byte môžeš mať:
      </P>
      <Ramecek druh="priklad">
        <p>
          Byt za 4 500 000 Kč, nájomné 18 000 Kč mesačne bez služieb.<br />
          Ročné nájomné 216 000 Kč ÷ 4 500 000 Kč = <strong>4,8 % hrubého výnosu</strong>.
        </p>
      </Ramecek>
      <P>
        Dve veci, na ktorých sa toto číslo najčastejšie nafúkne. Prvá: do ceny sa počíta len kúpna
        cena, nie to, čo kúpa naozaj stála. Druhá: do nájomného sa započítajú aj zálohy na služby,
        ktoré však nie sú tvoj príjem — len ich vyberáš a na konci roka
        <OdkazClanek slug="vyuctovani-sluzeb"> vyúčtuješ</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Do obstarávacej ceny patria aj vedľajšie náklady: poplatok za vklad do katastra, odhad pre
          banku, právne služby, prípadná provízia a hlavne to, čo si do bytu musel dať, kým sa
          dal prenajať. Pri staršom byte to bývajú stovky tisíc a posunú výnos o pol percenta
          aj viac.
        </p>
      </Ramecek>

      <H2 id="cisty">Čistý výnos: čo treba odpočítať</H2>
      <P>
        Čistý výnos počíta s tým, čo ti z účtu naozaj odíde. Zoznam nie je dlhý, ale takmer nikto
        ho nemá celý:
      </P>
      <Tabulka
        hlavicka={['Položka', 'Typicky ročne', 'Poznámka']}
        radky={[
          ['Daň z nehnuteľných vecí', 'stovky až jednotky tisíc', 'platí vlastník, sadzby sa od 2024 zvýšili'],
          ['Poistenie nehnuteľnosti', 'jednotky tisíc', 'daňovo uznateľný výdavok'],
          ['Príspevok do fondu opráv', 'tisíce až desaťtisíce', 'pri jednotke v SVJ, znáša ho vlastník'],
          ['Opravy a údržba', 'ťažko odhadnúť, rezervuj si', 'najviac podceňovaná položka'],
          ['Revízie', 'stovky až tisíce', 'plyn, elektrina, komín'],
          ['Neobsadenosť', 'pozri nižšie', 'počítaj s ňou, aj keď tento rok nebola'],
          ['Daň z príjmu', '15 % zo základu', 'po odpočítaní výdavkov alebo paušálu'],
        ]}
      />
      <P>
        Čistý výnos potom spočítaš ako <strong>(ročné nájomné − ročné náklady) ÷ obstarávacia cena</strong>.
        Z príkladu vyššie: 216 000 Kč nájomného, 38 000 Kč nákladov, daň 26 700 Kč z rozdielu —
        zostáva 151 300 Kč, teda <strong>3,4 % čistého výnosu</strong>. Zo 4,8 % zmizla takmer
        tretina.
      </P>
      <P>
        Akú daň presne zaplatíš, závisí od toho, či uplatníš skutočné výdavky, alebo
        <OdkazHeslo slug="vydajovy-pausal"> výdavkový paušál</OdkazHeslo>. Obe varianty vedľa seba
        spočíta <OdkazKalkulacka slug="dan-z-pronajmu">kalkulačka dane z prenájmu</OdkazKalkulacka>,
        súvislosti rozoberá <OdkazClanek slug="dane-z-pronajmu">článok o daniach z prenájmu</OdkazClanek>.
      </P>

      <H2 id="kapital">Výnos z vlastného kapitálu</H2>
      <P>
        Dve rôzne otázky, dve rôzne čísla:
      </P>
      <Seznam>
        <Polozka>
          <strong>Oplatí sa ten byt?</strong> → výnos z celej obstarávacej ceny bez ohľadu na to,
          ako je financovaný. Meria nehnuteľnosť.
        </Polozka>
        <Polozka>
          <strong>Oplatí sa mi doň dať svoje peniaze?</strong> → výnos z vlastného kapitálu,
          teda z toho, čo si do bytu vložil zo svojho. Meria tvoju investíciu.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Rovnaký byt za 4 500 000 Kč, hypotéka 3 000 000 Kč, vlastné peniaze 1 500 000 Kč.
          Úroky za rok 135 000 Kč (4,5 %). Čistý príjem po nákladoch a dani bol 151 300 Kč,
          po úrokoch zostáva 16 300 Kč.<br />
          Výnos z vlastného kapitálu: 16 300 ÷ 1 500 000 = <strong>1,1 %</strong>.<br />
          Zároveň ti však nájomcovia za rok splatili časť istiny — a tá ti zostáva v majetku.
        </p>
      </Ramecek>
      <P>
        Toto je presne to, čo páka robí oboma smermi. Keď je úrok nižší než čistý výnos
        nehnuteľnosti, hypotéka tvoj výnos z vlastných peňazí zvyšuje. Keď je vyšší, znižuje ho —
        a môže ho stiahnuť aj pod nulu. Limity a podmienky
        rozoberá <OdkazClanek slug="hypoteka-na-investicni-byt">článok o hypotéke na investičný byt</OdkazClanek>.
      </P>

      <H2 id="neobsazenost">Počítaj s tým, že byt bude občas prázdny</H2>
      <P>
        Medzi dvoma nájomcami je takmer vždy medzera: výpovedná lehota, upratovanie, maľovanie, inzerát,
        obhliadky, podpis. Mesiac je optimistický odhad.
      </P>
      <P>
        Jeden prázdny mesiac za rok znamená, že príde 11 nájmov namiesto 12 — teda o 8,3 % nižší
        príjem. Z čistého výnosu 3,4 % to v príklade vyššie urobí 3,1 %. A to je prípad, keď sa
        nič nepokazí.
      </P>
      <Ramecek druh="pozor">
        <p>
          Neobsadenosť nepočítaj ako „tento rok sa to nestalo, tak nula“. Počítaj ju ako priemer:
          keď sa ti nájomcovia menia po troch rokoch a výmena trvá mesiac, je to jeden mesiac z
          36 — teda asi 2,8 % ročne natrvalo.
        </p>
      </Ramecek>

      <H2 id="zhodnoceni">Zhodnotenie ceny nie je výnos, kým nepredáš</H2>
      <P>
        Byt, ktorý si kúpil za 3 000 000 Kč a dnes má hodnotu 4 500 000 Kč, ti zarobil
        1 500 000 Kč. Na papieri. Kým nepredáš, nie je to príjem — nedá sa z toho žiť a nedá sa
        z toho zaplatiť oprava strechy.
      </P>
      <P>
        Navyše to nie je celé tvoje. Ak príjem z predaja nebude oslobodený, zdaníš ho —
        a tam rozhoduje, kedy si byt nadobudol.
        Rozoberá to <OdkazClanek slug="dan-pri-prodeji-bytu">článok o dani pri predaji bytu</OdkazClanek>.
      </P>
      <P>
        Počítať zhodnotenie do výnosu z prenájmu je teda miešanie dvoch rôznych vecí. Nájom je
        pravidelný príjem s pravidelnými nákladmi. Zhodnotenie je jednorazová a neistá položka,
        ktorá sa prejaví raz — alebo aj nie.
      </P>

      <H2 id="srovnani">S čím výnos porovnávať</H2>
      <P>
        Číslo samo osebe nič nehovorí. Zmysel dáva až v porovnaní — a nie s iným bytom, ale
        s alternatívou, ktorú máš.
      </P>
      <Seznam>
        <Polozka>
          <strong>S bezrizikovou sadzbou.</strong> Sporiaci účet alebo štátny dlhopis nič nestojí
          a nič nezaberie. Rozdiel medzi nimi a čistým výnosom bytu je to, čo ti prenájom platí
          za riziko a prácu. Keď je rozdiel nula, robíš to zadarmo.
        </Polozka>
        <Polozka>
          <strong>S vlastným časom.</strong> Prenájom nie je pasívny príjem. Obhliadky, vyúčtovanie,
          revízie, opravy, občas spor. Keď to robíš sám, je to pár desiatok hodín ročne —
          a tie v tom výnose nie sú započítané.
        </Polozka>
        <Polozka>
          <strong>So stavom bytu.</strong> Byt, ktorý bude o päť rokov potrebovať novú kúpeľňu
          a okná, nemá výnos, aký ukazuje tabuľka. Má ho nižší o tú rekonštrukciu — len ešte
          nezaplatenú.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          V Housiu vidíš pri každom byte príjmy aj výdavky za rok vedľa seba a k tomu obsadenosť —
          teda presne tie čísla, z ktorých sa čistý výnos počíta. Nemusíš ich dohľadávať v banke
          a v zložke faktúr a nemusíš odhadovať, koľko mesiacov bol byt prázdny.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7. 10. 2026" zdroje={META.zdroje} />
    </>
  )
}
