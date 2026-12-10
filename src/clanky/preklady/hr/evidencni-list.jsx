import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'evidencni-list',
  nadpis: 'Evidencijski list najamnine u Češkoj: čemu služi i što treba sadržavati',
  perex: 'Jedini prilog ugovora koji mijenjaš bez dodatka — ako se ugovor na njega ispravno poziva. Što u njega ide, kada ga ponovno izdati i koja rečenica u ugovoru o tome odlučuje.',
  tema: 'najemne',
  datum: '2026-10-01',
  minut: 6,
  sekce: [
    { id: 'co', nadpis: 'Što je to i zašto ga voditi' },
    { id: 'veta', nadpis: 'Rečenica u ugovoru bez koje je to samo papir' },
    { id: 'obsah', nadpis: 'Što evidencijski list treba sadržavati' },
    { id: 'kdy', nadpis: 'Kada ga ponovno izdati' },
    { id: 'doruceni', nadpis: 'Kako ga dostaviti' },
  ],
  faq: [
    {
      otazka: 'Je li evidencijski list obvezan?',
      odpoved: 'Nije. Kod najma prema Građanskom zakoniku nema uporište u zakonu — potječe iz vremena regulirane najamnine. To je dobrovoljni prilog ugovora koji je u praksi vrlo koristan.',
    },
    {
      otazka: 'Mogu li njime povisiti najamninu?',
      odpoved: 'Evidencijski list samo bilježi iznos koji si valjano ugovorio ili proveo. Povišenje najamnine ima vlastita pravila i samim izdavanjem novog lista ga nećeš povisiti.',
    },
    {
      otazka: 'Mora li ga najmoprimac potpisati?',
      odpoved: 'Kod prvog lista dobro je da ga potpišu obje strane jer je dio ugovora. Kod kasnijih promjena predujmova dovoljna je pisana obavijest s obrazloženjem, ako to ugovor dopušta.',
    },
    {
      otazka: 'Koja je razlika između evidencijskog lista i rasporeda plaćanja?',
      odpoved: 'Evidencijski list je dokument ugovoren za stan. Raspored plaćanja (předpis plateb) je ono što iz njega proizlazi za konkretan mjesec. U evidenciji je praktično imati oboje — list kao dokument, a raspored kao iznos s kojim uspoređuješ stvarne uplate.',
    },
  ],
  zdroje: ['praksa prema Zakonu br. 67/2013 Zb. i § 2235 i dalje Građanskog zakonika'],
}

export default function EvidencniList() {
  return (
    <>
      <Perex>
        Evidencijski list najamnine (evidenční list nájemného) danas nema uporište u zakonu — potječe
        iz vremena regulirane najamnine. Ipak ga mnogi najmodavci i dalje koriste, i to s dobrim
        razlogom: to je jedini prilog ugovora koji mijenjaš bez dodatka.
      </Perex>

      <Shrnuti>
        <li>Nije obvezan, ali uštedjet će ti dodatke ugovoru pri svakoj promjeni predujmova.</li>
        <li>Funkcionira samo ako se ugovor na njega izričito poziva.</li>
        <li>Predujmovi u njemu moraju biti razrađeni po uslugama, a ne jednim iznosom.</li>
        <li>Njime nećeš povisiti najamninu — za to postoji poseban postupak.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">Što je to i zašto ga voditi</H2>
      <P>
        Evidencijski list je pregled na jednoj stranici u kojem su za konkretan stan razrađeni
        najamnina, pojedini predujmovi za usluge i broj osoba prema kojem se predujmovi računaju.
        Ugovor o najmu poziva se na njega i time on postaje njegov sastavni dio.
      </P>
      <P>
        Prednost je čisto praktična. Kad se promijeni cijena vode ili se u stan useli još jedna osoba,
        ne moraš potpisivati dodatak ugovoru — izdaš novi evidencijski list s datumom primjene,
        pošalješ ga najmoprimcu i imaš dokaz od kada vrijede koji predujmovi.
      </P>

      <H2 id="veta">Rečenica u ugovoru bez koje je to samo papir</H2>
      <Ramecek druh="vzor">
        <p>
          „Iznos najamnine i predujmova za usluge naveden je u evidencijskom listu koji čini prilog
          ovog ugovora. Najmodavac je ovlašten promijeniti iznos predujmova za usluge pri promjeni
          cijene usluge, opsega potrošnje ili broja osoba koje koriste stan; novi iznos priopćit će
          najmoprimcu pisanim putem uz navođenje razloga, i to najmanje jedan kalendarski mjesec prije
          početka njegove primjene.“
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Bez takve rečenice novi evidencijski list samo je papir i promjenu predujmova moraš napraviti
          dodatkom koji najmoprimac potpiše. Ako ga odbije potpisati, i dalje vrijede izvorni predujmovi.
        </p>
      </Ramecek>

      <H2 id="obsah">Što evidencijski list treba sadržavati</H2>
      <Tabulka
        hlavicka={['Stavka', 'Zašto je tu']}
        radky={[
          ['Oznaka stana', 'Adresa, broj jedinice, podna površina — radi raspodjele troškova prema površini'],
          ['Najmoprimac i broj osoba', 'Prema broju osoba raspodjeljuju se voda i otpad'],
          ['Najamnina zasebno', 'Odvojeno od predujmova, zbog poreza i obračuna'],
          ['Predujmovi po pojedinim uslugama', 'Jedan zbirni iznos ne omogućuje obračun'],
          ['Ukupna mjesečna uplata', 'Ono što najmoprimac treba uplatiti'],
          ['Datum primjene', 'Od kada vrijede novi iznosi'],
        ]}
      />
      <Ramecek druh="priklad">
        <p><strong>Evidencijski list na dan 1. siječnja 2026. — stan 2+kk (dvije sobe i čajna kuhinja), Opavská 3, Krnov, 2 osobe, 54 m²</strong></p>
        <p>
          Najamnina 20.000 · grijanje 1.800 · topla voda 800 · hladna voda 600 · struja zajedničkih
          prostorija 150 · otpad 200 · dizalo i čišćenje 450
        </p>
        <p>
          Ukupno mjesečno <strong>24.000 CZK</strong>, dospijeva do 15. u mjesecu.
          Predujmovi odgovaraju obračunu za 2025. godinu uvećanom za 8 %.
        </p>
      </Ramecek>
      <P>
        Razrađeni predujmovi važniji su nego što se čini. Ako u listu piše samo „predujmovi 4.000 CZK“,
        nemaš od čega krenuti pri <OdkazClanek slug="vyuctovani-sluzeb">obračunu</OdkazClanek>, a
        najmoprimac ima puno pravo pitati koliko je od toga otišlo na grijanje.
      </P>

      <H2 id="kdy">Kada ga ponovno izdati</H2>
      <Seznam>
        <Polozka>nakon godišnjeg obračuna, kad predujmovi očito nisu dovoljni ili su nepotrebno visoki,</Polozka>
        <Polozka>pri promjeni broja osoba u stanu,</Polozka>
        <Polozka>pri promjeni cijene dobavljača ili promjeni predujmova koje propisuje zajednica vlasnika (společenství vlastníků),</Polozka>
        <Polozka>pri promjeni najamnine — ali tu pazi, <OdkazClanek slug="zvyseni-najmu">povišenje ima vlastita pravila</OdkazClanek>, a evidencijski list ga samo bilježi.</Polozka>
      </Seznam>

      <H2 id="doruceni">Kako ga dostaviti</H2>
      <P>
        Pisanim putem i tako da dostavu možeš dokazati — preporučenom poštom, putem podatkovnog
        sandučića (datová schránka) ili uz potpis na drugom primjerku. Daj najmoprimcu razumno vrijeme,
        obično od početka sljedećeg mjeseca, a ne unatrag. I uvijek napiši razlog promjene; „zato“
        nije razlog, „prema obračunu za 2025. godinu nastao je dug od 7.600 CZK“ jest.
      </P>

      <Ramecek druh="housio">
        <p>
          U Housiu najamninu i pojedine predujmove upisuješ kod nekretnine kao predložak najma. Iz njega
          se slaže raspored plaćanja za svaki mjesec, tako da se evidencijski list i obračun temelje na
          istim brojkama kao i mjesečne uplate. Kad promijeniš predujmove, novi vrijede od datuma koji
          uneseš — stariji mjeseci ostaju onakvi kakvi su doista bili.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1. listopada 2026." zdroje={META.zdroje} />
    </>
  )
}
