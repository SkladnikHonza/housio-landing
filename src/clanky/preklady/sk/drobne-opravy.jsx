import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'drobne-opravy',
  nadpis: 'Drobné opravy v nájme v Česku od roku 2026: nové limity a čo platí nájomca',
  perex: 'Od januára 2026 platí nájomca drobné opravy do 1 500 Kč a ročne najviac 150 Kč za meter štvorcový bytu. Čo sa za drobnú opravu počíta, ako strážiť ročný strop a kedy už platíš ty.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'zmena', nadpis: 'Čo sa od 1. 1. 2026 zmenilo' },
    { id: 'udrzba', nadpis: 'Bežná údržba: vždy nájomca' },
    { id: 'vycet', nadpis: 'Drobné opravy podľa výpočtu' },
    { id: 'castka', nadpis: 'Drobné opravy podľa sumy' },
    { id: 'strop', nadpis: 'Ročný strop a ako ho počítať' },
    { id: 'smlouva', nadpis: 'Čo s tým v zmluve' },
    { id: 'pronajimatel', nadpis: 'Čo zostáva na tebe' },
  ],
  faq: [
    {
      otazka: 'Aký je od roku 2026 limit drobnej opravy?',
      odpoved: 'Oprava, ktorú nariadenie výslovne nevymenúva, je drobná, keď náklad na ňu nepresiahne 1 500 Kč. Do roku 2025 to bolo 1 000 Kč. Súvisiace opravy tej istej veci, ktoré na seba časovo nadväzujú, sa sčítavajú.',
    },
    {
      otazka: 'Aký je ročný limit drobných opráv na byt?',
      odpoved: 'Najviac 150 Kč za meter štvorcový podlahovej plochy za kalendárny rok, predtým 100 Kč. Pri byte so 60 m² je to 9 000 Kč ročne. Čo je nad strop, už drobnou opravou nie je a platí to prenajímateľ.',
    },
    {
      otazka: 'Platí nájomca aj dopravu opravára?',
      odpoved: 'Áno. Náklady na dopravu sa do limitu nezapočítavajú a nájomca ich platí navyše. Od roku 2026 to nariadenie výslovne hovorí aj pri ročnom strope.',
    },
    {
      otazka: 'Platia nové limity aj pre zmluvy uzavreté pred rokom 2026?',
      odpoved: 'Ak zmluva odkazuje na nariadenie vlády, platia nové limity automaticky. Ak je v nej napísaná pevná suma, napríklad „drobné opravy do 1 000 Kč“, je sporné, či platí ďalej tá. Novela prechodné ustanovenia nemá, a tak sa oplatí to dodatkom vyjasniť.',
    },
    {
      otazka: 'Kto platí opravu radiátora alebo rozvodov kúrenia?',
      odpoved: 'Prenajímateľ. Nariadenie opravy radiátorov a rozvodov ústredného kúrenia výslovne z drobných opráv vyníma, takže ich nájomca neplatí bez ohľadu na sumu.',
    },
  ],
  zdroje: [
    '§ 2257 českého Občianskeho zákonníka',
    'nariadenie vlády č. 308/2015 Sb. (české), v znení nariadenia č. 493/2025 Sb. (účinné od 1. 1. 2026)',
  ],
}

export default function DrobneOpravy() {
  return (
    <>
      <Perex>
        Kvapká batéria, nejde zásuvka, rozbila sa kľučka. Kto to zaplatí? Pri nájme bytu to nerieši
        dohoda pri káve, ale české nariadenie vlády — a to sa od 1. januára 2026 prvýkrát po desiatich rokoch
        zmenilo. Limity vzrástli o polovicu, a kto má v zmluve napísané staré sumy, mal by spozornieť.
      </Perex>

      <Shrnuti>
        <li>Drobnou opravou je od roku 2026 každá oprava do 1 500 Kč a k tomu vymenované opravy bez ohľadu na cenu.</li>
        <li>Ročne platí nájomca drobné opravy najviac do 150 Kč za m² bytu. Čo je nad, platíš ty.</li>
        <li>Dopravu opravára platí nájomca navyše a do limitu sa nepočíta.</li>
        <li>V zmluve odkazuj na nariadenie v platnom znení, nie na pevnú sumu.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="zmena">Čo sa od 1. 1. 2026 zmenilo</H2>
      <Tabulka
        hlavicka={['', 'Do konca roka 2025', 'Od 1. 1. 2026']}
        radky={[
          ['Limit jednej opravy', '1 000 Kč', '1 500 Kč'],
          ['Ročný strop na byt', '100 Kč/m²', '150 Kč/m²'],
          ['Byt 50 m² — ročný strop', '5 000 Kč', '7 500 Kč'],
          ['Doprava opravára', 'nájomca, mimo limitu', 'nájomca, mimo limitu (novo výslovne aj pri strope)'],
        ]}
      />
      <P>
        Novela má číslo 493/2025 Sb. a mení pôvodné nariadenie č. 308/2015 Sb. Výpočet drobných opráv
        zostal rovnaký. Zmenili sa len sumy a pár formulácií. Prechodné ustanovenia novela nemá,
        nové limity teda platia od januára pre všetky opravy.
      </P>

      <H2 id="udrzba">Bežná údržba: vždy nájomca</H2>
      <P>
        Skôr ako sa dostaneš k opravám, pamätaj, že bežnú údržbu platí nájomca vždy a bez limitu.
        Patrí sem maľovanie, oprava omietok, tapetovanie, čistenie podláh a obkladov, čistenie
        upchatých odpadov až k zvislým rozvodom, kontrola hlásiča dymu vrátane výmeny batérie
        alebo pravidelné čistenie sporáka, digestora či kotla.
      </P>
      <Ramecek druh="priklad">
        <p>
          Nájomca sa sťahuje po štyroch rokoch a steny sú zašlé. Maľovanie je bežná údržba,
          ale zašlá maľba po rokoch je zároveň <OdkazHeslo slug="bezne-opotrebeni">bežné
          opotrebenie</OdkazHeslo>, ktoré z kaucie strhnúť nemôžeš. Strhnúť sa dá až poškodenie nad
          bežné užívanie: diery po desiatkach hmoždiniek, čmáranice, pleseň zo zanedbaného vetrania.
        </p>
      </Ramecek>

      <H2 id="vycet">Drobné opravy podľa výpočtu</H2>
      <P>
        Tieto opravy platí nájomca <strong>bez ohľadu na to, koľko stoja</strong>. Musia sa však
        zmestiť do ročného stropu. Výpočet je v § 4 nariadenia, skrátene:
      </P>
      <Seznam>
        <Polozka><strong>Podlahy:</strong> opravy vrchných vrstiev a podlahových krytín, výmena prahov a líšt.</Polozka>
        <Polozka><strong>Dvere a okná:</strong> jednotlivé časti, kovanie, kľučky, zámky vrátane elektronického otvárania, rolety a žalúzie vnútri bytu.</Polozka>
        <Polozka><strong>Elektro:</strong> vypínače, zásuvky, ističe, zvončeky, domáce telefóny, dátové a TV zásuvky, žiarovky a zdroje svetla.</Polozka>
        <Polozka><strong>Voda a plyn:</strong> uzatváracie ventily a armatúry (okrem hlavného uzáveru bytu), sifóny, lapače tuku.</Polozka>
        <Polozka><strong>Meradlá:</strong> opravy a overenie bytových vodomerov a meračov tepla, hlásičov dymu a termostatov.</Polozka>
        <Polozka><strong>Kuchyňa a kúpeľňa:</strong> batérie, sprchy, ohrievače vody, umývadlá, vane, drezy, splachovače, sporáky, rúry, digestory, kuchynská linka a vstavané skrine.</Polozka>
        <Polozka><strong>Kúrenie v byte:</strong> pece, etážové kotly, dymovody, regulačné armatúry a termostaty etážového kúrenia.</Polozka>
        <Polozka><strong>Drobné súčiastky</strong> všetkých vecí z posledných dvoch bodov.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Radiátory a rozvody ústredného kúrenia drobnou opravou nie sú</strong>, ani keď
          stoja pár stoviek. Platí ich vždy prenajímateľ, prípadne spoločenstvo vlastníkov jednotiek (SVJ).
        </p>
      </Ramecek>

      <H2 id="castka">Drobné opravy podľa sumy</H2>
      <P>
        Všetko, čo vo výpočte nie je, je drobná oprava vtedy, keď náklad nepresiahne 1 500 Kč.
        Pozor na dve pravidlá:
      </P>
      <Seznam>
        <Polozka>
          <strong>Súvisiace opravy sa sčítavajú.</strong> Keď sa tá istá vec opravuje viackrát po sebe
          a opravy spolu súvisia, rozhoduje ich súčet. Nedá sa teda rozdeliť opravu za 2 400 Kč
          na dve faktúry po 1 200 Kč.
        </Polozka>
        <Polozka>
          <strong>Doprava sa nepočíta.</strong> Oprava za 1 400 Kč plus 500 Kč za výjazd je stále
          drobná oprava. Výjazd zaplatí nájomca navyše.
        </Polozka>
      </Seznam>
      <H3>Príklad</H3>
      <Ramecek druh="priklad">
        <p>
          Umývačka riadu v byte 55 m² prestane čerpať. Umývačka vo výpočte § 4 nie je, rozhoduje teda suma.
          Výmena čerpadla stojí 1 300 Kč a výjazd 450 Kč. Je to drobná oprava a nájomca zaplatí
          1 750 Kč. Keby oprava stála 1 900 Kč, platíš ju celú ty. Nedelí sa na 1 500 Kč pre
          nájomcu a zvyšok pre teba.
        </p>
      </Ramecek>

      <H2 id="strop">Ročný strop a ako ho počítať</H2>
      <P>
        Súčet všetkých drobných opráv za kalendárny rok nesmie presiahnuť 150 Kč na meter štvorcový
        podlahovej plochy. Čo je nad strop, už drobnou opravou nie je a platí to prenajímateľ.
      </P>
      <Zakon>
        Do podlahovej plochy sa počíta byt aj priestory, ktoré užíva len nájomca, napríklad pivnica.
        Pivnice, ktoré nie sú miestnosťou, a balkóny, loggie a terasy sa počítajú len polovicou.
      </Zakon>
      <Tabulka
        hlavicka={['Byt', 'Započítateľná plocha', 'Ročný strop 2026']}
        radky={[
          ['1+kk, 30 m²', '30 m²', '4 500 Kč'],
          ['2+1, 55 m² + balkón 6 m²', '58 m²', '8 700 Kč'],
          ['3+1, 75 m² + pivnica 4 m² (nie je miestnosť)', '77 m²', '11 550 Kč'],
        ]}
      />
      <P>
        V praxi sa strop prekročí málokedy. Keď však nájomca hlási tretiu opravu za rok, oplatí
        sa mať poruke, koľko už tento rok zaplatil. Inak skončíš v spore, kde ani jeden nemá čísla.
      </P>

      <H2 id="smlouva">Čo s tým v zmluve</H2>
      <Seznam>
        <Polozka>
          <strong>Odkazuj na nariadenie „v platnom znení“.</strong> Limity sa potom samy posunú
          s každou novelou a zmluvu nemusíš meniť.
        </Polozka>
        <Polozka>
          <strong>Pevná suma v starej zmluve je riziko.</strong> Keď máš napísané „drobné opravy
          do 1 000 Kč“, je sporné, či neplatí ďalej tá. Novela to nerieši. Bezpečnejší je
          <OdkazClanek slug="dodatek-ke-smlouve"> dodatok</OdkazClanek> s odkazom na nariadenie.
        </Polozka>
        <Polozka>
          <strong>Na nájomcu neprenesieš viac, než dovoľuje zákon.</strong> Dohoda, že nájomca
          platí všetky opravy do 5 000 Kč, je v jeho neprospech a nepoužije sa.
        </Polozka>
        <Polozka>
          <strong>Dohodni sa, ako sa opravy hlásia.</strong> Nájomca má povinnosť oznámiť vadu bez
          zbytočného odkladu. Zmluva môže povedať kam a ako, napríklad e-mailom s fotkou.
        </Polozka>
      </Seznam>
      <P>
        Kompletný zoznam toho, čo do zmluvy patrí, je v článku
        o <OdkazClanek slug="najemni-smlouva">nájomnej zmluve</OdkazClanek>.
      </P>

      <H2 id="pronajimatel">Čo zostáva na tebe</H2>
      <Seznam>
        <Polozka>opravy nad 1 500 Kč, ktoré nie sú vo výpočte,</Polozka>
        <Polozka>všetko nad ročný strop,</Polozka>
        <Polozka>radiátory a rozvody ústredného kúrenia,</Polozka>
        <Polozka>výmeny vecí na konci životnosti, napríklad starého bojlera alebo chladničky,</Polozka>
        <Polozka>
          <OdkazClanek slug="povinne-revize">povinné revízie</OdkazClanek> plynu, elektroinštalácie
          a spalinových ciest.
        </Polozka>
      </Seznam>
      <P>
        Opravy, ktoré platíš ty, sú pri prenájme daňovo uznateľný výdavok, ak uplatňuješ skutočné
        výdavky. Faktúry si preto odkladaj. Viac v článku
        o <OdkazClanek slug="dane-z-pronajmu">daniach z prenájmu</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          V Housiu si ku každému bytu zapisuješ výdavky vrátane opráv s faktúrou. Na konci roka vidíš,
          čo išlo na teba a čo na nájomcu, a podklady pre priznanie vyjdú jedným exportom.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
