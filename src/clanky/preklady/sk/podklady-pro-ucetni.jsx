import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'podklady-pro-ucetni',
  nadpis: 'Podklady pre účtovníčku v Česku: ako odovzdať prenájmy za rok bez chaosu',
  perex: 'Príjmy po bytoch a mesiacoch, nájomné oddelene od záloh, výdavky s dokladmi, odpisy, úroky z hypotéky a spoluvlastnícke podiely. Čo účtovníčka k priznaniu z prenájmu potrebuje, ako to dať do jednej tabuľky a dokedy to poslať.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-potrebuje', nadpis: 'Čo účtovníčka potrebuje vedieť' },
    { id: 'prijmy', nadpis: 'Príjmy: nájomné zvlášť, zálohy zvlášť' },
    { id: 'vydaje', nadpis: 'Výdavky, odpisy a úroky' },
    { id: 'vlastnici', nadpis: 'Spoluvlastníci a manželia' },
    { id: 'tabulka', nadpis: 'Ako postaviť tabuľku' },
    { id: 'chyby', nadpis: 'Najčastejšie chyby' },
    { id: 'terminy', nadpis: 'Termíny a e-mail účtovníčke' },
  ],
  faq: [
    {
      otazka: 'Patria zálohy na služby do príjmov z prenájmu?',
      odpoved: 'Spravidla nie. Podľa výkladu českej Finančnej správy (Finanční správa, pokyn GFŘ D-59) sa zálohy, ktoré prenajímateľ len preposiela dodávateľom a po roku vyúčtuje so skutočnými nákladmi, do príjmov nezahŕňajú a náklady na tieto služby nie sú výdavkom. Iné je to pri paušále za služby bez vyúčtovania alebo pri službách, ktoré poskytuješ sám.',
    },
    {
      otazka: 'Dokedy musím dať účtovníčke podklady, keď priznanie podáva daňový poradca?',
      odpoved: 'Zákonná lehota je pri poradcovi šesť mesiacov po konci roka, za rok 2026 teda do 1. júla 2027. Priznanie však musí naozaj podať poradca, ktorého si splnomocnil. Termín na podklady si dohodni s ním, zvyčajne chce mať všetko najneskôr v máji.',
    },
    {
      otazka: 'Musí byť plná moc pre poradcu na finančnom úrade do 1. apríla?',
      odpoved: 'Od roku 2021 už nie. Predĺžená lehota platí, keď priznanie nepodáš v základnej lehote a následne ho podá poradca, ktorého si splnomocnil. Plnú moc však podpíš včas a nenechávaj to na poslednú chvíľu, poradca s ňou musí počítať.',
    },
    {
      otazka: 'Ako sa zdaňuje prenájom bytu, ktorý majú manželia v spoločnom imaní?',
      odpoved: 'Príjmy z nájmu zo spoločného imania manželov (společné jmění manželů) sa podľa § 9 ods. 2 českého zákona o daniach z príjmov zdaňujú len u jedného z nich. Manželia si vyberú, kto to bude, a ten uvedie celé príjmy aj výdavky. Pri podielovom spoluvlastníctve sa príjmy a výdavky delia podľa podielov.',
    },
    {
      otazka: 'Stačí účtovníčke poslať výpisy z banky?',
      odpoved: 'Ako doklad áno, ako podklad nie. Z výpisu nespozná, ktorá platba patrí ku ktorému bytu, koľko z nej je nájomné a koľko zálohy a či nejde o vrátenú kauciu. Účtovníčka to potom skladá sama a platíš jej za to.',
    },
  ],
  zdroje: [
    '§ 9 a § 12 českého zákona č. 586/1992 Sb., o daniach z príjmov',
    '§ 136 českého zákona č. 280/2009 Sb., Daňový poriadok',
    'pokyn GFŘ D-59 (výklad českého Generálneho finančného riaditeľstva k zálohám na služby pri nájme)',
  ],
}

export default function PodkladyProUcetni() {
  return (
    <>
      <Perex>
        Účtovníčka ti priznanie z prenájmu urobí za hodinu, alebo za tri. Rozdiel nie je v tom, aká je šikovná,
        ale v tom, čo jej pošleš. Krabica bločkov a výpis z účtu znamenajú, že bude dohľadávať, pýtať sa
        a účtovať si to. Tabuľka po bytoch a mesiacoch s priloženými dokladmi znamená, že len skontroluje
        a vyplní.
      </Perex>

      <Shrnuti>
        <li>Príjmy daj po bytoch a mesiacoch a nájomné oddeľ od záloh na služby.</li>
        <li>Výdavky s dokladmi, vstupnú cenu bytu kvôli odpisom a potvrdenie banky o úrokoch.</li>
        <li>Napíš, kto je vlastník a v akom podiele. Pri manželoch, kto z nich bude prenájom zdaňovať.</li>
        <li>S poradcom máš na priznanie za rok 2026 čas do 1. 7. 2027, podklady však chce skôr.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-potrebuje">Čo účtovníčka potrebuje vedieť</H2>
      <P>
        Príjmy z prenájmu bytu sú <OdkazHeslo slug="prijem-podle-paragrafu-9">príjmy podľa § 9</OdkazHeslo> českého
        zákona o daniach z príjmov. Účtovníčka z nich potrebuje spočítať čiastkový základ dane a na to musí poznať
        odpovede na pár otázok. Čím viac ich dostane rovno, tým menej sa bude pýtať:
      </P>
      <Seznam cislovany>
        <Polozka><strong>Ktoré byty</strong> si v roku prenajímal, odkedy a dokedy. Prázdne mesiace tiež.</Polozka>
        <Polozka><strong>Koľko ti skutočne prišlo</strong> na nájomnom, po bytoch a po mesiacoch.</Polozka>
        <Polozka><strong>Ako riešiš služby:</strong> zálohy s ročným vyúčtovaním, paušál, alebo si energie platí nájomca sám.</Polozka>
        <Polozka><strong>Aké výdavky</strong> máš a čím ich doložíš.</Polozka>
        <Polozka><strong>Kedy a za koľko</strong> si byt kúpil a či sa odpisuje. Pri novom byte kúpnu zmluvu.</Polozka>
        <Polozka><strong>Úroky z hypotéky</strong> na kúpu bytu, s potvrdením banky.</Polozka>
        <Polozka><strong>Kto je vlastník</strong> a či máš spoluvlastníka.</Polozka>
        <Polozka><strong>Čo sa zmenilo</strong> oproti minulému roku: nový byt, predaj, rekonštrukcia, nový nájomca.</Polozka>
      </Seznam>
      <P>
        Z toho účtovníčka rozhodne aj o tom, či sa ti tento rok viac oplatí 30 %
        <OdkazHeslo slug="vydajovy-pausal"> výdavkový paušál</OdkazHeslo>,
        alebo <OdkazHeslo slug="skutecne-vydaje">skutočné výdavky</OdkazHeslo>. Bez čísel to nevie ani ona.
      </P>

      <H2 id="prijmy">Príjmy: nájomné zvlášť, zálohy zvlášť</H2>
      <P>
        Zdaňuje sa to, čo ti v roku skutočne prišlo, nie to, čo ti nájomca dlhoval. Nájomné zaplatené
        v januári 2027 za december 2026 patrí do príjmov roka 2027. Účtovníčka preto potrebuje vidieť,
        kedy platba naozaj dorazila, nie len predpis.
      </P>
      <H3>Zálohy na služby</H3>
      <P>
        Tu vzniká najviac nejasností. Česká Finančná správa vo svojom výklade (pokyn GFŘ D-59) hovorí, že
        <OdkazHeslo slug="zalohy-na-sluzby"> zálohy na služby</OdkazHeslo>, ktoré vyberáš, platíš
        z nich dodávateľom a po roku ich vyúčtuješ so skutočnými nákladmi, do príjmov nezahŕňaš.
        Náklady na tieto služby potom nie sú ani tvojím výdavkom. Oboje ide mimo priznania.
      </P>
      <Seznam>
        <Polozka>
          <strong>Zálohy s ročným vyúčtovaním:</strong> do príjmov nepatria, ale účtovníčka chce vidieť,
          že ich máš oddelené od nájomného. Preplatok, ktorý nájomcovi vraciaš, a nedoplatok, ktorý
          dopláca, sa týkajú služieb, nie nájomného.
        </Polozka>
        <Polozka>
          <strong>Paušál za služby bez vyúčtovania:</strong> už nejde o zálohy. Zvyčajne sa berie ako
          súčasť príjmu a náklady na služby ako výdavok. Ako presne to u teba urobiť, rozhodne účtovníčka.
        </Polozka>
        <Polozka>
          <strong>Služby, ktoré poskytuješ sám</strong> (napríklad upratovanie alebo internet za cenu, ktorú
          si určuješ ty): podľa toho istého pokynu sú zálohy na ne tvojím príjmom.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Keď v tabuľke máš len „prišlo 18 500 Kč“, účtovníčka nevie, koľko z toho je nájomné. Pošli
          rozpis: nájomné 13 000 Kč, zálohy 5 500 Kč. Rozpis vyplýva z predpisu v zmluve alebo
          z <OdkazHeslo slug="evidencni-list">evidenčného listu</OdkazHeslo>.
        </p>
      </Ramecek>
      <H3>Čo do príjmov nepatrí</H3>
      <Seznam>
        <Polozka><strong>Kaucia.</strong> Je to vratná <OdkazHeslo slug="jistota">zábezpeka</OdkazHeslo> (jistota). Príjmom sa stane až časť, ktorú si oprávnene ponecháš, napríklad na dlžné nájomné.</Polozka>
        <Polozka><strong>Vrátené preplatky</strong> od spoločenstva vlastníkov (SVJ) alebo dodávateľov, ktoré patria nájomcovi.</Polozka>
        <Polozka><strong>Splátka dlhu z minulého roka</strong> do príjmov patrí, ale do roka, keď prišla. Napíš to k nej, nech účtovníčka nerieši, prečo ti v januári prišli dve platby.</Polozka>
      </Seznam>

      <H2 id="vydaje">Výdavky, odpisy a úroky</H2>
      <P>
        Ak uplatňuješ skutočné výdavky, výdavok bez dokladu nemáš. Pri každom potrebuje účtovníčka dátum,
        sumu, ku ktorému bytu patrí a čo to bolo. Typicky:
      </P>
      <Seznam>
        <Polozka>opravy a údržba s faktúrou alebo bločkom,</Polozka>
        <Polozka>poistenie bytu a zodpovednosti z vlastníctva,</Polozka>
        <Polozka>daň z nehnuteľných vecí,</Polozka>
        <Polozka>platby SVJ a odmena správcovi (ktoré z platieb SVJ sú výdavok, posúdi účtovníčka),</Polozka>
        <Polozka>revízie, inzercia, poplatky za vedenie účtu na nájom,</Polozka>
        <Polozka>vybavenie bytu (práčka, chladnička) s faktúrou.</Polozka>
      </Seznam>
      <P>
        Veľké stavebné úpravy sú osobitný prípad. Čo je
        <OdkazHeslo slug="technicke-zhodnoceni"> technické zhodnotenie</OdkazHeslo>, nejde do výdavkov
        naraz, ale zvyšuje vstupnú cenu a odpisuje sa. Kde je hranica medzi opravou a zhodnotením,
        nechaj posúdiť účtovníčku. Pošli jej preto faktúru celú, nie len súčet.
      </P>
      <H3>Odpisy</H3>
      <P>
        <OdkazHeslo slug="odpis">Odpis</OdkazHeslo> býva najväčší výdavok, a paušál ho nezohľadňuje.
        Účtovníčka potrebuje vstupnú cenu bytu: kúpnu zmluvu, náklady spojené s obstaraním a doklady
        k neskoršiemu technickému zhodnoteniu. V ďalších rokoch už len informáciu, že sa nič nezmenilo,
        a minuloročnú zostatkovú cenu. Ak prenajímaš prvý rok, napíš, odkedy. Ak si byt mal
        skôr, než si ho začal prenajímať, upozorni ju na to, vstupná cena sa potom určuje inak.
        Odhad si urobíš v <OdkazKalkulacka slug="odpisy-nemovitosti">kalkulačke odpisov</OdkazKalkulacka>.
      </P>
      <H3>Úroky z hypotéky</H3>
      <P>
        Výdavkom sú len úroky z úveru na kúpu prenajímaného bytu, nie splátka istiny. Banka
        vystavuje potvrdenie o zaplatených úrokoch za kalendárny rok, zvyčajne začiatkom roka
        a často len v internetbankingu. Stiahni ho a prilož. Keď jedna hypotéka financovala
        dva byty alebo aj vlastné bývanie, napíš to, úroky sa potom musia rozdeliť.
      </P>

      <H2 id="vlastnici">Spoluvlastníci a manželia</H2>
      <P>
        Kto je vlastníkom, mení, kto zdaňuje a koľko. Napíš to účtovníčke hneď v prvej vete, nie až
        keď sa opýta.
      </P>
      <Tabulka
        hlavicka={['Situácia', 'Kto zdaňuje', 'Čo účtovníčka potrebuje']}
        radky={[
          ['Byt v spoločnom imaní manželov', 'len jeden z manželov, celé príjmy aj výdavky', 'kto z vás to bude'],
          ['Podielové spoluvlastníctvo (napríklad súrodenci)', 'každý svoj podiel', 'veľkosť podielov a či sa príjmy a výdavky delia podľa nich'],
          ['Byt vlastníš sám', 'ty', 'nič navyše'],
        ]}
      />
      <P>
        Pri manželoch to hovorí <Zakon>§ 9 ods. 2 ZDP</Zakon>: príjmy z nájmu zo spoločného imania sa zdaňujú
        len u jedného z nich. Pri spoluvlastníkoch platí <Zakon>§ 12 ods. 2 ZDP</Zakon>: ak si príjmy
        a výdavky nerozdelia podľa spoluvlastníckych podielov, môžu uplatniť len preukázané výdavky, nie
        paušál. Keď teda brat inkasuje celé nájomné a ty platíš opravy, povedz to účtovníčke vopred.
      </P>

      <H2 id="tabulka">Ako postaviť tabuľku</H2>
      <P>
        Najlepšie funguje jeden zošit s tromi hárkami. Nemusí byť pekný, musí byť úplný.
      </P>
      <H3>Hárok 1: príjmy</H3>
      <Tabulka
        hlavicka={['Byt', 'Mesiac', 'Deň platby', 'Nájomné', 'Zálohy na služby', 'Poznámka']}
        radky={[
          ['2+kk Brno', 'január 2026', '3. 1.', '13 000', '5 500', ''],
          ['2+kk Brno', 'február 2026', '4. 2.', '13 000', '5 500', ''],
          ['2+kk Brno', 'január 2026', '8. 1.', '13 000', '5 500', 'doplatok za december 2025, patrí do príjmov 2026'],
          ['1+kk Praha', 'marec 2026', '5. 3.', '11 500', '3 000', 'prvý mesiac nájmu'],
        ]}
      />
      <H3>Hárok 2: výdavky</H3>
      <Tabulka
        hlavicka={['Byt', 'Dátum', 'Dodávateľ', 'Čo', 'Kategória', 'Suma', 'Doklad']}
        radky={[
          ['2+kk Brno', '14. 3. 2026', 'inštalatér', 'výmena batérie', 'oprava', '2 800', 'F2026-031.pdf'],
          ['2+kk Brno', '20. 5. 2026', 'finančný úrad', 'daň z nehnuteľných vecí', 'daň', '1 940', 'výpis'],
          ['1+kk Praha', '1. 6. 2026', 'poisťovňa', 'poistenie bytu', 'poistenie', '3 200', 'poistka.pdf'],
        ]}
      />
      <H3>Hárok 3: raz za život</H3>
      <P>
        Vstupná cena a dátum zaradenia každého bytu, zostatková cena z minulého roka, hypotéka a podiely
        vlastníkov. Tento hárok sa mení zriedka, ale účtovníčka ho potrebuje vidieť zakaždým.
      </P>
      <Ramecek druh="priklad">
        <p>
          Doklady pomenuj tak, aby sa dali nájsť podľa tabuľky: <em>2026-03-14 Brno instalater 2800.pdf</em>.
          Účtovníčka potom nemusí otvárať dvadsať súborov s názvom <em>scan0001.pdf</em>, aby našla jednu faktúru.
        </p>
      </Ramecek>

      <H2 id="chyby">Najčastejšie chyby</H2>
      <Seznam cislovany>
        <Polozka><strong>Nájomné a zálohy v jednom čísle.</strong> Účtovníčka potom buď odhaduje, alebo zdaní aj zálohy.</Polozka>
        <Polozka><strong>Predpis namiesto skutočných platieb.</strong> Nájomca, ktorý tri mesiace neplatil, ti nájomné nepriniesol a nezdaňuje sa.</Polozka>
        <Polozka><strong>Kaucia v príjmoch.</strong> Prijatá zábezpeka nie je príjem, vrátená nie je výdavok.</Polozka>
        <Polozka><strong>Celá splátka hypotéky ako výdavok.</strong> Výdavkom je len úrok.</Polozka>
        <Polozka><strong>Súkromné nákupy medzi výdavkami.</strong> Chladnička do vlastnej kuchyne nejde do výdavkov len preto, že je na tej istej faktúre.</Polozka>
        <Polozka><strong>Chýbajúce zmeny.</strong> Predaný byt, nový nájomca alebo rekonštrukcia, o ktorých sa účtovníčka dozvie až v júni.</Polozka>
        <Polozka><strong>Podklady na poslednú chvíľu.</strong> Poradca má lehotu do júla, ale termín si určuje sám a v júni už nových klientov neberie.</Polozka>
      </Seznam>

      <H2 id="terminy">Termíny a e-mail účtovníčke</H2>
      <P>
        Priznanie za rok 2026 sa podáva do 1. 4. 2027 papierovo a do 3. 5. 2027 elektronicky. Keď ho
        podáva daňový poradca, predlžuje sa lehota podľa <Zakon>§ 136 ods. 2 českého daňového poriadku</Zakon> na
        šesť mesiacov po konci roka, teda do 1. 7. 2027.
      </P>
      <Seznam>
        <Polozka>
          <strong>Musí ho podať poradca.</strong> Predĺžená lehota platí len pre priznanie, ktoré
          podá poradca, ktorého si splnomocnil. Poradcom sa tu myslí daňový poradca alebo advokát. Účtovníčka bez tohto oprávnenia ti ju nezabezpečí.
          Keď ti priznanie len niekto pripraví a podáš ho sám, máš lehotu 1. 4., prípadne 3. 5. elektronicky.
        </Polozka>
        <Polozka>
          <strong>Plná moc už nemusí byť na úrade do 1. apríla.</strong> Toto pravidlo platilo do roku
          2020. Dnes stačí, že priznanie nepodáš v základnej lehote a podá ho poradca. Plnú moc napriek tomu
          podpíš na jar, nech s tebou poradca počíta.
        </Polozka>
        <Polozka>
          <strong>Podklady posielaj skôr než v júni.</strong> Rozumný termín je marec až apríl.
          Na vyúčtovanie služieb od SVJ nečakaj. Zálohy, ktoré nájomcom vyúčtovávaš, do priznania aj tak nevstupujú.
        </Polozka>
      </Seznam>
      <P>
        Lehoty si pre istotu over v daňovom kalendári českej Finančnej správy. Kedy čo prichádza na prelome
        roka, je v článku o <OdkazClanek slug="uzaverka-roku-pronajimatele">uzávierke roka
        prenajímateľa</OdkazClanek>, výpočet paušálu oproti skutočným výdavkom v článku
        o <OdkazClanek slug="dane-z-pronajmu">daniach z prenájmu</OdkazClanek> a v
        <OdkazKalkulacka slug="dan-z-pronajmu"> kalkulačke dane z prenájmu</OdkazKalkulacka>.
        Ktoré výdavky si môžeš odpočítať, rozoberá článok
        o <OdkazClanek slug="vydaje-z-pronajmu">skutočných výdavkoch</OdkazClanek>, ako nastaviť
        zálohy na ďalší rok článok o <OdkazClanek slug="zalohy-na-sluzby">zálohách na služby</OdkazClanek>.
      </P>
      <Ramecek druh="vzor">
        <p>
          <strong>Predmet:</strong> Podklady k priznaniu 2026 – prenájom bytov
        </p>
        <p>
          Dobrý deň, posielam podklady k príjmom z nájmu za rok 2026. V prílohe je tabuľka s tromi
          hárkami (príjmy po bytoch a mesiacoch, výdavky s odkazom na doklady, vstupné ceny a hypotéka),
          priečinok s dokladmi a potvrdenie banky o úrokoch.
        </p>
        <p>
          Prenajímam dva byty: 2+kk Brno celý rok, 1+kk Praha od 1. 3. 2026 (kúpený vo februári, kúpna
          zmluva v prílohe). Pri oboch vyberám zálohy na služby a vyúčtovávam ich, v tabuľke sú
          oddelene od nájomného. Byt v Brne máme so ženou v spoločnom imaní, zdaňovať ho budem ja.
          Iné zmeny oproti minulému roku nie sú.
        </p>
        <p>
          Prosím o porovnanie paušálu a skutočných výdavkov. Plnú moc posielam podpísanú. Keby
          niečo chýbalo, dajte vedieť. Ďakujem.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Housio pri každom byte vedie mesačné platby s predpisom, kde je nájomné a zálohy zvlášť,
          a výdavky s faktúrou, dodávateľom a kategóriou. Export do Excelu dá platby, výdavky, zmluvy,
          nájomcov a poistenie do samostatných hárkov, za celé portfólio alebo za jeden byt.
          Tabuľku pre účtovníčku tak nemusíš skladať ručne.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
