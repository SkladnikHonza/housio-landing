import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'gdpr-pronajimatel',
  nadpis: 'GDPR za najmodavce u Češkoj: što smiješ znati o najmoprimcu i koliko dugo',
  perex: 'Najmodavac je voditelj obrade osobnih podataka, čak i kad ima jedan stan. Što smiješ prikupljati, na kojoj osnovi, koliko dugo to čuvati i što učiniti kad najmoprimac zatraži brisanje.',
  tema: 'provoz',
  datum: '2026-10-05',
  minut: 8,
  sekce: [
    { id: 'spravce', nadpis: 'Da, i ti si voditelj obrade osobnih podataka' },
    { id: 'zaklad', nadpis: 'Na kojoj osnovi obrađuješ podatke' },
    { id: 'co', nadpis: 'Što smiješ prikupljati, a što je već previše' },
    { id: 'jak-dlouho', nadpis: 'Koliko dugo što čuvati' },
    { id: 'prava', nadpis: 'Prava najmoprimca i što s njima' },
    { id: 'prakticky', nadpis: 'Što učiniti u praksi' },
  ],
  faq: [
    {
      otazka: 'Vrijedi li GDPR i za najmodavca s jednim stanom?',
      odpoved: 'Da. Iznimka za čisto osobnu djelatnost ne odnosi se na najam — to je gospodarska djelatnost. Opseg obveza ipak je razmjeran tome koliko podataka obrađuješ; kod jednog stana riječ je o nekoliko stranica, a ne o sustavu upravljanja.',
    },
    {
      otazka: 'Trebam li od najmoprimca privolu za obradu podataka?',
      odpoved: 'U pravilu ne. Podatke potrebne za ugovor obrađuješ na temelju izvršenja ugovora, a porezne isprave zbog pravne obveze. Privola ti treba samo za ono što prelazi taj okvir — obično za kopiju osobne iskaznice ili marketing.',
    },
    {
      otazka: 'Moram li imati ugovor o obradi sa softverom u kojem vodim najmoprimce?',
      odpoved: 'Ako pružatelj za tebe obrađuje osobne podatke, da. Ozbiljan pružatelj dat će ti ga na zahtjev — kod Housia je dostupan za preuzimanje na webu.',
    },
    {
      otazka: 'Što ako najmoprimac zatraži brisanje svojih podataka?',
      odpoved: 'Pravo na brisanje nije apsolutno. Dok traje ugovor ili teku rokovi za porezne isprave i eventualne zahtjeve, podatke ne moraš brisati — ali moraš odgovoriti i objasniti zašto.',
    },
    {
      otazka: 'Mogu li fotografirati stan sa stvarima najmoprimca i staviti to u oglas?',
      odpoved: 'Fotografije stana s osobnim stvarima, fotografijama ili dokumentima najmoprimca ne idu u oglas. Dogovori fotografiranje unaprijed i snimi prazan ili pospremljen stan bez osobnih stvari.',
    },
  ],
  zdroje: ['Uredba (EU) 2016/679 (GDPR)', 'Zakon br. 110/2019 Zb., o obradi osobnih podataka'],
}

export default function GdprPronajimatel() {
  return (
    <>
      <Perex>
        Čim zapišeš ime, osobni identifikacijski broj (rodné číslo) i telefon najmoprimca, obrađuješ
        osobne podatke i njihov si voditelj obrade (správce osobních údajů). To ne znači papirologiju
        za cijeli tjedan — kod jednog stana riječ je o nekoliko odluka koje doneseš jednom i zatim ih se
        držiš.
      </Perex>

      <Shrnuti>
        <li>Najam je gospodarska djelatnost, pa iznimka za osobnu upotrebu ne vrijedi.</li>
        <li>Za podatke u ugovoru privola ti ne treba — dovoljni su izvršenje ugovora i pravna obveza.</li>
        <li>Kopija osobne iskaznice bez privole ne, a uglavnom ti ni ne treba.</li>
        <li>Podatke neuspješnih kandidata obriši čim je stan iznajmljen.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="spravce">Da, i ti si voditelj obrade osobnih podataka</H2>
      <P>
        GDPR se ne odnosi na djelatnost čisto osobne naravi — ali najam stana gospodarska je djelatnost,
        pa se na tu iznimku ne možeš pozvati. Voditelj obrade je onaj tko određuje svrhu i sredstva obrade.
        Kod najma to si ti: odlučuješ što o najmoprimcu znaš i zašto.
      </P>
      <P>
        Opseg obveza ipak je razmjeran onome što obrađuješ. Najmodavcu jednog stana ne treba službenik
        za zaštitu podataka ni evidencija aktivnosti obrade u obliku kakav vodi banka. Treba znati
        <strong> što</strong> ima, <strong>zašto</strong> to ima i <strong>koliko dugo</strong> će to imati.
      </P>

      <H2 id="zaklad">Na kojoj osnovi obrađuješ podatke</H2>
      <Tabulka
        hlavicka={['Što', 'Pravna osnova', 'Treba li privola?']}
        radky={[
          ['Ime, datum rođenja, adresa u ugovoru', 'izvršenje ugovora', 'ne'],
          ['Broj računa i povijest uplata', 'izvršenje ugovora', 'ne'],
          ['Porezne isprave i potvrde o uplati', 'pravna obveza', 'ne'],
          ['Dokaz o prihodima prije potpisa', 'radnje prije sklapanja ugovora', 'ne'],
          ['Kopija osobne iskaznice', 'privola (zakon je inače zabranjuje)', 'da'],
          ['Slanje ponuda i novosti', 'privola', 'da'],
        ]}
      />
      <P>
        Budući da većinu podataka obrađuješ na temelju ugovora i zakona, <strong>privolu od
        najmoprimca uopće ne traži</strong>. Izgledalo bi susretljivo, ali zapravo bi si time
        zakomplicirao život — privola se može u svakom trenutku povući, a ti onda ne bi mogao voditi
        ni ugovor koji imaš potpisan.
      </P>

      <H2 id="co">Što smiješ prikupljati, a što je već previše</H2>
      <H3>Treba ti</H3>
      <Seznam>
        <Polozka>Ime i prezime, datum rođenja, adresa prebivališta — za ugovor.</Polozka>
        <Polozka>Telefon i e-mail — za komunikaciju i dostavu.</Polozka>
        <Polozka>Broj računa — za uparivanje uplata i vraćanje <OdkazHeslo slug="jistota">jamčevine</OdkazHeslo>.</Polozka>
        <Polozka>Broj osoba u stanu — zbog predujmova i <OdkazHeslo slug="rozuctovani">raspodjele troškova</OdkazHeslo>.</Polozka>
      </Seznam>
      <H3>Ne treba ti</H3>
      <Seznam>
        <Polozka>Osobni identifikacijski broj, ako ga ne zahtijeva konkretan propis. U ugovor o najmu ne pripada.</Polozka>
        <Polozka>Kopija osobne iskaznice, zdravstvene dokumentacije ili izvod iz kaznene evidencije.</Polozka>
        <Polozka>Podaci o zdravstvenom stanju, vjeri ili političkim stavovima — to su posebne kategorije podataka sa strožim režimom.</Polozka>
        <Polozka>Fotografije iz stana s osobnim stvarima najmoprimca.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Kamera usmjerena na zajedničke prostorije ili na vrata stana zasebno je poglavlje. Ako snima
          prostor u kojem se kreću ljudi, riječ je o obradi osobnih podataka u punom smislu — uključujući
          informativnu oznaku i procjenu je li to uopće primjereno.
        </p>
      </Ramecek>

      <H2 id="jak-dlouho">Koliko dugo što čuvati</H2>
      <Tabulka
        hlavicka={['Dokument', 'Koliko dugo', 'Zašto']}
        radky={[
          ['Ugovor o najmu i dodaci', 'za vrijeme najma, a zatim tijekom rokova zastare', 'mogući zahtjevi iz najma'],
          ['Obračun i isprave uz njega', 'nekoliko godina nakon podmirenja', 'prigovori i sporovi'],
          ['Porezne isprave', 'prema poreznim propisima, za PDV 10 godina', 'pravna obveza'],
          ['Zapisnik o primopredaji i fotografije', 'do podmirenja jamčevine, bolje i dulje', 'dokazivanje štete'],
          ['Dokumenti neuspješnih kandidata', 'obrisati nakon iznajmljivanja stana', 'nema drugog razloga za čuvanje'],
        ]}
      />
      <P>
        Na posljednji redak najčešće se zaboravlja. Mapa s deset životopisa i potvrda o prihodima iz
        prošlogodišnjeg oglasa nepotreban je rizik.
      </P>

      <H2 id="prava">Prava najmoprimca i što s njima</H2>
      <Seznam>
        <Polozka><strong>Pristup podacima</strong> — na zahtjev mu kažeš što o njemu vodiš i zašto.</Polozka>
        <Polozka><strong>Ispravak</strong> netočnog podatka.</Polozka>
        <Polozka><strong>Brisanje</strong> — ali samo ondje gdje za čuvanje nemaš drugi razlog. Dok traje ugovor ili teku rokovi za porezne isprave, ne moraš brisati.</Polozka>
        <Polozka><strong>Prigovor</strong> na obradu utemeljenu na legitimnom interesu.</Polozka>
      </Seznam>
      <P>
        Na zahtjev treba odgovoriti, i to bez nepotrebnog odgađanja, najkasnije u roku od mjesec dana.
        Odgovor može biti i objašnjenje zašto brisanje sada nije moguće — ali šutnja ne može.
      </P>

      <H2 id="prakticky">Što učiniti u praksi</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Napiši obavijest na jednoj stranici</strong> i priloži je ugovoru: tko je voditelj
          obrade, koji podaci, zašto, koliko dugo, kome ih prosljeđuješ i koja prava najmoprimac ima.
        </Polozka>
        <Polozka>
          <strong>Pregledaj što zapravo imaš.</strong> E-mail, mobitel, ladica, oblak. Što nema razlog,
          obriši.
        </Polozka>
        <Polozka>
          <strong>Utvrdi kome prosljeđuješ podatke.</strong> Upravitelj zgrade, knjigovođa, softver — sa
          svakim tko za tebe obrađuje podatke trebao bi imati <OdkazHeslo slug="svj">ugovor
          o obradi</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Ne koristi za ugovore javnu pohranu bez lozinke</strong> i ne šalji skenove
          dokumenata neprovjerenim kanalima.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio ima ugovor o obradi za preuzimanje, a na stranici o sigurnosti navedeni su svi
          izvršitelji obrade i što gdje radi. Kad najmoprimac zatraži pregled svojih podataka,
          izvučeš ga izvozom nekretnine; kad račun treba obrisati, to ide i bez prijave putem
          javnog zahtjeva.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5. listopada 2026." zdroje={META.zdroje} />
    </>
  )
}
