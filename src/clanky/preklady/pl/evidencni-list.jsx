import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'evidencni-list',
  nadpis: 'Karta ewidencyjna czynszu (evidenční list) w Czechach: po co i co w niej wpisać',
  perex: 'Jedyny załącznik umowy, który zmienisz bez aneksu — o ile umowa prawidłowo się do niego odwołuje. Co w nim powinno być, kiedy wystawić nowy i jakie zdanie w umowie o tym decyduje.',
  tema: 'najemne',
  datum: '2026-10-01',
  minut: 6,
  sekce: [
    { id: 'co', nadpis: 'Co to jest i po co ją prowadzić' },
    { id: 'veta', nadpis: 'Zdanie w umowie, bez którego to tylko papier' },
    { id: 'obsah', nadpis: 'Co powinno być w karcie ewidencyjnej' },
    { id: 'kdy', nadpis: 'Kiedy wystawić nową' },
    { id: 'doruceni', nadpis: 'Jak ją doręczyć' },
  ],
  faq: [
    {
      otazka: 'Czy karta ewidencyjna jest obowiązkowa?',
      odpoved: 'Nie. Przy najmie według kodeksu cywilnego nie ma oparcia w ustawie — pochodzi z czasów regulowanego czynszu. To dobrowolny załącznik umowy, który jednak w praktyce bardzo się przydaje.',
    },
    {
      otazka: 'Czy mogę nią podnieść czynsz?',
      odpoved: 'Karta ewidencyjna tylko zapisuje kwotę, którą ważnie uzgodniłeś albo przeforsowałeś. Podwyżka czynszu ma własne zasady i samym wystawieniem nowej karty czynszu nie podniesiesz.',
    },
    {
      otazka: 'Czy najemca musi ją podpisać?',
      odpoved: 'Przy pierwszej karcie podpis obu stron się przydaje, bo jest ona częścią umowy. Przy późniejszych zmianach zaliczek wystarczy pisemne zawiadomienie z uzasadnieniem, jeśli umowa na to pozwala.',
    },
    {
      otazka: 'Czym różni się karta ewidencyjna od harmonogramu płatności?',
      odpoved: 'Karta ewidencyjna to dokument uzgodniony dla mieszkania. Harmonogram płatności (předpis plateb) to to, co z niej wynika dla konkretnego miesiąca. W ewidencji praktycznie jest mieć jedno i drugie — kartę jako dokument, a harmonogram jako liczbę, z którą porównujesz faktyczne wpłaty.',
    },
  ],
  zdroje: ['praktyka według ustawy nr 67/2013 Sb. oraz § 2235 i nast. kodeksu cywilnego'],
}

export default function EvidencniList() {
  return (
    <>
      <Perex>
        Karta ewidencyjna czynszu (evidenční list nájemného) nie ma dziś oparcia w ustawie — pochodzi
        z czasów regulowanego czynszu. Mimo to wielu wynajmujących nadal jej używa i ma ku temu dobry
        powód: to jedyny załącznik umowy, który zmienisz bez aneksu.
      </Perex>

      <Shrnuti>
        <li>Nie jest obowiązkowa, ale oszczędzi ci aneksów do umowy przy każdej zmianie zaliczek.</li>
        <li>Działa tylko wtedy, gdy umowa wyraźnie się do niej odwołuje.</li>
        <li>Zaliczki muszą być w niej rozpisane na poszczególne usługi, a nie podane jedną kwotą.</li>
        <li>Czynszu nią nie podniesiesz — to ma własną procedurę.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">Co to jest i po co ją prowadzić</H2>
      <P>
        Karta ewidencyjna to jednostronicowe zestawienie, w którym dla konkretnego mieszkania rozpisany
        jest czynsz, poszczególne zaliczki na usługi (zálohy na služby) i liczba osób, według której
        zaliczki się liczy. Umowa najmu się do niej odwołuje i dzięki temu karta staje się jej częścią.
      </P>
      <P>
        Korzyść jest czysto praktyczna. Gdy zmieni się cena wody albo do mieszkania wprowadzi się kolejna
        osoba, nie musisz podpisywać aneksu do umowy — wystawiasz nową kartę ewidencyjną z datą
        obowiązywania, wysyłasz ją najemcy i masz udokumentowane, od kiedy obowiązują jakie zaliczki.
      </P>

      <H2 id="veta">Zdanie w umowie, bez którego to tylko papier</H2>
      <Ramecek druh="vzor">
        <p>
          „Wysokość czynszu i zaliczek na usługi jest podana w karcie ewidencyjnej, która stanowi
          załącznik do niniejszej umowy. Wynajmujący jest uprawniony do zmiany wysokości zaliczek na
          usługi w przypadku zmiany ceny usługi, zakresu zużycia lub liczby osób korzystających
          z mieszkania; nową wysokość poda najemcy na piśmie wraz z uzasadnieniem, najpóźniej na jeden
          miesiąc kalendarzowy przed jej wejściem w życie.”
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Bez takiego zdania nowa karta ewidencyjna to tylko papier, a zmianę zaliczek musisz zrobić
          aneksem, który najemca podpisze. Jeśli odmówi podpisu, nadal obowiązują pierwotne zaliczki.
        </p>
      </Ramecek>

      <H2 id="obsah">Co powinno być w karcie ewidencyjnej</H2>
      <Tabulka
        hlavicka={['Pozycja', 'Dlaczego tam jest']}
        radky={[
          ['Oznaczenie mieszkania', 'Adres, numer lokalu, powierzchnia — do rozliczania według powierzchni'],
          ['Najemca i liczba osób', 'Według liczby osób rozlicza się wodę i odpady'],
          ['Czynsz osobno', 'Oddzielnie od zaliczek, ze względu na podatki i rozliczenie'],
          ['Zaliczki na poszczególne usługi', 'Jedna łączna kwota nie pozwala na rozliczenie'],
          ['Łączna miesięczna płatność', 'To, co najemca ma przelać'],
          ['Data obowiązywania', 'Od kiedy obowiązują nowe kwoty'],
        ]}
      />
      <Ramecek druh="priklad">
        <p><strong>Karta ewidencyjna na dzień 1 stycznia 2026 — mieszkanie 2+kk (dwa pokoje z aneksem kuchennym), Opavská 3, Krnov, 2 osoby, 54 m²</strong></p>
        <p>
          Czynsz 20 000 · ogrzewanie 1 800 · ciepła woda 800 · zimna woda 600 · prąd w częściach
          wspólnych 150 · odpady 200 · winda i sprzątanie 450
        </p>
        <p>
          Razem miesięcznie <strong>24 000 CZK</strong>, płatne do 15. dnia miesiąca.
          Zaliczki odpowiadają rozliczeniu za rok 2025 powiększonemu o 8 %.
        </p>
      </Ramecek>
      <P>
        Rozpisane zaliczki są ważniejsze, niż się wydaje. Gdy w karcie jest tylko „zaliczki 4 000 CZK”,
        nie masz z czego wyjść przy <OdkazClanek slug="vyuctovani-sluzeb">rozliczeniu usług</OdkazClanek>,
        a najemca ma pełne prawo zapytać, ile z tego poszło na ogrzewanie.
      </P>

      <H2 id="kdy">Kiedy wystawić nową</H2>
      <Seznam>
        <Polozka>po rocznym rozliczeniu, gdy zaliczki wyraźnie nie wystarczają albo są niepotrzebnie wysokie,</Polozka>
        <Polozka>przy zmianie liczby osób w mieszkaniu,</Polozka>
        <Polozka>przy zmianie ceny u dostawcy albo zmianie zaliczek naliczanych przez wspólnotę właścicieli (SVJ),</Polozka>
        <Polozka>przy zmianie czynszu — ale uwaga, <OdkazClanek slug="zvyseni-najmu">podwyżka ma własne zasady</OdkazClanek>, a karta ewidencyjna ją tylko zapisuje.</Polozka>
      </Seznam>

      <H2 id="doruceni">Jak ją doręczyć</H2>
      <P>
        Na piśmie i tak, żebyś umiał udowodnić doręczenie — listem poleconym, przez skrzynkę danych
        (datová schránka) albo za podpisem na drugim egzemplarzu. Daj najemcy rozsądny czas, zwykle od
        początku następnego miesiąca, nie wstecz. I zawsze napisz powód zmiany; „bo tak” to nie powód,
        „z rozliczenia za rok 2025 wynikła niedopłata 7 600 CZK” — owszem.
      </P>

      <Ramecek druh="housio">
        <p>
          W Housiu wpisujesz czynsz i poszczególne zaliczki przy nieruchomości jako szablon najmu.
          Z niego składa się harmonogram płatności na każdy miesiąc, więc karta ewidencyjna i rozliczenie
          opierają się na tych samych liczbach co miesięczne płatności. Gdy zmienisz zaliczki, nowe
          obowiązują od daty, którą wpiszesz — starsze miesiące zostają takie, jakie były naprawdę.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 października 2026" zdroje={META.zdroje} />
    </>
  )
}
