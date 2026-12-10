import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'koupe-bytu-na-pronajem',
  nadpis: 'Kúpa bytu na prenájom v Česku: na čo sa pozerať skôr než na cenu',
  perex: 'Byt, ktorý sa dobre kupuje, sa nemusí dobre prenajímať. Čím sa líši investičná kúpa od kúpy pre seba, čo zistiť v SVJ, aké vedľajšie náklady počítať a kde sa najčastejšie prerobí.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 10,
  sekce: [
    { id: 'jinak', nadpis: 'Pre nájomcu, nie pre seba' },
    { id: 'naklady', nadpis: 'Čo kúpa naozaj stojí' },
    { id: 'svj', nadpis: 'Čo si zistiť o dome a SVJ' },
    { id: 'pravni', nadpis: 'Právna kontrola pred podpisom' },
    { id: 'stav', nadpis: 'Technický stav a čo sa oplatí' },
    { id: 'vypocet', nadpis: 'Spočítaj si to skôr, než podpíšeš' },
  ],
  faq: [
    {
      otazka: 'Aký byt sa najlepšie prenajíma?',
      odpoved: 'Menšie byty v dosahu dopravy a práce mávajú najvyšší výnos na korunu ceny a najkratšiu dobu hľadania nájomcu. Veľké byty sa prenajímajú horšie a dlhšie, pretože rodín, ktoré si ich môžu dovoliť, je menej — zato sa v nich nájomcovia držia dlho.',
    },
    {
      otazka: 'Koľko počítať na vedľajšie náklady kúpy?',
      odpoved: 'Daň z nadobudnutia už neplatíš, ale zvyšok zostáva: správny poplatok za vklad do katastra, odhad pre banku, právne služby a úschova, prípadná provízia a hlavne uvedenie bytu do stavu na prenájom. Pri staršom byte to bývajú desaťtisíce až stovky tisíc.',
    },
    {
      otazka: 'Čo je najdôležitejšie zistiť o SVJ?',
      odpoved: 'Stav fondu opráv, plánované veľké investície a dlhy ostatných vlastníkov. Chystaná výmena výťahu alebo zateplenie znamená buď jednorazový príspevok, alebo zvýšenie mesačnej platby — a to ide z tvojho výnosu, nie z nájomcovho.',
    },
    {
      otazka: 'Oplatí sa byt pred prenájmom rekonštruovať?',
      odpoved: 'Závisí od toho, či sa tým zvýši nájomné alebo skráti doba hľadania nájomcu. Vymaľovať a opraviť, čo nefunguje, sa oplatí takmer vždy. Luxusná kuchyňa v panelákovom byte sa na nájomnom spravidla nevráti — nájomca za ňu viac nezaplatí.',
    },
    {
      otazka: 'Mám kupovať byt v mieste, kde bývam?',
      odpoved: 'Ak chceš byt spravovať sám, je to veľká výhoda — obhliadky, havárie aj odovzdanie sú otázka dvadsiatich minút, nie dňa. Pri byte na druhom konci republiky počítaj buď s cestovaním, alebo so správcovskou firmou, a tú zahrň do nákladov.',
    },
  ],
  zdroje: [
    '§ 1166 a nasl. českého Občianskeho zákonníka (bytové spoluvlastníctvo)',
    'zákon č. 256/2013 Sb., o katastri nehnuteľností',
    'zákon č. 634/2004 Sb., o správnych poplatkoch',
  ],
}

export default function KoupeBytuNaPronajem() {
  return (
    <>
      <Perex>
        Pri byte pre seba rozhoduje, či sa ti v ňom bude páčiť. Pri byte na prenájom rozhoduje,
        či sa bude páčiť niekomu, koho ešte nepoznáš — a či ti po všetkých nákladoch niečo
        zostane.
      </Perex>

      <Shrnuti>
        <li>Rozhoduje dopyt po nájme, nie tvoj vkus.</li>
        <li>Vedľajšie náklady kúpy vedia ukrojiť pol percenta z výnosu.</li>
        <li>Fond opráv a plánované investície SVJ zisti pred podpisom.</li>
        <li>Spočítaj čistý výnos, nie hrubý — a to pred rezervačnou zmluvou.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="jinak">Pre nájomcu, nie pre seba</H2>
      <P>
        Najčastejšia chyba pri prvej investičnej kúpe je, že človek kupuje byt, v ktorom by chcel
        bývať. Nájomca má však iné priority — a hlavne ich má menej, pretože v byte nebude
        dvadsať rokov.
      </P>
      <Tabulka
        hlavicka={['Čo rieši kupujúci pre seba', 'Čo rieši nájomca']}
        radky={[
          ['Orientácia okien, výhľad', 'cena a dochádzka do práce'],
          ['Susedia a pokoj na roky', 'či je byt hneď voľný'],
          ['Vlastný vkus v kuchyni', 'či kuchyňa funguje'],
          ['Potenciál zhodnotenia', 'nič, ten ho nezaujíma'],
          ['Balkón ako plus', 'parkovanie ako plus'],
        ]}
      />
      <Seznam>
        <Polozka>
          <strong>Dostupnosť rozhoduje najviac.</strong> Zastávka do desiatich minút pešo skracuje
          dobu hľadania nájomcu viac než nová kúpeľňa.
        </Polozka>
        <Polozka>
          <strong>Menšie byty sa prenajímajú rýchlejšie.</strong> Ľudí, ktorí hľadajú 2+kk, je
          mnohonásobne viac než tých, čo hľadajú 4+1. Zato sa v malom byte nájomcovia striedajú
          častejšie — a každá výmena je prázdny mesiac.
        </Polozka>
        <Polozka>
          <strong>Pozri sa, kto býva v okolí.</strong> Študentská štvrť, rodiny, seniori —
          z toho vyplýva, aké dlhé nájmy čakať a ako často budeš hľadať.
        </Polozka>
      </Seznam>

      <H2 id="naklady">Čo kúpa naozaj stojí</H2>
      <P>
        Kúpna cena nie je cena kúpy. Dobrá správa je, že
        <strong> daň z nadobudnutia nehnuteľných vecí už neexistuje</strong> — bola zrušená a kupujúci
        z nej neplatí nič. Zvyšok však zostáva.
      </P>
      <Tabulka
        hlavicka={['Položka', 'Kto platí', 'Poznámka']}
        radky={[
          ['Správny poplatok za vklad do katastra', 'zvyčajne kupujúci', 'podľa sadzobníka správnych poplatkov'],
          ['Právne služby a úschova', 'býva delené', 'advokátska, notárska alebo banková úschova'],
          ['Odhad nehnuteľnosti pre banku', 'kupujúci', 'pri hypotéke vždy'],
          ['Provízia realitnej kancelárie', 'podľa zmluvy', 'over si, kto ju platí, skôr než podpíšeš rezerváciu'],
          ['Uvedenie do stavu na prenájom', 'kupujúci', 'najviac podceňovaná položka'],
          ['Vybavenie', 'kupujúci', 'práčka, chladnička, postele pri zariadenom byte'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Posledné dve položky rozhodujú. Byt, ktorý je „hneď na nasťahovanie“, ním podľa inzerátu
          býva vždy — a po prevzatí zistíš, že treba vymaľovať, vymeniť batérie
          a kúpiť spotrebiče. Pri staršom byte počítaj skôr so stovkami tisíc než s desiatkami.
        </p>
      </Ramecek>

      <H2 id="svj">Čo si zistiť o dome a SVJ</H2>
      <P>
        Pri jednotke v dome nekupuješ len byt, ale aj podiel na spoločných častiach — a s ním podiel
        na tom, čo dom čaká. Toto je časť, ktorú ľudia pri kúpe pre seba odbijú a pri investícii
        sa im to vráti.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Stav fondu opráv.</strong> Koľko v ňom je a koľko sa ročne vyberie. Prázdny fond
          pri dome zo šesťdesiatych rokov znamená, že platiť bude niekto — a ten niekto budeš ty.
        </Polozka>
        <Polozka>
          <strong>Plánované investície.</strong> Zápisnice zo zhromaždení za posledné dva-tri roky.
          Chystaná výmena výťahu, strecha, zateplenie, rozvody. Zvýšenie príspevku do
          <OdkazHeslo slug="fond-oprav"> fondu opráv</OdkazHeslo> ide z tvojho výnosu, nájomcovi
          ho neprefakturuješ.
        </Polozka>
        <Polozka>
          <strong>Dlhy vlastníkov.</strong> Dom, kde tretina vlastníkov neplatí, nemá na opravy
          a zvyšok to dopláca. Pýtaj sa výboru priamo.
        </Polozka>
        <Polozka>
          <strong>Úver SVJ.</strong> Veľa domov má na rekonštrukciu úver. Splátka je súčasťou
          mesačnej platby a pobeží ešte roky.
        </Polozka>
        <Polozka>
          <strong>Pravidlá pre prenájom.</strong> <OdkazHeslo slug="svj">Spoločenstvo vlastníkov (SVJ)</OdkazHeslo> ti nemôže
          zakázať byt prenajímať, ale domový poriadok môže obmedzovať krátkodobé ubytovanie alebo
          užívanie spoločných priestorov. Prečítaj si ho.
        </Polozka>
      </Seznam>

      <H2 id="pravni">Právna kontrola pred podpisom</H2>
      <P>
        Výpis z katastra nehnuteľností si stiahni sám a prečítaj si ho celý — najmä list vlastníctva (list vlastnictví),
        časť C a D.
      </P>
      <Tabulka
        hlavicka={['Čo hľadať', 'Prečo']}
        radky={[
          ['Záložné právo', 'musí byť vymazané alebo ošetrené v úschove'],
          ['Exekúcia, insolvencia', 'predaj môže byť neplatný'],
          ['Vecné bremeno', 'právo dožitia niekoho cudzieho v byte'],
          ['Predkupné právo', 'spoluvlastník môže mať prednosť'],
          ['Poznámka o začatom konaní', 'niečo sa deje a ešte to nie je dokončené'],
          ['Súlad výmery a dispozície', 'to, čo je v inzeráte, nemusí byť v katastri'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Kúpnu cenu posielaj len do <strong>úschovy</strong> — advokátskej, notárskej alebo bankovej.
          Nikdy priamo predávajúcemu pred zápisom do katastra. Poplatok za úschovu je zlomok ceny
          bytu a rieši presne tú situáciu, keď sa medzi podpisom a vkladom niečo pokazí.
        </p>
      </Ramecek>

      <H2 id="stav">Technický stav a čo sa oplatí</H2>
      <P>
        Pri prenájme platí iná logika než pri vlastnom bývaní: investícia sa musí vrátiť v nájomnom
        alebo v kratšej dobe hľadania nájomcu. Inak je to útrata, nie investícia.
      </P>
      <Tabulka
        hlavicka={['Zásah', 'Vráti sa?']}
        radky={[
          ['Vymaľovať', 'takmer vždy — byt vyzerá na fotkách aj pri obhliadke inak'],
          ['Opraviť, čo nefunguje', 'vždy — inak to vyriešiš pri prvej havárii drahšie'],
          ['Vymeniť staré spotrebiče', 'zvyčajne áno, hlavne na úsporách za reklamácie'],
          ['Nová kúpeľňa v starom byte', 'niekedy — zvýši nájomné aj okruh záujemcov'],
          ['Luxusná kuchyňa v paneláku', 'skôr nie — nájomca za ňu viac nezaplatí'],
          ['Podlahové kúrenie, inteligentná domácnosť', 'nie — nájomca to neocení'],
        ]}
      />
      <P>
        Nezabudni na <OdkazClanek slug="povinne-revize">povinné revízie</OdkazClanek>. Pri byte
        s plynom potrebuješ platné revízne správy ešte pred nasťahovaním nájomcu a staré
        rozvody môžu znamenať nečakaný výdavok hneď v prvom roku.
      </P>

      <H2 id="vypocet">Spočítaj si to skôr, než podpíšeš</H2>
      <P>
        Rezervačná zmluva sa podpisuje rýchlo a často pod tlakom. Jedna tabuľka pred ňou ti
        ušetrí roky vysvetľovania, prečo to nevychádza.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Zisti reálne nájomné</strong>, nie to z inzerátov. Inzerát je ponuka, nie
          uzavretý obchod. Ako sa určuje, rozoberá
          článok <OdkazClanek slug="vyse-najemneho">o výške nájomného</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Sčítaj obstarávaciu cenu vrátane všetkého</strong> z kapitoly o nákladoch.
        </Polozka>
        <Polozka>
          <strong>Sčítaj ročné náklady</strong>: daň z nehnuteľných vecí, poistka, fond opráv,
          revízie, rezerva na opravy, a pripočítaj neobsadenosť.
        </Polozka>
        <Polozka>
          <strong>Spočítaj čistý výnos</strong> a porovnaj ho s tým, čo ti dá sporiaci účet.
          Postup aj vzorce sú v článku
          o <OdkazClanek slug="vynos-z-pronajmu">výnose z prenájmu</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Spočítaj daň.</strong> Skutočné výdavky verzus paušál spočíta
          <OdkazKalkulacka slug="dan-z-pronajmu"> kalkulačka dane z prenájmu</OdkazKalkulacka>,
          odpisy <OdkazKalkulacka slug="odpisy-nemovitosti">kalkulačka odpisov</OdkazKalkulacka>.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Byt 2+kk za 4 200 000 Kč, nájomné 16 000 Kč. Z kúpnej ceny vychádza hrubý výnos 4,6 %.<br />
          Po pripočítaní 280 000 Kč vedľajších nákladov a vybavenia je obstarávacia cena 4 480 000 Kč
          a hrubý výnos klesá na 4,3 %. Po odpočítaní 36 000 Kč ročných nákladov, jedného prázdneho
          mesiaca z troch rokov a dane 22 608 Kč zostáva 128 059 Kč.<br />
          Čistý výnos <strong>2,9 %</strong> — stále sa môže oplatiť, ale je to iné číslo
          než 4,6 %, s ktorým si do toho išiel.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Hneď ako byt kúpiš, založ si ho v Housiu aj s kúpnou cenou a cenou rekonštrukcie. Znie to
          ako detail, ale sú to presne tie údaje, ktoré budeš potrebovať pri odpisoch
          a raz pri predaji — a o päť rokov ich už nikde nenájdeš.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7. 10. 2026" zdroje={META.zdroje} />
    </>
  )
}
