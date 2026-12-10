import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dan-z-nemovitych-veci',
  nadpis: 'Daň z nemovitých věcí u pronajímaného bytu: kdy podat přiznání a kolik zaplatíš',
  perex: 'Přiznání podáváš jen po změně, v roce 2027 do 1. února. Zaplatit musíš do 31. května, vyšší daň ve dvou splátkách. Jak se daň z bytu počítá, proč ji od roku 2024 platíš skoro dvojnásobnou a proč ji nemůžeš dát nájemníkovi do vyúčtování.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kdo', nadpis: 'Kdo daň platí a podle jakého stavu' },
    { id: 'priznani', nadpis: 'Kdy přiznání podat a kdy ne' },
    { id: 'terminy', nadpis: 'Termíny v roce 2027' },
    { id: 'vypocet', nadpis: 'Jak se daň z bytu počítá' },
    { id: 'zmeny', nadpis: 'Co se změnilo od roku 2024 a co čekat v roce 2027' },
    { id: 'najemnik', nadpis: 'Daň a nájemník' },
    { id: 'vydaj', nadpis: 'Daň jako výdaj v přiznání k dani z příjmů' },
  ],
  faq: [
    {
      otazka: 'Musím každý rok podávat přiznání k dani z nemovitých věcí?',
      odpoved: 'Ne. Přiznání podáváš jen tehdy, když se změní okolnosti rozhodné pro daň, typicky když byt koupíš, prodáš nebo dostaneš darem či dědictvím. Když se mění jen sazba, koeficient obce nebo inflační koeficient, přiznání se nepodává a úřad daň přepočítá sám.',
    },
    {
      otazka: 'Do kdy podat přiznání k dani z nemovitých věcí na rok 2027?',
      odpoved: 'Zákonná lhůta je 31. ledna. V roce 2027 připadá 31. leden na neděli, takže se podle § 33 odst. 4 daňového řádu lhůta posouvá na nejbližší pracovní den, tedy na pondělí 1. února 2027.',
    },
    {
      otazka: 'Kdy je daň z nemovitých věcí za rok 2027 splatná?',
      odpoved: 'Když roční daň nepřesáhne 5 000 Kč, platíš ji najednou do 31. května 2027. Vyšší daň je splatná ve dvou stejných splátkách do 31. května a do 30. listopadu 2027, celou ji ale můžeš zaplatit i najednou v květnu.',
    },
    {
      otazka: 'Můžu daň z nemovitosti přeúčtovat nájemníkovi?',
      odpoved: 'Ne jako službu. Daň není služba spojená s užíváním bytu, nepatří do záloh ani do vyúčtování a poplatníkem je vždy vlastník. Můžeš ji jen promítnout do výše nájemného. Pak je to ale nájemné, které daníš a jehož zvyšování má vlastní pravidla.',
    },
    {
      otazka: 'Je daň z nemovitých věcí daňově uznatelný výdaj u pronájmu?',
      odpoved: 'Ano, pokud u příjmů z nájmu uplatňuješ skutečné výdaje. Zaplacenou daň za pronajímaný byt si zahrneš mezi výdaje. Když používáš výdajový paušál 30 %, je daň v paušálu už zahrnutá a zvlášť ji neodečítáš.',
    },
    {
      otazka: 'Prodal jsem byt v průběhu roku. Kdo platí daň za ten rok?',
      odpoved: 'Ty. Daň se stanoví podle stavu k 1. lednu, takže kdo byl vlastníkem k tomuto dni, platí daň za celý rok. Kupující platí až od následujícího roku a do 31. ledna podává přiznání.',
    },
  ],
  zdroje: [
    'zákon č. 338/1992 Sb., o dani z nemovitých věcí, § 8, § 10, § 11, § 11f, § 12, § 13a, § 13b a § 15',
    '§ 33 odst. 4 zákona č. 280/2009 Sb., daňový řád',
    'zákon č. 349/2023 Sb. (konsolidační balíček)',
    'Ministerstvo financí: inflační koeficient pro rok 2027 (červenec 2026)',
  ],
}

export default function DanZNemovitychVeci() {
  return (
    <>
      <Perex>
        Daň z nemovitých věcí je nejmenší daň, kterou jako pronajímatel platíš, a možná právě
        proto se na ni zapomíná. Přiznání se podává jen jednou, pak roky nic, a když se pak
        objeví nový byt nebo prodej, nikdo si nepamatuje, jak to funguje. Od roku 2024 navíc
        daň není zanedbatelná. U bytu ve velkém městě jsou to dnes klidně stovky až nízké
        tisíce korun ročně za každý byt.
      </Perex>

      <Shrnuti>
        <li>Platí ji vlastník podle stavu k 1. lednu, i když byt pronajímá.</li>
        <li>Přiznání jen po změně: koupě, prodej, dar, dědictví. Na rok 2027 do 1. února 2027.</li>
        <li>Splatnost do 31. 5. 2027, daň nad 5 000 Kč ve dvou splátkách (31. 5. a 30. 11.).</li>
        <li>Inflační koeficient je pro rok 2027 pořád 1,0. Výši ale mění obce místními koeficienty.</li>
        <li>Nájemníkovi ji nevyúčtuješ jako službu. U skutečných výdajů si ji odečteš z daně z příjmů.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Kdo daň platí a podle jakého stavu</H2>
      <P>
        Poplatníkem daně ze staveb a jednotek je <strong>vlastník</strong> (<Zakon>§ 8 zákona
        č. 338/1992 Sb.</Zakon>). Že byt pronajímáš, na tom nic nemění. Finanční úřad zajímáš
        ty, ne nájemník.
      </P>
      <P>
        Daň se stanoví <strong>podle stavu k 1. lednu</strong> daného roku (<Zakon>§ 13b</Zakon>).
        Z toho plynou dvě věci, které pronajímatele často překvapí:
      </P>
      <Seznam>
        <Polozka>
          Když byt prodáš v březnu, platíš daň <strong>za celý rok</strong> ty. Kupující začne
          platit až od dalšího roku. Někdy se to v kupní smlouvě vyrovnává, ze zákona ale ne.
        </Polozka>
        <Polozka>
          Když byt koupíš v průběhu roku, za tento rok daň neplatíš. Přiznání podáš až do konce
          ledna následujícího roku.
        </Polozka>
      </Seznam>
      <P>
        Kdo je vlastník, rozhoduje katastr. Při koupi tedy zápis{' '}
        <OdkazHeslo slug="vklad-do-katastru">vkladu do katastru</OdkazHeslo>, ne podpis kupní
        smlouvy. Podrobněji je heslo <OdkazHeslo slug="dan-z-nemovitych-veci">daň z nemovitých
        věcí</OdkazHeslo> v encyklopedii.
      </P>

      <H2 id="priznani">Kdy přiznání podat a kdy ne</H2>
      <P>
        Přiznání se podává <strong>jen když se něco změní</strong>. Jakmile ho jednou podáš,
        daň se v dalších letech stanoví ve výši poslední známé daně a nemusíš dělat nic kromě
        placení (<Zakon>§ 13a</Zakon>).
      </P>
      <Tabulka
        hlavicka={['Situace', 'Podat přiznání?']}
        radky={[
          ['Koupil jsi byt (vklad zapsán v roce 2026)', 'ano, do 1. 2. 2027'],
          ['Prodal jsi byt a v kraji ti zůstávají jiné nemovitosti', 'ano, pokud se mění daň — ověř na svém finančním úřadě'],
          ['Dostal jsi byt darem nebo zdědil', 'ano, do 31. ledna roku po nabytí'],
          ['Obec změnila místní koeficient', 'ne, úřad daň přepočítá sám'],
          ['Změnila se sazba v zákoně nebo inflační koeficient', 'ne'],
          ['Nic se nezměnilo', 'ne'],
        ]}
      />
      <P>
        Když se ve stejném obvodu finančního úřadu změní jen něco, dáváš{' '}
        <strong>dílčí přiznání</strong> jen ke změněné části, ne všechno znovu. Přiznání podáš
        na tiskopise papírově, nebo elektronicky přes portál Moje daně.
      </P>
      <Ramecek druh="pozor">
        <p>
          <strong>Koupě na přelomu roku.</strong> Když jsi návrh na vklad podal v prosinci, ale
          katastr ho zapsal až v lednu, platí zvláštní lhůta: přiznání podáváš do konce třetího
          měsíce po měsíci, kdy byl vklad zapsán (<Zakon>§ 13a odst. 11</Zakon>). Přesné
          podmínky si ověř na svém finančním úřadě.
        </p>
      </Ramecek>
      <P>
        U spoluvlastnictví stačí, když přiznání podá jeden ze spoluvlastníků. Pokud ale podá
        přiznání jen za svůj podíl, musí ho podat každý spoluvlastník zvlášť.
      </P>

      <H2 id="terminy">Termíny v roce 2027</H2>
      <Tabulka
        hlavicka={['Termín', 'Co', 'Proč zrovna tento den']}
        radky={[
          ['1. 2. 2027', 'přiznání na rok 2027', 'zákonný 31. leden je neděle, lhůta se posouvá na pondělí'],
          ['31. 5. 2027', 'daň do 5 000 Kč celá, vyšší daň první polovina', '§ 15 zákona o dani z nemovitých věcí'],
          ['30. 11. 2027', 'druhá polovina daně nad 5 000 Kč', '§ 15 zákona o dani z nemovitých věcí'],
        ]}
      />
      <P>
        Posun lhůty plyne z <Zakon>§ 33 odst. 4 daňového řádu</Zakon>: když poslední den lhůty
        připadne na sobotu, neděli nebo svátek, je posledním dnem nejbližší následující pracovní
        den. Daň nad 5 000 Kč můžeš zaplatit najednou i celou do 31. května.
      </P>
      <P>
        Povinnost zaplatit včas máš, i když ti od finančního úřadu žádná složenka nepřijde. Ostatní termíny přelomu roku, od odečtů měřidel po přiznání k dani
        z příjmů, najdeš v článku{' '}
        <OdkazClanek slug="uzaverka-roku-pronajimatele">uzávěrka roku pronajímatele</OdkazClanek>.
      </P>

      <H2 id="vypocet">Jak se daň z bytu počítá</H2>
      <P>
        U bytu v osobním vlastnictví (zákon mluví o jednotce) se daň skládá z pěti čísel:
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Upravená podlahová plocha</strong>: podlahová plocha bytu krát 1,22, když
          k bytu patří podíl na pozemku, jinak krát 1,20 (<Zakon>§ 10 odst. 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Sazba</strong>: pro byty 3,50 Kč za m² (<Zakon>§ 11 odst. 1</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Koeficient podle velikosti obce</strong>: od 1,0 v obci do 1 000 obyvatel přes
          3,5 ve městech nad 50 000 obyvatel a statutárních městech po 4,5 v Praze. Obec ho smí
          vyhláškou zvýšit o jednu kategorii, Praha až na 5,0 (<Zakon>§ 11 odst. 4 a 5</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Místní koeficient</strong>: obec ho může stanovit od 0,5 do 5,0. Když ho
          nestanoví, je 1,0 (<Zakon>§ 12</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Inflační koeficient</strong>: pro rok 2027 je 1,0 (<Zakon>§ 11f</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Byt 2+kk s podlahovou plochou 55 m² a podílem na pozemku. Upravená plocha je
          55 × 1,22 = 67,1 m². Základ je 67,1 × 3,50 Kč = 234,85 Kč a pak se násobí koeficienty.
        </p>
      </Ramecek>
      <Tabulka
        hlavicka={['Kde byt stojí', 'Koeficienty', 'Daň za rok (zhruba)']}
        radky={[
          ['Obec s 8 000 obyvateli, bez místního koeficientu', '1,6 × 1,0', '376 Kč'],
          ['Statutární město, bez místního koeficientu', '3,5 × 1,0', '822 Kč'],
          ['Praha, bez místního koeficientu', '4,5 × 1,0', '1 057 Kč'],
          ['Praha, místní koeficient 2,0', '4,5 × 2,0', '2 114 Kč'],
        ]}
      />
      <P>
        Jsou to modelové obce. Jaký koeficient platí v té tvé, zjistíš z obecně závazné vyhlášky
        obce (najdeš ji ve Sbírce právních předpisů územních samosprávných celků na
        sbirkapp.gov.cz) nebo se zeptej na finančním úřadě. Když máš víc bytů, počítá se každý
        zvlášť a daně se pak sčítají.
      </P>

      <H2 id="zmeny">Co se změnilo od roku 2024 a co čekat v roce 2027</H2>
      <H3>Konsolidační balíček: skoro dvojnásobek</H3>
      <P>
        Zákon č. 349/2023 Sb., známý jako konsolidační balíček, zvýšil od roku 2024 sazby daně
        z nemovitých věcí v průměru na 1,8násobek. U bytů šla sazba ze 2 Kč na 3,50 Kč za m².
        Stejný byt v Praze, který dřív stál 600 Kč ročně, tak dnes při stejných koeficientech
        stojí přes 1 050 Kč. Inkaso daně se mezi lety 2023 a 2024 zhruba zdvojnásobilo.
      </P>
      <H3>Inflační koeficient: zatím 1,0</H3>
      <P>
        Balíček zavedl i inflační koeficient, který má daň automaticky zvedat podle růstu cen.
        Počítá se z indexu spotřebitelských cen za květen vůči květnu 2023, zaokrouhluje se
        na jedno desetinné místo dolů a nemůže klesnout. Pro rok 2024 byl ze zákona 1,0
        a ministerstvo financí v červenci 2026 oznámilo, že <strong>i pro rok 2027 zůstává
        1,0</strong>. Z inflace tedy daň v roce 2027 neroste. Jakmile ale kumulovaná inflace od
        května 2023 dosáhne 10 %, koeficient skočí na 1,1 a daň vzroste o desetinu najednou.
      </P>
      <H3>Obce: tady se to letos hýbe</H3>
      <P>
        O výsledné dani dnes nejvíc rozhoduje obec. Vyhlášky s místními koeficienty na rok 2027
        obce přijímaly během roku 2026, takže na příští rok už je jasno. Některé obce daň
        zvyšují, jiné snižují.
        Třeba Říčany snižují koeficient pro byty z 5,0 na 0,8 s tím, že opravují chybu z vyhlášky
        na rok 2026. Změnu místního koeficientu nemusíš hlásit, úřad daň přepočítá sám.
        Zkontroluj ji ale, až přijde informace o platbě. Kdo pronajímá v obci, která koeficient
        zvedla, uvidí to na výnosu.
      </P>

      <H2 id="najemnik">Daň a nájemník</H2>
      <P>
        Častá otázka: můžu daň napsat nájemníkovi do vyúčtování služeb? <strong>Nemůžeš.</strong>{' '}
        Zálohy a vyúčtování se týkají jen služeb spojených s užíváním bytu podle zákona č. 67/2013
        Sb., tedy tepla, vody, výtahu, úklidu, odpadu a podobně. Daň z nemovitých věcí mezi ně
        nepatří, je to povinnost vlastníka. Totéž platí pro fond oprav SVJ nebo pojištění bytu.
      </P>
      <P>
        Co můžeš, je <strong>započítat daň do nájemného</strong>. Když nastavuješ{' '}
        <OdkazClanek slug="vyse-najemneho">výši nájemného</OdkazClanek>, daň je jeden z nákladů,
        které má nájemné pokrýt. Dvě věci ale měj na paměti:
      </P>
      <Seznam>
        <Polozka>
          Je to pak prostě nájemné. Platí pro něj{' '}
          <OdkazClanek slug="zvyseni-najmu">pravidla pro zvyšování</OdkazClanek> a nemůžeš ho
          během smlouvy zvednout jen proto, že obec zvýšila koeficient.
        </Polozka>
        <Polozka>
          Když nájemník „platí daň“, jde o tvůj příjem z nájmu a danit ho musíš celý.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Obec zvýšila místní koeficient a daň z tvého bytu vzrostla z 800 na 2 400 Kč ročně.
          Je to 133 Kč měsíčně navíc. Do běžící smlouvy to přenést nemůžeš, pokud ti to nedovolí
          inflační doložka nebo zákonný postup zvýšení nájemného. Při nové smlouvě nebo prodloužení
          to ale do nájemného zahrnout můžeš.
        </p>
      </Ramecek>

      <H2 id="vydaj">Daň jako výdaj v přiznání k dani z příjmů</H2>
      <P>
        Daň z nemovitých věcí za pronajímaný byt je výdaj na dosažení příjmu z nájmu. Jak se
        projeví v přiznání k dani z příjmů, záleží na tom, jaké výdaje uplatňuješ:
      </P>
      <Seznam>
        <Polozka>
          <strong>Skutečné výdaje:</strong> zaplacenou daň si zahrneš mezi výdaje spolu
          s opravami, pojištěním, úroky z hypotéky nebo{' '}
          <OdkazHeslo slug="odpis">odpisy</OdkazHeslo>. Schovej si doklad o zaplacení.
          Viz <OdkazHeslo slug="skutecne-vydaje">skutečné výdaje</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Výdajový paušál 30 %:</strong> daň je v paušálu už „schovaná“ a zvlášť ji
          neodečítáš. Viz <OdkazHeslo slug="vydajovy-pausal">výdajový paušál</OdkazHeslo>.
        </Polozka>
      </Seznam>
      <P>
        U jednoho bytu je daň z nemovitých věcí v přiznání drobnost. U víc bytů a při skutečných
        výdajích je ale škoda o ni přijít. Co všechno se dá odečíst a jak se rozhodnout mezi
        paušálem a skutečnými výdaji, je v článku{' '}
        <OdkazClanek slug="dane-z-pronajmu">daně z pronájmu</OdkazClanek>. Rychlé srovnání
        spočítá <OdkazKalkulacka slug="dan-z-pronajmu">kalkulačka daně z pronájmu</OdkazKalkulacka>.
      </P>

      <Ramecek druh="housio">
        <p>
          V Housiu si zaplacenou daň z nemovitých věcí zapíšeš u bytu jako výdaj s kategorií
          a dokladem. Na konci roku ji máš pohromadě s ostatními výdaji v exportu do Excelu, který
          je podkladem pro přiznání k dani z příjmů.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
