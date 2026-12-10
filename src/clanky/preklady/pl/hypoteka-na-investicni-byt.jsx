import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'hypoteka-na-investicni-byt',
  nadpis: 'Kredyt hipoteczny na mieszkanie inwestycyjne w Czechach: co zmieniło się od kwietnia 2026',
  perex: 'Czeski bank centralny (ČNB) zalecił bankom przy hipotekach inwestycyjnych surowsze limity — LTV 70 % i DTI 7. Co to oznacza dla trzeciego z kolei mieszkania, co liczy się jako hipoteka inwestycyjna i dlaczego odsetki to podatkowo coś innego niż rata.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'limity', nadpis: 'Jakie limity obowiązują dziś' },
    { id: 'investicni', nadpis: 'Czym jest hipoteka inwestycyjna' },
    { id: 'doporuceni', nadpis: 'Zalecenie to nie zakaz' },
    { id: 'prijem', nadpis: 'Czy bank liczy czynsz jako dochód' },
    { id: 'dane', nadpis: 'Odsetki tak, rata nie' },
    { id: 'rizika', nadpis: 'Czego bać się przy dźwigni' },
  ],
  faq: [
    {
      otazka: 'Jakie limity dla kredytów hipotecznych obowiązują teraz wiążąco?',
      odpoved: 'Wiążąca jest tylko górna granica LTV: 80 % wartości obciążonej nieruchomości, a u wnioskodawców poniżej 36 lat finansujących własne mieszkanie 90 %. Wskaźniki DTI i DSTI pozostają zgodnie z decyzją zarządu ČNB dezaktywowane, czyli bez wiążącej górnej granicy.',
    },
    {
      otazka: 'Co dokładnie ČNB zalecił przy hipotekach inwestycyjnych?',
      odpoved: 'W komunikacie prasowym z 27 listopada 2025 roku zalecił kredytodawcom stosowanie od 1 kwietnia 2026 roku przy inwestycyjnych kredytach hipotecznych ostrożniejszego poziomu LTV 70 % i DTI 7. To zalecenie, a nie wiążące rozporządzenie — banki w praktyce się nim jednak kierują.',
    },
    {
      otazka: 'Kiedy hipoteka jest według ČNB inwestycyjna?',
      odpoved: 'Według definicji z tego samego komunikatu chodzi o kredyt udzielony na zakup trzeciej i kolejnej nieruchomości mieszkalnej albo na zakup nieruchomości mieszkalnej przeznaczonej na wynajem. Decyduje więc nie tylko twój zamiar, ale też to, ile nieruchomości już masz.',
    },
    {
      otazka: 'Czy mogę odliczyć odsetki od kredytu hipotecznego od dochodu z najmu?',
      odpoved: 'Jeśli rozliczasz rzeczywiste wydatki, tak — odsetki od kredytu na zakup wynajmowanej nieruchomości są kosztem uzyskania przychodu. Spłata kapitału kosztem nie jest, tylko zmniejsza dług. Przy ryczałcie kosztowym nie odliczysz nic więcej, ryczałt obejmuje wszystko.',
    },
    {
      otazka: 'Czy bank uwzględni czynsz, który będę mieć z mieszkania?',
      odpoved: 'Zwykle częściowo — banki typowo uznają tylko część oczekiwanego czynszu i często dopiero po przedstawieniu podpisanej umowy najmu. Nie licz na pełny dochód z niewynajętego mieszkania; przy pierwszym mieszkaniu inwestycyjnym zakładaj, że kredyt musisz udźwignąć z pozostałych dochodów.',
    },
    {
      otazka: 'Czy brać kredyt hipoteczny, jeśli mam na mieszkanie całą kwotę?',
      odpoved: 'To kwestia porównania oprocentowania ze stopą zwrotu, a nie uniwersalnej odpowiedzi. Gdy oprocentowanie jest niższe niż zwrot netto z mieszkania, dźwignia podnosi ci zwrot z własnych pieniędzy. Gdy wyższe, obniża go. A przy każdej dźwigni obowiązuje zasada, że powiększa też stratę.',
    },
  ],
  zdroje: [
    'ČNB, komunikat prasowy z 27.11.2025 (zalecenie dotyczące inwestycyjnych kredytów hipotecznych)',
    'ČNB, ustalenie górnej granicy wskaźników kredytowych LTV, DTI i DSTI',
    '§ 24 czeskiej ustawy o podatkach dochodowych',
  ],
}

export default function HypotekaNaInvesticniByt() {
  return (
    <>
      <Perex>
        Od kwietnia 2026 roku banki przy hipotekach inwestycyjnych liczą surowiej. To nie ustawa ani rozporządzenie,
        tylko zalecenie Czeskiego Banku Narodowego (Česká národní banka, ČNB) — w praktyce jednak według niego zatwierdza się kredyty.
      </Perex>

      <Shrnuti>
        <li>Wiążące jest tylko LTV 80 % (90 % do 36 lat na własne mieszkanie).</li>
        <li>DTI i DSTI pozostają dezaktywowane, bez wiążącej granicy.</li>
        <li>Przy hipotekach inwestycyjnych ČNB zaleca LTV 70 % i DTI 7 od 1 kwietnia 2026 roku.</li>
        <li>Inwestycyjna = trzecie i kolejne mieszkanie albo mieszkanie przeznaczone na wynajem.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="limity">Jakie limity obowiązują dziś</H2>
      <Tabulka
        hlavicka={['Wskaźnik', 'Co mierzy', 'Wiążąca granica']}
        radky={[
          ['LTV', 'kredyt ÷ wartość obciążonej nieruchomości', '80 %, u wnioskodawców do 36 lat na własne mieszkanie 90 %'],
          ['DTI', 'całkowity dług ÷ roczny dochód netto', 'dezaktywowany — bez wiążącej granicy'],
          ['DSTI', 'miesięczne raty ÷ miesięczny dochód netto', 'dezaktywowany — bez wiążącej granicy'],
        ]}
      />
      <P>
        To, że DTI i DSTI nie mają wiążącej granicy, nie znaczy, że bank ich nie liczy. Liczy,
        tylko według własnych zasad. Dezaktywacja oznacza, że nie zmusza go do nich ČNB.
      </P>

      <H2 id="investicni">Czym jest hipoteka inwestycyjna</H2>
      <P>
        Definicja z zalecenia ČNB jest konkretna i warto ją przeczytać, bo nie dotyczy tylko ludzi,
        którzy mówią o sobie „inwestor”. Hipoteka inwestycyjna to kredyt udzielony:
      </P>
      <Seznam>
        <Polozka><strong>na zakup trzeciej i kolejnej nieruchomości mieszkalnej</strong> albo</Polozka>
        <Polozka><strong>na zakup nieruchomości mieszkalnej przeznaczonej na wynajem.</strong></Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Zaskakuje pierwszy warunek. Masz mieszkanie, w którym mieszkasz, domek po babci
          i kupujesz mniejsze mieszkanie dla córki na studia? To trzecia nieruchomość mieszkalna — i bank
          zgodnie z zaleceniem sięgnie po surowszy limit, choć o żadną inwestycję nie chodzi.
        </p>
      </Ramecek>
      <P>
        Różnica w praktyce: przy zwykłej hipotece wnosisz 20 % ceny, przy inwestycyjnej 30 %. Przy mieszkaniu za
        4 500 000 CZK to 900 000 CZK wobec 1 350 000 CZK — o 450 000 CZK własnych pieniędzy więcej.
      </P>

      <H2 id="doporuceni">Zalecenie to nie zakaz</H2>
      <P>
        ČNB w tym samym komunikacie z 27 listopada 2025 roku pozostawił bufory kapitałowe bez zmian, a limity
        przy hipotekach inwestycyjnych wydał jako <strong>zalecenie</strong>, a nie wiążącą granicę.
        Sam zaznaczył przy tym, że prawna wiążącość byłaby dla równych warunków na rynku kluczowa —
        czyli że wolałby ją.
      </P>
      <P>
        Dla ciebie wynika z tego rzecz praktyczna: <strong>banki się różnią</strong>. Każdy wdraża zalecenie
        po swojemu i któryś może być bardziej przychylny. Warto więc pytać w więcej niż jednym,
        i pytać konkretnie: „Czy uważacie ten kredyt za inwestycyjny w rozumieniu zalecenia ČNB?”
      </P>

      <H2 id="prijem">Czy bank liczy czynsz jako dochód</H2>
      <P>
        Częściowo i ostrożnie. Typowo bank uznaje tylko część oczekiwanego czynszu —
        resztę zostawia jako rezerwę na pustostan i koszty. I często chce zobaczyć podpisaną
        umowę najmu, a nie szacunek z ogłoszeń.
      </P>
      <P>
        Przy pierwszym mieszkaniu inwestycyjnym zakładaj więc, że kredyt musisz udźwignąć z pozostałych
        dochodów. Dopiero przy kolejnym pomoże ci historia płatności z pierwszego mieszkania — i wtedy przydaje się mieć
        dochody udokumentowane, a nie tylko deklarowane.
      </P>
      <Ramecek druh="priklad">
        <p>
          Mieszkanie za 4 500 000 CZK, czynsz 18 000 CZK miesięcznie. Bank uzna 70 % czynszu, czyli
          12 600 CZK. Rata kredytu hipotecznego na 3 150 000 CZK (LTV 70 %) na 25 lat przy 4,5 % to mniej więcej
          17 500 CZK. Różnicę 4 900 CZK miesięcznie musisz pokryć z własnych dochodów — i to w sytuacji,
          gdy mieszkanie jest wynajęte.
        </p>
      </Ramecek>

      <H2 id="dane">Odsetki tak, rata nie</H2>
      <P>
        To najczęstszy błąd w zeznaniu podatkowym z najmu. Rata kredytu hipotecznego ma dwie części
        i podatkowo zachowują się zupełnie inaczej.
      </P>
      <Tabulka
        hlavicka={['Część raty', 'Podatkowo', 'Dlaczego']}
        radky={[
          ['Odsetki', 'koszt uzyskania przychodu', 'to cena pożyczonych pieniędzy'],
          ['Kapitał', 'nie jest kosztem', 'tylko spłacasz dług, majątek zostaje przy tobie'],
          ['Opłaty za prowadzenie kredytu', 'koszt uzyskania przychodu', 'wiążą się z uzyskaniem przychodu'],
          ['Ubezpieczenie nieruchomości', 'koszt uzyskania przychodu', 'wiąże się z wynajmowanym majątkiem'],
        ]}
      />
      <P>
        Odsetki możesz rozliczyć tylko przy <OdkazHeslo slug="skutecne-vydaje">rzeczywistych wydatkach (skutečné výdaje)</OdkazHeslo>.
        Przy <OdkazHeslo slug="vydajovy-pausal">ryczałcie kosztowym (výdajový paušál)</OdkazHeslo> w ryczałcie
        jest zawarte wszystko i nic więcej nie odliczysz — co przy mieszkaniu na kredyt zwykle oznacza,
        że ryczałt się nie opłaca. Oba warianty porównuje
        artykuł <OdkazClanek slug="dane-z-pronajmu">o podatkach od najmu</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Nie myl tego z odliczeniem odsetek od kredytu na <strong>własne potrzeby mieszkaniowe</strong>{' '}
          według <Zakon>§ 15</Zakon>, które ludzie odliczają od podstawy opodatkowania za mieszkanie, w którym mieszkają.
          Przy mieszkaniu, które wynajmujesz, chodzi o coś innego: odsetki są kosztem uzyskania przychodu
          według <Zakon>§ 24</Zakon>.
        </p>
      </Ramecek>

      <H2 id="rizika">Czego bać się przy dźwigni</H2>
      <P>
        Hipoteka powiększa wynik w obu kierunkach. Co się stanie, gdy coś pójdzie nie tak:
      </P>
      <Seznam>
        <Polozka>
          <strong>Puste mieszkanie.</strong> Czynsz nie wpływa, rata tak. Trzy miesiące bez najemcy
          w mieszkaniu, gdzie rata przewyższa czynsz, oznaczają wzięcie pieniędzy skądinąd.
        </Polozka>
        <Polozka>
          <strong>Koniec okresu stałej stopy.</strong> Oprocentowanie się zmienia, rata też. Mieszkanie, które przy 2,5 % zarabiało,
          przy 5,5 % przynosi stratę — i do końca okresu stałej stopy nic z tym nie zrobisz.
        </Polozka>
        <Polozka>
          <strong>Najemca, który nie płaci.</strong> Windykacja trwa miesiącami, a rata biegnie przez cały czas.
          Procedurę opisuje <OdkazClanek slug="neplatici-najemnik">artykuł o najemcy, który nie płaci</OdkazClanek>,
          ale nawet najszybsza procedura nie odda ci pieniędzy od razu.
        </Polozka>
        <Polozka>
          <strong>Spadek ceny.</strong> Przy LTV 70 % wystarczy spadek o 30 % i dług zrówna się z wartością.
          Przy refinansowaniu bank to zobaczy.
        </Polozka>
      </Seznam>
      <P>
        Nic z tego nie jest powodem, by kredytu nie brać. To powód, by mieć rezerwę — a za rozsądną przy mieszkaniu
        na kredyt uważa się co najmniej równowartość półrocznych rat odłożoną na bok, plus rezerwę na naprawy.
      </P>

      <Ramecek druh="housio">
        <p>
          W Housio prowadzisz przy mieszkaniu przychody i wydatki, w tym odsetki i składki ubezpieczeniowe, więc na koniec roku
          masz materiał do rozliczenia rzeczywistych wydatków w jednym miejscu i nie musisz go składać z wyciągów. Z rocznego
          zestawienia zobaczysz też, przez ile miesięcy mieszkanie było wynajęte.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 października 2026" zdroje={META.zdroje} />
    </>
  )
}
