import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'hypoteka-na-investicni-byt',
  nadpis: 'Stambeni kredit za investicijski stan u Češkoj: što se promijenilo od travnja 2026.',
  perex: 'Češka narodna banka (ČNB) preporučila je bankama strože limite za investicijske stambene kredite — LTV 70 % i DTI 7. Što to znači za treći stan po redu, što se smatra investicijskim kreditom i zašto je kamata porezno nešto drugo od rate.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'limity', nadpis: 'Koji limiti danas vrijede' },
    { id: 'investicni', nadpis: 'Što je investicijski stambeni kredit' },
    { id: 'doporuceni', nadpis: 'Preporuka nije zabrana' },
    { id: 'prijem', nadpis: 'Računa li banka najamninu kao prihod' },
    { id: 'dane', nadpis: 'Kamata da, rata ne' },
    { id: 'rizika', nadpis: 'Čega se bojati kod financijske poluge' },
  ],
  faq: [
    {
      otazka: 'Koji limiti za stambene kredite sada obvezujuće vrijede?',
      odpoved: 'Obvezujuća je samo gornja granica LTV: 80 % vrijednosti založene nekretnine, a kod podnositelja mlađih od 36 godina koji financiraju vlastito stanovanje 90 %. Pokazatelji DTI i DSTI prema odluci bankovnog vijeća ČNB ostaju deaktivirani, dakle bez obvezujuće gornje granice.',
    },
    {
      otazka: 'Što je točno ČNB preporučila kod investicijskih stambenih kredita?',
      odpoved: 'U priopćenju za medije od 27. 11. 2025. preporučila je davateljima kredita da od 1. travnja 2026. kod investicijskih hipotekarnih kredita primjenjuju oprezniju razinu LTV 70 % i DTI 7. To je preporuka, a ne obvezujući propis — banke je se ipak u praksi drže.',
    },
    {
      otazka: 'Kada je stambeni kredit prema ČNB investicijski?',
      odpoved: 'Prema definiciji iz istog priopćenja radi se o kreditu odobrenom za kupnju treće i svake daljnje stambene nekretnine ili za kupnju stambene nekretnine namijenjene najmu. Ne odlučuje dakle samo tvoja namjera, nego i to koliko nekretnina već imaš.',
    },
    {
      otazka: 'Mogu li kamate na stambeni kredit odbiti od prihoda od najma?',
      odpoved: 'Ako primjenjuješ stvarne izdatke, da — kamate na kredit za kupnju nekretnine koju iznajmljuješ porezno su priznat izdatak. Otplata glavnice nije izdatak, samo smanjuje dug. Kod paušalnih izdataka ne možeš odbiti ništa dodatno, paušal pokriva sve.',
    },
    {
      otazka: 'Hoće li banka uzeti u obzir najamninu koju ću imati od stana?',
      odpoved: 'Uglavnom djelomično — banke obično priznaju samo dio očekivane najamnine i često tek nakon što predočiš potpisan ugovor o najmu. Ne oslanjaj se na puni prihod od neiznajmljenog stana; kod prvog investicijskog stana računaj s tim da kredit moraš podnijeti iz ostalih prihoda.',
    },
    {
      otazka: 'Trebam li uzeti kredit ako imam cijeli iznos za stan?',
      odpoved: 'To je pitanje usporedbe kamate s prinosom, a ne univerzalnog odgovora. Kad je kamata niža od neto prinosa stana, poluga ti povećava prinos na vlastiti novac. Kad je viša, smanjuje ga. I za svaku polugu vrijedi da povećava i gubitak.',
    },
  ],
  zdroje: [
    'ČNB, priopćenje za medije od 27. 11. 2025. (preporuka o investicijskim hipotekarnim kreditima)',
    'ČNB, utvrđivanje gornje granice kreditnih pokazatelja LTV, DTI i DSTI',
    '§ 24 Zakona o porezu na dohodak',
  ],
}

export default function HypotekaNaInvesticniByt() {
  return (
    <>
      <Perex>
        Od travnja 2026. banke kod investicijskih stambenih kredita (hypotéka) računaju strože. To nije zakon ni propis,
        nego preporuka Češke narodne banke (ČNB) — ali u praksi se prema njoj odobravaju krediti.
      </Perex>

      <Shrnuti>
        <li>Obvezujući je samo LTV 80 % (90 % do 36 godina za vlastito stanovanje).</li>
        <li>DTI i DSTI ostaju deaktivirani, bez obvezujuće granice.</li>
        <li>Kod investicijskih kredita ČNB od 1. 4. 2026. preporučuje LTV 70 % i DTI 7.</li>
        <li>Investicijski = treći i svaki daljnji stan ili stan namijenjen najmu.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="limity">Koji limiti danas vrijede</H2>
      <Tabulka
        hlavicka={['Pokazatelj', 'Što mjeri', 'Obvezujuća granica']}
        radky={[
          ['LTV', 'kredit ÷ vrijednost založene nekretnine', '80 %, kod podnositelja do 36 godina za vlastito stanovanje 90 %'],
          ['DTI', 'ukupni dug ÷ godišnji neto prihod', 'deaktivirano — bez obvezujuće granice'],
          ['DSTI', 'mjesečne rate ÷ mjesečni neto prihod', 'deaktivirano — bez obvezujuće granice'],
        ]}
      />
      <P>
        To što DTI i DSTI nemaju obvezujuću granicu ne znači da ih banka ne računa. Računa,
        samo prema vlastitim pravilima. Deaktivacija znači da je na to ne prisiljava ČNB.
      </P>

      <H2 id="investicni">Što je investicijski stambeni kredit</H2>
      <P>
        Definicija iz preporuke ČNB konkretna je i vrijedi je pročitati, jer se ne odnosi samo na ljude
        koji za sebe kažu da su „investitori”. Investicijski stambeni kredit je kredit odobren:
      </P>
      <Seznam>
        <Polozka><strong>za kupnju treće i svake daljnje stambene nekretnine</strong> ili</Polozka>
        <Polozka><strong>za kupnju stambene nekretnine namijenjene najmu.</strong></Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Prvi uvjet je onaj koji iznenađuje. Imaš stan u kojem živiš, vikendicu od bake
          i kupuješ manji stan za kćer dok studira? To je treća stambena nekretnina — i banka
          će prema preporuci posegnuti za strožim limitom, iako se ne radi ni o kakvoj investiciji.
        </p>
      </Ramecek>
      <P>
        Razlika u praksi: kod običnog kredita dokazuješ 20 % cijene, kod investicijskog 30 %. Kod stana od
        4.500.000 CZK to je 900.000 CZK naspram 1.350.000 CZK — 450.000 CZK vlastitog novca više.
      </P>

      <H2 id="doporuceni">Preporuka nije zabrana</H2>
      <P>
        ČNB je u istom priopćenju od 27. studenoga 2025. ostavila kapitalne zaštitne slojeve nepromijenjenima, a limite
        za investicijske kredite izdala je kao <strong>preporuku</strong>, a ne kao obvezujuću granicu.
        Sama je uz to napomenula da bi pravna obveznost bila ključna za jednake uvjete na tržištu —
        dakle da bi joj dala prednost.
      </P>
      <P>
        Za tebe iz toga proizlazi praktična stvar: <strong>banke se razlikuju</strong>. Svaka preporuku
        provodi na svoj način i neka može biti susretljivija. Ima dakle smisla pitati više od jedne,
        i to konkretno: „Smatrate li ovaj kredit investicijskim prema preporuci ČNB?”
      </P>

      <H2 id="prijem">Računa li banka najamninu kao prihod</H2>
      <P>
        Djelomično i oprezno. Uobičajeno je da banka prizna samo dio očekivane najamnine —
        ostatak zadržava kao rezervu za razdoblja kad stan nije iznajmljen i za troškove. I često želi vidjeti potpisan
        ugovor o najmu, a ne procjenu iz oglasa.
      </P>
      <P>
        Kod prvog investicijskog stana zato računaj s tim da kredit moraš podnijeti iz ostalih
        prihoda. Tek kod sljedećeg pomoći će ti povijest uplata s prvog stana — i tu dobro dođe imati
        prihode dokumentirane, a ne samo tvrđene.
      </P>
      <Ramecek druh="priklad">
        <p>
          Stan od 4.500.000 CZK, najamnina 18.000 CZK mjesečno. Banka prizna 70 % najamnine, dakle
          12.600 CZK. Rata kredita od 3.150.000 CZK (LTV 70 %) na 25 godina uz 4,5 % iznosi otprilike
          17.500 CZK. Razliku od 4.900 CZK mjesečno moraš podnijeti iz vlastitih prihoda — i to u situaciji
          kad je stan iznajmljen.
        </p>
      </Ramecek>

      <H2 id="dane">Kamata da, rata ne</H2>
      <P>
        Ovo je najčešća pogreška u poreznoj prijavi za prihode od najma. Rata kredita ima dva dijela
        i porezno se ponašaju potpuno različito.
      </P>
      <Tabulka
        hlavicka={['Dio rate', 'Porezno', 'Zašto']}
        radky={[
          ['Kamata', 'priznat izdatak', 'to je cijena posuđenog novca'],
          ['Glavnica', 'nije izdatak', 'samo otplaćuješ dug, imovina ti ostaje'],
          ['Naknade za vođenje kredita', 'priznat izdatak', 'povezane su s ostvarivanjem prihoda'],
          ['Osiguranje nekretnine', 'priznat izdatak', 'povezano je s imovinom koju iznajmljuješ'],
        ]}
      />
      <P>
        Kamatu možeš odbiti samo kod <OdkazHeslo slug="skutecne-vydaje">stvarnih izdataka (skutečné výdaje)</OdkazHeslo>.
        Kod <OdkazHeslo slug="vydajovy-pausal">paušalnih izdataka (výdajový paušál)</OdkazHeslo> u paušal je
        uključeno sve i ništa dodatno ne odbijaš — što kod stana na kredit obično znači
        da se paušal ne isplati. Obje varijante uspoređuje
        članak <OdkazClanek slug="dane-z-pronajmu">o porezima na najam</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Nemoj to brkati s odbitkom kamata na kredit za <strong>vlastitu stambenu potrebu</strong>{' '}
          prema <Zakon>§ 15</Zakon>, koji ljudi odbijaju od porezne osnovice za stanovanje.
          Kod stana koji iznajmljuješ radi se o drugoj stvari: kamata je izdatak za ostvarivanje prihoda
          prema <Zakon>§ 24</Zakon>.
        </p>
      </Ramecek>

      <H2 id="rizika">Čega se bojati kod financijske poluge</H2>
      <P>
        Kredit povećava rezultat u oba smjera. Što se događa kad nešto pođe po zlu:
      </P>
      <Seznam>
        <Polozka>
          <strong>Prazan stan.</strong> Najamnina ne stiže, rata da. Tri mjeseca bez najmoprimca
          kod stana gdje je rata veća od najamnine znači uzeti novac s druge strane.
        </Polozka>
        <Polozka>
          <strong>Kraj fiksnog razdoblja.</strong> Kamata se mijenja, a s njom i rata. Stan koji je uz 2,5 % zarađivao,
          uz 5,5 % gubi — i ti do kraja fiksnog razdoblja s tim ništa ne možeš.
        </Polozka>
        <Polozka>
          <strong>Najmoprimac koji ne plaća.</strong> Naplata traje mjesecima, a rata teče cijelo vrijeme.
          Postupak opisuje <OdkazClanek slug="neplatici-najemnik">članak o najmoprimcu koji ne plaća</OdkazClanek>,
          ali ni najbrži postupak ti neće odmah vratiti novac.
        </Polozka>
        <Polozka>
          <strong>Pad cijene.</strong> Uz LTV 70 % dovoljan je pad od 30 % i dug je jednak vrijednosti.
          Kod refinanciranja banka će to vidjeti.
        </Polozka>
      </Seznam>
      <P>
        Ništa od toga nije razlog da ne uzmeš kredit. To je razlog da imaš rezervu — a razumnom se kod stana
        na kredit smatra barem polugodišnji iznos rata sa strane, plus rezerva za popravak.
      </P>

      <Ramecek druh="housio">
        <p>
          U Housiu uz stan vodiš prihode i izdatke uključujući kamate i premije osiguranja, pa na kraju godine
          podlogu za stvarne izdatke imaš na jednom mjestu i ne moraš je slagati iz izvoda. Iz godišnjeg
          pregleda ujedno ćeš vidjeti koliko je mjeseci stan bio iznajmljen.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7. listopada 2026." zdroje={META.zdroje} />
    </>
  )
}
