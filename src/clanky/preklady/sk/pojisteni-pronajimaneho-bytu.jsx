import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'pojisteni-pronajimaneho-bytu',
  nadpis: 'Poistenie prenajímaného bytu v Česku: nehnuteľnosť, vybavenie a zodpovednosť',
  perex: 'Čo poisťuje SVJ a čo musíš ty, prečo poisťovni povedať o prenájme, ako funguje zodpovednosť z vlastníctva, čo môžeš chcieť od nájomcu, či sa dá poistiť neplatenie nájmu a ako poistku včas vypovedať.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'svj', nadpis: 'Čo poisťuje dom a čo ty' },
    { id: 'byt', nadpis: 'Poistenie bytu a vybavenia' },
    { id: 'odpovednost', nadpis: 'Zodpovednosť prenajímateľa' },
    { id: 'najemnik', nadpis: 'Poistenie nájomcu v zmluve' },
    { id: 'najemne', nadpis: 'Dá sa poistiť neplatenie nájmu?' },
    { id: 'vypoved', nadpis: 'Výročie, zmena a výpoveď poistky' },
    { id: 'dane', nadpis: 'Poistné v daniach' },
  ],
  faq: [
    {
      otazka: 'Stačí prenajímanému bytu poistenie domu, ktoré platí SVJ?',
      odpoved: 'Väčšinou nie. Poistka SVJ chráni hlavne dom a jeho spoločné časti. Čo je vnútri bytu, tvoje vybavenie a tvoja zodpovednosť za škody susedom tým automaticky kryté byť nemusia. Rozsah zistíš z poistnej zmluvy SVJ, ktorú si môžeš vyžiadať od výboru alebo správcu.',
    },
    {
      otazka: 'Musím poisťovni oznámiť, že byt prenajímam?',
      odpoved: 'Ak sa na to poisťovňa pri uzatváraní pýtala alebo to v zmluve stojí, áno. Český Občiansky zákonník ukladá oznámiť bez zbytočného odkladu zmenu okolností, ktoré zvyšujú poistné riziko. Keď to neoznámiš, môže poisťovňa poistenie vypovedať alebo znížiť plnenie.',
    },
    {
      otazka: 'Môžem od nájomcu chcieť, aby mal poistenie zodpovednosti?',
      odpoved: 'Do zmluvy to dať môžeš a v praxi sa to bežne robí. Zákon to výslovne nerieši a súdna prax k tomu nie je ustálená, takže to ber ako doplnok. Nájomca môže poistku neskôr zrušiť alebo nezaplatiť, preto chci doklad nielen pri podpise, ale napríklad raz ročne.',
    },
    {
      otazka: 'Ako vypovedať poistenie bytu?',
      odpoved: 'Najčastejšie ku koncu poistného obdobia, typicky k výročiu. Výpoveď musí poisťovni prísť aspoň šesť týždňov vopred, inak poistenie trvá ešte ďalšie obdobie. Ďalej sa dá vypovedať do dvoch mesiacov od uzavretia zmluvy s osemdňovou výpovednou lehotou a do troch mesiacov od oznámenia poistnej udalosti s mesačnou.',
    },
    {
      otazka: 'Je poistenie prenajímaného bytu daňový výdavok?',
      odpoved: 'Áno, ak uplatňuješ skutočné výdavky. Poistné na prenajímaný byt a jeho vybavenie patrí medzi bežné výdavky z prenájmu. Pri paušále sa nič navyše neuplatňuje, pretože 30 % pokrýva všetky výdavky. Poistku, ktorá kryje aj tvoj súkromný život, nechaj posúdiť účtovníka.',
    },
  ],
  zdroje: [
    '§ 2790 až 2793 a § 2803 až 2807 českého Občianskeho zákonníka (zmena poistného rizika, zánik poistenia)',
    '§ 2854 českého Občianskeho zákonníka (podpoistenie)',
    '§ 10 ods. 1 nariadenia vlády č. 366/2013 Sb., o úprave niektorých záležitostí súvisiacich so správou domu a pozemku',
    '§ 9 zákona č. 586/1992 Sb., o daniach z príjmov',
  ],
}

export default function PojisteniPronajimanehoBytu() {
  return (
    <>
      <Perex>
        Pri vlastnom byte stačí jedna poistka a trocha šťastia. V prenajímanom byte býva niekto iný,
        tvoje vybavenie používa cudzí človek a keď z bytu vytečie voda k susedom, pýtajú sa teba.
        Poistenie sa tu nedá vyriešiť jednou zmluvou. Treba vedieť, čo kryje dom, čo ty
        a čo nájomca, a kde medzi tým zostávajú diery.
      </Perex>

      <Shrnuti>
        <li>Poistka SVJ chráni hlavne dom a spoločné časti. Byt zvnútra, vybavenie a zodpovednosť si rieš sám.</li>
        <li>Poisťovni povedz, že byt prenajímaš. Inak riskuješ výpoveď alebo nižšie plnenie.</li>
        <li>Poistenie zodpovednosti z vlastníctva nehnuteľnosti kryje škody, ktoré byt spôsobí iným.</li>
        <li>Poistenie zodpovednosti od nájomcu chcieť môžeš, ale stráž, či ho naozaj má.</li>
        <li>Poistku vypovieš najčastejšie k výročiu. Výpoveď musí prísť aspoň šesť týždňov vopred.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="svj">Čo poisťuje dom a čo ty</H2>
      <P>
        V bytovom dome sa spoločenstvo vlastníkov (SVJ) stará o poistenie domu. Nariadenie o správe domu ho výslovne uvádza medzi
        zmluvami, ktoré osoba zodpovedná za správu domu uzatvára <Zakon>§ 10 ods. 1 NV 366/2013 Sb.</Zakon>.
        Platíš ho vo svojich príspevkoch na správu domu. Čo presne kryje, však určuje konkrétna poistná
        zmluva, a tá sa dom od domu líši.
      </P>
      <Tabulka
        hlavicka={['Čo', 'Zvyčajne poisťuje', 'Poznámka']}
        radky={[
          ['Strecha, fasáda, chodby, výťah, spoločné rozvody', 'SVJ (poistenie domu)', 'platíš v príspevkoch na správu'],
          ['Byt zvnútra: podlahy, obklady, vnútorné dvere, vstavané veci', 'ty, poistením bytovej jednotky', 'závisí od poistky SVJ, over'],
          ['Tvoje vybavenie: kuchynská linka, spotrebiče, nábytok', 'ty, poistením domácnosti alebo vybavenia', 'poistka SVJ ho krytý mať nemusí'],
          ['Škody, ktoré byt spôsobí susedom', 'ty, poistením zodpovednosti z vlastníctva', 'vytopenie, požiar, pád veci'],
          ['Veci nájomcu a jeho zodpovednosť', 'nájomca', 'tvoja poistka na ne nedosiahne'],
        ]}
      />
      <P>
        Poistnú zmluvu domu si vyžiadaj od výboru alebo správcu. Hľadaj v nej, či poisťuje celý
        dom vrátane jednotiek, alebo len spoločné časti, na akú hodnotu a aká je spoluúčasť. Až
        potom vieš, čo máš poistiť sám. V rodinnom dome alebo pri byte mimo SVJ je všetko na tebe.
      </P>

      <H2 id="byt">Poistenie bytu a vybavenia</H2>
      <P>
        Poistenie bytovej jednotky kryje stavebné súčasti bytu: steny, podlahy, okná, dvere, rozvody
        v byte. Poistenie domácnosti alebo vybavenia kryje hnuteľné veci. Pri prenájme ide o to, čo v byte
        necháva prenajímateľ: spotrebiče, nábytok, kuchyňu. Kde presne je hranica, určujú poistné
        podmienky. Kuchynská linka môže byť raz stavebnou súčasťou, inokedy vybavením.
      </P>
      <H3>Povedz, že prenajímaš</H3>
      <P>
        Poisťovne sa na prenájom pýtajú, pretože mení riziko. Byt poistený ako vlastné bývanie
        a potom prenajatý je presne prípad, keď sa zmenili okolnosti uvedené v zmluve. Zákon
        ukladá takú zmenu oznámiť bez zbytočného odkladu <Zakon>§ 2790 OZ</Zakon>. Keď to
        neurobíš, môže poisťovňa poistenie vypovedať a pri škode znížiť plnenie{' '}
        <Zakon>§ 2793 OZ</Zakon>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Prejdi si poistné podmienky aj z druhej strany: niektoré poistky domácnosti počítajú s tým,
          že v byte bývaš ty. Dlhodobo prenajatý byt potom nemusí spĺňať podmienky, na ktorých bola
          zmluva postavená. Opýtaj sa poisťovne písomne a odpoveď si odlož.
        </p>
      </Ramecek>
      <H3>Podpoistenie</H3>
      <P>
        Poistná suma má zodpovedať tomu, koľko by stálo byt opraviť alebo vybavenie kúpiť znova.
        Keď je nižšia, poisťovňa zníži plnenie v rovnakom pomere <Zakon>§ 2854 OZ</Zakon>, ak
        zmluva nehovorí inak.
      </P>
      <Ramecek druh="priklad">
        <p>
          Vybavenie bytu má dnes hodnotu 400 000 Kč, ale poistené je na 200 000 Kč, pretože tak to
          bolo nastavené pred desiatimi rokmi. Pri požiari vznikne škoda 100 000 Kč. Poistenie kryje
          polovicu hodnoty, a tak poisťovňa zaplatí 50 000 Kč. Zvyšok ide na teba, hoci škoda
          bola hlboko pod poistnou sumou.
        </p>
      </Ramecek>
      <P>
        Poistnú sumu si preto skontroluj pri každom výročí, po rekonštrukcii a po väčšom nákupe
        vybavenia. Niektoré zmluvy majú automatickú indexáciu alebo dojednanie, že sa podpoistenie
        neuplatní. Oplatí sa vedieť, či ho má tá tvoja.
      </P>

      <H2 id="odpovednost">Zodpovednosť prenajímateľa</H2>
      <P>
        Poistenie zodpovednosti z vlastníctva nehnuteľnosti kryje škodu, ktorú tvoj byt spôsobí
        niekomu inému. Typicky praskne prívod vody a vytečie to o poschodie nižšie, oheň z bytu sa rozšíri
        k susedom alebo odpadne kus balkóna. Ako vlastník za stav bytu zodpovedáš, aj keď v ňom
        nebývaš.
      </P>
      <Seznam>
        <Polozka>
          <strong>Nejde o zodpovednosť v bežnom živote.</strong> Tá kryje, čo spôsobíš ty ako
          človek. Pri prenájme potrebuješ zodpovednosť z vlastníctva tej konkrétnej nehnuteľnosti. Často sa
          dojednáva ako súčasť poistenia bytu, ale nie automaticky.
        </Polozka>
        <Polozka>
          <strong>Limit plnenia.</strong> Vytopenie niekoľkých bytov alebo škoda na zdraví sa rýchlo dostane
          do miliónov. Nízky limit je falošná úspora.
        </Polozka>
        <Polozka>
          <strong>Škodu z bytu spôsobenú nájomcom</strong> rieši primárne jeho poistenie
          zodpovednosti. Či plní aj tvoje, závisí od toho, kto za škodu zodpovedá. Preto sa oplatí
          mať poistené obe strany.
        </Polozka>
      </Seznam>
      <P>
        Poisťovňa pri škode často chce vidieť, že zariadenie bolo v poriadku. Revízne správy plynu
        a elektriny sa tu hodia. Ktoré sú povinné, je v článku
        o <OdkazClanek slug="povinne-revize">povinných revíziách</OdkazClanek>.
      </P>

      <H2 id="najemnik">Poistenie nájomcu v zmluve</H2>
      <P>
        Nájomca si poisťuje svoje veci, teda domácnosť, a svoju zodpovednosť. Tvoja poistka na jeho
        veci nedosiahne a jeho poistka nekryje tvoje vybavenie, ak nemá zvlášť dojednané poistenie
        zodpovednosti za škodu na prenajatých veciach. To však ponúka len časť poisťovní.
      </P>
      <H3>Môžeš poistenie od nájomcu chcieť?</H3>
      <P>
        Zákon túto povinnosť neupravuje. Dojednanie v zmluve, že si nájomca uzavrie poistenie
        zodpovednosti a na požiadanie ho doloží, je v praxi bežné. Napríklad právnici českej spotrebiteľskej organizácie dTest ho
        považujú za primerané, pretože poistenie je aj v záujme nájomcu. Súdna prax k tomu
        ustálená nie je a na dojednanie, ktoré nájomcovi ukladá zjavne neprimeranú povinnosť,
        sa neprihliada <Zakon>§ 2239 OZ</Zakon>. Preto:
      </P>
      <Seznam>
        <Polozka>formuluj to vecne: poistenie zodpovednosti za škodu s rozumným limitom a doloženie na požiadanie,</Polozka>
        <Polozka>neviaž na to prísne sankcie, spor by sa potom točil práve okolo primeranosti,</Polozka>
        <Polozka>doklad chci pri podpise a potom napríklad raz ročne, poistku možno kedykoľvek zrušiť alebo prestať platiť,</Polozka>
        <Polozka>počítaj s tým, že bežné opotrebenie ani úmyselné škody poistenie nekryje.</Polozka>
      </Seznam>
      <P>
        Poistenie nájomcu nenahrádza <OdkazClanek slug="jistota-kauce">kauciu</OdkazClanek>{' '}
        ani tvoje vlastné poistenie. Je to ďalšia vrstva. Ako postaviť celú zmluvu, nájdeš v článku
        o <OdkazClanek slug="najemni-smlouva">nájomnej zmluve</OdkazClanek>.
      </P>

      <H2 id="najemne">Dá sa poistiť neplatenie nájmu?</H2>
      <P>
        Na českom trhu sa stretneš s pripoistením straty nájomného. Podľa verejne dostupných poistných
        podmienok však kryje situáciu, keď byt po poistenej škode, napríklad požiari alebo vytopení,
        nemožno užívať a ty prichádzaš o nájom. Plní zvyčajne za obmedzený počet mesiacov alebo do limitu.
        Na nájomcu, ktorý jednoducho prestane platiť, sa podľa nich nevzťahuje.
      </P>
      <P>
        Bežne dostupné poistenie proti neplatičom pre malých prenajímateľov sme nenašli. Keď ti
        ho niekto ponúka, prečítaj si podmienky: čo je poistná udalosť, po koľkých mesiacoch plní,
        aká je čakacia doba a čo musíš sám urobiť, kým poisťovňa zaplatí. Pred neplatením ťa
        spoľahlivejšie chráni <OdkazClanek slug="provereni-najemnika">preverenie nájomcu</OdkazClanek>,
        kaucia a rýchla reakcia. Čo robiť, keď už nájomca neplatí, je v článku
        o <OdkazClanek slug="neplatici-najemnik">neplatiacom nájomcovi</OdkazClanek>.
      </P>

      <H2 id="vypoved">Výročie, zmena a výpoveď poistky</H2>
      <P>
        Poistku na dobu neurčitú s ročným poistným nemožno vypovedať kedykoľvek. Zákon dáva tieto možnosti:
      </P>
      <Tabulka
        hlavicka={['Kedy', 'Ako', 'Kedy poistenie skončí']}
        radky={[
          ['ku koncu poistného obdobia (zvyčajne výročie)', 'výpoveď doručená aspoň 6 týždňov vopred', 'ku koncu obdobia; neskoro doručená až ku koncu ďalšieho'],
          ['do 2 mesiacov od uzavretia zmluvy', 'výpoveď', 'po 8 dňoch'],
          ['do 3 mesiacov od oznámenia poistnej udalosti', 'výpoveď', 'po 1 mesiaci'],
          ['kedykoľvek', 'dohoda s poisťovňou', 'podľa dohody'],
        ]}
      />
      <P>
        Vychádza to z <Zakon>§ 2805 a 2807 OZ</Zakon>. Poistka na dobu určitú s automatickým
        predĺžením sa nepredĺži, keď ju aspoň šesť týždňov pred koncom odmietneš{' '}
        <Zakon>§ 2803 OZ</Zakon>. Konkrétna zmluva môže mať ďalšie dôvody, napríklad pri zmene poistného.
      </P>
      <Ramecek druh="pozor">
        <p>
          Nová poistka by mala začať platiť najneskôr v deň, keď stará skončí. Byt bez poistenia
          čo i len na týždeň je zbytočné riziko. Termín výpovede si daj do kalendára dva mesiace pred výročím,
          nech máš čas porovnať ponuky.
        </p>
      </Ramecek>
      <P>
        Keď nezaplatíš poistné, poisťovňa ťa upomenie a dá ti najmenej mesiac. Potom poistenie
        zanikne <Zakon>§ 2804 OZ</Zakon>. Ako spôsob, ako sa poistky zbaviť, to nepoužívaj:
        dlžné poistné za uplynulé obdobie zostáva a byt môžeš nechať nepoistený skôr, než
        čakáš. Výročie sa týka aj zodpovednosti a domácnosti, každá poistka môže mať iné.
      </P>

      <H2 id="dane">Poistné v daniach</H2>
      <P>
        Ak pri príjmoch z nájmu uplatňuješ
        <OdkazHeslo slug="skutecne-vydaje"> skutočné výdavky</OdkazHeslo>, je poistné na
        prenajímaný byt, jeho vybavenie a zodpovednosť z jeho vlastníctva bežným výdavkom. Odlož
        si poistnú zmluvu a doklad o zaplatení. Pri
        <OdkazHeslo slug="vydajovy-pausal"> 30 % paušále</OdkazHeslo> sa poistné osobitne neuplatňuje,
        paušál pokrýva všetky výdavky.
      </P>
      <Seznam>
        <Polozka>
          <strong>Poistka na viac vecí naraz</strong>, napríklad byt na prenájom aj vlastné bývanie
          alebo zodpovednosť aj v bežnom živote: do výdavkov patrí len časť týkajúca sa prenájmu.
          Ako ju určiť, nechaj posúdiť účtovníka.
        </Polozka>
        <Polozka>
          <strong>Poistné plnenie:</strong> keď ti poisťovňa za škodu na byte zaplatila, pošli
          účtovníkovi okrem faktúry za opravu aj doklad o plnení, nech vie, ako s tým naložiť.
        </Polozka>
      </Seznam>
      <P>
        Viac o výdavkoch pri prenájme je v článku o <OdkazClanek slug="vydaje-z-pronajmu">skutočných
        výdavkoch</OdkazClanek>, o <OdkazClanek slug="dane-z-pronajmu">daniach
        z prenájmu</OdkazClanek> a v hesle <OdkazHeslo slug="pojisteni-nemovitosti">poistenie
        prenajímanej nehnuteľnosti</OdkazHeslo>.
      </P>

      <Ramecek druh="housio">
        <p>
          V Housiu si ku každému bytu zapíšeš poistky: ktorá patrí ku ktorému bytu, koľko stojí
          ročne a kedy končí. V exporte do Excelu je poistenie na samostatnom hárku, takže ho máš
          poruke aj pre účtovníka.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
