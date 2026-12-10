import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dan-pri-prodeji-bytu',
  nadpis: 'Porez pri prodaji stana u Češkoj: pet godina, deset godina ili nimalo',
  perex: 'Vremenski test produljen je 2021. s pet na deset godina — ali samo za stanove stečene od tada. Za starije i dalje vrijedi petogodišnji. Kada je prihod od prodaje oslobođen, što učiniti ako test ne ispuniš i kako se računa porezna osnovica.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 9,
  sekce: [
    { id: 'tri-cesty', nadpis: 'Tri puta do oslobođenja' },
    { id: 'casovy-test', nadpis: 'Vremenski test: pet ili deset godina' },
    { id: 'bydliste', nadpis: 'Dvije godine prebivališta' },
    { id: 'bytova-potreba', nadpis: 'Novac upotrijebljen za vlastito stanovanje' },
    { id: 'zaklad', nadpis: 'Kad nisi oslobođen: kako se računa porez' },
    { id: 'chyby', nadpis: 'Četiri pogreške koje stoje stotine tisuća' },
  ],
  faq: [
    {
      otazka: 'Vrijedi li za moj stan petogodišnji ili desetogodišnji test?',
      odpoved: 'Odlučuje dan stjecanja prava vlasništva. Za nekretnine stečene do 31. 12. 2020. vrijedi izvorni petogodišnji test, a za one stečene od 1. 1. 2021. desetogodišnji. To proizlazi iz prijelazne odredbe Zakona br. 386/2020 Zb.',
    },
    {
      otazka: 'Od kada se razdoblje računa — od potpisa ugovora ili od katastra?',
      odpoved: 'Od stjecanja prava vlasništva, dakle od pravnih učinaka upisa u katastar. Oni nastupaju na dan podnošenja prijedloga za upis, a ne na dan kad je katastar odlučio. Dan potpisa kupoprodajnog ugovora sam po sebi ne odlučuje.',
    },
    {
      otazka: 'Moram li prodaju navesti u poreznoj prijavi i kad je oslobođena?',
      odpoved: 'Oslobođeni prihod ne navodiš u prijavi. Pazi ipak na obvezu prijave oslobođenih prihoda iznad 5 milijuna kruna — nju ispunjavaš zasebnom obaviješću poreznom uredu (finanční úřad), a ne poreznom prijavom.',
    },
    {
      otazka: 'Plaća li se još porez na stjecanje nekretnina?',
      odpoved: 'Ne. Ukinut je Zakonom br. 386/2020 Zb., a prestale su i obveze kod kojih je rok za podnošenje prijave istekao od 31. 3. 2020. Kupac dakle od četiri posto cijene ne plaća ništa.',
    },
    {
      otazka: 'Što ako stan prodam s gubitkom?',
      odpoved: 'Gubitak od prodaje nekretnine prema § 10 ne može se koristiti protiv drugih vrsta prihoda. Može se prebiti samo s drugim prihodom iste vrste u istoj godini — dakle s dobiti od druge prodaje.',
    },
    {
      otazka: 'Skraćuje li se test ako sam stan naslijedio?',
      odpoved: 'Kod nasljeđivanja od srodnika u ravnoj liniji ili od bračnog druga razdoblje se skraćuje za vrijeme u kojem je nekretninu dokazivo posjedovao ostavitelj. Kod ostalih ostavitelja ne skraćuje se.',
    },
  ],
  zdroje: [
    '§ 4 st. 1 t. a) i b) Zakona o porezu na dohodak',
    'Zakon br. 386/2020 Zb. (ukidanje poreza na stjecanje, prijelazne odredbe)',
    '§ 10 i § 38v Zakona o porezu na dohodak',
  ],
}

export default function DanPriProdejiBytu() {
  return (
    <>
      <Perex>
        Većina prodaja stanova oslobođena je poreza. „Većina” je ipak slaba utjeha kad baš
        ne upadneš u nju — kod stana od pet milijuna kruna radi se o stotinama tisuća.
      </Perex>

      <Shrnuti>
        <li>Stečeno do kraja 2020. → vremenski test 5 godina. Od 2021. → 10 godina.</li>
        <li>Dvije godine prebivališta u stanu oslobađaju bez obzira na vremenski test.</li>
        <li>Upotreba novca za vlastitu stambenu potrebu oslobađa i kad test nije ispunjen.</li>
        <li>Porez na stjecanje nekretnina je ukinut, kupac ne plaća ništa.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="tri-cesty">Tri puta do oslobođenja</H2>
      <P>
        Zakon nudi tri zasebna razloga zbog kojih prihod od prodaje ne moraš oporezovati. Dovoljno je ispuniti
        jedan od njih.
      </P>
      <Tabulka
        hlavicka={['Put', 'Uvjet', 'Gdje u zakonu']}
        radky={[
          ['Vremenski test', 'posjedovao si stan 5 ili 10 godina, ovisno o datumu stjecanja', '§ 4 st. 1 t. b)'],
          ['Prebivalište', 'u stanu si imao prebivalište posljednje 2 godine prije prodaje', '§ 4 st. 1 t. a)'],
          ['Stambena potreba', 'novac upotrijebiš za osiguranje vlastite stambene potrebe', '§ 4 st. 1 t. a) i b)'],
        ]}
      />
      <P>
        Kod investicijskog stana u kojem nikad nisi živio, a novac želiš upotrijebiti drugdje, ostaje
        samo jedan — vremenski test. Zato se o njemu najviše govori.
      </P>

      <H2 id="casovy-test">Vremenski test: pet ili deset godina</H2>
      <P>
        Do 2020. vremenski test (časový test) bio je petogodišnji. Zakon br. 386/2020 Zb. produljio ga je od 1. siječnja 2021.
        na deset godina. Ključno je što stoji u njegovoj prijelaznoj odredbi: za nekretninu stečenu
        <strong> prije</strong> stupanja izmjene na snagu primjenjuje se oslobođenje prema dotadašnjoj verziji.
      </P>
      <Ramecek druh="priklad">
        <p>
          Stan kupljen u rujnu 2019. → vrijedi petogodišnji test, od rujna 2024. prodaja je oslobođena.<br />
          Stan kupljen u veljači 2021. → vrijedi desetogodišnji test, oslobođeno će biti tek od veljače 2031.<br />
          Dva susjeda, gotovo isti stanovi, razlika od pet godina.
        </p>
      </Ramecek>
      <P>
        Razdoblje se računa od <strong>stjecanja prava vlasništva</strong>, a to je kod nekretnine
        upisane u katastar dan kojim su nastupili pravni učinci upisa — dakle dan podnošenja prijedloga
        za upis. Ne dan potpisa kupoprodajnog ugovora i ne dan kad je katastar odlučio.
      </P>
      <Ramecek druh="pozor">
        <p>
          <Zakon>§ 4</Zakon> kod oba testa ima iznimku na koju se zaboravlja: oslobođenje se
          ne odnosi na nekretnine koje jesu ili su u relevantnom razdoblju bile uključene u poslovnu
          imovinu. Kod petogodišnjeg testa to su 2 godine od isknjiženja, kod desetogodišnjeg 10 godina prije
          prodaje. Ako si stan imao u poslovnoj imovini kao samozaposlena osoba (OSVČ), računaj s tim posebno.
        </p>
      </Ramecek>

      <H2 id="bydliste">Dvije godine prebivališta</H2>
      <P>
        Drugi put odnosi se na vlastito stanovanje: ako si u stanu imao <strong>prebivalište najmanje 2 godine
        neposredno prije prodaje</strong>, prihod je oslobođen bez obzira na to koliko dugo
        posjeduješ stan.
      </P>
      <P>
        Prebivalište (bydliště) nije isto što i prijavljeno prebivalište upisano u uredu (trvalý pobyt). To je mjesto gdje se stvarno
        zadržavaš s namjerom da ondje živiš — prijavljeno prebivalište samo je jedan od dokaza. Porezni ured gleda
        i na to kamo ti stiže pošta, gdje imaš sklopljene ugovore za energiju i gdje si stvarno živio.
      </P>
      <P>
        Kod investicijskog stana ovaj put u pravilu ne dolazi u obzir. Spominjem ga zato što
        dobro dođe u trenutku kad odlučuješ koji od dva stana prodati.
      </P>

      <H2 id="bytova-potreba">Novac upotrijebljen za vlastito stanovanje</H2>
      <P>
        Treći put je kočnica za nuždu: čak i ako test ne ispuniš, prihod je oslobođen ako dobivena
        sredstva <strong>upotrijebiš za osiguranje vlastite stambene potrebe</strong>.
      </P>
      <Seznam>
        <Polozka>
          <strong>Mora se raditi o tvojoj vlastitoj stambenoj potrebi</strong>, a ne o stanu za djecu ili roditelje
          i ne o još jednom investicijskom stanu.
        </Polozka>
        <Polozka>
          <strong>Upotreba je vezana rokovima</strong> i mora se prijaviti poreznom uredu.
          Ovo je točka na kojoj se isplati jedna konzultacija s poreznim savjetnikom prije nego što potpišeš
          kupoprodajni ugovor — a ne tek u ožujku kod porezne prijave.
        </Polozka>
        <Polozka>
          <strong>Otplata stambenog kredita</strong> za vlastito stanovanje smatra se stambenom potrebom.
          Otplata kredita za stan koji iznajmljuješ ne.
        </Polozka>
      </Seznam>

      <H2 id="zaklad">Kad nisi oslobođen: kako se računa porez</H2>
      <P>
        Neoslobođeni prihod od prodaje nekretnine spada u ostale prihode
        prema <Zakon>§ 10</Zakon>. Porezna osnovica je razlika između prihoda i izdataka.
      </P>
      <Tabulka
        hlavicka={['Što se odbija', 'Napomena']}
        radky={[
          ['Kupovna cijena po kojoj si stekao stan', 'kod naslijeđenog i darovanog postupa se drukčije'],
          ['Dokazivo nastali troškovi popravaka i održavanja', 'potrebno je imati dokumente'],
          ['Tehničko poboljšanje', 'rekonstrukcija koja je povećala vrijednost'],
          ['Troškovi povezani s prodajom', 'provizija, vještačenje, pravne usluge'],
          ['Amortizacija, ako si stan amortizirao', 'nije dodatna stavka — naprotiv, nabavna cijena umanjuje se za iskorištenu amortizaciju'],
        ]}
      />
      <P>
        Posljednji redak važan je kod investicijskih stanova. Ako si stan
        <OdkazHeslo slug="odpis"> amortizirao (odpis)</OdkazHeslo> i time smanjivao porez na najam, pri prodaji
        se to odražava — odbijaš samo ostatak vrijednosti, a ne cijelu nabavnu cijenu. Porezna ušteda od amortizacije
        tako se djelomično vraća.
      </P>
      <P>
        Rezultat se oporezuje stopom prema tvojoj ukupnoj osnovici: 15 %, iznad zakonskog limita 23 %.
        Jednokratna prodaja stana pritom može osnovicu gurnuti u višu stopu — i to je upravo
        situacija u kojoj se isplati pitati savjetnika unaprijed.
      </P>

      <H2 id="chyby">Četiri pogreške koje stoje stotine tisuća</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Računati test od potpisa ugovora.</strong> Računa se od pravnih učinaka upisa.
          Nekoliko tjedana odlučuje jesi li unutra ili vani.
        </Polozka>
        <Polozka>
          <strong>Ne znati za buduću prodaju.</strong> Zakon rješava i slučaj kad se prodaja
          ostvari tek nakon isteka testa, ali je <strong>ugovor o budućoj prodaji</strong> sklopljen
          ranije. Oslobođenje se na takav prihod ne odnosi. Pomaknuti potpis ugovora o rezervaciji
          za dva mjeseca dakle ne mora biti dovoljno.
        </Polozka>
        <Polozka>
          <strong>Baciti dokumente o rekonstrukciji.</strong> Računi za novu kupaonicu smanjuju poreznu
          osnovicu. Bez njih platit ćeš porez na cijelu razliku. Čuvaj ih cijelo vrijeme posjedovanja.
        </Polozka>
        <Polozka>
          <strong>Zaboraviti prijaviti oslobođeni prihod.</strong> Oslobođeni prihod iznad
          5 milijuna kruna prijavljuje se poreznom uredu prema <Zakon>§ 38v</Zakon>, iako se ne oporezuje.
          Za neispunjavanje prijeti kazna.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Dobra vijest za kraj: <strong>porez na stjecanje nekretnina više ne postoji.</strong>{' '}
          Ukinuo ga je Zakon br. 386/2020 Zb. pa kupac od četiri posto cijene ne plaća ništa.
          Ako te netko kod prodaje na njega upozorava, radi sa zastarjelim informacijama.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          U Housiu uz stan imaš nabavnu cijenu, cijenu rekonstrukcije i priložene račune za popravke —
          dakle upravo ono što pri prodaji odbijaš od prihoda. Izvoz u Excel od toga napravi
          podlogu za poreznog savjetnika za nekoliko sekundi umjesto večeri nad registratorima.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7. listopada 2026." zdroje={META.zdroje} />
    </>
  )
}
