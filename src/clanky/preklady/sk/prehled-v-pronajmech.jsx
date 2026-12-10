import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'prehled-v-pronajmech',
  nadpis: 'Ako si udržať prehľad v prenájmoch, keď bytov pribúda',
  perex: 'Pri jednom byte stačí hlava, pri troch už nie. Čo treba mať pod kontrolou, kde sa prehľad najčastejšie stratí, aký minimálny systém funguje aj v Exceli a kedy Excel prestane stačiť.',
  tema: 'provoz',
  datum: '2026-10-08',
  minut: 9,
  sekce: [
    { id: 'co-hlidat', nadpis: 'Štyri veci, ktoré musíš mať pod kontrolou' },
    { id: 'kde-se-ztrati', nadpis: 'Kde sa prehľad najčastejšie stratí' },
    { id: 'minimum', nadpis: 'Minimálny systém, ktorý funguje aj v Exceli' },
    { id: 'kdy-nestaci', nadpis: 'Kedy Excel prestane stačiť' },
    { id: 'housio', nadpis: 'Ako to rieši Housio' },
    { id: 'nedela', nadpis: 'Čo Housio nerobí' },
  ],
  faq: [
    {
      otazka: 'Od koľkých bytov sa oplatí aplikácia?',
      odpoved: 'Zlom býva medzi tretím a piatym bytom — tam prestáva stačiť pamäť a začína sa chybovať v termínoch. Pri jednom byte je aplikácia skôr pohodlie než nutnosť, pri desiatich je Excel riziko. Rozhoduje však aj to, či prenajímaš sám, alebo s niekým.',
    },
    {
      otazka: 'Čo sa najčastejšie zabudne?',
      odpoved: 'Koniec nájomnej zmluvy na dobu určitú a platnosť revízie plynu. Obe majú trojmesačnú až ročnú dohru a obe sa prejavia až vo chvíli, keď je neskoro. Druhá najčastejšia je lehota na doručenie vyúčtovania služieb — za jej zmeškanie vzniká nárok na pokutu päťdesiat korún za každý deň.',
    },
    {
      otazka: 'Stačí si viesť evidenciu v Exceli?',
      odpoved: 'Pri jednom až dvoch bytoch áno, ak máš jeden súbor a jednu zložku na doklady. Problém nastáva s viacerými bytmi, s viacerými rokmi a hlavne vo chvíli, keď s tým pracuje viac ľudí — tam začne verzovanie a nikto nevie, ktorý súbor je ten platný.',
    },
    {
      otazka: 'Je Housio zadarmo?',
      odpoved: 'Jedna nehnuteľnosť s jedným nájomcom je zadarmo bez časového obmedzenia a bez karty, vrátane zmlúv, poistenia a výdavkov. Pre viac nehnuteľností sú platené plány: Basic pokryje až 15 nehnuteľností, Pro až 25. Aktuálne ceny sú v cenníku na webe.',
    },
    {
      otazka: 'Dostanem z Housia dáta von, keby som odišiel?',
      odpoved: 'Áno, celé portfólio aj jednotlivú nehnuteľnosť vyexportuješ do Excelu — platby, výdavky, zmluvy, nájomcov, poistenie a revízie, každé vo vlastnom hárku. Žiadna výpovedná lehota na dáta.',
    },
  ],
  zdroje: ['Vlastná skúsenosť z prevádzky Housia a z prenájmu; právne lehoty v texte odkazujú na príslušné články sprievodcu.'],
}

export default function PrehledVPronajmech() {
  return (
    <>
      <Perex>
        Prenájom jedného bytu je koníček. Tri byty sú práca na čiastočný úväzok a desať je
        malá firma. Prechod medzi týmito stavmi nikto nevyhlási — spozná sa až podľa toho, že ti
        niečo ujde.
      </Perex>

      <Shrnuti>
        <li>Strážiť treba termíny, peniaze, doklady a stav bytu.</li>
        <li>Najdrahšie vyjdú zabudnuté lehoty, nie nezaplatené nájmy.</li>
        <li>Minimálny systém zvládneš aj v Exceli — ale musí byť jeden.</li>
        <li>Excel padá na viacerých rokoch, viacerých bytoch a viacerých ľuďoch.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-hlidat">Štyri veci, ktoré musíš mať pod kontrolou</H2>
      <P>
        Nech to vedieš kdekoľvek, ide stále o to isté. Keď niektorý zo štyroch pilierov chýba, spozná sa
        to vždy v nevhodnej chvíli.
      </P>
      <Tabulka
        hlavicka={['Čo', 'Konkrétne', 'Čo sa stane, keď to nestrážiš']}
        radky={[
          ['Termíny', 'koniec zmluvy, revízie, poistka, vyúčtovanie', 'prepadnuté lehoty, pokuty, predĺžený nájom'],
          ['Peniaze', 'predpis, čo prišlo, výdavky s dokladmi', 'nevieš, či byt zarába, a daň platíš z viac'],
          ['Doklady', 'zmluva, protokol, faktúry, revízne správy', 'pri spore aj pri kontrole stojíš s prázdnymi rukami'],
          ['Stav bytu', 'fotky pri odovzdaní, stavy meradiel', 'nedokážeš odlíšiť opotrebenie od škody'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Najdrahšia položka v tejto tabuľke nie sú peniaze, ale termíny. Nezaplatený nájom sa dá
          vymáhať; zmeškaná výpovedná lehota pri zmluve na dobu určitú znamená, že nájom beží ďalej
          a ty čakáš ďalšie mesiace.
        </p>
      </Ramecek>

      <H2 id="kde-se-ztrati">Kde sa prehľad najčastejšie stratí</H2>
      <Seznam>
        <Polozka>
          <strong>V hlave.</strong> Pri jednom byte funguje skvele. Chyba príde v momente, keď
          pribudne druhý — pretože mozog si pamätá <em>jeden</em> dátum konca zmluvy, nie dva.
        </Polozka>
        <Polozka>
          <strong>V e-maile.</strong> Zmluva je v prílohe niekde z roku 2023, odovzdávací protokol
          poslal nájomca cez WhatsApp a faktúra za opravu leží vo fotkách. Nič z toho sa
          nenájde, keď to potrebuješ do hodiny.
        </Polozka>
        <Polozka>
          <strong>Vo verziách Excelu.</strong> Klasika menom <em>byty_2026_final_opravene_v3.xlsx</em>.
          Kým s tým pracuješ sám a na jednom počítači, ide to. Akonáhle sa zapojí partner alebo
          účtovník, nikto nevie, ktorý súbor platí.
        </Polozka>
        <Polozka>
          <strong>Medzi rokmi.</strong> Tohoročnú tabuľku máš, vlaňajšiu niekde, predvlaňajšiu nenájdeš.
          Pritom práve pri predaji bytu alebo pri kontrole z finančného úradu (finanční úřad) potrebuješ roky
          dozadu.
        </Polozka>
      </Seznam>

      <H2 id="minimum">Minimálny systém, ktorý funguje aj v Exceli</H2>
      <P>
        Skôr než začneš riešiť nástroj, ujasni si systém. Tento funguje a dá sa postaviť za hodinu
        v čomkoľvek:
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Jedno miesto, nie päť.</strong> Jeden súbor a jedna zložka na doklady, rozdelená
          po nehnuteľnostiach. Nie po rokoch, nie po typoch — po bytoch. Otázky, ktoré ti chodia, sú
          vždy o konkrétnom byte.
        </Polozka>
        <Polozka>
          <strong>Nájomné a zálohy oddelene.</strong> Nie jedna suma. Zálohy na služby nie sú
          tvoj príjem, len ich vyberáš a na konci roka
          <OdkazClanek slug="vyuctovani-sluzeb"> vyúčtuješ</OdkazClanek>. Zlúčené sa nedajú
          vyúčtovať ani správne zdaniť.
        </Polozka>
        <Polozka>
          <strong>Ku každému výdavku doklad.</strong> Fotka faktúry hneď, nie večer. Bez dokladu
          výdavok daňovo neuplatníš a pri kontrole ho neobhájiš.
        </Polozka>
        <Polozka>
          <strong>Zoznam termínov s dátumom, nie s pocitom.</strong> Koniec každej zmluvy, platnosť
          každej <OdkazClanek slug="povinne-revize">revízie</OdkazClanek> a poistky. A pripomienku
          nastav tri mesiace dopredu — pri výpovedi je trojmesačná lehota a kratšie varovanie je
          na nič.
        </Polozka>
        <Polozka>
          <strong>Fotky pri každom odovzdaní.</strong> Pri nasťahovaní aj pri vrátení, so stavmi
          meradiel. Je to najlacnejšia poistka, akú v prenájme máš, a rozhoduje pri spore
          o <OdkazClanek slug="jistota-kauce">kauciu</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Ak toto máš, si ďalej než väčšina prenajímateľov — bez ohľadu na to, v čom to vedieš.
      </P>

      <H2 id="kdy-nestaci">Kedy Excel prestane stačiť</H2>
      <P>
        Excel je dobrý začiatok a klamal by ti každý, kto tvrdí opak. Prestáva stačiť v konkrétnych
        chvíľach, nie „všeobecne“:
      </P>
      <Tabulka
        hlavicka={['Situácia', 'Prečo to Excel neutiahne']}
        radky={[
          ['Viac než päť bytov', 'tabuľka prestane byť prehľadná a hľadá sa v nej dlhšie, než sa zapisuje'],
          ['Pracuje s tým viac ľudí', 'verzovanie súborov; nikto nevie, čo je platné'],
          ['Chceš doklady pri záznamoch', 'Excel súbory nedrží, zostanú v zložke vedľa'],
          ['Potrebuješ strážiť termíny', 'tabuľka ti sama nič nepripomenie'],
          ['Chceš vystaviť potvrdenie alebo faktúru', 'píše sa ručne a pri každom sa dá urobiť chyba'],
          ['Spätné roky', 'buď máš desať súborov, alebo jeden neprehľadný'],
        ]}
      />
      <P>
        Ak nie si ani v jednom riadku, zostaň pri Exceli. Vážne. Meniť nástroj bez dôvodu je
        len práca navyše.
      </P>

      <H2 id="housio">Ako to rieši Housio</H2>
      <P>
        Housio je aplikácia, ktorú staviame okolo tohto problému — tu je, čo z tých štyroch
        pilierov pokrýva a ako.
      </P>
      <Seznam>
        <Polozka>
          <strong>Všetko pri byte, nie pri type záznamu.</strong> Každá nehnuteľnosť má kartu
          so záložkami: nájomcovia, zmluvy, platby, výdavky, energie, poistenie, revízie, dokumenty.
          Na otázku „koľko ma vlani stál ten byt v Michálkoviciach“ sa odpovedá z jedného miesta.
        </Polozka>
        <Polozka>
          <strong>Termíny sú vidieť samy.</strong> Končiace zmluvy a prepadnuté alebo blížiace sa
          revízie svietia v prehľade bez toho, aby si na ne musel kliknúť.
        </Polozka>
        <Polozka>
          <strong>Nájomné a zálohy oddelene od začiatku.</strong> Predpis vychádza zo zmluvy
          a oproti nemu sa zapisuje, čo naozaj prišlo. Rozdiel je vidieť na prvý pohľad.
        </Polozka>
        <Polozka>
          <strong>Doklady sa tlačia z dát, ktoré už máš.</strong> Potvrdenie o zaplatení nájmu,
          faktúra, ročné vyúčtovanie služieb, potvrdenie o prijatí
          aj vrátení <OdkazClanek slug="jistota-kauce">kaucie</OdkazClanek> s rozpisom odpočtov
          a úroku. Nič sa neprepisuje, takže doklad nemôže hovoriť niečo iné než
          evidencia.
        </Polozka>
        <Polozka>
          <strong>Export do Excelu kedykoľvek.</strong> Celé portfólio alebo jedna nehnuteľnosť,
          po hárkoch. Pre účtovníka, pre spoluvlastníka alebo jednoducho preto, že chceš svoje dáta mať.
        </Polozka>
        <Polozka>
          <strong>Prístup pre vlastníka a pre tím.</strong> Majiteľ bytu, ktorý ti ho zveril,
          si môže sám zobraziť obsadenosť a výsledok — bez toho, aby videl tvoje ostatné byty.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Najčastejší scenár, kvôli ktorému si ľudia Housio zakladajú, nie je „chcem modernú
          aplikáciu“. Je to: v marci sedia nad daňovým priznaním, majú príjmy v banke, výdavky
          v troch zložkách a časť faktúr vo fotkách v telefóne — a sľúbia si, že budúci rok
          už takto nie.
        </p>
      </Ramecek>

      <H2 id="nedela">Čo Housio nerobí</H2>
      <P>
        Toto je časť, ktorú väčšina produktových textov vynechá, a pritom rozhoduje, či
        pre teba nástroj dáva zmysel.
      </P>
      <Seznam>
        <Polozka>
          <strong>Nepáruje platby z banky.</strong> Napojenie na banku nemáme, platby sa zapisujú.
          Kým ho nebudeme mať naozaj, nebudeme ho sľubovať.
        </Polozka>
        <Polozka>
          <strong>Neponúka vzory zmlúv.</strong> Vzor, ktorý neprešiel advokátom, je na súde skôr
          riziko než pomoc. Housio zmluvy eviduje a pracuje s ich číslami, právnika nenahrádza.
        </Polozka>
        <Polozka>
          <strong>Neriadi rezervácie.</strong> Pri krátkodobom prenájme eviduje pobyty a vie
          načítať obsadenosť z kalendára Airbnb alebo Booking.com, ale rezervačný systém to nie je.
        </Polozka>
        <Polozka>
          <strong>Nerobí za teba rozhodnutia.</strong> Či je oprava
          <OdkazHeslo slug="technicke-zhodnoceni"> technické zhodnotenie</OdkazHeslo>, či
          dať výpoveď a akú sadzbu úroku použiť pri kaucii — to zostáva na tebe a na tvojom
          poradcovi. Housio dá podklad.
        </Polozka>
        <Polozka>
          <strong>Nie je účtovný program.</strong> S DPH nepracuje a podvojné účtovníctvo nevedie.
          Ak prenajímaš nebytové priestory ako platiteľ DPH, potrebuješ niečo iné.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Jedna nehnuteľnosť je v Housiu zadarmo navždy a bez karty — dosť na to, aby si zistil,
          či ti to sedí, skôr než doň prepíšeš celé portfólio. A keby nie, všetko si
          vyexportuješ do Excelu a odídeš.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="8. 10. 2026" zdroje={META.zdroje} />
    </>
  )
}
