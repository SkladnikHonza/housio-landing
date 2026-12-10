import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dan-pri-prodeji-bytu',
  nadpis: 'Podatek od sprzedaży mieszkania w Czechach: pięć lat, dziesięć lat czy wcale',
  perex: 'Test czasowy w 2021 roku wydłużono z pięciu do dziesięciu lat — ale tylko dla mieszkań nabytych od tego czasu. Przy starszych nadal obowiązuje pięcioletni. Kiedy dochód ze sprzedaży jest zwolniony, co robić, gdy testu nie spełnisz, i jak liczy się podstawę opodatkowania.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 9,
  sekce: [
    { id: 'tri-cesty', nadpis: 'Trzy drogi do zwolnienia' },
    { id: 'casovy-test', nadpis: 'Test czasowy: pięć czy dziesięć lat' },
    { id: 'bydliste', nadpis: 'Dwa lata zamieszkania' },
    { id: 'bytova-potreba', nadpis: 'Pieniądze przeznaczone na własne mieszkanie' },
    { id: 'zaklad', nadpis: 'Gdy nie jesteś zwolniony: jak liczy się podatek' },
    { id: 'chyby', nadpis: 'Cztery błędy, które kosztują setki tysięcy' },
  ],
  faq: [
    {
      otazka: 'Czy moje mieszkanie podlega testowi pięcioletniemu, czy dziesięcioletniemu?',
      odpoved: 'Decyduje dzień nabycia prawa własności. Przy nieruchomościach nabytych do 31 grudnia 2020 roku obowiązuje pierwotny test pięcioletni, przy nabytych od 1 stycznia 2021 roku dziesięcioletni. Wynika to z przepisu przejściowego ustawy nr 386/2020 Sb.',
    },
    {
      otazka: 'Od kiedy liczy się okres — od podpisania umowy czy od wpisu do katastru?',
      odpoved: 'Od nabycia prawa własności, czyli od skutków prawnych wpisu do katastru nieruchomości. Następują one z dniem złożenia wniosku o wpis, a nie z dniem, w którym kataster wydał decyzję. Sam dzień podpisania umowy kupna nie jest decydujący.',
    },
    {
      otazka: 'Czy muszę wykazać sprzedaż w zeznaniu, nawet jeśli jest zwolniona?',
      odpoved: 'Zwolnionego dochodu nie wykazujesz w zeznaniu. Uważaj jednak na obowiązek zgłoszenia zwolnionych dochodów powyżej 5 milionów koron — wypełnisz go osobnym zawiadomieniem do urzędu skarbowego, a nie zeznaniem.',
    },
    {
      otazka: 'Czy nadal płaci się podatek od nabycia nieruchomości?',
      odpoved: 'Nie. Został zniesiony ustawą nr 386/2020 Sb., a wygasły też obowiązki, przy których termin złożenia zeznania upłynął od 31 marca 2020 roku. Kupujący nie płaci więc nic z owych czterech procent ceny.',
    },
    {
      otazka: 'Co jeśli sprzedam mieszkanie ze stratą?',
      odpoved: 'Straty ze sprzedaży nieruchomości według § 10 nie można rozliczyć z innymi rodzajami dochodów. Można ją tylko potrącić z innym dochodem tego samego rodzaju w tym samym roku — czyli z zyskiem z innej sprzedaży.',
    },
    {
      otazka: 'Czy test się skraca, gdy mieszkanie odziedziczyłem?',
      odpoved: 'Przy dziedziczeniu po krewnym w linii prostej lub po małżonku okres skraca się o czas, przez który nieruchomość w sposób udokumentowany posiadał spadkodawca. Przy pozostałych spadkodawcach się nie skraca.',
    },
  ],
  zdroje: [
    '§ 4 ust. 1 lit. a) i b) czeskiej ustawy o podatkach dochodowych',
    'ustawa nr 386/2020 Sb. (zniesienie podatku od nabycia, przepisy przejściowe)',
    '§ 10 i § 38v czeskiej ustawy o podatkach dochodowych',
  ],
}

export default function DanPriProdejiBytu() {
  return (
    <>
      <Perex>
        Większość sprzedaży mieszkań jest zwolniona z podatku. „Większość” to jednak słaba pociecha, gdy akurat
        się w niej nie mieścisz — przy mieszkaniu za pięć milionów koron chodzi o setki tysięcy.
      </Perex>

      <Shrnuti>
        <li>Nabyte do końca 2020 roku → test czasowy 5 lat. Od 2021 roku → 10 lat.</li>
        <li>Dwa lata zamieszkania w mieszkaniu zwalniają bez względu na test czasowy.</li>
        <li>Przeznaczenie pieniędzy na własne potrzeby mieszkaniowe zwalnia także przy niespełnionym teście.</li>
        <li>Podatek od nabycia nieruchomości zniesiono, kupujący nie płaci nic.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="tri-cesty">Trzy drogi do zwolnienia</H2>
      <P>
        Czeska ustawa o podatkach dochodowych oferuje trzy odrębne powody, dla których nie musisz opodatkować dochodu ze sprzedaży. Wystarczy spełnić
        jeden z nich.
      </P>
      <Tabulka
        hlavicka={['Droga', 'Warunek', 'Gdzie w ustawie']}
        radky={[
          ['Test czasowy', 'byłeś właścicielem przez 5 lub 10 lat, zależnie od daty nabycia', '§ 4 ust. 1 lit. b)'],
          ['Miejsce zamieszkania', 'mieszkałeś w mieszkaniu przez ostatnie 2 lata przed sprzedażą', '§ 4 ust. 1 lit. a)'],
          ['Potrzeby mieszkaniowe', 'pieniądze przeznaczysz na zaspokojenie własnych potrzeb mieszkaniowych', '§ 4 ust. 1 lit. a) i b)'],
        ]}
      />
      <P>
        Przy mieszkaniu inwestycyjnym, w którym nigdy nie mieszkałeś, a pieniądze chcesz wykorzystać gdzie indziej, zostaje
        tylko jedna — test czasowy. Dlatego mówi się o nim najwięcej.
      </P>

      <H2 id="casovy-test">Test czasowy: pięć czy dziesięć lat</H2>
      <P>
        Do 2020 roku test czasowy (časový test) był pięcioletni. Ustawa nr 386/2020 Sb. od 1 stycznia 2021 roku wydłużyła go
        do dziesięciu lat. Kluczowe jest to, co stoi w jej przepisie przejściowym: przy nieruchomości nabytej
        <strong> przed</strong> wejściem zmiany w życie stosuje się zwolnienie według dotychczasowego brzmienia.
      </P>
      <Ramecek druh="priklad">
        <p>
          Mieszkanie kupione we wrześniu 2019 roku → obowiązuje test pięcioletni, od września 2024 roku sprzedaż jest zwolniona.<br />
          Mieszkanie kupione w lutym 2021 roku → obowiązuje test dziesięcioletni, zwolnienie dopiero od lutego 2031 roku.<br />
          Dwaj sąsiedzi, prawie takie same mieszkania, różnica pięciu lat.
        </p>
      </Ramecek>
      <P>
        Okres liczy się od <strong>nabycia prawa własności</strong>, a przy nieruchomości
        wpisanej do katastru jest to dzień, z którym nastąpiły skutki prawne wpisu — czyli dzień złożenia wniosku
        o wpis. Nie dzień podpisania umowy kupna i nie dzień, w którym kataster wydał decyzję.
      </P>
      <Ramecek druh="pozor">
        <p>
          <Zakon>§ 4</Zakon> ma przy obu testach wyjątek, o którym się zapomina: zwolnienie
          nie dotyczy nieruchomości, które są lub w decydującym okresie były zaliczone do majątku
          firmowego. Przy teście pięcioletnim to 2 lata od wycofania, przy dziesięcioletnim 10 lat przed
          sprzedażą. Jeśli miałeś mieszkanie w majątku firmowym jako osoba prowadząca działalność gospodarczą (OSVČ), uwzględnij to osobno.
        </p>
      </Ramecek>

      <H2 id="bydliste">Dwa lata zamieszkania</H2>
      <P>
        Druga droga dotyczy własnego mieszkania: jeśli miałeś w mieszkaniu <strong>miejsce zamieszkania co najmniej przez 2 lata
        bezpośrednio przed sprzedażą</strong>, dochód jest zwolniony bez względu na to, jak długo
        mieszkanie posiadasz.
      </P>
      <P>
        Miejsce zamieszkania (bydliště) to nie to samo co pobyt stały (trvalý pobyt) zameldowany w urzędzie. To miejsce, w którym faktycznie
        przebywasz z zamiarem życia tam — pobyt stały jest tylko jednym z dowodów. Urząd skarbowy patrzy
        także na to, dokąd przychodzi ci poczta, gdzie masz zawarte umowy na energię i gdzie realnie mieszkałeś.
      </P>
      <P>
        Przy mieszkaniu inwestycyjnym ta droga z reguły nie wchodzi w grę. Wspominam o niej dlatego, że
        przydaje się w chwili, gdy decydujesz, które z dwóch mieszkań sprzedać.
      </P>

      <H2 id="bytova-potreba">Pieniądze przeznaczone na własne mieszkanie</H2>
      <P>
        Trzecia droga to hamulec bezpieczeństwa: nawet jeśli testu nie spełnisz, dochód jest zwolniony, jeśli uzyskane
        środki <strong>przeznaczysz na zaspokojenie własnych potrzeb mieszkaniowych (bytová potřeba)</strong>.
      </P>
      <Seznam>
        <Polozka>
          <strong>Musi chodzić o twoje własne potrzeby mieszkaniowe</strong>, a nie o mieszkanie dla dzieci czy rodziców
          ani o kolejne mieszkanie inwestycyjne.
        </Polozka>
        <Polozka>
          <strong>Wykorzystanie jest związane terminami</strong> i trzeba je zgłosić urzędowi skarbowemu.
          To punkt, w którym opłaca się jedna konsultacja z doradcą podatkowym, zanim podpiszesz
          umowę kupna — a nie dopiero w marcu przy zeznaniu.
        </Polozka>
        <Polozka>
          <strong>Spłata kredytu hipotecznego</strong> na własne mieszkanie jest uznawana za potrzebę mieszkaniową.
          Spłata kredytu na wynajmowane mieszkanie nie.
        </Polozka>
      </Seznam>

      <H2 id="zaklad">Gdy nie jesteś zwolniony: jak liczy się podatek</H2>
      <P>
        Niezwolniony dochód ze sprzedaży nieruchomości należy do pozostałych dochodów (ostatní příjmy)
        według <Zakon>§ 10</Zakon>. Podstawą opodatkowania jest różnica między dochodem a wydatkami.
      </P>
      <Tabulka
        hlavicka={['Co się odlicza', 'Uwaga']}
        radky={[
          ['Cena kupna, za którą nabyłeś mieszkanie', 'przy odziedziczonym i darowanym postępuje się inaczej'],
          ['Udokumentowane koszty napraw i konserwacji', 'trzeba mieć dokumenty'],
          ['Ulepszenie techniczne (technické zhodnocení)', 'remont, który zwiększył wartość'],
          ['Koszty związane ze sprzedażą', 'prowizja, operat szacunkowy, usługi prawne'],
          ['Odpisy amortyzacyjne, jeśli amortyzowałeś mieszkanie', 'nie są dodatkową pozycją — przeciwnie, cenę nabycia pomniejsza się o dokonane odpisy'],
        ]}
      />
      <P>
        Ostatni wiersz jest przy mieszkaniach inwestycyjnych istotny. Jeśli mieszkanie
        <OdkazHeslo slug="odpis"> amortyzowałeś</OdkazHeslo> i obniżałeś tym sobie podatek od najmu, przy sprzedaży
        to się odbije — odliczysz tylko wartość rezydualną, a nie całą cenę nabycia. Oszczędność podatkowa z amortyzacji
        częściowo więc wraca.
      </P>
      <P>
        Wynik opodatkowuje się stawką zależną od twojej łącznej podstawy: 15 %, a powyżej ustawowego limitu 23 %.
        Jednorazowa sprzedaż mieszkania potrafi przy tym wypchnąć podstawę do wyższej stawki — i to dokładnie
        sytuacja, w której warto zapytać doradcę z wyprzedzeniem.
      </P>

      <H2 id="chyby">Cztery błędy, które kosztują setki tysięcy</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Liczyć test od podpisania umowy.</strong> Liczy się od skutków prawnych wpisu.
          Kilka tygodni przesądzi, czy jesteś w środku, czy na zewnątrz.
        </Polozka>
        <Polozka>
          <strong>Nie wiedzieć o przyszłej sprzedaży.</strong> Ustawa reguluje też przypadek, gdy sprzedaż
          następuje dopiero po upływie testu, ale <strong>umowa przedwstępna sprzedaży</strong> została
          zawarta wcześniej. Zwolnienie nie dotyczy takiego dochodu. Przesunięcie podpisania umowy
          rezerwacyjnej o dwa miesiące może więc nie wystarczyć.
        </Polozka>
        <Polozka>
          <strong>Wyrzucić dokumenty z remontu.</strong> Faktury za nową łazienkę obniżają podstawę
          opodatkowania. Bez nich zapłacisz od całej różnicy. Przechowuj je przez cały okres posiadania.
        </Polozka>
        <Polozka>
          <strong>Zapomnieć o zgłoszeniu zwolnionego dochodu.</strong> Zwolniony dochód powyżej
          5 milionów koron zgłasza się urzędowi skarbowemu (finanční úřad) według <Zakon>§ 38v</Zakon>, nawet jeśli się go nie opodatkowuje.
          Za niedopełnienie grozi kara.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Dobra wiadomość na koniec: <strong>podatek od nabycia nieruchomości (daň z nabytí nemovitých věcí) już nie istnieje.</strong>{' '}
          Zniosła go ustawa nr 386/2020 Sb., więc kupujący nie płaci nic z czterech procent ceny.
          Jeśli ktoś przy sprzedaży na niego zwraca uwagę, opiera się na nieaktualnych informacjach.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          W Housio masz przy mieszkaniu cenę nabycia, koszt remontu i załączone faktury za naprawy —
          czyli dokładnie to, co przy sprzedaży odliczasz od dochodu. Eksport do Excela zrobi z tego
          materiał dla doradcy podatkowego w kilka sekund, zamiast wieczoru nad segregatorami.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 października 2026" zdroje={META.zdroje} />
    </>
  )
}
