import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vyse-najemneho',
  nadpis: 'Jak ustalić czynsz w Czechach, żeby mieszkanie nie stało puste ani nie zarabiało za mało',
  perex: 'Gdzie sprawdzić, ile płaci się w okolicy, jak od cen ofertowych dojść do realnych, co z rentownością robi jeden pusty miesiąc i dlaczego najwyższy czynsz nie musi się opłacać.',
  tema: 'najemne',
  datum: '2026-10-05',
  minut: 8,
  sekce: [
    { id: 'zdroje', nadpis: 'Gdzie sprawdzić, ile płaci się w okolicy' },
    { id: 'srovnani', nadpis: 'Jak porównywać, żeby miało to sens' },
    { id: 'vynos', nadpis: 'Policz rentowność, nie tylko czynsz' },
    { id: 'prazdno', nadpis: 'Jeden pusty miesiąc kosztuje więcej, niż myślisz' },
    { id: 'rozhodnuti', nadpis: 'Ile więc zażądać' },
  ],
  faq: [
    {
      otazka: 'Gdzie sprawdzę zwykły czynsz w mojej okolicy?',
      odpoved: 'Najbliżej rzeczywistości są aktualne ogłoszenia porównywalnych mieszkań w tej samej dzielnicy, najlepiej uzupełnione o to, za ile mieszkania naprawdę się wynajęły. Publiczne mapy cen dają ogólne ramy, ale nie uwzględniają stanu mieszkania ani piętra.',
    },
    {
      otazka: 'Czy wliczać zaliczki na usługi do czynszu?',
      odpoved: 'Nie. Czynsz i zaliczki należą w umowie do osobnych pozycji i także w ogłoszeniu lepiej podać je oddzielnie. Zainteresowany i tak liczy łączną kwotę, ale ty potrzebujesz mieć pozycje rozdzielone ze względu na rozliczenie i podatki.',
    },
    {
      otazka: 'Co to jest rentowność brutto i netto?',
      odpoved: 'Rentowność brutto to roczny czynsz podzielony przez cenę nieruchomości. Netto uwzględnia też koszty — fundusz remontowy, ubezpieczenie, podatek, naprawy i miesiące bez najemcy. Właśnie ta różnica decyduje, czy inwestycja się opłaca.',
    },
    {
      otazka: 'Czy opłaca się dać niższy czynsz rzetelnemu najemcy?',
      odpoved: 'Często tak. Jeden pusty miesiąc zabiera mniej więcej osiem procent rocznego przychodu, a zmiana najemcy dokłada do tego sprzątanie, ogłoszenia i czas. Stabilny najemca o kilka procent taniej bywa korzystniejszy niż najwyższa możliwa kwota.',
    },
    {
      otazka: 'Czy mogę podnieść czynsz od razu po roku?',
      odpoved: 'Drogą ustawową najwcześniej rok od ostatniej podwyżki i najwyżej o 20 % w ciągu ostatnich trzech lat. Przy klauzuli inflacyjnej w umowie obowiązuje to, co w niej zapisano.',
    },
  ],
  zdroje: ['§ 2249 kodeksu cywilnego', 'rozporządzenie rządu nr 453/2013 Sb.'],
}

export default function VyseNajemneho() {
  return (
    <>
      <Perex>
        Zbyt niski czynsz widać od razu, zbyt wysoki — dopiero po dwóch miesiącach pustego mieszkania.
        Ten poradnik mówi o tym, jak dojść do liczby, która się obroni — i jak poznać, że wyższa kwota
        się nie opłaca, nawet jeśli ktoś ją zaproponuje.
      </Perex>

      <Shrnuti>
        <li>Porównuj się z faktycznie zawartymi najmami, nie tylko z cenami ofertowymi.</li>
        <li>Czynsz i zaliczki na usługi trzymaj osobno już w ogłoszeniu.</li>
        <li>Licz rentowność netto po kosztach, nie tylko czynsz.</li>
        <li>Jeden pusty miesiąc pochłania mniej więcej osiem procent rocznego przychodu.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="zdroje">Gdzie sprawdzić, ile płaci się w okolicy</H2>
      <Seznam>
        <Polozka>
          <strong>Aktualne ogłoszenia porównywalnych mieszkań</strong> w tej samej dzielnicy.
          Najdokładniejsze źródło, ale uwaga: to ceny ofertowe, nie transakcyjne.
        </Polozka>
        <Polozka>
          <strong>Ogłoszenia, które zniknęły.</strong> Gdy obserwujesz mieszkanie, a po tygodniu
          go nie ma, cena była dobrze ustawiona. Gdy wisi miesiąc i stopniowo tanieje, widzisz sufit
          rynku.
        </Polozka>
        <Polozka>
          <strong>Publiczne mapy cen najmu.</strong> Dają ogólne ramy dla okolicy, ale nie
          uwzględniają piętra, stanu mieszkania ani widoku.
        </Polozka>
        <Polozka>
          <strong>Zarządca budynku albo sąsiedzi,</strong> którzy też wynajmują. Najszybszy sposób,
          żeby poznać realnie płacone kwoty w konkretnym budynku.
        </Polozka>
      </Seznam>
      <P>
        Jeśli <OdkazClanek slug="zvyseni-najmu">podnosisz czynsz drogą ustawową</OdkazClanek>,
        musisz dodatkowo udokumentować <OdkazHeslo slug="srovnatelne-najemne">porównywalny czynsz</OdkazHeslo> (srovnatelné nájemné).
        Trzy wydrukowane oferty porównywalnych mieszkań to w praktyce wystarczająca podstawa.
      </P>

      <H2 id="srovnani">Jak porównywać, żeby miało to sens</H2>
      <P>
        Dwa mieszkania 2+kk (dwa pokoje z aneksem kuchennym) przy tej samej ulicy mogą różnić się
        o jedną piątą czynszu. Przy porównywaniu pilnuj tych rzeczy:
      </P>
      <Tabulka
        hlavicka={['Co porównać', 'Dlaczego to ważne']}
        radky={[
          ['Układ i powierzchnia', 'Cena za metr spada wraz z wielkością mieszkania — kawalerka zarabia na metr najwięcej'],
          ['Piętro i winda', 'Czwarte piętro bez windy obniży czynsz nawet o dziesięć procent'],
          ['Stan i wyposażenie', 'Umeblowane mieszkanie po remoncie to inna kategoria niż stan surowy'],
          ['Energochłonność', 'Wysokie zaliczki obniżą czynsz, bo zainteresowany liczy łączną kwotę'],
          ['Parking i piwnica', 'W centrum miejsce parkingowe bywa osobną pozycją'],
          ['Dojazd', 'Pięć minut do metra albo przystanku przy najmie jest ważniejsze niż przy sprzedaży'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Zainteresowany nie decyduje według czynszu, ale według <strong>łącznej kwoty za miesiąc</strong>.
          Mieszkanie z czynszem 18 000 CZK i zaliczkami 5 500 CZK jest dla niego droższe niż mieszkanie
          za 20 000 CZK z zaliczkami 3 000 CZK. Dlatego warto mieć zaliczki ustawione realistycznie,
          a nie „na wszelki wypadek” wysoko.
        </p>
      </Ramecek>

      <H2 id="vynos">Policz rentowność, nie tylko czynsz</H2>
      <P>
        Rentowność brutto jest prosta: roczny czynsz podzielony przez cenę nieruchomości. Rentowność
        netto to ta, według której można podejmować decyzje.
      </P>
      <Ramecek druh="priklad">
        <p>
          Mieszkanie za 4 100 000 CZK, czynsz 20 000 CZK miesięcznie, czyli 240 000 CZK rocznie.
          <strong> Rentowność brutto 5,9 %.</strong>
        </p>
        <p>
          Roczne koszty: fundusz remontowy i zarządzanie 24 000, ubezpieczenie 4 000, podatek od
          nieruchomości 1 500, naprawy i konserwacja średnio 15 000, jeden miesiąc bez najemcy 20 000.
          Razem 64 500 CZK.
        </p>
        <p>
          Dochód netto 175 500 CZK, <strong>rentowność netto 4,3 %</strong> — i to jeszcze przed
          podatkiem.
        </p>
      </Ramecek>
      <P>
        Amortyzację, odsetki i inne pozycje obniżające podstawę opodatkowania policzysz
        w <OdkazClanek slug="dane-z-pronajmu">kalkulacji podatku od najmu</OdkazClanek>.
      </P>

      <H2 id="prazdno">Jeden pusty miesiąc kosztuje więcej, niż myślisz</H2>
      <P>
        Puste mieszkanie to nie tylko brakujący czynsz. To także sprzątanie, zdjęcia, ogłoszenia,
        oglądanie i czas poświęcony na wybór — a koszty budynku biegną dalej.
      </P>
      <Tabulka
        hlavicka={['Czynsz', 'Ile kosztuje jeden pusty miesiąc', 'Ile to z rocznego czynszu']}
        radky={[
          ['15 000 CZK', '15 000 CZK + koszty budynku', 'ponad 8 %'],
          ['20 000 CZK', '20 000 CZK + koszty budynku', 'ponad 8 %'],
          ['28 000 CZK', '28 000 CZK + koszty budynku', 'ponad 8 %'],
        ]}
      />
      <P>
        Osiem procent to mniej więcej tyle, ile zyskałbyś, podnosząc czynsz o 1 600 CZK miesięcznie
        w mieszkaniu za dwadzieścia tysięcy. Innymi słowy: gdy przez wyższą cenę mieszkanie stoi puste
        o miesiąc dłużej, cała podwyżka w tym roku przepada.
      </P>

      <H2 id="rozhodnuti">Ile więc zażądać</H2>
      <Seznam cislovany>
        <Polozka><strong>Znajdź pięć porównywalnych mieszkań</strong> i uszereguj je według łącznej miesięcznej kwoty.</Polozka>
        <Polozka><strong>Umieść swoje mieszkanie</strong> między nimi według stanu, piętra i dojazdu — szczerze, a nie według tego, ile w nie włożyłeś.</Polozka>
        <Polozka><strong>Ustaw cenę przy medianie</strong>, jeśli chcesz wynająć szybko, albo w górnej jednej trzeciej, jeśli masz czas czekać.</Polozka>
        <Polozka><strong>Daj temu dwa tygodnie.</strong> Gdy nie przyjdzie ani jedno oglądanie, cena jest poza rynkiem — a obniżka po dwóch tygodniach jest tańsza niż czekanie dwa miesiące.</Polozka>
        <Polozka><strong>Do umowy wpisz <OdkazHeslo slug="inflacni-dolozka">klauzulę inflacyjną</OdkazHeslo></strong>, żeby cena trzymała się rynku bez negocjacji.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio pokazuje przy każdej nieruchomości roczne zestawienie przychodów i kosztów, więc
          rentowności netto nie musisz składać z wyciągów. Gdy wpisujesz do niego także wydatki
          i puste miesiące, po roku masz podstawę, według której decyduje się lepiej niż według
          przeczucia.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5 października 2026" zdroje={META.zdroje} />
    </>
  )
}
