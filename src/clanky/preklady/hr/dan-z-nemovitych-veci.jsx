import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dan-z-nemovitych-veci',
  nadpis: 'Porez na nekretnine za iznajmljeni stan u Češkoj: kada prijava i koliko platiti',
  perex: 'Prijavu podnosiš samo nakon promjene, 2027. do 1. veljače. Platiti moraš do 31. svibnja, a viši porez u dvije rate. Kako se računa porez na stan, zašto ga od 2024. plaćaš gotovo dvostruko i zašto ga ne možeš staviti najmoprimcu u obračun.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kdo', nadpis: 'Tko plaća porez i prema kojem stanju' },
    { id: 'priznani', nadpis: 'Kada podnijeti prijavu, a kada ne' },
    { id: 'terminy', nadpis: 'Rokovi u 2027.' },
    { id: 'vypocet', nadpis: 'Kako se računa porez na stan' },
    { id: 'zmeny', nadpis: 'Što se promijenilo od 2024. i što očekivati 2027.' },
    { id: 'najemnik', nadpis: 'Porez i najmoprimac' },
    { id: 'vydaj', nadpis: 'Porez kao izdatak u prijavi poreza na dohodak' },
  ],
  faq: [
    {
      otazka: 'Moram li svake godine podnositi prijavu poreza na nekretnine?',
      odpoved: 'Ne. Prijavu podnosiš samo kad se promijene okolnosti bitne za porez, tipično kad stan kupiš, prodaš ili ga dobiješ darom ili nasljedstvom. Kad se mijenja samo stopa, koeficijent općine ili inflacijski koeficijent, prijava se ne podnosi i ured porez preračuna sam.',
    },
    {
      otazka: 'Do kada podnijeti prijavu poreza na nekretnine za 2027.?',
      odpoved: 'Zakonski rok je 31. siječnja. Godine 2027. 31. siječnja pada u nedjelju, pa se prema § 33 st. 4 Zakona o poreznom postupku rok pomiče na najbliži radni dan, dakle na ponedjeljak 1. veljače 2027.',
    },
    {
      otazka: 'Kada dospijeva porez na nekretnine za 2027.?',
      odpoved: 'Kad godišnji porez ne prelazi 5.000 CZK, plaćaš ga odjednom do 31. svibnja 2027. Viši porez dospijeva u dvije jednake rate do 31. svibnja i do 30. studenoga 2027., ali ga možeš platiti i cijelog odjednom u svibnju.',
    },
    {
      otazka: 'Mogu li porez na nekretnine prefakturirati najmoprimcu?',
      odpoved: 'Ne kao uslugu. Porez nije usluga povezana s korištenjem stana, ne ide u predujmove ni u obračun, a porezni obveznik je uvijek vlasnik. Možeš ga samo uključiti u visinu najamnine. Tada je to ipak najamnina, koju oporezuješ i čije povećanje ima vlastita pravila.',
    },
    {
      otazka: 'Je li porez na nekretnine porezno priznat izdatak kod najma?',
      odpoved: 'Da, ako kod prihoda od najma odbijaš stvarne izdatke. Plaćeni porez za iznajmljeni stan uključiš među izdatke. Kad koristiš paušalne izdatke od 30 %, porez je već uključen u paušal i ne odbijaš ga posebno.',
    },
    {
      otazka: 'Prodao sam stan tijekom godine. Tko plaća porez za tu godinu?',
      odpoved: 'Ti. Porez se utvrđuje prema stanju na dan 1. siječnja, pa tko je bio vlasnik na taj dan, plaća porez za cijelu godinu. Kupac plaća tek od sljedeće godine i do 31. siječnja podnosi prijavu.',
    },
  ],
  zdroje: [
    'Zakon br. 338/1992 Zb., o porezu na nekretnine, § 8, § 10, § 11, § 11f, § 12, § 13a, § 13b i § 15',
    '§ 33 st. 4 Zakona br. 280/2009 Zb., Zakon o poreznom postupku (daňový řád)',
    'Zakon br. 349/2023 Zb. (konsolidacijski paket)',
    'Ministarstvo financija: inflacijski koeficijent za 2027. (srpanj 2026.)',
  ],
}

export default function DanZNemovitychVeci() {
  return (
    <>
      <Perex>
        Porez na nekretnine najmanji je porez koji kao najmodavac plaćaš i možda se baš
        zato na njega zaboravlja. Prijava se podnosi samo jednom, zatim godinama ništa, a kad se zatim
        pojavi novi stan ili prodaja, nitko se ne sjeća kako to funkcionira. Od 2024. uz to
        porez više nije zanemariv. Kod stana u velikom gradu to su danas slobodno stotine do koje
        tisuće kruna godišnje za svaki stan.
      </Perex>

      <Shrnuti>
        <li>Plaća ga vlasnik prema stanju na dan 1. siječnja, čak i kad stan iznajmljuje.</li>
        <li>Prijava samo nakon promjene: kupnja, prodaja, dar, nasljedstvo. Za 2027. do 1. veljače 2027.</li>
        <li>Dospijeće do 31. 5. 2027., porez iznad 5.000 CZK u dvije rate (31. 5. i 30. 11.).</li>
        <li>Inflacijski koeficijent za 2027. i dalje je 1,0. Visinu ipak mijenjaju općine mjesnim koeficijentima.</li>
        <li>Najmoprimcu ga ne obračunavaš kao uslugu. Kod stvarnih izdataka odbijaš ga od poreza na dohodak.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Tko plaća porez i prema kojem stanju</H2>
      <P>
        Porezni obveznik poreza na zgrade i jedinice je <strong>vlasnik</strong> (<Zakon>§ 8 Zakona
        br. 338/1992 Zb.</Zakon>). To što stan iznajmljuješ na tome ništa ne mijenja. Porezni ured (finanční úřad) zanimaš
        ti, a ne najmoprimac.
      </P>
      <P>
        Porez se utvrđuje <strong>prema stanju na dan 1. siječnja</strong> dane godine (<Zakon>§ 13b</Zakon>).
        Iz toga proizlaze dvije stvari koje najmodavce često iznenade:
      </P>
      <Seznam>
        <Polozka>
          Kad stan prodaš u ožujku, porez <strong>za cijelu godinu</strong> plaćaš ti. Kupac počinje
          plaćati tek od sljedeće godine. Ponekad se to izravnava u kupoprodajnom ugovoru, ali po zakonu ne.
        </Polozka>
        <Polozka>
          Kad stan kupiš tijekom godine, za tu godinu porez ne plaćaš. Prijavu podnosiš tek do kraja
          siječnja sljedeće godine.
        </Polozka>
      </Seznam>
      <P>
        Tko je vlasnik, odlučuje katastar. Kod kupnje dakle upis{' '}
        <OdkazHeslo slug="vklad-do-katastru">uknjižbe u katastar (vklad do katastru)</OdkazHeslo>, a ne potpis kupoprodajnog
        ugovora. Detaljnije je pojam <OdkazHeslo slug="dan-z-nemovitych-veci">porez na nekretnine
        (daň z nemovitých věcí)</OdkazHeslo> u enciklopediji.
      </P>

      <H2 id="priznani">Kada podnijeti prijavu, a kada ne</H2>
      <P>
        Prijava se podnosi <strong>samo kad se nešto promijeni</strong>. Čim je jednom podneseš,
        porez se sljedećih godina utvrđuje u visini posljednjeg poznatog poreza i ne moraš raditi ništa osim
        plaćanja (<Zakon>§ 13a</Zakon>).
      </P>
      <Tabulka
        hlavicka={['Situacija', 'Podnijeti prijavu?']}
        radky={[
          ['Kupio si stan (uknjižba upisana 2026.)', 'da, do 1. 2. 2027.'],
          ['Prodao si stan, a u kraju ti ostaju druge nekretnine', 'da, ako se mijenja porez — provjeri u svom poreznom uredu'],
          ['Dobio si stan darom ili ga naslijedio', 'da, do 31. siječnja godine nakon stjecanja'],
          ['Općina je promijenila mjesni koeficijent', 'ne, ured porez preračuna sam'],
          ['Promijenila se stopa u zakonu ili inflacijski koeficijent', 'ne'],
          ['Ništa se nije promijenilo', 'ne'],
        ]}
      />
      <P>
        Kad se na istom području poreznog ureda promijeni samo nešto, podnosiš{' '}
        <strong>djelomičnu prijavu</strong> samo za promijenjeni dio, a ne sve ponovno. Prijavu podnosiš
        na obrascu na papiru ili elektronički preko portala Moje daně.
      </P>
      <Ramecek druh="pozor">
        <p>
          <strong>Kupnja na prijelazu godine.</strong> Kad si prijedlog za uknjižbu podnio u prosincu, a
          katastar ju je upisao tek u siječnju, vrijedi poseban rok: prijavu podnosiš do kraja trećeg
          mjeseca nakon mjeseca u kojem je uknjižba upisana (<Zakon>§ 13a st. 11</Zakon>). Točne
          uvjete provjeri u svom poreznom uredu.
        </p>
      </Ramecek>
      <P>
        Kod suvlasništva dovoljno je da prijavu podnese jedan od suvlasnika. Ako ipak podnese
        prijavu samo za svoj udio, mora je podnijeti svaki suvlasnik zasebno.
      </P>

      <H2 id="terminy">Rokovi u 2027.</H2>
      <Tabulka
        hlavicka={['Rok', 'Što', 'Zašto baš taj dan']}
        radky={[
          ['1. 2. 2027.', 'prijava za 2027.', 'zakonski 31. siječnja je nedjelja, rok se pomiče na ponedjeljak'],
          ['31. 5. 2027.', 'porez do 5.000 CZK cijeli, viši porez prva polovica', '§ 15 Zakona o porezu na nekretnine'],
          ['30. 11. 2027.', 'druga polovica poreza iznad 5.000 CZK', '§ 15 Zakona o porezu na nekretnine'],
        ]}
      />
      <P>
        Pomak roka proizlazi iz <Zakon>§ 33 st. 4 Zakona o poreznom postupku</Zakon>: kad posljednji dan roka
        padne u subotu, nedjelju ili blagdan, posljednji je dan najbliži sljedeći radni
        dan. Porez iznad 5.000 CZK možeš platiti i cijeli odjednom do 31. svibnja.
      </P>
      <P>
        Obvezu platiti na vrijeme imaš čak i kad ti od poreznog ureda ne stigne nikakva uplatnica. Ostale rokove prijelaza godine, od očitanja mjerila do prijave poreza
        na dohodak, naći ćeš u članku{' '}
        <OdkazClanek slug="uzaverka-roku-pronajimatele">zaključenje godine najmodavca</OdkazClanek>.
      </P>

      <H2 id="vypocet">Kako se računa porez na stan</H2>
      <P>
        Kod stana u osobnom vlasništvu (zakon govori o jedinici) porez se sastoji od pet brojeva:
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Prilagođena podna površina</strong>: podna površina stana puta 1,22 kad
          stanu pripada udio u zemljištu, inače puta 1,20 (<Zakon>§ 10 st. 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Stopa</strong>: za stanove 3,50 CZK po m² (<Zakon>§ 11 st. 1</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Koeficijent prema veličini općine</strong>: od 1,0 u općini do 1.000 stanovnika preko
          3,5 u gradovima iznad 50.000 stanovnika i statutarnim gradovima do 4,5 u Pragu. Općina ga smije
          odlukom povećati za jednu kategoriju, Prag do 5,0 (<Zakon>§ 11 st. 4 i 5</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Mjesni koeficijent</strong>: općina ga može odrediti od 0,5 do 5,0. Kad ga
          ne odredi, iznosi 1,0 (<Zakon>§ 12</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Inflacijski koeficijent</strong>: za 2027. iznosi 1,0 (<Zakon>§ 11f</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Dvosobni stan (2+kk) s podnom površinom od 55 m² i udjelom u zemljištu. Prilagođena površina je
          55 × 1,22 = 67,1 m². Osnovica je 67,1 × 3,50 CZK = 234,85 CZK, a zatim se množi koeficijentima.
        </p>
      </Ramecek>
      <Tabulka
        hlavicka={['Gdje se stan nalazi', 'Koeficijenti', 'Porez godišnje (otprilike)']}
        radky={[
          ['Općina s 8.000 stanovnika, bez mjesnog koeficijenta', '1,6 × 1,0', '376 CZK'],
          ['Statutarni grad, bez mjesnog koeficijenta', '3,5 × 1,0', '822 CZK'],
          ['Prag, bez mjesnog koeficijenta', '4,5 × 1,0', '1.057 CZK'],
          ['Prag, mjesni koeficijent 2,0', '4,5 × 2,0', '2.114 CZK'],
        ]}
      />
      <P>
        To su modelne općine. Koji koeficijent vrijedi u tvojoj, saznat ćeš iz opće obvezujuće odluke
        općine (naći ćeš je u Zbirci pravnih propisa jedinica lokalne samouprave na
        sbirkapp.gov.cz) ili pitaj u poreznom uredu. Kad imaš više stanova, svaki se računa
        zasebno, a porezi se zatim zbrajaju.
      </P>

      <H2 id="zmeny">Što se promijenilo od 2024. i što očekivati 2027.</H2>
      <H3>Konsolidacijski paket: gotovo dvostruko</H3>
      <P>
        Zakon br. 349/2023 Zb., poznat kao konsolidacijski paket, povećao je od 2024. stope poreza
        na nekretnine u prosjeku na 1,8 puta. Kod stanova stopa je porasla s 2 CZK na 3,50 CZK po m².
        Isti stan u Pragu, koji je prije stajao 600 CZK godišnje, tako danas uz iste koeficijente
        stoji preko 1.050 CZK. Naplata poreza između 2023. i 2024. otprilike se udvostručila.
      </P>
      <H3>Inflacijski koeficijent: zasad 1,0</H3>
      <P>
        Paket je uveo i inflacijski koeficijent, koji treba porez automatski podizati prema rastu cijena.
        Računa se iz indeksa potrošačkih cijena za svibanj u odnosu na svibanj 2023., zaokružuje se
        na jedno decimalno mjesto naniže i ne može pasti. Za 2024. po zakonu je iznosio 1,0,
        a Ministarstvo financija u srpnju 2026. objavilo je da <strong>i za 2027. ostaje
        1,0</strong>. Zbog inflacije dakle porez 2027. ne raste. Ali čim kumulirana inflacija od
        svibnja 2023. dosegne 10 %, koeficijent skoči na 1,1 i porez naraste za desetinu odjednom.
      </P>
      <H3>Općine: ovdje se ove godine nešto miče</H3>
      <P>
        O konačnom porezu danas najviše odlučuje općina. Odluke s mjesnim koeficijentima za 2027.
        općine su donosile tijekom 2026., pa je za sljedeću godinu već jasno. Neke općine porez
        povećavaju, druge smanjuju.
        Primjerice Říčany smanjuju koeficijent za stanove s 5,0 na 0,8 uz obrazloženje da ispravljaju pogrešku iz odluke
        za 2026. Promjenu mjesnog koeficijenta ne moraš prijavljivati, ured porez preračuna sam.
        Ipak ga provjeri kad stigne informacija o plaćanju. Tko iznajmljuje u općini koja je koeficijent
        podigla, vidjet će to na prinosu.
      </P>

      <H2 id="najemnik">Porez i najmoprimac</H2>
      <P>
        Često pitanje: mogu li porez napisati najmoprimcu u obračun usluga? <strong>Ne možeš.</strong>{' '}
        Predujmovi i obračun odnose se samo na usluge povezane s korištenjem stana prema Zakonu br. 67/2013
        Zb., dakle grijanje, vodu, dizalo, čišćenje, otpad i slično. Porez na nekretnine među njih
        ne spada, to je obveza vlasnika. Isto vrijedi za pričuvu (fond oprav) zajednice vlasnika (SVJ) ili osiguranje stana.
      </P>
      <P>
        Ono što možeš je <strong>uračunati porez u najamninu</strong>. Kad određuješ{' '}
        <OdkazClanek slug="vyse-najemneho">visinu najamnine</OdkazClanek>, porez je jedan od troškova
        koje najamnina treba pokriti. Ali imaj na umu dvije stvari:
      </P>
      <Seznam>
        <Polozka>
          To je tada jednostavno najamnina. Za nju vrijede{' '}
          <OdkazClanek slug="zvyseni-najmu">pravila za povećanje</OdkazClanek> i ne možeš je
          tijekom ugovora podići samo zato što je općina povećala koeficijent.
        </Polozka>
        <Polozka>
          Kad najmoprimac „plaća porez”, radi se o tvom prihodu od najma i moraš ga cijelog oporezovati.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Općina je povećala mjesni koeficijent i porez na tvoj stan porastao je s 800 na 2.400 CZK godišnje.
          To je 133 CZK mjesečno više. U ugovor koji traje to ne možeš prenijeti, osim ako ti to ne dopušta
          inflacijska klauzula ili zakonski postupak povećanja najamnine. Kod novog ugovora ili produljenja
          to ipak možeš uključiti u najamninu.
        </p>
      </Ramecek>

      <H2 id="vydaj">Porez kao izdatak u prijavi poreza na dohodak</H2>
      <P>
        Porez na nekretnine za iznajmljeni stan izdatak je za ostvarivanje prihoda od najma. Kako se
        odražava u prijavi poreza na dohodak, ovisi o tome koje izdatke odbijaš:
      </P>
      <Seznam>
        <Polozka>
          <strong>Stvarni izdaci:</strong> plaćeni porez uključiš među izdatke zajedno
          s popravcima, osiguranjem, kamatama na hipoteku ili{' '}
          <OdkazHeslo slug="odpis">amortizacijom (odpisy)</OdkazHeslo>. Sačuvaj dokaz o plaćanju.
          Vidi <OdkazHeslo slug="skutecne-vydaje">stvarni izdaci (skutečné výdaje)</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Paušalni izdaci od 30 %:</strong> porez je u paušalu već „skriven” i posebno ga
          ne odbijaš. Vidi <OdkazHeslo slug="vydajovy-pausal">paušalni izdaci (výdajový paušál)</OdkazHeslo>.
        </Polozka>
      </Seznam>
      <P>
        Kod jednog stana porez na nekretnine u prijavi je sitnica. Kod više stanova i kod stvarnih
        izdataka ipak je šteta izgubiti ga. Što se sve može odbiti i kako odlučiti između
        paušala i stvarnih izdataka, nalazi se u članku{' '}
        <OdkazClanek slug="dane-z-pronajmu">porezi na najam</OdkazClanek>. Brzu usporedbu
        izračunat će <OdkazKalkulacka slug="dan-z-pronajmu">kalkulator poreza na najam</OdkazKalkulacka>.
      </P>

      <Ramecek druh="housio">
        <p>
          U Housiu plaćeni porez na nekretnine upisuješ uz stan kao izdatak s kategorijom
          i dokazom. Na kraju godine imaš ga zajedno s ostalim izdacima u izvozu u Excel, koji
          je podloga za prijavu poreza na dohodak.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. prosinca 2026." zdroje={META.zdroje} />
    </>
  )
}
