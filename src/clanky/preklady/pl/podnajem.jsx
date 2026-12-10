import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'podnajem',
  nadpis: 'Podnajem mieszkania w Czechach: czym różni się od najmu i kiedy wymaga zgody',
  perex: 'Kiedy najemca może podnająć mieszkanie bez twojej zgody, kiedy nie, czym ryzykujesz przy podnajmie bez zgody i jak to uregulować w umowie.',
  tema: 'kdo-bydli',
  datum: '2026-10-05',
  minut: 7,
  sekce: [
    { id: 'rozdil', nadpis: 'Najem i podnajem to nie to samo' },
    { id: 'souhlas', nadpis: 'Kiedy potrzebna jest twoja zgoda' },
    { id: 'bez-souhlasu', nadpis: 'Co zrobić, gdy najemca podnajął bez pozwolenia' },
    { id: 'rizika', nadpis: 'Czym podnajem różni się w praktyce' },
    { id: 'smlouva', nadpis: 'Co wpisać do umowy najmu' },
  ],
  faq: [
    {
      otazka: 'Czy najemca może podnająć część mieszkania bez mojej zgody?',
      odpoved: 'Tak, jeśli sam w mieszkaniu stale mieszka. Ustawa mu na to pozwala — wystarczy, że zawiadomi cię o zwiększeniu liczby osób w mieszkaniu. Całego mieszkania albo mieszkania, w którym sam nie mieszka, bez pisemnej zgody podnająć nie może.',
    },
    {
      otazka: 'Czy mogę w umowie całkowicie zakazać podnajmu?',
      odpoved: 'Prawo do podnajęcia części mieszkania, w którym najemca sam mieszka, daje mu ustawa i nie można go wyłączyć umową. Możesz jednak ustalić rozsądną maksymalną liczbę osób w mieszkaniu i obowiązek zgłaszania zmiany.',
    },
    {
      otazka: 'Czy mam bezpośredni stosunek z podnajemcą?',
      odpoved: 'Nie. Umowę masz z najemcą, podnajemca jest jego kontrahentem. Czynsz płaci ci najemca i za szkodę w mieszkaniu odpowiada również on — nawet jeśli wyrządził ją podnajemca.',
    },
    {
      otazka: 'Co dzieje się z podnajmem, gdy kończy się najem?',
      odpoved: 'Kończy się automatycznie razem z nim. Podnajem jest pochodną najmu i nie może go przetrwać. Podnajemca korzysta wtedy z mieszkania bez tytułu prawnego.',
    },
    {
      otazka: 'Czy krótkoterminowy wynajem przez platformę to podnajem?',
      odpoved: 'Z reguły nie — to usługa zakwaterowania, a nie podnajem. Dla najemcy oznacza to działalność gospodarczą, opłatę pobytową i ewidencję gości, a w umowie najmu bywa to wyłączone.',
    },
  ],
  zdroje: ['§ 2274–§ 2278 kodeksu cywilnego'],
}

export default function Podnajem() {
  return (
    <>
      <Perex>
        Podnajem (podnájem) jest dla wynajmującego nieprzyjemny głównie dlatego, że często o nim nie
        wie. Ustawa rozróżnia przy tym dwie zupełnie różne sytuacje: najemcę, który w mieszkaniu
        mieszka i wynajmuje pokój, oraz najemcę, który się wyprowadził i dalej wynajmuje mieszkanie
        komuś innemu.
      </Perex>

      <Shrnuti>
        <li>Część mieszkania, w którym najemca sam mieszka, może podnająć nawet bez twojej zgody.</li>
        <li>Całe mieszkanie albo mieszkanie, w którym nie mieszka — tylko za twoją pisemną zgodą.</li>
        <li>Podnajemca nie ma z tobą bezpośredniego stosunku — wszystko załatwiasz z najemcą.</li>
        <li>Podnajem bez wymaganej zgody to rażące naruszenie obowiązków najemcy.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="rozdil">Najem i podnajem to nie to samo</H2>
      <Tabulka
        hlavicka={['', 'Najem', 'Podnajem']}
        radky={[
          ['Kto oddaje mieszkanie', 'właściciel', 'najemca'],
          ['Komu płaci się czynsz', 'najemca właścicielowi', 'podnajemca najemcy'],
          ['Stosunek do właściciela', 'bezpośredni', 'żaden'],
          ['Ochrona ustawowa', 'silna (najem mieszkania)', 'słabsza, pochodna od najmu'],
          ['Koniec', 'wypowiedzeniem lub upływem okresu', 'automatycznie z zakończeniem najmu'],
        ]}
      />
      <P>
        Najważniejszy jest ostatni wiersz. Podnajem nie może przetrwać najmu, z którego wynika. Gdy
        <OdkazClanek slug="vypoved-z-najmu"> wypowiesz najem</OdkazClanek>, kończy się też podnajem —
        a podnajemca, który o niczym nie wiedział, zostaje w mieszkaniu bez tytułu prawnego.
      </P>

      <H2 id="souhlas">Kiedy potrzebna jest twoja zgoda</H2>
      <P>
        Zgodnie z <Zakon>§ 2274</Zakon> najemca może podnająć <strong>część mieszkania</strong> osobie
        trzeciej nawet bez zgody wynajmującego, jeśli sam w mieszkaniu stale mieszka. Typowo chodzi
        o współlokatora w drugim pokoju.
      </P>
      <P>
        Jeśli chce podnająć <strong>całe mieszkanie</strong> albo sam w nim nie mieszka, potrzebuje
        twojej zgody — i musi ona być pisemna. Bez niej to naruszenie obowiązków.
      </P>
      <Ramecek druh="pozor">
        <p>
          Także przy podnajmie części mieszkania najemca musi zawiadomić cię o zwiększeniu liczby osób
          w mieszkaniu, i to bez zbędnej zwłoki. Ma to praktyczny wpływ na
          <OdkazHeslo slug="zalohy-na-sluzby"> zaliczki na usługi</OdkazHeslo>, bo wodę i odpady
          rozlicza się według liczby osób.
        </p>
      </Ramecek>

      <H2 id="bez-souhlasu">Co zrobić, gdy najemca podnajął bez pozwolenia</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Sprawdź sytuację.</strong> Czy najemca nadal mieszka w mieszkaniu? Jeśli tak i chodzi
          o jeden pokój, zgody nie potrzebuje, a ty rozwiązujesz tylko zgłoszenie liczby osób.
        </Polozka>
        <Polozka>
          <strong>Wyślij pisemne wezwanie</strong> do usunięcia naruszenia z rozsądnym terminem. Bez
          niego nie możesz działać dalej, a w sądzie byś nie wygrał.
        </Polozka>
        <Polozka>
          <strong>Jeśli najemca nie usunie naruszenia</strong>, podnajem bez zgody jest rażącym
          naruszeniem obowiązków — czyli przyczyną wypowiedzenia z trzymiesięcznym okresem
          wypowiedzenia.
        </Polozka>
        <Polozka>
          <strong>Nie traktuj podnajemcy jak najemcy.</strong> Nie przyjmuj od niego płatności i nie
          umawiaj się z nim co do korzystania z mieszkania; mogłoby to stworzyć wrażenie, że podnajem
          zaakceptowałeś.
        </Polozka>
      </Seznam>

      <H2 id="rizika">Czym podnajem różni się w praktyce</H2>
      <Seznam>
        <Polozka><strong>Więcej ludzi, większe zużycie.</strong> Zaliczki ustawione na jedną osobę przy trzech się nie zgadzają i na koniec roku wychodzi z tego niedopłata.</Polozka>
        <Polozka><strong>Większe zużycie mieszkania.</strong> Co przy dwóch osobach jest normalnym zużyciem, przy pięciu bywa już szkodą.</Polozka>
        <Polozka><strong>Gorsza orientacja, kto jest w mieszkaniu.</strong> Przy awarii albo przeglądzie nie wiesz, z kim rozmawiać.</Polozka>
        <Polozka><strong>Kaucja pokrywa dług najemcy, nie podnajemcy.</strong> Ten prawnie nie jest ci nic winien — jest winien najemcy.</Polozka>
      </Seznam>

      <H2 id="smlouva">Co wpisać do umowy najmu</H2>
      <P>
        Zakazać podnajmu części mieszkania, w którym najemca mieszka, się nie da. Można jednak
        rozsądnie określić, czego strony od siebie oczekują:
      </P>
      <Ramecek druh="vzor">
        <p>
          „Mieszkanie jest przeznaczone do zamieszkania przez najwyżej trzy osoby. Najemca jest
          zobowiązany bez zbędnej zwłoki pisemnie zawiadomić wynajmującego o zmianie liczby osób
          mieszkających w mieszkaniu. Oddanie całego mieszkania w podnajem wymaga uprzedniej pisemnej
          zgody wynajmującego. Świadczenie usług zakwaterowania w mieszkaniu, w tym krótkoterminowego
          zakwaterowania pośredniczonego przez platformy internetowe, jest niedopuszczalne.”
        </p>
      </Ramecek>
      <P>
        Ostatnie zdanie jest dziś ważniejsze niż to o podnajmie. Krótkoterminowe zakwaterowanie to
        <OdkazHeslo slug="ubytovaci-sluzba"> usługa zakwaterowania</OdkazHeslo> (ubytovací služba),
        a nie podnajem, a skutki dla budynku i sąsiadów są zupełnie inne — omawiam je w artykule
        o <OdkazClanek slug="kratkodoby-pronajem">wynajmie krótkoterminowym</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          W Housiu prowadzisz przy mieszkaniu liczbę osób i poszczególnych najemców, łącznie
          z partnerami i dziećmi. Gdy liczba się zmieni, przekłada się to na zaliczki i na rozliczenie
          wody — a ty masz udokumentowane, od kiedy w mieszkaniu mieszka ile osób.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5 października 2026" zdroje={META.zdroje} />
    </>
  )
}
