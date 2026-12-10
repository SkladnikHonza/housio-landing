import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'neplatici-najemnik',
  nadpis: 'Nájomca neplatí: postup v Česku od prvej upomienky po exekúciu',
  perex: 'Čo robiť hneď prvý týždeň, kedy začať riešiť výpoveď, ako sa počíta dlh za tri mesiace a čoho sa vyvarovať, aby sa z poškodeného nestal ten, kto porušuje právo.',
  tema: 'problemy',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'tyden', nadpis: 'Prvý týždeň: upomienka, nie mlčanie' },
    { id: 'mesic', nadpis: 'Druhý mesiac: písomná výzva a splátkový kalendár' },
    { id: 'tri', nadpis: 'Tri mesiace dlhu: výpoveď' },
    { id: 'jistota', nadpis: 'Kedy siahnuť na zábezpeku' },
    { id: 'soud', nadpis: 'Žaloba, platobný rozkaz a exekúcia' },
    { id: 'vyklizeni', nadpis: 'Nový príkaz na vypratanie (od roku 2026)' },
    { id: 'nesmis', nadpis: 'Čo nesmieš robiť nikdy' },
    { id: 'prevence', nadpis: 'Ako tomu predísť pri ďalšom nájomcovi' },
  ],
  faq: [
    {
      otazka: 'Od koľkých mesiacov dlhu môžem vypovedať bez výpovednej lehoty?',
      odpoved: 'Nezaplatenie nájomného a nákladov na služby za obdobie aspoň troch mesiacov zákon výslovne označuje za obzvlášť závažné porušenie povinností. Dlh nemusí byť za tri mesiace po sebe — rozhoduje jeho celková výška zodpovedajúca trom platbám.',
    },
    {
      otazka: 'Musím pred výpoveďou poslať výzvu?',
      odpoved: 'Pri výpovedi bez výpovednej lehoty áno — nájomcu musíš vyzvať, aby protiprávny stav odstránil, teda dlh zaplatil. Bez doloženej výzvy súd výpoveď spravidla zruší.',
    },
    {
      otazka: 'Môžem dlh započítať proti zábezpeke ešte počas nájmu?',
      odpoved: 'Zábezpeka primárne zabezpečuje dlhy pri skončení nájmu. Ak ju chceš použiť skôr, musíš mať v zmluve dohodnuté aj to, že ju nájomca doplní — inak zostaneš bez zabezpečenia do konca nájmu.',
    },
    {
      otazka: 'Oplatí sa dlh vymáhať súdne?',
      odpoved: 'Pri dlhu v rádoch desiatok tisíc väčšinou áno — súdny poplatok aj náklady právneho zastúpenia hradí v prípade úspechu dlžník. Problém nie je rozsudok, ale vymožiteľnosť: pri nemajetnom dlžníkovi skončíš s právoplatným rozsudkom a bez peňazí.',
    },
    {
      otazka: 'Môžem nájomcu vysťahovať sám, keď mu skončil nájom?',
      odpoved: 'Nie. Aj po skončení nájmu je vysťahovanie vecou súdu a exekútora. Svojpomocné vypratanie, výmena zámkov alebo odpojenie energií sú protiprávne a vystavujú ťa náhrade škody.',
    },
    {
      otazka: 'Ako rýchlo dostanem nájomcu z bytu, keď nájom skončil a on neodchádza?',
      odpoved: 'Od 1. 1. 2026 môže súd vydať príkaz na vypratanie (rozkaz k vyklizení) bez pojednávania. Najmenej 14 dní pred podaním návrhu musíš nájomcovi poslať písomnú výzvu na vypratanie. Nájomca má po doručení príkazu 15 dní na to, aby sa vysťahoval, alebo podal odpor. Keď odpor nepodá, príkaz platí ako rozsudok a ide rovno do exekúcie. Keď ho podá, príkaz padá a súd vec prejedná bežne.',
    },
  ],
  zdroje: ['§ 2288, § 2291 českého Občianskeho zákonníka', 'zákon č. 99/1963 Sb., Občiansky súdny poriadok (český), v znení účinnom od 1. 1. 2026 (príkaz na vypratanie)'],
}

export default function NeplaticiNajemnik() {
  return (
    <>
      <Perex>
        Nezaplatené nájomné sa nevyrieši samo a každý mesiac čakania stojí peniaze. Dobrá správa je, že
        postup je celkom priamočiary — len sa musí dodržať poradie krokov, inak ti výpoveď padne
        na súde a začínaš odznova.
      </Perex>

      <Shrnuti>
        <li>Ozvi sa hneď prvý týždeň, nie po mesiaci. Väčšina dlhov vzniká z neporiadku, nie zo zlej vôle.</li>
        <li>Všetko písomne a s dokladom o doručení — bez toho nemáš na súde čo predložiť.</li>
        <li>Dlh vo výške troch mesačných platieb je obzvlášť závažné porušenie, ale výzva na nápravu musí prísť skôr.</li>
        <li>Svojpomocné vysťahovanie alebo odpojenie energií z teba urobí toho, kto porušuje právo.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="tyden">Prvý týždeň: upomienka, nie mlčanie</H2>
      <P>
        Platba neprišla do troch dní po splatnosti? Napíš. Nie vyhrážku, len vetu: platba za október
        nedorazila, posielam číslo účtu a variabilný symbol. Väčšina prvých výpadkov je zabudnutý
        trvalý príkaz alebo zmenená práca — a vyrieši sa jedinou správou.
      </P>
      <Ramecek druh="pozor">
        <p>
          Mäkký začiatok neznamená neformálny. Aj táto upomienka patrí do e-mailu alebo SMS, nie len
          do telefónu. Neskôr potrebuješ doložiť, že si na dlh upozorňoval opakovane.
        </p>
      </Ramecek>

      <H2 id="mesic">Druhý mesiac: písomná výzva a splátkový kalendár</H2>
      <P>
        Keď dlh pretečie do druhého mesiaca, pritvrď formu. Pošli doporučene alebo dátovou schránkou
        výzvu na úhradu, ktorá obsahuje:
      </P>
      <Seznam>
        <Polozka>rozpis dlhu po mesiacoch a položkách (nájomné, zálohy),</Polozka>
        <Polozka>celkovú sumu a číslo účtu,</Polozka>
        <Polozka>lehotu na úhradu — rozumných 10 až 15 dní,</Polozka>
        <Polozka>upozornenie, že pri nezaplatení pristúpiš k ukončeniu nájmu a vymáhaniu.</Polozka>
      </Seznam>
      <P>
        Ak nájomca komunikuje a má reálny plán, splátkový kalendár sa oplatí — písomne,
        s presnými termínmi a s dohodou, že pri nedodržaní je celý dlh splatný naraz.
        Súd aj exekúcia stoja čas, ktorý nemáš.
      </P>

      <H2 id="tri">Tri mesiace dlhu: výpoveď</H2>
      <Tabulka
        hlavicka={['Situácia', 'Čo môžeš', 'Čo musí predchádzať']}
        radky={[
          ['Dlh 1–2 mesiace', 'výzva, splátkový kalendár', 'nič'],
          ['Dlh 3 mesiace a viac', 'výpoveď bez výpovednej lehoty', 'preukázateľná výzva na nápravu'],
          ['Opakované oneskorené platby', 'výpoveď s trojmesačnou lehotou pre hrubé porušenie', 'doložené upomienky'],
        ]}
      />
      <P>
        Dlh zodpovedajúci trom mesačným platbám nájomného a služieb zákon výslovne označuje za
        obzvlášť závažné porušenie povinností. Aj tak však musí najskôr prísť výzva, aby nájomca
        protiprávny stav odstránil. Náležitosti výpovede — hlavne to poučenie, bez ktorého je
        neplatná — rozoberám
        v článku <OdkazClanek slug="vypoved-z-najmu">o výpovedi z nájmu</OdkazClanek>.
      </P>

      <H2 id="jistota">Kedy siahnuť na zábezpeku</H2>
      <P>
        Zábezpeka (jistota) sa spravidla započítava pri skončení nájmu. Použiť ju skôr sa dá len vtedy, keď to
        máš v zmluve dohodnuté vrátane povinnosti nájomcu zábezpeku doplniť. Inak si zabezpečenie
        spotrebuješ v polovici problému a do konca nájmu už nič nemáš.
      </P>
      <P>
        Ako sa zábezpeka vyúčtováva a čo z nej smieš strhnúť, nájdeš
        v článku <OdkazClanek slug="jistota-kauce">o kaucii</OdkazClanek>.
      </P>

      <H2 id="soud">Žaloba, platobný rozkaz a exekúcia</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Predžalobná výzva.</strong> Posiela sa najmenej 7 dní pred podaním žaloby. Bez nej
          riskuješ, že ti súd neprizná náhradu trov konania.
        </Polozka>
        <Polozka>
          <strong>Žaloba na zaplatenie.</strong> Pri jasnom dlhu doloženom zmluvou a výpismi súd
          často vydá platobný rozkaz bez pojednávania.
        </Polozka>
        <Polozka>
          <strong>Návrh na vypratanie</strong>, ak sa nájomca po skončení nájmu nevysťahoval.
          Od roku 2026 na to existuje rýchlejší príkaz na vypratanie — pozri ďalšiu časť.
        </Polozka>
        <Polozka>
          <strong>Exekúcia</strong> po nadobudnutí právoplatnosti — zrážky zo mzdy, účet, hnuteľné veci,
          prípadne vypratanie bytu.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Peniaze sa vymáhajú naďalej rovnako pomaly — od prvej nezaplatenej platby po skutočné zaplatenie
          uplynú často mesiace. Preto sa oplatí reagovať hneď a nenechať dlh narásť do výšky,
          ktorú už nájomca nikdy nesplatí.
        </p>
      </Ramecek>

      <H2 id="vyklizeni">Nový príkaz na vypratanie (od roku 2026)</H2>
      <P>
        Kedysi trvalo vysťahovanie nájomcu po skončení nájmu pokojne rok. Od 1. 1. 2026 môže súd
        vydať <strong>príkaz na vypratanie</strong> (rozkaz k vyklizení) — bez pojednávania a bez dlhého dokazovania, podobne ako
        platobný rozkaz pri dlhu. Platí len pre situáciu, keď nájom <strong>už platne skončil</strong>{' '}
        (výpoveďou, dohodou alebo uplynutím doby) a nájomca napriek tomu zostáva.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Písomná výzva na vypratanie</strong> najmenej 14 dní pred podaním návrhu. Pošli ju
          na adresu na doručovanie alebo poslednú známu adresu, doporučene alebo dátovou schránkou.
        </Polozka>
        <Polozka>
          <strong>Návrh na okresný súd</strong> podľa miesta bytu. Prilož nájomnú zmluvu, doklad
          o skončení nájmu (výpoveď s doručenkou, dohodu), výzvu na vypratanie a výpis z katastra.
        </Polozka>
        <Polozka>
          <strong>15 dní pre nájomcu.</strong> Príkaz sa mu doručí do vlastných rúk a do 15 dní
          sa musí vysťahovať, alebo podať odpor.
        </Polozka>
        <Polozka>
          <strong>Bez odporu</strong> nadobudne príkaz právoplatnosť a je z neho exekučný titul — exekútor
          môže byt vypratať. <strong>S odporom</strong> sa príkaz ruší a súd vec prejedná v bežnom
          konaní.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Príkaz súd nevydá, keď je skončenie nájmu sporné — typicky keď nájomca na súde napadol
          oprávnenosť výpovede. Preto na výpovedi toľko záleží: bez chýb v náležitostiach a s doloženým
          doručením. Ako na to, je v článku <OdkazClanek slug="vypoved-z-najmu">o výpovedi z nájmu</OdkazClanek>.
        </p>
      </Ramecek>

      <H2 id="nesmis">Čo nesmieš robiť nikdy</H2>
      <Seznam>
        <Polozka><strong>Vymeniť zámok</strong> alebo inak zabrániť nájomcovi vo vstupe.</Polozka>
        <Polozka><strong>Odpojiť vodu, teplo alebo elektrinu.</strong></Polozka>
        <Polozka><strong>Vysťahovať veci</strong> alebo ich zadržať ako „zálohu“.</Polozka>
        <Polozka><strong>Vstúpiť do bytu bez súhlasu</strong> okrem havárie.</Polozka>
        <Polozka><strong>Zverejniť dlh</strong> susedom alebo zamestnávateľovi.</Polozka>
      </Seznam>
      <P>
        Každý z týchto krokov z teba urobí toho, kto porušuje právo — a dlžník, ktorý mal prehrať,
        zrazu má nárok na náhradu škody.
      </P>

      <H2 id="prevence">Ako tomu predísť pri ďalšom nájomcovi</H2>
      <Seznam>
        <Polozka><strong>Zábezpeka v plnej výške</strong>, ktorú zákon dovoľuje.</Polozka>
        <Polozka><strong>Splatnosť na začiatku mesiaca</strong>, nie na konci — získaš mesiac náskoku.</Polozka>
        <Polozka><strong>Variabilný symbol pre každý byt</strong>, aby bolo jasné, kto zaplatil.</Polozka>
        <Polozka><strong>Kontrola platby v rovnaký deň každý mesiac</strong> — nie raz za štvrťrok.</Polozka>
        <Polozka><strong>Doklady o príjme</strong> pred podpisom a overenie v insolvenčnom registri, ktorý je verejný a zadarmo.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio ukazuje pri každom mesiaci rozdiel medzi predpisom a tým, čo naozaj prišlo, takže
          nezaplatený mesiac vidíš hneď, nie až pri hľadaní v banke. Keď príde na výzvu alebo žalobu,
          vytiahneš dlh rozpísaný mesiac po mesiaci jedným exportom.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
