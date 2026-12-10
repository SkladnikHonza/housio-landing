import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'koupe-bytu-na-pronajem',
  nadpis: 'Zakup mieszkania na wynajem w Czechach: na co patrzeć, zanim spojrzysz na cenę',
  perex: 'Mieszkanie, które dobrze się kupuje, nie musi dobrze się wynajmować. Czym zakup inwestycyjny różni się od zakupu dla siebie, co sprawdzić we wspólnocie właścicieli (SVJ), jakie koszty dodatkowe uwzględnić i gdzie najczęściej się traci.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 10,
  sekce: [
    { id: 'jinak', nadpis: 'Dla najemcy, nie dla siebie' },
    { id: 'naklady', nadpis: 'Ile naprawdę kosztuje zakup' },
    { id: 'svj', nadpis: 'Co sprawdzić o budynku i wspólnocie' },
    { id: 'pravni', nadpis: 'Kontrola prawna przed podpisem' },
    { id: 'stav', nadpis: 'Stan techniczny i co się opłaca' },
    { id: 'vypocet', nadpis: 'Policz to, zanim podpiszesz' },
  ],
  faq: [
    {
      otazka: 'Jakie mieszkanie najlepiej się wynajmuje?',
      odpoved: 'Mniejsze mieszkania w zasięgu komunikacji i pracy mają zwykle najwyższą rentowność na koronę ceny i najkrótszy czas szukania najemcy. Duże mieszkania wynajmują się trudniej i dłużej, bo rodzin, które mogą sobie na nie pozwolić, jest mniej — za to najemcy zostają w nich długo.',
    },
    {
      otazka: 'Ile liczyć na koszty dodatkowe zakupu?',
      odpoved: 'Podatku od nabycia już nie płacisz, ale reszta zostaje: opłata administracyjna za wpis do katastru nieruchomości, wycena dla banku, usługi prawne i depozyt, ewentualna prowizja, a przede wszystkim doprowadzenie mieszkania do stanu nadającego się do wynajmu. Przy starszym mieszkaniu to bywają dziesiątki, a nawet setki tysięcy.',
    },
    {
      otazka: 'Co najważniejsze trzeba sprawdzić we wspólnocie właścicieli?',
      odpoved: 'Stan funduszu remontowego, planowane duże inwestycje i długi pozostałych właścicieli. Szykowana wymiana windy albo docieplenie oznacza albo jednorazową wpłatę, albo podwyżkę miesięcznej opłaty — a to idzie z twojej rentowności, nie z kieszeni najemcy.',
    },
    {
      otazka: 'Czy opłaca się remontować mieszkanie przed wynajmem?',
      odpoved: 'Zależy, czy podniesie to czynsz albo skróci czas szukania najemcy. Pomalować i naprawić to, co nie działa, opłaca się prawie zawsze. Luksusowa kuchnia w mieszkaniu w bloku z wielkiej płyty zwykle nie zwróci się w czynszu — najemca nie zapłaci za nią więcej.',
    },
    {
      otazka: 'Czy kupować mieszkanie tam, gdzie mieszkam?',
      odpoved: 'Jeśli chcesz zarządzać mieszkaniem sam, to duża zaleta — oglądanie, awarie i przekazanie to kwestia dwudziestu minut, a nie całego dnia. Przy mieszkaniu na drugim końcu kraju licz się albo z dojazdami, albo z firmą zarządzającą, i uwzględnij ją w kosztach.',
    },
  ],
  zdroje: [
    '§ 1166 i nast. kodeksu cywilnego (własność lokali)',
    'ustawa nr 256/2013 Sb., o katastrze nieruchomości',
    'ustawa nr 634/2004 Sb., o opłatach administracyjnych',
  ],
}

export default function KoupeBytuNaPronajem() {
  return (
    <>
      <Perex>
        Przy mieszkaniu dla siebie decyduje, czy będzie ci się w nim podobać. Przy mieszkaniu na wynajem
        decyduje, czy spodoba się komuś, kogo jeszcze nie znasz — i czy po wszystkich kosztach coś ci
        zostanie.
      </Perex>

      <Shrnuti>
        <li>Decyduje popyt na najem, a nie twój gust.</li>
        <li>Koszty dodatkowe zakupu potrafią uszczknąć pół punktu procentowego z rentowności.</li>
        <li>Fundusz remontowy i planowane inwestycje wspólnoty sprawdź przed podpisem.</li>
        <li>Policz rentowność netto, nie brutto — i to przed umową rezerwacyjną.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="jinak">Dla najemcy, nie dla siebie</H2>
      <P>
        Najczęstszy błąd przy pierwszym zakupie inwestycyjnym polega na tym, że człowiek kupuje mieszkanie,
        w którym sam chciałby mieszkać. Najemca ma jednak inne priorytety — i przede wszystkim ma ich mniej,
        bo nie będzie mieszkał tam dwadzieścia lat.
      </P>
      <Tabulka
        hlavicka={['Co interesuje kupującego dla siebie', 'Co interesuje najemcę']}
        radky={[
          ['Strona świata, widok z okien', 'cena i dojazd do pracy'],
          ['Sąsiedzi i spokój na lata', 'czy mieszkanie jest od razu wolne'],
          ['Własny gust w kuchni', 'czy kuchnia działa'],
          ['Potencjał wzrostu wartości', 'nic, to go nie interesuje'],
          ['Balkon jako plus', 'parking jako plus'],
        ]}
      />
      <Seznam>
        <Polozka>
          <strong>Dostępność decyduje najbardziej.</strong> Przystanek w odległości do dziesięciu minut pieszo skraca
          czas szukania najemcy bardziej niż nowa łazienka.
        </Polozka>
        <Polozka>
          <strong>Mniejsze mieszkania wynajmują się szybciej.</strong> Ludzi, którzy szukają 2+kk (dwa pokoje
          z aneksem kuchennym), jest wielokrotnie więcej niż tych, którzy szukają 4+1. Za to w małym mieszkaniu
          najemcy zmieniają się częściej — a każda zmiana to pusty miesiąc.
        </Polozka>
        <Polozka>
          <strong>Patrz, kto mieszka w okolicy.</strong> Dzielnica studencka, rodziny, seniorzy —
          z tego wynika, jak długich najmów się spodziewać i jak często będziesz szukać.
        </Polozka>
      </Seznam>

      <H2 id="naklady">Ile naprawdę kosztuje zakup</H2>
      <P>
        Cena zakupu to nie koszt zakupu. Dobra wiadomość jest taka, że
        <strong> podatek od nabycia nieruchomości (daň z nabytí nemovitých věcí) już nie istnieje</strong> — został
        zniesiony i kupujący nic z jego tytułu nie płaci. Reszta jednak zostaje.
      </P>
      <Tabulka
        hlavicka={['Pozycja', 'Kto płaci', 'Uwaga']}
        radky={[
          ['Opłata administracyjna za wpis do katastru', 'zwykle kupujący', 'według taryfy opłat administracyjnych'],
          ['Usługi prawne i depozyt', 'bywa dzielone', 'depozyt adwokacki, notarialny albo bankowy'],
          ['Wycena nieruchomości dla banku', 'kupujący', 'przy kredycie hipotecznym zawsze'],
          ['Prowizja biura nieruchomości', 'według umowy', 'sprawdź, kto ją płaci, zanim podpiszesz rezerwację'],
          ['Doprowadzenie do stanu nadającego się do wynajmu', 'kupujący', 'najbardziej niedoszacowana pozycja'],
          ['Wyposażenie', 'kupujący', 'pralka, lodówka, łóżka w umeblowanym mieszkaniu'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Ostatnie dwie pozycje są decydujące. Mieszkanie „od razu do zamieszkania” według ogłoszenia
          jest takie zawsze — a po przejęciu okazuje się, że trzeba pomalować, wymienić baterie
          i kupić sprzęty. Przy starszym mieszkaniu licz raczej setki tysięcy niż dziesiątki.
        </p>
      </Ramecek>

      <H2 id="svj">Co sprawdzić o budynku i wspólnocie</H2>
      <P>
        Kupując lokal w budynku, nie kupujesz tylko mieszkania, ale też udział w częściach wspólnych — a z nim
        udział w tym, co czeka budynek. To część, którą ludzie przy zakupie dla siebie zbywają, a przy inwestycji
        im to wraca.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Stan funduszu remontowego.</strong> Ile w nim jest i ile zbiera się rocznie. Pusty fundusz
          w budynku z lat sześćdziesiątych oznacza, że ktoś będzie musiał zapłacić — i tym kimś będziesz ty.
        </Polozka>
        <Polozka>
          <strong>Planowane inwestycje.</strong> Protokoły z zebrań z ostatnich dwóch, trzech lat.
          Szykowana wymiana windy, dach, docieplenie, instalacje. Podwyżka wpłaty na
          <OdkazHeslo slug="fond-oprav"> fundusz remontowy</OdkazHeslo> (fond oprav) idzie z twojej rentowności,
          na najemcę jej nie przeniesiesz.
        </Polozka>
        <Polozka>
          <strong>Długi właścicieli.</strong> Budynek, w którym jedna trzecia właścicieli nie płaci, nie ma na naprawy,
          a reszta dopłaca. Pytaj zarząd wprost.
        </Polozka>
        <Polozka>
          <strong>Kredyt wspólnoty.</strong> Wiele budynków ma kredyt na remont. Rata jest częścią
          miesięcznej opłaty i będzie spłacana jeszcze latami.
        </Polozka>
        <Polozka>
          <strong>Zasady dotyczące najmu.</strong> <OdkazHeslo slug="svj">Wspólnota</OdkazHeslo> nie może
          zabronić ci wynajmowania mieszkania, ale regulamin domu może ograniczać zakwaterowanie krótkoterminowe
          albo korzystanie z części wspólnych. Przeczytaj go.
        </Polozka>
      </Seznam>

      <H2 id="pravni">Kontrola prawna przed podpisem</H2>
      <P>
        Wyciąg z katastru nieruchomości pobierz sam i przeczytaj go w całości — zwłaszcza księgę własności
        (list vlastnictví), część C i D.
      </P>
      <Tabulka
        hlavicka={['Czego szukać', 'Dlaczego']}
        radky={[
          ['Hipoteka (zástavní právo)', 'musi być wykreślona albo zabezpieczona w depozycie'],
          ['Egzekucja, niewypłacalność', 'sprzedaż może być nieważna'],
          ['Służebność (věcné břemeno)', 'dożywotnie prawo zamieszkania kogoś obcego w mieszkaniu'],
          ['Prawo pierwokupu', 'współwłaściciel może mieć pierwszeństwo'],
          ['Wzmianka o wszczętym postępowaniu', 'coś się dzieje i jeszcze się nie zakończyło'],
          ['Zgodność powierzchni i układu', 'to, co jest w ogłoszeniu, nie musi być w katastrze'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Cenę zakupu wysyłaj tylko do <strong>depozytu</strong> — adwokackiego, notarialnego albo bankowego.
          Nigdy bezpośrednio sprzedającemu przed wpisem do katastru. Opłata za depozyt to ułamek ceny
          mieszkania i rozwiązuje dokładnie tę sytuację, gdy między podpisem a wpisem coś pójdzie nie tak.
        </p>
      </Ramecek>

      <H2 id="stav">Stan techniczny i co się opłaca</H2>
      <P>
        Przy wynajmie obowiązuje inna logika niż przy własnym mieszkaniu: inwestycja musi się zwrócić w czynszu
        albo w krótszym czasie szukania najemcy. Inaczej to wydatek, nie inwestycja.
      </P>
      <Tabulka
        hlavicka={['Zmiana', 'Zwróci się?']}
        radky={[
          ['Pomalować', 'prawie zawsze — mieszkanie wygląda inaczej na zdjęciach i podczas oglądania'],
          ['Naprawić to, co nie działa', 'zawsze — inaczej zapłacisz więcej przy pierwszej awarii'],
          ['Wymienić stare sprzęty', 'zwykle tak, głównie dzięki oszczędnościom na reklamacjach'],
          ['Nowa łazienka w starym mieszkaniu', 'czasem — podniesie czynsz i poszerzy krąg chętnych'],
          ['Luksusowa kuchnia w bloku z wielkiej płyty', 'raczej nie — najemca nie zapłaci za nią więcej'],
          ['Ogrzewanie podłogowe, inteligentny dom', 'nie — najemca tego nie doceni'],
        ]}
      />
      <P>
        Nie zapomnij o <OdkazClanek slug="povinne-revize">obowiązkowych przeglądach</OdkazClanek>. Przy mieszkaniu
        z gazem potrzebujesz ważnych protokołów z przeglądów jeszcze przed wprowadzeniem się najemcy, a stare
        instalacje mogą oznaczać nieoczekiwany wydatek już w pierwszym roku.
      </P>

      <H2 id="vypocet">Policz to, zanim podpiszesz</H2>
      <P>
        Umowę rezerwacyjną podpisuje się szybko i często pod presją. Jedna tabela przed nią oszczędzi ci
        lat tłumaczenia, dlaczego to się nie spina.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Ustal realny czynsz</strong>, nie ten z ogłoszeń. Ogłoszenie to oferta, a nie
          zawarta transakcja. Jak go ustalić, omawia
          artykuł <OdkazClanek slug="vyse-najemneho">o wysokości czynszu</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Zsumuj cenę nabycia ze wszystkim</strong> z rozdziału o kosztach.
        </Polozka>
        <Polozka>
          <strong>Zsumuj roczne koszty</strong>: podatek od nieruchomości (daň z nemovitých věcí), ubezpieczenie,
          fundusz remontowy, przeglądy, rezerwa na naprawy — i dolicz pustostan.
        </Polozka>
        <Polozka>
          <strong>Policz rentowność netto</strong> i porównaj ją z tym, co da ci konto oszczędnościowe.
          Procedura i wzory są w artykule
          o <OdkazClanek slug="vynos-z-pronajmu">rentowności najmu</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Policz podatek.</strong> Rzeczywiste koszty kontra ryczałt policzy
          <OdkazKalkulacka slug="dan-z-pronajmu"> kalkulator podatku od najmu</OdkazKalkulacka>,
          amortyzację <OdkazKalkulacka slug="odpisy-nemovitosti">kalkulator amortyzacji</OdkazKalkulacka>.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Mieszkanie 2+kk za 4 200 000 CZK, czynsz 16 000 CZK. Z ceny zakupu wychodzi rentowność brutto 4,6 %.<br />
          Po doliczeniu 280 000 CZK kosztów dodatkowych i wyposażenia cena nabycia wynosi 4 480 000 CZK,
          a rentowność brutto spada do 4,3 %. Po odjęciu 36 000 CZK rocznych kosztów, jednego pustego
          miesiąca na trzy lata i podatku 22 608 CZK zostaje 128 059 CZK.<br />
          Rentowność netto <strong>2,9 %</strong> — nadal może się opłacać, ale to inna liczba
          niż 4,6 %, z którą w to wchodziłeś.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Gdy tylko kupisz mieszkanie, załóż je w Housio razem z ceną zakupu i ceną remontu. Brzmi to
          jak szczegół, ale to dokładnie te dane, których będziesz potrzebować przy amortyzacji,
          a kiedyś przy sprzedaży — a za pięć lat nigdzie ich już nie znajdziesz.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 października 2026" zdroje={META.zdroje} />
    </>
  )
}
