import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vyuctovani-sluzeb',
  nadpis: 'Rozliczenie opłat za usługi w Czechach: terminy, dokumenty i kara 50 CZK dziennie',
  perex: 'Do kiedy rozliczenie musi zostać doręczone, co musi zawierać, ile czasu ma najemca na zastrzeżenia i ile kosztuje spóźnienie. Według ustawy nr 67/2013 Sb., z wyliczonym przykładem.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 9,
  sekce: [
    { id: 'co', nadpis: 'Co się rozlicza, a co nie' },
    { id: 'lhuty', nadpis: 'Cztery terminy, które musisz znać' },
    { id: 'jak', nadpis: 'Jak sporządzić rozliczenie krok po kroku' },
    { id: 'obsah', nadpis: 'Co musi zawierać rozliczenie' },
    { id: 'namitky', nadpis: 'Zastrzeżenia i wgląd w dokumenty' },
    { id: 'pokuta', nadpis: 'Kara 50 CZK za każdy dzień' },
    { id: 'zalohy', nadpis: 'Zmiana zaliczek na kolejny rok' },
  ],
  faq: [
    {
      otazka: 'Co jeśli nie zdążę z rozliczeniem w ciągu czterech miesięcy?',
      odpoved: 'Obowiązek przez to nie wygasa — rozliczenie musisz sporządzić także z opóźnieniem. Najemcy przysługuje jednak prawo do kary 50 CZK za każdy rozpoczęty dzień zwłoki, jeśli w umowie nie uzgodniliście innej wysokości. Może ją potrącić z niedopłaty.',
    },
    {
      otazka: 'Czy muszę pokazywać najemcy faktury od dostawców?',
      odpoved: 'Tak, jeśli poprosi o to pisemnie w ciągu 30 dni od doręczenia rozliczenia. Musisz udokumentować koszty poszczególnych usług, sposób ich podziału i ustalenia zaliczek oraz umożliwić sporządzenie kopii. Na odpowiedź masz 30 dni.',
    },
    {
      otazka: 'Co jeśli najemca nie zapłaci niedopłaty?',
      odpoved: 'Niedopłata jest wymagalna w terminie uzgodnionym w rozliczeniu, najpóźniej w ciągu czterech miesięcy od jego doręczenia. Potem to dług jak każdy inny — możesz go potrącić z kaucji (jistota) i dochodzić. Dług za usługi wlicza się ponadto do oceny, czy najemca narusza obowiązki w sposób szczególnie poważny.',
    },
    {
      otazka: 'Czy mogę podnieść zaliczki bez zgody najemcy?',
      odpoved: 'Tak, przy zmianie ceny usługi, zużycia lub liczby osób. Zmianę musisz pisemnie zawiadomić i uzasadnić — typowo ostatnim rozliczeniem. Aneks do umowy nie jest potrzebny, jeśli umowa pozwala na ustalanie zaliczek.',
    },
    {
      otazka: 'Czy można umówić się na ryczałt zamiast rozliczenia?',
      odpoved: 'Ustawa dopuszcza ryczałtową opłatę za usługi, ale tylko na podstawie pisemnej umowy i z ograniczeniami — zwłaszcza przy cieple i ciepłej wodzie, które z reguły trzeba rozliczać według liczników. Zanim przejdziesz na ryczałt, zleć sprawdzenie warunków; błędnie uzgodniony ryczałt nie zwolni cię z obowiązku rozliczenia.',
    },
  ],
  zdroje: ['ustawa nr 67/2013 Sb., § 6 do § 13'],
}

export default function VyuctovaniSluzeb() {
  return (
    <>
      <Perex>
        Rozliczenie opłat za usługi (vyúčtování služeb) ma sztywne terminy, a za ich przekroczenie grozi kara za każdy dzień zwłoki.
        Zasady znajdziesz w <Zakon>ustawie nr 67/2013 Sb.</Zakon> Spory o rozliczenie należą do
        najczęstszych, jakie powstają między wynajmującym a najemcą — i prawie zawsze chodzi o to,
        że brakuje dokumentów albo nie dotrzymano terminu.
      </Perex>

      <Shrnuti>
        <li>Rozliczenie musisz doręczyć w ciągu 4 miesięcy od końca okresu rozliczeniowego.</li>
        <li>Najemca ma 30 dni na zastrzeżenia i na prośbę o dokumenty; ty masz na jedno i drugie 30 dni.</li>
        <li>Nadpłatę i niedopłatę rozlicza się w ciągu 4 miesięcy od doręczenia rozliczenia.</li>
        <li>Za zwłokę przysługuje 50 CZK za każdy rozpoczęty dzień.</li>
        <li>Czynszu się nie rozlicza — tylko zaliczki na usługi.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">Co się rozlicza, a co nie</H2>
      <P>
        Usługi to świadczenia związane z korzystaniem z mieszkania — dostawa ciepła i ciepłej wody, zimna
        woda, odprowadzanie ścieków, oświetlenie i sprzątanie części wspólnych, wywóz śmieci, eksploatacja
        windy, kominy, ewentualnie inne, na które się umówicie.
      </P>
      <Tabulka
        hlavicka={['Rozlicza się', 'Nie rozlicza się']}
        radky={[
          ['Zaliczki na ciepło i ciepłą wodę', 'Czynsz — to stała kwota'],
          ['Zaliczki na zimną wodę i ścieki', 'Kaucja (jistota) — zwraca się ją osobno'],
          ['Sprzątanie, winda, oświetlenie części wspólnych', 'Energia z umową bezpośrednio na najemcę'],
          ['Wywóz śmieci', 'Fundusz remontowy, jeśli to twój koszt jako właściciela'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Czego w umowie nie uzgodniono jako usługi, tego nie możesz najemcy doliczyć nawet w rozliczeniu.
          Dlatego wykaz usług należy umieścić bezpośrednio w <OdkazClanek slug="najemni-smlouva">umowie najmu</OdkazClanek>,
          a nie dopiero w rozliczeniu.
        </p>
      </Ramecek>

      <H2 id="lhuty">Cztery terminy, które musisz znać</H2>
      <Tabulka
        hlavicka={['Termin', 'Co trzeba zdążyć zrobić', 'Od czego biegnie']}
        radky={[
          ['4 miesiące', 'doręczyć rozliczenie najemcy', 'od końca okresu rozliczeniowego'],
          ['30 dni', 'najemca może poprosić o dokumenty i wnieść zastrzeżenia', 'od doręczenia rozliczenia'],
          ['30 dni', 'ty musisz przedstawić dokumenty i rozpatrzyć zastrzeżenia', 'od doręczenia prośby lub zastrzeżeń'],
          ['4 miesiące', 'rozliczyć nadpłatę lub niedopłatę', 'od doręczenia rozliczenia'],
        ]}
      />
      <P>
        Gdy okresem rozliczeniowym jest rok kalendarzowy, oznacza to: rozliczenie za 2026 rok musi być
        u najemcy najpóźniej <strong>do końca kwietnia 2027 roku</strong>, a pieniądze rozlicza się
        najpóźniej do końca sierpnia 2027 roku.
      </P>
      <Ramecek druh="pozor">
        <p>
          Termin liczy się od <strong>doręczenia</strong>, nie od wysłania. Wyślij rozliczenie tak, żebyś
          umiał udowodnić doręczenie — listem poleconym, przez skrzynkę danych (datová schránka) albo za podpisem. Gdy najemca
          twierdzi, że nic nie dostał, ciężar dowodu spoczywa na tym, kto miał doręczyć.
        </p>
      </Ramecek>

      <H2 id="jak">Jak sporządzić rozliczenie krok po kroku</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Zbierz faktury</strong> od dostawców za cały okres i rozliczenie od wspólnoty
          mieszkaniowej (společenství vlastníků) lub spółdzielni, jeśli mieszkanie znajduje się w takim budynku.
        </Polozka>
        <Polozka>
          <strong>Podziel koszty.</strong> To, co się mierzy, rozlicz według liczników. Czego się nie mierzy,
          według uzgodnionego klucza — najczęściej liczby osób lub powierzchni podłogi. Przy cieple i wspólnie
          przygotowywanej ciepłej wodzie ustawa ma własne zasady dotyczące proporcji części podstawowej i zużyciowej.
        </Polozka>
        <Polozka>
          <strong>Odejmij zapłacone zaliczki</strong> za dany okres. Uwaga: te, które najemca
          <em> faktycznie zapłacił</em>, a nie te, które miał zapłacić.
        </Polozka>
        <Polozka>
          <strong>Wylicz nadpłatę lub niedopłatę</strong> i napisz, do kiedy i jak zostanie rozliczona.
        </Polozka>
        <Polozka>
          <strong>Doręcz to w sposób udokumentowany</strong> i zanotuj datę doręczenia — od niej biegną
          wszystkie kolejne terminy.
        </Polozka>
      </Seznam>

      <H2 id="obsah">Co musi zawierać rozliczenie</H2>
      <Seznam>
        <Polozka>oznaczenie mieszkania, najemcy i okresu rozliczeniowego,</Polozka>
        <Polozka>przy każdej usłudze rzeczywistą wysokość kosztu i sposób jego podziału,</Polozka>
        <Polozka>zużycie według liczników tam, gdzie według nich się rozlicza,</Polozka>
        <Polozka>sumę zaliczek, które najemca za okres zapłacił,</Polozka>
        <Polozka>wynikową nadpłatę lub niedopłatę,</Polozka>
        <Polozka>termin i sposób rozliczenia.</Polozka>
      </Seznam>
      <P>
        Jedna łączna kwota „usługi 55 600 CZK” to nie rozliczenie. Musi być widać, ile kosztowało ciepło,
        ile woda i według czego zostało to podzielone.
      </P>

      <Ramecek druh="priklad">
        <p>
          Zaliczki 4 000 CZK miesięcznie, czyli 48 000 CZK rocznie. Rzeczywiste koszty 55 600 CZK:
          ciepło 31 000, zimna woda 9 800, ciepła woda 8 300, części wspólne i śmieci 6 500.
        </p>
        <p>
          Niedopłata wynosi <strong>7 600 CZK</strong>. Rozliczenie doręczasz 20 kwietnia, rozliczenie pieniędzy więc
          najpóźniej 20 sierpnia. To zarazem sygnał, by podnieść zaliczkę mniej więcej do
          <strong> 4 650 CZK</strong>, żeby sytuacja nie powtórzyła się w przyszłym roku.
        </p>
      </Ramecek>

      <H2 id="namitky">Zastrzeżenia i wgląd w dokumenty</H2>
      <P>
        W ciągu 30 dni od doręczenia rozliczenia najemca może cię pisemnie poprosić o udokumentowanie kosztów
        poszczególnych usług, sposobu ich podziału, sposobu ustalenia zaliczek i sporządzenia
        rozliczenia — oraz o umożliwienie mu sporządzenia kopii dokumentów. Tej prośbie musisz uczynić zadość
        w ciągu 30 dni od jej doręczenia.
      </P>
      <P>
        Zastrzeżenia co do sposobu i treści rozliczenia najemca również wnosi w ciągu 30 dni od doręczenia
        rozliczenia, ewentualnie od przedstawienia dokumentów. <strong>Jeśli nie wniesie ich w tym terminie, uważa się, że
        z rozliczeniem się zgadza.</strong> Zastrzeżenia wniesione w terminie musisz rozpatrzyć w ciągu 30 dni.
      </P>

      <H2 id="pokuta">Kara 50 CZK za każdy dzień</H2>
      <P>
        Gdy nie wypełnisz obowiązku ustawowego — typowo nie doręczysz rozliczenia na czas albo nie przedstawisz
        dokumentów — drugiej stronie przysługuje kara <strong>50 CZK za każdy rozpoczęty dzień
        zwłoki</strong>, chyba że w umowie uzgodniliście inną wysokość.
      </P>
      <Ramecek druh="priklad">
        <p>
          Rozliczenie miało zostać doręczone 30 kwietnia, a wysłałeś je 31 lipca. To 92 dni
          zwłoki, czyli <strong>4 600 CZK</strong>. Najemca może je potrącić z niedopłaty
          7 600 CZK — zapłaci ci więc tylko 3 000 CZK.
        </p>
      </Ramecek>
      <P>
        Kara działa w obie strony: tak samo płaci ją najemca, gdy nie zgłosi zmiany liczby osób
        albo nie przedstawi tego, co powinien.
      </P>

      <H2 id="zalohy">Zmiana zaliczek na kolejny rok</H2>
      <P>
        Rozliczenie to najlepszy moment, by dopasować zaliczki do rzeczywistości. Zaliczki możesz zmienić przy zmianie ceny
        usługi, zużycia lub liczby osób w mieszkaniu. Zmianę pisemnie zgłoś i uzasadnij — wystarczy odwołanie
        do ostatniego rozliczenia. Nową wysokość wpisz
        do <OdkazClanek slug="evidencni-list">karty ewidencyjnej (evidenční list)</OdkazClanek>, jeśli umowa się
        do niej odwołuje; wtedy nie potrzebujesz aneksu. Jak wyliczyć nową zaliczkę, znajdziesz w artykule
        o <OdkazClanek slug="zalohy-na-sluzby">zaliczkach na usługi</OdkazClanek>.
      </P>
      <P>
        Czynsz to inna sprawa i zmienia się według własnej procedury — zob.
        artykuł <OdkazClanek slug="zvyseni-najmu">o podwyżce czynszu</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio prowadzi przy każdym mieszkaniu zaliczki i faktycznie otrzymane płatności miesiąc po miesiącu, więc materiał
          do rozliczenia powstaje na bieżąco, zamiast w jedno kwietniowe popołudnie. Różnicę między harmonogramem płatności
          a tym, co zapłacono, widzisz przy każdym miesiącu, a gdy zaliczka długofalowo nie wystarcza, zauważysz to
          wcześniej niż na koniec roku.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          Nie chcesz liczyć ręcznie? Użyj <OdkazKalkulacka slug="vyuctovani-sluzeb">kalkulatora rozliczenia usług</OdkazKalkulacka> —
          liczy bezpośrednio w przeglądarce, nic nie jest nigdzie wysyłane.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 października 2026" zdroje={META.zdroje} />
    </>
  )
}
