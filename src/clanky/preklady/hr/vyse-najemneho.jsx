import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vyse-najemneho',
  nadpis: 'Kako odrediti najamninu u Češkoj da stan ne stoji prazan, a ni ne zarađuje malo',
  perex: 'Gdje saznati koliko se plaća u okolici, kako od oglasnih cijena doći do stvarnih, što jedan prazan mjesec radi prinosu i zašto se najviša najamnina ne mora isplatiti.',
  tema: 'najemne',
  datum: '2026-10-05',
  minut: 8,
  sekce: [
    { id: 'zdroje', nadpis: 'Gdje saznati koliko se plaća u okolici' },
    { id: 'srovnani', nadpis: 'Kako uspoređivati da to ima smisla' },
    { id: 'vynos', nadpis: 'Izračunaj prinos, ne samo najamninu' },
    { id: 'prazdno', nadpis: 'Jedan prazan mjesec košta više nego što misliš' },
    { id: 'rozhodnuti', nadpis: 'Koliko onda tražiti' },
  ],
  faq: [
    {
      otazka: 'Gdje ću saznati uobičajenu najamninu u svom kraju?',
      odpoved: 'Najbliže stvarnosti su aktualni oglasi usporedivih stanova u istoj četvrti, idealno dopunjeni podatkom za koliko su se stanovi doista iznajmili. Javne karte cijena daju grub okvir, ali ne uzimaju u obzir stanje stana ni kat.',
    },
    {
      otazka: 'Trebam li u najamninu uračunati predujmove za usluge?',
      odpoved: 'Ne. Najamnina i predujmovi u ugovoru idu odvojeno, a i u oglasu je bolje navesti oboje zasebno. Zainteresirani ionako računa s ukupnim iznosom, ali ti stavke trebaš imati odvojene zbog obračuna i poreza.',
    },
    {
      otazka: 'Što je bruto, a što neto prinos?',
      odpoved: 'Bruto prinos je godišnja najamnina podijeljena cijenom nekretnine. Neto uračunava i troškove — pričuvu, osiguranje, porez, popravke i mjesece bez najmoprimca. Upravo ta razlika odlučuje isplati li se ulaganje.',
    },
    {
      otazka: 'Isplati li se dati nižu najamninu pouzdanom najmoprimcu?',
      odpoved: 'Često da. Jedan prazan mjesec odnese otprilike osam posto godišnjeg prinosa, a zamjena najmoprimca tome dodaje čišćenje, oglašavanje i vrijeme. Stabilan najmoprimac nekoliko posto jeftinije često je isplativiji od najvišeg mogućeg iznosa.',
    },
    {
      otazka: 'Mogu li povisiti najamninu odmah nakon godinu dana?',
      odpoved: 'Zakonskim putem najranije godinu dana od posljednjeg povišenja i najviše za 20 % u posljednje tri godine. S inflacijskom klauzulom u ugovoru vrijedi ono što u njoj piše.',
    },
  ],
  zdroje: ['§ 2249 Građanskog zakonika', 'Uredba Vlade br. 453/2013 Zb.'],
}

export default function VyseNajemneho() {
  return (
    <>
      <Perex>
        Preniska najamnina (nájemné) vidi se odmah, previsoka tek nakon dva mjeseca praznog stana. Ovaj
        vodič govori o tome kako doći do broja koji će izdržati — i kako prepoznati da se viši iznos ne
        isplati, čak i kad ga netko ponudi.
      </Perex>

      <Shrnuti>
        <li>Uspoređuj sa stvarno sklopljenim najmovima, a ne samo s oglasnim cijenama.</li>
        <li>Najamninu i predujmove za usluge drži odvojeno već u oglasu.</li>
        <li>Računaj neto prinos nakon troškova, a ne samo najamninu.</li>
        <li>Jedan prazan mjesec proguta otprilike osam posto godišnjeg prinosa.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="zdroje">Gdje saznati koliko se plaća u okolici</H2>
      <Seznam>
        <Polozka>
          <strong>Aktualni oglasi usporedivih stanova</strong> u istoj četvrti. Najprecizniji izvor,
          ali pazi: to su oglasne cijene, a ne cijene sklopljenih najmova.
        </Polozka>
        <Polozka>
          <strong>Oglasi koji su nestali.</strong> Ako pratiš stan i za tjedan dana ga nema, cijena je
          bila dobro postavljena. Ako visi mjesec dana i postupno pada, vidiš gornju granicu tržišta.
        </Polozka>
        <Polozka>
          <strong>Javne karte cijena najamnina.</strong> Daju grub okvir za lokaciju, ali ne uzimaju
          u obzir kat, stanje stana ni pogled.
        </Polozka>
        <Polozka>
          <strong>Upravitelj zgrade ili susjedi</strong> koji također iznajmljuju. Najbrži način da saznaš
          stvarno plaćene iznose u konkretnoj zgradi.
        </Polozka>
      </Seznam>
      <P>
        Ako najamninu <OdkazClanek slug="zvyseni-najmu">povisuješ zakonskim putem</OdkazClanek>,
        moraš uz to dokazati <OdkazHeslo slug="srovnatelne-najemne">usporedivu najamninu</OdkazHeslo>.
        Tri ispisane ponude usporedivih stanova u praksi su dovoljna podloga.
      </P>

      <H2 id="srovnani">Kako uspoređivati da to ima smisla</H2>
      <P>
        Dva stana 2+kk u istoj ulici mogu se razlikovati za petinu najamnine. Pri usporedbi drži na
        okupu ove stvari:
      </P>
      <Tabulka
        hlavicka={['Što usporediti', 'Zašto je to važno']}
        radky={[
          ['Raspored i površina', 'Cijena po kvadratu pada s veličinom stana — garsonijera zarađuje najviše po kvadratu'],
          ['Kat i dizalo', 'Četvrti kat bez dizala obara najamninu i do deset posto'],
          ['Stanje i oprema', 'Namješten stan nakon renovacije druga je kategorija od praznog stana'],
          ['Energetska učinkovitost', 'Visoki predujmovi obaraju najamninu jer zainteresirani računa ukupni iznos'],
          ['Parkiranje i podrum', 'U centru je parkirno mjesto često zasebna stavka'],
          ['Dostupnost', 'Pet minuta do metroa ili stanice kod najma je važnije nego kod prodaje'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Zainteresirani ne odlučuje prema najamnini, nego prema <strong>ukupnom mjesečnom iznosu</strong>.
          Stan s najamninom od 18.000 CZK i predujmovima od 5.500 CZK za njega je skuplji od stana za
          20.000 CZK s predujmovima od 3.000 CZK. Zato ima smisla postaviti predujmove realno, a ne
          „za svaki slučaj“ visoko.
        </p>
      </Ramecek>

      <H2 id="vynos">Izračunaj prinos, ne samo najamninu</H2>
      <P>
        Bruto prinos je jednostavan: godišnja najamnina podijeljena cijenom nekretnine. Neto prinos je
        onaj prema kojem se može odlučivati.
      </P>
      <Ramecek druh="priklad">
        <p>
          Stan za 4.100.000 CZK, najamnina 20.000 CZK mjesečno, dakle 240.000 CZK godišnje.
          <strong> Bruto prinos 5,9 %.</strong>
        </p>
        <p>
          Godišnji troškovi: pričuva i upravljanje 24.000, osiguranje 4.000, porez na nekretnine 1.500,
          popravci i održavanje u prosjeku 15.000, jedan mjesec bez najmoprimca 20.000. Ukupno 64.500 CZK.
        </p>
        <p>
          Neto prihod 175.500 CZK, <strong>neto prinos 4,3 %</strong> — i to još prije poreza.
        </p>
      </Ramecek>
      <P>
        Amortizaciju, kamate i druge stavke koje smanjuju poreznu osnovicu izračunat ćeš
        u <OdkazClanek slug="dane-z-pronajmu">izračunu poreza na najam</OdkazClanek>.
      </P>

      <H2 id="prazdno">Jedan prazan mjesec košta više nego što misliš</H2>
      <P>
        Prazan stan nije samo izostala najamnina. To je i čišćenje, fotografiranje, oglašavanje, razgledavanja
        i vrijeme utrošeno na odabir — a troškovi zgrade teku i dalje.
      </P>
      <Tabulka
        hlavicka={['Najamnina', 'Koliko košta jedan prazan mjesec', 'Koliko je to od godišnje najamnine']}
        radky={[
          ['15.000 CZK', '15.000 CZK + troškovi zgrade', 'više od 8 %'],
          ['20.000 CZK', '20.000 CZK + troškovi zgrade', 'više od 8 %'],
          ['28.000 CZK', '28.000 CZK + troškovi zgrade', 'više od 8 %'],
        ]}
      />
      <P>
        Osam posto otprilike je ono što bi dobio povišenjem najamnine za 1.600 CZK mjesečno kod stana od
        dvadeset tisuća. Drugim riječima: ako zbog više cijene stan stoji prazan mjesec dana dulje, cijelo
        se povišenje te godine izbriše.
      </P>

      <H2 id="rozhodnuti">Koliko onda tražiti</H2>
      <Seznam cislovany>
        <Polozka><strong>Pronađi pet usporedivih stanova</strong> i poredaj ih prema ukupnom mjesečnom iznosu.</Polozka>
        <Polozka><strong>Smjesti svoj stan</strong> među njih prema stanju, katu i dostupnosti — iskreno, a ne prema tome koliko si u njega uložio.</Polozka>
        <Polozka><strong>Postavi cijenu blizu medijana</strong> ako želiš brzo iznajmiti, ili u gornju trećinu ako imaš vremena čekati.</Polozka>
        <Polozka><strong>Daj tome dva tjedna.</strong> Ako ne dođe nijedno razgledavanje, cijena je izvan tržišta — a sniziti nakon dva tjedna jeftinije je nego čekati dva mjeseca.</Polozka>
        <Polozka><strong>U ugovor stavi <OdkazHeslo slug="inflacni-dolozka">inflacijsku klauzulu</OdkazHeslo></strong>, da cijena prati tržište bez pregovaranja.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio za svaku nekretninu prikazuje godišnji pregled prihoda i troškova, pa neto prinos ne
          moraš slagati iz izvoda. Kad u njega upisuješ i troškove i prazne mjesece, nakon godinu dana
          imaš podlogu prema kojoj se odlučuje bolje nego prema osjećaju.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5. listopada 2026." zdroje={META.zdroje} />
    </>
  )
}
