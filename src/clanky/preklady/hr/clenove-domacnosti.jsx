import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'clenove-domacnosti',
  nadpis: 'Tko sve smije živjeti u stanu u Češkoj: članovi kućanstva, cimeri i posjetitelji',
  perex: 'Najmoprimac se uselio sam, a danas ih je u stanu petero. Što s tim kaže zakon, kada možeš zadržati pravo na suglasnost, gdje je granica između posjeta i člana kućanstva i kakve veze s tim ima obračun usluga.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'pravo', nadpis: 'Najmoprimac ima pravo primiti bilo koga' },
    { id: 'souhlas', nadpis: 'Kada možeš zadržati pravo na suglasnost' },
    { id: 'pocet', nadpis: 'Koliko je ljudi još primjereno' },
    { id: 'navsteva', nadpis: 'Posjet, cimer ili podnajmoprimac' },
    { id: 'zalohy', nadpis: 'Zašto to nije samo formalnost: predujmovi i trošenje' },
    { id: 'smlouva', nadpis: 'Što ugovoriti u ugovoru' },
  ],
  faq: [
    {
      otazka: 'Može li se najmoprimac useliti s partnericom, a da me ne pita?',
      odpoved: 'Da. Zakon daje najmoprimcu pravo primiti u svoje kućanstvo bilo koga, a za blisku osobu ne možeš zadržati pravo na suglasnost. Mora ti ipak bez nepotrebnog odgađanja javiti da se broj osoba u stanu povećao — ako to ne učini u roku od dva mjeseca, smatra se da je teško povrijedio svoju obvezu.',
    },
    {
      otazka: 'Mogu li u ugovoru zabraniti da u stanu živi još netko?',
      odpoved: 'Potpuno zabraniti ne. Možeš ipak u ugovoru zadržati pravo na suglasnost za primanje novog člana kućanstva — to ne vrijedi za bliske osobe i za slučajeve koji zaslužuju posebno uvažavanje. Suglasnost za primanje osobe koja nije bliska mora biti pisana.',
    },
    {
      otazka: 'Koliko ljudi smije živjeti u stanu?',
      odpoved: 'Zakon ne navodi broj. Imaš pravo zahtijevati da broj osoba odgovara veličini stana i da svi u njemu mogu živjeti u uobičajenim udobnim i higijenski prikladnim uvjetima. Četiri odrasle osobe u garsonijeri taj uvjet ne ispunjavaju, dvije odrasle osobe i dvoje djece u trosobnom stanu (3+1) da.',
    },
    {
      otazka: 'Je li cimer podnajmoprimac?',
      odpoved: 'Ovisi o tome plaća li najmoprimcu za stanovanje. Ako plaća, radi se o podnajmu dijela stana — njega najmoprimac smije uspostaviti bez tvoje suglasnosti ako sam trajno živi u stanu. Ako ne plaća i samo ondje živi, član je kućanstva. Za tebe je razlika uglavnom u tome što možeš tražiti da ti se dokaže.',
    },
    {
      otazka: 'Mora li mi najmoprimac javiti kad se netko odseli?',
      odpoved: 'Da, smanjenje broja članova kućanstva treba javiti bez nepotrebnog odgađanja jednako kao i povećanje. U praksi se na to češće zaboravlja — a to ide u korist najmoprimca, jer se predujmovi za vodu i otpad računaju prema broju osoba.',
    },
    {
      otazka: 'Što se događa kad najmoprimac umre?',
      odpoved: 'Najam prelazi na člana kućanstva koji je u stanu živio na dan smrti i nema vlastiti stan. Kod bliskih srodnika automatski, kod ostalih samo uz tvoju suglasnost. Tako preneseni najam prestaje najkasnije za dvije godine — to ne vrijedi ako je ta osoba na dan prijelaza imala barem sedamdeset godina.',
    },
  ],
  zdroje: ['§ 2272 i § 2273 Građanskog zakonika', '§ 2279 Građanskog zakonika', '§ 22 st. 1 Građanskog zakonika'],
}

export default function CleneDomacnosti() {
  return (
    <>
      <Perex>
        Iznajmio si stan jednoj osobi, a godinu dana kasnije ondje živi petero ljudi. Je li to povreda ugovora ili
        tvoja loša sreća? Odgovor je i jedno i drugo, ovisno o tome tko su ti ljudi i je li ti najmoprimac
        rekao za njih.
      </Perex>

      <Shrnuti>
        <li>Najmoprimac ima pravo primiti u kućanstvo bilo koga — i javiti ti to.</li>
        <li>Pravo na suglasnost možeš zadržati, ali nikad za bliske osobe.</li>
        <li>Broj osoba smiješ ograničiti na primjeren veličini stana, a ne proizvoljno.</li>
        <li>Nejavljanje u roku od dva mjeseca teška je povreda obveze.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="pravo">Najmoprimac ima pravo primiti bilo koga</H2>
      <P>
        <Zakon>§ 2272</Zakon> počinje rečenicom koja iznenadi gotovo svakog najmodavca:
        „Najmoprimac ima pravo primati u svoje kućanstvo bilo koga.” Stan nije unajmio samo za sebe,
        unajmio ga je za stanovanje — a s kim živi, njegova je stvar.
      </P>
      <P>
        Zakon tome ipak dodaje obvezu: povećanje broja osoba koje žive u stanu najmoprimac ti mora
        javiti <strong>bez nepotrebnog odgađanja</strong>. Ako to ne učini ni u roku od dva mjeseca od promjene,
        smatra se da je teško povrijedio svoju obvezu — a to je već razlog za otkaz.
      </P>
      <Ramecek druh="pozor">
        <p>
          Obrati pozornost na to što je povreda, a što nije. Povreda nije to što se netko uselio.
          Povreda je to što ti nitko nije rekao. Kad dakle pišeš poziv, nemoj najmoprimcu prigovarati
          zbog prisutnosti partnerice — prigovori mu zbog neispunjene obveze obavještavanja.
        </p>
      </Ramecek>

      <H2 id="souhlas">Kada možeš zadržati pravo na suglasnost</H2>
      <P>
        Drugi stavak § 2272 daje ti alat: u ugovoru možeš zadržati pravo na suglasnost za primanje
        novog člana u najmoprimčevo kućanstvo. To ipak ima dvije čvrste granice.
      </P>
      <Seznam>
        <Polozka>
          <strong>Ne vrijedi za blisku osobu.</strong> Partner, roditelj, brat ili sestra, dijete, unuk —
          za njih suglasnost ne možeš tražiti, čak ni da to piše u ugovoru. Krug bliskih osoba
          određuje <Zakon>§ 22</Zakon>: srodnik u ravnoj liniji, brat ili sestra, bračni ili životni partner
          te osobe koje trajno žive zajedno.
        </Polozka>
        <Polozka>
          <strong>Ne vrijedi u slučajevima koji zaslužuju posebno uvažavanje.</strong> Zakon ih ne nabraja.
          U praksi se radi o situacijama poput primanja osobe ovisne o njezi ili privremenog primanja čovjeka
          u nevolji.
        </Polozka>
      </Seznam>
      <P>
        Za bilo koga drugog — kolegu s fakulteta, prijatelja, kolegu s posla — suglasnost možeš tražiti. I mora
        biti u <strong>pisanom obliku</strong>. Suglasnost telefonom ili prešutna suglasnost za osobu koja nije
        bliska nema pravni značaj.
      </P>

      <H2 id="pocet">Koliko je ljudi još primjereno</H2>
      <P>
        Treći stavak je onaj oko kojeg se vode sporovi. Imaš pravo zahtijevati da u stanu živi samo
        onoliko osoba koliko je <strong>primjereno veličini stana</strong> i ne sprječava da
        svi mogu živjeti u uobičajenim udobnim i higijenski prikladnim uvjetima.
      </P>
      <P>
        Nikakvog broja u zakonu nema niti će ga biti — procjenjuje se od slučaja do slučaja. Što iz formulacije
        proizlazi u praksi:
      </P>
      <Tabulka
        hlavicka={['Situacija', 'Kako će najvjerojatnije završiti']}
        radky={[
          ['2 odrasle osobe + 2 djece u trosobnom stanu (3+1)', 'u redu'],
          ['4 nepovezane odrasle osobe u dvosobnom stanu (2+1)', 'sporno, ovisi o površini i rasporedu'],
          ['3 odrasle osobe u garsonijeri', 'vjerojatno neprimjereno'],
          ['U ugovoru „najviše 1 osoba” za trosobni stan (3+1)', 'ništavo — ograničenje nije primjereno veličini stana'],
        ]}
      />
      <P>
        Posljednji redak je važan. Odredbu koja ograničava broj osoba duboko ispod kapaciteta stana
        sud neće priznati — njome se naime zaobilazi pravo najmoprimca da u kućanstvo primi bilo koga.
      </P>

      <H2 id="navsteva">Posjet, cimer ili podnajmoprimac</H2>
      <P>
        Tri različite situacije, tri različita pravila. Ako ih brkaš, napisat ćeš pogrešan poziv.
      </P>
      <Tabulka
        hlavicka={['', 'Posjet', 'Član kućanstva', 'Podnajmoprimac']}
        radky={[
          ['Koliko dugo', 'dani do tjedni', 'trajno', 'trajno'],
          ['Plaća za stanovanje', 'ne', 'ne', 'da, najmoprimcu'],
          ['Tvoja suglasnost', 'nikad', 'može se zadržati (ne za bliske)', 'za dio stana ne, za cijeli da'],
          ['Javiti broj osoba', 'ne', 'da', 'da'],
        ]}
      />
      <P>
        Granica između dugog posjeta i člana kućanstva nije u zakonu i u praksi se procjenjuje
        prema tome <strong>živi</strong> li ta osoba ondje — ima li ondje stvari, poštu, spava li ondje
        redovito. Pojedinosti o podnajmu objašnjava
        zaseban <OdkazClanek slug="podnajem">članak o podnajmu</OdkazClanek>.
      </P>

      <H2 id="zalohy">Zašto to nije samo formalnost: predujmovi i trošenje</H2>
      <P>
        Obveza obavještavanja nije birokracija radi birokracije. O njoj ovisi novac.
      </P>
      <Seznam>
        <Polozka>
          <strong>Voda, odvodnja i otpad raspodjeljuju se prema broju osoba.</strong> Kad se u stanu
          neprimjetno udvostruči broj ljudi, predujmovi postavljeni za jednu osobu prestanu biti dovoljni i na kraju
          godine iz toga nastane nedoplata koja se naplaćuje teže nego veći predujam.
          Postupak objašnjava <OdkazClanek slug="vyuctovani-sluzeb">članak o obračunu usluga</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Trošenje raste brže nego linearno.</strong> Ono što je kod dvoje ljudi
          <OdkazHeslo slug="bezne-opotrebeni"> uobičajeno trošenje (běžné opotřebení)</OdkazHeslo>, kod petero je često šteta
          koja se može odbiti od jamčevine (jistota).
        </Polozka>
        <Polozka>
          <strong>Kod kvara moraš znati s kim razgovarati.</strong> A za tehnički pregled plina moraš
          u stan — s nekim tko za tebe nikad nije čuo teže je dogovoriti.
        </Polozka>
      </Seznam>

      <H2 id="smlouva">Što ugovoriti u ugovoru</H2>
      <P>
        Smisla ima samo jedno: zadržati pravo na suglasnost ondje gdje zakon dopušta, odrediti primjeren broj
        osoba i podsjetiti na obvezu obavještavanja. Više iz toga nećeš izvući.
      </P>
      <Ramecek druh="vzor">
        <p>
          „Stan je namijenjen stanovanju najviše triju osoba. Najmoprimac je dužan bez nepotrebnog odgađanja
          pisano obavijestiti najmodavca o svakoj promjeni broja osoba koje žive u stanu, i to i o smanjenju.
          Za primanje novog člana najmoprimčeva kućanstva koji nije najmoprimcu bliska osoba
          potrebna je prethodna pisana suglasnost najmodavca.”
        </p>
      </Ramecek>
      <Ramecek druh="priklad">
        <p>
          Najmoprimac sam živi u dvosobnom stanu (2+kk). U svibnju se k njemu useli djevojka, u srpnju njezina
          sestra. O djevojci ti je najmoprimac pisao sljedeći dan — tu nema što rješavati, ona je bliska osoba
          i obavijest je stigla na vrijeme. O sestri je šutio. U kolovozu to otkriješ pri tehničkom pregledu. Sestra nije osoba
          bliska najmoprimcu, pa ako si u ugovoru zadržao pravo na suglasnost, nije smjela biti primljena —
          a obavijest uopće nije stigla. Poziv cilja na oboje.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          U Housiu uz stan vodiš pojedine najmoprimce i broj osoba. Kad se broj promijeni, imaš
          dokumentirano od kada koliko ljudi živi u stanu — a to je upravo podatak koji trebaš
          dokazati kod obračuna vode i u sporu oko predujmova.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7. listopada 2026." zdroje={META.zdroje} />
    </>
  )
}
