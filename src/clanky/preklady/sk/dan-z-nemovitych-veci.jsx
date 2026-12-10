import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dan-z-nemovitych-veci',
  nadpis: 'Daň z nehnuteľností pri prenajatom byte v Česku: kedy priznanie a koľko zaplatíš',
  perex: 'Priznanie podávaš len po zmene, v roku 2027 do 1. februára. Zaplatiť musíš do 31. mája, vyššiu daň v dvoch splátkach. Ako sa daň z bytu počíta, prečo ju od roku 2024 platíš takmer dvojnásobnú a prečo ju nemôžeš dať nájomcovi do vyúčtovania.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kdo', nadpis: 'Kto daň platí a podľa akého stavu' },
    { id: 'priznani', nadpis: 'Kedy priznanie podať a kedy nie' },
    { id: 'terminy', nadpis: 'Termíny v roku 2027' },
    { id: 'vypocet', nadpis: 'Ako sa daň z bytu počíta' },
    { id: 'zmeny', nadpis: 'Čo sa zmenilo od roku 2024 a čo čakať v roku 2027' },
    { id: 'najemnik', nadpis: 'Daň a nájomca' },
    { id: 'vydaj', nadpis: 'Daň ako výdavok v priznaní k dani z príjmov' },
  ],
  faq: [
    {
      otazka: 'Musím každý rok podávať priznanie k dani z nehnuteľných vecí?',
      odpoved: 'Nie. Priznanie podávaš len vtedy, keď sa zmenia okolnosti rozhodujúce pre daň, typicky keď byt kúpiš, predáš alebo dostaneš darom či dedičstvom. Keď sa mení len sadzba, koeficient obce alebo inflačný koeficient, priznanie sa nepodáva a úrad daň prepočíta sám.',
    },
    {
      otazka: 'Dokedy podať priznanie k dani z nehnuteľných vecí na rok 2027?',
      odpoved: 'Zákonná lehota je 31. januára. V roku 2027 pripadá 31. január na nedeľu, takže sa podľa § 33 ods. 4 českého daňového poriadku lehota posúva na najbližší pracovný deň, teda na pondelok 1. februára 2027.',
    },
    {
      otazka: 'Kedy je daň z nehnuteľných vecí za rok 2027 splatná?',
      odpoved: 'Keď ročná daň nepresiahne 5 000 Kč, platíš ju naraz do 31. mája 2027. Vyššia daň je splatná v dvoch rovnakých splátkach do 31. mája a do 30. novembra 2027, celú ju však môžeš zaplatiť aj naraz v máji.',
    },
    {
      otazka: 'Môžem daň z nehnuteľnosti preúčtovať nájomcovi?',
      odpoved: 'Nie ako službu. Daň nie je služba spojená s užívaním bytu, nepatrí do záloh ani do vyúčtovania a daňovníkom je vždy vlastník. Môžeš ju len premietnuť do výšky nájomného. Potom je to však nájomné, ktoré zdaňuješ a ktorého zvyšovanie má vlastné pravidlá.',
    },
    {
      otazka: 'Je daň z nehnuteľných vecí daňovo uznateľný výdavok pri prenájme?',
      odpoved: 'Áno, ak pri príjmoch z nájmu uplatňuješ skutočné výdavky. Zaplatenú daň za prenajímaný byt si zahrnieš medzi výdavky. Keď používaš výdavkový paušál 30 %, je daň v paušáli už zahrnutá a zvlášť ju neodpočítavaš.',
    },
    {
      otazka: 'Predal som byt v priebehu roka. Kto platí daň za ten rok?',
      odpoved: 'Ty. Daň sa stanovuje podľa stavu k 1. januáru, takže kto bol vlastníkom k tomuto dňu, platí daň za celý rok. Kupujúci platí až od nasledujúceho roka a do 31. januára podáva priznanie.',
    },
  ],
  zdroje: [
    'český zákon č. 338/1992 Sb., o dani z nehnuteľných vecí, § 8, § 10, § 11, § 11f, § 12, § 13a, § 13b a § 15',
    '§ 33 ods. 4 českého zákona č. 280/2009 Sb., Daňový poriadok',
    'český zákon č. 349/2023 Sb. (konsolidačný balíček)',
    'české ministerstvo financií: inflačný koeficient na rok 2027 (júl 2026)',
  ],
}

export default function DanZNemovitychVeci() {
  return (
    <>
      <Perex>
        Daň z nehnuteľných vecí (daň z nemovitých věcí) je najmenšia daň, ktorú ako prenajímateľ
        platíš, a možno práve preto sa na ňu zabúda. Priznanie sa podáva len raz, potom roky nič, a keď sa potom
        objaví nový byt alebo predaj, nikto si nepamätá, ako to funguje. Od roku 2024 navyše
        daň nie je zanedbateľná. Pri byte vo veľkom meste sú to dnes pokojne stovky až nižšie
        tisícky korún ročne za každý byt.
      </Perex>

      <Shrnuti>
        <li>Platí ju vlastník podľa stavu k 1. januáru, aj keď byt prenajíma.</li>
        <li>Priznanie len po zmene: kúpa, predaj, dar, dedičstvo. Na rok 2027 do 1. februára 2027.</li>
        <li>Splatnosť do 31. 5. 2027, daň nad 5 000 Kč v dvoch splátkach (31. 5. a 30. 11.).</li>
        <li>Inflačný koeficient je na rok 2027 stále 1,0. Výšku však menia obce miestnymi koeficientmi.</li>
        <li>Nájomcovi ju nevyúčtuješ ako službu. Pri skutočných výdavkoch si ju odpočítaš z dane z príjmov.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Kto daň platí a podľa akého stavu</H2>
      <P>
        Daňovníkom dane zo stavieb a jednotiek je <strong>vlastník</strong> (<Zakon>§ 8 zákona
        č. 338/1992 Sb.</Zakon>). Že byt prenajímaš, na tom nič nemení. Finančný úrad zaujímaš
        ty, nie nájomca.
      </P>
      <P>
        Daň sa stanovuje <strong>podľa stavu k 1. januáru</strong> daného roka (<Zakon>§ 13b</Zakon>).
        Z toho plynú dve veci, ktoré prenajímateľov často prekvapia:
      </P>
      <Seznam>
        <Polozka>
          Keď byt predáš v marci, platíš daň <strong>za celý rok</strong> ty. Kupujúci začne
          platiť až od ďalšieho roka. Niekedy sa to v kúpnej zmluve vyrovnáva, zo zákona však nie.
        </Polozka>
        <Polozka>
          Keď byt kúpiš v priebehu roka, za tento rok daň neplatíš. Priznanie podáš až do konca
          januára nasledujúceho roka.
        </Polozka>
      </Seznam>
      <P>
        Kto je vlastník, rozhoduje kataster. Pri kúpe teda zápis{' '}
        <OdkazHeslo slug="vklad-do-katastru">vkladu do katastra</OdkazHeslo>, nie podpis kúpnej
        zmluvy. Podrobnejšie je heslo <OdkazHeslo slug="dan-z-nemovitych-veci">daň z nehnuteľných
        vecí</OdkazHeslo> v encyklopédii.
      </P>

      <H2 id="priznani">Kedy priznanie podať a kedy nie</H2>
      <P>
        Priznanie sa podáva <strong>len keď sa niečo zmení</strong>. Hneď ako ho raz podáš,
        daň sa v ďalších rokoch stanovuje vo výške poslednej známej dane a nemusíš robiť nič okrem
        platenia (<Zakon>§ 13a</Zakon>).
      </P>
      <Tabulka
        hlavicka={['Situácia', 'Podať priznanie?']}
        radky={[
          ['Kúpil si byt (vklad zapísaný v roku 2026)', 'áno, do 1. 2. 2027'],
          ['Predal si byt a v kraji ti zostávajú iné nehnuteľnosti', 'áno, ak sa mení daň — over si to na svojom finančnom úrade'],
          ['Dostal si byt darom alebo zdedil', 'áno, do 31. januára roka po nadobudnutí'],
          ['Obec zmenila miestny koeficient', 'nie, úrad daň prepočíta sám'],
          ['Zmenila sa sadzba v zákone alebo inflačný koeficient', 'nie'],
          ['Nič sa nezmenilo', 'nie'],
        ]}
      />
      <P>
        Keď sa v rovnakom obvode finančného úradu zmení len niečo, dávaš{' '}
        <strong>čiastkové priznanie</strong> len k zmenenej časti, nie všetko znova. Priznanie podáš
        na tlačive papierovo, alebo elektronicky cez český portál Moje daně.
      </P>
      <Ramecek druh="pozor">
        <p>
          <strong>Kúpa na prelome roka.</strong> Keď si návrh na vklad podal v decembri, ale
          kataster ho zapísal až v januári, platí osobitná lehota: priznanie podávaš do konca tretieho
          mesiaca po mesiaci, keď bol vklad zapísaný (<Zakon>§ 13a ods. 11</Zakon>). Presné
          podmienky si over na svojom finančnom úrade.
        </p>
      </Ramecek>
      <P>
        Pri spoluvlastníctve stačí, keď priznanie podá jeden zo spoluvlastníkov. Ak však podá
        priznanie len za svoj podiel, musí ho podať každý spoluvlastník zvlášť.
      </P>

      <H2 id="terminy">Termíny v roku 2027</H2>
      <Tabulka
        hlavicka={['Termín', 'Čo', 'Prečo práve tento deň']}
        radky={[
          ['1. 2. 2027', 'priznanie na rok 2027', 'zákonný 31. január je nedeľa, lehota sa posúva na pondelok'],
          ['31. 5. 2027', 'daň do 5 000 Kč celá, vyššia daň prvá polovica', '§ 15 zákona o dani z nehnuteľných vecí'],
          ['30. 11. 2027', 'druhá polovica dane nad 5 000 Kč', '§ 15 zákona o dani z nehnuteľných vecí'],
        ]}
      />
      <P>
        Posun lehoty vyplýva z <Zakon>§ 33 ods. 4 českého daňového poriadku</Zakon>: keď posledný deň lehoty
        pripadne na sobotu, nedeľu alebo sviatok, je posledným dňom najbližší nasledujúci pracovný
        deň. Daň nad 5 000 Kč môžeš zaplatiť naraz aj celú do 31. mája.
      </P>
      <P>
        Povinnosť zaplatiť včas máš, aj keď ti od finančného úradu žiadna poštová poukážka nepríde. Ostatné termíny prelomu roka, od odpočtov meradiel po priznanie k dani
        z príjmov, nájdeš v článku{' '}
        <OdkazClanek slug="uzaverka-roku-pronajimatele">uzávierka roka prenajímateľa</OdkazClanek>.
      </P>

      <H2 id="vypocet">Ako sa daň z bytu počíta</H2>
      <P>
        Pri byte v osobnom vlastníctve (zákon hovorí o jednotke) sa daň skladá z piatich čísel:
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Upravená podlahová plocha</strong>: podlahová plocha bytu krát 1,22, keď
          k bytu patrí podiel na pozemku, inak krát 1,20 (<Zakon>§ 10 ods. 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Sadzba</strong>: pre byty 3,50 Kč za m² (<Zakon>§ 11 ods. 1</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Koeficient podľa veľkosti obce</strong>: od 1,0 v obci do 1 000 obyvateľov cez
          3,5 v mestách nad 50 000 obyvateľov a štatutárnych mestách po 4,5 v Prahe. Obec ho smie
          vyhláškou zvýšiť o jednu kategóriu, Praha až na 5,0 (<Zakon>§ 11 ods. 4 a 5</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Miestny koeficient</strong>: obec ho môže stanoviť od 0,5 do 5,0. Keď ho
          nestanoví, je 1,0 (<Zakon>§ 12</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Inflačný koeficient</strong>: na rok 2027 je 1,0 (<Zakon>§ 11f</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Dvojizbový byt (2+kk) s podlahovou plochou 55 m² a podielom na pozemku. Upravená plocha je
          55 × 1,22 = 67,1 m². Základ je 67,1 × 3,50 Kč = 234,85 Kč a potom sa násobí koeficientmi.
        </p>
      </Ramecek>
      <Tabulka
        hlavicka={['Kde byt stojí', 'Koeficienty', 'Daň za rok (zhruba)']}
        radky={[
          ['Obec s 8 000 obyvateľmi, bez miestneho koeficientu', '1,6 × 1,0', '376 Kč'],
          ['Štatutárne mesto, bez miestneho koeficientu', '3,5 × 1,0', '822 Kč'],
          ['Praha, bez miestneho koeficientu', '4,5 × 1,0', '1 057 Kč'],
          ['Praha, miestny koeficient 2,0', '4,5 × 2,0', '2 114 Kč'],
        ]}
      />
      <P>
        Sú to modelové obce. Aký koeficient platí v tej tvojej, zistíš zo všeobecne záväznej vyhlášky
        obce (nájdeš ju v Zbierke právnych predpisov územných samosprávnych celkov na
        sbirkapp.gov.cz) alebo sa opýtaj na finančnom úrade. Keď máš viac bytov, počíta sa každý
        zvlášť a dane sa potom sčítajú.
      </P>

      <H2 id="zmeny">Čo sa zmenilo od roku 2024 a čo čakať v roku 2027</H2>
      <H3>Konsolidačný balíček: takmer dvojnásobok</H3>
      <P>
        Zákon č. 349/2023 Sb., známy ako konsolidačný balíček, zvýšil od roku 2024 sadzby dane
        z nehnuteľných vecí v priemere na 1,8-násobok. Pri bytoch išla sadzba z 2 Kč na 3,50 Kč za m².
        Rovnaký byt v Prahe, ktorý predtým stál 600 Kč ročne, tak dnes pri rovnakých koeficientoch
        stojí cez 1 050 Kč. Výber dane sa medzi rokmi 2023 a 2024 zhruba zdvojnásobil.
      </P>
      <H3>Inflačný koeficient: zatiaľ 1,0</H3>
      <P>
        Balíček zaviedol aj inflačný koeficient, ktorý má daň automaticky zvyšovať podľa rastu cien.
        Počíta sa z indexu spotrebiteľských cien za máj voči máju 2023, zaokrúhľuje sa
        na jedno desatinné miesto nadol a nemôže klesnúť. Na rok 2024 bol zo zákona 1,0
        a české ministerstvo financií v júli 2026 oznámilo, že <strong>aj na rok 2027 zostáva
        1,0</strong>. Z inflácie teda daň v roku 2027 nerastie. Hneď ako však kumulovaná inflácia od
        mája 2023 dosiahne 10 %, koeficient skočí na 1,1 a daň vzrastie o desatinu naraz.
      </P>
      <H3>Obce: tu sa to tento rok hýbe</H3>
      <P>
        O výslednej dani dnes najviac rozhoduje obec. Vyhlášky s miestnymi koeficientmi na rok 2027
        obce prijímali počas roka 2026, takže na budúci rok je už jasno. Niektoré obce daň
        zvyšujú, iné znižujú.
        Napríklad Říčany znižujú koeficient pre byty z 5,0 na 0,8 s tým, že opravujú chybu z vyhlášky
        na rok 2026. Zmenu miestneho koeficientu nemusíš hlásiť, úrad daň prepočíta sám.
        Skontroluj ju však, keď príde informácia o platbe. Kto prenajíma v obci, ktorá koeficient
        zvýšila, uvidí to na výnose.
      </P>

      <H2 id="najemnik">Daň a nájomca</H2>
      <P>
        Častá otázka: môžem daň napísať nájomcovi do vyúčtovania služieb? <strong>Nemôžeš.</strong>{' '}
        Zálohy a vyúčtovanie sa týkajú len služieb spojených s užívaním bytu podľa zákona č. 67/2013
        Sb., teda tepla, vody, výťahu, upratovania, odpadu a podobne. Daň z nehnuteľných vecí medzi ne
        nepatrí, je to povinnosť vlastníka. To isté platí pre fond opráv spoločenstva vlastníkov (SVJ) alebo poistenie bytu.
      </P>
      <P>
        Čo môžeš, je <strong>započítať daň do nájomného</strong>. Keď nastavuješ{' '}
        <OdkazClanek slug="vyse-najemneho">výšku nájomného</OdkazClanek>, daň je jeden z nákladov,
        ktoré má nájomné pokryť. Dve veci však maj na pamäti:
      </P>
      <Seznam>
        <Polozka>
          Je to potom jednoducho nájomné. Platia preň{' '}
          <OdkazClanek slug="zvyseni-najmu">pravidlá pre zvyšovanie</OdkazClanek> a nemôžeš ho
          počas zmluvy zvýšiť len preto, že obec zvýšila koeficient.
        </Polozka>
        <Polozka>
          Keď nájomca „platí daň“, ide o tvoj príjem z nájmu a zdaniť ho musíš celý.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Obec zvýšila miestny koeficient a daň z tvojho bytu vzrástla z 800 na 2 400 Kč ročne.
          Je to 133 Kč mesačne navyše. Do bežiacej zmluvy to preniesť nemôžeš, ak ti to nedovolí
          inflačná doložka alebo zákonný postup zvýšenia nájomného. Pri novej zmluve alebo predĺžení
          to však do nájomného zahrnúť môžeš.
        </p>
      </Ramecek>

      <H2 id="vydaj">Daň ako výdavok v priznaní k dani z príjmov</H2>
      <P>
        Daň z nehnuteľných vecí za prenajímaný byt je výdavok na dosiahnutie príjmu z nájmu. Ako sa
        prejaví v priznaní k dani z príjmov, záleží na tom, aké výdavky uplatňuješ:
      </P>
      <Seznam>
        <Polozka>
          <strong>Skutočné výdavky:</strong> zaplatenú daň si zahrnieš medzi výdavky spolu
          s opravami, poistením, úrokmi z hypotéky alebo{' '}
          <OdkazHeslo slug="odpis">odpismi</OdkazHeslo>. Odlož si doklad o zaplatení.
          Pozri <OdkazHeslo slug="skutecne-vydaje">skutočné výdavky</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Výdavkový paušál 30 %:</strong> daň je v paušáli už „schovaná“ a zvlášť ju
          neodpočítavaš. Pozri <OdkazHeslo slug="vydajovy-pausal">výdavkový paušál</OdkazHeslo>.
        </Polozka>
      </Seznam>
      <P>
        Pri jednom byte je daň z nehnuteľných vecí v priznaní drobnosť. Pri viacerých bytoch a pri skutočných
        výdavkoch je však škoda o ňu prísť. Čo všetko sa dá odpočítať a ako sa rozhodnúť medzi
        paušálom a skutočnými výdavkami, je v článku{' '}
        <OdkazClanek slug="dane-z-pronajmu">dane z prenájmu</OdkazClanek>. Rýchle porovnanie
        spočíta <OdkazKalkulacka slug="dan-z-pronajmu">kalkulačka dane z prenájmu</OdkazKalkulacka>.
      </P>

      <Ramecek druh="housio">
        <p>
          V Housiu si zaplatenú daň z nehnuteľných vecí zapíšeš pri byte ako výdavok s kategóriou
          a dokladom. Na konci roka ju máš pohromade s ostatnými výdavkami v exporte do Excelu, ktorý
          je podkladom pre priznanie k dani z príjmov.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
