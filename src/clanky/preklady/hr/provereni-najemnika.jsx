import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'provereni-najemnika',
  nadpis: 'Kako provjeriti najmoprimca u Češkoj prije potpisa — i što si ne smiješ dopustiti',
  perex: 'Što možeš provjeriti besplatno, što smiješ tražiti na uvid, zašto ne smiješ kopirati osobnu iskaznicu bez pristanka i kako izgleda pristojna provjera koja neće otjerati dobre kandidate.',
  tema: 'smlouva',
  datum: '2026-10-05',
  upraveno: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'proc', nadpis: 'Zašto to raditi, čak i kad ti se osoba čini u redu' },
    { id: 'zdarma', nadpis: 'Što provjeriš besplatno za deset minuta' },
    { id: 'doklady', nadpis: 'Što smiješ tražiti da ti dokaže' },
    { id: 'obcanka', nadpis: 'Osobna iskaznica: pogledati da, kopirati bez pristanka ne' },
    { id: 'gdpr', nadpis: 'Što s podacima onih koje ne odabereš' },
    { id: 'signaly', nadpis: 'Znakovi upozorenja s razgledavanja' },
    { id: 'postup', nadpis: 'Postupak koji neće otjerati pristojne kandidate' },
  ],
  faq: [
    {
      otazka: 'Mogu li od kandidata tražiti potvrdu o primanjima?',
      odpoved: 'Da, dokaz o primanjima legitiman je zahtjev — trebaš znati može li si priuštiti najam. Ne možeš ga ipak iznuđivati od osobe s kojom već imaš ugovor i ne smiješ potvrdu čuvati dulje nego što je potrebno.',
    },
    {
      otazka: 'Smijem li kopirati osobnu iskaznicu?',
      odpoved: 'Samo uz dokazivi pristanak nositelja. Zakon o osobnim iskaznicama zabranjuje kopiranje bez pristanka. Iznimku imaju primjerice agenti za nekretnine prema propisima protiv pranja novca — običan najmodavac je nema.',
    },
    {
      otazka: 'Gdje mogu saznati je li kandidat u ovrsi?',
      odpoved: 'Insolvencijski registar (insolvenční rejstřík) javan je i besplatan. Središnja evidencija ovrha (Centrální evidence exekucí) se plaća, a upit za konkretnu osobu stoji nekoliko kruna. Oboje ti ipak pokazuje samo ono što je već u sustavu.',
    },
    {
      otazka: 'Mogu li odbiti kandidata bez navođenja razloga?',
      odpoved: 'Najmoprimca smiješ birati. Ne smiješ ipak nekoga odbiti iz razloga koji zabranjuje antidiskriminacijski zakon — dakle zbog rase, etničkog podrijetla, spola, dobi, invaliditeta, vjere ili seksualne orijentacije.',
    },
    {
      otazka: 'Isplati li se tražiti jamca?',
      odpoved: 'Kod mladih kandidata bez povijesti primanja to je često razumnije od veće jamčevine (jistota), koju zakon ionako ograničava na trostruku mjesečnu najamninu. Jamstvena izjava mora biti pisana i jamac mora znati na što se obvezuje.',
    },
  ],
  zdroje: ['Zakon br. 328/1999 Zb., o osobnim iskaznicama', 'Uredba GDPR', 'Zakon br. 198/2009 Zb., antidiskriminacijski zakon'],
}

export default function ProvereniNajemnika() {
  return (
    <>
      <Perex>
        Najjeftiniji način da izbjegneš <OdkazClanek slug="neplatici-najemnik">najmoprimca
        koji ne plaća</OdkazClanek> jest da s njim ne potpišeš ugovor. Provjera pritom nije
        detektivski posao — većinu provjeriš besplatno za deset minuta. Samo trebaš znati gdje je
        granica iza koje oprezni najmodavac postaje onaj koji krši zakon.
      </Perex>

      <Shrnuti>
        <li>Insolvencijski registar javan je i besplatan, evidencija ovrha stoji par kruna.</li>
        <li>Dokaz o primanjima smiješ tražiti, kopirati osobnu iskaznicu bez pristanka ne.</li>
        <li>Podatke neuspješnih kandidata izbriši čim je stan iznajmljen.</li>
        <li>Birati smiješ, diskriminirati ne.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="proc">Zašto to raditi, čak i kad ti se osoba čini u redu</H2>
      <P>
        Od prve neplaćene uplate do iseljenja prođu mjeseci, čak i s novim nalogom za iseljenje (rozkaz k vyklizení). Cijelo to vrijeme plaćaš pričuvu (fond oprav),
        energiju i kredit, dok u stanu živi netko tko ti ne šalje ništa. Deset minuta nad
        registrima je u usporedbi s tim jeftino osiguranje.
      </P>
      <P>
        Drugo, provjera štiti i drugu stranu. Kad kandidat unaprijed zna da će najam
        s energijom jedva izdržati, uštedi si selidbu, a ti gubitak prihoda.
      </P>

      <H2 id="zdarma">Što provjeriš besplatno za deset minuta</H2>
      <Tabulka
        hlavicka={['Gdje', 'Što saznaš', 'Koliko stoji']}
        radky={[
          ['Insolvencijski registar (insolvenční rejstřík, justice.cz)', 'Tekući ili završeni stečajni postupak', 'besplatno'],
          ['Središnja evidencija ovrha (Centrální evidence exekucí)', 'Ovrhe koje se vode protiv te osobe', 'nekoliko kruna po upitu'],
          ['Katastar nekretnina (katastr nemovitostí)', 'Posjeduje li kandidat nekretninu koju navodi', 'besplatno (uvid)'],
          ['Trgovački registar (obchodní rejstřík)', 'Kod poduzetnika tvrtka, funkcije i financijski izvještaji', 'besplatno'],
          ['Tražilica', 'Javno dostupne informacije koje je sam o sebi objavio', 'besplatno'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Čist registar ne znači da je sve u redu — pokazuje samo ono što je već stiglo
          u sustav. Dug prema najmodavcu od prošle godine nije ni u jednoj evidenciji.
        </p>
      </Ramecek>

      <H2 id="doklady">Što smiješ tražiti da ti dokaže</H2>
      <Seznam>
        <Polozka><strong>Potvrdu o primanjima</strong> od poslodavca ili poreznu prijavu kod poduzetnika. Legitiman zahtjev — trebaš znati može li si priuštiti najam.</Polozka>
        <Polozka><strong>Izvod s računa</strong> s uplatom plaće. Kandidat na njemu može zacrniti sve ostalo; tebe zanima samo redoviti prihod.</Polozka>
        <Polozka><strong>Preporuku prethodnog najmodavca</strong> — kontakt i pristanak da ga možeš pitati.</Polozka>
        <Polozka><strong>Jamca</strong> kod kandidata bez povijesti primanja, obično studenata.</Polozka>
      </Seznam>
      <P>
        Praktično pravilo za omjer primanja i najma: ukupni mjesečni troškovi stanovanja uključujući
        <OdkazHeslo slug="zalohy-na-sluzby"> predujmove za usluge (zálohy na služby)</OdkazHeslo> ne bi trebali prelaziti
        otprilike trećinu do četrdeset posto neto primanja kućanstva. To nije zakonsko pravilo,
        samo iskustvo — iznad te granice dovoljan je jedan neočekivani val troškova i najam ide u stranu.
      </P>

      <H2 id="obcanka">Osobna iskaznica: pogledati da, kopirati bez pristanka ne</H2>
      <P>
        Za ugovor trebaš ime, datum rođenja i adresu. Te podatke možeš prepisati s isprave
        i identitet provjeriti pogledom. <strong>Napraviti kopiju ili fotografiju osobne
        iskaznice smiješ ipak samo uz dokazivi pristanak nositelja</strong> — zakon o osobnim
        iskaznicama to inače zabranjuje.
      </P>
      <P>
        Iznimku imaju subjekti na koje se odnose propisi protiv pranja novca, dakle primjerice agenti
        za nekretnine. Najmodavac koji iznajmljuje vlastiti stan ne spada među njih.
      </P>
      <Ramecek druh="pozor">
        <p>
          Pristanak „kvačicom u e-mailu” nije dokazivi pristanak. A čak i da ga imaš, i dalje
          vrijedi da kopiju smiješ čuvati samo dok ti za nešto treba — što nakon
          potpisa ugovora u pravilu više nije slučaj.
        </p>
      </Ramecek>

      <H2 id="gdpr">Što s podacima onih koje ne odabereš</H2>
      <P>
        Čim prikupljaš imena, telefone, primanja i preporuke, obrađuješ osobne podatke i njihov si
        voditelj obrade. Kod odabranog najmoprimca pravnu osnovu imaš u ugovoru. Kod neuspješnih
        kandidata ipak nemaš nikakav razlog dalje držati njihove papire.
      </P>
      <Seznam>
        <Polozka>Nakon što iznajmiš stan, <strong>izbriši</strong> životopise, potvrde o primanjima i fotografije isprava neuspješnih kandidata.</Polozka>
        <Polozka>Zadrži najviše ime i kontakt, i to samo ako ti je kandidat rekao da mu se možeš javiti sljedeći put.</Polozka>
        <Polozka>Ne dijeli podatke kandidata ni s kim drugim — ni u grupi za nekretnine na društvenoj mreži.</Polozka>
      </Seznam>
      <P>
        Detaljnije o tome pišem u članku <OdkazClanek slug="gdpr-pronajimatel">GDPR za najmodavce</OdkazClanek>.
      </P>

      <H2 id="signaly">Znakovi upozorenja s razgledavanja</H2>
      <Seznam>
        <Polozka><strong>Žurba.</strong> „Moram se useliti sutra i plaćam gotovinom pola godine unaprijed” klasika je koja loše završava.</Polozka>
        <Polozka><strong>Odbijanje bilo kakve isprave</strong> bez objašnjenja. Dokazati primanja nije uvreda.</Polozka>
        <Polozka><strong>Nedosljednosti u priči</strong> — jedno zaposlenje u e-mailu, a drugo na razgledavanju.</Polozka>
        <Polozka><strong>Izbjegavajući odgovor na pitanje koliko će ljudi živjeti u stanu.</strong> Broj osoba utječe i na predujmove i na trošenje.</Polozka>
        <Polozka><strong>Pritisak na ugovor bez zapisnika o primopredaji</strong> ili na „papire poslije”.</Polozka>
      </Seznam>
      <P>
        Nijedan od njih sam po sebi ne znači problem. Dva ili više zajedno već zaslužuju pozornost.
      </P>

      <H2 id="postup">Postupak koji neće otjerati pristojne kandidate</H2>
      <Seznam cislovany>
        <Polozka><strong>U oglasu napiši što ćeš tražiti.</strong> Tko s tim ima problem, neće doći — i obojici uštedi vrijeme.</Polozka>
        <Polozka><strong>Na razgledavanju pitaj praktične stvari</strong>: tko će živjeti u stanu, od kada, na koliko dugo, gdje radi.</Polozka>
        <Polozka><strong>Nakon razgledavanja provjeri registre</strong> za kandidata s kojim želiš nastaviti. Ne za sve — za to nemaš razloga.</Polozka>
        <Polozka><strong>Isprave zatraži tek kad si odlučio.</strong> Ne skupljaj dokumente od deset ljudi.</Polozka>
        <Polozka><strong>Napravi <OdkazClanek slug="predavaci-protokol">zapisnik o primopredaji</OdkazClanek></strong> i ugovor prema <OdkazClanek slug="najemni-smlouva">kontrolnom popisu</OdkazClanek>.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Najmoprimca smiješ slobodno birati. Ne smiješ ipak nekoga odbiti zbog rase, etničkog
          podrijetla, spola, dobi, invaliditeta, vjere ili seksualne orijentacije —
          to zabranjuje antidiskriminacijski zakon.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Čim najmoprimac potpiše, u Housiu na jednom mjestu imaš njegov kontakt, ugovor, jamčevinu
          i raspored plaćanja — i od prvog mjeseca vidiš plaća li na vrijeme. Upravo ta redovita
          kontrola, a ne provjera prije potpisa, najranije otkriva problem.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. prosinca 2026." zdroje={META.zdroje} />
    </>
  )
}
