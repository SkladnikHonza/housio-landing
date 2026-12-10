import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'trvaly-pobyt-najemnika',
  nadpis: 'Trvalý pobyt nájomcu v Česku: smie ho mať, kto je hlásený a ako ho zrušiť',
  perex: 'Nájomca sa môže prihlásiť na trvalý pobyt aj bez tvojho súhlasu, stačí mu nájomná zmluva. Čo to pre teba znamená, ako zistiť, kto je na adrese hlásený, a ako zrušiť trvalý pobyt bývalého nájomcu, keď sa odsťahoval a neprehlásil.',
  tema: 'kdo-bydli',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-znamena', nadpis: 'Čo trvalý pobyt znamená a čo nie' },
    { id: 'prihlaseni', nadpis: 'Prihlásenie: nájomná zmluva stačí' },
    { id: 'kdo-je-hlasen', nadpis: 'Ako zistiť, kto je na adrese hlásený' },
    { id: 'zruseni', nadpis: 'Zrušenie trvalého pobytu po skončení nájmu' },
    { id: 'posta-exekutor', nadpis: 'Pošta a exekútor na adrese bývalého nájomcu' },
    { id: 'smlouva', nadpis: 'Čo si dohodnúť v zmluve' },
  ],
  faq: [
    {
      otazka: 'Môže sa nájomca prihlásiť na trvalý pobyt bez súhlasu prenajímateľa?',
      odpoved: 'Áno. Na ohlasovni stačí, keď predloží doklad o oprávnení byt užívať, typicky nájomnú zmluvu. Tvoj súhlas potrebuje len ten, kto taký doklad nemá, napríklad partner nájomcu, ktorý na zmluve nie je.',
    },
    {
      otazka: 'Dáva trvalý pobyt nájomcovi právo v byte bývať?',
      odpoved: 'Nie. Český zákon o evidencii obyvateľov výslovne hovorí, že z prihlásenia na trvalý pobyt nevyplývajú žiadne práva k objektu ani k jeho vlastníkovi. Či smie v byte bývať, rozhoduje nájomná zmluva, nie údaj v evidencii obyvateľov.',
    },
    {
      otazka: 'Ako zistím, kto má v mojom byte trvalý pobyt?',
      odpoved: 'Písomnou žiadosťou na ohlasovni, teda na obecnom úrade podľa adresy domu. Ohlasovňa vlastníkovi objektu oznámi meno a dátum narodenia občanov ČR hlásených na adrese. Poplatok je 30 Kč za prvú stranu výpisu a 10 Kč za každú ďalšiu. Evidencia však vedie pobyt k domu, nie ku konkrétnemu bytu.',
    },
    {
      otazka: 'Koľko stojí zrušenie trvalého pobytu bývalého nájomcu?',
      odpoved: 'Správny poplatok je 100 Kč za každú osobu uvedenú v návrhu. Návrh podávaš na ohlasovni a musíš doložiť, že nájom skončil a že dotyčný byt skutočne neužíva.',
    },
    {
      otazka: 'Môže exekútor zabaviť moje veci v byte, kde má dlžník trvalý pobyt?',
      odpoved: 'Exekútor môže spísať hnuteľné veci v mieste, kde sa dlžník zdržiava. Keď spíše tvoje veci, máš 30 dní odo dňa, keď si sa o súpise dozvedel, na návrh na vyškrtnutie veci zo súpisu. Vlastníctvo dokladáš napríklad kúpnou zmluvou alebo faktúrou.',
    },
    {
      otazka: 'Môžem nájomcovi v zmluve zakázať prihlásiť sa na trvalý pobyt?',
      odpoved: 'Účinne nie. Ohlasovňa na prihlásenie potrebuje len doklad o oprávnení byt užívať a tým je nájomná zmluva. Rozumnejšie je dohodnúť, že sa nájomca po skončení nájmu bez odkladu prihlási inde.',
    },
  ],
  zdroje: [
    '§ 10 a § 12 českého zákona č. 133/2000 Sb., o evidencii obyvateľov',
    'český zákon č. 634/2004 Sb., o správnych poplatkoch (poplatok za zrušenie údaja o mieste trvalého pobytu)',
    'Portál verejnej správy ČR (Portál veřejné správy): Sdělení údajů na žádost vlastníka objektu; Zrušení údaje o místu trvalého pobytu na návrh',
    '§ 68 českého zákona č. 120/2001 Sb., Exekučný poriadok',
  ],
}

export default function TrvalyPobytNajemnika() {
  return (
    <>
      <Perex>
        Nájomca sa pred rokom odsťahoval, ale na adresu bytu mu ďalej chodia obálky z banky
        a raz zazvonil exekútor. Trvalý pobyt je jedna z najviac nepochopených vecí v nájme:
        prenajímatelia sa ho boja viac, než treba, a pritom ho po skončení nájmu zabúdajú
        riešiť. Čo trvalý pobyt v Česku naozaj znamená, kto ho smie mať a ako sa ho zbaviť.
      </Perex>

      <Shrnuti>
        <li>Trvalý pobyt je evidenčný údaj. Nájomcovi nedáva žiadne právo v byte zostať.</li>
        <li>Na prihlásenie mu stačí nájomná zmluva, tvoj súhlas nepotrebuje.</li>
        <li>Kto je na adrese hlásený, ti na písomnú žiadosť oznámi ohlasovňa. Evidencia je však vedená k domu, nie k bytu.</li>
        <li>Po skončení nájmu môžeš navrhnúť zrušenie trvalého pobytu. Poplatok je 100 Kč za osobu.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-znamena">Čo trvalý pobyt znamená a čo nie</H2>
      <P>
        Trvalý pobyt je adresa, ktorú o sebe občan vedie v evidencii obyvateľov. Úrady na ňu
        doručujú, podľa nej sa určuje napríklad miestne príslušný úrad alebo volebný okrsok. Každý môže
        mať len jedno miesto trvalého pobytu, a to v budove so súpisným alebo evidenčným číslom,
        ktorá je určená na bývanie, ubytovanie alebo rekreáciu.
      </P>
      <P>
        Pre prenajímateľa je najdôležitejšia jedna veta zákona. <Zakon>§ 10 ods. 2</Zakon> českého
        zákona o evidencii obyvateľov (zákon o evidenci obyvatel) hovorí, že z prihlásenia na trvalý
        pobyt <strong>nevyplývajú žiadne práva k objektu ani k jeho vlastníkovi</strong>.
      </P>
      <Tabulka
        hlavicka={['Trvalý pobyt nájomcu…', 'Áno, alebo nie']}
        radky={[
          ['mu dáva právo v byte bývať po skončení nájmu', 'nie, to určuje len nájomná zmluva'],
          ['ti bráni byt predať alebo znova prenajať', 'nie'],
          ['znamená, že ručíš za jeho dlhy', 'nie'],
          ['priťahuje na adresu jeho poštu, úradné obálky a prípadne exekútora', 'áno'],
          ['zmizne sám, keď sa nájomca odsťahuje', 'nie, kým sa neprihlási inde alebo ho nezrušíš'],
        ]}
      />
      <P>
        Strach, že nájomcu s trvalým pobytom „nepôjde vysťahovať“, je teda zbytočný. Keď nájom
        skončí a nájomca neodchádza, riešiš to rovnako ako pri komkoľvek inom, napríklad
        cez <OdkazClanek slug="rozkaz-k-vyklizeni">príkaz na vypratanie</OdkazClanek>. Trvalý pobyt
        na tom nič nemení.
      </P>

      <H2 id="prihlaseni">Prihlásenie: nájomná zmluva stačí</H2>
      <P>
        Kto sa na ohlasovni (ohlašovna) prihlasuje na trvalý pobyt, musí doložiť, že je k bytu oprávnený.
        Možnosti sú podľa <Zakon>§ 10 ods. 6</Zakon> tri:
      </P>
      <Seznam>
        <Polozka><strong>je vlastník</strong>, čo si úrad môže overiť v katastri,</Polozka>
        <Polozka>
          <strong>má doklad o oprávnení byt užívať</strong>, pri nájomcovi je to
          platná <OdkazHeslo slug="najemni-smlouva">nájomná zmluva</OdkazHeslo>,
        </Polozka>
        <Polozka>
          <strong>má súhlas oprávnenej osoby</strong>, buď s úradne overeným podpisom, alebo
          potvrdený priamo na prihlasovacom tlačive pred úradníkom.
        </Polozka>
      </Seznam>
      <P>
        Nájomca na zmluve sa teda prihlási sám a nemusí sa ťa pýtať. Tvoj súhlas nie je potrebný.
        Inak je to pri ľuďoch, ktorí v zmluve nie sú, napríklad pri partnerke alebo dospelom dieťati
        nájomcu. Tí potrebujú súhlas „oprávnenej osoby“, a tou je na tento účel aj sám nájomca,
        pretože byt oprávnene užíva.
      </P>
      <Ramecek druh="pozor">
        <p>
          Preto sa môže stať, že na adrese tvojho bytu je hlásený človek, o ktorom nevieš. Zákon
          síce ukladá ohlasovni, aby vlastníkovi objektu do 15 dní oznámila zmenu v počte osôb
          prihlásených so súhlasom oprávnenej osoby. Evidencia však vedie pobyt k domu, nie k bytu,
          a kto v bytovom dome vlastní len jednotku, sa o prihlásení v praxi často nedozvie.
        </p>
      </Ramecek>
      <P>
        Kto všetko smie v byte s nájomcom bývať a kedy ti to musí oznámiť, rozoberá
        článok <OdkazClanek slug="clenove-domacnosti">Kto všetko smie v byte bývať</OdkazClanek>.
        Oznamovacia povinnosť podľa českého Občianskeho zákonníka platí bez ohľadu na to, či sa ten človek
        prihlásil na trvalý pobyt.
      </P>

      <H2 id="kdo-je-hlasen">Ako zistiť, kto je na adrese hlásený</H2>
      <P>
        Vlastník objektu môže na ohlasovni písomne požiadať o oznámenie, kto je na adrese objektu
        hlásený na trvalý pobyt (<Zakon>§ 10 ods. 8</Zakon>). Ohlasovňou je obecný úrad podľa
        adresy domu, vo väčších mestách úrad mestskej časti alebo obvodu.
      </P>
      <Seznam>
        <Polozka><strong>Forma:</strong> voľná písomná žiadosť s menom, dátumom narodenia a adresou žiadateľa a označením ohlasovne.</Polozka>
        <Polozka><strong>Podanie:</strong> osobne, poštou, dátovou schránkou alebo e-mailom s uznávaným elektronickým podpisom.</Polozka>
        <Polozka><strong>Doloženie vlastníctva:</strong> nie je potrebné, ak si ho úrad overí bezplatne v katastri.</Polozka>
        <Polozka><strong>Čo dostaneš:</strong> meno, priezvisko a dátum narodenia každého hláseného občana ČR.</Polozka>
        <Polozka><strong>Poplatok:</strong> 30 Kč za prvú stranu výpisu, 10 Kč za každú ďalšiu začatú.</Polozka>
        <Polozka><strong>Doručenie:</strong> výpis zasielaný poštou chodí do vlastných rúk.</Polozka>
      </Seznam>
      <H3>Háčik: evidencia pozná dom, nie byt</H3>
      <P>
        Trvalý pobyt sa dnes eviduje k adrese domu, nie ku konkrétnej bytovej jednotke. Pri rodinnom
        dome je to jednoduché. Pri byte v činžiaku však výpis ukáže všetkých hlásených v celom dome a podľa
        ombudsmana, ktorý na problém upozorňoval v januári 2026, o výpis za bytový dom v praxi smie
        žiadať len zástupca <OdkazHeslo slug="svj">SVJ</OdkazHeslo> (spoločenstva vlastníkov). Vlastník jednotky
        sa k svojim údajom sám často nedostane.
      </P>
      <P>
        České ministerstvo financií a ministerstvo pre miestny rozvoj pripravujú zavedenie samostatnej
        evidenčnej jednotky „byt“ v registri adries, vďaka ktorej by sa dal pobyt evidovať ku konkrétnemu
        bytu. Ku koncu roka 2026 však v prevádzke nie je a termín známy nie je. Dovtedy je najlepšia
        cesta dohoda s výborom SVJ, prípadne otázka priamo na ohlasovni, ako pri vašom dome postupujú.
      </P>
      <Ramecek druh="pozor">
        <p>
          Výpis obsahuje len <strong>občanov ČR</strong>. Či sú na adrese hlásení cudzinci,
          ohlasovňa nevie. S tým sa obraciaš na odbor azylovej a migračnej politiky českého ministerstva
          vnútra.
        </p>
      </Ramecek>

      <H2 id="zruseni">Zrušenie trvalého pobytu po skončení nájmu</H2>
      <P>
        Trvalý pobyt sa „neodhlasuje“. Zanikne tým, že sa človek prihlási na inú adresu. Keď to
        bývalý nájomca neurobí, zostane hlásený u teba pokojne roky. Potom môžeš podať návrh na
        zrušenie údaja o mieste trvalého pobytu podľa <Zakon>§ 12 zákona o evidencii obyvateľov</Zakon>.
      </P>
      <H3>Musia platiť obe podmienky zároveň</H3>
      <Seznam cislovany>
        <Polozka><strong>Užívacie právo zaniklo</strong>, teda nájom skončil (uplynutím doby, výpoveďou, dohodou).</Polozka>
        <Polozka><strong>Dotyčný byt skutočne neužíva</strong>, nebýva tam, nemá tam veci.</Polozka>
      </Seznam>
      <P>
        Návrh môže podať vlastník bytu alebo domu. Obe podmienky musíš <strong>doložiť ty</strong>,
        ohlasovňa ich sama nezisťuje. Rozhoduje v správnom konaní a bývalý nájomca je jeho
        účastníkom.
      </P>
      <H3>Čo priložiť</H3>
      <Seznam>
        <Polozka>
          doklad o skončení nájmu: zmluvu na dobu určitú, ktorá uplynula, doručenú
          <OdkazClanek slug="vypoved-z-najmu"> výpoveď</OdkazClanek>, alebo dohodu o skončení nájmu,
        </Polozka>
        <Polozka>
          doklad, že byt neužíva: podpísaný <OdkazClanek slug="predavaci-protokol">preberací
          protokol</OdkazClanek> s vrátenými kľúčmi, novú nájomnú zmluvu s niekým iným, prípadne
          čestné vyhlásenia susedov alebo nového nájomcu,
        </Polozka>
        <Polozka>doklad o vlastníctve, ak si ho úrad nemôže bezplatne overiť v katastri,</Polozka>
        <Polozka>správny poplatok <strong>100 Kč za každú osobu</strong> uvedenú v návrhu.</Polozka>
      </Seznam>
      <P>
        Keď ohlasovňa návrhu vyhovie, presunie človeku trvalý pobyt na adresu sídla ohlasovne
        s označením „adresa úradu“. Úradné písomnosti si potom vyzdvihuje tam. Návrh sa dá podať kedykoľvek,
        lehota na to nie je.
      </P>
      <Ramecek druh="priklad">
        <p>
          Nájom bytu skončil 31. mája, nájomca s partnerkou odovzdali kľúče a podpísali preberací
          protokol. V septembri zistíš, že obaja sú na adrese stále hlásení. Podáš jeden návrh na obe
          osoby, priložíš zmluvu na dobu určitú do 31. 5., preberací protokol a novú nájomnú
          zmluvu od júna. Poplatok zaplatíš 200 Kč.
        </p>
      </Ramecek>

      <H2 id="posta-exekutor">Pošta a exekútor na adrese bývalého nájomcu</H2>
      <P>
        Kým trvalý pobyt nezrušíš, adresa tvojho bytu je pre úrady, banky a veriteľov adresou
        toho človeka. Prakticky to znamená:
      </P>
      <Seznam>
        <Polozka>
          <strong>Obálky do schránky.</strong> Cudziu poštu neotváraj a nevyhadzuj. Vráť ju
          s poznámkou „adresát sa odsťahoval“ alebo „adresát neznámy“.
        </Polozka>
        <Polozka>
          <strong>Exekútor.</strong> Hnuteľné veci môže spísať tam, kde sa dlžník zdržiava, a trvalý
          pobyt je pre neho prvá stopa. Byt ti nevezme, nábytok a spotrebiče, ktoré patria tebe,
          však spísať môže.
        </Polozka>
        <Polozka>
          <strong>Obrana:</strong> keď exekútor spíše tvoje veci, podáš uňho návrh na
          vyškrtnutie veci zo súpisu do <strong>30 dní</strong> odo dňa, keď si sa o súpise dozvedel
          (<Zakon>§ 68 Exekučného poriadku</Zakon>). Vlastníctvo doložíš faktúrami, kúpnou zmluvou
          alebo súpisom vybavenia v preberacom protokole. Keď exekútor nevyhovie, zostáva vylučovacia
          žaloba na súde.
        </Polozka>
      </Seznam>
      <P>
        Najlepšia obrana je pritom rýchla: zrušiť trvalý pobyt hneď po skončení nájmu a odkladať si
        doklady o tom, čo v byte patrí tebe.
      </P>

      <H2 id="smlouva">Čo si dohodnúť v zmluve</H2>
      <P>
        Zakázať nájomcovi prihlásenie na trvalý pobyt nemá zmysel. Ohlasovňa naň potrebuje len
        nájomnú zmluvu a zákaz v zmluve ju nezaujíma. Zmysel má upraviť, čo sa stane na konci
        nájmu, a mať podklady pre prípadný návrh na zrušenie.
      </P>
      <Ramecek druh="vzor">
        <p>
          „Nájomca je povinný písomne oznámiť prenajímateľovi každú osobu, ktorá sa na adrese bytu
          prihlási na trvalý pobyt. Najneskôr do 30 dní od skončenia nájmu je nájomca povinný
          zabezpečiť zmenu miesta trvalého pobytu svojho aj všetkých osôb, ktoré sa na adrese bytu prihlásili
          s jeho súhlasom. Ak tak neurobí, uhradí prenajímateľovi správne poplatky spojené
          s návrhom na zrušenie údaja o mieste trvalého pobytu.“
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>Súpis vybavenia.</strong> V preberacom protokole na začiatku nájmu
          spíš vybavenie, ktoré patrí tebe. Hodí sa to aj proti exekútorovi.
        </Polozka>
        <Polozka>
          <strong>Kontakt po skončení nájmu.</strong> Vypýtaj si od odchádzajúceho nájomcu novú
          adresu alebo aspoň e-mail. Uľahčí to vyúčtovanie služieb aj vrátenie
          <OdkazHeslo slug="jistota"> zábezpeky</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Dohoda o skončení nájmu.</strong> Keď nájom končí dohodou, napíš do nej dátum
          odovzdania bytu a výslovne, že nájomca ku dňu odovzdania prestal byt užívať. Ohlasovňa potom
          má obe podmienky na jednom papieri.
        </Polozka>
      </Seznam>
      <P>
        Zmluvnú pokutu za neprehlásenie zvážuj opatrne: zmluva s nájomcom je spotrebiteľská
        a neprimeraná pokuta neobstojí. Náhrada skutočne zaplatených poplatkov je bezpečnejšia.
      </P>

      <Ramecek druh="housio">
        <p>
          V Housiu máš pri každom nájomcovi kontakty aj trvalú adresu a bývalí nájomcovia sa po
          skončení nájmu nemažú. Keď o rok riešiš zrušenie trvalého pobytu alebo list od exekútora,
          nájdeš pri byte históriu nájomcov, zmluvy aj dokumenty, ktoré k návrhu potrebuješ.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
