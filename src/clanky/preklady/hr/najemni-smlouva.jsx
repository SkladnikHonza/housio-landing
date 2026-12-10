import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'najemni-smlouva',
  nadpis: 'Ugovor o najmu stana u Češkoj: što mora sadržavati, a što zakon ne dopušta',
  perex: 'Obvezni sastojci, gornja granica za jamčevinu i ugovornu kaznu, odredbe koje se ne uzimaju u obzir i ono što u ugovor dodati povrh toga. Sa strukturom po kojoj ćeš ugovor provjeriti za deset minuta.',
  tema: 'smlouva',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 10,
  sekce: [
    { id: 'povinne', nadpis: 'Što ugovor mora sadržavati' },
    { id: 'navic', nadpis: 'Što zakon ne zahtijeva, ali ti to želiš' },
    { id: 'jistota', nadpis: 'Jamčevina i ugovorna kazna: zajednička gornja granica' },
    { id: 'nesmi', nadpis: 'Odredbe koje se ne uzimaju u obzir' },
    { id: 'doba', nadpis: 'Određeno, neodređeno vrijeme i automatsko produljenje' },
    { id: 'predani', nadpis: 'Primopredaja stana i mjerila' },
    { id: 'kontrola', nadpis: 'Kontrolni popis prije potpisa' },
  ],
  faq: [
    {
      otazka: 'Mora li ugovor o najmu biti u pisanom obliku?',
      odpoved: 'Da, zakon za najam stana zahtijeva pisani oblik. Ako ugovor nije u pisanom obliku, a najmoprimac stan u dobroj vjeri koristi barem tri godine, najmodavac ne može isticati ništetnost zbog nedostatka oblika. U praksi kod usmenog dogovora uvijek gubi onaj tko nema čime dokazati.',
    },
    {
      otazka: 'Mogu li najmoprimcu zabraniti da u stanu prijavi prebivalište?',
      odpoved: 'Ne. Prebivalište (trvalý pobyt) je evidencijski podatak i zabrana u ugovoru o najmu nema učinka. Prijava prebivališta ne zasniva nikakvo pravo na stan, a nakon završetka najma adresa se odjavljuje neovisno o tome što piše u ugovoru.',
    },
    {
      otazka: 'Mogu li ograničiti broj osoba u stanu?',
      odpoved: 'Da, primjeren broj osoba s obzirom na veličinu stana možeš ugovoriti. Ne možeš međutim najmoprimcu zabraniti da k sebi primi blisku osobu — o primanju novog člana kućanstva mora te obavijestiti bez nepotrebnog odgađanja.',
    },
    {
      otazka: 'Što ako najmoprimac potpiše nešto što zakon zabranjuje?',
      odpoved: 'Takva se odredba ne uzima u obzir — potpis na tome ništa ne mijenja. Ostatak ugovora međutim ostaje na snazi, pa jedna neispravna rečenica ne obara cijeli ugovor.',
    },
    {
      otazka: 'Mogu li u ugovoru ugovoriti da najmoprimac plaća sitne popravke?',
      odpoved: 'Redovito održavanje i sitni popravci po zakonu idu na teret najmoprimca i bez ugovora. Što je sitni popravak i redovito održavanje, određuje Uredba Vlade br. 308/2015 Zb. Od 1. 1. 2026. vrijede nova ograničenja: jedan sitni popravak do 1.500 CZK i godišnje najviše 150 CZK po m² stana. U ugovoru uputi na uredbu „u važećem tekstu“, a ne na fiksni iznos — kod starih ugovora s upisanih tisuću kruna sporno je ne vrijedi li i dalje taj iznos.',
    },
  ],
  zdroje: ['§ 2235 i dalje Građanskog zakonika', 'Uredba Vlade br. 308/2015 Zb., u tekstu Uredbe br. 493/2025 Zb.'],
}

export default function NajemniSmlouva() {
  return (
    <>
      <Perex>
        Ugovor o najmu stana (nájemní smlouva) ne mora biti složen. Mora ipak imati nekoliko stvari bez kojih se
        dogovor teško dokazuje — i ne smije sadržavati odredbe koje zakon jednostavno ne uzima u obzir, čak i ako ih
        najmoprimac potpiše.
      </Perex>

      <Shrnuti>
        <li>Ugovor mora biti u pisanom obliku i iz njega mora biti jasno tko, što, za koliko i na koliko dugo.</li>
        <li>Jamčevina i ugovorna kazna zajedno ne smiju premašiti trostruku mjesečnu najamninu.</li>
        <li>Zabrana prijave prebivališta, odricanje od prava najmoprimca i otkazni razlozi izvan zakona nemaju učinka.</li>
        <li>Najam na određeno vrijeme nakon tri mjeseca šutnje automatski se produljuje.</li>
        <li>Zapisnik o primopredaji nije obvezan, ali je najjeftinije osiguranje koje imaš.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="povinne">Što ugovor mora sadržavati</H2>
      <P>
        Najam stana uređuje <Zakon>§ 2235 i dalje Građanskog zakonika</Zakon> (Zakon br. 89/2012 Zb.), a ugovor mora biti
        u pisanom obliku. Minimum bez kojeg ne ide:
      </P>
      <Seznam>
        <Polozka>
          <strong>Ugovorne strane.</strong> Ime, datum rođenja i adresa za obje strane. Kod najmodavca
          tvrtke naziv, matični broj (IČO) i sjedište. Kod više suvlasnika svi, ili onaj tko je ovlašten.
        </Polozka>
        <Polozka>
          <strong>Predmet najma.</strong> Točna oznaka stana — broj jedinice, adresa, kat,
          raspored, podna površina i što pripada stanu (podrum, parkirno mjesto, spremište, oprema).
        </Polozka>
        <Polozka>
          <strong>Najamnina.</strong> Konkretan iznos ili barem način kako će se odrediti. Najamninu
          i predujmove za usluge navodi odvojeno — trebaš to kod obračuna i kod poreza.
        </Polozka>
        <Polozka>
          <strong>Usluge i predujmovi.</strong> Koje usluge osiguravaš, koliki su predujmovi i kako će se
          obračunavati. Ono čega nema u ugovoru, ne možeš najmoprimcu kasnije zaračunati.
        </Polozka>
        <Polozka>
          <strong>Trajanje najma.</strong> Na određeno vrijeme s konkretnim datumom ili na neodređeno vrijeme.
          Kad to u ugovoru nedostaje, vrijedi najam na neodređeno vrijeme.
        </Polozka>
        <Polozka>
          <strong>Dospijeće i način plaćanja.</strong> Do kojeg dana, na koji račun i s kojim pozivom
          na broj (variabilní symbol). Bez poziva na broj kod više stanova teško se uparuje tko je što platio.
        </Polozka>
      </Seznam>

      <H2 id="navic">Što zakon ne zahtijeva, ali ti to želiš</H2>
      <Tabulka
        hlavicka={['Odredba', 'Zašto se isplati']}
        radky={[
          ['Broj osoba u stanu', 'Odlučuje o predujmovima za vodu i otpad i daje ti pregled tko u stanu stanuje'],
          ['Stanje mjerila pri primopredaji', 'Bez njega se prvi obračun radi odokativno'],
          ['Pravila za kućne ljubimce', 'Držanje životinje ne može se zabraniti, ali možeš ugovoriti uvjete i čišćenje'],
          ['Suglasnost s podnajmom', 'Bez nje najmoprimac može dio stana dati u podnajam i bez tvog znanja, ako u stanu sam stanuje'],
          ['Kontakt za havarije', 'Uštedi štetu kad u nedjelju navečer pukne vertikala'],
          ['Uputa na evidencijski list', 'Omogućuje mijenjanje predujmova bez dodatka ugovoru'],
        ]}
      />
      <P>
        Posljednji redak važniji je nego što izgleda. Bez rečenice da se visina predujmova određuje evidencijskim
        listom (evidenční list), svaku promjenu predujmova moraš raditi dodatkom. Detalje objašnjavam
        u članku <OdkazClanek slug="evidencni-list">o evidencijskom listu</OdkazClanek>.
      </P>

      <H2 id="jistota">Jamčevina i ugovorna kazna: zajednička gornja granica</H2>
      <P>
        Jamčevinu (jistota, u svakodnevnom govoru kauce) zakon dopušta, ali ograničava njezinu visinu. Prema <Zakon>§ 2254</Zakon> smije
        jamčevina <em>zajedno s ugovornom kaznom</em> iznositi najviše trostruku mjesečnu najamninu.
        Mogućnost ugovaranja ugovorne kazne vratila se u zakon izmjenom koja je stupila na snagu 1. srpnja 2020. —
        upravo s tom zajedničkom gornjom granicom.
      </P>
      <Ramecek druh="priklad">
        <p>
          Najamnina 20.000 CZK. Jamčevina i ugovorna kazna zajedno ne smiju premašiti
          <strong> 60.000 CZK</strong>. Uzmeš li jamčevinu od 50.000 CZK, za ugovorne kazne ostaje
          prostor od 10.000 CZK.
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>Iz jamčevine pokrivaš dug za najamninu, za usluge i štetu iznad uobičajenog trošenja.</Polozka>
        <Polozka>Pri završetku najma je vraćaš — umanjenu za ono što ti najmoprimac s pravom duguje.</Polozka>
        <Polozka>Najmoprimac po zakonu ima pravo na kamate na jamčevinu od trenutka davanja, čak i ako ugovor o njima šuti.</Polozka>
      </Seznam>
      <P>
        Više o tome što smiješ odbiti i kada moraš vratiti naći ćeš
        u članku <OdkazClanek slug="jistota-kauce">o jamčevini</OdkazClanek>.
      </P>

      <H2 id="nesmi">Odredbe koje se ne uzimaju u obzir</H2>
      <P>
        Najmoprimac se unaprijed ne može odreći prava koja mu daje zakon. Takva odredba nema učinka bez
        obzira na potpis. U praksi je najčešće riječ o ovome:
      </P>
      <Seznam>
        <Polozka><strong>Zabrana prijave prebivališta u stanu.</strong></Polozka>
        <Polozka><strong>Zabrana primanja bliske osobe u kućanstvo.</strong> Primjeren broj osoba možeš ugovoriti, zabranu bliskih ne.</Polozka>
        <Polozka><strong>Odricanje od naknade troškova</strong> koje je najmoprimac imao za nužne popravke koje nisi napravio ni nakon poziva.</Polozka>
        <Polozka><strong>Otkazni razlozi izvan zakona</strong> ili kraći otkazni rok nego što zakon dopušta.</Polozka>
        <Polozka><strong>Ugovorne kazne iznad zajedničke gornje granice</strong> s jamčevinom.</Polozka>
        <Polozka><strong>Obveza najmoprimca da plaća sve popravke</strong> uključujući one koji po zakonu idu na teret najmodavca.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Odredba bez učinka ne obara cijeli ugovor — ostatak vrijedi dalje. Problem nastaje tek u trenutku
          kad se na takvu odredbu oslanjaš. Tipično kad otkažeš najam iz razloga koji jest
          u ugovoru, ali ga zakon ne poznaje.
        </p>
      </Ramecek>

      <H2 id="doba">Određeno, neodređeno vrijeme i automatsko produljenje</H2>
      <H3>Najam na određeno vrijeme</H3>
      <P>
        Završava istekom vremena. Pazi na automatsko produljenje: ako najmoprimac nastavi koristiti stan
        barem tri mjeseca nakon dana kad je najam trebao završiti, a ti ga pisanim putem ne pozoveš da stan napusti,
        najam se obnavlja na isto vrijeme — ali najviše na dvije godine.
      </P>
      <H3>Najam na neodređeno vrijeme</H3>
      <P>
        Najmoprimac može otkazati bez navođenja razloga uz tromjesečni otkazni rok. Ti trebaš
        zakonski razlog, a otkaz mora sadržavati pouku o pravu na podnošenje prigovora sudu —
        inače je ništetan. Cijeli postupak objašnjavam
        u članku <OdkazClanek slug="vypoved-z-najmu">o otkazu najma</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Ugovor na određeno vrijeme nije zaštita od lošeg najmoprimca — tijekom ugovorenog vremena
          ni njega ne možeš tek tako otkazati. Prednost je samo u tome što jednom završi sam od sebe.
        </p>
      </Ramecek>

      <H2 id="predani">Primopredaja stana i mjerila</H2>
      <P>
        Zapisnik o primopredaji (předávací protokol) nije zakonska obveza, ali je najjeftinije osiguranje koje imaš.
        Upiši u njega datum, stanja svih mjerila, broj predanih ključeva, stanje opreme i priloži fotografije.
        Bez njega se nakon godinu dana teško dokazuje da ogrebotine na vratima nije bilo. Detaljne upute
        su u članku <OdkazClanek slug="predavaci-protokol">o zapisniku o primopredaji</OdkazClanek>.
      </P>

      <H2 id="kontrola">Kontrolni popis prije potpisa</H2>
      <Seznam>
        <Polozka>Slažu li se ime, datum rođenja i adresa za obje strane?</Polozka>
        <Polozka>Je li stan opisan tako da ga se ne može zamijeniti?</Polozka>
        <Polozka>Je li najamnina odvojena od predujmova za usluge?</Polozka>
        <Polozka>Piše li kod predujmova koje usluge pokrivaju?</Polozka>
        <Polozka>Je li jasno od kada do kada najam traje?</Polozka>
        <Polozka>Ne premašuje li jamčevina s ugovornom kaznom trostruku najamninu?</Polozka>
        <Polozka>Ima li u ugovoru uputa na evidencijski list i na sitne popravke?</Polozka>
        <Polozka>Ima li ugovor prilog sa zapisnikom o primopredaji i stanjima mjerila?</Polozka>
        <Polozka>Jesu li ga potpisali svi suvlasnici i svi najmoprimci?</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          U Housiu vodiš ugovore uz konkretnu nekretninu i najmoprimca — datum potpisa, valjanost,
          jamčevinu i raspodjelu najamnine i predujmova. Na ugovore koji istječu nadzorna ploča upozori unaprijed, pa
          najam na određeno vrijeme ne prijeđe u automatsko produljenje samo zato što se na njega
          zaboravilo. Datoteku s ugovorom učitaš na isto mjesto, pa je ne moraš tražiti u e-mailu.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. prosinca 2026." zdroje={META.zdroje} />
    </>
  )
}
