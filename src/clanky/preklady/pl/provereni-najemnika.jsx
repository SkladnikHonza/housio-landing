import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'provereni-najemnika',
  nadpis: 'Jak sprawdzić najemcę przed podpisaniem umowy w Czechach — i czego ci nie wolno',
  perex: 'Co sprawdzisz za darmo, czego możesz żądać na potwierdzenie, dlaczego nie wolno ci kopiować dowodu osobistego bez zgody i jak wygląda rzetelna weryfikacja, która nie odstraszy dobrych kandydatów.',
  tema: 'smlouva',
  datum: '2026-10-05',
  upraveno: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'proc', nadpis: 'Po co to robić, nawet jeśli człowiek wydaje się w porządku' },
    { id: 'zdarma', nadpis: 'Co sprawdzisz za darmo w dziesięć minut' },
    { id: 'doklady', nadpis: 'Czego możesz żądać na potwierdzenie' },
    { id: 'obcanka', nadpis: 'Dowód osobisty: oglądać tak, kopiować bez zgody nie' },
    { id: 'gdpr', nadpis: 'Co z danymi tych, których nie wybierzesz' },
    { id: 'signaly', nadpis: 'Sygnały ostrzegawcze z oglądania mieszkania' },
    { id: 'postup', nadpis: 'Procedura, która nie odstraszy porządnych kandydatów' },
  ],
  faq: [
    {
      otazka: 'Czy mogę żądać od kandydata zaświadczenia o dochodach?',
      odpoved: 'Tak, udokumentowanie dochodu to uzasadnione żądanie — musisz wiedzieć, czy będzie go stać na czynsz. Nie możesz go jednak wymuszać od osoby, z którą już masz umowę, i nie wolno ci przechowywać zaświadczenia dłużej, niż to konieczne.',
    },
    {
      otazka: 'Czy wolno mi skopiować dowód osobisty?',
      odpoved: 'Tylko za udokumentowaną zgodą jego posiadacza. Czeska ustawa o dowodach osobistych zakazuje kopiowania bez zgody. Wyjątek mają na przykład pośrednicy nieruchomości na mocy przepisów przeciw praniu pieniędzy — zwykły wynajmujący go nie ma.',
    },
    {
      otazka: 'Gdzie sprawdzę, czy kandydat nie ma egzekucji komorniczej?',
      odpoved: 'Rejestr upadłościowy (insolvenční rejstřík) jest publiczny i bezpłatny. Centralny rejestr egzekucji (Centrální evidence exekucí) jest płatny, a zapytanie o konkretną osobę kosztuje kilka koron. Oba pokażą ci jednak tylko to, co już jest w systemie.',
    },
    {
      otazka: 'Czy mogę odrzucić kandydata bez podania przyczyny?',
      odpoved: 'Wybrać najemcę możesz. Nie wolno ci jednak odrzucić kogoś z powodu, którego zakazuje czeska ustawa antydyskryminacyjna — czyli ze względu na rasę, pochodzenie etniczne, płeć, wiek, niepełnosprawność, religię lub orientację seksualną.',
    },
    {
      otazka: 'Czy opłaca się wymagać poręczyciela?',
      odpoved: 'U młodych kandydatów bez historii dochodów bywa to rozsądniejsze niż wyższa kaucja (jistota), którą ustawa i tak ogranicza do trzykrotności czynszu. Oświadczenie poręczyciela musi być pisemne, a poręczyciel musi wiedzieć, do czego się zobowiązuje.',
    },
  ],
  zdroje: ['ustawa nr 328/1999 Sb., o dowodach osobistych', 'rozporządzenie RODO (GDPR)', 'ustawa nr 198/2009 Sb., ustawa antydyskryminacyjna'],
}

export default function ProvereniNajemnika() {
  return (
    <>
      <Perex>
        Najtańszy sposób, by uniknąć <OdkazClanek slug="neplatici-najemnik">najemcy, który
        nie płaci</OdkazClanek>, to nie podpisywać z nim umowy. Weryfikacja nie jest przy tym pracą
        detektywa — większość sprawdzisz za darmo w dziesięć minut. Trzeba tylko wiedzieć, gdzie
        leży granica, za którą ostrożny wynajmujący zaczyna łamać prawo.
      </Perex>

      <Shrnuti>
        <li>Rejestr upadłościowy jest publiczny i bezpłatny, rejestr egzekucji kosztuje kilka koron.</li>
        <li>Możesz żądać udokumentowania dochodu, ale kopiować dowodu osobistego bez zgody nie.</li>
        <li>Dane kandydatów, których nie wybrałeś, usuń, gdy tylko mieszkanie zostanie wynajęte.</li>
        <li>Wybierać możesz, dyskryminować nie.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="proc">Po co to robić, nawet jeśli człowiek wydaje się w porządku</H2>
      <P>
        Od pierwszej niezapłaconej płatności do eksmisji mijają miesiące, nawet z nowym nakazem opróżnienia lokalu (rozkaz k vyklizení). Przez cały ten czas płacisz fundusz remontowy,
        energię i kredyt hipoteczny, podczas gdy w mieszkaniu mieszka ktoś, kto nie przysyła ci nic. Dziesięć minut nad
        rejestrami to w porównaniu z tym tanie ubezpieczenie.
      </P>
      <P>
        Druga sprawa: weryfikacja chroni też drugą stronę. Kiedy kandydat z góry wie, że czynsz
        z energią udźwignie z trudem, oszczędzi sobie przeprowadzki, a ty przestoju.
      </P>

      <H2 id="zdarma">Co sprawdzisz za darmo w dziesięć minut</H2>
      <Tabulka
        hlavicka={['Gdzie', 'Czego się dowiesz', 'Ile to kosztuje']}
        radky={[
          ['Rejestr upadłościowy — insolvenční rejstřík (justice.cz)', 'Trwające lub zakończone postępowanie upadłościowe', 'za darmo'],
          ['Centralny rejestr egzekucji (Centrální evidence exekucí)', 'Prowadzone egzekucje wobec danej osoby', 'kilka koron za zapytanie'],
          ['Kataster nieruchomości (katastr nemovitostí)', 'Czy kandydat jest właścicielem nieruchomości, którą podaje', 'za darmo (wgląd)'],
          ['Rejestr handlowy (obchodní rejstřík)', 'U przedsiębiorcy firma, funkcje i sprawozdania finansowe', 'za darmo'],
          ['Wyszukiwarka', 'Publicznie dostępne informacje, które sam o sobie opublikował', 'za darmo'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Czysty rejestr nie oznacza, że wszystko jest w porządku — pokaże tylko to, co zdążyło już
          trafić do systemu. Długu u wynajmującego sprzed roku nie ma w żadnej ewidencji.
        </p>
      </Ramecek>

      <H2 id="doklady">Czego możesz żądać na potwierdzenie</H2>
      <Seznam>
        <Polozka><strong>Zaświadczenie o dochodach</strong> od pracodawcy albo zeznanie podatkowe u przedsiębiorcy. Uzasadnione żądanie — musisz wiedzieć, czy będzie go stać na czynsz.</Polozka>
        <Polozka><strong>Wyciąg z konta</strong> z wpływem wynagrodzenia. Kandydat może zaczernić wszystko inne; ciebie interesuje tylko regularny dochód.</Polozka>
        <Polozka><strong>Referencje od poprzedniego wynajmującego</strong> — kontakt i zgodę na to, że zapytasz.</Polozka>
        <Polozka><strong>Poręczyciela</strong> u kandydatów bez historii dochodów, typowo studentów.</Polozka>
      </Seznam>
      <P>
        Praktyczna zasada co do relacji dochodu i czynszu: łączne miesięczne koszty mieszkania wraz
        z <OdkazHeslo slug="zalohy-na-sluzby">zaliczkami na usługi</OdkazHeslo> nie powinny przekraczać
        mniej więcej jednej trzeciej do czterdziestu procent dochodu netto gospodarstwa domowego. To nie jest reguła ustawowa,
        tylko doświadczenie — powyżej tej granicy wystarczy jedna nieoczekiwana fala wydatków i czynsz schodzi na bok.
      </P>

      <H2 id="obcanka">Dowód osobisty: oglądać tak, kopiować bez zgody nie</H2>
      <P>
        Do umowy potrzebujesz imienia i nazwiska, daty urodzenia i adresu. Te dane możesz z dokumentu przepisać,
        a tożsamość sprawdzić wzrokowo. <strong>Zrobić kopię lub zdjęcie dowodu osobistego
        wolno ci jednak tylko za udokumentowaną zgodą jego posiadacza</strong> — czeska ustawa o dowodach osobistych
        w przeciwnym razie tego zakazuje.
      </P>
      <P>
        Wyjątek mają podmioty objęte przepisami przeciw praniu pieniędzy, czyli na przykład pośrednicy
        nieruchomości. Wynajmujący, który wynajmuje własne mieszkanie, do nich nie należy.
      </P>
      <Ramecek druh="pozor">
        <p>
          Zgoda „zaznaczona w e-mailu” nie jest zgodą udokumentowaną. A nawet gdybyś ją miał, nadal
          obowiązuje zasada, że kopię możesz przechowywać tylko tak długo, jak do czegoś jej potrzebujesz — co po
          podpisaniu umowy z reguły już nie zachodzi.
        </p>
      </Ramecek>

      <H2 id="gdpr">Co z danymi tych, których nie wybierzesz</H2>
      <P>
        Gdy tylko zbierasz imiona, telefony, dochody i referencje, przetwarzasz dane osobowe i jesteś ich
        administratorem. U wybranego najemcy masz podstawę prawną w umowie. U kandydatów, których nie wybrałeś,
        nie masz jednak żadnego powodu, by dalej trzymać ich dokumenty.
      </P>
      <Seznam>
        <Polozka>Po wynajęciu mieszkania <strong>usuń</strong> życiorysy, zaświadczenia o dochodach i zdjęcia dokumentów odrzuconych kandydatów.</Polozka>
        <Polozka>Zostaw sobie co najwyżej imię i kontakt, i to tylko wtedy, gdy kandydat powiedział ci, że możesz się do niego odezwać następnym razem.</Polozka>
        <Polozka>Nie udostępniaj danych kandydatów nikomu innemu — nawet w grupie o nieruchomościach w mediach społecznościowych.</Polozka>
      </Seznam>
      <P>
        Szczegółowo omawiam to w artykule <OdkazClanek slug="gdpr-pronajimatel">RODO dla wynajmujących</OdkazClanek>.
      </P>

      <H2 id="signaly">Sygnały ostrzegawcze z oglądania mieszkania</H2>
      <Seznam>
        <Polozka><strong>Pośpiech.</strong> „Muszę się wprowadzić jutro i płacę gotówką za pół roku z góry” to klasyka, która kończy się źle.</Polozka>
        <Polozka><strong>Odmowa przedstawienia jakiegokolwiek dokumentu</strong> bez wyjaśnienia. Udokumentowanie dochodu to nie obraza.</Polozka>
        <Polozka><strong>Niespójności w opowieści</strong> — inna praca w e-mailu, a inna przy oglądaniu.</Polozka>
        <Polozka><strong>Wymijająca odpowiedź na pytanie, ile osób będzie w mieszkaniu mieszkać.</strong> Liczba osób wpływa na zaliczki i zużycie.</Polozka>
        <Polozka><strong>Naciskanie na umowę bez protokołu zdawczo-odbiorczego</strong> albo na „papiery później”.</Polozka>
      </Seznam>
      <P>
        Żaden z nich sam w sobie nie oznacza problemu. Dwa lub więcej naraz to już powód do czujności.
      </P>

      <H2 id="postup">Procedura, która nie odstraszy porządnych kandydatów</H2>
      <Seznam cislovany>
        <Polozka><strong>W ogłoszeniu napisz, czego będziesz wymagać.</strong> Kto ma z tym problem, nie przyjdzie — i oszczędzicie sobie nawzajem czas.</Polozka>
        <Polozka><strong>Przy oglądaniu pytaj o sprawy praktyczne</strong>: kto będzie w mieszkaniu mieszkać, od kiedy, na jak długo, gdzie pracuje.</Polozka>
        <Polozka><strong>Po oglądaniu sprawdź rejestry</strong> kandydata, z którym chcesz kontynuować. Nie wszystkich — nie masz ku temu powodu.</Polozka>
        <Polozka><strong>Proś o dokumenty dopiero wtedy, gdy jesteś zdecydowany.</strong> Nie zbieraj papierów od dziesięciu osób.</Polozka>
        <Polozka><strong>Sporządź <OdkazClanek slug="predavaci-protokol">protokół zdawczo-odbiorczy</OdkazClanek></strong> i umowę według <OdkazClanek slug="najemni-smlouva">listy kontrolnej</OdkazClanek>.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Najemcę możesz wybrać swobodnie. Nie wolno ci jednak odrzucić kogoś ze względu na rasę, pochodzenie
          etniczne, płeć, wiek, niepełnosprawność, religię lub orientację seksualną —
          zakazuje tego czeska ustawa antydyskryminacyjna.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Gdy tylko najemca podpisze umowę, masz w Housio w jednym miejscu jego kontakt, umowę, kaucję
          i harmonogram płatności — a od pierwszego miesiąca widzisz, czy płaci na czas. Właśnie ta regularna
          kontrola, a nie weryfikacja przed podpisaniem, wykryje problem najwcześniej.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 grudnia 2026" zdroje={META.zdroje} />
    </>
  )
}
