import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'plisen-v-byte',
  nadpis: 'Pleseň v prenajatom byte v Česku: kto za ňu môže a ako to riešiť',
  perex: 'Pleseň je jeden z najčastejších sporov medzi prenajímateľom a nájomcom. Raz za ňu môže dom, inokedy spôsob bývania. Ako spoznať, o ktorý prípad ide, čo hovorí zákon, ako pleseň zdokumentovať a ako sa vyhnúť sporu o kauciu.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'pricina', nadpis: 'Odkiaľ sa pleseň berie' },
    { id: 'kdo', nadpis: 'Kto za ňu zodpovedá' },
    { id: 'oznameni', nadpis: 'Nájomca musí pleseň nahlásiť' },
    { id: 'dokumentace', nadpis: 'Ako pleseň zdokumentovať' },
    { id: 'sleva', nadpis: 'Zľava z nájomného a oprava na tvoj účet' },
    { id: 'kauce', nadpis: 'Pleseň a spor o kauciu' },
    { id: 'prevence', nadpis: 'Prevencia a čo napísať do zmluvy' },
  ],
  faq: [
    {
      otazka: 'Kto platí odstránenie plesne v nájomnom byte?',
      odpoved: 'Záleží na príčine. Keď pleseň vznikla pre vadu bytu alebo domu, napríklad zatekanie, netesné okná alebo tepelný most, odstraňuje ju prenajímateľ. Keď vznikla nesprávnym užívaním, typicky málo vetraným a málo vykurovaným bytom, nesie následky nájomca.',
    },
    {
      otazka: 'Môže nájomca kvôli plesni požadovať zľavu z nájomného?',
      odpoved: 'Áno, ak ide o podstatnú vadu, ktorú má odstrániť prenajímateľ, nájomca ju včas oznámil a prenajímateľ ju neodstránil bez zbytočného odkladu a riadne. Keď nájomca vadu neoznámil bez zbytočného odkladu, nárok na náhradu nákladov stráca.',
    },
    {
      otazka: 'Môžem si za pleseň strhnúť peniaze z kaucie?',
      odpoved: 'Len keď za pleseň zodpovedá nájomca a vznikla tým škoda nad rámec bežného opotrebovania. Musíš to vedieť doložiť, ideálne preberacím protokolom s fotkami z nasťahovania a zo sťahovania. Pleseň z vady domu z kaucie strhnúť nejde.',
    },
    {
      otazka: 'Čo ak za pleseň môže vada v spoločných častiach domu?',
      odpoved: 'Voči nájomcovi ju riešiš ty, pretože ty mu zodpovedáš za stav bytu. Opravu strechy, fasády alebo stúpačiek však musíš presadiť v spoločenstve vlastníkov alebo u správcu domu. Upozorni ich písomne a prilož fotky.',
    },
    {
      otazka: 'Stačí pleseň len pretrieť protiplesňovou farbou?',
      odpoved: 'Ako prvá pomoc áno, ako riešenie nie. Keď príčina trvá, pleseň sa vráti. Najprv zisti, odkiaľ ide vlhkosť, a až potom opravuj a maľuj. Pri opakovanej plesni sa oplatí nechať ju posúdiť odborníkom.',
    },
  ],
  zdroje: [
    '§ 2208, § 2219, § 2254, § 2257, § 2264, § 2265, § 2267 a § 2293 českého Občianskeho zákonníka (zákon č. 89/2012 Sb.)',
    'leták českého verejného ochrancu práv „Plíseň v bytě a jiné (stavební) závady“',
  ],
}

export default function PlisenVByte() {
  return (
    <>
      <Perex>
        Nájomca pošle fotku čierneho rohu v spálni a pýta sa, kedy to prídeš opraviť. Ty si
        pomyslíš, že by stačilo viac vetrať. Kto má pravdu? Niekedy on, niekedy ty a často trochu obaja.
        Pleseň nie je otázka názoru, ale príčiny. A tú treba zistiť skôr, než sa začnete hádať
        o peniaze.
      </Perex>

      <Shrnuti>
        <li>Pleseň z vady bytu alebo domu (zatekanie, netesné okná, tepelný most) ide za tebou.</li>
        <li>Pleseň z nesprávneho užívania (málo vetrania a kúrenia, sušenie bielizne) ide za nájomcom.</li>
        <li>Nájomca musí vadu oznámiť bez zbytočného odkladu, inak prichádza o náhradu nákladov a prípadne aj o zľavu.</li>
        <li>Bez fotiek a preberacieho protokolu prehráš každý spor o kauciu.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="pricina">Odkiaľ sa pleseň berie</H2>
      <P>
        Pleseň potrebuje vlhkosť. Tá sa do bytu dostane dvoma cestami: zvonku, pre stav
        domu, alebo zvnútra, pre to, ako sa v byte žije. Český verejný ochranca práv (veřejný
        ochránce práv) to vo svojom letáku zhŕňa rovnako: príčinou bývajú stavebné chyby aj nesprávne
        užívanie bytu.
      </P>
      <Tabulka
        hlavicka={['Vada bytu alebo domu', 'Spôsob užívania']}
        radky={[
          ['zatekanie strechou, balkónom alebo od suseda', 'málo vetrania, hlavne v zime'],
          ['netesnosti okolo okien, netesné potrubie', 'nedostatočné vykurovanie, vypnuté kúrenie v časti bytu'],
          ['tepelné mosty, zlá izolácia domu', 'sušenie bielizne v byte bez vetrania'],
          ['vlhké murivo, porušená izolácia základov', 'nábytok natesno pri studenej obvodovej stene'],
          ['nefunkčné odvetranie kúpeľne', 'varenie a sprchovanie bez odvetrania'],
        ]}
      />
      <P>
        Pár vodidiel, ktoré pomôžu príčinu odhadnúť ešte pred odborníkom:
      </P>
      <Seznam>
        <Polozka>
          <strong>Kde pleseň je.</strong> Roh obvodovej steny, ostenie okien alebo miesto pod stropom
          na poslednom poschodí ukazujú skôr na tepelný most alebo zatekanie. Pleseň za skriňou alebo
          na miestach, kde sa suší bielizeň, ukazuje skôr na užívanie.
        </Polozka>
        <Polozka>
          <strong>Či bola v byte aj predtým.</strong> Keď sa objavuje u každého nájomcu na
          rovnakom mieste, problém je najskôr v dome.
        </Polozka>
        <Polozka>
          <strong>Či sa v byte niečo zmenilo.</strong> Nové plastové okná bez vetrania alebo
          utesnené vetracie mriežky dokážu z predtým suchého bytu urobiť vlhký.
        </Polozka>
        <Polozka>
          <strong>Ako v byte bývajú.</strong> Štyria ľudia v garsónke so sušiakom v obývačke vytvoria
          viac vlhkosti než jeden človek, ktorý chodí len spať.
        </Polozka>
      </Seznam>

      <H2 id="kdo">Kto za ňu zodpovedá</H2>
      <P>
        Základ je v <Zakon>§ 2257</Zakon> českého Občianskeho zákonníka. Prenajímateľ udržiava počas
        nájmu byt a dom v stave spôsobilom na užívanie. Nájomca vykonáva a hradí len bežnú
        údržbu a drobné opravy súvisiace s užívaním bytu.
      </P>
      <H3>Pleseň z vady bytu alebo domu</H3>
      <P>
        Keď pleseň spôsobuje zatekanie, tepelný most alebo netesné okno, ide o vadu, ktorú máš
        odstrániť ty, a to v primeranom čase potom, čo ti ju nájomca oznámil (<Zakon>§ 2265 ods. 1</Zakon>).
        Ak je príčina v spoločných častiach domu, napríklad v streche alebo fasáde, voči
        nájomcovi za ňu stále zodpovedáš ty. Opravu však musíš presadiť v{' '}
        <OdkazHeslo slug="svj">spoločenstve vlastníkov</OdkazHeslo> (SVJ) alebo u správcu domu.
      </P>
      <H3>Pleseň z nesprávneho užívania</H3>
      <P>
        Nájomca má byt užívať riadne v súlade so zmluvou (<Zakon>§ 2255</Zakon>). Keď pleseň
        vznikla tým, že byt nevetral a nekúril, ide o poškodenie, za ktoré zodpovedá on. Má ho
        odstrániť sám. Keď to neurobí, odstrániš ho ty na jeho náklady (<Zakon>§ 2267</Zakon>).
      </P>
      <Ramecek druh="pozor">
        <p>
          Veľa prípadov je napoly. Byt má slabšie miesto pri okne a nájomca k tomu málo vetrá. Pleseň
          by bez jedného ani druhého nevznikla. Tu sa oplatí skôr dohoda než spor: ty opravíš
          slabé miesto, nájomca upraví vetranie a náklady na vymaľovanie si rozdelíte.
        </p>
      </Ramecek>

      <H2 id="oznameni">Nájomca musí pleseň nahlásiť</H2>
      <P>
        Povinnosť oznámiť vadu má nájomca priamo zo zákona (<Zakon>§ 2264 ods. 1</Zakon>):
      </P>
      <Seznam>
        <Polozka>
          vadu, ktorú treba odstrániť bez omeškania, napríklad zatekanie, oznámi <strong>ihneď</strong>,
        </Polozka>
        <Polozka>
          inú vadu, ktorá bráni obvyklému bývaniu, oznámi <strong>bez zbytočného odkladu</strong>.
        </Polozka>
      </Seznam>
      <P>
        Pri zatekaní má navyše urobiť to, čo sa dá rozumne čakať, aby nevznikla ďalšia škoda. Napríklad
        dať pod kvapkajúci strop vedro a zavolať ti. Náklady na to mu nahradíš, ak vadu
        nespôsobil sám (<Zakon>§ 2264 ods. 2</Zakon>).
      </P>
      <P>
        Čo ak nájomca mlčí? Ak vadu neoznámil bez zbytočného odkladu potom, čo ju pri riadnej
        starostlivosti mohol zistiť, nemá právo na náhradu nákladov. A keď ju potom odstráni sám, nemá právo
        ani na zľavu z nájomného (<Zakon>§ 2265 ods. 3</Zakon>). Pleseň, ktorá sa rok potichu
        rozliezala po stene, tak ide aspoň sčasti za ním, aj keď jej príčinou bola vada domu.
      </P>

      <H2 id="dokumentace">Ako pleseň zdokumentovať</H2>
      <P>
        Spor o pleseň sa rozhoduje podľa toho, kto má lepšie podklady. Hneď ako sa o plesni dozvieš:
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Dohodni si prehliadku.</strong> Keď ju oznámiš vopred v primeranom čase, nájomca
          ti ju musí v nevyhnutnom rozsahu umožniť, rovnako ako prístup kvôli oprave
          (<Zakon>§ 2219 ods. 1</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Fotografuj s dátumom.</strong> Celok miestnosti, aby bolo vidieť, kde pleseň je,
          a detail s niečím na porovnanie veľkosti. Odfoť aj okolie: sušiak, nábytok pri stene, stav okien,
          vetracie mriežky.
        </Polozka>
        <Polozka>
          <strong>Zmeraj vlhkosť.</strong> Obyčajný izbový vlhkomer nič nedokazuje sám osebe,
          ale opakované meranie v rovnakom čase dá obraz, ako sa v byte žije.
        </Polozka>
        <Polozka>
          <strong>Zapíš, čo ste si povedali.</strong> Stručný e-mail po prehliadke: čo si videl,
          čo urobíš ty, čo má urobiť nájomca a dokedy. Písomná stopa je viac než akákoľvek spomienka.
        </Polozka>
        <Polozka>
          <strong>Pri opakovanej plesni prizvi odborníka.</strong> Stavebno-technický prieskum alebo
          termovízna snímka ukáže tepelné mosty a zatekanie. Stojí peniaze, ale v spore má
          väčšiu váhu než tvoja fotka aj tvrdenie nájomcu.
        </Polozka>
      </Seznam>
      <P>
        Najcennejší dokument však vzniká skôr, než nejaká pleseň je. Je
        to <OdkazClanek slug="predavaci-protokol">preberací protokol</OdkazClanek> s fotkami
        z nasťahovania. Keď v ňom máš čisté rohy a suché ostenie, máš dôkaz, v akom stave byt nájomca prevzal.
      </P>

      <H2 id="sleva">Zľava z nájomného a oprava na tvoj účet</H2>
      <P>
        Keď ide o vadu, ktorú máš odstrániť ty, a neodstrániš ju bez zbytočného odkladu
        a riadne, môže ju nájomca odstrániť sám a chcieť náhradu odôvodnených nákladov, prípadne
        zľavu z nájomného. To neplatí, ak vada nie je podstatná (<Zakon>§ 2265 ods. 2</Zakon>).
        Všeobecný postup pri hlásených vadách je v článku
        o <OdkazClanek slug="zavady-a-opravy">poruchách a opravách</OdkazClanek>.
      </P>
      <Seznam>
        <Polozka>
          <strong>Započítanie.</strong> Nájomca si môže to, čo od teba žiada, započítať proti nájomnému,
          najviac do výšky jedného mesačného nájomného (<Zakon>§ 2208 ods. 2</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Šesť mesiacov.</strong> Nárok musí nájomca uplatniť do šiestich mesiacov od chvíle,
          keď vadu zistil alebo mohol zistiť. Ak to nestihne a ty oneskorené uplatnenie namietneš,
          súd mu ho neprizná (<Zakon>§ 2208 ods. 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Výška zľavy.</strong> Zákon pre byty pevné percento nestanovuje. Záleží na tom, ako
          veľmi vada bývanie obmedzuje: inak pleseň v rohu kúpeľne, inak neobývateľná spálňa.
        </Polozka>
        <Polozka>
          <strong>Krajný prípad.</strong> Keď vadu neodstrániš ani v dodatočnej lehote a ide
          o hrubé porušenie tvojich povinností, môže nájomca vypovedať nájom bez výpovednej lehoty
          (<Zakon>§ 2266</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Nájomné je 16 000 Kč. V januári nájomca nahlási pleseň v spálni pod strechou, pretože
          zateká. Na opravu strechy čakáš tri mesiace na SVJ a spálňa sa medzitým takmer nedá
          používať. Rozumná dohoda je napríklad zľava 2 000 Kč mesačne do opravy, teda 6 000 Kč.
          Dohodnúť sa a mať to v e-maile vyjde lacnejšie než čakať, či si nájomca
          nezačne sám strhávať z nájomného.
        </p>
      </Ramecek>

      <H2 id="kauce">Pleseň a spor o kauciu</H2>
      <P>
        Pri skončení nájmu vraciaš <OdkazHeslo slug="jistota">zábezpeku</OdkazHeslo> (jistota) a započítaš
        si z nej, čo ti nájomca z nájmu dlží (<Zakon>§ 2254 ods. 2</Zakon>). Nájomca ti má byt
        vrátiť v stave, v akom ho prevzal, s výnimkou bežného opotrebovania a vád, ktoré si mal
        odstrániť ty (<Zakon>§ 2293 ods. 1</Zakon>).
      </P>
      <P>
        Z toho plynú dve pravidlá:
      </P>
      <Seznam>
        <Polozka>
          <strong>Pleseň z vady domu z kaucie nestrhneš.</strong> To je vada, ktorú máš odstrániť
          ty, a zákon ju výslovne vyníma.
        </Polozka>
        <Polozka>
          <strong>Pleseň zo zanedbaného vetrania strhnúť môžeš,</strong> ale len ak vieš doložiť
          tri veci: že pri nasťahovaní nebola, že vznikla užívaním a koľko stálo jej odstránenie.
          Teda protokol s fotkami, záznam z prehliadky a faktúru.
        </Polozka>
      </Seznam>
      <P>
        Zašednutá maľovka po rokoch bývania je <OdkazHeslo slug="bezne-opotrebeni">bežné opotrebovanie</OdkazHeslo>.
        Pleseň, ktorú nájomca roky neriešil a nenahlásil, už nie. Podrobne o tom, čo a ako z kaucie
        strhávať, píšeme v článku o <OdkazClanek slug="jistota-kauce">zábezpeke</OdkazClanek>.
      </P>

      <H2 id="prevence">Prevencia a čo napísať do zmluvy</H2>
      <H3>Čo môžeš urobiť ty</H3>
      <Seznam>
        <Polozka>Nechaj skontrolovať a opraviť známe slabé miesta skôr, než sa nasťahuje ďalší nájomca.</Polozka>
        <Polozka>Sleduj odvetranie kúpeľne a kuchyne. Funkčný ventilátor je lacnejší než nové maľovanie.</Polozka>
        <Polozka>Pri nových oknách počítaj s tým, že byt bude treba viac vetrať, a povedz to nájomcovi.</Polozka>
        <Polozka>Pri odovzdaní bytu nájomcovi ukáž, kde sú rizikové kúty, a daj mu jednoduché pokyny na vetranie a kúrenie.</Polozka>
      </Seznam>
      <H3>Čo dať do zmluvy</H3>
      <Seznam>
        <Polozka>
          <strong>Ako byt užívať.</strong> Pravidelné vetranie, vykurovanie všetkých miestností vo vykurovacej sezóne,
          nesušiť bielizeň bez vetrania. Je to konkretizácia riadneho užívania, nie nová povinnosť navyše.
        </Polozka>
        <Polozka>
          <strong>Ako a kam hlásiť vady.</strong> Napríklad e-mailom s fotkou. Zákonná povinnosť oznámiť
          vadu platí aj bez toho, ale dohodnutý kanál pomôže v spore doložiť, kedy sa o vade hovorilo.
        </Polozka>
        <Polozka>
          <strong>Prístup kvôli kontrole.</strong> Ako dlho vopred prehliadku ohlásiš. Zákonné
          pravidlo „v primeranom čase“ si tým spresníte.
        </Polozka>
      </Seznam>
      <P>
        Zmluvou však neprenesieš na nájomcu zodpovednosť za vady domu. Na dojednania, ktoré
        skracujú práva nájomcu bytu, sa neprihliada (<Zakon>§ 2235 ods. 1</Zakon>). Veta „za
        pleseň zodpovedá vždy nájomca“ ti tak na súde nepomôže. Čo ďalšie do zmluvy patrí, nájdeš
        v článku o <OdkazClanek slug="najemni-smlouva">nájomnej zmluve</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          V Housiu si k nehnuteľnosti ukladáš dokumenty a poznámky, takže preberací protokol, fotky
          z prehliadky aj posudok máš na jednom mieste. Faktúry za odstránenie plesne zapíšeš do výdavkov
          ku konkrétnemu bytu a pri skončení nájmu v Housiu pripravíš vyúčtovanie kaucie.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
