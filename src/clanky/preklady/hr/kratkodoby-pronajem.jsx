import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'kratkodoby-pronajem',
  nadpis: 'Kratkoročni najam i Airbnb u Češkoj: sve što moraš ispuniti',
  perex: 'Zašto se kratkoročni najam oporezuje drukčije od klasičnog najma, što znači boravišna pristojba, kada postaješ identificirana osoba za PDV i kakvu evidenciju moraš voditi.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 10,
  sekce: [
    { id: 'rozdil', nadpis: 'Najam ili usluga smještaja' },
    { id: 'zivnost', nadpis: 'Obrtna dozvola' },
    { id: 'dane', nadpis: 'Porezi i doprinosi' },
    { id: 'dph', nadpis: 'PDV i identificirana osoba' },
    { id: 'poplatek', nadpis: 'Boravišna pristojba' },
    { id: 'evidence', nadpis: 'Evidencija gostiju i stranci' },
    { id: 'dum', nadpis: 'Zajednica vlasnika i susjedi' },
    { id: 'vyplati', nadpis: 'Isplati li se u odnosu na dugoročni najam?' },
  ],
  faq: [
    {
      otazka: 'Mogu li prihode od Airbnb-a oporezivati prema § 9 kao najam?',
      odpoved: 'U pravilu ne. Čim uz smještaj pružaš usluge poput čišćenja, mijenjanja posteljine ili predaje ključeva gostima, riječ je o usluzi smještaja prema § 7, dakle o prihodu od samostalne djelatnosti sa svime što uz to ide.',
    },
    {
      otazka: 'Koliko iznosi boravišna pristojba?',
      odpoved: 'Gornja granica stope je 50 CZK po osobi i započetom danu boravka, osim dana dolaska. Konkretnu stopu općina utvrđuje odlukom, pa u svakom gradu može biti drukčija — a pristojba nije tvoj prihod, ti je samo naplaćuješ i uplaćuješ.',
    },
    {
      otazka: 'Moram li biti obveznik PDV-a?',
      odpoved: 'Obveznik postaješ tek nakon prekoračenja praga prometa. Identificirana osoba ipak postaješ praktički odmah čim primiš uslugu iz inozemstva — primjerice proviziju od Airbnb-a ili Booking.com-a. Tada podnosiš prijavu PDV-a za primljene usluge, a da nisi obveznik.',
    },
    {
      otazka: 'Moram li prijavljivati goste policiji za strance?',
      odpoved: 'Pružatelj smještaja vodi knjigu gostiju i strance prijavljuje policiji za strance u propisanom roku. Platforme to neće učiniti umjesto tebe.',
    },
    {
      otazka: 'Može li mi zajednica vlasnika zabraniti kratkoročni najam?',
      odpoved: 'Sama po sebi ne može ga zabraniti, ali može donijeti pravila za korištenje zajedničkih dijelova i tražiti naknadu povećanih troškova. Sporovi oko kratkoročnog najma u stambenim zgradama česti su — pogledaj statut prije nego što počneš.',
    },
  ],
  zdroje: ['§ 7 Zakona o porezu na dohodak', 'Zakon br. 565/1990 Zb., o lokalnim pristojbama', 'Zakon br. 326/1999 Zb., o boravku stranaca'],
}

export default function KratkodobyPronajem() {
  return (
    <>
      <Perex>
        Kratkoročni najam (krátkodobý pronájem) izgleda kao najam, ali pravno i porezno je nešto drugo —
        usluga smještaja (ubytovací služba). Razlika se vidi u obrtnom registru, u poreznoj prijavi, kod
        PDV-a i u onome što moraš prijavljivati općini i policiji.
      </Perex>

      <Shrnuti>
        <li>Kratkoročni smještaj oporezuje se prema § 7 kao samostalna djelatnost, a ne prema § 9 kao najam.</li>
        <li>Na njega se plaćaju socijalno i zdravstveno osiguranje, za razliku od klasičnog najma.</li>
        <li>Boravišnu pristojbu naplaćuješ od gostiju i uplaćuješ općini — gornja stopa je 50 CZK po osobi i noći.</li>
        <li>Provizija strane platforme čini te identificiranom osobom za PDV.</li>
        <li>Vodiš knjigu gostiju i strance prijavljuješ policiji za strance.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="rozdil">Najam ili usluga smještaja</H2>
      <P>
        Odlučuju svrha i ono što uz stanovanje pružaš. Najam služi zadovoljenju stambene potrebe —
        čovjek ondje živi. Usluga smještaja je privremeni smještaj s uslugama.
      </P>
      <Tabulka
        hlavicka={['', 'Najam stana', 'Usluga smještaja']}
        radky={[
          ['Svrha', 'stanovanje', 'privremeni smještaj'],
          ['Trajanje', 'mjeseci i godine', 'dani i tjedni'],
          ['Usluge', 'samo energija i rad zgrade', 'čišćenje, posteljina, predaja ključeva, recepcija'],
          ['Oporezuje se prema', '§ 9', '§ 7'],
          ['Doprinosi', 'ne plaćaju se', 'socijalni i zdravstveni'],
          ['Obrt', 'nije potreban', 'potreban je'],
        ]}
      />

      <H2 id="zivnost">Obrtna dozvola</H2>
      <P>
        Za usluge smještaja treba ti obrtna dozvola (živnostenské oprávnění). Prijavljuje se na obrtnom
        uredu (živnostenský úřad) i to je slobodan obrt, pa ne trebaš stručnu osposobljenost — ali moraš
        je imati prije nego što počneš primati goste.
      </P>

      <H2 id="dane">Porezi i doprinosi</H2>
      <P>
        Prihod od usluge smještaja prihod je od samostalne djelatnosti prema <Zakon>§ 7</Zakon>.
        To znači:
      </P>
      <Seznam>
        <Polozka>porez na dohodak od dobiti, s mogućnošću paušalnih rashoda prema vrsti obrta,</Polozka>
        <Polozka><strong>socijalno i zdravstveno osiguranje</strong>, koje se kod najma prema § 9 ne plaća,</Polozka>
        <Polozka>godišnja izvješća za upravu socijalnog osiguranja i zdravstvenog osiguravatelja,</Polozka>
        <Polozka>u nekim slučajevima i mogućnost paušalnog poreza, ako ispuniš uvjete.</Polozka>
      </Seznam>
      <P>
        Upravo doprinosi često izjednače prinos od kratkoročnog najma s dugoročnim najmom više nego što
        ljudi očekuju. Usporedbu poreznih režima kod klasičnog najma razlažem
        u članku <OdkazClanek slug="dane-z-pronajmu">o porezu na najam</OdkazClanek>.
      </P>

      <H2 id="dph">PDV i identificirana osoba</H2>
      <P>
        Obveznik PDV-a postaješ tek nakon prekoračenja praga prometa. Mnogo ranije ipak postaješ
        <strong> identificirana osoba</strong> (identifikovaná osoba) — dovoljno je primiti uslugu od
        porezne osobe sa sjedištem u drugoj državi. Provizija Airbnb-a ili Booking.com-a upravo je takva usluga.
      </P>
      <Ramecek druh="pozor">
        <p>
          Identificirana osoba nije obveznik: na vlastiti smještaj ne obračunava PDV i nema pravo na
          odbitak. Ipak se mora registrirati i na primljene inozemne usluge prijaviti i platiti porez.
          Na to se najčešće zaboravlja i porez se naknadno utvrđuje unatrag.
        </p>
      </Ramecek>
      <P>
        Platforme uz to u okviru europskih pravila prijavljuju podatke o pružateljima smještaja poreznoj
        upravi. Računaj s tim da je prihod s platforme vidljiv.
      </P>

      <H2 id="poplatek">Boravišna pristojba</H2>
      <P>
        Boravišnu pristojbu (poplatek z pobytu) plaća gost, a ti je samo naplaćuješ i uplaćuješ općini.
        Gornja granica stope je<strong> 50 CZK po osobi i svakom započetom danu boravka</strong>, osim
        dana dolaska; konkretan iznos određuje općina odlukom i može biti niži.
      </P>
      <Seznam>
        <Polozka>vodiš evidencijsku knjigu prema općinskoj odluci,</Polozka>
        <Polozka>pristojbu uplaćuješ u rokovima koje odluka propisuje,</Polozka>
        <Polozka>pristojba <strong>nije tvoj prihod</strong> — ne ide u poreznu prijavu.</Polozka>
      </Seznam>
      <P>
        Neke skupine gostiju oslobođene su pristojbe. Provjeri to u odluci svoje općine, jer se stope
        i oslobođenja razlikuju od grada do grada.
      </P>

      <H2 id="evidence">Evidencija gostiju i stranci</H2>
      <Seznam>
        <Polozka><strong>Knjiga gostiju</strong> (domovní kniha) — ime, datum rođenja, isprava, trajanje boravka, adresa.</Polozka>
        <Polozka><strong>Prijava stranaca</strong> policiji za strance (cizinecká policie) u propisanom roku od smještaja.</Polozka>
        <Polozka><strong>Čuvanje zapisa</strong> tijekom razdoblja koje propisuju propisi.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Platforma umjesto tebe ne prijavljuje ništa. Inspekcije kod kratkoročnog najma često su usmjerene
          upravo na evidenciju gostiju i boravišnu pristojbu, jer se to lako provjeri u usporedbi s javnim
          kalendarom popunjenosti.
        </p>
      </Ramecek>

      <H2 id="dum">Zajednica vlasnika i susjedi</H2>
      <P>
        Kratkoročni najam opterećuje zajedničke dijelove zgrade više od uobičajenog stanovanja. Zajednica
        vlasnika (společenství vlastníků) ti ga sama po sebi ne može zabraniti, ali može donositi pravila
        korištenja zajedničkih dijelova i tražiti naknadu povećanih troškova — a susjedi se mogu braniti
        od uznemiravanja iznad mjere primjerene prilikama.
      </P>
      <P>
        Praktičan savjet: pročitaj statut i kućni red prije nego što kupiš bravu sa šifrom.
      </P>

      <H2 id="vyplati">Isplati li se u odnosu na dugoročni najam?</H2>
      <Ramecek druh="priklad">
        <p>
          Stan u centru regionalnog grada. <strong>Dugoročno</strong> 20.000 CZK mjesečno, dakle
          240.000 CZK godišnje, uz minimum posla i bez doprinosa.
        </p>
        <p>
          <strong>Kratkoročno</strong> uz popunjenost od 60 % i 1.800 CZK po noći riječ je o otprilike
          394.000 CZK bruto. Oduzmi proviziju platforme, čišćenje između gostiju, posteljinu, potrošni
          materijal, veće trošenje, doprinose i svoje vrijeme — i razlika se obično smanji na nekoliko
          desetaka tisuća, a ne na dvostruko.
        </p>
      </Ramecek>
      <P>
        Kratkoročni najam ima smisla na atraktivnoj lokaciji gdje je popunjenost doista visoka, i za
        čovjeka koji ga shvaća kao posao s punim radnim vremenom. Kao način da se na stanu „zaradi malo
        više“, obično je nepovoljan.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio kod nekretnine može prebaciti način rada na kratkoročni najam i voditi pojedine boravke —
          dolazak, odlazak, broj gostiju, cijenu po noći, čišćenje i lokalnu pristojbu. Iz toga zatim vidiš
          prihod i popunjenost i preuzimaš ih jednim izvozom kad bude trebalo dokazati brojke.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1. listopada 2026." zdroje={META.zdroje} />
    </>
  )
}
