import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zavady-a-opravy',
  nadpis: 'Najemca zgłasza usterkę w Czechach: co musisz naprawić, do kiedy i co zapłaci on',
  perex: 'Cieknie bojler, nie działa ogrzewanie, pękła płytka. Kto zorganizuje naprawę, kto za nią zapłaci i jak szybko musisz działać. Co mówi kodeks cywilny o obowiązku utrzymania, obniżce czynszu, awarii i wejściu do mieszkania oraz jak to wszystko udokumentować.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kdo', nadpis: 'Kto co naprawia' },
    { id: 'oznameni', nadpis: 'Jak i kiedy najemca ma zgłosić usterkę' },
    { id: 'lhuta', nadpis: 'Do kiedy musisz naprawić' },
    { id: 'nekonas', nadpis: 'Gdy nie naprawisz: naprawa przez najemcę i obniżka' },
    { id: 'havarie', nadpis: 'Awaria i wejście do mieszkania' },
    { id: 'zavinil', nadpis: 'Gdy usterkę spowodował najemca' },
    { id: 'dokumentace', nadpis: 'Komunikacja i dokumentacja' },
  ],
  faq: [
    {
      otazka: 'Do kiedy wynajmujący musi usunąć usterkę w mieszkaniu?',
      odpoved: 'Ustawa nie określa sztywnego terminu. Wynajmujący usuwa wadę „w odpowiednim czasie” po tym, jak najemca mu ją zgłosił. Co jest odpowiednie, zależy od usterki: niedziałające ogrzewanie w styczniu to coś innego niż pęknięta płytka na balkonie.',
    },
    {
      otazka: 'Czy najemca może naprawić usterkę sam i przysłać mi fakturę?',
      odpoved: 'Tak, jeśli wynajmujący po zgłoszeniu nie usunął jej bez zbędnej zwłoki i należycie. Wtedy może usunąć wadę sam i żądać zwrotu uzasadnionych kosztów albo obniżki czynszu. Nie dotyczy to wad nieistotnych ani wad, których najemca nie zgłosił na czas.',
    },
    {
      otazka: 'Czy najemca może potrącić naprawę z czynszu?',
      odpoved: 'Może potrącić roszczenie z czynszu, najwyżej do wysokości jednego miesięcznego czynszu. Roszczenie musi zgłosić w ciągu sześciu miesięcy od chwili, gdy wadę stwierdził lub mógł stwierdzić, w przeciwnym razie sąd na zarzut wynajmującego mu go nie przyzna.',
    },
    {
      otazka: 'Czy przy awarii mogę wejść do mieszkania bez najemcy?',
      odpoved: 'Ustawa mówi, że wcześniejsze zawiadomienie nie jest wymagane, gdy trzeba zapobiec szkodzie lub grozi niebezpieczeństwo ze zwłoki. Mimo to staraj się zastać najemcę i do mieszkania wchodź najlepiej ze świadkiem. Przy poważnej awarii dzwoń po straż pożarną.',
    },
    {
      otazka: 'Kto płaci za naprawę, którą spowodował najemca?',
      odpoved: 'Najemca. Uszkodzenie, za które odpowiada, ma usunąć sam. Jeśli tego nie zrobi, usunie je wynajmujący na koszt najemcy. Niezapłaconą kwotę wynajmujący może przy zakończeniu najmu potrącić z kaucji.',
    },
  ],
  zdroje: [
    '§ 2208, § 2210, § 2219, § 2235, § 2257, § 2264 do § 2267 i § 2269 kodeksu cywilnego (ustawa nr 89/2012 Sb.)',
    'rozporządzenie rządu nr 308/2015 Sb., w brzmieniu rozporządzenia nr 493/2025 Sb.',
  ],
}

export default function ZavadyAOpravy() {
  return (
    <>
      <Perex>
        Telefon w sobotę wieczorem: „Cieknie nam bojler.” Albo e-mail w poniedziałek: „Nie działa gniazdko w kuchni.”
        Usterki są częścią wynajmu i nie da się ich uniknąć. Można jednak z góry wiedzieć, co jest twoim
        zmartwieniem, a co najemcy, jak szybko musisz działać i co się stanie, jeśli tego nie zrobisz.
      </Perex>

      <Shrnuti>
        <li>Mieszkanie i budynek utrzymujesz w stanie przydatnym do użytku ty. Najemca płaci tylko bieżącą konserwację (běžná údržba) i drobne naprawy (drobné opravy).</li>
        <li>Najemca musi zgłosić usterkę: pilną natychmiast, pozostałe bez zbędnej zwłoki.</li>
        <li>Naprawić musisz w odpowiednim czasie. Jeśli tego nie zrobisz, najemca może naprawić sam na twój koszt albo żądać obniżki czynszu.</li>
        <li>Co najemca zepsuł, naprawi on albo naprawisz ty na jego koszt.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Kto co naprawia</H2>
      <P>
        Zasada jest w <Zakon>§ 2257</Zakon> kodeksu cywilnego. Wynajmujący utrzymuje przez czas
        najmu mieszkanie i budynek w stanie przydatnym do użytku. Najemca wykonuje i opłaca <strong>wyłącznie</strong> bieżącą
        konserwację i drobne naprawy związane z korzystaniem z mieszkania. Wszystko inne należy do ciebie.
      </P>
      <Tabulka
        hlavicka={['Kto', 'Co', 'Przykłady']}
        radky={[
          ['Najemca', 'bieżąca konserwacja', 'malowanie, czyszczenie odpływów, wymiana baterii w czujniku dymu, czyszczenie okapu'],
          ['Najemca', 'drobne naprawy według wykazu w rozporządzeniu', 'klamki, zamki, włączniki, gniazdka, syfony, baterie i prysznice'],
          ['Najemca', 'pozostałe naprawy do 1 500 CZK', 'naprawa zmywarki lub pralki, jeśli mieści się w limicie'],
          ['Ty', 'wszystko ponad to', 'wymiana bojlera, naprawa instalacji, grzejniki, okna, naprawa powyżej 1 500 CZK'],
          ['Ty', 'drobne naprawy ponad roczny limit', 'co przekroczy 150 CZK za m² powierzchni podłogi rocznie'],
        ]}
      />
      <P>
        Limity obowiązują od 1 stycznia 2026 roku według rozporządzenia rządu nr 308/2015 Sb. w brzmieniu nowelizacji
        nr 493/2025 Sb. Czym dokładnie jest drobna naprawa, jak liczy się roczny limit i dlaczego grzejniki
        nigdy nie idą na koszt najemcy, omawiamy w artykule
        o <OdkazClanek slug="drobne-opravy">drobnych naprawach</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Umową nie przerzucisz na najemcę więcej. Postanowień, które ograniczają prawa najemcy
          mieszkania, nie bierze się pod uwagę (<Zakon>§ 2235 ust. 1</Zakon>). Zdanie „najemca pokrywa wszelkie naprawy”
          więc nie obowiązuje, a naprawy ponad ustawowe ramy nadal płacisz ty.
        </p>
      </Ramecek>

      <H2 id="oznameni">Jak i kiedy najemca ma zgłosić usterkę</H2>
      <P>
        Obowiązek zgłaszania usterek ma najemca z mocy ustawy (<Zakon>§ 2264 ust. 1</Zakon>):
      </P>
      <Seznam>
        <Polozka>
          uszkodzenie lub wadę, którą trzeba usunąć bez zwłoki, zgłasza <strong>natychmiast</strong>.
          Typowo cieknie woda, ulatnia się gaz, iskrzy elektryka,
        </Polozka>
        <Polozka>
          inną wadę, która utrudnia zwykłe mieszkanie, zgłasza <strong>bez zbędnej zwłoki</strong>.
        </Polozka>
      </Seznam>
      <P>
        Przy pilnej wadzie najemca ma ponadto zrobić to, czego można od niego rozsądnie oczekiwać, aby nie powstała
        dalsza szkoda: zakręcić wodę, wyłączyć bezpiecznik. Celowo poniesione koszty mu zwrócisz, chyba że
        usterkę spowodował on sam (<Zakon>§ 2264 ust. 2</Zakon>).
      </P>
      <P>
        Późne zgłoszenie ma dla najemcy konsekwencje. Kto nie zgłosi wady bez zbędnej zwłoki
        po tym, jak przy należytej staranności mógł ją stwierdzić, nie ma prawa do zwrotu kosztów. A gdy potem
        naprawi ją sam, nie ma prawa nawet do obniżki czynszu (<Zakon>§ 2265 ust. 3</Zakon>).
      </P>
      <P>
        Ustawa nie określa, w jakiej formie należy zgłaszać wadę. Wpisz więc do umowy, gdzie
        i jak: e-mail ze zdjęciem przy zwykłych usterkach, telefon przy awariach. Dzięki temu można później
        udowodnić, kiedy dowiedziałeś się o usterce.
      </P>

      <H2 id="lhuta">Do kiedy musisz naprawić</H2>
      <P>
        Wynajmujący usuwa uszkodzenie lub wadę „w odpowiednim czasie” po tym, jak najemca mu ją
        zgłosił (<Zakon>§ 2265 ust. 1</Zakon>). Sztywnego terminu w dniach ustawa nie podaje. Odpowiedniość
        ocenia się według tego, jak bardzo usterka ogranicza mieszkanie i jak szybko da się ją rozsądnie naprawić.
      </P>
      <Tabulka
        hlavicka={['Usterka', 'Rozsądna reakcja']}
        radky={[
          ['Wyciek wody, gazu, brak prądu w całym mieszkaniu', 'od razu, jeszcze tego samego dnia'],
          ['Nie działa ogrzewanie lub ciepła woda zimą', 'w ciągu dni, nie tygodni'],
          ['Zepsuta lodówka, pralka, niedziałająca kuchenka', 'w ciągu kilku dni do kilku tygodni'],
          ['Wada kosmetyczna, pęknięta płytka, zacinające się okno', 'spokojnie w ciągu tygodni, po uzgodnieniu'],
        ]}
      />
      <P>
        Tabela to praktyczna wskazówka, a nie norma prawna. Gdy fachowiec nie ma terminu albo czeka się
        na część, napisz to najemcy. Odpowiedniość ocenia sąd według okoliczności, a udokumentowane starania
        o szybką naprawę działają na twoją korzyść.
      </P>
      <H3>Niezbędne naprawy najemca musi znosić</H3>
      <P>
        Naprawę, której nie da się odłożyć na czas po zakończeniu najmu, najemca musi znosić, nawet jeśli
        sprawi mu ona niedogodności (<Zakon>§ 2210 ust. 1</Zakon>). Jeśli jednak trwa nieproporcjonalnie długo lub
        utrudnia korzystanie ponad zwykłą miarę, najemca ma prawo do obniżki czynszu według czasu
        i zakresu naprawy (<Zakon>§ 2210 ust. 2</Zakon>). Remont łazienki na trzy tygodnie zwykle więc nie obejdzie się
        bez obniżki.
      </P>

      <H2 id="nekonas">Gdy nie naprawisz: naprawa przez najemcę i obniżka</H2>
      <P>
        Jeśli nie usuniesz wady bez zbędnej zwłoki i należycie, najemca może usunąć ją sam
        i żądać zwrotu uzasadnionych kosztów, ewentualnie obniżki czynszu. Nie dotyczy to sytuacji, gdy wada
        nie jest istotna (<Zakon>§ 2265 ust. 2</Zakon>).
      </P>
      <Seznam>
        <Polozka>
          <strong>Potrącenie z czynszu.</strong> To, czego najemca od ciebie żąda, może potrącić
          z czynszu, najwyżej do wysokości czynszu za jeden miesiąc (<Zakon>§ 2208 ust. 2</Zakon>).
          Nie oczekuj więc, że po nierozwiązanej usterce wpłynie ci cały czynsz.
        </Polozka>
        <Polozka>
          <strong>Termin sześciu miesięcy.</strong> Roszczenie najemca musi zgłosić w ciągu sześciu miesięcy od
          chwili, gdy wadę stwierdził lub mógł stwierdzić. Jeśli zgłosi je później, a ty podniesiesz ten zarzut,
          sąd mu go nie przyzna (<Zakon>§ 2208 ust. 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Wypowiedzenie bez okresu wypowiedzenia.</strong> Gdy nie usuniesz wady nawet w dodatkowym terminie,
          najemca jej nie spowodował, a chodzi o rażące naruszenie twoich obowiązków, może wypowiedzieć najem bez
          okresu wypowiedzenia (<Zakon>§ 2266</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Najemca w listopadzie zgłasza, że nie działa bojler. Ty odkładasz to przez dwa tygodnie. Najemca
          wzywa hydraulika, naprawa kosztuje 4 800 CZK, a z czynszu 15 000 CZK płaci tylko 10 200 CZK
          z wyjaśnieniem, że potrącił naprawę. Naprawa przekracza 1 500 CZK, a bojler nie jest drobną
          naprawą według wykazu, więc idzie na twój koszt. Najemca zgłosił na czas, a ty nie działałeś. Potrącenie
          jest w porządku i spór najpewniej byś przegrał.
        </p>
      </Ramecek>
      <P>
        Obniżka czynszu nie ma w ustawie sztywnego procentu. Rozstrzyga, jak bardzo i jak długo wada
        ogranicza mieszkanie. Najtaniej jest się co do niej porozumieć samemu i mieć porozumienie na piśmie, na przykład
        w e-mailu.
      </P>

      <H2 id="havarie">Awaria i wejście do mieszkania</H2>
      <P>
        Zwykle musisz oględziny lub naprawę zapowiedzieć najemcy z odpowiednim wyprzedzeniem. Wtedy
        musi ci w niezbędnym zakresie umożliwić oględziny i dostęp w celu naprawy lub konserwacji
        (<Zakon>§ 2219 ust. 1</Zakon>). Wcześniejsze zawiadomienie nie jest wymagane, gdy trzeba
        zapobiec szkodzie lub grozi niebezpieczeństwo ze zwłoki. Jeśli naprawy sprawią najemcy
        więcej niż nieistotne niedogodności, ma prawo do obniżki (<Zakon>§ 2219 ust. 2</Zakon>).
      </P>
      <Seznam cislovany>
        <Polozka>Dzwoń do najemcy. Nawet jeśli zawiadomienie nie jest potrzebne, jego obecność jest dla obu stron najbezpieczniejsza.</Polozka>
        <Polozka>Jeśli nie da się go zastać, a z mieszkania cieknie woda lub czuć gaz, dzwoń po straż pożarną lub pogotowie dostawcy.</Polozka>
        <Polozka>Gdy wchodzisz do mieszkania sam, weź świadka, na przykład sąsiada, i działaj tylko w niezbędnym zakresie.</Polozka>
        <Polozka>Wszystko sfotografuj i od razu napisz najemcy, co się stało, kiedy byłeś w mieszkaniu i co zrobiłeś.</Polozka>
      </Seznam>
      <P>
        Poza awarią nie wchodź do mieszkania bez zgody najemcy, nawet jeśli masz klucze. Mieszkanie jest przez czas
        najmu jego domem. Pomaga też <Zakon>§ 2269</Zakon>: gdy najemca ma być nieobecny dłużej niż
        dwa miesiące, a mieszkanie będzie trudno dostępne, musi cię o tym zawiadomić i wskazać osobę, która w razie
        potrzeby zapewni wejście. Jeśli nikogo nie wskaże, osobą tą jest wynajmujący.
      </P>
      <P>
        Przy awarii warto zajrzeć do <OdkazHeslo slug="pojisteni-nemovitosti">ubezpieczenia
        nieruchomości</OdkazHeslo>. Zalanie sąsiada czy pęknięta rura są często objęte ochroną, ale ubezpieczyciel
        będzie chciał zdjęć i szybkiego zgłoszenia.
      </P>

      <H2 id="zavinil">Gdy usterkę spowodował najemca</H2>
      <P>
        Rozbita umywalka po upadku flakonu, wypalona dziura w blacie, odpływ zapchany tłuszczem. To nie są
        wady, które masz naprawić ty. Uszkodzenie, za które odpowiada najemca, ma usunąć on. Jeśli
        tego nie zrobi, usuniesz je ty na jego koszt (<Zakon>§ 2267</Zakon>).
      </P>
      <Seznam>
        <Polozka>Najpierw pisemnie wezwij najemcę do usunięcia uszkodzenia i daj mu rozsądny termin.</Polozka>
        <Polozka>Gdy nie działa, zleć naprawę i wyślij mu fakturę z wezwaniem do zapłaty.</Polozka>
        <Polozka>
          Czego nie zapłaci, możesz przy zakończeniu najmu potrącić
          z <OdkazHeslo slug="jistota">kaucji</OdkazHeslo>. Więcej w artykule
          o <OdkazClanek slug="jistota-kauce">kaucji i jej zwrocie</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Uważaj na różnicę między uszkodzeniem a <OdkazHeslo slug="bezne-opotrebeni">zwykłym zużyciem</OdkazHeslo>.
        Jeśli pralka po dziesięciu latach przestanie działać, najemca nie ponosi za to winy i nową kupujesz ty. Kto
        odpowiada za usterkę, udowadnia się w sporze. Bez zdjęć stanu mieszkania przy wprowadzeniu się to słowo przeciwko słowu.
      </P>

      <H2 id="dokumentace">Komunikacja i dokumentacja</H2>
      <P>
        Większość sporów o naprawy nie powstaje z powodu pieniędzy, ale dlatego, że strony inaczej pamiętają,
        kto co kiedy powiedział. Kilka nawyków, które oszczędzą ci nerwów:
      </P>
      <Seznam>
        <Polozka>
          <strong>Odpowiedz od razu, nawet jeśli jeszcze nie masz rozwiązania.</strong> „Dzięki, przyjąłem, jutro dzwonię
          do hydraulika” to dowód, że działasz.
        </Polozka>
        <Polozka>
          <strong>Ustalaj terminy na piśmie.</strong> SMS lub e-mail z datą i godziną przyjścia
          fachowca spełnia wymóg wcześniejszego zawiadomienia według § 2219.
        </Polozka>
        <Polozka>
          <strong>Zachowuj faktury i zdjęcia przed naprawą i po niej.</strong> Przydadzą się w sporze o kaucję
          i przy podatkach, bo naprawy, które płacisz ty, są przy rozliczaniu rzeczywistych wydatków kosztem
          uzyskania przychodu. Więcej w artykule o <OdkazClanek slug="dane-z-pronajmu">podatkach od najmu</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Przy drobnych naprawach pilnuj rocznego limitu.</strong> Gdy najemca płaci trzecią drobną
          naprawę w roku, musisz wiedzieć, ile już zapłacił.
        </Polozka>
        <Polozka>
          <strong>Powtarzającą się usterkę rozwiązuj u źródła.</strong> Trzecia naprawa tego samego bojlera w roku
          to sygnał do wymiany, a nie do kolejnej naprawy.
        </Polozka>
      </Seznam>
      <P>
        Procedurę zgłaszania wad, dostęp do mieszkania i drobne naprawy wpisz do umowy. Co jeszcze
        nie może w niej zabraknąć, znajdziesz w artykule o <OdkazClanek slug="najemni-smlouva">umowie najmu</OdkazClanek>.
        Szczególnym rozdziałem usterek jest pleśń, której poświęcamy
        artykuł <OdkazClanek slug="plisen-v-byte">Pleśń w wynajmowanym mieszkaniu</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          W Housio zapisujesz przy każdym mieszkaniu wydatki z fakturą i kategorią, więc wiesz, ile
          kosztowały cię naprawy. Przy nieruchomości przechowujesz dokumenty i notatki z zadaniami, na przykład „zamówić
          kominiarza”, a w zakładce przeglądów widzisz, kiedy potrzebna jest kolejna kontrola.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 grudnia 2026" zdroje={META.zdroje} />
    </>
  )
}
