import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'clenove-domacnosti',
  nadpis: 'Kto może mieszkać w wynajętym mieszkaniu w Czechach: domownicy, współlokatorzy i goście',
  perex: 'Najemca wprowadził się sam, a dziś jest ich w mieszkaniu pięcioro. Co na to ustawa, kiedy możesz zastrzec sobie zgodę, gdzie leży granica między gościem a członkiem gospodarstwa domowego i co ma z tym wspólnego rozliczenie usług.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'pravo', nadpis: 'Najemca ma prawo przyjąć kogokolwiek' },
    { id: 'souhlas', nadpis: 'Kiedy możesz zastrzec sobie zgodę' },
    { id: 'pocet', nadpis: 'Ile osób to jeszcze rozsądnie' },
    { id: 'navsteva', nadpis: 'Gość, współlokator czy podnajemca' },
    { id: 'zalohy', nadpis: 'Dlaczego to nie tylko formalność: zaliczki i zużycie' },
    { id: 'smlouva', nadpis: 'Co uzgodnić w umowie' },
  ],
  faq: [
    {
      otazka: 'Czy najemca może wprowadzić się z partnerką, nie pytając mnie?',
      odpoved: 'Tak. Ustawa daje najemcy prawo przyjąć do swojego gospodarstwa domowego kogokolwiek, a w przypadku osoby bliskiej nie możesz zastrzec sobie zgody. Musi ci jednak bez zbędnej zwłoki zgłosić, że liczba osób w mieszkaniu wzrosła — jeśli nie zrobi tego w ciągu dwóch miesięcy, uważa się, że poważnie naruszył swój obowiązek.',
    },
    {
      otazka: 'Czy mogę w umowie zakazać, by w mieszkaniu mieszkał ktoś jeszcze?',
      odpoved: 'Całkowicie zakazać nie. Możesz jednak zastrzec sobie w umowie zgodę na przyjęcie nowego członka gospodarstwa domowego — nie dotyczy to osób bliskich ani przypadków zasługujących na szczególne względy. Zgoda na przyjęcie osoby innej niż bliska musi być pisemna.',
    },
    {
      otazka: 'Ile osób może mieszkać w mieszkaniu?',
      odpoved: 'Ustawa nie podaje liczby. Masz prawo żądać, by liczba osób odpowiadała wielkości mieszkania i by wszyscy mogli w nim żyć w zwykłych, wygodnych i higienicznie odpowiednich warunkach. Czworo dorosłych w kawalerce tego warunku nie spełnia, dwoje dorosłych i dwoje dzieci w mieszkaniu 3+1 tak.',
    },
    {
      otazka: 'Czy współlokator jest podnajemcą?',
      odpoved: 'Zależy, czy płaci najemcy za mieszkanie. Jeśli płaci, chodzi o podnajem części mieszkania — najemca może go ustanowić bez twojej zgody, jeśli sam w mieszkaniu stale mieszka. Jeśli nie płaci i tylko tam mieszka, jest członkiem gospodarstwa domowego. Dla ciebie różnica polega głównie na tym, czego możesz żądać na potwierdzenie.',
    },
    {
      otazka: 'Czy najemca musi mi zgłaszać, gdy ktoś się wyprowadzi?',
      odpoved: 'Tak, zmniejszenie liczby członków gospodarstwa domowego ma zgłosić bez zbędnej zwłoki tak samo jak zwiększenie. W praktyce zapomina się o tym częściej — a to działa na korzyść najemcy, bo zaliczki na wodę i śmieci liczy się według liczby osób.',
    },
    {
      otazka: 'Co się stanie, gdy najemca umrze?',
      odpoved: 'Najem przechodzi na członka gospodarstwa domowego, który mieszkał w mieszkaniu w dniu śmierci i nie ma własnego mieszkania. Na bliskich krewnych automatycznie, na pozostałych tylko za twoją zgodą. Najem przejęty w ten sposób kończy się najpóźniej po dwóch latach — nie dotyczy to sytuacji, gdy osoba ta miała w dniu przejścia co najmniej siedemdziesiąt lat.',
    },
  ],
  zdroje: ['§ 2272 i § 2273 kodeksu cywilnego', '§ 2279 kodeksu cywilnego', '§ 22 ust. 1 kodeksu cywilnego'],
}

export default function CleneDomacnosti() {
  return (
    <>
      <Perex>
        Wynająłeś mieszkanie jednej osobie, a po roku mieszka tam pięć. To naruszenie umowy czy
        twój pech? Odpowiedź brzmi: jedno albo drugie, zależnie od tego, kim są ci ludzie i czy najemca
        ci o nich powiedział.
      </Perex>

      <Shrnuti>
        <li>Najemca ma prawo przyjąć do gospodarstwa domowego kogokolwiek — i zgłosić ci to.</li>
        <li>Zgodę możesz sobie zastrzec, ale nigdy w przypadku osób bliskich.</li>
        <li>Liczbę osób możesz ograniczyć do rozsądnej względem wielkości mieszkania, a nie dowolnie.</li>
        <li>Brak zgłoszenia w ciągu dwóch miesięcy to poważne naruszenie obowiązku.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="pravo">Najemca ma prawo przyjąć kogokolwiek</H2>
      <P>
        <Zakon>§ 2272</Zakon> zaczyna się zdaniem, które zaskakuje prawie każdego wynajmującego:
        „Najemca ma prawo przyjmować w swoim gospodarstwie domowym kogokolwiek.” Nie wynajął mieszkania tylko dla siebie,
        wynajął je do mieszkania — a z kim mieszka, to jego sprawa.
      </P>
      <P>
        Ustawa dodaje do tego jednak obowiązek: wzrost liczby osób mieszkających w mieszkaniu najemca musi ci
        zgłosić <strong>bez zbędnej zwłoki</strong>. Jeśli nie zrobi tego nawet w ciągu dwóch miesięcy od zmiany,
        uważa się, że poważnie naruszył swój obowiązek — a to już jest podstawa do wypowiedzenia.
      </P>
      <Ramecek druh="pozor">
        <p>
          Zwróć uwagę, co jest naruszeniem, a co nie. Naruszeniem nie jest to, że ktoś się wprowadził.
          Naruszeniem jest to, że nikt ci o tym nie powiedział. Gdy więc piszesz wezwanie, nie wytykaj najemcy
          obecności partnerki — wytknij mu niewypełniony obowiązek zgłoszenia.
        </p>
      </Ramecek>

      <H2 id="souhlas">Kiedy możesz zastrzec sobie zgodę</H2>
      <P>
        Drugi ustęp § 2272 daje ci narzędzie: w umowie możesz zastrzec sobie zgodę na przyjęcie
        nowego członka do gospodarstwa domowego najemcy. Ma to jednak dwie sztywne granice.
      </P>
      <Seznam>
        <Polozka>
          <strong>Nie dotyczy to osoby bliskiej (osoba blízká).</strong> Partner, rodzic, rodzeństwo, dziecko, wnuk —
          od nich zgody wymagać nie możesz, nawet gdyby tak stało w umowie. Krąg osób bliskich
          określa <Zakon>§ 22</Zakon>: krewny w linii prostej, rodzeństwo, małżonek lub partner
          oraz osoby, które stale razem mieszkają.
        </Polozka>
        <Polozka>
          <strong>Nie dotyczy to przypadków zasługujących na szczególne względy.</strong> Ustawa ich nie wymienia.
          W praktyce chodzi o sytuacje takie jak przyjęcie osoby zależnej od opieki czy tymczasowe przyjęcie człowieka
          w potrzebie.
        </Polozka>
      </Seznam>
      <P>
        Od kogokolwiek innego — kolegi ze studiów, przyjaciela, kolegi z pracy — zgody wymagać możesz. I musi
        mieć <strong>formę pisemną</strong>. Zgoda przez telefon lub milcząca jest w przypadku osoby innej niż bliska
        bez znaczenia prawnego.
      </P>

      <H2 id="pocet">Ile osób to jeszcze rozsądnie</H2>
      <P>
        Trzeci ustęp jest tym, o który toczą się spory. Masz prawo żądać, by w mieszkaniu mieszkała tylko
        taka liczba osób, która jest <strong>adekwatna do wielkości mieszkania</strong> i nie przeszkadza temu, by
        wszystkie mogły żyć w zwykłych, wygodnych i higienicznie odpowiednich warunkach.
      </P>
      <P>
        Żadnej liczby w ustawie nie ma i nie będzie — ocenia się to w każdym przypadku osobno. Co z tego sformułowania
        wynika w praktyce:
      </P>
      <Tabulka
        hlavicka={['Sytuacja', 'Jak to najpewniej się skończy']}
        radky={[
          ['2 dorosłych + 2 dzieci w mieszkaniu 3+1', 'w porządku'],
          ['4 niespokrewnionych dorosłych w mieszkaniu 2+1', 'sporne, zależy od powierzchni i układu'],
          ['3 dorosłych w kawalerce', 'prawdopodobnie nieadekwatne'],
          ['W umowie „najwyżej 1 osoba” przy mieszkaniu 3+1', 'nieważne — ograniczenie nie jest adekwatne do wielkości mieszkania'],
        ]}
      />
      <P>
        Ostatni wiersz jest ważny. Postanowienia, które ograniczałoby liczbę osób daleko poniżej pojemności mieszkania,
        sąd nie uzna — obchodzi ono bowiem prawo najemcy do przyjęcia do gospodarstwa domowego kogokolwiek.
      </P>

      <H2 id="navsteva">Gość, współlokator czy podnajemca</H2>
      <P>
        Trzy różne sytuacje, trzy różne zasady. Jeśli je pomylisz, napiszesz złe wezwanie.
      </P>
      <Tabulka
        hlavicka={['', 'Gość', 'Członek gospodarstwa domowego', 'Podnajemca']}
        radky={[
          ['Jak długo', 'od dni do tygodni', 'stale', 'stale'],
          ['Płaci za mieszkanie', 'nie', 'nie', 'tak, najemcy'],
          ['Twoja zgoda', 'nigdy', 'można ją zastrzec (nie dla bliskich)', 'przy części mieszkania nie, przy całym tak'],
          ['Zgłoszenie liczby osób', 'nie', 'tak', 'tak'],
        ]}
      />
      <P>
        Granicy między długą wizytą a członkiem gospodarstwa domowego nie ma w ustawie i w praktyce ocenia się
        ją według tego, czy ten człowiek tam <strong>mieszka</strong> — ma tam rzeczy, pocztę, regularnie
        tam śpi. Szczegóły dotyczące podnajmu omawia
        osobny <OdkazClanek slug="podnajem">artykuł o podnajmie</OdkazClanek>.
      </P>

      <H2 id="zalohy">Dlaczego to nie tylko formalność: zaliczki i zużycie</H2>
      <P>
        Obowiązek zgłoszenia to nie biurokracja dla biurokracji. Wiszą na nim pieniądze.
      </P>
      <Seznam>
        <Polozka>
          <strong>Wodę, ścieki i śmieci rozlicza się według liczby osób.</strong> Gdy w mieszkaniu
          niepostrzeżenie podwoi się liczba ludzi, zaliczki ustawione na jedną osobę przestają wystarczać, a na koniec
          roku wychodzi z tego niedopłata, którą odzyskuje się trudniej niż wyższą zaliczkę.
          Procedurę omawia <OdkazClanek slug="vyuctovani-sluzeb">artykuł o rozliczeniu opłat za usługi</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Zużycie rośnie szybciej niż liniowo.</strong> Co przy dwóch osobach jest
          <OdkazHeslo slug="bezne-opotrebeni"> zwykłym zużyciem</OdkazHeslo>, przy pięciu bywa już szkodą,
          którą można potrącić z kaucji (jistota).
        </Polozka>
        <Polozka>
          <strong>Przy awarii musisz wiedzieć, z kim rozmawiać.</strong> A przy przeglądzie instalacji gazowej musisz
          wejść do mieszkania — z kimś, kto nigdy o tobie nie słyszał, umawia się to trudniej.
        </Polozka>
      </Seznam>

      <H2 id="smlouva">Co uzgodnić w umowie</H2>
      <P>
        Sens ma tylko jedno: zastrzec sobie zgodę tam, gdzie ustawa na to pozwala, ustalić adekwatną liczbę
        osób i przypomnieć o obowiązku zgłoszenia. Więcej z tego nie wyciśniesz.
      </P>
      <Ramecek druh="vzor">
        <p>
          „Mieszkanie jest przeznaczone do zamieszkania przez najwyżej trzy osoby. Najemca jest zobowiązany bez zbędnej zwłoki
          pisemnie zgłosić wynajmującemu każdą zmianę liczby osób mieszkających w mieszkaniu, w tym także jej zmniejszenie.
          Przyjęcie nowego członka gospodarstwa domowego najemcy, który nie jest osobą bliską najemcy,
          wymaga uprzedniej pisemnej zgody wynajmującego.”
        </p>
      </Ramecek>
      <Ramecek druh="priklad">
        <p>
          Najemca mieszka sam w mieszkaniu 2+kk. W maju wprowadza się do niego dziewczyna, w lipcu jej
          siostra. O dziewczynie najemca napisał ci następnego dnia — tu nie ma czego rozstrzygać, to osoba bliska
          i zgłoszenie nastąpiło na czas. O siostrze milczał. W sierpniu dowiadujesz się o tym przy przeglądzie. Siostra nie jest osobą
          bliską najemcy, więc jeśli zastrzegłeś sobie w umowie zgodę, nie powinna była zostać przyjęta —
          a zgłoszenie w ogóle nie nastąpiło. Wezwanie dotyczy obu tych rzeczy.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          W Housio prowadzisz przy mieszkaniu poszczególnych najemców i liczbę osób. Gdy liczba się zmieni, masz
          udokumentowane, od kiedy w mieszkaniu mieszka ile osób — a to dokładnie ta informacja, której potrzebujesz
          przy rozliczeniu wody i w sporze o zaliczki.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 października 2026" zdroje={META.zdroje} />
    </>
  )
}
