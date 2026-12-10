import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dane-z-pronajmu',
  nadpis: 'Podatek od najmu mieszkania w Czechach: ryczałt 30 % czy rzeczywiste koszty?',
  perex: 'Policzone na konkretnym mieszkaniu — kiedy opłaca się ryczałt, kiedy wygrywa amortyzacja i odsetki od kredytu hipotecznego, jakie są terminy złożenia zeznania i co przechowywać przez cały rok.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 11,
  sekce: [
    { id: 'kdy', nadpis: 'Kiedy musisz złożyć zeznanie i do kiedy' },
    { id: 'paragraf', nadpis: 'Najem według § 9, nie działalność gospodarcza' },
    { id: 'pausal', nadpis: 'Ryczałt 30 % z limitem 600 000 CZK' },
    { id: 'skutecne', nadpis: 'Rzeczywiste koszty: co wolno ci odliczyć' },
    { id: 'odpisy', nadpis: 'Amortyzacja — pozycja, której ryczałt nigdy nie dogoni' },
    { id: 'srovnani', nadpis: 'Porównanie na jednym mieszkaniu' },
    { id: 'omyly', nadpis: 'Cztery błędy, które kosztują pieniądze' },
    { id: 'doklady', nadpis: 'Co przechowywać przez cały rok' },
  ],
  faq: [
    {
      otazka: 'Czy od najmu płaci się ubezpieczenie społeczne i zdrowotne?',
      odpoved: 'Nie. Przychody z najmu według § 9 nie wchodzą do podstawy wymiaru składek na ubezpieczenie społeczne ani zdrowotne. Właśnie dlatego zwykle nie opłaca się prowadzić wynajmu jako działalności gospodarczej (živnost) — tam składki by się płaciło.',
    },
    {
      otazka: 'Czy mogę co roku zmieniać ryczałt i rzeczywiste koszty?',
      odpoved: 'Sposób wybierasz na cały okres podatkowy i nie można go zmienić w trakcie roku. Między latami możesz przejść na drugi, ale zmiana ma skutki podatkowe — typowo korektę podstawy opodatkowania. Policz ją z wyprzedzeniem, najlepiej z doradcą podatkowym.',
    },
    {
      otazka: 'Jak długo amortyzuje się mieszkanie?',
      odpoved: 'Mieszkanie i budynek mieszkalny należą do piątej grupy amortyzacyjnej, czyli 30 lat. Przy amortyzacji liniowej w pierwszym roku chodzi o niższy procent ceny wejściowej, a w kolejnych latach o stałą kwotę.',
    },
    {
      otazka: 'Czy opodatkowuje się czynsz, którego najemca nie zapłacił?',
      odpoved: 'U osoby fizycznej z przychodami według § 9 opodatkowuje się to, co faktycznie wpłynęło w danym roku. Czynszu należnego, ale niezapłaconego nie opodatkowujesz. Gdy najemca dopłaci go później, opodatkujesz go w roku, w którym przyszła płatność.',
    },
    {
      otazka: 'Czy do wynajmu mieszkania potrzebuję zezwolenia na działalność gospodarczą?',
      odpoved: 'Na zwykły najem długoterminowy nie. Gdy jednak do mieszkania dodajesz usługi takie jak sprzątanie, wymiana pościeli czy recepcja — typowo przy najmie krótkoterminowym przez platformy — chodzi o usługę zakwaterowania, która wymaga zezwolenia na działalność gospodarczą (živnostenské oprávnění).',
    },
  ],
  zdroje: ['§ 9 i § 38g ustawy o podatkach dochodowych', 'informacje Czeskiej Administracji Finansowej (Finanční správa)'],
}

export default function DaneZPronajmu() {
  return (
    <>
      <Perex>
        Przychód z najmu mieszkania opodatkowuje się według <Zakon>§ 9 ustawy o podatkach dochodowych</Zakon> (zákon
        o daních z příjmů). Decyzja, która kosztuje cię najwięcej pieniędzy, jest tylko jedna: czy zastosujesz
        ryczałt 30 %, czy rzeczywiste koszty. Przy mieszkaniu z kredytem hipotecznym różnica spokojnie
        sięga dziesiątek tysięcy rocznie.
      </Perex>

      <Shrnuti>
        <li>Od najmu według § 9 nie płaci się ubezpieczenia społecznego ani zdrowotnego.</li>
        <li>Ryczałt to 30 % przychodów, najwyżej 600 000 CZK — czyli w pełni wykorzystany przy przychodzie do 2 milionów rocznie.</li>
        <li>Rzeczywiste koszty prawie zawsze wygrywają, jeśli masz kredyt hipoteczny albo amortyzujesz.</li>
        <li>Opodatkowuje się to, co naprawdę wpłynęło, a nie to, co było należne.</li>
        <li>Termin to trzy miesiące po końcu roku, elektronicznie cztery, z doradcą sześć.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Kiedy musisz złożyć zeznanie i do kiedy</H2>
      <P>
        Dwie granice, po których to poznasz:
      </P>
      <Seznam>
        <Polozka>
          <strong>Masz etat</strong>, a obok niego przychody z najmu powyżej <strong>20 000 CZK</strong> rocznie?
          Składasz zeznanie, a pracodawca nie zrobi ci rocznego rozliczenia (roční zúčtování).
        </Polozka>
        <Polozka>
          <strong>Nie masz etatu</strong>? Decyduje łączny roczny przychód — zeznanie składa się,
          gdy przekroczy <strong>50 000 CZK</strong>.
        </Polozka>
      </Seznam>
      <Tabulka
        hlavicka={['Jak składasz', 'Termin', 'Dla kogo']}
        radky={[
          ['Papierowo', '3 miesiące po końcu roku (zwykle 1 kwietnia)', 'Kto nie ma skrzynki danych (datová schránka)'],
          ['Elektronicznie', '4 miesiące (zwykle początek maja)', 'Przez skrzynkę danych albo portal'],
          ['Przez doradcę podatkowego', '6 miesięcy (zwykle 1 lipca)', 'Pełnomocnictwo trzeba zgłosić na czas'],
        ]}
      />
      <P>
        Gdy termin wypada w weekend albo święto, przesuwa się na najbliższy dzień roboczy — dlatego
        termin elektroniczny wypada czasem 2, a czasem 4 maja.
      </P>

      <H2 id="paragraf">Najem według § 9, nie działalność gospodarcza</H2>
      <P>
        Zwykły długoterminowy najem mieszkania to przychód z najmu według § 9. To nie jest działalność
        gospodarcza, nie potrzebujesz zezwolenia (živnostenské oprávnění) i nie płacisz od tego składek.
        Granica przesuwa się w chwili, gdy do mieszkania dodasz usługi — sprzątanie, wymianę pościeli,
        recepcję, krótkie pobyty gości. Wtedy chodzi już o usługę zakwaterowania według § 7 ze wszystkimi
        konsekwencjami, jak omawiam w artykule <OdkazClanek slug="kratkodoby-pronajem">o najmie krótkoterminowym</OdkazClanek>.
      </P>

      <H2 id="pausal">Ryczałt 30 % z limitem 600 000 CZK</H2>
      <P>
        Od przychodów odliczasz 30 %, najwyżej jednak 600 000 CZK rocznie. Limit wykorzystasz w pełni przy
        przychodzie 2 milionów koron rocznie; powyżej tej granicy ryczałt już nie rośnie. Nie musisz niczego
        dokumentować ani przechowywać paragonów i prowadzisz tylko ewidencję przychodów.
      </P>
      <P>
        Ryczałt ma sens przy mieszkaniu bez kredytu, które odziedziczyłeś albo dawno spłaciłeś i w którym
        w zeszłym roku niczego nie naprawiałeś. Gdy jednak masz amortyzację albo odsetki, zwykle przegrywa.
      </P>

      <H2 id="skutecne">Rzeczywiste koszty: co wolno ci odliczyć</H2>
      <Seznam>
        <Polozka><strong>Amortyzacja</strong> mieszkania — największa pozycja, patrz niżej.</Polozka>
        <Polozka><strong>Odsetki od kredytu hipotecznego</strong> na zakup wynajmowanego mieszkania (nie kapitał, tylko odsetki).</Polozka>
        <Polozka><strong>Naprawy i konserwacja</strong> — malowanie, naprawa kotła, wymiana baterii.</Polozka>
        <Polozka><strong>Ubezpieczenie</strong> nieruchomości i odpowiedzialności cywilnej.</Polozka>
        <Polozka><strong>Podatek od nieruchomości</strong> (daň z nemovitých věcí) za wynajmowane mieszkanie.</Polozka>
        <Polozka><strong>Wpłaty na fundusz remontowy</strong> (fond oprav) w zakresie, w jakim chodzi o koszty napraw i zarządu.</Polozka>
        <Polozka><strong>Wynagrodzenie zarządcy</strong>, prowizja pośrednika za znalezienie najemcy, ogłoszenia.</Polozka>
        <Polozka><strong>Opłaty bankowe</strong> za konto prowadzone do najmu, opłaty pocztowe, dojazdy do mieszkania.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Ulepszenie techniczne (technické zhodnocení) to nie naprawa.</strong> Nowej zabudowy kuchennej,
          docieplenia czy przebudowy łazienki nie wrzucasz do kosztów od razu — podnoszą cenę wejściową
          i się je amortyzuje. Granica to 80 000 CZK za okres podatkowy na jednym składniku majątku.
        </p>
      </Ramecek>
      <P>
        Szczegółowe omówienie poszczególnych pozycji i dokumentów znajdziesz w artykule
        o <OdkazClanek slug="vydaje-z-pronajmu">rzeczywistych kosztach najmu</OdkazClanek>.
      </P>

      <H2 id="odpisy">Amortyzacja — pozycja, której ryczałt nigdy nie dogoni</H2>
      <P>
        Mieszkanie należy do piątej grupy amortyzacyjnej, amortyzuje się je więc 30 lat. Ceną wejściową jest
        cena nabycia mieszkania; wartości gruntu się nie amortyzuje, więc przy domu jednorodzinnym trzeba
        cenę rozdzielić.
      </P>
      <Ramecek druh="priklad">
        <p>
          Mieszkanie kupione za 2 400 000 CZK. Przy amortyzacji liniowej roczny odpis w kolejnych latach
          wynosi mniej więcej <strong>80 000 CZK</strong>. O tyle co roku zmniejsza ci się podstawa
          opodatkowania, choć niczego nie płacisz — pieniądze wydałeś przy zakupie.
        </p>
      </Ramecek>
      <P>
        Jeśli kupiłeś mieszkanie znacznie wcześniej, niż zacząłeś je wynajmować, istnieją szczególne zasady
        ustalania ceny wejściowej. To dokładnie pytanie do księgowej — różnica w amortyzacji może być
        spora, a źle ustalona cena wejściowa ciągnie się przez całe trzydzieści lat.
      </P>

      <H2 id="srovnani">Porównanie na jednym mieszkaniu</H2>
      <Ramecek druh="priklad">
        <p>
          <strong>Czynsz 20 000 CZK miesięcznie, czyli 240 000 CZK rocznie.</strong>
        </p>
        <p>
          <strong>Ryczałt:</strong> koszty 72 000 CZK, podstawa opodatkowania 168 000 CZK, podatek 15 % =
          <strong> 25 200 CZK</strong>.
        </p>
        <p>
          <strong>Rzeczywiste koszty:</strong> amortyzacja 80 000 + odsetki od kredytu 48 000 + naprawy 25 000
          + ubezpieczenie 4 000 + podatek od nieruchomości 1 500 = 158 500 CZK. Podstawa opodatkowania 81 500 CZK,
          podatek 15 % = <strong>12 225 CZK</strong>.
        </p>
        <p>
          Różnica <strong>12 975 CZK rocznie</strong>, czyli prawie siedem miesięcznych czynszów w ciągu dziesięciu lat.
        </p>
      </Ramecek>
      <P>
        Stawka podatku wynosi 15 % dla części podstawy opodatkowania do 36-krotności przeciętnego wynagrodzenia
        i 23 % powyżej tej granicy. Przy jednym wynajmowanym mieszkaniu do wyższej stawki zwykle nie dojdziesz,
        chyba że masz do tego wysoki dochód z etatu.
      </P>

      <H2 id="omyly">Cztery błędy, które kosztują pieniądze</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Zaliczki na usługi nie są twoim przychodem</strong>, jeśli tylko je pobierasz, płacisz z nich
          dostawcom i na koniec roku rozliczasz. Przychodem jest czynsz.
        </Polozka>
        <Polozka>
          <strong>Kaucja (jistota) nie jest przychodem</strong> — to zwrotna zaliczka. Przychodem staje się dopiero
          w chwili, gdy coś z niej zasadnie zatrzymasz.
        </Polozka>
        <Polozka>
          <strong>Niezapłaconego czynszu nie opodatkowujesz.</strong> Opodatkowuje się to, co faktycznie wpłynęło w danym roku.
        </Polozka>
        <Polozka>
          <strong>Ryczałt nie oznacza braku ewidencji.</strong> Wysokość przychodów i tak musisz umieć udokumentować —
          typowo wyciągiem z konta.
        </Polozka>
      </Seznam>

      <H2 id="doklady">Co przechowywać przez cały rok</H2>
      <Seznam>
        <Polozka>zestawienie otrzymanych płatności według miesięcy i mieszkań,</Polozka>
        <Polozka>faktury za naprawy i konserwację z datą i dostawcą,</Polozka>
        <Polozka>roczne rozliczenie usług i rozliczenie od wspólnoty właścicieli (SVJ),</Polozka>
        <Polozka>zaświadczenie banku o zapłaconych odsetkach,</Polozka>
        <Polozka>umowy ubezpieczenia i potwierdzenie zapłaty podatku od nieruchomości,</Polozka>
        <Polozka>umowę kupna i dokumenty dotyczące ulepszeń technicznych ze względu na amortyzację.</Polozka>
      </Seznam>
      <P>
        Dokumenty przechowuje się długo — przy płatnościach związanych z VAT chodzi o dziesięć lat od końca
        okresu podatkowego, w którym płatność nastąpiła. W praktyce oznacza to: niczego nie kasuj.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio potrafi pobrać jeden skoroszyt ze wszystkim, co masz przy nieruchomości za cały czas — otrzymane
          płatności według miesięcy, wydatki z dostawcami i kategoriami, umowy, ubezpieczenia i przeglądy.
          Księgowa dostaje więc materiały do zeznania jednym kliknięciem zamiast składania ich z e-maili
          i wyciągów bankowych. A ponieważ ewidencjonuje się to, co naprawdę wpłynęło, liczby zgadzają się z tym,
          co ma być opodatkowane.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          Nie chcesz liczyć ręcznie? Skorzystaj z <OdkazKalkulacka slug="dan-z-pronajmu">kalkulatora podatku od najmu</OdkazKalkulacka> —
          liczy bezpośrednio w przeglądarce, nic nigdzie nie jest wysyłane.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 października 2026" zdroje={META.zdroje} />
    </>
  )
}
