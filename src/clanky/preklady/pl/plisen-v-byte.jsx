import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'plisen-v-byte',
  nadpis: 'Pleśń w wynajmowanym mieszkaniu w Czechach: kto za nią odpowiada i co robić',
  perex: 'Pleśń to jeden z najczęstszych sporów między wynajmującym a najemcą. Raz winny jest budynek, innym razem sposób mieszkania. Jak rozpoznać, o który przypadek chodzi, co mówi prawo, jak udokumentować pleśń i jak uniknąć sporu o kaucję.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'pricina', nadpis: 'Skąd bierze się pleśń' },
    { id: 'kdo', nadpis: 'Kto za nią odpowiada' },
    { id: 'oznameni', nadpis: 'Najemca musi zgłosić pleśń' },
    { id: 'dokumentace', nadpis: 'Jak udokumentować pleśń' },
    { id: 'sleva', nadpis: 'Obniżka czynszu i naprawa na twój koszt' },
    { id: 'kauce', nadpis: 'Pleśń a spór o kaucję' },
    { id: 'prevence', nadpis: 'Zapobieganie i co wpisać do umowy' },
  ],
  faq: [
    {
      otazka: 'Kto płaci za usunięcie pleśni w wynajmowanym mieszkaniu?',
      odpoved: 'Zależy od przyczyny. Gdy pleśń powstała z powodu wady mieszkania lub budynku, na przykład przecieków, nieszczelnych okien albo mostka termicznego, usuwa ją wynajmujący. Gdy powstała przez niewłaściwe użytkowanie, typowo w mało wietrzonym i mało ogrzewanym mieszkaniu, skutki ponosi najemca.',
    },
    {
      otazka: 'Czy najemca może z powodu pleśni żądać obniżki czynszu?',
      odpoved: 'Tak, jeśli chodzi o istotną wadę, którą ma usunąć wynajmujący, najemca zgłosił ją na czas, a wynajmujący nie usunął jej bez zbędnej zwłoki i należycie. Gdy najemca nie zgłosił wady bez zbędnej zwłoki, traci prawo do zwrotu kosztów.',
    },
    {
      otazka: 'Czy mogę za pleśń potrącić pieniądze z kaucji?',
      odpoved: 'Tylko gdy za pleśń odpowiada najemca i powstała przez to szkoda wykraczająca poza zwykłe zużycie. Musisz umieć to udowodnić, najlepiej protokołem zdawczo-odbiorczym ze zdjęciami z wprowadzenia się i wyprowadzki. Pleśni z wady budynku z kaucji potrącić nie można.',
    },
    {
      otazka: 'Co jeśli za pleśń odpowiada wada w częściach wspólnych budynku?',
      odpoved: 'Wobec najemcy rozwiązujesz ją ty, bo to ty odpowiadasz mu za stan mieszkania. Naprawę dachu, elewacji czy pionów musisz jednak wywalczyć we wspólnocie właścicieli lub u zarządcy budynku. Powiadom ich na piśmie i dołącz zdjęcia.',
    },
    {
      otazka: 'Czy wystarczy pomalować pleśń farbą przeciwgrzybiczą?',
      odpoved: 'Jako pierwsza pomoc tak, jako rozwiązanie nie. Gdy przyczyna trwa, pleśń wróci. Najpierw ustal, skąd pochodzi wilgoć, i dopiero potem naprawiaj i maluj. Przy powracającej pleśni warto zlecić jej ocenę specjaliście.',
    },
  ],
  zdroje: [
    '§ 2208, § 2219, § 2254, § 2257, § 2264, § 2265, § 2267 i § 2293 kodeksu cywilnego (ustawa nr 89/2012 Sb.)',
    'ulotka czeskiego Rzecznika Praw Obywatelskich (veřejný ochránce práv) „Plíseň v bytě a jiné (stavební) závady” (Pleśń w mieszkaniu i inne wady budowlane)',
  ],
}

export default function PlisenVByte() {
  return (
    <>
      <Perex>
        Najemca przysyła zdjęcie czarnego narożnika w sypialni i pyta, kiedy przyjdziesz to naprawić. Ty
        myślisz sobie, że wystarczyłoby więcej wietrzyć. Kto ma rację? Czasem on, czasem ty, a często po trochu obaj.
        Pleśń nie jest kwestią opinii, lecz przyczyny. A tę trzeba ustalić, zanim zaczniecie się kłócić
        o pieniądze.
      </Perex>

      <Shrnuti>
        <li>Pleśń z wady mieszkania lub budynku (przecieki, nieszczelne okna, mostek termiczny) idzie na twój koszt.</li>
        <li>Pleśń z niewłaściwego użytkowania (mało wietrzenia i ogrzewania, suszenie prania) idzie na koszt najemcy.</li>
        <li>Najemca musi zgłosić wadę bez zbędnej zwłoki, inaczej traci prawo do zwrotu kosztów, a ewentualnie także do obniżki czynszu.</li>
        <li>Bez zdjęć i protokołu zdawczo-odbiorczego przegrasz każdy spór o kaucję.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="pricina">Skąd bierze się pleśń</H2>
      <P>
        Pleśń potrzebuje wilgoci. Ta dostaje się do mieszkania dwiema drogami: z zewnątrz, z powodu stanu
        budynku, albo od środka, z powodu tego, jak się w mieszkaniu żyje. Czeski Rzecznik Praw Obywatelskich (veřejný ochránce práv) w swojej
        ulotce podsumowuje to tak samo: przyczyną bywają wady budowlane i niewłaściwe użytkowanie mieszkania.
      </P>
      <Tabulka
        hlavicka={['Wada mieszkania lub budynku', 'Sposób użytkowania']}
        radky={[
          ['przeciekanie przez dach, balkon lub od sąsiada', 'mało wietrzenia, zwłaszcza zimą'],
          ['nieszczelności wokół okien, nieszczelne rury', 'niewystarczające ogrzewanie, wyłączone grzanie w części mieszkania'],
          ['mostki termiczne, słaba izolacja budynku', 'suszenie prania w mieszkaniu bez wietrzenia'],
          ['wilgotne mury, uszkodzona izolacja fundamentów', 'meble ustawione ciasno przy zimnej ścianie zewnętrznej'],
          ['niesprawna wentylacja łazienki', 'gotowanie i prysznic bez wentylacji'],
        ]}
      />
      <P>
        Kilka wskazówek, które pomogą oszacować przyczynę jeszcze przed wizytą specjalisty:
      </P>
      <Seznam>
        <Polozka>
          <strong>Gdzie jest pleśń.</strong> Narożnik ściany zewnętrznej, ościeża okien albo miejsce pod sufitem
          na ostatnim piętrze wskazują raczej na mostek termiczny lub przeciek. Pleśń za szafą albo
          w miejscach, gdzie suszy się pranie, wskazuje raczej na użytkowanie.
        </Polozka>
        <Polozka>
          <strong>Czy była w mieszkaniu już wcześniej.</strong> Gdy pojawia się u każdego najemcy w
          tym samym miejscu, problem jest najpewniej w budynku.
        </Polozka>
        <Polozka>
          <strong>Czy coś zmieniło się w mieszkaniu.</strong> Nowe plastikowe okna bez wietrzenia albo
          zaklejone kratki wentylacyjne potrafią zrobić z dawniej suchego mieszkania wilgotne.
        </Polozka>
        <Polozka>
          <strong>Jak w mieszkaniu się żyje.</strong> Cztery osoby w kawalerce z aneksem (1+kk) z suszarką w salonie wytworzą
          więcej wilgoci niż jedna osoba, która przychodzi tylko spać.
        </Polozka>
      </Seznam>

      <H2 id="kdo">Kto za nią odpowiada</H2>
      <P>
        Podstawa jest w <Zakon>§ 2257</Zakon> kodeksu cywilnego. Wynajmujący utrzymuje przez czas
        najmu mieszkanie i budynek w stanie przydatnym do użytku. Najemca wykonuje i opłaca tylko bieżącą
        konserwację (běžná údržba) i drobne naprawy (drobné opravy) związane z korzystaniem z mieszkania.
      </P>
      <H3>Pleśń z wady mieszkania lub budynku</H3>
      <P>
        Gdy pleśń powoduje przeciek, mostek termiczny lub nieszczelne okno, chodzi o wadę, którą masz
        usunąć ty, i to w odpowiednim czasie po tym, jak najemca ci ją zgłosił (<Zakon>§ 2265 ust. 1</Zakon>).
        Jeśli przyczyna leży w częściach wspólnych budynku, na przykład w dachu lub elewacji, wobec
        najemcy nadal odpowiadasz za nią ty. Naprawę musisz jednak wywalczyć we{' '}
        <OdkazHeslo slug="svj">wspólnocie właścicieli</OdkazHeslo> lub u zarządcy budynku.
      </P>
      <H3>Pleśń z niewłaściwego użytkowania</H3>
      <P>
        Najemca ma używać mieszkania należycie, zgodnie z umową (<Zakon>§ 2255</Zakon>). Gdy pleśń
        powstała przez to, że nie wietrzył i nie ogrzewał mieszkania, chodzi o uszkodzenie, za które odpowiada on. Ma je
        usunąć sam. Jeśli tego nie zrobi, usuniesz je ty na jego koszt (<Zakon>§ 2267</Zakon>).
      </P>
      <Ramecek druh="pozor">
        <p>
          Wiele przypadków jest pół na pół. Mieszkanie ma słabsze miejsce przy oknie, a najemca do tego mało wietrzy. Pleśń
          bez jednego i drugiego by nie powstała. Tu bardziej opłaca się porozumienie niż spór: ty naprawisz
          słabe miejsce, najemca poprawi wietrzenie, a koszty malowania podzielicie.
        </p>
      </Ramecek>

      <H2 id="oznameni">Najemca musi zgłosić pleśń</H2>
      <P>
        Obowiązek zgłoszenia wady ma najemca bezpośrednio z ustawy (<Zakon>§ 2264 ust. 1</Zakon>):
      </P>
      <Seznam>
        <Polozka>
          wadę, którą trzeba usunąć bez zwłoki, na przykład przeciek, zgłasza <strong>natychmiast</strong>,
        </Polozka>
        <Polozka>
          inną wadę, która utrudnia zwykłe mieszkanie, zgłasza <strong>bez zbędnej zwłoki</strong>.
        </Polozka>
      </Seznam>
      <P>
        Przy przecieku ma ponadto zrobić to, czego można rozsądnie oczekiwać, aby nie powstała dalsza szkoda. Na przykład
        podstawić wiadro pod kapiący sufit i zadzwonić do ciebie. Koszty tego mu zwrócisz, jeśli wady
        nie spowodował sam (<Zakon>§ 2264 ust. 2</Zakon>).
      </P>
      <P>
        Co jeśli najemca milczy? Jeśli nie zgłosił wady bez zbędnej zwłoki po tym, jak przy należytej
        staranności mógł ją stwierdzić, nie ma prawa do zwrotu kosztów. A gdy potem usunie ją sam, nie ma prawa
        nawet do obniżki czynszu (<Zakon>§ 2265 ust. 3</Zakon>). Pleśń, która przez rok po cichu
        rozłaziła się po ścianie, idzie więc przynajmniej częściowo na jego konto, nawet jeśli jej przyczyną była wada budynku.
      </P>

      <H2 id="dokumentace">Jak udokumentować pleśń</H2>
      <P>
        Spór o pleśń rozstrzyga się według tego, kto ma lepsze dowody. Gdy tylko dowiesz się o pleśni:
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Umów się na oględziny.</strong> Gdy zapowiesz je z odpowiednim wyprzedzeniem, najemca
          musi ci je w niezbędnym zakresie umożliwić, tak samo jak dostęp w celu naprawy
          (<Zakon>§ 2219 ust. 1</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Fotografuj z datą.</strong> Całe pomieszczenie, żeby było widać, gdzie jest pleśń,
          i zbliżenie z czymś dla skali. Sfotografuj też otoczenie: suszarkę, meble przy ścianie, stan okien, kratki
          wentylacyjne.
        </Polozka>
        <Polozka>
          <strong>Zmierz wilgotność.</strong> Zwykły pokojowy higrometr sam w sobie niczego nie dowodzi,
          ale powtarzane pomiary o tej samej porze dają obraz, jak w mieszkaniu się żyje.
        </Polozka>
        <Polozka>
          <strong>Zapisz, co sobie powiedzieliście.</strong> Krótki e-mail po oględzinach: co widziałeś,
          co zrobisz ty, co ma zrobić najemca i do kiedy. Ślad na piśmie znaczy więcej niż najlepsze wspomnienie.
        </Polozka>
        <Polozka>
          <strong>Przy powracającej pleśni zaproś specjalistę.</strong> Badanie budowlano-techniczne albo
          zdjęcie termowizyjne pokaże mostki termiczne i przecieki. Kosztuje, ale w sporze ma
          większą wagę niż twoje zdjęcie i twierdzenie najemcy.
        </Polozka>
      </Seznam>
      <P>
        Najcenniejszy dokument powstaje jednak wcześniej, niż pojawi się jakakolwiek pleśń. Jest
        to <OdkazClanek slug="predavaci-protokol">protokół zdawczo-odbiorczy</OdkazClanek> ze zdjęciami
        z wprowadzenia się. Gdy masz w nim czyste narożniki i suche ościeża, masz dowód, w jakim stanie najemca przejął mieszkanie.
      </P>

      <H2 id="sleva">Obniżka czynszu i naprawa na twój koszt</H2>
      <P>
        Gdy chodzi o wadę, którą masz usunąć ty, a nie usuniesz jej bez zbędnej zwłoki
        i należycie, najemca może usunąć ją sam i żądać zwrotu uzasadnionych kosztów, ewentualnie
        obniżki czynszu. Nie dotyczy to sytuacji, gdy wada nie jest istotna (<Zakon>§ 2265 ust. 2</Zakon>).
        Ogólna procedura przy zgłoszonych wadach jest w artykule
        o <OdkazClanek slug="zavady-a-opravy">usterkach i naprawach</OdkazClanek>.
      </P>
      <Seznam>
        <Polozka>
          <strong>Potrącenie.</strong> Najemca może to, czego od ciebie żąda, potrącić z czynszu,
          najwyżej do wysokości jednego miesięcznego czynszu (<Zakon>§ 2208 ust. 2</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Sześć miesięcy.</strong> Roszczenie najemca musi zgłosić w ciągu sześciu miesięcy od chwili,
          gdy wadę stwierdził lub mógł stwierdzić. Jeśli nie zdąży, a ty podniesiesz zarzut spóźnienia,
          sąd mu go nie przyzna (<Zakon>§ 2208 ust. 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Wysokość obniżki.</strong> Ustawa dla mieszkań nie określa sztywnego procentu. Zależy to od tego, jak
          bardzo wada ogranicza mieszkanie: co innego pleśń w rogu łazienki, co innego sypialnia nienadająca się do zamieszkania.
        </Polozka>
        <Polozka>
          <strong>Ostateczność.</strong> Gdy nie usuniesz wady nawet w dodatkowym terminie, a chodzi
          o rażące naruszenie twoich obowiązków, najemca może wypowiedzieć najem bez okresu wypowiedzenia
          (<Zakon>§ 2266</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Czynsz wynosi 16 000 CZK. W styczniu najemca zgłasza pleśń w sypialni pod dachem, bo
          przecieka. Na naprawę dachu czekasz trzy miesiące na wspólnotę, a sypialni w tym czasie prawie nie da się
          używać. Rozsądnym porozumieniem jest na przykład obniżka 2 000 CZK miesięcznie do czasu naprawy, czyli 6 000 CZK.
          Porozumieć się i mieć to w e-mailu wyjdzie taniej niż czekać, czy najemca
          nie zacznie sam potrącać z czynszu.
        </p>
      </Ramecek>

      <H2 id="kauce">Pleśń a spór o kaucję</H2>
      <P>
        Przy zakończeniu najmu zwracasz <OdkazHeslo slug="jistota">kaucję</OdkazHeslo> (jistota) i potrącasz
        z niej to, co najemca jest ci winien z tytułu najmu (<Zakon>§ 2254 ust. 2</Zakon>). Najemca ma ci mieszkanie
        oddać w stanie, w jakim je przejął, z wyjątkiem zwykłego zużycia i wad, które miałeś
        usunąć ty (<Zakon>§ 2293 ust. 1</Zakon>).
      </P>
      <P>
        Wynikają z tego dwie zasady:
      </P>
      <Seznam>
        <Polozka>
          <strong>Pleśni z wady budynku z kaucji nie potrącisz.</strong> To wada, którą masz usunąć
          ty, a ustawa wyraźnie ją wyłącza.
        </Polozka>
        <Polozka>
          <strong>Pleśń z zaniedbanego wietrzenia potrącić możesz,</strong> ale tylko jeśli umiesz udowodnić
          trzy rzeczy: że przy wprowadzeniu się jej nie było, że powstała przez użytkowanie i ile kosztowało jej usunięcie.
          Czyli protokół ze zdjęciami, zapis z oględzin i fakturę.
        </Polozka>
      </Seznam>
      <P>
        Wyblakła farba po latach mieszkania to <OdkazHeslo slug="bezne-opotrebeni">zwykłe zużycie</OdkazHeslo>.
        Pleśń, której najemca latami nie rozwiązywał i nie zgłosił, już nie. Szczegółowo o tym, co i jak potrącać
        z kaucji, piszemy w artykule o <OdkazClanek slug="jistota-kauce">kaucji</OdkazClanek>.
      </P>

      <H2 id="prevence">Zapobieganie i co wpisać do umowy</H2>
      <H3>Co możesz zrobić ty</H3>
      <Seznam>
        <Polozka>Zleć sprawdzenie i naprawę znanych słabych miejsc, zanim wprowadzi się kolejny najemca.</Polozka>
        <Polozka>Pilnuj wentylacji łazienki i kuchni. Sprawny wentylator jest tańszy niż nowe malowanie.</Polozka>
        <Polozka>Przy nowych oknach licz się z tym, że mieszkanie będzie trzeba więcej wietrzyć, i powiedz to najemcy.</Polozka>
        <Polozka>Przy przekazaniu mieszkania pokaż najemcy, gdzie są ryzykowne narożniki, i daj mu proste wskazówki dotyczące wietrzenia i ogrzewania.</Polozka>
      </Seznam>
      <H3>Co wpisać do umowy</H3>
      <Seznam>
        <Polozka>
          <strong>Jak użytkować mieszkanie.</strong> Regularne wietrzenie, ogrzewanie wszystkich pomieszczeń w sezonie grzewczym,
          niesuszenie prania bez wietrzenia. To doprecyzowanie należytego użytkowania, a nie nowy dodatkowy obowiązek.
        </Polozka>
        <Polozka>
          <strong>Jak i gdzie zgłaszać wady.</strong> Na przykład e-mailem ze zdjęciem. Ustawowy obowiązek zgłoszenia
          wady obowiązuje i bez tego, ale uzgodniony kanał pomoże w sporze udowodnić, kiedy o wadzie była mowa.
        </Polozka>
        <Polozka>
          <strong>Dostęp w celu kontroli.</strong> Z jakim wyprzedzeniem zapowiesz oględziny. Ustawową
          zasadę „z odpowiednim wyprzedzeniem” w ten sposób doprecyzujecie.
        </Polozka>
      </Seznam>
      <P>
        Umową nie przeniesiesz jednak na najemcę odpowiedzialności za wady budynku. Postanowień, które
        ograniczają prawa najemcy mieszkania, nie bierze się pod uwagę (<Zakon>§ 2235 ust. 1</Zakon>). Zdanie „za
        pleśń zawsze odpowiada najemca” nie pomoże ci więc w sądzie. Co jeszcze należy do umowy, znajdziesz
        w artykule o <OdkazClanek slug="najemni-smlouva">umowie najmu</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          W Housio przechowujesz przy nieruchomości dokumenty i notatki, więc protokół zdawczo-odbiorczy, zdjęcia
          z oględzin i opinię masz w jednym miejscu. Faktury za usunięcie pleśni zapiszesz w wydatkach
          przy konkretnym mieszkaniu, a przy zakończeniu najmu przygotujesz w Housio rozliczenie kaucji.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 grudnia 2026" zdroje={META.zdroje} />
    </>
  )
}
