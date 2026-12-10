import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'plisen-v-byte',
  nadpis: 'Plíseň v pronajatém bytě: kdo za ni může a jak to řešit',
  perex: 'Plíseň je jeden z nejčastějších sporů mezi pronajímatelem a nájemníkem. Jednou za ni může dům, jindy způsob bydlení. Jak poznat, o který případ jde, co říká zákon, jak plíseň zdokumentovat a jak se vyhnout sporu o kauci.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'pricina', nadpis: 'Odkud se plíseň bere' },
    { id: 'kdo', nadpis: 'Kdo za ni odpovídá' },
    { id: 'oznameni', nadpis: 'Nájemník musí plíseň nahlásit' },
    { id: 'dokumentace', nadpis: 'Jak plíseň zdokumentovat' },
    { id: 'sleva', nadpis: 'Sleva z nájemného a oprava na tvůj účet' },
    { id: 'kauce', nadpis: 'Plíseň a spor o kauci' },
    { id: 'prevence', nadpis: 'Prevence a co napsat do smlouvy' },
  ],
  faq: [
    {
      otazka: 'Kdo platí odstranění plísně v nájemním bytě?',
      odpoved: 'Záleží na příčině. Když plíseň vznikla kvůli vadě bytu nebo domu, třeba zatékání, netěsným oknům nebo tepelnému mostu, odstraňuje ji pronajímatel. Když vznikla špatným užíváním, typicky málo větraným a málo vytápěným bytem, nese následky nájemník.',
    },
    {
      otazka: 'Může nájemník kvůli plísni požadovat slevu z nájemného?',
      odpoved: 'Ano, pokud jde o podstatnou vadu, kterou má odstranit pronajímatel, nájemník ji včas oznámil a pronajímatel ji neodstranil bez zbytečného odkladu a řádně. Když nájemník vadu neoznámil bez zbytečného odkladu, nárok na náhradu nákladů ztrácí.',
    },
    {
      otazka: 'Můžu si za plíseň strhnout peníze z kauce?',
      odpoved: 'Jen když za plíseň odpovídá nájemník a vznikla tím škoda nad rámec běžného opotřebení. Musíš to umět doložit, ideálně předávacím protokolem s fotkami z nastěhování a ze stěhování. Plíseň z vady domu z kauce strhnout nejde.',
    },
    {
      otazka: 'Co když za plíseň může vada ve společných částech domu?',
      odpoved: 'Vůči nájemníkovi ji řešíš ty, protože ty mu odpovídáš za stav bytu. Opravu střechy, fasády nebo stoupaček ale musíš prosadit u společenství vlastníků nebo správce domu. Upozorni je písemně a přilož fotky.',
    },
    {
      otazka: 'Stačí plíseň jen přetřít protiplísňovou barvou?',
      odpoved: 'Jako první pomoc ano, jako řešení ne. Když příčina trvá, plíseň se vrátí. Nejdřív zjisti, odkud vlhkost jde, a teprve potom opravuj a maluj. U opakované plísně se vyplatí nechat ji posoudit odborníkem.',
    },
  ],
  zdroje: [
    '§ 2208, § 2219, § 2254, § 2257, § 2264, § 2265, § 2267 a § 2293 občanského zákoníku (zákon č. 89/2012 Sb.)',
    'leták veřejného ochránce práv „Plíseň v bytě a jiné (stavební) závady“',
  ],
}

export default function PlisenVByte() {
  return (
    <>
      <Perex>
        Nájemník pošle fotku černého rohu v ložnici a ptá se, kdy to přijdeš opravit. Ty si
        pomyslíš, že by stačilo víc větrat. Kdo má pravdu? Někdy on, někdy ty a často trochu oba.
        Plíseň není otázka názoru, ale příčiny. A tu je potřeba zjistit dřív, než se začnete hádat
        o peníze.
      </Perex>

      <Shrnuti>
        <li>Plíseň z vady bytu nebo domu (zatékání, netěsná okna, tepelný most) jde za tebou.</li>
        <li>Plíseň ze špatného užívání (málo větrání a topení, sušení prádla) jde za nájemníkem.</li>
        <li>Nájemník musí vadu oznámit bez zbytečného odkladu, jinak přichází o náhradu nákladů a případně i o slevu.</li>
        <li>Bez fotek a předávacího protokolu prohraješ každý spor o kauci.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="pricina">Odkud se plíseň bere</H2>
      <P>
        Plíseň potřebuje vlhkost. Ta se do bytu dostane dvěma cestami: zvenku, kvůli stavu
        domu, nebo zevnitř, kvůli tomu, jak se v bytě žije. Veřejný ochránce práv to ve svém
        letáku shrnuje stejně: příčinou bývají stavební závady i nesprávné užívání bytu.
      </P>
      <Tabulka
        hlavicka={['Vada bytu nebo domu', 'Způsob užívání']}
        radky={[
          ['zatékání střechou, balkonem nebo od souseda', 'málo větrání, hlavně v zimě'],
          ['netěsnosti kolem oken, netěsné potrubí', 'nedostatečné vytápění, vypnuté topení v části bytu'],
          ['tepelné mosty, špatná izolace domu', 'sušení prádla v bytě bez větrání'],
          ['vlhké zdivo, porušená izolace základů', 'nábytek natěsno u studené obvodové zdi'],
          ['nefunkční odvětrání koupelny', 'vaření a sprchování bez odvětrání'],
        ]}
      />
      <P>
        Pár vodítek, která pomůžou příčinu odhadnout ještě před odborníkem:
      </P>
      <Seznam>
        <Polozka>
          <strong>Kde plíseň je.</strong> Roh obvodové zdi, ostění oken nebo místo pod stropem
          v posledním patře ukazují spíš na tepelný most nebo zatékání. Plíseň za skříní nebo
          na místech, kde se suší prádlo, ukazuje spíš na užívání.
        </Polozka>
        <Polozka>
          <strong>Jestli byla v bytě i dřív.</strong> Když se objevuje u každého nájemníka na
          stejném místě, je problém nejspíš v domě.
        </Polozka>
        <Polozka>
          <strong>Jestli se změnilo něco v bytě.</strong> Nová plastová okna bez větrání nebo
          utěsněné větrací mřížky umí z dříve suchého bytu udělat vlhký.
        </Polozka>
        <Polozka>
          <strong>Jak v bytě bydlí.</strong> Čtyři lidé v 1+kk se sušákem v obýváku vytvoří
          vlhkosti víc než jeden člověk, který chodí jen spát.
        </Polozka>
      </Seznam>

      <H2 id="kdo">Kdo za ni odpovídá</H2>
      <P>
        Základ je v <Zakon>§ 2257</Zakon> občanského zákoníku. Pronajímatel udržuje po dobu
        nájmu byt a dům ve stavu způsobilém k užívání. Nájemník provádí a hradí jen běžnou
        údržbu a drobné opravy související s užíváním bytu.
      </P>
      <H3>Plíseň z vady bytu nebo domu</H3>
      <P>
        Když plíseň způsobuje zatékání, tepelný most nebo netěsné okno, jde o vadu, kterou máš
        odstranit ty, a to v přiměřené době poté, co ti ji nájemník oznámil (<Zakon>§ 2265 odst. 1</Zakon>).
        Pokud je příčina ve společných částech domu, třeba ve střeše nebo fasádě, vůči
        nájemníkovi za ni pořád odpovídáš ty. Opravu ale musíš prosadit u{' '}
        <OdkazHeslo slug="svj">společenství vlastníků</OdkazHeslo> nebo správce domu.
      </P>
      <H3>Plíseň ze špatného užívání</H3>
      <P>
        Nájemník má byt užívat řádně v souladu se smlouvou (<Zakon>§ 2255</Zakon>). Když plíseň
        vznikla tím, že byt nevětral a netopil, jde o poškození, za které odpovídá on. Má ho
        odstranit sám. Když to neudělá, odstraníš ho ty na jeho náklady (<Zakon>§ 2267</Zakon>).
      </P>
      <Ramecek druh="pozor">
        <p>
          Hodně případů je napůl. Byt má slabší místo u okna a nájemník k tomu málo větrá. Plíseň
          by bez jednoho ani druhého nevznikla. Tady se vyplatí spíš dohoda než spor: ty opravíš
          slabé místo, nájemník upraví větrání a náklady na vymalování si rozdělíte.
        </p>
      </Ramecek>

      <H2 id="oznameni">Nájemník musí plíseň nahlásit</H2>
      <P>
        Povinnost oznámit vadu má nájemník přímo ze zákona (<Zakon>§ 2264 odst. 1</Zakon>):
      </P>
      <Seznam>
        <Polozka>
          vadu, kterou je potřeba odstranit bez prodlení, třeba zatékání, oznámí <strong>ihned</strong>,
        </Polozka>
        <Polozka>
          jinou vadu, která brání obvyklému bydlení, oznámí <strong>bez zbytečného odkladu</strong>.
        </Polozka>
      </Seznam>
      <P>
        U zatékání má navíc udělat to, co se dá rozumně čekat, aby nevznikla další škoda. Třeba
        dát pod kapající strop kbelík a zavolat ti. Náklady na to mu nahradíš, pokud vadu
        nezpůsobil sám (<Zakon>§ 2264 odst. 2</Zakon>).
      </P>
      <P>
        Co když nájemník mlčí? Pokud vadu neoznámil bez zbytečného odkladu poté, co ji při řádné
        péči mohl zjistit, nemá právo na náhradu nákladů. A když ji pak odstraní sám, nemá právo
        ani na slevu z nájemného (<Zakon>§ 2265 odst. 3</Zakon>). Plíseň, která se rok potichu
        rozlézala po stěně, tak jde aspoň zčásti za ním, i když její příčinou byla vada domu.
      </P>

      <H2 id="dokumentace">Jak plíseň zdokumentovat</H2>
      <P>
        Spor o plíseň se rozhoduje podle toho, kdo má lepší podklady. Jakmile se o plísni dozvíš:
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Domluv si prohlídku.</strong> Když ji oznámíš předem v přiměřené době, nájemník
          ti ji musí v nezbytném rozsahu umožnit, stejně jako přístup kvůli opravě
          (<Zakon>§ 2219 odst. 1</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Fotografuj s datem.</strong> Celek místnosti, aby bylo vidět, kde plíseň je,
          a detail s něčím pro měřítko. Vyfoť i okolí: sušák, nábytek u zdi, stav oken, větrací
          mřížky.
        </Polozka>
        <Polozka>
          <strong>Změř vlhkost.</strong> Obyčejný pokojový vlhkoměr nic nedokazuje sám o sobě,
          ale opakované měření ve stejném čase dá obrázek, jak se v bytě žije.
        </Polozka>
        <Polozka>
          <strong>Zapiš, co jste si řekli.</strong> Stručný e-mail po prohlídce: co jsi viděl,
          co uděláš ty, co má udělat nájemník a do kdy. Písemná stopa je víc než sebelepší vzpomínka.
        </Polozka>
        <Polozka>
          <strong>U opakované plísně přizvi odborníka.</strong> Stavebně technický průzkum nebo
          termovizní snímek ukáže tepelné mosty a zatékání. Stojí peníze, ale ve sporu má
          větší váhu než tvoje fotka i nájemníkovo tvrzení.
        </Polozka>
      </Seznam>
      <P>
        Nejcennější dokument ale vzniká dřív, než nějaká plíseň je. Je
        to <OdkazClanek slug="predavaci-protokol">předávací protokol</OdkazClanek> s fotkami
        z nastěhování. Když v něm máš čisté rohy a suché ostění, máš důkaz, v jakém stavu byt nájemník převzal.
      </P>

      <H2 id="sleva">Sleva z nájemného a oprava na tvůj účet</H2>
      <P>
        Když jde o vadu, kterou máš odstranit ty, a neodstraníš ji bez zbytečného odkladu
        a řádně, může ji nájemník odstranit sám a chtít náhradu odůvodněných nákladů, případně
        slevu z nájemného. To neplatí, pokud vada není podstatná (<Zakon>§ 2265 odst. 2</Zakon>).
        Obecný postup u hlášených vad je v článku
        o <OdkazClanek slug="zavady-a-opravy">závadách a opravách</OdkazClanek>.
      </P>
      <Seznam>
        <Polozka>
          <strong>Započtení.</strong> Nájemník si může to, co po tobě žádá, započíst proti nájemnému,
          nejvýš do výše jednoho měsíčního nájmu (<Zakon>§ 2208 odst. 2</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Šest měsíců.</strong> Nárok musí nájemník uplatnit do šesti měsíců od chvíle,
          kdy vadu zjistil nebo mohl zjistit. Pokud to nestihne a ty opožděné uplatnění namítneš,
          soud mu ho nepřizná (<Zakon>§ 2208 odst. 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Výše slevy.</strong> Zákon pro byty pevné procento nestanoví. Záleží na tom, jak
          moc vada bydlení omezuje: jinak plíseň v rohu koupelny, jinak neobyvatelná ložnice.
        </Polozka>
        <Polozka>
          <strong>Krajní případ.</strong> Když vadu neodstraníš ani v dodatečné lhůtě a jde
          o hrubé porušení tvých povinností, může nájemník vypovědět nájem bez výpovědní doby
          (<Zakon>§ 2266</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Nájemné je 16 000 Kč. V lednu nájemník nahlásí plíseň v ložnici pod střechou, protože
          zatéká. Na opravu střechy čekáš tři měsíce na SVJ a ložnice se mezitím skoro nedá
          používat. Rozumná dohoda je třeba sleva 2 000 Kč měsíčně do opravy, tedy 6 000 Kč.
          Dohodnout se a mít to v e-mailu vyjde levněji než čekat, jestli si nájemník
          nezačne sám strhávat z nájemného.
        </p>
      </Ramecek>

      <H2 id="kauce">Plíseň a spor o kauci</H2>
      <P>
        Při skončení nájmu vracíš <OdkazHeslo slug="jistota">jistotu</OdkazHeslo> a započítáš si
        z ní, co ti nájemník z nájmu dluží (<Zakon>§ 2254 odst. 2</Zakon>). Nájemník ti má byt
        vrátit ve stavu, v jakém ho převzal, s výjimkou běžného opotřebení a vad, které jsi měl
        odstranit ty (<Zakon>§ 2293 odst. 1</Zakon>).
      </P>
      <P>
        Z toho plynou dvě pravidla:
      </P>
      <Seznam>
        <Polozka>
          <strong>Plíseň z vady domu z kauce nestrhneš.</strong> To je vada, kterou máš odstranit
          ty, a zákon ji výslovně vyjímá.
        </Polozka>
        <Polozka>
          <strong>Plíseň ze zanedbaného větrání strhnout můžeš,</strong> ale jen pokud umíš doložit
          tři věci: že při nastěhování nebyla, že vznikla užíváním a kolik stálo její odstranění.
          Tedy protokol s fotkami, záznam z prohlídky a fakturu.
        </Polozka>
      </Seznam>
      <P>
        Zašlá malba po letech bydlení je <OdkazHeslo slug="bezne-opotrebeni">běžné opotřebení</OdkazHeslo>.
        Plíseň, kterou nájemník roky neřešil a nenahlásil, už ne. Podrobně o tom, co a jak z kauce
        strhávat, píšeme v článku o <OdkazClanek slug="jistota-kauce">jistotě</OdkazClanek>.
      </P>

      <H2 id="prevence">Prevence a co napsat do smlouvy</H2>
      <H3>Co můžeš udělat ty</H3>
      <Seznam>
        <Polozka>Nech zkontrolovat a opravit známá slabá místa dřív, než se nastěhuje další nájemník.</Polozka>
        <Polozka>Hlídej odvětrání koupelny a kuchyně. Funkční ventilátor je levnější než nové malování.</Polozka>
        <Polozka>U nových oken počítej s tím, že byt bude potřebovat víc větrat, a řekni to nájemníkovi.</Polozka>
        <Polozka>Při předání bytu nájemníkovi ukaž, kde jsou rizikové kouty, a dej mu jednoduché pokyny k větrání a topení.</Polozka>
      </Seznam>
      <H3>Co dát do smlouvy</H3>
      <Seznam>
        <Polozka>
          <strong>Jak byt užívat.</strong> Pravidelné větrání, vytápění všech místností v topné sezóně,
          nesušit prádlo bez větrání. Je to konkretizace řádného užívání, ne nová povinnost navíc.
        </Polozka>
        <Polozka>
          <strong>Jak a kam hlásit vady.</strong> Třeba e-mailem s fotkou. Zákonná povinnost oznámit
          vadu platí i bez toho, ale dohodnutý kanál pomůže ve sporu doložit, kdy se o vadě mluvilo.
        </Polozka>
        <Polozka>
          <strong>Přístup kvůli kontrole.</strong> Jak dlouho předem prohlídku ohlásíš. Zákonné
          pravidlo „v přiměřené době“ si tím zpřesníte.
        </Polozka>
      </Seznam>
      <P>
        Smlouvou ale nepřeneseš na nájemníka odpovědnost za vady domu. K ujednáním, která
        zkracují práva nájemce bytu, se nepřihlíží (<Zakon>§ 2235 odst. 1</Zakon>). Věta „za
        plíseň odpovídá vždy nájemce“ ti tak u soudu nepomůže. Co dalšího do smlouvy patří, najdeš
        v článku o <OdkazClanek slug="najemni-smlouva">nájemní smlouvě</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          V Housiu si k nemovitosti ukládáš dokumenty a poznámky, takže předávací protokol, fotky
          z prohlídky i posudek máš na jednom místě. Faktury za odstranění plísně zapíšeš do výdajů
          ke konkrétnímu bytu a při skončení nájmu v Housiu připravíš vyúčtování kauce.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
