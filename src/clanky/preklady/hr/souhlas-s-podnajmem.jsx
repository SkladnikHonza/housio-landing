import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'souhlas-s-podnajmem',
  nadpis: 'Pristanak na podnajam u Češkoj: ako šutiš mjesec dana, pristao si',
  perex: 'Najmoprimac je pisanim putem zatražio pristanak na podnajam, a ti si to odgodio za kasnije. Nakon mjesec dana pristanak vrijedi, iako ništa nisi potpisao. Kako rok funkcionira, kada ne teče i što napisati kad pristanak želiš dati — ali uz uvjete.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 7,
  sekce: [
    { id: 'lhuta', nadpis: 'Mjesec dana šutnje znači pristanak' },
    { id: 'kdy-nebezi', nadpis: 'Kada rok ne teče' },
    { id: 'odmitnout', nadpis: 'Kako odbiti pristanak' },
    { id: 'podminky', nadpis: 'Pristanak uz uvjete' },
    { id: 'co-dal', nadpis: 'Na što paziti kod podnajma' },
  ],
  faq: [
    {
      otazka: 'Vrijedi li pristanak doista ako ne odgovorim na zahtjev?',
      odpoved: 'Da. Prema § 2275 st. 2 Građanskog zakonika pristanak se smatra danim ako se najmodavac o pisanom zahtjevu ne očituje u roku od mjesec dana. Iznimka je slučaj kad je u ugovoru o najmu ugovorena zabrana podnajma.',
    },
    {
      otazka: 'Mora li zahtjev za pristanak biti u pisanom obliku?',
      odpoved: 'Da, zakon zahtijeva pisani oblik i za zahtjev i za pristanak. Usmeni zahtjev dakle ne pokreće mjesečni rok — ali oslanjati se na to je rizično, jer se e-mail obično smatra pisanim oblikom.',
    },
    {
      otazka: 'Mogu li podnajam u ugovoru potpuno zabraniti?',
      odpoved: 'Zabrana podnajma može se ugovoriti i ima učinak da isključuje pravilo o prešutno danom pristanku. Ne odnosi se ipak na podnajam dijela stana u kojem najmoprimac sam trajno stanuje — to mu pravo daje izravno zakon.',
    },
    {
      otazka: 'Od kada se računa mjesec dana?',
      odpoved: 'Od dostave zahtjeva, a ne od njegova slanja. Kad ti najmoprimac pošalje zahtjev e-mailom, rok teče od trenutka kad je dospio u tvoju sferu — dakle praktično od dostave u sandučić, a ne od čitanja.',
    },
    {
      otazka: 'Što ako dam pristanak, a podnajmoprimac uništi stan?',
      odpoved: 'Tebi odgovara najmoprimac, a ne podnajmoprimac. S podnajmoprimcem nemaš ugovorni odnos, pa štetu rješavaš s najmoprimcem i možeš je naplatiti iz jamčevine. To vrijedi bez obzira na to jesi li pristanak dao ili nisi.',
    },
  ],
  zdroje: ['§ 2274 do § 2278 Građanskog zakonika'],
}

export default function SouhlasSPodnajmem() {
  return (
    <>
      <Perex>
        Većina najmodavaca ne zna da na zahtjev za podnajam (podnájem) mora odgovoriti. Zakon umjesto
        njih odgovara sam — i to potvrdno.
      </Perex>

      <Shrnuti>
        <li>I zahtjev i pristanak moraju biti u pisanom obliku.</li>
        <li>Ne odgovoriš li u roku od mjesec dana, pristanak se smatra danim.</li>
        <li>Ugovorena zabrana podnajma isključuje to pravilo.</li>
        <li>Na podnajam dijela stana u kojem najmoprimac stanuje pristanak se uopće ne odnosi.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="lhuta">Mjesec dana šutnje znači pristanak</H2>
      <P>
        <Zakon>§ 2275</Zakon> st. 2 kratak je i za najmodavca ima neugodan ishod: zahtjev za davanje
        pristanka i sam pristanak zahtijevaju pisani oblik, a ne očituje li se najmodavac o zahtjevu
        u roku od mjesec dana, <strong>pristanak se smatra danim</strong>.
      </P>
      <P>
        Dakle, nije tako da imaš pravo šutjeti. Šutnja je u ovom slučaju pristanak.
      </P>
      <Ramecek druh="priklad">
        <p>
          3. ožujka stigne ti e-mail: „Preselio sam se zbog posla u Brno, stan bih rado do kraja
          najma dao u podnajam kolegi. Molim za pristanak.“ Ne odgovoriš jer to želiš promisliti,
          a onda zaboraviš.<br />
          4. travnja pristanak je dan. Najmoprimac može dati stan u podnajam i ti s tim ništa ne
          možeš — prigovarati mu podnajam bez pristanka više ne možeš.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Rok teče od <strong>dostave</strong> zahtjeva, a ne od trenutka kad ga pročitaš. E-mail
          dostavljen u sandučić koji provjeravaš jednom u dva tjedna pokreće rok jednako.
        </p>
      </Ramecek>

      <H2 id="kdy-nebezi">Kada rok ne teče</H2>
      <Tabulka
        hlavicka={['Situacija', 'Teče li mjesečni rok?']}
        radky={[
          ['Zahtjev za podnajam cijelog stana, bez zabrane u ugovoru', 'da — šutnja = pristanak'],
          ['U ugovoru je ugovorena zabrana podnajma', 'ne — šutnja ne znači pristanak'],
          ['Podnajam dijela stana, najmoprimac ondje stanuje', 'pristanak se uopće ne traži'],
          ['Usmeni zahtjev', 'zakon zahtijeva pisani oblik'],
        ]}
      />
      <P>
        Drugi redak je razlog zbog kojeg se isplati imati zabranu podnajma u ugovoru — čak i ako znaš
        da ćeš pristanak vjerojatno dati. Nije stvar u tome da onemogućiš podnajam, nego da o njemu
        odlučuje tvoje očitovanje, a ne kalendar.
      </P>
      <P>
        Treći redak podsjeća na ono što zabrana nikad neće pokriti: podnajam dijela stana u kojem
        najmoprimac sam trajno stanuje omogućuje mu izravno <Zakon>§ 2274</Zakon>. Razlike između
        tih dviju situacija razlaže <OdkazClanek slug="podnajem">članak o podnajmu</OdkazClanek>.
      </P>

      <H2 id="odmitnout">Kako odbiti pristanak</H2>
      <P>
        Zakon ti ne nalaže da odbijanje obrazložiš. Dovoljno je očitovati se u roku, i to pisanim
        putem. Praktično se obrazloženje ipak isplati — smanjuje vjerojatnost da će najmoprimac to
        svejedno učiniti.
      </P>
      <Ramecek druh="vzor">
        <p>
          „U vezi s Vašim zahtjevom od 3. ožujka 2026. za pristanak na davanje stana u podnajam
          priopćujem da pristanak ne dajem. Ugovor o najmu sklopljen je s obzirom na Vašu osobu
          i ne predviđa prepuštanje stana trećoj osobi. Upozoravam da je davanje stana u podnajam
          bez pristanka najmodavca prema § 2276 Građanskog zakonika teška povreda obveze
          najmoprimca.“
        </p>
      </Ramecek>
      <P>
        Pošalji to tako da možeš dokazati dostavu. Kod e-maila spremi poslanu poruku, a pismo šalji
        preporučeno.
      </P>

      <H2 id="podminky">Pristanak uz uvjete</H2>
      <P>
        Između „da“ i „ne“ postoji treća mogućnost koju ljudi ne koriste: pristanak za konkretnu osobu
        i pod konkretnim uvjetima. To je u pravilu razumnije od odbijanja — najmoprimac koji se odselio
        stan će ionako nekako koristiti.
      </P>
      <Ramecek druh="vzor">
        <p>
          „Dajem pristanak na davanje stana u podnajam gospodinu Janu Nováku, rođenom …, i to na
          razdoblje do završetka najma. Pristanak se odnosi isključivo na navedenu osobu; podnajam
          drugoj osobi zahtijeva novi pristanak. Najmoprimac ostaje odgovoran najmodavcu za ispunjenje
          svih obveza iz ugovora o najmu, uključujući plaćanje najamnine i naknadu štete. Najmoprimac
          će najmodavcu dostaviti presliku ugovora o podnajmu u roku od 14 dana od njegova sklapanja.“
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>Konkretna osoba.</strong> Općeniti pristanak „na podnajam“ oduzima ti kontrolu nad
          time tko će se u stanu izmjenjivati.
        </Polozka>
        <Polozka>
          <strong>Ograničenje na trajanje najma.</strong> Podnajam ionako
          prema <Zakon>§ 2277</Zakon> završava s najmom, ali napisano je jasnije — osobito za
          podnajmoprimca koji će ugovor vidjeti.
        </Polozka>
        <Polozka>
          <strong>Dostava ugovora o podnajmu.</strong> Znat ćeš za koliko se u tvom stanu stanuje
          i tko je ondje.
        </Polozka>
      </Seznam>

      <H2 id="co-dal">Na što paziti kod podnajma</H2>
      <Seznam>
        <Polozka>
          <strong>Predujmovi za usluge.</strong> Ako se promijeni broj osoba, prestaju odgovarati. Vodu
          i otpad<OdkazHeslo slug="rozuctovani"> raspodjeljuješ</OdkazHeslo> prema broju osoba, a dug
          se teže naplaćuje nego viši predujam.
        </Polozka>
        <Polozka>
          <strong>Jamčevina pokriva dug najmoprimca.</strong> Podnajmoprimac ti pravno ne duguje ništa —
          duguje najmoprimcu. Iz <OdkazClanek slug="jistota-kauce">jamčevine</OdkazClanek> dakle
          odbijaš ono što duguje najmoprimac, uključujući štetu koju je prouzročio podnajmoprimac.
        </Polozka>
        <Polozka>
          <strong>S podnajmoprimcem ne postupaj kao s najmoprimcem.</strong> Ne primaj od njega uplate
          izravno i ne dogovaraj s njim uvjete korištenja. Iz toga bi mogao nastati dojam da je među
          vama nastao najamni odnos.
        </Polozka>
        <Polozka>
          <strong>Kratkoročni smještaj nije podnajam.</strong> To je usluga smještaja s drugim
          obvezama i u ugovoru o najmu isključuje se zasebno —
          vidi <OdkazClanek slug="kratkodoby-pronajem">članak o kratkoročnom najmu</OdkazClanek>.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Pristanak na podnajam i ugovor o podnajmu spremi uz ugovor o najmu u Housiu. Za dvije godine,
          kad se bude rješavalo tko je u stanu zapravo stanovao i od kada, to će biti jedino mjesto gdje
          ćeš to naći.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7. listopada 2026." zdroje={META.zdroje} />
    </>
  )
}
