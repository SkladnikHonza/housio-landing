import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'podklady-pro-ucetni',
  nadpis: 'Dokumenty dla księgowej w Czechach: jak bez chaosu przekazać najem za cały rok',
  perex: 'Przychody według mieszkań i miesięcy, czynsz oddzielnie od zaliczek, wydatki z dokumentami, odpisy, odsetki od kredytu hipotecznego i udziały współwłaścicieli. Czego księgowa potrzebuje do zeznania z najmu, jak zebrać to w jednej tabeli i do kiedy to wysłać.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-potrebuje', nadpis: 'Co księgowa musi wiedzieć' },
    { id: 'prijmy', nadpis: 'Przychody: czynsz osobno, zaliczki osobno' },
    { id: 'vydaje', nadpis: 'Wydatki, odpisy i odsetki' },
    { id: 'vlastnici', nadpis: 'Współwłaściciele i małżonkowie' },
    { id: 'tabulka', nadpis: 'Jak zbudować tabelę' },
    { id: 'chyby', nadpis: 'Najczęstsze błędy' },
    { id: 'terminy', nadpis: 'Terminy i e-mail do księgowej' },
  ],
  faq: [
    {
      otazka: 'Czy zaliczki na usługi należą do przychodów z najmu?',
      odpoved: 'Z reguły nie. Według wykładni czeskiej administracji skarbowej (wytyczna GFŘ D-59) zaliczek, które wynajmujący tylko przekazuje dostawcom i po roku rozlicza z rzeczywistymi kosztami, nie wlicza się do przychodów, a koszty tych usług nie są wydatkiem. Inaczej jest przy ryczałcie za usługi bez rozliczenia albo przy usługach, które świadczysz sam.',
    },
    {
      otazka: 'Do kiedy muszę dać księgowej dokumenty, gdy zeznanie składa doradca podatkowy?',
      odpoved: 'Ustawowy termin przy doradcy to sześć miesięcy po końcu roku, za 2026 rok więc do 1 lipca 2027 roku. Zeznanie musi jednak naprawdę złożyć doradca, którego upoważniłeś. Termin na dokumenty uzgodnij z nim, zwykle chce mieć wszystko najpóźniej w maju.',
    },
    {
      otazka: 'Czy pełnomocnictwo dla doradcy musi być w urzędzie skarbowym do 1 kwietnia?',
      odpoved: 'Od 2021 roku już nie. Przedłużony termin obowiązuje, gdy nie złożysz zeznania w podstawowym terminie, a następnie złoży je doradca, którego upoważniłeś. Pełnomocnictwo podpisz jednak na czas i nie zostawiaj tego na ostatnią chwilę, doradca musi z nim planować.',
    },
    {
      otazka: 'Jak opodatkowany jest najem mieszkania, które małżonkowie mają we wspólności majątkowej?',
      odpoved: 'Przychody z najmu z majątku wspólnego małżonków opodatkowuje według § 9 ust. 2 ustawy o podatkach dochodowych tylko jedno z nich. Małżonkowie wybierają, kto to będzie, a ta osoba wykazuje całe przychody i wydatki. Przy współwłasności w częściach ułamkowych przychody i wydatki dzieli się według udziałów.',
    },
    {
      otazka: 'Czy wystarczy wysłać księgowej wyciągi z banku?',
      odpoved: 'Jako dowód tak, jako zestawienie nie. Z wyciągu nie pozna, która płatność należy do którego mieszkania, ile z niej to czynsz, a ile zaliczki, i czy nie chodzi o zwróconą kaucję. Księgowa składa to wtedy sama, a ty jej za to płacisz.',
    },
  ],
  zdroje: [
    '§ 9 i § 12 ustawy nr 586/1992 Sb. o podatkach dochodowych',
    '§ 136 ustawy nr 280/2009 Sb., ordynacja podatkowa',
    'wytyczna Generalnej Dyrekcji Finansowej GFŘ D-59 (wykładnia dotycząca zaliczek na usługi przy najmie)',
  ],
}

export default function PodkladyProUcetni() {
  return (
    <>
      <Perex>
        Księgowa zrobi ci zeznanie z najmu w godzinę albo w trzy. Różnica nie polega na tym, jak jest zdolna,
        ale na tym, co jej wyślesz. Pudło paragonów i wyciąg z konta oznaczają, że będzie szukać, dopytywać
        i liczyć sobie za to. Tabela według mieszkań i miesięcy z załączonymi dokumentami oznacza, że tylko sprawdzi
        i wypełni.
      </Perex>

      <Shrnuti>
        <li>Przychody podaj według mieszkań i miesięcy, a czynsz oddziel od zaliczek na usługi.</li>
        <li>Wydatki z dokumentami, cenę nabycia mieszkania ze względu na odpisy i zaświadczenie banku o odsetkach.</li>
        <li>Napisz, kto jest właścicielem i w jakim udziale. U małżonków, które z nich będzie opodatkowywać najem.</li>
        <li>Z doradcą podatkowym masz na zeznanie za 2026 rok czas do 1 lipca 2027 roku, ale dokumenty chce wcześniej.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-potrebuje">Co księgowa musi wiedzieć</H2>
      <P>
        Przychody z najmu mieszkania to <OdkazHeslo slug="prijem-podle-paragrafu-9">przychody według § 9</OdkazHeslo> czeskiej ustawy
        o podatkach dochodowych. Księgowa musi z nich obliczyć częściową podstawę opodatkowania, a do tego musi znać
        odpowiedzi na kilka pytań. Im więcej dostanie od razu, tym mniej będzie dopytywać:
      </P>
      <Seznam cislovany>
        <Polozka><strong>Które mieszkania</strong> wynajmowałeś w danym roku, od kiedy i do kiedy. Puste miesiące też.</Polozka>
        <Polozka><strong>Ile faktycznie wpłynęło</strong> z czynszu, według mieszkań i miesięcy.</Polozka>
        <Polozka><strong>Jak rozwiązujesz usługi:</strong> zaliczki z rocznym rozliczeniem, ryczałt czy najemca sam płaci za energię.</Polozka>
        <Polozka><strong>Jakie masz wydatki</strong> i czym je udokumentujesz.</Polozka>
        <Polozka><strong>Kiedy i za ile</strong> nabyłeś mieszkanie i czy jest amortyzowane. Przy nowym mieszkaniu umowę kupna.</Polozka>
        <Polozka><strong>Odsetki od kredytu hipotecznego</strong> na zakup mieszkania, z zaświadczeniem banku.</Polozka>
        <Polozka><strong>Kto jest właścicielem</strong> i czy masz współwłaściciela.</Polozka>
        <Polozka><strong>Co się zmieniło</strong> w porównaniu z zeszłym rokiem: nowe mieszkanie, sprzedaż, remont, nowy najemca.</Polozka>
      </Seznam>
      <P>
        Na tej podstawie księgowa zdecyduje też, czy w tym roku bardziej opłaca ci się 30%
        <OdkazHeslo slug="vydajovy-pausal"> ryczałt kosztowy</OdkazHeslo>,
        czy <OdkazHeslo slug="skutecne-vydaje">rzeczywiste wydatki</OdkazHeslo>. Bez liczb nie wie tego nawet ona.
      </P>

      <H2 id="prijmy">Przychody: czynsz osobno, zaliczki osobno</H2>
      <P>
        Opodatkowuje się to, co w danym roku faktycznie wpłynęło, a nie to, co najemca był ci winien. Czynsz zapłacony
        w styczniu 2027 roku za grudzień 2026 roku należy do przychodów 2027 roku. Księgowa musi więc widzieć,
        kiedy płatność naprawdę dotarła, a nie tylko naliczenie.
      </P>
      <H3>Zaliczki na usługi</H3>
      <P>
        Tu powstaje najwięcej niejasności. Czeska administracja skarbowa (Finanční správa) w swojej wykładni (wytyczna GFŘ D-59) mówi, że
        <OdkazHeslo slug="zalohy-na-sluzby"> zaliczek na usługi</OdkazHeslo> (zálohy na služby), które pobierasz, płacisz
        z nich dostawcom i po roku rozliczasz z rzeczywistymi kosztami, nie wliczasz do przychodów.
        Koszty tych usług nie są wtedy także twoim wydatkiem. Jedno i drugie pozostaje poza zeznaniem.
      </P>
      <Seznam>
        <Polozka>
          <strong>Zaliczki z rocznym rozliczeniem:</strong> nie należą do przychodów, ale księgowa chce widzieć,
          że masz je oddzielone od czynszu. Nadpłata, którą zwracasz najemcy, i niedopłata, którą
          dopłaca, dotyczą usług, a nie czynszu.
        </Polozka>
        <Polozka>
          <strong>Ryczałt za usługi bez rozliczenia:</strong> to już nie są zaliczki. Zwykle traktuje się go jako
          część przychodu, a koszty usług jako wydatek. Jak dokładnie zrobić to u ciebie, zdecyduje księgowa.
        </Polozka>
        <Polozka>
          <strong>Usługi, które świadczysz sam</strong> (na przykład sprzątanie lub internet po cenie, którą
          ustalasz ty): według tej samej wytycznej zaliczki na nie są twoim przychodem.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Gdy w tabeli masz tylko „wpłynęło 18 500 CZK”, księgowa nie wie, ile z tego to czynsz. Wyślij
          rozpis: czynsz 13 000 CZK, zaliczki 5 500 CZK. Rozpis wynika z naliczenia w umowie lub
          z <OdkazHeslo slug="evidencni-list">karty ewidencyjnej</OdkazHeslo>.
        </p>
      </Ramecek>
      <H3>Co nie należy do przychodów</H3>
      <Seznam>
        <Polozka><strong>Kaucja.</strong> To zwrotne <OdkazHeslo slug="jistota">zabezpieczenie</OdkazHeslo> (jistota). Przychodem staje się dopiero część, którą słusznie zatrzymasz, na przykład na zaległy czynsz.</Polozka>
        <Polozka><strong>Zwrócone nadpłaty</strong> od wspólnoty właścicieli (SVJ) lub dostawców, które należą do najemcy.</Polozka>
        <Polozka><strong>Spłata długu z zeszłego roku</strong> należy do przychodów, ale roku, w którym wpłynęła. Dopisz to przy niej, żeby księgowa nie zastanawiała się, dlaczego w styczniu wpłynęły ci dwie płatności.</Polozka>
      </Seznam>

      <H2 id="vydaje">Wydatki, odpisy i odsetki</H2>
      <P>
        Jeśli rozliczasz rzeczywiste wydatki, wydatku bez dokumentu nie masz. Przy każdym księgowa potrzebuje daty,
        kwoty, mieszkania, do którego należy, i tego, czym był. Typowo:
      </P>
      <Seznam>
        <Polozka>naprawy i konserwacja z fakturą lub paragonem,</Polozka>
        <Polozka>ubezpieczenie mieszkania i OC z tytułu własności,</Polozka>
        <Polozka>podatek od nieruchomości,</Polozka>
        <Polozka>płatności na rzecz wspólnoty i wynagrodzenie zarządcy (które z płatności na rzecz wspólnoty są wydatkiem, oceni księgowa),</Polozka>
        <Polozka>przeglądy, ogłoszenia, opłaty za prowadzenie konta do najmu,</Polozka>
        <Polozka>wyposażenie mieszkania (pralka, lodówka) z fakturą.</Polozka>
      </Seznam>
      <P>
        Duże prace budowlane to przypadek szczególny. To, co jest
        <OdkazHeslo slug="technicke-zhodnoceni"> ulepszeniem technicznym</OdkazHeslo> (technické zhodnocení), nie trafia do wydatków
        jednorazowo, ale podwyższa cenę nabycia i jest amortyzowane. Gdzie jest granica między naprawą a ulepszeniem,
        niech oceni księgowa. Wyślij jej więc całą fakturę, a nie tylko sumę.
      </P>
      <H3>Odpisy</H3>
      <P>
        <OdkazHeslo slug="odpis">Odpis amortyzacyjny</OdkazHeslo> bywa największym wydatkiem, a ryczałt go nie uwzględnia.
        Księgowa potrzebuje ceny nabycia mieszkania: umowy kupna, kosztów związanych z nabyciem i dokumentów
        do późniejszego ulepszenia technicznego. W kolejnych latach już tylko informacji, że nic się nie zmieniło,
        i zeszłorocznej wartości rezydualnej. Jeśli wynajmujesz pierwszy rok, napisz, od kiedy. Jeśli miałeś mieszkanie
        wcześniej, niż zacząłeś je wynajmować, zwróć jej na to uwagę, cenę nabycia ustala się wtedy inaczej.
        Szacunek zrobisz w <OdkazKalkulacka slug="odpisy-nemovitosti">kalkulatorze odpisów</OdkazKalkulacka>.
      </P>
      <H3>Odsetki od kredytu hipotecznego</H3>
      <P>
        Wydatkiem są tylko odsetki od kredytu na zakup wynajmowanego mieszkania, a nie spłata kapitału. Bank
        wystawia zaświadczenie o zapłaconych odsetkach za rok kalendarzowy, zwykle na początku roku
        i często tylko w bankowości internetowej. Pobierz je i dołącz. Gdy jeden kredyt hipoteczny finansował
        dwa mieszkania albo też twoje własne mieszkanie, napisz to, odsetki trzeba wtedy podzielić.
      </P>

      <H2 id="vlastnici">Współwłaściciele i małżonkowie</H2>
      <P>
        To, kto jest właścicielem, zmienia, kto płaci podatek i ile. Napisz to księgowej od razu w pierwszym zdaniu, a nie
        dopiero gdy zapyta.
      </P>
      <Tabulka
        hlavicka={['Sytuacja', 'Kto płaci podatek', 'Czego potrzebuje księgowa']}
        radky={[
          ['Mieszkanie we wspólności majątkowej małżonków', 'tylko jedno z małżonków, całe przychody i wydatki', 'kto z was to będzie'],
          ['Współwłasność w częściach ułamkowych (na przykład rodzeństwo)', 'każdy od swojego udziału', 'wielkości udziałów i czy przychody i wydatki dzieli się według nich'],
          ['Mieszkanie należy tylko do ciebie', 'ty', 'nic więcej'],
        ]}
      />
      <P>
        U małżonków mówi o tym <Zakon>§ 9 ust. 2 ustawy o podatkach dochodowych</Zakon>: przychody z najmu z majątku wspólnego opodatkowuje
        tylko jedno z nich. U współwłaścicieli obowiązuje <Zakon>§ 12 ust. 2 ustawy o podatkach dochodowych</Zakon>: jeśli przychodów
        i wydatków nie podzielą według udziałów we współwłasności, mogą rozliczyć tylko udokumentowane wydatki, a nie
        ryczałt. Gdy więc brat pobiera cały czynsz, a ty płacisz za naprawy, powiedz to księgowej z góry.
      </P>

      <H2 id="tabulka">Jak zbudować tabelę</H2>
      <P>
        Najlepiej sprawdza się jeden skoroszyt z trzema arkuszami. Nie musi być ładny, musi być kompletny.
      </P>
      <H3>Arkusz 1: przychody</H3>
      <Tabulka
        hlavicka={['Mieszkanie', 'Miesiąc', 'Dzień płatności', 'Czynsz', 'Zaliczki na usługi', 'Uwaga']}
        radky={[
          ['2+kk Brno', 'styczeń 2026', '3 stycznia', '13 000', '5 500', ''],
          ['2+kk Brno', 'luty 2026', '4 lutego', '13 000', '5 500', ''],
          ['2+kk Brno', 'styczeń 2026', '8 stycznia', '13 000', '5 500', 'dopłata za grudzień 2025, należy do przychodów 2026'],
          ['1+kk Praga', 'marzec 2026', '5 marca', '11 500', '3 000', 'pierwszy miesiąc najmu'],
        ]}
      />
      <H3>Arkusz 2: wydatki</H3>
      <Tabulka
        hlavicka={['Mieszkanie', 'Data', 'Dostawca', 'Co', 'Kategoria', 'Kwota', 'Dokument']}
        radky={[
          ['2+kk Brno', '14 marca 2026', 'hydraulik', 'wymiana baterii', 'naprawa', '2 800', 'F2026-031.pdf'],
          ['2+kk Brno', '20 maja 2026', 'urząd skarbowy', 'podatek od nieruchomości', 'podatek', '1 940', 'wyciąg'],
          ['1+kk Praga', '1 czerwca 2026', 'ubezpieczyciel', 'ubezpieczenie mieszkania', 'ubezpieczenie', '3 200', 'polisa.pdf'],
        ]}
      />
      <H3>Arkusz 3: raz na zawsze</H3>
      <P>
        Cena nabycia i data wprowadzenia każdego mieszkania, zeszłoroczna wartość rezydualna, kredyt hipoteczny i udziały
        właścicieli. Ten arkusz zmienia się rzadko, ale księgowa musi go zobaczyć za każdym razem.
      </P>
      <Ramecek druh="priklad">
        <p>
          Dokumenty nazwij tak, aby dało się je znaleźć według tabeli: <em>2026-03-14 Brno hydraulik 2800.pdf</em>.
          Księgowa nie musi wtedy otwierać dwudziestu plików o nazwie <em>scan0001.pdf</em>, żeby znaleźć jedną fakturę.
        </p>
      </Ramecek>

      <H2 id="chyby">Najczęstsze błędy</H2>
      <Seznam cislovany>
        <Polozka><strong>Czynsz i zaliczki w jednej liczbie.</strong> Księgowa albo wtedy szacuje, albo opodatkuje też zaliczki.</Polozka>
        <Polozka><strong>Naliczenie zamiast faktycznych płatności.</strong> Najemca, który trzy miesiące nie płacił, nie przyniósł ci czynszu i nie płaci się od tego podatku.</Polozka>
        <Polozka><strong>Kaucja w przychodach.</strong> Przyjęta kaucja nie jest przychodem, zwrócona nie jest wydatkiem.</Polozka>
        <Polozka><strong>Cała rata kredytu hipotecznego jako wydatek.</strong> Wydatkiem są tylko odsetki.</Polozka>
        <Polozka><strong>Prywatne zakupy wśród wydatków.</strong> Lodówka do własnej kuchni nie trafia do wydatków tylko dlatego, że jest na tej samej fakturze.</Polozka>
        <Polozka><strong>Brakujące zmiany.</strong> Sprzedane mieszkanie, nowy najemca czy remont, o których księgowa dowiaduje się dopiero w czerwcu.</Polozka>
        <Polozka><strong>Dokumenty w ostatniej chwili.</strong> Doradca ma termin do lipca, ale swój termin ustala sam i w czerwcu nowych klientów już nie bierze.</Polozka>
      </Seznam>

      <H2 id="terminy">Terminy i e-mail do księgowej</H2>
      <P>
        Zeznanie za 2026 rok składa się do 1 kwietnia 2027 roku w formie papierowej i do 3 maja 2027 roku elektronicznie. Gdy
        składa je doradca podatkowy (daňový poradce), termin przedłuża się według <Zakon>§ 136 ust. 2 ordynacji podatkowej</Zakon> do
        sześciu miesięcy po końcu roku, czyli do 1 lipca 2027 roku.
      </P>
      <Seznam>
        <Polozka>
          <strong>Musi je złożyć doradca.</strong> Przedłużony termin obowiązuje tylko dla zeznania, które
          złoży doradca, którego upoważniłeś. Doradcą jest tu doradca podatkowy lub adwokat. Księgowa bez tego uprawnienia ci go nie zapewni.
          Jeśli ktoś tylko przygotuje ci zeznanie, a złożysz je sam, masz termin do 1 kwietnia, ewentualnie do 3 maja elektronicznie.
        </Polozka>
        <Polozka>
          <strong>Pełnomocnictwo nie musi już być w urzędzie do 1 kwietnia.</strong> Ta zasada obowiązywała do
          2020 roku. Dziś wystarczy, że nie złożysz zeznania w podstawowym terminie, a złoży je doradca. Pełnomocnictwo mimo to
          podpisz wiosną, żeby doradca z tobą planował.
        </Polozka>
        <Polozka>
          <strong>Dokumenty wysyłaj wcześniej niż w czerwcu.</strong> Rozsądny termin to marzec–kwiecień.
          Na rozliczenie usług od wspólnoty nie czekaj. Zaliczki, które rozliczasz z najemcami, i tak nie wchodzą do zeznania.
        </Polozka>
      </Seznam>
      <P>
        Terminy na wszelki wypadek sprawdź w kalendarzu podatkowym czeskiej administracji skarbowej. Co przychodzi na przełomie
        roku, opisuje artykuł o <OdkazClanek slug="uzaverka-roku-pronajimatele">zamknięciu roku
        wynajmującego</OdkazClanek>, porównanie ryczałtu z rzeczywistymi wydatkami artykuł
        o <OdkazClanek slug="dane-z-pronajmu">podatkach od najmu</OdkazClanek> oraz
        <OdkazKalkulacka slug="dan-z-pronajmu"> kalkulator podatku od najmu</OdkazKalkulacka>.
        Jakie wydatki możesz odliczyć, omawia artykuł
        o <OdkazClanek slug="vydaje-z-pronajmu">rzeczywistych wydatkach</OdkazClanek>, a jak ustawić
        zaliczki na kolejny rok — artykuł o <OdkazClanek slug="zalohy-na-sluzby">zaliczkach na usługi</OdkazClanek>.
      </P>
      <Ramecek druh="vzor">
        <p>
          <strong>Temat:</strong> Dokumenty do zeznania za 2026 – najem mieszkań
        </p>
        <p>
          Dzień dobry, przesyłam dokumenty dotyczące przychodów z najmu za 2026 rok. W załączniku jest tabela z trzema
          arkuszami (przychody według mieszkań i miesięcy, wydatki z odniesieniem do dokumentów, ceny nabycia i kredyt hipoteczny),
          folder z dokumentami i zaświadczenie banku o odsetkach.
        </p>
        <p>
          Wynajmuję dwa mieszkania: 2+kk w Brnie przez cały rok, 1+kk w Pradze od 1 marca 2026 roku (kupione w lutym, umowa
          kupna w załączniku). W obu pobieram zaliczki na usługi i je rozliczam, w tabeli są
          oddzielone od czynszu. Mieszkanie w Brnie mamy z żoną we wspólności majątkowej, podatek będę od niego płacić ja.
          Innych zmian w porównaniu z zeszłym rokiem nie ma.
        </p>
        <p>
          Proszę o porównanie ryczałtu i rzeczywistych wydatków. Pełnomocnictwo przesyłam podpisane. Gdyby
          czegoś brakowało, proszę dać znać. Dziękuję.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Housio prowadzi przy każdym mieszkaniu miesięczne płatności z naliczeniem, w którym czynsz i zaliczki są osobno,
          oraz wydatki z fakturą, dostawcą i kategorią. Eksport do Excela umieszcza płatności, wydatki, umowy,
          najemców i ubezpieczenia w osobnych arkuszach, za cały portfel albo za jedno mieszkanie.
          Tabeli dla księgowej nie musisz więc składać ręcznie.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 grudnia 2026" zdroje={META.zdroje} />
    </>
  )
}
