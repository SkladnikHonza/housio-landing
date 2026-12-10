import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'rozkaz-k-vyklizeni',
  nadpis: 'Príkaz na vypratanie v Česku: bývalý nájomca z bytu za týždne, nie za rok',
  perex: 'Od roku 2026 môže český súd nariadiť vypratanie bytu bez pojednávania. Kedy to ide, akú výzvu poslať 14 dní vopred, čo priložiť k návrhu a čo sa stane, keď nájomca podá odpor.',
  tema: 'problemy',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-to-je', nadpis: 'Čo je príkaz na vypratanie' },
    { id: 'kdy', nadpis: 'Kedy ho môžeš použiť a kedy nie' },
    { id: 'vyzva', nadpis: 'Krok 1: výzva na vypratanie' },
    { id: 'navrh', nadpis: 'Krok 2: návrh na súd' },
    { id: 'lhuta', nadpis: 'Krok 3: 15 dní pre nájomcu' },
    { id: 'odpor', nadpis: 'Keď nájomca podá odpor' },
    { id: 'chyby', nadpis: 'Chyby, pre ktoré to nevyjde' },
  ],
  faq: [
    {
      otazka: 'Odkedy platí príkaz na vypratanie?',
      odpoved: 'Od 1. januára 2026, keď ho do českého Občianskeho súdneho poriadku (občanský soudní řád) priniesla novela. Súd ho vydá bez pojednávania, len na základe listín, ktoré k návrhu priložíš.',
    },
    {
      otazka: 'Koľko dní vopred musím poslať výzvu na vypratanie?',
      odpoved: 'Písomnú výzvu musíš nájomcovi poslať najmenej 14 dní pred podaním návrhu na súd, na adresu na doručovanie alebo poslednú známu adresu. Bez nej súd príkaz nevydá.',
    },
    {
      otazka: 'Čo ak nájomca podá odpor?',
      odpoved: 'Odporom sa príkaz celý ruší a súd vec prejedná bežne, s ústnym pojednávaním. Odpor nemusí nájomca nijako zdôvodniť. Konanie sa tým predĺži, ale súd má na rozhodnutie lehotu šesť mesiacov od začatia.',
    },
    {
      otazka: 'Môžem príkaz na vypratanie použiť, keď nájomca napadol výpoveď na súde?',
      odpoved: 'Nie. Keď beží konanie o preskúmaní oprávnenosti výpovede, súd príkaz nevydá, pretože skončenie nájmu je sporné. Musíš počkať na výsledok alebo podať bežnú žalobu na vypratanie.',
    },
    {
      otazka: 'Vymôžem príkazom aj dlžné nájomné?',
      odpoved: 'Nie, príkaz rieši len vypratanie bytu. Dlžné nájomné a náhradu za užívanie bytu bez právneho dôvodu vymáhaš zvlášť, typicky žalobou na zaplatenie s platobným rozkazom.',
    },
  ],
  zdroje: [
    'zákon č. 99/1963 Sb., Občiansky súdny poriadok (český), v znení účinnom od 1. 1. 2026',
    '§ 2286 a nasl. českého Občianskeho zákonníka',
  ],
}

export default function RozkazKVyklizeni() {
  return (
    <>
      <Perex>
        Nájom skončil, výpovedná lehota uplynula a nájomca stále býva. Kedysi ťa čakala žaloba,
        pojednávanie, odvolanie a rok čakania, počas ktorého si platil hypotéku a fond opráv za byt,
        do ktorého si sa nedostal. Od januára 2026 existuje skratka: príkaz na vypratanie (rozkaz k vyklizení).
      </Perex>

      <Shrnuti>
        <li>Príkaz na vypratanie vydá súd bez pojednávania, keď nájom preukázateľne skončil.</li>
        <li>Najmenej 14 dní pred návrhom musíš nájomcovi poslať písomnú výzvu na vypratanie.</li>
        <li>Nájomca má 15 dní od doručenia: vysťahovať sa, alebo podať odpor.</li>
        <li>Bez odporu je z príkazu exekučný titul. S odporom sa ide na bežné pojednávanie.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">Čo je príkaz na vypratanie</H2>
      <P>
        Je to obdoba platobného rozkazu, len namiesto peňazí nariaďuje opustiť byt. Súd ho vydá len
        na základe listín, ktoré priložíš, bez ústneho pojednávania a bez dokazovania. Príkaz sa
        doručí nájomcovi do vlastných rúk a dá mu na výber: do 15 dní sa vysťahovať, alebo
        v rovnakej lehote podať odpor.
      </P>
      <Tabulka
        hlavicka={['', 'Bežná žaloba na vypratanie', 'Príkaz na vypratanie']}
        radky={[
          ['Pojednávanie na súde', 'áno, často viac', 'nie'],
          ['Dokazovanie', 'svedkovia, listiny, výsluchy', 'len priložené listiny'],
          ['Typická doba do právoplatného rozhodnutia', 'mesiace až rok', 'týždne, ak nepríde odpor'],
          ['Čo musí predchádzať', 'výzva kvôli trovám konania', 'písomná výzva najmenej 14 dní vopred'],
        ]}
      />

      <H2 id="kdy">Kedy ho môžeš použiť a kedy nie</H2>
      <P>Príkaz je len pre situáciu, keď <strong>nájom už platne skončil</strong> a bývalý nájomca napriek tomu zostáva:</P>
      <Seznam>
        <Polozka>uplynula doba, na ktorú bola zmluva uzavretá, a ty si nájomcu vyzval na odchod,</Polozka>
        <Polozka>skončila výpovedná lehota po tvojej výpovedi,</Polozka>
        <Polozka>uplynula lehota po výpovedi bez výpovednej lehoty pre hrubé porušenie, napríklad dlh za tri mesiace,</Polozka>
        <Polozka>nájom skončil dohodou a nájomca termín vysťahovania nedodržal.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Príkaz súd <strong>nevydá</strong>, keď je skončenie nájmu sporné. Typicky keď nájomca
          na súde napadol oprávnenosť výpovede, alebo keď z listín nie je jasné, že nájom naozaj
          skončil. Preto na bezchybnej výpovedi stojí všetko. Náležitosti rozoberám v článku
          o <OdkazClanek slug="vypoved-z-najmu">výpovedi z nájmu</OdkazClanek>.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Pozor na zmluvy na dobu určitú. Keď doba uplynie a nájomca býva ďalej tri mesiace
          bez toho, aby si ho vyzval na odchod, nájom sa sám obnoví. Potom žiadny skončený nájom nemáš
          a príkaz nedostaneš.
        </p>
      </Ramecek>

      <H2 id="vyzva">Krok 1: výzva na vypratanie</H2>
      <P>
        Najmenej <strong>14 dní pred podaním návrhu</strong> pošli bývalému nájomcovi písomnú
        výzvu, aby byt vypratal. Bez nej súd príkaz nevydá.
      </P>
      <Seznam>
        <Polozka>Pošli ju na <strong>adresu na doručovanie</strong>, ktorú ti nájomca oznámil, alebo na poslednú známu adresu.</Polozka>
        <Polozka>Doporučene s doručenkou alebo cez dátovú schránku. Potrebuješ doklad o odoslaní a dátum.</Polozka>
        <Polozka>Uveď byt, dôvod a dátum skončenia nájmu, termín vypratania a odovzdania kľúčov.</Polozka>
        <Polozka>Pripoj upozornenie, že inak podáš návrh na vydanie príkazu na vypratanie.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          <em>„Nájom bytu č. 12 v dome Dlouhá 8, Ostrava, skončil dňa 31. 1. 2027 uplynutím
          výpovednej lehoty. Vyzývam Vás, aby ste byt vypratali a odovzdali mi kľúče najneskôr do
          15. 2. 2027. Ak tak neurobíte, podám na súd návrh na vydanie príkazu na vypratanie.“</em>
        </p>
      </Ramecek>

      <H2 id="navrh">Krok 2: návrh na súd</H2>
      <P>
        Návrh podávaš na <strong>okresný súd podľa miesta bytu</strong>. Keďže súd rozhoduje
        len z listín, nesmie nič chýbať:
      </P>
      <Seznam cislovany>
        <Polozka><strong>Nájomná zmluva</strong> vrátane dodatkov.</Polozka>
        <Polozka><strong>Doklad o skončení nájmu:</strong> výpoveď s doručenkou, dohoda o skončení, alebo zmluva na dobu určitú s výzvou na odchod.</Polozka>
        <Polozka><strong>Výzva na vypratanie</strong> s dokladom, že odišla najmenej 14 dní pred návrhom.</Polozka>
        <Polozka><strong>Výpis z katastra nehnuteľností</strong>, ktorý dokladá, že si vlastník.</Polozka>
      </Seznam>
      <P>
        Súd môže príkaz vydať aj vtedy, keď oň v žalobe na vypratanie výslovne nežiadaš, ak
        listiny stačia. Napriek tomu sa oplatí to v návrhu napísať.
      </P>

      <H2 id="lhuta">Krok 3: 15 dní pre nájomcu</H2>
      <P>
        Príkaz sa doručuje do vlastných rúk. Od doručenia má bývalý nájomca 15 dní, aby byt
        vypratal, alebo podal odpor.
      </P>
      <Seznam>
        <Polozka>
          <strong>Vysťahuje sa:</strong> prevezmi byt s odovzdávacím protokolom a fotkami. Vzor
          nájdeš v článku o <OdkazClanek slug="predavaci-protokol">odovzdávacom protokole</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Nereaguje:</strong> príkaz nadobudne právoplatnosť a je exekučným titulom. Podáš návrh
          na exekúciu vyprataním a byt vyprace súdny exekútor.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Ani s právoplatným príkazom v ruke nevypratávaj sám. Výmena zámkov alebo vynesenie vecí je
          nedovolená svojpomoc. Vypratanie vykonáva exekútor.
        </p>
      </Ramecek>

      <H2 id="odpor">Keď nájomca podá odpor</H2>
      <P>
        Odpor nemusí byť zdôvodnený a príkaz tým celý padá. Súd potom vec prejedná bežným
        spôsobom s ústnym pojednávaním. Novela však zrýchlila aj toto: rozhodnutie vo veci samej má
        prísť do šiestich mesiacov od začatia konania a odročiť na žiadosť účastníkov sa dá len raz.
      </P>
      <P>
        Nestratil si nič. Listiny, ktoré si priložil, poslúžia aj v bežnom konaní. Preto sa
        oplatí pripraviť návrh starostlivo od začiatku.
      </P>

      <H2 id="chyby">Chyby, pre ktoré to nevyjde</H2>
      <Seznam>
        <Polozka>výzva odišla neskôr než 14 dní pred návrhom, alebo sa nedá doložiť, kedy odišla,</Polozka>
        <Polozka>výpoveď nemá poučenie o práve podať námietky, a nájom preto neskončil,</Polozka>
        <Polozka>pri nájme na dobu určitú chýba výzva na odchod a nájom sa obnovil,</Polozka>
        <Polozka>chýba výpis z katastra alebo dodatok, ktorý menil zmluvné strany,</Polozka>
        <Polozka>nájomca už na súde napadol výpoveď.</Polozka>
      </Seznam>
      <P>
        Dlžné nájomné príkaz nerieši. Ako postupovať s dlhom od prvej upomienky, je v článku
        o <OdkazClanek slug="neplatici-najemnik">neplatiacom nájomcovi</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          K návrhu potrebuješ zmluvu, výpoveď a prehľad dlhu pokope. V Housiu máš pri každom
          byte zmluvu, dokumenty aj platby mesiac po mesiaci, takže podklady pre súd nehľadáš
          v e-mailoch, ale stiahneš ich na jednom mieste.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
