import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'podnajem',
  nadpis: 'Podnajam stana u Češkoj: po čemu se razlikuje od najma i kada treba tvoj pristanak',
  perex: 'Kada najmoprimac smije dati stan u podnajam bez tvog dopuštenja, kada ne, što riskiraš kod podnajma bez pristanka i kako to urediti u ugovoru.',
  tema: 'kdo-bydli',
  datum: '2026-10-05',
  minut: 7,
  sekce: [
    { id: 'rozdil', nadpis: 'Najam i podnajam nisu isto' },
    { id: 'souhlas', nadpis: 'Kada je potreban tvoj pristanak' },
    { id: 'bez-souhlasu', nadpis: 'Što učiniti kad je najmoprimac dao stan u podnajam bez dopuštenja' },
    { id: 'rizika', nadpis: 'Po čemu se podnajam razlikuje u praksi' },
    { id: 'smlouva', nadpis: 'Što napisati u ugovor o najmu' },
  ],
  faq: [
    {
      otazka: 'Može li najmoprimac dati dio stana u podnajam bez mog pristanka?',
      odpoved: 'Da, ako u stanu sam trajno stanuje. Zakon mu to dopušta — dovoljno je da te obavijesti o povećanju broja osoba u stanu. Cijeli stan ili stan u kojem sam ne stanuje ne smije dati u podnajam bez pisanog pristanka.',
    },
    {
      otazka: 'Mogu li podnajam u ugovoru potpuno zabraniti?',
      odpoved: 'Pravo da da u podnajam dio stana u kojem sam stanuje najmoprimcu daje zakon i ne može se ugovorom isključiti. Možeš ipak ugovoriti primjeren najveći broj osoba u stanu i obvezu da se promjena prijavi.',
    },
    {
      otazka: 'Imam li s podnajmoprimcem izravan odnos?',
      odpoved: 'Nemaš. Ugovor imaš s najmoprimcem, a podnajmoprimac je njegov ugovorni partner. Najamninu ti plaća najmoprimac i za štetu u stanu također odgovara on — čak i ako ju je prouzročio podnajmoprimac.',
    },
    {
      otazka: 'Što se događa s podnajmom kad najam završi?',
      odpoved: 'Završava automatski s njim. Podnajam je izveden iz najma i ne može ga nadživjeti. Podnajmoprimac tada koristi stan bez pravne osnove.',
    },
    {
      otazka: 'Je li kratkoročni smještaj preko platforme podnajam?',
      odpoved: 'U pravilu nije — riječ je o usluzi smještaja, a ne o podnajmu. Za najmoprimca to znači obrt, boravišnu pristojbu i evidenciju gostiju, a u ugovoru o najmu to je obično isključeno.',
    },
  ],
  zdroje: ['§ 2274 do § 2278 Građanskog zakonika'],
}

export default function Podnajem() {
  return (
    <>
      <Perex>
        Podnajam (podnájem) najmodavcu je neugodan uglavnom zato što za njega često ne zna. Zakon pritom
        razlikuje dvije potpuno različite situacije: najmoprimca koji u stanu stanuje i iznajmi sobu, i
        najmoprimca koji se odselio, a stan i dalje iznajmljuje nekom drugom.
      </Perex>

      <Shrnuti>
        <li>Dio stana u kojem najmoprimac sam stanuje smije dati u podnajam i bez tvog pristanka.</li>
        <li>Cijeli stan ili stan u kojem ne stanuje samo uz tvoj pisani pristanak.</li>
        <li>Podnajmoprimac s tobom nema izravan odnos — sve rješavaš s najmoprimcem.</li>
        <li>Podnajam bez potrebnog pristanka teška je povreda obveza najmoprimca.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="rozdil">Najam i podnajam nisu isto</H2>
      <Tabulka
        hlavicka={['', 'Najam', 'Podnajam']}
        radky={[
          ['Tko prepušta stan', 'vlasnik', 'najmoprimac'],
          ['Kome se plaća najamnina', 'najmoprimac vlasniku', 'podnajmoprimac najmoprimcu'],
          ['Odnos prema vlasniku', 'izravan', 'nikakav'],
          ['Zaštita prema zakonu', 'jaka (najam stana)', 'slabija, izvedena iz najma'],
          ['Završetak', 'otkazom ili istekom vremena', 'automatski sa završetkom najma'],
        ]}
      />
      <P>
        Najvažniji je posljednji redak. Podnajam ne može nadživjeti najam iz kojeg proizlazi.
        Kad <OdkazClanek slug="vypoved-z-najmu">otkažeš najam</OdkazClanek>, završava i podnajam —
        a podnajmoprimac koji ništa nije znao našao se u stanu bez pravne osnove.
      </P>

      <H2 id="souhlas">Kada je potreban tvoj pristanak</H2>
      <P>
        Prema <Zakon>§ 2274</Zakon> najmoprimac može dati <strong>dio stana</strong> u podnajam trećoj
        osobi i bez pristanka najmodavca, ako u stanu sam trajno stanuje. Obično je riječ o cimeru
        u drugoj sobi.
      </P>
      <P>
        Želi li dati u podnajam <strong>cijeli stan</strong> ili u njemu sam ne stanuje, treba tvoj
        pristanak — i on mora biti u pisanom obliku. Bez njega riječ je o povredi obveza.
      </P>
      <Ramecek druh="pozor">
        <p>
          I kod podnajma dijela stana vrijedi da te najmoprimac mora obavijestiti o povećanju broja
          osoba u stanu, i to bez nepotrebnog odgađanja. To ima praktičan učinak na
          <OdkazHeslo slug="zalohy-na-sluzby"> predujmove za usluge</OdkazHeslo>, jer se voda i otpad
          raspodjeljuju prema broju osoba.
        </p>
      </Ramecek>

      <H2 id="bez-souhlasu">Što učiniti kad je najmoprimac dao stan u podnajam bez dopuštenja</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Provjeri situaciju.</strong> Stanuje li najmoprimac i dalje u stanu? Ako da i riječ je
          o jednoj sobi, pristanak mu ne treba i rješavaš samo obavijest o broju osoba.
        </Polozka>
        <Polozka>
          <strong>Pošalji pisani poziv</strong> na otklanjanje povrede s primjerenim rokom. Bez njega ne
          možeš ići dalje i na sudu ne bi uspio.
        </Polozka>
        <Polozka>
          <strong>Ne otkloni li najmoprimac povredu</strong>, podnajam bez pristanka teška je povreda
          obveza — dakle razlog za otkaz s otkaznim rokom od tri mjeseca.
        </Polozka>
        <Polozka>
          <strong>S podnajmoprimcem ne postupaj kao s najmoprimcem.</strong> Ne primaj od njega uplate
          i ne dogovaraj se s njim o korištenju stana; iz toga bi mogao nastati dojam da si podnajam
          odobrio.
        </Polozka>
      </Seznam>

      <H2 id="rizika">Po čemu se podnajam razlikuje u praksi</H2>
      <Seznam>
        <Polozka><strong>Više ljudi, veća potrošnja.</strong> Predujmovi postavljeni za jednu osobu ne odgovaraju kad su tri, a na kraju godine iz toga nastane dug.</Polozka>
        <Polozka><strong>Veće trošenje.</strong> Ono što je kod dvoje ljudi uobičajeno trošenje, kod petero je već često šteta.</Polozka>
        <Polozka><strong>Lošiji pregled tko je u stanu.</strong> Kod kvara ili servisnog pregleda ne znaš s kim razgovarati.</Polozka>
        <Polozka><strong>Jamčevina pokriva dug najmoprimca, a ne podnajmoprimca.</strong> On ti pravno ne duguje ništa — duguje najmoprimcu.</Polozka>
      </Seznam>

      <H2 id="smlouva">Što napisati u ugovor o najmu</H2>
      <P>
        Zabraniti podnajam dijela stana u kojem najmoprimac stanuje ne može se. Ali može se razumno
        odrediti što strane očekuju jedna od druge:
      </P>
      <Ramecek druh="vzor">
        <p>
          „Stan je namijenjen stanovanju najviše triju osoba. Najmoprimac je dužan bez nepotrebnog
          odgađanja pisanim putem obavijestiti najmodavca o promjeni broja osoba koje žive u stanu.
          Davanje cijelog stana u podnajam zahtijeva prethodni pisani pristanak najmodavca. Pružanje
          usluga smještaja u stanu, uključujući kratkoročni smještaj posredovan internetskim
          platformama, nije dopušteno.“
        </p>
      </Ramecek>
      <P>
        Posljednja rečenica danas je važnija od one o podnajmu. Kratkoročni smještaj je
        <OdkazHeslo slug="ubytovaci-sluzba"> usluga smještaja</OdkazHeslo>, a ne podnajam, i učinci
        na zgradu i susjede potpuno su drukčiji — razlažem ih u članku
        o <OdkazClanek slug="kratkodoby-pronajem">kratkoročnom najmu</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          U Housiu uz stan vodiš broj osoba i pojedine najmoprimce, uključujući partnere i djecu. Kad
          se broj promijeni, to se odrazi na predujmove i na raspodjelu troškova vode — a ti imaš
          dokaz od kada u stanu stanuje koliko ljudi.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5. listopada 2026." zdroje={META.zdroje} />
    </>
  )
}
