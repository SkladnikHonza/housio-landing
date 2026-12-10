import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'uzaverka-roku-pronajimatele',
  nadpis: 'Uzávierka roka prenajímateľa v Česku: čo urobiť v decembri a januári (2026/2027)',
  perex: 'Odpočty meradiel k 31. decembru, inflácia a zvýšenie nájomného, daň z nehnuteľných vecí, podklady pre daňové priznanie a vyúčtovanie služieb do konca apríla. Všetky termíny prelomu roka na jednom mieste.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 7,
  sekce: [
    { id: 'terminy', nadpis: 'Termíny na prvý polrok 2027' },
    { id: 'prosinec', nadpis: 'Do 31. decembra' },
    { id: 'leden', nadpis: 'V januári' },
    { id: 'jaro', nadpis: 'Február až apríl' },
    { id: 'plan', nadpis: 'Naplánuj si rok 2027' },
  ],
  faq: [
    {
      otazka: 'Dokedy musím nájomcovi doručiť vyúčtovanie služieb za rok 2026?',
      odpoved: 'Najneskôr do štyroch mesiacov od konca zúčtovacieho obdobia. Keď je zúčtovacím obdobím kalendárny rok, je to do 30. apríla 2027. Preplatok alebo nedoplatok sa potom vyrovná do štyroch mesiacov od doručenia vyúčtovania.',
    },
    {
      otazka: 'Kedy sa podáva daňové priznanie za rok 2026?',
      odpoved: 'Papierovo do 1. apríla 2027, elektronicky do 3. mája 2027 (1. mája je sobota a sviatok, 2. mája nedeľa) a s daňovým poradcom do 1. júla 2027. Termín si pre istotu over v daňovom kalendári českej Finančnej správy (Finanční správa).',
    },
    {
      otazka: 'Musím každý rok podávať priznanie k dani z nehnuteľných vecí?',
      odpoved: 'Nie, len keď sa niečo zmenilo, typicky po kúpe alebo predaji bytu. Za rok 2027 je lehota 1. februára 2027, pretože 31. január pripadá na nedeľu. Daň je splatná do 31. mája 2027.',
    },
    {
      otazka: 'Kedy môžem zvýšiť nájomné o infláciu za rok 2026?',
      odpoved: 'Podľa inflačnej doložky v zmluve, len čo Český štatistický úrad (ČSÚ) v januári 2027 zverejní priemernú ročnú mieru inflácie za rok 2026, a od dátumu, ktorý doložka určuje. Bez doložky platí zákonný postup s návrhom nájomcovi a stropom 20 % za tri roky.',
    },
  ],
  zdroje: [
    'zákon č. 67/2013 Sb., § 7 a § 8',
    '§ 136 a § 33 zákona č. 280/2009 Sb., daňový poriadok (daňový řád)',
    'zákon č. 338/1992 Sb. o dani z nehnuteľných vecí',
    '§ 2248 a § 2249 českého Občianskeho zákonníka',
  ],
}

export default function UzaverkaRokuPronajimatele() {
  return (
    <>
      <Perex>
        Prelom roka je pre prenajímateľa najhustejšie obdobie. Počas štyroch mesiacov sa stretnú odpočty,
        inflácia, dve dane a vyúčtovanie služieb. Nič z toho nie je zložité, len sa to nesmie prešvihnúť.
        Tu je všetko v poradí, v akom to príde.
      </Perex>

      <Shrnuti>
        <li>31. 12.: odpočty meradiel a uzavretý prehľad príjmov a výdavkov za rok 2026.</li>
        <li>Január: inflácia za rok 2026, oznámenie o zvýšení nájomného, priznanie k dani z nehnuteľných vecí do 1. 2.</li>
        <li>1. 4. papierovo, 3. 5. elektronicky: priznanie k dani z príjmov za rok 2026.</li>
        <li>30. 4.: vyúčtovanie služieb za rok 2026 doručené nájomcom.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="terminy">Termíny na prvý polrok 2027</H2>
      <Tabulka
        hlavicka={['Termín', 'Čo', 'Koho sa to týka']}
        radky={[
          ['31. 12. 2026', 'odpočty vodomerov a meračov tepla', 'kto vyúčtováva služby za kalendárny rok'],
          ['polovica januára', 'ČSÚ zverejní priemernú infláciu za rok 2026', 'kto má inflačnú doložku'],
          ['1. 2. 2027', 'priznanie k dani z nehnuteľných vecí', 'len kto v roku 2026 kúpil, predal alebo prestaval'],
          ['1. 4. 2027', 'priznanie k dani z príjmov papierovo', 'prenajímatelia nad hranicou pre priznanie'],
          ['30. 4. 2027', 'doručiť vyúčtovanie služieb za rok 2026', 'kto vyberá zálohy na služby'],
          ['3. 5. 2027', 'priznanie k dani z príjmov elektronicky', 'kto podáva cez dátovú schránku alebo portál'],
          ['31. 5. 2027', 'splatnosť dane z nehnuteľných vecí', 'všetci vlastníci'],
          ['1. 7. 2027', 'priznanie s daňovým poradcom', 'kto podáva cez daňového poradcu alebo advokáta'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Keď koniec lehoty pripadne na víkend alebo sviatok, posúva sa na najbližší pracovný deň. Preto
          tento rok 1. februára namiesto 31. januára a 3. mája namiesto 1. mája. Termíny si pre istotu over
          v daňovom kalendári Finančnej správy.
        </p>
      </Ramecek>

      <H2 id="prosinec">Do 31. decembra</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Odpočty meradiel.</strong> Keď vyúčtovávaš služby za kalendárny rok, odpočítaj
          vodomery a merače tepla k 31. 12. a odfoť ich aj s dátumom. Fotka ušetrí spor o každý kubík.
          Viac v hesle <OdkazHeslo slug="odecet-meridel">odpočet meradiel</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Skontroluj platby za celý rok.</strong> Každý mesiac pri každom byte: predpis oproti
          tomu, čo prišlo. Nedoplatok z marca sa v apríli vymáha ľahko, v januári budúceho roka už horšie.
        </Polozka>
        <Polozka>
          <strong>Pozbieraj doklady o výdavkoch.</strong> Faktúry za opravy, poistenie, fond opráv,
          úroky z hypotéky. Ak uplatňuješ skutočné výdavky, bez dokladu výdavok nemáš. Čo všetko sa počíta, je
          v článku o <OdkazClanek slug="vydaje-z-pronajmu">skutočných výdavkoch</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Drobné opravy.</strong> Ročný strop sa počíta za kalendárny rok. Od januára začína
          nájomcovi znova od nuly. Limity od roku 2026 sú v článku
          o <OdkazClanek slug="drobne-opravy">drobných opravách</OdkazClanek>.
        </Polozka>
      </Seznam>

      <H2 id="leden">V januári</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Inflácia a zvýšenie nájomného.</strong> Ak máš v zmluve
          <OdkazHeslo slug="inflacni-dolozka"> inflačnú doložku</OdkazHeslo>, počkaj na priemernú
          ročnú mieru inflácie, ktorú ČSÚ zverejňuje v polovici januára. Potom nájomcovi písomne oznám
          novú výšku a dátum, odkedy platí, presne podľa doložky. Bez doložky platí zákonný postup.
          Oboje rozoberám v článku <OdkazClanek slug="zvyseni-najmu">o zvýšení nájmu</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Daň z nehnuteľných vecí.</strong> Priznanie podávaš len pri zmene, napríklad keď
          si v roku 2026 kúpil byt. Lehota je 1. 2. 2027. Ak sa nič nezmenilo, nepodávaš nič
          a len zaplatíš do 31. 5. Obce môžu meniť miestny koeficient, takže sa suma môže
          zmeniť, aj keď si nič nepodával. Viac v článku
          o <OdkazClanek slug="dan-z-nemovitych-veci">dani z nehnuteľných vecí</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Zálohy na služby na rok 2027.</strong> Od januára sa menia ceny energií. Keď vieš,
          že zálohy nebudú stačiť, uprav ich hneď, nie až po vyúčtovaní. Ako novú zálohu spočítať
          a oznámiť, je v článku o <OdkazClanek slug="zalohy-na-sluzby">zálohách na služby</OdkazClanek>.
        </Polozka>
      </Seznam>

      <H2 id="jaro">Február až apríl</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Priznanie k dani z príjmov za rok 2026.</strong> Rozhodni sa medzi 30 % paušálom
          a skutočnými výdavkami, spočítaj príjmy po bytoch a podaj priznanie do 1. 4., elektronicky
          do 3. 5. Postup je v článku o <OdkazClanek slug="dane-z-pronajmu">daniach
          z prenájmu</OdkazClanek>, čo odovzdať účtovníčke, v článku
          o <OdkazClanek slug="podklady-pro-ucetni">podkladoch pre účtovníčku</OdkazClanek> a spočítať si to môžeš
          v <OdkazKalkulacka slug="dan-z-pronajmu">kalkulačke dane z prenájmu</OdkazKalkulacka>.
        </Polozka>
        <Polozka>
          <strong>Vyúčtovanie služieb do 30. 4.</strong> Skutočné náklady oproti zálohám, rozpočítané
          podľa meradiel. Nájomca má 30 dní na námietky a preplatok alebo nedoplatok sa vyrovná
          do štyroch mesiacov od doručenia. Pomôže
          <OdkazKalkulacka slug="vyuctovani-sluzeb"> kalkulačka vyúčtovania</OdkazKalkulacka>.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Vyúčtovanie od SVJ ti často príde až v marci alebo apríli. Nečakaj s nájomcami na posledný
          deň. Lehota 30. 4. platí pre teba, aj keď ti správca domu poslal podklady neskoro.
        </p>
      </Ramecek>

      <H2 id="plan">Naplánuj si rok 2027</H2>
      <Seznam>
        <Polozka>
          <strong>Revízie:</strong> spočítaj, ktoré vypršia v roku 2027, a objednaj technika aspoň
          dva mesiace vopred. Prehľad je v článku
          o <OdkazClanek slug="povinne-revize">povinných revíziách</OdkazClanek>.
        </Polozka>
        <Polozka><strong>Konce zmlúv na dobu určitú:</strong> pri každej si poznač, kedy sa rozhodneš o predĺžení. Tri mesiace mlčania po konci znamenajú obnovenie nájmu.</Polozka>
        <Polozka><strong>Výročie poistenia:</strong> poistku bytu alebo zodpovednosti obvykle zmeníš alebo vypovieš k výročiu. Čo má prenajímateľ poistiť, je v článku o <OdkazClanek slug="pojisteni-pronajimaneho-bytu">poistení prenajímaného bytu</OdkazClanek>.</Polozka>
        <Polozka><strong>Kaucie:</strong> skontroluj, že máš pri každej zmluve zapísanú výšku a dátum prijatia.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio drží pri každom byte predpisy, platby, výdavky, revízie, poistenie a konce zmlúv.
          Na prelome roka tak nemusíš nič zbierať: prehľad za rok aj podklady pre účtovníčku stiahneš
          jedným exportom. Na končiace zmluvy a nezaplatený nájom ťa Housio upozorní e-mailom.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
