import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zavady-a-opravy',
  nadpis: 'Nájomca hlási poruchu v Česku: čo musíš opraviť, dokedy a čo zaplatí on',
  perex: 'Tečie bojler, nejde kúrenie, praskla dlažba. Kto opravu zariadi, kto ju zaplatí a ako rýchlo musíš konať. Čo hovorí český Občiansky zákonník o povinnosti udržiavať byt, zľave z nájomného, havárii a vstupe do bytu a ako si to celé zdokumentovať.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kdo', nadpis: 'Kto čo opravuje' },
    { id: 'oznameni', nadpis: 'Ako a kedy má nájomca poruchu nahlásiť' },
    { id: 'lhuta', nadpis: 'Dokedy musíš opraviť' },
    { id: 'nekonas', nadpis: 'Keď neopravíš: oprava nájomcom a zľava' },
    { id: 'havarie', nadpis: 'Havária a vstup do bytu' },
    { id: 'zavinil', nadpis: 'Keď poruchu spôsobil nájomca' },
    { id: 'dokumentace', nadpis: 'Komunikácia a dokumentácia' },
  ],
  faq: [
    {
      otazka: 'Dokedy musí prenajímateľ opraviť poruchu v byte?',
      odpoved: 'Zákon pevnú lehotu nestanovuje. Prenajímateľ odstráni vadu „v primeranom čase“ potom, čo mu ju nájomca oznámil. Čo je primerané, závisí od poruchy: nefunkčné kúrenie v januári inak než prasknutá dlaždica na balkóne.',
    },
    {
      otazka: 'Môže si nájomca poruchu opraviť sám a poslať mi faktúru?',
      odpoved: 'Áno, ak mu ju prenajímateľ po oznámení neodstránil bez zbytočného odkladu a riadne. Potom môže vadu odstrániť sám a chcieť náhradu odôvodnených nákladov alebo zľavu z nájomného. Neplatí to pri nepodstatných vadách a pri vadách, ktoré nájomca neoznámil včas.',
    },
    {
      otazka: 'Smie si nájomca opravu strhnúť z nájomného?',
      odpoved: 'Môže si nárok započítať proti nájomnému, najviac do výšky jedného mesačného nájomného. Nárok musí uplatniť do šiestich mesiacov od chvíle, keď vadu zistil alebo mohol zistiť, inak mu ho súd na námietku prenajímateľa neprizná.',
    },
    {
      otazka: 'Môžem pri havárii vojsť do bytu bez nájomcu?',
      odpoved: 'Zákon hovorí, že predchádzajúce oznámenie sa nevyžaduje, keď je nevyhnutné zabrániť škode alebo hrozí nebezpečenstvo z omeškania. Aj tak sa snaž nájomcu zastihnúť a do bytu choď ideálne so svedkom. Pri vážnej havárii volaj hasičov.',
    },
    {
      otazka: 'Kto platí opravu, ktorú spôsobil nájomca?',
      odpoved: 'Nájomca. Poškodenie, za ktoré zodpovedá, má odstrániť sám. Keď to neurobí, odstráni ho prenajímateľ na náklady nájomcu. Nezaplatenú sumu si prenajímateľ môže pri skončení nájmu započítať zo zábezpeky.',
    },
  ],
  zdroje: [
    '§ 2208, § 2210, § 2219, § 2235, § 2257, § 2264 až § 2267 a § 2269 českého Občianskeho zákonníka (zákon č. 89/2012 Sb.)',
    'nariadenie vlády č. 308/2015 Sb. (české), v znení nariadenia č. 493/2025 Sb.',
  ],
}

export default function ZavadyAOpravy() {
  return (
    <>
      <Perex>
        Telefón v sobotu večer: „Tečie nám bojler.“ Alebo e-mail v pondelok: „Nejde zásuvka v kuchyni.“
        Poruchy k prenajímaniu patria a nedá sa im vyhnúť. Dá sa však vopred vedieť, čo je tvoja
        starosť a čo nájomcova, ako rýchlo musíš konať a čo sa stane, keď nebudeš.
      </Perex>

      <Shrnuti>
        <li>Byt a dom udržiavaš v stave spôsobilom na užívanie ty. Nájomca platí iba bežnú údržbu a drobné opravy.</li>
        <li>Nájomca musí poruchu nahlásiť: naliehavú ihneď, ostatné bez zbytočného odkladu.</li>
        <li>Opraviť musíš v primeranom čase. Keď to neurobíš, môže si nájomca opraviť sám na tvoj účet alebo chcieť zľavu.</li>
        <li>Čo nájomca rozbil, opraví on, alebo to opravíš ty na jeho náklady.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Kto čo opravuje</H2>
      <P>
        Pravidlo je v <Zakon>§ 2257</Zakon> českého Občianskeho zákonníka. Prenajímateľ udržiava počas
        nájmu byt a dom v stave spôsobilom na užívanie. Nájomca vykonáva a hradí <strong>iba</strong> bežnú
        údržbu a drobné opravy (drobné opravy) súvisiace s užívaním bytu. Všetko ostatné je tvoje.
      </P>
      <Tabulka
        hlavicka={['Kto', 'Čo', 'Príklady']}
        radky={[
          ['Nájomca', 'bežná údržba', 'maľovanie, čistenie odpadov, výmena batérie v hlásiči dymu, čistenie digestora'],
          ['Nájomca', 'drobné opravy podľa výpočtu v nariadení', 'kľučky, zámky, vypínače, zásuvky, sifóny, batérie a sprchy'],
          ['Nájomca', 'ostatné opravy do 1 500 Kč', 'oprava umývačky riadu alebo práčky, ak stojí do limitu'],
          ['Ty', 'všetko nad to', 'výmena bojlera, oprava rozvodov, radiátory, okná, oprava nad 1 500 Kč'],
          ['Ty', 'drobné opravy nad ročný strop', 'čo presiahne 150 Kč na m² podlahovej plochy za rok'],
        ]}
      />
      <P>
        Limity platia od 1. 1. 2026 podľa nariadenia vlády č. 308/2015 Sb. v znení novely
        č. 493/2025 Sb. Čo presne je drobná oprava, ako sa počíta ročný strop a prečo radiátory
        nikdy nejdú za nájomcom, rozoberáme v článku
        o <OdkazClanek slug="drobne-opravy">drobných opravách</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Zmluvou si viac na nájomcu neprehodíš. Na dojednania, ktoré skracujú práva nájomcu
          bytu, sa neprihliada (<Zakon>§ 2235 ods. 1</Zakon>). Veta „nájomca hradí všetky opravy“
          teda neplatí a opravy nad zákonný rámec platíš ďalej ty.
        </p>
      </Ramecek>

      <H2 id="oznameni">Ako a kedy má nájomca poruchu nahlásiť</H2>
      <P>
        Povinnosť hlásiť poruchy má nájomca zo zákona (<Zakon>§ 2264 ods. 1</Zakon>):
      </P>
      <Seznam>
        <Polozka>
          poškodenie alebo vadu, ktorú treba odstrániť bez omeškania, oznámi <strong>ihneď</strong>.
          Typicky tečie voda, uniká plyn, iskrí elektrina,
        </Polozka>
        <Polozka>
          inú vadu, ktorá bráni obvyklému bývaniu, oznámi <strong>bez zbytočného odkladu</strong>.
        </Polozka>
      </Seznam>
      <P>
        Pri naliehavej vade má nájomca navyše urobiť, čo sa od neho dá rozumne čakať, aby nevznikla
        ďalšia škoda: zavrieť vodu, vypnúť istič. Účelne vynaložené náklady mu nahradíš, ibaže
        poruchu spôsobil on sám (<Zakon>§ 2264 ods. 2</Zakon>).
      </P>
      <P>
        Neskoré nahlásenie má pre nájomcu následky. Kto vadu neoznámi bez zbytočného odkladu
        potom, čo ju pri riadnej starostlivosti mohol zistiť, nemá právo na náhradu nákladov. A keď ju potom
        opraví sám, nemá právo ani na zľavu z nájomného (<Zakon>§ 2265 ods. 3</Zakon>).
      </P>
      <P>
        Zákon nepredpisuje, akou formou sa má vada hlásiť. Do zmluvy si preto napíš, kam
        a ako: e-mail s fotkou pre bežné poruchy, telefón pre havárie. Vďaka tomu sa dá neskôr
        doložiť, kedy si sa o poruche dozvedel.
      </P>

      <H2 id="lhuta">Dokedy musíš opraviť</H2>
      <P>
        Prenajímateľ odstráni poškodenie alebo vadu „v primeranom čase“ potom, čo mu ju nájomca
        oznámil (<Zakon>§ 2265 ods. 1</Zakon>). Pevnú lehotu v dňoch zákon nedáva. Primeranosť
        sa posudzuje podľa toho, ako veľmi porucha bývanie obmedzuje a ako rýchlo sa dá rozumne opraviť.
      </P>
      <Tabulka
        hlavicka={['Porucha', 'Rozumná reakcia']}
        radky={[
          ['Únik vody, plynu, nefunkčná elektrina v celom byte', 'hneď, ešte v ten deň'],
          ['Nejde kúrenie alebo teplá voda v zime', 'v priebehu dní, nie týždňov'],
          ['Pokazená chladnička, práčka, nefunkčný sporák', 'v rádoch dní až niekoľkých týždňov'],
          ['Kozmetická vada, prasknutá dlaždica, drhnúce okno', 'pokojne v rádoch týždňov, po dohode'],
        ]}
      />
      <P>
        Tabuľka je praktické vodidlo, nie zákonná norma. Keď remeselník nemá termín alebo sa čaká
        na diel, napíš to nájomcovi. Primeranosť hodnotí súd podľa okolností a doložená snaha
        o rýchlu opravu hrá v tvoj prospech.
      </P>
      <H3>Nevyhnutné opravy musí nájomca strpieť</H3>
      <P>
        Opravu, ktorú nejde odložiť na čas po skončení nájmu, musí nájomca strpieť, aj keď mu
        spôsobí ťažkosti (<Zakon>§ 2210 ods. 1</Zakon>). Ak však trvá neprimerane dlho alebo
        sťažuje užívanie nad obvyklú mieru, má nájomca právo na zľavu z nájomného podľa doby
        a rozsahu opravy (<Zakon>§ 2210 ods. 2</Zakon>). Výmena kúpeľne na tri týždne tak bez
        zľavy zvyčajne neprejde.
      </P>

      <H2 id="nekonas">Keď neopravíš: oprava nájomcom a zľava</H2>
      <P>
        Ak neodstrániš vadu bez zbytočného odkladu a riadne, môže ju nájomca odstrániť sám
        a žiadať náhradu odôvodnených nákladov, prípadne zľavu z nájomného. To neplatí, keď vada
        nie je podstatná (<Zakon>§ 2265 ods. 2</Zakon>).
      </P>
      <Seznam>
        <Polozka>
          <strong>Započítanie proti nájomnému.</strong> Čo od teba nájomca žiada, si môže započítať
          proti nájomnému, najviac do výšky nájomného za jeden mesiac (<Zakon>§ 2208 ods. 2</Zakon>).
          Nečakaj teda, že ti po neriešenej poruche príde celé nájomné.
        </Polozka>
        <Polozka>
          <strong>Šesťmesačná lehota.</strong> Nárok musí nájomca uplatniť do šiestich mesiacov od
          chvíle, keď vadu zistil alebo mohol zistiť. Keď ho uplatní neskôr a ty to namietneš,
          súd mu ho neprizná (<Zakon>§ 2208 ods. 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Výpoveď bez výpovednej lehoty.</strong> Keď vadu neodstrániš ani v dodatočnej lehote,
          nájomca ju nespôsobil a ide o hrubé porušenie tvojich povinností, môže nájom vypovedať bez
          výpovednej lehoty (<Zakon>§ 2266</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Nájomca v novembri nahlási, že nefunguje bojler. Ty to dva týždne odkladáš. Nájomca
          zavolá inštalatéra, oprava stojí 4 800 Kč a z nájomného 15 000 Kč zaplatí len 10 200 Kč
          s vysvetlením, že si opravu započítal. Oprava je nad 1 500 Kč a bojler nie je drobnou
          opravou podľa výpočtu, takže ide za tebou. Nájomca oznámil včas a ty si nekonal. Započítanie
          je v poriadku a spor by si najskôr prehral.
        </p>
      </Ramecek>
      <P>
        Zľava z nájomného nemá v zákone pevné percento. Rozhoduje, ako veľmi a ako dlho vada
        bývanie obmedzuje. Najlacnejšie je dohodnúť sa na nej sám a mať dohodu písomne, napríklad
        v e-maile.
      </P>

      <H2 id="havarie">Havária a vstup do bytu</H2>
      <P>
        Bežne musíš prehliadku alebo opravu nájomcovi oznámiť vopred v primeranom čase. Potom ti
        musí v nevyhnutnom rozsahu umožniť prehliadku aj prístup kvôli oprave alebo údržbe
        (<Zakon>§ 2219 ods. 1</Zakon>). Predchádzajúce oznámenie sa nevyžaduje, keď je nevyhnutné
        zabrániť škode alebo hrozí nebezpečenstvo z omeškania. Ak opravy spôsobia nájomcovi
        viac než nepodstatné ťažkosti, má právo na zľavu (<Zakon>§ 2219 ods. 2</Zakon>).
      </P>
      <Seznam cislovany>
        <Polozka>Volaj nájomcu. Aj keď oznámenie nie je potrebné, jeho prítomnosť je pre obe strany najbezpečnejšia.</Polozka>
        <Polozka>Ak sa nedá zastihnúť a z bytu tečie voda alebo cítiť plyn, volaj hasičov alebo pohotovosť dodávateľa.</Polozka>
        <Polozka>Keď do bytu ideš sám, vezmi si svedka, napríklad suseda, a len v nevyhnutnom rozsahu.</Polozka>
        <Polozka>Všetko odfoť a nájomcovi hneď napíš, čo sa stalo, kedy si bol v byte a čo si urobil.</Polozka>
      </Seznam>
      <P>
        Mimo havárie do bytu bez súhlasu nájomcu nechoď, ani keď máš kľúče. Byt je počas
        nájmu jeho domovom. Pomáha aj <Zakon>§ 2269</Zakon>: keď má byť nájomca preč dlhšie než
        dva mesiace a byt bude ťažko dostupný, musí ti to oznámiť a určiť osobu, ktorá v nutnom
        prípade zabezpečí vstup. Keď nikoho neurčí, je touto osobou prenajímateľ.
      </P>
      <P>
        Pri havárii sa oplatí pozrieť do <OdkazHeslo slug="pojisteni-nemovitosti">poistenia
        nehnuteľnosti</OdkazHeslo>. Vytopenie suseda alebo prasknuté potrubie často kryje, ale poisťovňa
        bude chcieť fotky a rýchle nahlásenie.
      </P>

      <H2 id="zavinil">Keď poruchu spôsobil nájomca</H2>
      <P>
        Rozbité umývadlo po páde flakóna, vypálená diera v linke, upchatý odpad od tuku. To nie sú
        vady, ktoré máš opraviť ty. Poškodenie, za ktoré zodpovedá nájomca, má odstrániť on. Keď
        to neurobí, odstrániš ho ty na jeho náklady (<Zakon>§ 2267</Zakon>).
      </P>
      <Seznam>
        <Polozka>Najprv nájomcu písomne vyzvi, nech poškodenie odstráni, a daj mu rozumnú lehotu.</Polozka>
        <Polozka>Keď nekoná, nechaj opravu urobiť a pošli mu faktúru s výzvou na úhradu.</Polozka>
        <Polozka>
          Čo nezaplatí, si môžeš pri skončení nájmu započítať
          zo <OdkazHeslo slug="jistota">zábezpeky</OdkazHeslo> (jistota). Viac v článku
          o <OdkazClanek slug="jistota-kauce">zábezpeke a jej vracaní</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Pozor na rozdiel medzi poškodením a <OdkazHeslo slug="bezne-opotrebeni">bežným opotrebovaním</OdkazHeslo>.
        Ak práčka doslúži po desiatich rokoch, nájomca za to nemôže a novú kupuješ ty. Kto za
        poruchu môže, sa v spore dokazuje. Bez fotiek stavu bytu pri nasťahovaní je to tvrdenie proti tvrdeniu.
      </P>

      <H2 id="dokumentace">Komunikácia a dokumentácia</H2>
      <P>
        Väčšina sporov o opravy nevzniká kvôli peniazom, ale preto, že si strany inak pamätajú,
        kto čo kedy povedal. Pár návykov, ktoré ti ušetria nervy:
      </P>
      <Seznam>
        <Polozka>
          <strong>Odpovedz hneď, aj keď ešte nemáš riešenie.</strong> „Vďaka, mám to, zajtra volám
          inštalatéra“ je doklad, že konáš.
        </Polozka>
        <Polozka>
          <strong>Termíny dohaduj písomne.</strong> SMS alebo e-mail s dátumom a časom príchodu
          remeselníka splní oznámenie vopred podľa § 2219.
        </Polozka>
        <Polozka>
          <strong>Odkladaj si faktúry a fotky pred opravou a po nej.</strong> Hodia sa v spore o kauciu
          aj pri daniach, pretože opravy, ktoré platíš ty, sú pri uplatnení skutočných výdavkov daňovo
          uznateľné. Viac v článku o <OdkazClanek slug="dane-z-pronajmu">daniach z prenájmu</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Pri drobných opravách sleduj ročný strop.</strong> Keď nájomca platí tretiu drobnú
          opravu za rok, potrebuješ vedieť, koľko už zaplatil.
        </Polozka>
        <Polozka>
          <strong>Opakujúcu sa poruchu rieš od koreňa.</strong> Tretia oprava toho istého bojlera za rok
          je signál na výmenu, nie na ďalšiu opravu.
        </Polozka>
      </Seznam>
      <P>
        Postup pri hlásení vád, prístup do bytu a drobné opravy si daj do zmluvy. Čo ďalšie
        v nej nesmie chýbať, nájdeš v článku o <OdkazClanek slug="najemni-smlouva">nájomnej zmluve</OdkazClanek>.
        Osobitnou kapitolou porúch je pleseň, tej sa venujeme
        v článku <OdkazClanek slug="plisen-v-byte">Pleseň v prenajatom byte</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          V Housiu si ku každému bytu zapisuješ výdavky s faktúrou a kategóriou, takže vieš, koľko
          ťa opravy stáli. K nehnuteľnosti si ukladáš dokumenty a poznámky s úlohami, napríklad „objednať
          kominára“, a v záložke revízie vidíš, kedy treba ďalšiu kontrolu.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
