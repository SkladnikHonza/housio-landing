import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'uzaverka-roku-pronajimatele',
  nadpis: 'Zamknięcie roku wynajmującego w Czechach: co zrobić w grudniu i styczniu (lista 2026/2027)',
  perex: 'Odczyty liczników na 31 grudnia, inflacja i podwyżka czynszu, podatek od nieruchomości, dokumenty do zeznania i rozliczenie usług do końca kwietnia. Wszystkie terminy przełomu roku w jednym miejscu.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 7,
  sekce: [
    { id: 'terminy', nadpis: 'Terminy na pierwsze półrocze 2027' },
    { id: 'prosinec', nadpis: 'Do 31 grudnia' },
    { id: 'leden', nadpis: 'W styczniu' },
    { id: 'jaro', nadpis: 'Od lutego do kwietnia' },
    { id: 'plan', nadpis: 'Zaplanuj rok 2027' },
  ],
  faq: [
    {
      otazka: 'Do kiedy muszę doręczyć najemcy rozliczenie usług za rok 2026?',
      odpoved: 'Najpóźniej w ciągu czterech miesięcy od końca okresu rozliczeniowego. Gdy okresem rozliczeniowym jest rok kalendarzowy, to do 30 kwietnia 2027. Nadpłatę lub niedopłatę wyrównuje się potem w ciągu czterech miesięcy od doręczenia rozliczenia.',
    },
    {
      otazka: 'Kiedy składa się zeznanie podatkowe za rok 2026?',
      odpoved: 'Papierowo do 1 kwietnia 2027, elektronicznie do 3 maja 2027 (1 maja to sobota i święto, 2 maja niedziela), a z doradcą podatkowym do 1 lipca 2027. Termin na wszelki wypadek sprawdź w kalendarzu podatkowym Czeskiej Administracji Finansowej (Finanční správa).',
    },
    {
      otazka: 'Czy muszę co roku składać zeznanie w sprawie podatku od nieruchomości?',
      odpoved: 'Nie, tylko gdy coś się zmieniło, typowo po kupnie lub sprzedaży mieszkania. Za rok 2027 termin to 1 lutego 2027, bo 31 stycznia przypada w niedzielę. Podatek jest płatny do 31 maja 2027.',
    },
    {
      otazka: 'Kiedy mogę podnieść czynsz o inflację za rok 2026?',
      odpoved: 'Zgodnie z klauzulą inflacyjną w umowie, gdy tylko ČSÚ w styczniu 2027 opublikuje średnioroczną stopę inflacji za rok 2026, i od daty, którą określa klauzula. Bez klauzuli obowiązuje procedura ustawowa z propozycją dla najemcy i limitem 20 % w ciągu trzech lat.',
    },
  ],
  zdroje: [
    'ustawa nr 67/2013 Sb., § 7 i § 8',
    '§ 136 i § 33 ustawy nr 280/2009 Sb., ordynacja podatkowa',
    'ustawa nr 338/1992 Sb. o podatku od nieruchomości',
    '§ 2248 i § 2249 kodeksu cywilnego',
  ],
}

export default function UzaverkaRokuPronajimatele() {
  return (
    <>
      <Perex>
        Przełom roku to dla wynajmującego najgęstszy okres. W ciągu czterech miesięcy spotykają się
        odczyty, inflacja, dwa podatki i rozliczenie usług. Nic z tego nie jest skomplikowane, po
        prostu nie można tego przegapić. Tu masz wszystko w kolejności, w jakiej to przyjdzie.
      </Perex>

      <Shrnuti>
        <li>31 grudnia: odczyty liczników i zamknięte zestawienie przychodów i wydatków za rok 2026.</li>
        <li>Styczeń: inflacja za rok 2026, zawiadomienie o podwyżce czynszu, zeznanie w sprawie podatku od nieruchomości do 1 lutego.</li>
        <li>1 kwietnia papierowo, 3 maja elektronicznie: zeznanie w sprawie podatku dochodowego za rok 2026.</li>
        <li>30 kwietnia: rozliczenie usług za rok 2026 doręczone najemcom.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="terminy">Terminy na pierwsze półrocze 2027</H2>
      <Tabulka
        hlavicka={['Termin', 'Co', 'Kogo to dotyczy']}
        radky={[
          ['31 grudnia 2026', 'odczyty wodomierzy i liczników ciepła', 'kto rozlicza usługi za rok kalendarzowy'],
          ['połowa stycznia', 'ČSÚ publikuje średnią inflację za rok 2026', 'kto ma klauzulę inflacyjną'],
          ['1 lutego 2027', 'zeznanie w sprawie podatku od nieruchomości', 'tylko kto w roku 2026 kupił, sprzedał lub przebudował'],
          ['1 kwietnia 2027', 'zeznanie w sprawie podatku dochodowego papierowo', 'wynajmujący powyżej progu obowiązku złożenia zeznania'],
          ['30 kwietnia 2027', 'doręczyć rozliczenie usług za rok 2026', 'kto pobiera zaliczki na usługi'],
          ['3 maja 2027', 'zeznanie w sprawie podatku dochodowego elektronicznie', 'kto składa przez skrzynkę danych lub portal'],
          ['31 maja 2027', 'termin płatności podatku od nieruchomości', 'wszyscy właściciele'],
          ['1 lipca 2027', 'zeznanie z doradcą podatkowym', 'kto składa przez doradcę podatkowego lub adwokata'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Gdy koniec terminu przypada na weekend albo święto, przesuwa się na najbliższy dzień roboczy.
          Dlatego w tym roku 1 lutego zamiast 31 stycznia i 3 maja zamiast 1 maja. Terminy na wszelki
          wypadek sprawdź w kalendarzu podatkowym Administracji Finansowej.
        </p>
      </Ramecek>

      <H2 id="prosinec">Do 31 grudnia</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Odczyty liczników.</strong> Gdy rozliczasz usługi za rok kalendarzowy, odczytaj
          wodomierze i liczniki ciepła na 31 grudnia i sfotografuj je razem z datą. Zdjęcie oszczędzi
          sporu o każdy metr sześcienny. Więcej w haśle <OdkazHeslo slug="odecet-meridel">odczyt liczników</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Sprawdź płatności za cały rok.</strong> Każdy miesiąc przy każdym mieszkaniu:
          harmonogram płatności (předpis) w zestawieniu z tym, co wpłynęło. Niedopłatę z marca łatwo
          ściągnąć w kwietniu, w styczniu następnego roku już trudniej.
        </Polozka>
        <Polozka>
          <strong>Zbierz dokumenty wydatków.</strong> Faktury za naprawy, ubezpieczenie, fundusz
          remontowy, odsetki od kredytu hipotecznego. Jeśli rozliczasz faktyczne wydatki, bez dokumentu
          wydatku nie masz. Co wszystko się liczy, znajdziesz
          w artykule o <OdkazClanek slug="vydaje-z-pronajmu">faktycznych wydatkach</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Drobne naprawy.</strong> Roczny limit liczy się za rok kalendarzowy. Od stycznia
          zaczyna się najemcy znowu od zera. Limity od roku 2026 są w artykule
          o <OdkazClanek slug="drobne-opravy">drobnych naprawach</OdkazClanek>.
        </Polozka>
      </Seznam>

      <H2 id="leden">W styczniu</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Inflacja i podwyżka czynszu.</strong> Jeśli masz w umowie
          <OdkazHeslo slug="inflacni-dolozka"> klauzulę inflacyjną</OdkazHeslo>, poczekaj na
          średnioroczną stopę inflacji, którą Czeski Urząd Statystyczny (ČSÚ) publikuje w połowie
          stycznia. Potem pisemnie zawiadom najemcę o nowej kwocie i dacie, od której obowiązuje,
          dokładnie według klauzuli. Bez klauzuli obowiązuje procedura ustawowa. Oba warianty omawiam
          w artykule <OdkazClanek slug="zvyseni-najmu">o podwyżce czynszu</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Podatek od nieruchomości.</strong> Zeznanie składasz tylko przy zmianie, na przykład
          gdy w roku 2026 kupiłeś mieszkanie. Termin to 1 lutego 2027. Jeśli nic się nie zmieniło,
          niczego nie składasz i tylko płacisz do 31 maja. Gminy mogą zmieniać współczynnik lokalny,
          więc kwota może się zmienić, nawet jeśli niczego nie składałeś. Więcej w artykule
          o <OdkazClanek slug="dan-z-nemovitych-veci">podatku od nieruchomości</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Zaliczki na usługi na rok 2027.</strong> Od stycznia zmieniają się ceny energii. Gdy
          wiesz, że zaliczki nie wystarczą, zmień je od razu, a nie dopiero po rozliczeniu. Jak policzyć
          i zgłosić nową zaliczkę, znajdziesz w artykule o <OdkazClanek slug="zalohy-na-sluzby">zaliczkach na usługi</OdkazClanek>.
        </Polozka>
      </Seznam>

      <H2 id="jaro">Od lutego do kwietnia</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Zeznanie w sprawie podatku dochodowego za rok 2026.</strong> Zdecyduj między 30%
          ryczałtem kosztowym a faktycznymi wydatkami, zsumuj przychody według mieszkań i złóż zeznanie
          do 1 kwietnia, elektronicznie do 3 maja. Procedura jest w artykule o <OdkazClanek slug="dane-z-pronajmu">podatkach
          od najmu</OdkazClanek>, co przekazać księgowej — w artykule
          o <OdkazClanek slug="podklady-pro-ucetni">dokumentach dla księgowej</OdkazClanek>, a policzyć to możesz
          w <OdkazKalkulacka slug="dan-z-pronajmu">kalkulatorze podatku od najmu</OdkazKalkulacka>.
        </Polozka>
        <Polozka>
          <strong>Rozliczenie usług do 30 kwietnia.</strong> Faktyczne koszty w zestawieniu z zaliczkami,
          rozdzielone według liczników. Najemca ma 30 dni na zastrzeżenia, a nadpłatę lub niedopłatę
          wyrównuje się w ciągu czterech miesięcy od doręczenia. Pomoże
          <OdkazKalkulacka slug="vyuctovani-sluzeb"> kalkulator rozliczenia</OdkazKalkulacka>.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Rozliczenie od wspólnoty właścicieli (SVJ) przychodzi często dopiero w marcu albo kwietniu.
          Nie czekaj z najemcami do ostatniego dnia. Termin 30 kwietnia obowiązuje ciebie, nawet jeśli
          zarządca budynku przysłał ci dokumenty późno.
        </p>
      </Ramecek>

      <H2 id="plan">Zaplanuj rok 2027</H2>
      <Seznam>
        <Polozka>
          <strong>Przeglądy:</strong> sprawdź, które wygasają w roku 2027, i zamów technika co najmniej
          dwa miesiące wcześniej. Zestawienie jest w artykule
          o <OdkazClanek slug="povinne-revize">obowiązkowych przeglądach</OdkazClanek>.
        </Polozka>
        <Polozka><strong>Końce umów na czas określony:</strong> przy każdej zanotuj, kiedy zdecydujesz o przedłużeniu. Trzy miesiące milczenia po końcu oznaczają odnowienie najmu.</Polozka>
        <Polozka><strong>Rocznica ubezpieczenia:</strong> polisę mieszkania albo OC zwykle zmienisz lub wypowiesz na rocznicę. Co wynajmujący powinien ubezpieczyć, jest w artykule o <OdkazClanek slug="pojisteni-pronajimaneho-bytu">ubezpieczeniu wynajmowanego mieszkania</OdkazClanek>.</Polozka>
        <Polozka><strong>Kaucje:</strong> sprawdź, czy przy każdej umowie masz zapisaną wysokość i datę przyjęcia.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio trzyma przy każdym mieszkaniu harmonogramy płatności, płatności, wydatki, przeglądy,
          ubezpieczenia i końce umów. Na przełomie roku nie musisz więc niczego zbierać: zestawienie za
          rok i dokumenty dla księgowej pobierzesz jednym eksportem. O kończących się umowach
          i niezapłaconym czynszu Housio powiadomi cię e-mailem.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 grudnia 2026" zdroje={META.zdroje} />
    </>
  )
}
