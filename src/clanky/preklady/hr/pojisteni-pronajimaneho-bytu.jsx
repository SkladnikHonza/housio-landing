import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'pojisteni-pronajimaneho-bytu',
  nadpis: 'Osiguranje stana za najam u Češkoj: nekretnina, oprema i odgovornost',
  perex: 'Što osigurava zajednica vlasnika, a što moraš ti, zašto osiguravatelju reći za najam, kako funkcionira odgovornost iz vlasništva, što možeš tražiti od najmoprimca, može li se osigurati neplaćanje najamnine i kako policu na vrijeme otkazati.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'svj', nadpis: 'Što osigurava zgrada, a što ti' },
    { id: 'byt', nadpis: 'Osiguranje stana i opreme' },
    { id: 'odpovednost', nadpis: 'Odgovornost najmodavca' },
    { id: 'najemnik', nadpis: 'Osiguranje najmoprimca u ugovoru' },
    { id: 'najemne', nadpis: 'Može li se osigurati neplaćanje najamnine?' },
    { id: 'vypoved', nadpis: 'Godišnjica, promjena i otkaz police' },
    { id: 'dane', nadpis: 'Premija osiguranja u porezima' },
  ],
  faq: [
    {
      otazka: 'Je li stanu za najam dovoljno osiguranje zgrade koje plaća zajednica vlasnika?',
      odpoved: 'Uglavnom ne. Polica zajednice vlasnika štiti prije svega zgradu i njezine zajedničke dijelove. Ono što je unutar stana, tvoja oprema i tvoja odgovornost za štete susjedima time ne moraju automatski biti pokriveni. Opseg ćeš saznati iz police osiguranja zajednice vlasnika, koju možeš zatražiti od odbora ili upravitelja.',
    },
    {
      otazka: 'Moram li osiguravatelju prijaviti da stan iznajmljujem?',
      odpoved: 'Ako te osiguravatelj pri sklapanju to pitao ili to stoji u ugovoru, da. Građanski zakonik nalaže da se bez nepotrebnog odgađanja prijavi promjena okolnosti koje povećavaju osigurani rizik. Ako to ne prijaviš, osiguravatelj može otkazati osiguranje ili smanjiti naknadu.',
    },
    {
      otazka: 'Mogu li od najmoprimca tražiti da ima osiguranje od odgovornosti?',
      odpoved: 'U ugovor to možeš staviti i u praksi se to uobičajeno radi. Zakon to izričito ne uređuje, a sudska praksa o tome nije ustaljena, pa to shvati kao dodatak. Najmoprimac može policu kasnije otkazati ili je ne platiti, zato traži dokaz ne samo pri potpisu, nego primjerice jednom godišnje.',
    },
    {
      otazka: 'Kako otkazati osiguranje stana?',
      odpoved: 'Najčešće na kraj razdoblja osiguranja, tipično na godišnjicu. Otkaz mora stići osiguravatelju barem šest tjedana unaprijed, inače osiguranje traje još jedno razdoblje. Nadalje se može otkazati u roku od dva mjeseca od sklapanja ugovora s otkaznim rokom od osam dana i u roku od tri mjeseca od prijave osiguranog slučaja s otkaznim rokom od mjesec dana.',
    },
    {
      otazka: 'Je li osiguranje stana za najam porezni izdatak?',
      odpoved: 'Da, ako primjenjuješ stvarne izdatke. Premija osiguranja za stan koji iznajmljuješ i njegovu opremu spada u uobičajene izdatke od najma. Kod paušala se ništa dodatno ne primjenjuje, jer 30 % pokriva sve izdatke. Policu koja pokriva i tvoj privatni život neka procijeni računovođa.',
    },
  ],
  zdroje: [
    '§ 2790 do 2793 i § 2803 do 2807 Građanskog zakonika (promjena osiguranog rizika, prestanak osiguranja)',
    '§ 2854 Građanskog zakonika (podosiguranje)',
    '§ 10 st. 1 Uredbe Vlade br. 366/2013 Zb., o uređenju nekih pitanja povezanih s upravljanjem zgradom i zemljištem',
    '§ 9 Zakona br. 586/1992 Zb., o porezima na dohodak',
  ],
}

export default function PojisteniPronajimanehoBytu() {
  return (
    <>
      <Perex>
        Kod vlastitog stana dovoljna je jedna polica i malo sreće. U stanu za najam živi netko drugi,
        tvoju opremu koristi stranac, a kad iz stana iscuri voda k susjedima, pitaju tebe.
        Osiguranje se ovdje ne može riješiti jednim ugovorom. Treba znati što pokriva zgrada, što ti,
        a što najmoprimac, i gdje između toga ostaju rupe.
      </Perex>

      <Shrnuti>
        <li>Polica zajednice vlasnika (SVJ) štiti prije svega zgradu i zajedničke dijelove. Unutrašnjost stana, opremu i odgovornost rješavaj sam.</li>
        <li>Osiguravatelju reci da stan iznajmljuješ. Inače riskiraš otkaz ili nižu naknadu.</li>
        <li>Osiguranje od odgovornosti iz vlasništva nekretnine pokriva štete koje stan prouzroči drugima.</li>
        <li>Osiguranje od odgovornosti možeš tražiti od najmoprimca, ali provjeravaj da ga stvarno ima.</li>
        <li>Policu ćeš najčešće otkazati na godišnjicu. Otkaz mora stići barem šest tjedana unaprijed.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="svj">Što osigurava zgrada, a što ti</H2>
      <P>
        U stambenoj zgradi zajednica vlasnika brine o osiguranju zgrade. Uredba o upravljanju zgradom izričito ga navodi među
        ugovorima koje sklapa osoba odgovorna za upravljanje zgradom <Zakon>§ 10 st. 1 Uredbe br. 366/2013 Zb.</Zakon>.
        Plaćaš ga u svojim doprinosima za upravljanje zgradom. Što točno pokriva, međutim, određuje konkretna polica
        osiguranja, a ona se razlikuje od zgrade do zgrade.
      </P>
      <Tabulka
        hlavicka={['Što', 'Obično osigurava', 'Napomena']}
        radky={[
          ['Krov, fasada, hodnici, dizalo, zajedničke instalacije', 'zajednica vlasnika (osiguranje zgrade)', 'plaćaš u doprinosima za upravljanje'],
          ['Unutrašnjost stana: podovi, pločice, unutarnja vrata, ugradbene stvari', 'ti, osiguranjem stambene jedinice', 'ovisi o polici zajednice vlasnika, provjeri'],
          ['Tvoja oprema: kuhinja, uređaji, namještaj', 'ti, osiguranjem kućanstva ili opreme', 'polica zajednice vlasnika ne mora je pokrivati'],
          ['Štete koje stan prouzroči susjedima', 'ti, osiguranjem od odgovornosti iz vlasništva', 'poplava, požar, pad predmeta'],
          ['Stvari najmoprimca i njegova odgovornost', 'najmoprimac', 'tvoja polica do njih ne seže'],
        ]}
      />
      <P>
        Policu osiguranja zgrade zatraži od odbora ili upravitelja. Traži u njoj osigurava li cijelu
        zgradu uključujući jedinice ili samo zajedničke dijelove, na koju vrijednost i kolika je franšiza (spoluúčast). Tek
        tada znaš što moraš osigurati sam. U obiteljskoj kući ili kod stana izvan zajednice vlasnika sve je na tebi.
      </P>

      <H2 id="byt">Osiguranje stana i opreme</H2>
      <P>
        Osiguranje stambene jedinice pokriva građevinske dijelove stana: zidove, podove, prozore, vrata, instalacije
        u stanu. Osiguranje kućanstva ili opreme pokriva pokretne stvari. Kod najma je riječ o onome što u stanu
        ostavlja najmodavac: uređajima, namještaju, kuhinji. Gdje je točno granica, određuju uvjeti
        osiguranja. Kuhinja jednom može biti građevinski dio, drugi put oprema.
      </P>
      <H3>Reci da iznajmljuješ</H3>
      <P>
        Osiguravatelji pitaju za najam jer mijenja rizik. Stan osiguran kao vlastiti dom,
        a zatim iznajmljen upravo je slučaj kad su se promijenile okolnosti navedene u ugovoru. Zakon
        nalaže da se takva promjena prijavi bez nepotrebnog odgađanja <Zakon>§ 2790 GZ</Zakon>. Ako to
        ne učiniš, osiguravatelj može otkazati osiguranje, a pri šteti smanjiti naknadu{' '}
        <Zakon>§ 2793 GZ</Zakon>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Prođi uvjete osiguranja i s druge strane: neke police kućanstva računaju s time
          da u stanu živiš ti. Dugoročno iznajmljen stan tada ne mora ispunjavati uvjete na kojima je
          ugovor zasnovan. Pitaj osiguravatelja pisanim putem i odgovor sačuvaj.
        </p>
      </Ramecek>
      <H3>Podosiguranje</H3>
      <P>
        Svota osiguranja treba odgovarati onome koliko bi stajao popravak stana ili ponovna kupnja opreme.
        Kad je niža, osiguravatelj smanjuje naknadu u istom omjeru <Zakon>§ 2854 GZ</Zakon>, osim ako
        ugovor ne kaže drukčije.
      </P>
      <Ramecek druh="priklad">
        <p>
          Oprema stana danas vrijedi 400.000 CZK, ali je osigurana na 200.000 CZK, jer je tako
          postavljeno prije deset godina. U požaru nastane šteta od 100.000 CZK. Osiguranje pokriva
          polovicu vrijednosti, pa osiguravatelj plati 50.000 CZK. Ostatak ide na tebe, iako je šteta
          bila daleko ispod svote osiguranja.
        </p>
      </Ramecek>
      <P>
        Svotu osiguranja zato provjeri na svaku godišnjicu, nakon obnove i nakon veće kupnje
        opreme. Neki ugovori imaju automatsku indeksaciju ili odredbu da se podosiguranje
        ne primjenjuje. Vrijedi znati ima li je tvoj.
      </P>

      <H2 id="odpovednost">Odgovornost najmodavca</H2>
      <P>
        Osiguranje od odgovornosti iz vlasništva nekretnine pokriva štetu koju tvoj stan prouzroči
        nekome drugome. Tipično pukne dovod vode i iscuri kat niže, vatra iz stana proširi se
        na susjede ili otpadne komad balkona. Kao vlasnik odgovaraš za stanje stana, iako u njemu
        ne živiš.
      </P>
      <Seznam>
        <Polozka>
          <strong>Nije riječ o odgovornosti u svakodnevnom životu.</strong> Ona pokriva ono što prouzročiš ti kao
          osoba. Kod najma trebaš odgovornost iz vlasništva te konkretne nekretnine. Često se
          ugovara kao dio osiguranja stana, ali ne automatski.
        </Polozka>
        <Polozka>
          <strong>Limit naknade.</strong> Poplava nekoliko stanova ili šteta na zdravlju brzo dođe
          do milijuna. Nizak limit je lažna ušteda.
        </Polozka>
        <Polozka>
          <strong>Štetu iz stana koju je prouzročio najmoprimac</strong> primarno rješava njegovo osiguranje
          od odgovornosti. Hoće li isplatiti i tvoje, ovisi o tome tko za štetu odgovara. Zato se isplati
          da su obje strane osigurane.
        </Polozka>
      </Seznam>
      <P>
        Osiguravatelj pri šteti često želi vidjeti da su uređaji bili ispravni. Tu dobro dođu izvješća o pregledima plina
        i struje. Koji su obvezni, piše u članku
        o <OdkazClanek slug="povinne-revize">obveznim servisnim pregledima</OdkazClanek>.
      </P>

      <H2 id="najemnik">Osiguranje najmoprimca u ugovoru</H2>
      <P>
        Najmoprimac osigurava svoje stvari, dakle kućanstvo, i svoju odgovornost. Tvoja polica do njegovih
        stvari ne seže, a njegova polica ne pokriva tvoju opremu, osim ako nema posebno ugovoreno osiguranje
        od odgovornosti za štetu na unajmljenim stvarima. To međutim nudi samo dio osiguravatelja.
      </P>
      <H3>Možeš li od najmoprimca tražiti osiguranje?</H3>
      <P>
        Zakon tu obvezu ne uređuje. Odredba u ugovoru da najmoprimac sklopi osiguranje
        od odgovornosti i na zahtjev ga dokaže, u praksi je uobičajena. Primjerice, pravnici dTesta (češke udruge potrošača)
        smatraju je primjerenom, jer je osiguranje i u interesu najmoprimca. Sudska praksa o tome
        nije ustaljena, a odredba koja najmoprimcu nameće očito neprimjerenu obvezu
        ne uzima se u obzir <Zakon>§ 2239 GZ</Zakon>. Zato:
      </P>
      <Seznam>
        <Polozka>formuliraj to stvarno: osiguranje od odgovornosti za štetu s razumnim limitom i dokaz na zahtjev,</Polozka>
        <Polozka>ne veži uz to stroge sankcije, spor bi se tada vrtio upravo oko primjerenosti,</Polozka>
        <Polozka>dokaz traži pri potpisu, a zatim primjerice jednom godišnje, policu se može bilo kada otkazati ili prestati plaćati,</Polozka>
        <Polozka>računaj s time da osiguranje ne pokriva ni uobičajeno trošenje ni namjerne štete.</Polozka>
      </Seznam>
      <P>
        Osiguranje najmoprimca ne zamjenjuje <OdkazClanek slug="jistota-kauce">jamčevinu</OdkazClanek>{' '}
        ni tvoje vlastito osiguranje. To je dodatni sloj. Kako složiti cijeli ugovor, naći ćeš u članku
        o <OdkazClanek slug="najemni-smlouva">ugovoru o najmu</OdkazClanek>.
      </P>

      <H2 id="najemne">Može li se osigurati neplaćanje najamnine?</H2>
      <P>
        Na češkom tržištu susrest ćeš dopunsko osiguranje gubitka najamnine. Prema javno dostupnim uvjetima
        osiguranja ono međutim pokriva situaciju kad se stan nakon osigurane štete, primjerice požara ili poplave,
        ne može koristiti i ti gubiš najamninu. Isplaćuje obično za ograničen broj mjeseci ili do limita.
        Na najmoprimca koji jednostavno prestane plaćati se prema tim uvjetima ne odnosi.
      </P>
      <P>
        Uobičajeno dostupno osiguranje od neplatiša za male najmodavce nismo pronašli. Kad ti
        ga netko nudi, pročitaj uvjete: što je osigurani slučaj, nakon koliko mjeseci isplaćuje,
        koliko je razdoblje čekanja i što moraš sam napraviti prije nego osiguravatelj plati. Od neplaćanja te
        pouzdanije štiti <OdkazClanek slug="provereni-najemnika">provjera najmoprimca</OdkazClanek>,
        jamčevina i brza reakcija. Što učiniti kad najmoprimac već ne plaća, piše u članku
        o <OdkazClanek slug="neplatici-najemnik">najmoprimcu koji ne plaća</OdkazClanek>.
      </P>

      <H2 id="vypoved">Godišnjica, promjena i otkaz police</H2>
      <P>
        Policu na neodređeno vrijeme s godišnjom premijom ne možeš otkazati bilo kada. Zakon daje ove mogućnosti:
      </P>
      <Tabulka
        hlavicka={['Kada', 'Kako', 'Kada osiguranje prestaje']}
        radky={[
          ['na kraj razdoblja osiguranja (obično godišnjica)', 'otkaz dostavljen barem 6 tjedana unaprijed', 'na kraju razdoblja; kasno dostavljen tek na kraju sljedećeg'],
          ['u roku od 2 mjeseca od sklapanja ugovora', 'otkaz', 'nakon 8 dana'],
          ['u roku od 3 mjeseca od prijave osiguranog slučaja', 'otkaz', 'nakon 1 mjeseca'],
          ['bilo kada', 'sporazum s osiguravateljem', 'prema sporazumu'],
        ]}
      />
      <P>
        To proizlazi iz <Zakon>§ 2805 i 2807 GZ</Zakon>. Polica na određeno vrijeme s automatskim
        produljenjem neće se produljiti kad je barem šest tjedana prije kraja odbiješ{' '}
        <Zakon>§ 2803 GZ</Zakon>. Konkretan ugovor može imati i druge razloge, primjerice pri promjeni premije.
      </P>
      <Ramecek druh="pozor">
        <p>
          Nova polica trebala bi početi vrijediti najkasnije na dan kad stara prestane. Stan bez osiguranja
          čak i na tjedan dana nepotreban je rizik. Rok za otkaz upiši u kalendar dva mjeseca prije godišnjice,
          da imaš vremena usporediti ponude.
        </p>
      </Ramecek>
      <P>
        Kad ne platiš premiju, osiguravatelj te opominje i daje ti najmanje mjesec dana. Zatim osiguranje
        prestaje <Zakon>§ 2804 GZ</Zakon>. Kao način da se riješiš police to ne koristi:
        dugovana premija za proteklo razdoblje ostaje, a stan možeš ostaviti neosiguran ranije nego što
        očekuješ. Godišnjica se odnosi i na odgovornost i kućanstvo, svaka polica može imati drugu.
      </P>

      <H2 id="dane">Premija osiguranja u porezima</H2>
      <P>
        Ako kod prihoda od najma primjenjuješ
        <OdkazHeslo slug="skutecne-vydaje"> stvarne izdatke</OdkazHeslo>, premija osiguranja za
        stan koji iznajmljuješ, njegovu opremu i odgovornost iz njegova vlasništva uobičajen je izdatak. Sačuvaj
        policu osiguranja i potvrdu o plaćanju. Kod
        <OdkazHeslo slug="vydajovy-pausal"> paušala od 30 %</OdkazHeslo> premija se zasebno ne primjenjuje,
        paušal pokriva sve izdatke.
      </P>
      <Seznam>
        <Polozka>
          <strong>Polica za više stvari odjednom</strong>, primjerice stan za najam i vlastiti dom
          ili odgovornost i u svakodnevnom životu: u izdatke spada samo dio koji se odnosi na najam.
          Kako ga odrediti, neka procijeni računovođa.
        </Polozka>
        <Polozka>
          <strong>Naknada iz osiguranja:</strong> kad ti je osiguravatelj platio za štetu na stanu, pošalji
          računovođi osim računa za popravak i dokaz o naknadi, da zna kako s time postupiti.
        </Polozka>
      </Seznam>
      <P>
        Više o izdacima kod najma piše u članku o <OdkazClanek slug="vydaje-z-pronajmu">stvarnim
        izdacima</OdkazClanek>, o <OdkazClanek slug="dane-z-pronajmu">porezima
        na najam</OdkazClanek> i u pojmu <OdkazHeslo slug="pojisteni-nemovitosti">osiguranje
        nekretnine za najam</OdkazHeslo>.
      </P>

      <Ramecek druh="housio">
        <p>
          U Housiu uz svaki stan upišeš police: koja pripada kojem stanu, koliko stoji
          godišnje i kada istječe. U izvozu u Excel osiguranje je na zasebnom listu, pa ga imaš
          pri ruci i za računovođu.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. prosinca 2026." zdroje={META.zdroje} />
    </>
  )
}
