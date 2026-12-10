import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'povinne-revize',
  nadpis: 'Obvezni pregledi u iznajmljenom stanu u Češkoj: struja, plin i dimnjak',
  perex: 'Koje se provjere moraju obaviti, koliko često, tko ih plaća i što se događa kad papir nedostaje, a dođe do štete. S intervalima i onim što staviti u ugovor.',
  tema: 'provoz',
  datum: '2026-10-05',
  upraveno: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co', nadpis: 'Što se u stanu zapravo pregledava' },
    { id: 'lhuty', nadpis: 'Intervali koje trebaš znati' },
    { id: 'kdo', nadpis: 'Tko osigurava pregled i tko ga plaća' },
    { id: 'smlouva', nadpis: 'Što o pregledima napisati u ugovor' },
    { id: 'skoda', nadpis: 'Što se događa kad papir nedostaje, a nastane šteta' },
    { id: 'evidence', nadpis: 'Kako to pratiti da ništa ne istekne' },
  ],
  faq: [
    {
      otazka: 'Mora li iznajmljeni stan imati pregled električne instalacije?',
      odpoved: 'Redoviti pregled električne instalacije kod stanova u pravilu se obavlja jednom u pet godina. Odgovornost snosi vlasnik; za zajedničke instalacije u zgradi brine zajednica vlasnika, a za instalacije u stanu vlasnik jedinice.',
    },
    {
      otazka: 'Koliko se često provjerava plin?',
      odpoved: 'Kod plinske instalacije i plinskih trošila provjera se obavlja jednom godišnje, a pogonski pregled jednom u tri godine. To vrijedi i za stan koji iznajmljuješ.',
    },
    {
      otazka: 'Može li pregled platiti najmoprimac?',
      odpoved: 'Trošak pregleda uređaja koji je dio stana u pravilu snosi vlasnik — to nije sitni popravak ni uobičajeno održavanje. Prijenos troška na najmoprimca može se ugovoriti samo u granicama zakona, a kod pregleda je to obično sporno.',
    },
    {
      otazka: 'Što ako me najmoprimac zbog pregleda ne pusti u stan?',
      odpoved: 'Najmoprimac mora omogućiti razgledavanje stana i pristup uređajima ako ga najmodavac na to unaprijed upozori u primjerenom roku. Ponovljeno odbijanje povreda je obveza najmoprimca.',
    },
    {
      otazka: 'Koliko dugo čuvati izvješća o pregledu?',
      odpoved: 'Najmanje do sljedećeg pregleda, a praktično i dulje — kod štete se dokazuje i nekoliko godina unatrag. Digitalna arhiva ništa ne košta, a papir se izgubi.',
    },
  ],
  zdroje: ['Uredba Vlade br. 190/2022 Zb. i br. 191/2022 Zb.', 'Uredba Vlade br. 34/2016 Zb.'],
}

export default function PovinneRevize() {
  return (
    <>
      <Perex>
        Pregledi (revize) su tiha obveza. Nikome nisu bitni dok se ništa ne dogodi — a u trenutku kad
        izgori utičnica ili procuri plin, izvješće o pregledu (revizní zpráva) prvi je papir koji žele
        vidjeti i osiguravajuće društvo i vatrogasci. Ovaj vodič govori što se pregledava, koliko često
        i tko to plaća.
      </Perex>

      <Shrnuti>
        <li>Električna instalacija u pravilu jednom u pet godina, plin svake godine provjera i jednom u tri godine pregled.</li>
        <li>Odgovornost snosi vlasnik, čak i kad uređaj koristi najmoprimac.</li>
        <li>Najmoprimac mora omogućiti pristup ako ga unaprijed upozoriš u primjerenom roku.</li>
        <li>Bez izvješća o pregledu nakon štete teško je dokazati da je uređaj bio ispravan.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">Što se u stanu zapravo pregledava</H2>
      <P>
        Pod pojam <OdkazHeslo slug="revize">pregleda</OdkazHeslo> spada nekoliko različitih provjera
        koje imaju vlastite propise i rokove. Kod običnog stana riječ je uglavnom o ovome:
      </P>
      <Seznam>
        <Polozka><strong>Električna instalacija</strong> — razvod u stanu, utičnice, osigurači, eventualno električni štednjak ili bojler.</Polozka>
        <Polozka><strong>Plinski uređaji</strong> — plinska instalacija i trošila: kotao, protočni bojler, plinski štednjak.</Polozka>
        <Polozka><strong>Dimovodni put</strong> — dimnjak ili dimovodna cijev kod svakog trošila koje negdje odvodi dimne plinove.</Polozka>
        <Polozka><strong>Gromobran</strong> i <strong>dizalo</strong> — to je već stvar zgrade, dakle zajednice vlasnika.</Polozka>
      </Seznam>
      <P>
        Granica između „stana“ i „zgrade“ pritom je ono što u praksi stvara najviše zbrke. Zajedničke
        instalacije i uređaje zgrade prati <OdkazHeslo slug="svj">zajednica vlasnika</OdkazHeslo> (společenství
        vlastníků), a ono što je unutar stana stvar je vlasnika jedinice — dakle tebe.
      </P>

      <H2 id="lhuty">Intervali koje trebaš znati</H2>
      <Tabulka
        hlavicka={['Uređaj', 'Koliko često', 'Tko to u pravilu rješava']}
        radky={[
          ['Električna instalacija u stanu', 'pregled jednom u 5 godina', 'vlasnik jedinice'],
          ['Plinska trošila i instalacija', 'provjera 1× godišnje, pregled 1× u 3 godine', 'vlasnik jedinice'],
          ['Dimovodni put', 'provjera u pravilu 1× godišnje', 'vlasnik jedinice'],
          ['Gromobran', 'prema vrsti objekta, obično 2 do 4 godine', 'zajednica vlasnika'],
          ['Dizalo', 'redovito prema normi', 'zajednica vlasnika'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Rokovi se razlikuju prema vrsti uređaja, gorivu i starosti objekta, a propisi su se posljednjih
          godina mijenjali. Brojke u tablici uobičajene su za običan stan — za konkretan uređaj mjerodavni
          su ovlašteni serviser i propis koji se na njega odnosi, a ne ova tablica.
        </p>
      </Ramecek>

      <H2 id="kdo">Tko osigurava pregled i tko ga plaća</H2>
      <P>
        Odgovornost za stanje uređaja snosi vlasnik, čak i kad ga svakodnevno koristi netko drugi.
        Najmoprimac je dužan prijaviti kvar i omogućiti njegovo otklanjanje; nije dužan tražiti
        ovlaštenog servisera.
      </P>
      <P>
        Trošak pregleda nije sitni popravak ni uobičajeno održavanje — njih plaća najmoprimac prema
        Uredbi Vlade br. 308/2015 Zb. (od 1. siječnja 2026. s ograničenjima od 1.500 CZK po popravku i 150 CZK po m² godišnje). Pregled prelazi taj okvir, pa ga plaća vlasnik. Iznimka je obično
        uređaj koji je najmoprimac sam nabavio u stan.
      </P>
      <Ramecek druh="priklad">
        <p>
          Plinski kotao u stanu je tvoj: godišnju provjeru i trogodišnji pregled plaćaš ti. Najmoprimac je
          u stan donio vlastiti plinski roštilj za balkon — to je njegova stvar i tvoja odgovornost do
          njega ne seže.
        </p>
      </Ramecek>

      <H2 id="smlouva">Što o pregledima napisati u ugovor</H2>
      <P>
        Ne mora to biti odlomak na pola stranice. Dovoljne su tri rečenice koje sprječavaju natezanje:
      </P>
      <Ramecek druh="vzor">
        <p>
          „Najmodavac o svom trošku osigurava redovite preglede i provjere tehničkih uređaja koji su dio
          stana. Najmoprimac se obvezuje omogućiti pristup u stan radi obavljanja pregleda, provjere ili
          očitanja, ako mu to bude najavljeno najmanje pet dana unaprijed. Najmoprimac je dužan bez
          nepotrebnog odgađanja obavijestiti najmodavca o kvaru na tehničkom uređaju stana.“
        </p>
      </Ramecek>
      <P>
        Pristup stanu pritom je ono zbog čega pregled najčešće ne uspije. Zakon najmoprimcu nalaže da
        omogući razgledavanje i pristup uređajima ako ga na to unaprijed upozoriš u primjerenom roku —
        ali konkretan rok u ugovoru uštedjet će ti svađu o tome što je primjereno.
      </P>

      <H2 id="skoda">Što se događa kad papir nedostaje, a nastane šteta</H2>
      <Seznam>
        <Polozka>
          <strong>Osiguravajuće društvo</strong> može smanjiti ili odbiti isplatu ako se dokaže da šteta
          ima veze sa zanemarenom obvezom. Izvješće o pregledu htjet će vidjeti.
        </Polozka>
        <Polozka>
          <strong>Odgovornost za štetu</strong> na zdravlju ili imovini trećih osoba ide na vlasnika
          uređaja. Kod požara ili trovanja ugljičnim monoksidom to može biti vrlo skupo.
        </Polozka>
        <Polozka>
          <strong>Dokazivanje</strong> bez izvješća o pregledu gotovo je beznadno. Važeći pregled naprotiv
          pokazuje da si obvezu ispunio.
        </Polozka>
      </Seznam>
      <P>
        Osiguranje iznajmljenog stana ima uz to vlastite zamke — o njima pišem
        u natuknici <OdkazHeslo slug="pojisteni-nemovitosti">osiguranje iznajmljene nekretnine</OdkazHeslo>.
      </P>

      <H2 id="evidence">Kako to pratiti da ništa ne istekne</H2>
      <P>
        Pregledi imaju jedno neugodno svojstvo: sami se podsjete tek time što su istekli. Kod jednog
        stana to se još može pratiti u glavi, kod pet više ne.
      </P>
      <Seznam cislovany>
        <Polozka>Za svaki uređaj zapiši datum posljednjeg pregleda i interval.</Polozka>
        <Polozka>Izračunaj datum sljedećeg i postavi podsjetnik barem dva mjeseca unaprijed — serviseri su često zauzeti.</Polozka>
        <Polozka>Izvješće o pregledu spremi digitalno uz tu konkretnu nekretninu, a ne u e-mail.</Polozka>
        <Polozka>Pri promjeni najmoprimca provjeri neće li neki pregled isteći tijekom novog najma.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio kod svake nekretnine ima karticu Pregledi: vrsta, datum obavljanja, vrijedi do i interval.
          Na ono što se bliži kraju upozori unaprijed, a ono što je već isteklo svijetli crveno. Izvješće
          o pregledu učitaš na isto mjesto, pa ga kod štete ne tražiš u starim e-mailovima.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. prosinca 2026." zdroje={META.zdroje} />
    </>
  )
}
