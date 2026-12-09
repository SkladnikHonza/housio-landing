import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zavady-a-opravy',
  nadpis: 'Nájemník hlásí závadu: co musíš opravit, do kdy a co zaplatí on',
  perex: 'Teče bojler, nejde topení, praskla dlažba. Kdo opravu zařídí, kdo ji zaplatí a jak rychle musíš jednat. Co říká občanský zákoník o udržovací povinnosti, slevě z nájemného, havárii a vstupu do bytu a jak si to celé zdokumentovat.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kdo', nadpis: 'Kdo co opravuje' },
    { id: 'oznameni', nadpis: 'Jak a kdy má nájemník závadu nahlásit' },
    { id: 'lhuta', nadpis: 'Do kdy musíš opravit' },
    { id: 'nekonas', nadpis: 'Když neopravíš: oprava nájemníkem a sleva' },
    { id: 'havarie', nadpis: 'Havárie a vstup do bytu' },
    { id: 'zavinil', nadpis: 'Když závadu způsobil nájemník' },
    { id: 'dokumentace', nadpis: 'Komunikace a dokumentace' },
  ],
  faq: [
    {
      otazka: 'Do kdy musí pronajímatel opravit závadu v bytě?',
      odpoved: 'Zákon pevnou lhůtu nestanoví. Pronajímatel odstraní vadu „v přiměřené době“ poté, co mu ji nájemník oznámil. Co je přiměřené, záleží na závadě: nefunkční topení v lednu jinak než prasklá dlaždice na balkoně.',
    },
    {
      otazka: 'Může si nájemník závadu opravit sám a poslat mi fakturu?',
      odpoved: 'Ano, pokud mu ji pronajímatel po oznámení neodstranil bez zbytečného odkladu a řádně. Pak může vadu odstranit sám a chtít náhradu odůvodněných nákladů nebo slevu z nájemného. Neplatí to u nepodstatných vad a u vad, které nájemník neoznámil včas.',
    },
    {
      otazka: 'Smí si nájemník opravu strhnout z nájemného?',
      odpoved: 'Může si nárok započíst proti nájemnému, nejvýš do výše jednoho měsíčního nájmu. Nárok musí uplatnit do šesti měsíců od chvíle, kdy vadu zjistil nebo mohl zjistit, jinak mu ho soud na námitku pronajímatele nepřizná.',
    },
    {
      otazka: 'Můžu při havárii vejít do bytu bez nájemníka?',
      odpoved: 'Zákon říká, že předchozí oznámení se nevyžaduje, když je nezbytné zabránit škodě nebo hrozí nebezpečí z prodlení. I tak se snaž nájemníka zastihnout a do bytu jdi ideálně se svědkem. Při vážné havárii volej hasiče.',
    },
    {
      otazka: 'Kdo platí opravu, kterou způsobil nájemník?',
      odpoved: 'Nájemník. Poškození, za které odpovídá, má odstranit sám. Když to neudělá, odstraní ho pronajímatel na náklady nájemníka. Nezaplacenou částku si pronajímatel může při skončení nájmu započíst z jistoty.',
    },
  ],
  zdroje: [
    '§ 2208, § 2210, § 2219, § 2235, § 2257, § 2264 až § 2267 a § 2269 občanského zákoníku (zákon č. 89/2012 Sb.)',
    'nařízení vlády č. 308/2015 Sb., ve znění nařízení č. 493/2025 Sb.',
  ],
}

export default function ZavadyAOpravy() {
  return (
    <>
      <Perex>
        Telefon v sobotu večer: „Teče nám bojler.“ Nebo e-mail v pondělí: „Nejde zásuvka v kuchyni.“
        Závady k pronajímání patří a nedá se jim vyhnout. Dá se ale předem vědět, co je tvoje
        starost a co nájemníkova, jak rychle musíš jednat a co se stane, když nebudeš.
      </Perex>

      <Shrnuti>
        <li>Byt a dům udržuješ ve stavu způsobilém k užívání ty. Nájemník platí jen běžnou údržbu a drobné opravy.</li>
        <li>Nájemník musí závadu nahlásit: naléhavou ihned, ostatní bez zbytečného odkladu.</li>
        <li>Opravit musíš v přiměřené době. Když to neuděláš, může si nájemník opravit sám na tvůj účet nebo chtít slevu.</li>
        <li>Co nájemník rozbil, opraví on, nebo to opravíš ty na jeho náklady.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Kdo co opravuje</H2>
      <P>
        Pravidlo je v <Zakon>§ 2257</Zakon> občanského zákoníku. Pronajímatel udržuje po dobu
        nájmu byt a dům ve stavu způsobilém k užívání. Nájemník provádí a hradí <strong>pouze</strong> běžnou
        údržbu a drobné opravy související s užíváním bytu. Všechno ostatní je tvoje.
      </P>
      <Tabulka
        hlavicka={['Kdo', 'Co', 'Příklady']}
        radky={[
          ['Nájemník', 'běžná údržba', 'malování, čištění odpadů, výměna baterie v hlásiči kouře, čištění digestoře'],
          ['Nájemník', 'drobné opravy podle výčtu v nařízení', 'kliky, zámky, vypínače, zásuvky, sifony, baterie a sprchy'],
          ['Nájemník', 'ostatní opravy do 1 500 Kč', 'oprava myčky nebo pračky, pokud stojí do limitu'],
          ['Ty', 'všechno nad to', 'výměna bojleru, oprava rozvodů, radiátory, okna, oprava nad 1 500 Kč'],
          ['Ty', 'drobné opravy nad roční strop', 'co přesáhne 150 Kč na m² podlahové plochy za rok'],
        ]}
      />
      <P>
        Limity platí od 1. 1. 2026 podle nařízení vlády č. 308/2015 Sb. ve znění novely
        č. 493/2025 Sb. Co přesně je drobná oprava, jak se počítá roční strop a proč radiátory
        nikdy nejdou za nájemníkem, rozebíráme v článku
        o <OdkazClanek slug="drobne-opravy">drobných opravách</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Smlouvou si víc na nájemníka nepřehodíš. K ujednáním, která zkracují práva nájemce
          bytu, se nepřihlíží (<Zakon>§ 2235 odst. 1</Zakon>). Věta „nájemce hradí veškeré opravy“
          tedy neplatí a opravy nad zákonný rámec platíš dál ty.
        </p>
      </Ramecek>

      <H2 id="oznameni">Jak a kdy má nájemník závadu nahlásit</H2>
      <P>
        Povinnost hlásit závady má nájemník ze zákona (<Zakon>§ 2264 odst. 1</Zakon>):
      </P>
      <Seznam>
        <Polozka>
          poškození nebo vadu, kterou je třeba odstranit bez prodlení, oznámí <strong>ihned</strong>.
          Typicky teče voda, uniká plyn, jiskří elektřina,
        </Polozka>
        <Polozka>
          jinou vadu, která brání obvyklému bydlení, oznámí <strong>bez zbytečného odkladu</strong>.
        </Polozka>
      </Seznam>
      <P>
        U naléhavé vady má nájemník navíc udělat, co se od něj dá rozumně čekat, aby nevznikla
        další škoda: zavřít vodu, vypnout jistič. Účelně vynaložené náklady mu nahradíš, ledaže
        závadu způsobil on sám (<Zakon>§ 2264 odst. 2</Zakon>).
      </P>
      <P>
        Pozdní nahlášení má pro nájemníka následky. Kdo vadu neoznámí bez zbytečného odkladu
        poté, co ji při řádné péči mohl zjistit, nemá právo na náhradu nákladů. A když ji pak
        opraví sám, nemá právo ani na slevu z nájemného (<Zakon>§ 2265 odst. 3</Zakon>).
      </P>
      <P>
        Zákon nepředepisuje, jakou formou se má vada hlásit. Do smlouvy si proto napiš, kam
        a jak: e-mail s fotkou pro běžné závady, telefon pro havárie. Díky tomu se dá později
        doložit, kdy ses o závadě dozvěděl.
      </P>

      <H2 id="lhuta">Do kdy musíš opravit</H2>
      <P>
        Pronajímatel odstraní poškození nebo vadu „v přiměřené době“ poté, co mu ji nájemník
        oznámil (<Zakon>§ 2265 odst. 1</Zakon>). Pevnou lhůtu ve dnech zákon nedává. Přiměřenost
        se posuzuje podle toho, jak moc závada bydlení omezuje a jak rychle se dá rozumně opravit.
      </P>
      <Tabulka
        hlavicka={['Závada', 'Rozumná reakce']}
        radky={[
          ['Únik vody, plynu, nefunkční elektřina v celém bytě', 'hned, ještě ten den'],
          ['Nejde topení nebo teplá voda v zimě', 'během dní, ne týdnů'],
          ['Rozbitá lednice, pračka, nefunkční sporák', 'v řádu dnů až nižších týdnů'],
          ['Kosmetická vada, prasklá dlaždice, drhnoucí okno', 'klidně v řádu týdnů, po domluvě'],
        ]}
      />
      <P>
        Tabulka je praktické vodítko, ne zákonná norma. Když řemeslník nemá termín nebo se čeká
        na díl, napiš to nájemníkovi. Přiměřenost hodnotí soud podle okolností a doložená snaha
        o rychlou opravu hraje pro tebe.
      </P>
      <H3>Nezbytné opravy musí nájemník strpět</H3>
      <P>
        Opravu, kterou nejde odložit na dobu po skončení nájmu, musí nájemník strpět, i když mu
        způsobí obtíže (<Zakon>§ 2210 odst. 1</Zakon>). Trvá-li ale nepřiměřeně dlouho nebo
        ztěžuje užívání nad obvyklou míru, má nájemník právo na slevu z nájemného podle doby
        a rozsahu opravy (<Zakon>§ 2210 odst. 2</Zakon>). Výměna koupelny na tři týdny tak bez
        slevy obvykle neprojde.
      </P>

      <H2 id="nekonas">Když neopravíš: oprava nájemníkem a sleva</H2>
      <P>
        Neodstraníš-li vadu bez zbytečného odkladu a řádně, může ji nájemník odstranit sám
        a žádat náhradu odůvodněných nákladů, případně slevu z nájemného. To neplatí, když vada
        není podstatná (<Zakon>§ 2265 odst. 2</Zakon>).
      </P>
      <Seznam>
        <Polozka>
          <strong>Započtení proti nájemnému.</strong> Co nájemník po tobě žádá, si může započíst
          proti nájemnému, nejvýš do výše nájemného za jeden měsíc (<Zakon>§ 2208 odst. 2</Zakon>).
          Nečekej tedy, že ti po neřešené závadě přijde celé nájemné.
        </Polozka>
        <Polozka>
          <strong>Šestiměsíční lhůta.</strong> Nárok musí nájemník uplatnit do šesti měsíců od
          chvíle, kdy vadu zjistil nebo mohl zjistit. Když ho uplatní později a ty to namítneš,
          soud mu ho nepřizná (<Zakon>§ 2208 odst. 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Výpověď bez výpovědní doby.</strong> Když vadu neodstraníš ani v dodatečné lhůtě,
          nájemník ji nezpůsobil a jde o hrubé porušení tvých povinností, může nájem vypovědět bez
          výpovědní doby (<Zakon>§ 2266</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Nájemník v listopadu nahlásí, že nefunguje bojler. Ty ho dva týdny odkládáš. Nájemník
          zavolá instalatéra, oprava stojí 4 800 Kč a do nájmu 15 000 Kč zaplatí jen 10 200 Kč
          s vysvětlením, že si opravu započetl. Oprava je nad 1 500 Kč a bojler není drobnou
          opravou podle výčtu, takže jde za tebou. Nájemník oznámil včas a ty jsi nekonal. Započtení
          je v pořádku a spor bys nejspíš prohrál.
        </p>
      </Ramecek>
      <P>
        Sleva z nájemného nemá v zákoně pevné procento. Rozhoduje, jak moc a jak dlouho vada
        bydlení omezuje. Nejlevnější je se na ní domluvit sám a mít dohodu písemně, třeba
        v e-mailu.
      </P>

      <H2 id="havarie">Havárie a vstup do bytu</H2>
      <P>
        Běžně musíš prohlídku nebo opravu nájemníkovi oznámit předem v přiměřené době. Pak ti
        musí v nezbytném rozsahu umožnit prohlídku i přístup kvůli opravě nebo údržbě
        (<Zakon>§ 2219 odst. 1</Zakon>). Předchozí oznámení se nevyžaduje, když je nezbytné
        zabránit škodě nebo hrozí nebezpečí z prodlení. Pokud opravy způsobí nájemníkovi
        víc než nepodstatné obtíže, má právo na slevu (<Zakon>§ 2219 odst. 2</Zakon>).
      </P>
      <Seznam cislovany>
        <Polozka>Volej nájemníka. I když oznámení není potřeba, jeho přítomnost je pro obě strany nejbezpečnější.</Polozka>
        <Polozka>Pokud nejde zastihnout a z bytu teče voda nebo je cítit plyn, volej hasiče nebo pohotovost dodavatele.</Polozka>
        <Polozka>Když do bytu jdeš sám, vezmi si svědka, třeba souseda, a jen v nezbytném rozsahu.</Polozka>
        <Polozka>Všechno nafoť a nájemníkovi hned napiš, co se stalo, kdy jsi v bytě byl a co jsi udělal.</Polozka>
      </Seznam>
      <P>
        Mimo havárii do bytu bez nájemníkova souhlasu nechoď, ani když máš klíče. Byt je po dobu
        nájmu jeho domovem. Pomáhá i <Zakon>§ 2269</Zakon>: když má nájemník být pryč déle než
        dva měsíce a byt bude obtížně dostupný, musí ti to oznámit a určit osobu, která v nutném
        případě zajistí vstup. Když nikoho neurčí, je touto osobou pronajímatel.
      </P>
      <P>
        U havárie se vyplatí podívat do <OdkazHeslo slug="pojisteni-nemovitosti">pojištění
        nemovitosti</OdkazHeslo>. Vytopení souseda nebo prasklé potrubí často kryje, ale pojišťovna
        bude chtít fotky a rychlé nahlášení.
      </P>

      <H2 id="zavinil">Když závadu způsobil nájemník</H2>
      <P>
        Rozbité umyvadlo po pádu flakonu, vypálená díra v lince, ucpaný odpad od tuku. To nejsou
        vady, které máš opravit ty. Poškození, za které odpovídá nájemník, má odstranit on. Když
        to neudělá, odstraníš ho ty na jeho náklady (<Zakon>§ 2267</Zakon>).
      </P>
      <Seznam>
        <Polozka>Nejdřív nájemníka písemně vyzvi, ať poškození odstraní, a dej mu rozumnou lhůtu.</Polozka>
        <Polozka>Když nekoná, nech opravu udělat a pošli mu fakturu s výzvou k úhradě.</Polozka>
        <Polozka>
          Co nezaplatí, si můžeš při skončení nájmu započíst
          z <OdkazHeslo slug="jistota">jistoty</OdkazHeslo>. Víc v článku
          o <OdkazClanek slug="jistota-kauce">jistotě a jejím vracení</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Pozor na rozdíl mezi poškozením a <OdkazHeslo slug="bezne-opotrebeni">běžným opotřebením</OdkazHeslo>.
        Doslouží-li pračka po deseti letech, nájemník za to nemůže a novou kupuješ ty. Kdo za
        závadu může, se ve sporu dokazuje. Bez fotek ze stavu bytu při nastěhování je to tvrzení proti tvrzení.
      </P>

      <H2 id="dokumentace">Komunikace a dokumentace</H2>
      <P>
        Většina sporů o opravy nevzniká kvůli penězům, ale kvůli tomu, že si strany jinak pamatují,
        kdo co kdy řekl. Pár návyků, které ti ušetří nervy:
      </P>
      <Seznam>
        <Polozka>
          <strong>Odpověz hned, i když ještě nemáš řešení.</strong> „Díky, mám to, zítra volám
          instalatéra“ je doklad, že konáš.
        </Polozka>
        <Polozka>
          <strong>Domlouvej termíny písemně.</strong> SMS nebo e-mail s datem a časem příchodu
          řemeslníka splní oznámení předem podle § 2219.
        </Polozka>
        <Polozka>
          <strong>Schovávej faktury a fotky před a po opravě.</strong> Hodí se ve sporu o kauci
          i u daní, protože opravy, které platíš ty, jsou při uplatnění skutečných výdajů daňově
          uznatelné. Víc v článku o <OdkazClanek slug="dane-z-pronajmu">daních z pronájmu</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>U drobných oprav hlídej roční strop.</strong> Když nájemník platí třetí drobnou
          opravu za rok, potřebuješ vědět, kolik už zaplatil.
        </Polozka>
        <Polozka>
          <strong>Opakující se závadu řeš u kořene.</strong> Třetí oprava stejného bojleru za rok
          je signál k výměně, ne k další opravě.
        </Polozka>
      </Seznam>
      <P>
        Postup při hlášení vad, přístup do bytu a drobné opravy si dej do smlouvy. Co dalšího
        v ní nesmí chybět, najdeš v článku o <OdkazClanek slug="najemni-smlouva">nájemní smlouvě</OdkazClanek>.
        Specifickou kapitolou závad je plíseň, té se věnujeme
        v článku <OdkazClanek slug="plisen-v-byte">Plíseň v pronajatém bytě</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          V Housiu si ke každému bytu zapisuješ výdaje s fakturou a kategorií, takže víš, kolik
          tě opravy stály. K nemovitosti si ukládáš dokumenty a poznámky s úkoly, třeba „objednat
          kominíka“, a v záložce revize vidíš, kdy je potřeba další kontrola.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
