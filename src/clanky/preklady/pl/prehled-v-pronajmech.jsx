import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'prehled-v-pronajmech',
  nadpis: 'Jak zachować kontrolę nad wynajmem, gdy mieszkań przybywa',
  perex: 'Przy jednym mieszkaniu wystarczy głowa, przy trzech już nie. Co trzeba mieć pod kontrolą, gdzie najczęściej gubi się porządek, jaki minimalny system działa nawet w Excelu i kiedy Excel przestaje wystarczać.',
  tema: 'provoz',
  datum: '2026-10-08',
  minut: 9,
  sekce: [
    { id: 'co-hlidat', nadpis: 'Cztery rzeczy, które musisz mieć pod kontrolą' },
    { id: 'kde-se-ztrati', nadpis: 'Gdzie najczęściej gubi się porządek' },
    { id: 'minimum', nadpis: 'Minimalny system, który działa nawet w Excelu' },
    { id: 'kdy-nestaci', nadpis: 'Kiedy Excel przestaje wystarczać' },
    { id: 'housio', nadpis: 'Jak rozwiązuje to Housio' },
    { id: 'nedela', nadpis: 'Czego Housio nie robi' },
  ],
  faq: [
    {
      otazka: 'Od ilu mieszkań opłaca się aplikacja?',
      odpoved: 'Przełom wypada zwykle między trzecim a piątym mieszkaniem — wtedy przestaje wystarczać pamięć i zaczynają się pomyłki w terminach. Przy jednym mieszkaniu aplikacja to raczej wygoda niż konieczność, przy dziesięciu Excel jest ryzykiem. Decyduje jednak też to, czy wynajmujesz sam, czy z kimś.',
    },
    {
      otazka: 'O czym najczęściej się zapomina?',
      odpoved: 'O końcu umowy najmu na czas oznaczony i o ważności przeglądu instalacji gazowej. Jedno i drugie ma skutki ciągnące się od trzech miesięcy do roku i jedno i drugie wychodzi na jaw dopiero wtedy, gdy jest za późno. Na drugim miejscu jest termin doręczenia rozliczenia usług (vyúčtování služeb) — za jego przekroczenie powstaje roszczenie o karę pięćdziesięciu koron za każdy dzień.',
    },
    {
      otazka: 'Czy wystarczy prowadzić ewidencję w Excelu?',
      odpoved: 'Przy jednym, dwóch mieszkaniach tak, jeśli masz jeden plik i jeden folder na dokumenty. Problem zaczyna się przy kilku mieszkaniach, kilku latach, a przede wszystkim wtedy, gdy pracuje na tym więcej osób — wtedy zaczyna się wersjonowanie i nikt nie wie, który plik jest aktualny.',
    },
    {
      otazka: 'Czy Housio jest darmowe?',
      odpoved: 'Jedna nieruchomość z jednym najemcą jest za darmo bez limitu czasu i bez karty, łącznie z umowami, ubezpieczeniami i wydatkami. Dla większej liczby nieruchomości są płatne plany: Basic obejmuje do 15 nieruchomości, Pro do 25. Aktualne ceny są w cenniku na stronie.',
    },
    {
      otazka: 'Czy dostanę dane z Housio, gdybym odszedł?',
      odpoved: 'Tak, całe portfolio albo pojedynczą nieruchomość wyeksportujesz do Excela — płatności, wydatki, umowy, najemców, ubezpieczenia i przeglądy, każde w osobnym arkuszu. Żadnego okresu wypowiedzenia na dane.',
    },
  ],
  zdroje: ['Własne doświadczenie z prowadzenia Housio i z wynajmu; terminy prawne w tekście odsyłają do odpowiednich artykułów poradnika.'],
}

export default function PrehledVPronajmech() {
  return (
    <>
      <Perex>
        Wynajem jednego mieszkania to hobby. Trzy mieszkania to praca na część etatu, a dziesięć to
        mała firma. Przejścia między tymi etapami nikt nie ogłasza — poznajesz je dopiero po tym, że
        coś ci umknie.
      </Perex>

      <Shrnuti>
        <li>Pilnować trzeba terminów, pieniędzy, dokumentów i stanu mieszkania.</li>
        <li>Najdrożej kosztują zapomniane terminy, a nie niezapłacone czynsze.</li>
        <li>Minimalny system ogarniesz nawet w Excelu — ale musi być jeden.</li>
        <li>Excel wykłada się na wielu latach, wielu mieszkaniach i wielu osobach.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-hlidat">Cztery rzeczy, które musisz mieć pod kontrolą</H2>
      <P>
        Gdziekolwiek to prowadzisz, chodzi zawsze o to samo. Gdy brakuje któregoś z czterech filarów,
        wychodzi to zawsze w najgorszym momencie.
      </P>
      <Tabulka
        hlavicka={['Co', 'Konkretnie', 'Co się stanie, gdy tego nie pilnujesz']}
        radky={[
          ['Terminy', 'koniec umowy, przeglądy, ubezpieczenie, rozliczenie', 'przepadłe terminy, kary, przedłużony najem'],
          ['Pieniądze', 'należności, co wpłynęło, wydatki z dokumentami', 'nie wiesz, czy mieszkanie zarabia, a podatek płacisz od więcej'],
          ['Dokumenty', 'umowa, protokół, faktury, protokoły z przeglądów', 'w sporze i przy kontroli stoisz z pustymi rękami'],
          ['Stan mieszkania', 'zdjęcia przy przekazaniu, stany liczników', 'nie umiesz odróżnić zużycia od szkody'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Najdroższą pozycją w tej tabeli nie są pieniądze, tylko terminy. Niezapłacony czynsz można
          windykować; przegapiony termin przy umowie na czas oznaczony oznacza, że najem trwa dalej,
          a ty czekasz kolejne miesiące.
        </p>
      </Ramecek>

      <H2 id="kde-se-ztrati">Gdzie najczęściej gubi się porządek</H2>
      <Seznam>
        <Polozka>
          <strong>W głowie.</strong> Przy jednym mieszkaniu działa świetnie. Błąd przychodzi w chwili, gdy
          przybędzie drugie — bo mózg pamięta <em>jedną</em> datę końca umowy, nie dwie.
        </Polozka>
        <Polozka>
          <strong>W e-mailu.</strong> Umowa jest w załączniku gdzieś z 2023 roku, protokół zdawczo-odbiorczy
          najemca wysłał przez WhatsApp, a faktura za naprawę leży w zdjęciach. Niczego z tego nie
          znajdziesz, gdy potrzebujesz tego w ciągu godziny.
        </Polozka>
        <Polozka>
          <strong>W wersjach Excela.</strong> Klasyka o nazwie <em>byty_2026_final_opraveno_v3.xlsx</em>.
          Dopóki pracujesz na tym sam i na jednym komputerze, da się. Gdy dołączy partner albo
          księgowa, nikt nie wie, który plik obowiązuje.
        </Polozka>
        <Polozka>
          <strong>Między latami.</strong> Tegoroczną tabelę masz, zeszłoroczną gdzieś, sprzed dwóch lat nie znajdziesz.
          A właśnie przy sprzedaży mieszkania albo kontroli z urzędu skarbowego potrzebujesz danych sprzed
          lat.
        </Polozka>
      </Seznam>

      <H2 id="minimum">Minimalny system, który działa nawet w Excelu</H2>
      <P>
        Zanim zaczniesz wybierać narzędzie, ustal system. Ten działa i da się go zbudować w godzinę
        w czymkolwiek:
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Jedno miejsce, nie pięć.</strong> Jeden plik i jeden folder na dokumenty, podzielony
          według nieruchomości. Nie według lat, nie według typów — według mieszkań. Pytania, które do ciebie
          trafiają, dotyczą zawsze konkretnego mieszkania.
        </Polozka>
        <Polozka>
          <strong>Czynsz i zaliczki osobno.</strong> Nie jedna kwota. Zaliczki na usługi nie są
          twoim przychodem, tylko je pobierasz i na koniec roku
          <OdkazClanek slug="vyuctovani-sluzeb"> rozliczasz</OdkazClanek>. Połączonych nie da się
          rozliczyć ani poprawnie opodatkować.
        </Polozka>
        <Polozka>
          <strong>Do każdego wydatku dokument.</strong> Zdjęcie faktury od razu, nie wieczorem. Bez dokumentu
          wydatku nie odliczysz od podatku i nie obronisz go przy kontroli.
        </Polozka>
        <Polozka>
          <strong>Lista terminów z datą, nie z przeczuciem.</strong> Koniec każdej umowy, ważność
          każdego <OdkazClanek slug="povinne-revize">przeglądu</OdkazClanek> i ubezpieczenia. A przypomnienie
          ustaw trzy miesiące wcześniej — przy wypowiedzeniu obowiązuje trzymiesięczny termin i krótsze
          ostrzeżenie jest bezużyteczne.
        </Polozka>
        <Polozka>
          <strong>Zdjęcia przy każdym przekazaniu.</strong> Przy wprowadzeniu się i przy oddaniu, ze stanami
          liczników. To najtańsze zabezpieczenie, jakie masz w wynajmie, i decyduje w sporze
          o <OdkazClanek slug="jistota-kauce">kaucję</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Jeśli to masz, jesteś dalej niż większość wynajmujących — bez względu na to, w czym to prowadzisz.
      </P>

      <H2 id="kdy-nestaci">Kiedy Excel przestaje wystarczać</H2>
      <P>
        Excel to dobry początek i okłamałby cię każdy, kto twierdzi inaczej. Przestaje wystarczać w konkretnych
        momentach, a nie „ogólnie”:
      </P>
      <Tabulka
        hlavicka={['Sytuacja', 'Dlaczego Excel tego nie udźwignie']}
        radky={[
          ['Więcej niż pięć mieszkań', 'tabela przestaje być przejrzysta i dłużej się w niej szuka, niż zapisuje'],
          ['Pracuje na tym więcej osób', 'wersjonowanie plików; nikt nie wie, co jest aktualne'],
          ['Chcesz mieć dokumenty przy wpisach', 'Excel nie przechowuje plików, zostają obok w folderze'],
          ['Musisz pilnować terminów', 'tabela sama niczego ci nie przypomni'],
          ['Chcesz wystawić potwierdzenie albo fakturę', 'pisze się ręcznie i przy każdej można się pomylić'],
          ['Poprzednie lata', 'albo masz dziesięć plików, albo jeden nieprzejrzysty'],
        ]}
      />
      <P>
        Jeśli nie pasujesz do żadnego wiersza, zostań przy Excelu. Naprawdę. Zmiana narzędzia bez powodu
        to tylko dodatkowa praca.
      </P>

      <H2 id="housio">Jak rozwiązuje to Housio</H2>
      <P>
        Housio to aplikacja, którą budujemy wokół tego problemu — oto co z tych czterech filarów
        pokrywa i jak.
      </P>
      <Seznam>
        <Polozka>
          <strong>Wszystko przy mieszkaniu, nie przy typie wpisu.</strong> Każda nieruchomość ma kartę
          z zakładkami: najemcy, umowy, płatności, wydatki, energia, ubezpieczenia, przeglądy, dokumenty.
          Na pytanie „ile kosztowało mnie w zeszłym roku to mieszkanie w Michálkovicach” odpowiadasz z jednego miejsca.
        </Polozka>
        <Polozka>
          <strong>Terminy widać same.</strong> Kończące się umowy oraz przeterminowane albo zbliżające się
          przeglądy świecą w podglądzie, bez potrzeby klikania w nie.
        </Polozka>
        <Polozka>
          <strong>Czynsz i zaliczki osobno od początku.</strong> Należność wynika z umowy,
          a naprzeciw niej zapisuje się to, co naprawdę wpłynęło. Różnicę widać na pierwszy rzut oka.
        </Polozka>
        <Polozka>
          <strong>Dokumenty drukują się z danych, które już masz.</strong> Potwierdzenie zapłaty czynszu,
          faktura, roczne rozliczenie usług, potwierdzenie przyjęcia
          i zwrotu <OdkazClanek slug="jistota-kauce">kaucji</OdkazClanek> z rozpisem potrąceń
          i odsetek. Niczego się nie przepisuje, więc dokument nie może mówić czegoś innego niż
          ewidencja.
        </Polozka>
        <Polozka>
          <strong>Eksport do Excela w każdej chwili.</strong> Całe portfolio albo jedna nieruchomość,
          w arkuszach. Dla księgowej, dla współwłaściciela albo po prostu dlatego, że chcesz mieć swoje dane.
        </Polozka>
        <Polozka>
          <strong>Dostęp dla właściciela i dla zespołu.</strong> Właściciel mieszkania, który ci je powierzył,
          może sam zobaczyć obłożenie i wynik — bez wglądu w twoje pozostałe mieszkania.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Najczęstszy scenariusz, przez który ludzie zakładają konto w Housio, to nie „chcę nowoczesnej
          aplikacji”. To raczej: w marcu siedzą nad zeznaniem podatkowym, przychody mają w banku, wydatki
          w trzech folderach, a część faktur w zdjęciach w telefonie — i obiecują sobie, że w przyszłym roku
          już nie.
        </p>
      </Ramecek>

      <H2 id="nedela">Czego Housio nie robi</H2>
      <P>
        To część, którą większość tekstów produktowych pomija, a to właśnie ona decyduje, czy
        narzędzie ma dla ciebie sens.
      </P>
      <Seznam>
        <Polozka>
          <strong>Nie paruje płatności z banku.</strong> Nie mamy połączenia z bankiem, płatności się zapisuje.
          Dopóki naprawdę go nie będziemy mieć, nie będziemy go obiecywać.
        </Polozka>
        <Polozka>
          <strong>Nie oferuje wzorów umów.</strong> Wzór, którego nie sprawdził adwokat, jest w sądzie raczej
          ryzykiem niż pomocą. Housio ewidencjonuje umowy i pracuje z ich liczbami, prawnika nie zastępuje.
        </Polozka>
        <Polozka>
          <strong>Nie zarządza rezerwacjami.</strong> Przy najmie krótkoterminowym ewidencjonuje pobyty i potrafi
          wczytać obłożenie z kalendarza Airbnb albo Booking.com, ale systemem rezerwacyjnym nie jest.
        </Polozka>
        <Polozka>
          <strong>Nie podejmuje decyzji za ciebie.</strong> Czy naprawa to
          <OdkazHeslo slug="technicke-zhodnoceni"> ulepszenie techniczne</OdkazHeslo> (technické zhodnocení), czy
          dać wypowiedzenie i jaką stopę odsetek zastosować przy kaucji — to zostaje po twojej stronie i po stronie
          twojego doradcy. Housio daje podstawę.
        </Polozka>
        <Polozka>
          <strong>Nie jest programem księgowym.</strong> Nie obsługuje VAT i nie prowadzi pełnej księgowości.
          Jeśli wynajmujesz lokale niemieszkalne jako płatnik VAT, potrzebujesz czegoś innego.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Jedna nieruchomość jest w Housio za darmo na zawsze i bez karty — wystarczy, żebyś sprawdził,
          czy ci to pasuje, zanim przepiszesz tam całe portfolio. A jeśli nie, wszystko
          wyeksportujesz do Excela i odejdziesz.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="8 października 2026" zdroje={META.zdroje} />
    </>
  )
}
