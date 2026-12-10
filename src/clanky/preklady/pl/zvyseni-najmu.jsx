import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zvyseni-najmu',
  nadpis: 'Jak podnieść czynsz w Czechach w 2026 roku: klauzula inflacyjna i procedura ustawowa',
  perex: 'Kiedy wystarczy zawiadomienie, kiedy potrzebujesz zgody najemcy, dlaczego istnieje limit dwudziestu procent w ciągu trzech lat i jak długo trwa cała podwyżka. Ze wzorem propozycji i pięcioma błędami, które unieważniają podwyżkę.',
  tema: 'najemne',
  datum: '2026-10-01',
  minut: 9,
  sekce: [
    { id: 'kdy', nadpis: 'Kiedy w ogóle mogę podnieść czynsz' },
    { id: 'dolozka', nadpis: 'Klauzula inflacyjna: jak ją napisać i jak według niej liczyć' },
    { id: 'postup', nadpis: 'Procedura według § 2249 krok po kroku' },
    { id: 'strop', nadpis: 'Limit 20 % w ciągu trzech lat i zasada raz na rok' },
    { id: 'soud', nadpis: 'Gdy najemca się nie zgadza albo milczy' },
    { id: 'zalohy', nadpis: 'Zaliczki na usługi zmienia się zupełnie inaczej' },
    { id: 'chyby', nadpis: 'Pięć błędów, przez które podwyżka nie obowiązuje' },
  ],
  faq: [
    {
      otazka: 'Czy mogę podnieść czynsz przy umowie na czas oznaczony?',
      odpoved: 'Tak. Procedura według § 2249 i klauzula inflacyjna działają tak samo przy najmie na czas oznaczony i nieoznaczony. Różnica polega tylko na tym, że przy krótkiej umowie na rok zwykle opłaca się poczekać i nową kwotę uzgodnić od razu w kolejnej umowie.',
    },
    {
      otazka: 'Czy najemca musi zgodzić się na podwyżkę?',
      odpoved: 'Jednostronnie nie możesz mu podnieść czynszu. Gdy jednak na pisemną propozycję w ciągu dwóch miesięcy nie odpowie zgodą, masz kolejne trzy miesiące na to, by złożyć do sądu wniosek o ustalenie wysokości czynszu. Sąd ustali wtedy czynsz do wysokości zwyczajowej w danym miejscu.',
    },
    {
      otazka: 'Jak często mogę podnosić czynsz?',
      odpoved: 'Propozycji złożonej wcześniej niż rok od ostatniej podwyżki się nie uwzględnia. W praktyce więc raz na dwanaście miesięcy — i zawsze tylko do limitu dwudziestu procent łącznie za ostatnie trzy lata.',
    },
    {
      otazka: 'Co jeśli najemca w ogóle nie reaguje na propozycję?',
      odpoved: 'Milczenie traktuje się jako brak zgody, a nie jako zgodę. Po upływie dwóch miesięcy biegnie ci trzymiesięczny termin na złożenie wniosku do sądu. Jeśli pozwolisz mu upłynąć, musisz zacząć od nowa nową propozycją.',
    },
    {
      otazka: 'Czy limit 20 % obowiązuje też przy klauzuli inflacyjnej?',
      odpoved: 'Nie. Limit wiąże się z procedurą ustawową. Jeśli w umowie uzgodniliście, jak zmienia się czynsz, postępuje się według umowy, a § 2249 się nie stosuje. Dlatego dobrze napisana klauzula jest dla wynajmującego korzystniejsza.',
    },
  ],
  zdroje: ['§ 2249 i § 2250 kodeksu cywilnego', 'rozporządzenie rządu nr 453/2013 Sb.'],
}

export default function ZvyseniNajmu() {
  return (
    <>
      <Perex>
        Czynszu nie podnosi się tak, że wpiszesz najemcy wyższą kwotę w następnym zestawieniu należności. Liczy się
        jedna rzecz — czy masz w umowie klauzulę inflacyjną. Jeśli jej nie masz, obowiązuje dokładna procedura
        z kodeksu cywilnego (ustawa nr 89/2012 Sb.), która ma swoje terminy, limit i konsekwencje, gdy ją naruszysz.
      </Perex>

      <Shrnuti>
        <li>Klauzula inflacyjna w umowie ma pierwszeństwo przed ustawą i nie ma limitu dwudziestu procent.</li>
        <li>Bez klauzuli potrzebujesz pisemnej propozycji, dwóch miesięcy na odpowiedź i cierpliwości — nowy czynsz obowiązuje najwcześniej od trzeciego miesiąca.</li>
        <li>Podwyżka razem z podwyżkami z ostatnich trzech lat nie może przekroczyć 20 %.</li>
        <li>Nową propozycję możesz złożyć najwcześniej rok po poprzedniej.</li>
        <li>Zaliczki na usługi nie są związane z czynszem i zmienia się je osobno.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Kiedy w ogóle mogę podnieść czynsz</H2>
      <P>
        Wszystko zależy od tego, co masz w umowie. Są trzy możliwości i każda prowadzi gdzie indziej.
      </P>
      <Tabulka
        hlavicka={['Co jest w umowie', 'Co obowiązuje', 'Jak długo to trwa']}
        radky={[
          ['Klauzula inflacyjna', 'Postępuje się według niej, procedury ustawowej się nie stosuje', 'Zawiadomienie i gotowe'],
          ['Nic o podwyżkach', 'Obowiązuje § 2249 — propozycja, terminy, limit 20 %', 'Co najmniej 3 miesiące'],
          ['Podwyżki są wyłączone', 'Jednostronnie nie podniesiesz, tylko za porozumieniem', 'Według porozumienia'],
        ]}
      />
      <P>
        Uwaga na jedną rzecz, którą przeocza wielu wynajmujących: postanowienie o podwyżkach nie musi
        mieć nagłówka „klauzula inflacyjna”. Wystarczy jakiekolwiek zdanie o tym, jak czynsz zmienia się w czasie —
        i już postępuje się według niego.
      </P>

      <H2 id="dolozka">Klauzula inflacyjna: jak ją napisać i jak według niej liczyć</H2>
      <P>
        Klauzula inflacyjna to najczystsza droga. Najemca z góry wie, co go czeka, ty nie musisz niczego
        negocjować i nie obowiązuje cię limit dwudziestu procent. Dobrze napisana klauzula zawsze określa
        cztery rzeczy.
      </P>
      <Seznam>
        <Polozka><strong>Według czego</strong> się podnosi — najczęściej według wskaźnika cen towarów i usług konsumpcyjnych, który publikuje Czeski Urząd Statystyczny (Český statistický úřad).</Polozka>
        <Polozka><strong>Za jaki okres</strong> bierze się wskaźnik — typowo stopa inflacji za poprzedni rok kalendarzowy.</Polozka>
        <Polozka><strong>Od kiedy</strong> obowiązuje nowa kwota — od stycznia albo od rocznicy umowy.</Polozka>
        <Polozka><strong>Jak zawiadamia się najemcę</strong> — pisemnie, z podaniem wyliczenia.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          „Czynsz co roku z dniem 1 stycznia wzrasta o stopę inflacji wyrażoną przyrostem średniego
          wskaźnika cen towarów i usług konsumpcyjnych za poprzedni rok kalendarzowy, ogłoszoną przez Czeski
          Urząd Statystyczny. Wynajmujący poinformuje najemcę o nowej wysokości czynszu pisemnie najpóźniej do 31 stycznia,
          wraz z wyliczeniem. Jeśli do zawiadomienia nie dojdzie, czynsz pozostaje bez zmian.”
        </p>
      </Ramecek>
      <Ramecek druh="priklad">
        <p>
          Czynsz 20 000 CZK, inflacja za poprzedni rok 3,1 % (liczba jest tylko przykładowa, rzeczywistą
          ogłasza ČSÚ). Nowy czynsz wynosi 20 000 × 1,031 = <strong>20 620 CZK</strong>.
        </p>
        <p>
          Zaliczki na usługi się przez to nie zmieniają — te zależą od rzeczywistego zużycia, a nie od inflacji.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Klauzula, która mówi tylko „czynsz co roku wzrośnie o inflację”, bywa w praktyce źródłem
          sporu: nie wiadomo, o jaką inflację chodzi, za jaki okres ani od kiedy nowy czynsz obowiązuje.
          Gdy dochodzi do sporu, niejasne postanowienie interpretuje się raczej na korzyść najemcy jako strony słabszej.
        </p>
      </Ramecek>

      <H2 id="postup">Procedura według § 2249 krok po kroku</H2>
      <P>
        Nie masz klauzuli? Ustawa nie pozwoli ci podnieść czynszu jednostronnie, ale daje ci drogę, jak dojść
        do wyższego czynszu nawet bez zgody najemcy. Tylko że to trwa i ma swoje zasady.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Ustal porównywalny czynsz.</strong> Zaproponować możesz najwyżej taką kwotę, jaka
          jest zwyczajowa w danym miejscu i czasie dla porównywalnych mieszkań. Kryteria porównywalności opisuje
          rozporządzenie rządu nr 453/2013 Sb. — w praktyce wystarczy wydrukować trzy aktualne oferty w tej samej
          lokalizacji, wielkości i stanie i dołączyć je do propozycji.
        </Polozka>
        <Polozka>
          <strong>Napisz pisemną propozycję.</strong> Musi z niej jasno wynikać <em>konkretna wysokość</em> nowego
          czynszu i musi dokumentować spełnienie warunków. Propozycji, która nie zawiera kwoty albo nie dokumentuje
          warunków, się nie uwzględnia — nie uruchamia więc żadnego terminu.
        </Polozka>
        <Polozka>
          <strong>Doręcz ją w sposób możliwy do udowodnienia.</strong> Listem poleconym, przez skrzynkę danych (datová schránka)
          albo za podpisem. Od doręczenia biegną wszystkie terminy, więc musisz wiedzieć, kiedy dokładnie dotarła.
        </Polozka>
        <Polozka>
          <strong>Poczekaj dwa miesiące.</strong> Tyle ma najemca na pisemną odpowiedź. Jeśli się zgodzi,
          nowy czynsz obowiązuje od trzeciego miesiąca kalendarzowego po doręczeniu propozycji.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Propozycja dociera do najemcy 10 lutego. Termin na odpowiedź biegnie do 10 kwietnia.
          Jeśli się zgodzi, nowy czynsz obowiązuje <strong>od 1 maja</strong> — czyli od trzeciego
          miesiąca kalendarzowego po doręczeniu propozycji. Od propozycji do pierwszej wyższej płatności mija prawie kwartał.
        </p>
      </Ramecek>

      <H2 id="strop">Limit 20 % w ciągu trzech lat i zasada raz na rok</H2>
      <P>
        Dwa ograniczenia, które najczęściej się przeocza:
      </P>
      <Seznam>
        <Polozka>
          <strong>Proponowana podwyżka razem z podwyżkami z ostatnich trzech lat nie może przekroczyć 20 %.</strong>{' '}
          Chodzi o to, by najemcy nie zwabić niskim czynszem, a potem skokowo go podnieść.
        </Polozka>
        <Polozka>
          <strong>Propozycji złożonej wcześniej niż rok od ostatniej podwyżki się nie uwzględnia.</strong>{' '}
          Podnosić możesz więc najwyżej raz na dwanaście miesięcy.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Czynsz wynosi 20 000 CZK. Dwa lata temu podniosłeś go z 18 000 CZK. Limit 20 % licz bezpiecznie
          od czynszu sprzed tej podwyżki: 18 000 × 1,2 = 21 600 CZK. W tym roku możesz więc zaproponować
          najwyżej <strong>21 600 CZK</strong> — i tylko wtedy, gdy tyle wynoszą czynsze porównywalnych mieszkań w okolicy.
        </p>
        <p>
          Za rok tamta stara podwyżka przestanie się liczyć do trzyletniego okna i znów pojawi się przestrzeń.
        </p>
      </Ramecek>

      <H2 id="soud">Gdy najemca się nie zgadza albo milczy</H2>
      <P>
        Milczenie to nie zgoda. Jeśli najemca w ciągu dwóch miesięcy nie poinformuje cię pisemnie, że się zgadza, masz
        <strong> kolejne trzy miesiące</strong> na złożenie do sądu wniosku o ustalenie wysokości czynszu.
        Sąd ustali go do wysokości zwyczajowej w danym miejscu, a jego orzeczenie działa wstecz.
      </P>
      <P>
        Trzymiesięczny termin jest zawity. Jeśli pozwolisz mu upłynąć, cała procedura zaczyna się od nowa od nowej
        propozycji — a w międzyczasie biegnie też zasada jednego roku.
      </P>
      <Ramecek druh="pozor">
        <p>
          Nigdy nie podnoś czynszu, po prostu wysyłając wyższe zestawienie należności. Najemca będzie ci dalej płacił
          pierwotną kwotę zgodnie z prawem, a różnicy od niego nie wyegzekwujesz. Gorzej, że powstaje z tego wrażenie
          długu, na podstawie którego mógłbyś nieważnie wypowiedzieć najem.
        </p>
      </Ramecek>

      <H2 id="zalohy">Zaliczki na usługi zmienia się zupełnie inaczej</H2>
      <P>
        Zaliczki na wodę, ciepło czy prąd nie są związane z podwyżką czynszu. Możesz je zmieniać
        osobno, gdy zmieni się cena usługi, zużycie albo liczba osób w mieszkaniu — typowo po
        rozliczeniu, które pokaże, że dotychczasowa zaliczka nie wystarczała. Zmianę wystarczy pisemnie ogłosić
        i uzasadnić, najczęściej właśnie odwołaniem do ostatniego rozliczenia.
      </P>
      <P>
        Szczegółowo omawiam to w artykule <OdkazClanek slug="vyuctovani-sluzeb">Rozliczenie usług</OdkazClanek>,
        gdzie są też terminy i kara za zwłokę. W praktyce warto wpisać nową wysokość zaliczek
        do <OdkazClanek slug="evidencni-list">karty ewidencyjnej (evidenční list)</OdkazClanek>, którą można zmieniać
        bez aneksu do umowy.
      </P>

      <H2 id="chyby">Pięć błędów, przez które podwyżka nie obowiązuje</H2>
      <Seznam cislovany>
        <Polozka><strong>Propozycja bez konkretnej kwoty.</strong> „Podnoszę o inflację” nie wystarczy, musi tam być liczba.</Polozka>
        <Polozka><strong>Nieudokumentowany porównywalny czynsz.</strong> Bez materiałów propozycji się nie uwzględnia.</Polozka>
        <Polozka><strong>Podwyżka ponad limit.</strong> Dwadzieścia procent liczy się za trzy lata wstecz, a nie za jeden.</Polozka>
        <Polozka><strong>Dwie propozycje krótko po sobie.</strong> Propozycji złożonej wcześniej niż rok po poprzedniej podwyżce się nie uwzględnia.</Polozka>
        <Polozka><strong>Nieudokumentowane doręczenie.</strong> E-mail bez potwierdzenia nie obroni się w sądzie, a terminy ci nie biegną.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio przechowuje przy każdej nieruchomości historię czynszu według umów. Gdy wpiszesz nową kwotę
          od konkretnej daty, miesięczne płatności przeliczą się według niej same — starsze miesiące zostaną
          przy pierwotnej kwocie, a nowe liczą się według nowej. Nie musisz niczego przepisywać wstecz ani
          pamiętać, od kiedy co obowiązuje. Z tego samego miejsca wyciągniesz też materiały do rozliczenia
          albo dla księgowej.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 października 2026" zdroje={META.zdroje} />
    </>
  )
}
