import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'uzaverka-roku-pronajimatele',
  nadpis: 'Zaključenje godine za najmodavce u Češkoj: što u prosincu i siječnju (2026./2027.)',
  perex: 'Očitanja brojila na dan 31. prosinca, inflacija i povišenje najamnine, porez na nekretnine, podloge za prijavu i obračun usluga do kraja travnja. Svi rokovi na prijelazu godine na jednom mjestu.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 7,
  sekce: [
    { id: 'terminy', nadpis: 'Rokovi za prvo polugodište 2027.' },
    { id: 'prosinec', nadpis: 'Do 31. prosinca' },
    { id: 'leden', nadpis: 'U siječnju' },
    { id: 'jaro', nadpis: 'Od veljače do travnja' },
    { id: 'plan', nadpis: 'Isplaniraj 2027. godinu' },
  ],
  faq: [
    {
      otazka: 'Do kada moram najmoprimcu dostaviti obračun usluga za 2026. godinu?',
      odpoved: 'Najkasnije u roku od četiri mjeseca od kraja obračunskog razdoblja. Kad je obračunsko razdoblje kalendarska godina, to je do 30. travnja 2027. Preplata ili dug zatim se podmiruju u roku od četiri mjeseca od dostave obračuna.',
    },
    {
      otazka: 'Kada se podnosi porezna prijava za 2026. godinu?',
      odpoved: 'Papirnato do 1. travnja 2027., elektronički do 3. svibnja 2027. (1. svibnja je subota i blagdan, 2. svibnja nedjelja), a s poreznim savjetnikom do 1. srpnja 2027. Rok za svaki slučaj provjeri u poreznom kalendaru Financijske uprave.',
    },
    {
      otazka: 'Moram li svake godine podnositi prijavu poreza na nekretnine?',
      odpoved: 'Ne, samo kad se nešto promijenilo, obično nakon kupnje ili prodaje stana. Za 2027. godinu rok je 1. veljače 2027., jer 31. siječnja pada u nedjelju. Porez dospijeva do 31. svibnja 2027.',
    },
    {
      otazka: 'Kada mogu povisiti najamninu za inflaciju za 2026. godinu?',
      odpoved: 'Prema inflacijskoj klauzuli u ugovoru, čim Češki statistički ured u siječnju 2027. objavi prosječnu godišnju stopu inflacije za 2026., i od datuma koji klauzula određuje. Bez klauzule vrijedi zakonski postupak s prijedlogom najmoprimcu i gornjom granicom od 20 % za tri godine.',
    },
  ],
  zdroje: [
    'Zakon br. 67/2013 Zb., § 7 i § 8',
    '§ 136 i § 33 Zakona br. 280/2009 Zb., Porezni red',
    'Zakon br. 338/1992 Zb., o porezu na nekretnine',
    '§ 2248 i § 2249 Građanskog zakonika',
  ],
}

export default function UzaverkaRokuPronajimatele() {
  return (
    <>
      <Perex>
        Prijelaz godine najmodavcu je najgušće razdoblje. U četiri mjeseca susreću se očitanja,
        inflacija, dva poreza i obračun usluga (vyúčtování služeb). Ništa od toga nije komplicirano,
        samo se ne smije propustiti. Ovdje je sve redom kojim dolazi.
      </Perex>

      <Shrnuti>
        <li>31. prosinca: očitanja brojila i zaključen pregled prihoda i rashoda za 2026. godinu.</li>
        <li>Siječanj: inflacija za 2026., obavijest o povišenju najamnine, prijava poreza na nekretnine do 1. veljače.</li>
        <li>1. travnja papirnato, 3. svibnja elektronički: prijava poreza na dohodak za 2026. godinu.</li>
        <li>30. travnja: obračun usluga za 2026. godinu dostavljen najmoprimcima.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="terminy">Rokovi za prvo polugodište 2027.</H2>
      <Tabulka
        hlavicka={['Rok', 'Što', 'Koga se to tiče']}
        radky={[
          ['31. prosinca 2026.', 'očitanja vodomjera i mjerila topline', 'tko obračunava usluge za kalendarsku godinu'],
          ['sredina siječnja', 'Češki statistički ured (ČSÚ) objavljuje prosječnu inflaciju za 2026.', 'tko ima inflacijsku klauzulu'],
          ['1. veljače 2027.', 'prijava poreza na nekretnine', 'samo tko je 2026. kupio, prodao ili pregradio'],
          ['1. travnja 2027.', 'prijava poreza na dohodak papirnato', 'najmodavci iznad praga za prijavu'],
          ['30. travnja 2027.', 'dostaviti obračun usluga za 2026.', 'tko naplaćuje predujmove za usluge'],
          ['3. svibnja 2027.', 'prijava poreza na dohodak elektronički', 'tko podnosi putem podatkovnog sandučića ili portala'],
          ['31. svibnja 2027.', 'dospijeće poreza na nekretnine', 'svi vlasnici'],
          ['1. srpnja 2027.', 'prijava s poreznim savjetnikom', 'tko podnosi putem poreznog savjetnika ili odvjetnika'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Kad kraj roka padne na vikend ili blagdan, pomiče se na najbliži radni dan. Zato ove godine
          1. veljače umjesto 31. siječnja i 3. svibnja umjesto 1. svibnja. Rokove za svaki slučaj provjeri
          u poreznom kalendaru Financijske uprave (Finanční správa).
        </p>
      </Ramecek>

      <H2 id="prosinec">Do 31. prosinca</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Očitanja brojila.</strong> Kad obračunavaš usluge za kalendarsku godinu, očitaj
          vodomjere i mjerila topline na dan 31. prosinca i fotografiraj ih s datumom. Fotografija
          uštedi spor oko svakog kubika. Više u natuknici <OdkazHeslo slug="odecet-meridel">očitanje brojila</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Provjeri uplate za cijelu godinu.</strong> Svaki mjesec za svaki stan: raspored plaćanja
          naspram onoga što je stiglo. Dug iz ožujka u travnju se lako naplati, u siječnju sljedeće godine
          već teže.
        </Polozka>
        <Polozka>
          <strong>Skupi isprave o rashodima.</strong> Računi za popravke, osiguranje, pričuvu, kamate
          na hipoteku. Ako koristiš stvarne rashode, bez isprave rashoda nemaš. Što se sve računa, piše
          u članku o <OdkazClanek slug="vydaje-z-pronajmu">stvarnim rashodima</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Sitni popravci.</strong> Godišnja gornja granica računa se za kalendarsku godinu. Od
          siječnja najmoprimcu ponovno kreće od nule. Ograničenja od 2026. godine nalaze se u članku
          o <OdkazClanek slug="drobne-opravy">sitnim popravcima</OdkazClanek>.
        </Polozka>
      </Seznam>

      <H2 id="leden">U siječnju</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Inflacija i povišenje najamnine.</strong> Ako u ugovoru imaš
          <OdkazHeslo slug="inflacni-dolozka"> inflacijsku klauzulu</OdkazHeslo>, pričekaj prosječnu
          godišnju stopu inflacije koju ČSÚ objavljuje sredinom siječnja. Zatim najmoprimcu pisanim putem
          priopći novi iznos i datum od kada vrijedi, točno prema klauzuli. Bez klauzule vrijedi zakonski
          postupak. Oboje razlažem u članku <OdkazClanek slug="zvyseni-najmu">o povišenju najamnine</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Porez na nekretnine.</strong> Prijavu podnosiš samo pri promjeni, primjerice kad si
          2026. kupio stan. Rok je 1. veljače 2027. Ako se ništa nije promijenilo, ne podnosiš ništa
          i samo platiš do 31. svibnja. Općine mogu mijenjati lokalni koeficijent, pa se iznos može
          promijeniti iako ništa nisi podnosio. Više u članku
          o <OdkazClanek slug="dan-z-nemovitych-veci">porezu na nekretnine</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Predujmovi za usluge za 2027. godinu.</strong> Od siječnja se mijenjaju cijene energije.
          Kad znaš da predujmovi neće biti dovoljni, prilagodi ih odmah, a ne tek nakon obračuna. Kako
          izračunati i priopćiti novi predujam, piše u članku o <OdkazClanek slug="zalohy-na-sluzby">predujmovima za usluge</OdkazClanek>.
        </Polozka>
      </Seznam>

      <H2 id="jaro">Od veljače do travnja</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Prijava poreza na dohodak za 2026. godinu.</strong> Odluči se između paušala od 30 %
          i stvarnih rashoda, zbroji prihode po stanovima i podnesi prijavu do 1. travnja, elektronički
          do 3. svibnja. Postupak je u članku o <OdkazClanek slug="dane-z-pronajmu">porezima
          na najam</OdkazClanek>, što predati knjigovođi u članku
          o <OdkazClanek slug="podklady-pro-ucetni">podlogama za knjigovođu</OdkazClanek>, a izračunati to možeš
          u <OdkazKalkulacka slug="dan-z-pronajmu">kalkulatoru poreza na najam</OdkazKalkulacka>.
        </Polozka>
        <Polozka>
          <strong>Obračun usluga do 30. travnja.</strong> Stvarni troškovi naspram predujmova, raspodijeljeni
          prema brojilima. Najmoprimac ima 30 dana za prigovore, a preplata ili dug podmiruju se u roku
          od četiri mjeseca od dostave. Pomoći će
          <OdkazKalkulacka slug="vyuctovani-sluzeb"> kalkulator obračuna</OdkazKalkulacka>.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Obračun od zajednice vlasnika (SVJ) često ti stigne tek u ožujku ili travnju. S najmoprimcima ne
          čekaj do posljednjeg dana. Rok 30. travnja vrijedi za tebe, čak i ako ti je upravitelj zgrade
          poslao podloge kasno.
        </p>
      </Ramecek>

      <H2 id="plan">Isplaniraj 2027. godinu</H2>
      <Seznam>
        <Polozka>
          <strong>Pregledi:</strong> izračunaj koji istječu 2027. i naruči servisera barem dva mjeseca
          unaprijed. Pregled je u članku
          o <OdkazClanek slug="povinne-revize">obveznim pregledima</OdkazClanek>.
        </Polozka>
        <Polozka><strong>Završeci ugovora na određeno vrijeme:</strong> za svaki zabilježi kada ćeš odlučiti o produljenju. Tri mjeseca šutnje nakon završetka znače obnovu najma.</Polozka>
        <Polozka><strong>Godišnjica osiguranja:</strong> policu stana ili odgovornosti obično mijenjaš ili otkazuješ na godišnjicu. Što najmodavac treba osigurati, piše u članku o <OdkazClanek slug="pojisteni-pronajimaneho-bytu">osiguranju iznajmljenog stana</OdkazClanek>.</Polozka>
        <Polozka><strong>Jamčevine:</strong> provjeri imaš li kod svakog ugovora upisan iznos i datum primitka.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio za svaki stan drži rasporede plaćanja, uplate, rashode, preglede, osiguranja i završetke
          ugovora. Na prijelazu godine tako ne moraš ništa skupljati: godišnji pregled i podloge za
          knjigovođu preuzmeš jednim izvozom. Na ugovore koji istječu i neplaćenu najamninu Housio te
          upozori e-mailom.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. prosinca 2026." zdroje={META.zdroje} />
    </>
  )
}
