import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zavady-a-opravy',
  nadpis: 'Najmoprimac prijavljuje kvar u Češkoj: što moraš popraviti, do kada i što plaća on',
  perex: 'Curi bojler, ne radi grijanje, pukla je pločica. Tko organizira popravak, tko ga plaća i koliko brzo moraš reagirati. Što Građanski zakonik kaže o obvezi održavanja, sniženju najamnine, havariji i ulasku u stan te kako sve to dokumentirati.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kdo', nadpis: 'Tko što popravlja' },
    { id: 'oznameni', nadpis: 'Kako i kada najmoprimac mora prijaviti kvar' },
    { id: 'lhuta', nadpis: 'Do kada moraš popraviti' },
    { id: 'nekonas', nadpis: 'Kad ne popraviš: popravak od strane najmoprimca i sniženje' },
    { id: 'havarie', nadpis: 'Havarija i ulazak u stan' },
    { id: 'zavinil', nadpis: 'Kad je kvar prouzročio najmoprimac' },
    { id: 'dokumentace', nadpis: 'Komunikacija i dokumentacija' },
  ],
  faq: [
    {
      otazka: 'Do kada najmodavac mora popraviti kvar u stanu?',
      odpoved: 'Zakon ne određuje fiksni rok. Najmodavac otklanja nedostatak „u primjerenom roku” nakon što mu ga je najmoprimac prijavio. Što je primjereno, ovisi o kvaru: grijanje koje ne radi u siječnju drukčije je od napukle pločice na balkonu.',
    },
    {
      otazka: 'Može li najmoprimac kvar popraviti sam i poslati mi račun?',
      odpoved: 'Da, ako ga najmodavac nakon prijave nije otklonio bez nepotrebnog odgađanja i uredno. Tada nedostatak može otkloniti sam i tražiti naknadu opravdanih troškova ili sniženje najamnine. To ne vrijedi za nebitne nedostatke i za nedostatke koje najmoprimac nije prijavio na vrijeme.',
    },
    {
      otazka: 'Smije li najmoprimac popravak odbiti od najamnine?',
      odpoved: 'Može svoje potraživanje prebiti s najamninom, najviše do iznosa jedne mjesečne najamnine. Potraživanje mora istaknuti u roku od šest mjeseci od trenutka kad je nedostatak utvrdio ili ga je mogao utvrditi, inače mu ga sud na prigovor najmodavca neće priznati.',
    },
    {
      otazka: 'Mogu li kod havarije ući u stan bez najmoprimca?',
      odpoved: 'Zakon kaže da se prethodna obavijest ne traži kad je nužno spriječiti štetu ili prijeti opasnost od odgode. Ipak pokušaj dobiti najmoprimca i u stan idi po mogućnosti sa svjedokom. Kod ozbiljne havarije zovi vatrogasce.',
    },
    {
      otazka: 'Tko plaća popravak koji je prouzročio najmoprimac?',
      odpoved: 'Najmoprimac. Oštećenje za koje odgovara mora otkloniti sam. Ako to ne učini, otklonit će ga najmodavac na trošak najmoprimca. Neplaćeni iznos najmodavac pri prestanku najma može prebiti s jamčevinom.',
    },
  ],
  zdroje: [
    '§ 2208, § 2210, § 2219, § 2235, § 2257, § 2264 do § 2267 i § 2269 Građanskog zakonika (Zakon br. 89/2012 Zb.)',
    'Uredba vlade br. 308/2015 Zb., u verziji Uredbe br. 493/2025 Zb.',
  ],
}

export default function ZavadyAOpravy() {
  return (
    <>
      <Perex>
        Telefon u subotu navečer: „Curi nam bojler.” Ili e-mail u ponedjeljak: „Ne radi utičnica u kuhinji.”
        Kvarovi idu uz iznajmljivanje i ne mogu se izbjeći. Ali može se unaprijed znati što je tvoja
        briga, a što najmoprimčeva, koliko brzo moraš reagirati i što se dogodi ako ne reagiraš.
      </Perex>

      <Shrnuti>
        <li>Stan i zgradu u stanju prikladnom za korištenje održavaš ti. Najmoprimac plaća samo redovito održavanje i sitne popravke.</li>
        <li>Najmoprimac mora prijaviti kvar: hitan odmah, ostale bez nepotrebnog odgađanja.</li>
        <li>Popraviti moraš u primjerenom roku. Ako to ne učiniš, najmoprimac može popraviti sam na tvoj račun ili tražiti sniženje.</li>
        <li>Što je najmoprimac razbio, popravlja on, ili to popraviš ti na njegov trošak.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Tko što popravlja</H2>
      <P>
        Pravilo je u <Zakon>§ 2257</Zakon> Građanskog zakonika. Najmodavac tijekom
        najma održava stan i zgradu u stanju prikladnom za korištenje. Najmoprimac obavlja i plaća <strong>samo</strong> redovito
        održavanje i sitne popravke povezane s korištenjem stana. Sve ostalo je tvoje.
      </P>
      <Tabulka
        hlavicka={['Tko', 'Što', 'Primjeri']}
        radky={[
          ['Najmoprimac', 'redovito održavanje', 'bojenje, čišćenje odvoda, zamjena baterije u detektoru dima, čišćenje nape'],
          ['Najmoprimac', 'sitni popravci prema popisu u uredbi', 'kvake, brave, prekidači, utičnice, sifoni, slavine i tuševi'],
          ['Najmoprimac', 'ostali popravci do 1.500 CZK', 'popravak perilice posuđa ili rublja ako stoji do limita'],
          ['Ti', 'sve iznad toga', 'zamjena bojlera, popravak razvoda, radijatori, prozori, popravak iznad 1.500 CZK'],
          ['Ti', 'sitni popravci iznad godišnjeg limita', 'ono što prelazi 150 CZK po m² podne površine godišnje'],
        ]}
      />
      <P>
        Limiti vrijede od 1. 1. 2026. prema Uredbi vlade br. 308/2015 Zb. u verziji novele
        br. 493/2025 Zb. Što je točno sitni popravak, kako se računa godišnji limit i zašto radijatori
        nikad ne idu na najmoprimca, razlažemo u članku
        o <OdkazClanek slug="drobne-opravy">sitnim popravcima</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Ugovorom više na najmoprimca ne prebaciš. Odredbe koje skraćuju prava najmoprimca
          stana ne uzimaju se u obzir (<Zakon>§ 2235 st. 1</Zakon>). Rečenica „najmoprimac plaća sve popravke”
          dakle ne vrijedi i popravke iznad zakonskog okvira i dalje plaćaš ti.
        </p>
      </Ramecek>

      <H2 id="oznameni">Kako i kada najmoprimac mora prijaviti kvar</H2>
      <P>
        Obvezu prijavljivati kvarove najmoprimac ima po zakonu (<Zakon>§ 2264 st. 1</Zakon>):
      </P>
      <Seznam>
        <Polozka>
          oštećenje ili nedostatak koji treba otkloniti bez odgode prijavljuje <strong>odmah</strong>.
          Tipično curi voda, istječe plin, iskri struja,
        </Polozka>
        <Polozka>
          drugi nedostatak koji priječi uobičajeno stanovanje prijavljuje <strong>bez nepotrebnog odgađanja</strong>.
        </Polozka>
      </Seznam>
      <P>
        Kod hitnog nedostatka najmoprimac uz to mora napraviti ono što se od njega razumno može očekivati da ne nastane
        daljnja šteta: zatvoriti vodu, isključiti osigurač. Svrhovito utrošene troškove mu nadoknađuješ, osim ako
        kvar nije prouzročio sam (<Zakon>§ 2264 st. 2</Zakon>).
      </P>
      <P>
        Kasna prijava ima za najmoprimca posljedice. Tko nedostatak ne prijavi bez nepotrebnog odgađanja
        nakon što ga je uz dužnu pažnju mogao utvrditi, nema pravo na naknadu troškova. A kad ga zatim
        popravi sam, nema pravo ni na sniženje najamnine (<Zakon>§ 2265 st. 3</Zakon>).
      </P>
      <P>
        Zakon ne propisuje u kojem se obliku nedostatak mora prijaviti. U ugovor zato upiši kamo
        i kako: e-mail s fotografijom za obične kvarove, telefon za havarije. Zahvaljujući tome može se kasnije
        dokazati kada si za kvar saznao.
      </P>

      <H2 id="lhuta">Do kada moraš popraviti</H2>
      <P>
        Najmodavac otklanja oštećenje ili nedostatak „u primjerenom roku” nakon što mu ga je najmoprimac
        prijavio (<Zakon>§ 2265 st. 1</Zakon>). Fiksni rok u danima zakon ne daje. Primjerenost
        se procjenjuje prema tome koliko kvar ograničava stanovanje i koliko se brzo razumno može popraviti.
      </P>
      <Tabulka
        hlavicka={['Kvar', 'Razumna reakcija']}
        radky={[
          ['Curenje vode, plina, struja ne radi u cijelom stanu', 'odmah, još isti dan'],
          ['Ne radi grijanje ili topla voda zimi', 'u roku od nekoliko dana, ne tjedana'],
          ['Pokvaren hladnjak, perilica rublja, štednjak ne radi', 'u roku od nekoliko dana do par tjedana'],
          ['Estetski nedostatak, napukla pločica, prozor koji zapinje', 'slobodno u roku od nekoliko tjedana, uz dogovor'],
        ]}
      />
      <P>
        Tablica je praktična smjernica, a ne zakonska norma. Kad majstor nema termin ili se čeka
        na dio, javi to najmoprimcu. Primjerenost ocjenjuje sud prema okolnostima, a dokazani trud
        za brz popravak ide tebi u prilog.
      </P>
      <H3>Nužne popravke najmoprimac mora trpjeti</H3>
      <P>
        Popravak koji se ne može odgoditi za vrijeme nakon prestanka najma najmoprimac mora trpjeti, čak i kad mu
        stvara teškoće (<Zakon>§ 2210 st. 1</Zakon>). Ako ipak traje nerazmjerno dugo ili
        otežava korištenje iznad uobičajene mjere, najmoprimac ima pravo na sniženje najamnine prema trajanju
        i opsegu popravka (<Zakon>§ 2210 st. 2</Zakon>). Zamjena kupaonice na tri tjedna tako bez
        sniženja obično ne prolazi.
      </P>

      <H2 id="nekonas">Kad ne popraviš: popravak od strane najmoprimca i sniženje</H2>
      <P>
        Ako nedostatak ne otkloniš bez nepotrebnog odgađanja i uredno, najmoprimac ga može otkloniti sam
        i tražiti naknadu opravdanih troškova, odnosno sniženje najamnine. To ne vrijedi kad nedostatak
        nije bitan (<Zakon>§ 2265 st. 2</Zakon>).
      </P>
      <Seznam>
        <Polozka>
          <strong>Prijeboj s najamninom.</strong> Što najmoprimac od tebe traži, može prebiti
          s najamninom, najviše do iznosa najamnine za jedan mjesec (<Zakon>§ 2208 st. 2</Zakon>).
          Ne očekuj dakle da ti nakon neriješenog kvara stigne cijela najamnina.
        </Polozka>
        <Polozka>
          <strong>Rok od šest mjeseci.</strong> Potraživanje najmoprimac mora istaknuti u roku od šest mjeseci od
          trenutka kad je nedostatak utvrdio ili ga je mogao utvrditi. Kad ga istakne kasnije, a ti prigovoriš,
          sud mu ga neće priznati (<Zakon>§ 2208 st. 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Otkaz bez otkaznog roka.</strong> Kad nedostatak ne otkloniš ni u naknadnom roku,
          najmoprimac ga nije prouzročio i radi se o grubom kršenju tvojih obveza, može otkazati najam bez
          otkaznog roka (<Zakon>§ 2266</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Najmoprimac u studenom prijavi da ne radi bojler. Ti to dva tjedna odgađaš. Najmoprimac
          pozove vodoinstalatera, popravak stoji 4.800 CZK, a od najamnine od 15.000 CZK plati samo 10.200 CZK
          uz objašnjenje da je popravak prebio. Popravak je iznad 1.500 CZK, a bojler nije sitni
          popravak prema popisu, pa ide na tebe. Najmoprimac je prijavio na vrijeme, a ti nisi reagirao. Prijeboj
          je u redu i spor bi najvjerojatnije izgubio.
        </p>
      </Ramecek>
      <P>
        Sniženje najamnine nema u zakonu fiksni postotak. Odlučuje koliko i koliko dugo nedostatak
        ograničava stanovanje. Najjeftinije je dogovoriti ga sam i imati dogovor pisano, primjerice
        u e-mailu.
      </P>

      <H2 id="havarie">Havarija i ulazak u stan</H2>
      <P>
        Inače pregled ili popravak moraš najmoprimcu najaviti unaprijed u primjerenom roku. Tada ti
        u nužnom opsegu mora omogućiti pregled i pristup radi popravka ili održavanja
        (<Zakon>§ 2219 st. 1</Zakon>). Prethodna obavijest ne traži se kad je nužno
        spriječiti štetu ili prijeti opasnost od odgode. Ako popravci najmoprimcu stvore
        više od nebitnih teškoća, ima pravo na sniženje (<Zakon>§ 2219 st. 2</Zakon>).
      </P>
      <Seznam cislovany>
        <Polozka>Zovi najmoprimca. Iako obavijest nije potrebna, njegova prisutnost najsigurnija je za obje strane.</Polozka>
        <Polozka>Ako ga ne možeš dobiti, a iz stana curi voda ili se osjeti plin, zovi vatrogasce ili dežurnu službu dobavljača.</Polozka>
        <Polozka>Kad u stan ideš sam, povedi svjedoka, primjerice susjeda, i samo u nužnom opsegu.</Polozka>
        <Polozka>Sve fotografiraj i najmoprimcu odmah napiši što se dogodilo, kada si bio u stanu i što si napravio.</Polozka>
      </Seznam>
      <P>
        Izvan havarije u stan bez pristanka najmoprimca ne ulazi, čak ni kad imaš ključeve. Stan je tijekom
        najma njegov dom. Pomaže i <Zakon>§ 2269</Zakon>: kad najmoprimac treba biti odsutan dulje od
        dva mjeseca, a stan će biti teško dostupan, mora ti to javiti i odrediti osobu koja će u nužnom
        slučaju osigurati ulazak. Ako nikoga ne odredi, ta je osoba najmodavac.
      </P>
      <P>
        Kod havarije isplati se pogledati u <OdkazHeslo slug="pojisteni-nemovitosti">osiguranje
        nekretnine (pojištění nemovitosti)</OdkazHeslo>. Poplavu kod susjeda ili puknutu cijev često pokriva, ali osiguravatelj
        će tražiti fotografije i brzu prijavu.
      </P>

      <H2 id="zavinil">Kad je kvar prouzročio najmoprimac</H2>
      <P>
        Razbijen umivaonik nakon pada bočice, progorena rupa u kuhinjskoj radnoj ploči, odvod začepljen masnoćom. To nisu
        nedostaci koje moraš popraviti ti. Oštećenje za koje odgovara najmoprimac mora otkloniti on. Ako
        to ne učini, otklonit ćeš ga ti na njegov trošak (<Zakon>§ 2267</Zakon>).
      </P>
      <Seznam>
        <Polozka>Najprije najmoprimca pisano pozovi da oštećenje otkloni i daj mu razuman rok.</Polozka>
        <Polozka>Kad ne reagira, daj napraviti popravak i pošalji mu račun s pozivom na plaćanje.</Polozka>
        <Polozka>
          Što ne plati, možeš pri prestanku najma prebiti
          s <OdkazHeslo slug="jistota">jamčevinom (jistota)</OdkazHeslo>. Više u članku
          o <OdkazClanek slug="jistota-kauce">jamčevini i njezinu vraćanju</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Pazi na razliku između oštećenja i <OdkazHeslo slug="bezne-opotrebeni">uobičajenog trošenja (běžné opotřebení)</OdkazHeslo>.
        Ako perilica rublja nakon deset godina prestane raditi, najmoprimac nije kriv i novu kupuješ ti. Tko je
        kriv za kvar, u sporu se dokazuje. Bez fotografija stanja stana pri useljenju to je tvrdnja protiv tvrdnje.
      </P>

      <H2 id="dokumentace">Komunikacija i dokumentacija</H2>
      <P>
        Većina sporova oko popravaka ne nastaje zbog novca, nego zato što strane drukčije pamte
        tko je što i kada rekao. Nekoliko navika koje će ti uštedjeti živce:
      </P>
      <Seznam>
        <Polozka>
          <strong>Odgovori odmah, čak i kad još nemaš rješenje.</strong> „Hvala, primio sam, sutra zovem
          vodoinstalatera” dokaz je da djeluješ.
        </Polozka>
        <Polozka>
          <strong>Termine dogovaraj pisano.</strong> SMS ili e-mail s datumom i vremenom dolaska
          majstora ispunjava prethodnu obavijest prema § 2219.
        </Polozka>
        <Polozka>
          <strong>Čuvaj račune i fotografije prije i poslije popravka.</strong> Dobro dođu u sporu oko jamčevine
          i kod poreza, jer su popravci koje plaćaš ti kod odbijanja stvarnih izdataka porezno
          priznati. Više u članku o <OdkazClanek slug="dane-z-pronajmu">porezima na najam</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Kod sitnih popravaka prati godišnji limit.</strong> Kad najmoprimac plaća treći sitni
          popravak u godini, trebaš znati koliko je već platio.
        </Polozka>
        <Polozka>
          <strong>Kvar koji se ponavlja rješavaj u korijenu.</strong> Treći popravak istog bojlera u godini
          znak je za zamjenu, a ne za još jedan popravak.
        </Polozka>
      </Seznam>
      <P>
        Postupak prijave nedostataka, pristup stanu i sitne popravke stavi u ugovor. Što još
        u njemu ne smije nedostajati, naći ćeš u članku o <OdkazClanek slug="najemni-smlouva">ugovoru o najmu</OdkazClanek>.
        Posebno poglavlje kvarova je plijesan, kojoj se posvećujemo
        u članku <OdkazClanek slug="plisen-v-byte">Plijesan u iznajmljenom stanu</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          U Housiu uz svaki stan bilježiš izdatke s računom i kategorijom, pa znaš koliko
          su te koštali popravci. Uz nekretninu spremaš dokumente i bilješke sa zadacima, primjerice „naručiti
          dimnjačara”, a u kartici tehničkih pregleda vidiš kada je potrebna sljedeća kontrola.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. prosinca 2026." zdroje={META.zdroje} />
    </>
  )
}
