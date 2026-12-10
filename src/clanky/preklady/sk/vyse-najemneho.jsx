import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vyse-najemneho',
  nadpis: 'Ako stanoviť výšku nájomného v Česku, aby byt nestál prázdny ani nezarábal málo',
  perex: 'Kde zistiť, čo sa v okolí platí, ako sa od ponukových cien dostať k reálnym, čo urobí s výnosom jeden mesiac prázdna a prečo sa najvyšší nájom nemusí oplatiť.',
  tema: 'najemne',
  datum: '2026-10-05',
  minut: 8,
  sekce: [
    { id: 'zdroje', nadpis: 'Kde zistiť, čo sa v okolí platí' },
    { id: 'srovnani', nadpis: 'Ako porovnávať, aby to dávalo zmysel' },
    { id: 'vynos', nadpis: 'Spočítaj si výnos, nie len nájom' },
    { id: 'prazdno', nadpis: 'Jeden mesiac prázdna stojí viac, než si myslíš' },
    { id: 'rozhodnuti', nadpis: 'Koľko si teda pýtať' },
  ],
  faq: [
    {
      otazka: 'Kde zistím obvyklé nájomné v mojej lokalite?',
      odpoved: 'Najbližšie k realite sú aktuálne inzeráty porovnateľných bytov v tej istej štvrti, ideálne doplnené o to, za koľko sa byty naozaj prenajali. Verejné cenové mapy dávajú hrubý rámec, ale nezohľadnia stav bytu ani poschodie.',
    },
    {
      otazka: 'Mám do nájmu započítať zálohy na služby?',
      odpoved: 'Nie. Nájomné a zálohy patria v zmluve oddelene a aj v inzeráte je lepšie uviesť oboje zvlášť. Záujemca aj tak počíta s celkovou sumou, ale ty potrebuješ mať položky oddelené kvôli vyúčtovaniu aj daniam.',
    },
    {
      otazka: 'Čo je hrubý a čistý výnos?',
      odpoved: 'Hrubý výnos je ročné nájomné delené cenou nehnuteľnosti. Čistý počíta aj s nákladmi — fondom opráv, poistením, daňou, opravami a mesiacmi bez nájomcu. Práve tento rozdiel rozhoduje, či sa investícia oplatí.',
    },
    {
      otazka: 'Oplatí sa dať nižší nájom spoľahlivému nájomcovi?',
      odpoved: 'Často áno. Jeden mesiac prázdna zoberie zhruba osem percent ročného výnosu, výmena nájomcu k tomu pridá upratovanie, inzerciu a čas. Stabilný nájomca o pár percent lacnejšie býva výhodnejší než najvyššia možná suma.',
    },
    {
      otazka: 'Môžem nájom zvýšiť hneď po roku?',
      odpoved: 'Zákonnou cestou najskôr rok od posledného zvýšenia a najviac o 20 % za posledné tri roky. S inflačnou doložkou v zmluve platí to, čo je v nej.',
    },
  ],
  zdroje: ['§ 2249 českého Občianskeho zákonníka', 'nariadenie vlády č. 453/2013 Sb.'],
}

export default function VyseNajemneho() {
  return (
    <>
      <Perex>
        Príliš nízky nájom je vidieť hneď, príliš vysoký až po dvoch mesiacoch prázdneho bytu. Tento
        návod je o tom, ako sa dostať k číslu, ktoré obstojí — a ako spoznať, že sa vyššia suma
        neoplatí, aj keď ju niekto ponúkne.
      </Perex>

      <Shrnuti>
        <li>Porovnávaj sa so skutočne uzavretými nájmami, nie len s ponukovými cenami.</li>
        <li>Nájomné a zálohy na služby drž oddelene už v inzeráte.</li>
        <li>Počítaj čistý výnos po nákladoch, nie len nájom.</li>
        <li>Jeden mesiac prázdna zhltne zhruba osem percent ročného výnosu.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="zdroje">Kde zistiť, čo sa v okolí platí</H2>
      <Seznam>
        <Polozka>
          <strong>Aktuálne inzeráty porovnateľných bytov</strong> v tej istej štvrti. Najpresnejší
          zdroj, ale pozor: to sú ceny ponukové, nie uzavreté.
        </Polozka>
        <Polozka>
          <strong>Inzeráty, ktoré zmizli.</strong> Keď si byt sleduješ a o týždeň je preč, bola
          cena dobre nastavená. Keď visí mesiac a postupne klesá, vidíš strop trhu.
        </Polozka>
        <Polozka>
          <strong>Verejné cenové mapy nájomného.</strong> Dajú hrubý rámec pre lokalitu, ale
          nezohľadnia poschodie, stav bytu ani výhľad.
        </Polozka>
        <Polozka>
          <strong>Správca domu alebo susedia,</strong> ktorí tiež prenajímajú. Najrýchlejší spôsob,
          ako zistiť reálne platené sumy v konkrétnom dome.
        </Polozka>
      </Seznam>
      <P>
        Ak nájomné <OdkazClanek slug="zvyseni-najmu">zvyšuješ zákonnou cestou</OdkazClanek>,
        potrebuješ navyše doložiť <OdkazHeslo slug="srovnatelne-najemne">porovnateľné nájomné</OdkazHeslo> (srovnatelné nájemné).
        Tri vytlačené ponuky porovnateľných bytov sú v praxi dostatočný podklad.
      </P>

      <H2 id="srovnani">Ako porovnávať, aby to dávalo zmysel</H2>
      <P>
        Dva byty 2+kk v tej istej ulici sa môžu líšiť o pätinu nájmu. Pri porovnávaní drž pokope
        tieto veci:
      </P>
      <Tabulka
        hlavicka={['Čo porovnať', 'Prečo na tom záleží']}
        radky={[
          ['Dispozícia a plocha', 'Cena za meter klesá s veľkosťou bytu — garsónka zarobí na meter najviac'],
          ['Poschodie a výťah', 'Štvrté poschodie bez výťahu zrazí nájom aj o desať percent'],
          ['Stav a vybavenie', 'Zariadený byt po rekonštrukcii je iná kategória než holobyt'],
          ['Energetická náročnosť', 'Vysoké zálohy zrazia nájom, pretože záujemca počíta celkovú sumu'],
          ['Parkovanie a pivnica', 'V centre býva parkovacie miesto samostatná položka'],
          ['Dostupnosť', 'Päť minút k metru alebo zastávke je pri nájme dôležitejších než pri predaji'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Záujemca sa nerozhoduje podľa nájomného, ale podľa <strong>celkovej sumy za mesiac</strong>.
          Byt s nájmom 18 000 Kč a zálohami 5 500 Kč je pre neho drahší než byt za 20 000 Kč
          so zálohami 3 000 Kč. Preto má zmysel mať zálohy nastavené realisticky, nie „pre istotu“
          vysoko.
        </p>
      </Ramecek>

      <H2 id="vynos">Spočítaj si výnos, nie len nájom</H2>
      <P>
        Hrubý výnos je jednoduchý: ročné nájomné delené cenou nehnuteľnosti. Čistý výnos je ten,
        podľa ktorého sa dá rozhodovať.
      </P>
      <Ramecek druh="priklad">
        <p>
          Byt za 4 100 000 Kč, nájomné 20 000 Kč mesačne, teda 240 000 Kč ročne.
          <strong> Hrubý výnos 5,9 %.</strong>
        </p>
        <p>
          Ročné náklady: fond opráv a správa 24 000, poistenie 4 000, daň z nehnuteľných vecí 1 500,
          opravy a údržba v priemere 15 000, jeden mesiac bez nájomcu 20 000. Spolu 64 500 Kč.
        </p>
        <p>
          Čistý príjem 175 500 Kč, <strong>čistý výnos 4,3 %</strong> — a to ešte pred daňou.
        </p>
      </Ramecek>
      <P>
        Odpisy, úroky a ďalšie položky, ktoré znižujú základ dane, si spočítaš
        v <OdkazClanek slug="dane-z-pronajmu">kalkulácii dane z prenájmu</OdkazClanek>.
      </P>

      <H2 id="prazdno">Jeden mesiac prázdna stojí viac, než si myslíš</H2>
      <P>
        Prázdny byt nie je len chýbajúci nájom. Je to aj upratovanie, fotenie, inzercia, obhliadky a čas
        strávený vyberaním — a náklady na dom bežia ďalej.
      </P>
      <Tabulka
        hlavicka={['Nájom', 'Čo stojí jeden mesiac prázdna', 'Koľko je to z ročného nájmu']}
        radky={[
          ['15 000 Kč', '15 000 Kč + náklady domu', 'cez 8 %'],
          ['20 000 Kč', '20 000 Kč + náklady domu', 'cez 8 %'],
          ['28 000 Kč', '28 000 Kč + náklady domu', 'cez 8 %'],
        ]}
      />
      <P>
        Osem percent je zhruba to, čo by si získal zvýšením nájmu o 1 600 Kč mesačne pri
        dvadsaťtisícovom byte. Inak povedané: keď kvôli vyššej cene stojí byt o mesiac dlhšie prázdny,
        celé zvýšenie sa v tom roku zmaže.
      </P>

      <H2 id="rozhodnuti">Koľko si teda pýtať</H2>
      <Seznam cislovany>
        <Polozka><strong>Nájdi päť porovnateľných bytov</strong> a zoraď ich podľa celkovej mesačnej sumy.</Polozka>
        <Polozka><strong>Zaraď svoj byt</strong> medzi ne podľa stavu, poschodia a dostupnosti — úprimne, nie podľa toho, koľko si doň vložil.</Polozka>
        <Polozka><strong>Nastav cenu k mediánu</strong>, ak chceš prenajať rýchlo, alebo k hornej tretine, ak máš čas čakať.</Polozka>
        <Polozka><strong>Daj tomu dva týždne.</strong> Keď nepríde ani jedna obhliadka, je cena mimo trhu — a znížiť po dvoch týždňoch je lacnejšie než čakať dva mesiace.</Polozka>
        <Polozka><strong>Do zmluvy daj <OdkazHeslo slug="inflacni-dolozka">inflačnú doložku</OdkazHeslo></strong>, nech sa cena drží trhu bez vyjednávania.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio ukazuje pri každej nehnuteľnosti ročný prehľad výnosov a nákladov, takže čistý výnos
          nemusíš skladať z výpisov. Keď doň zapisuješ aj výdavky a prázdne mesiace, máš po roku
          podklad, podľa ktorého sa rozhoduje lepšie než podľa pocitu.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5. 10. 2026" zdroje={META.zdroje} />
    </>
  )
}
