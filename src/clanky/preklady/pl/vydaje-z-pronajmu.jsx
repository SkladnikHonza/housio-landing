import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vydaje-z-pronajmu',
  nadpis: 'Rzeczywiste wydatki przy najmie w Czechach: co odliczyć i jakie dokumenty zachować',
  perex: 'Kiedy rzeczywiste wydatki wygrywają z 30% ryczałtem, co dokładnie możesz odliczyć od czynszu, jak jest z funduszem remontowym i ulepszeniem technicznym, jak długo trzymać dokumenty i co, gdy masz więcej mieszkań albo jesteście ich właścicielami we dwoje.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'kdy', nadpis: 'Kiedy rzeczywiste wydatki się opłacają' },
    { id: 'seznam', nadpis: 'Co możesz odliczyć' },
    { id: 'fond-oprav', nadpis: 'Fundusz remontowy: wydatek już w chwili zapłaty' },
    { id: 'oprava', nadpis: 'Naprawa czy ulepszenie techniczne' },
    { id: 'doklady', nadpis: 'Ewidencja i jak długo trzymać dokumenty' },
    { id: 'vice-bytu', nadpis: 'Kilka mieszkań, małżonkowie i współwłaściciele' },
  ],
  faq: [
    {
      otazka: 'Czy mogę przy jednym mieszkaniu zastosować ryczałt, a przy drugim rzeczywiste wydatki?',
      odpoved: 'Nie. Przychody z najmu według § 9 tworzą jedną częściową podstawę opodatkowania, a sposób rozliczania wydatków wybierasz dla wszystkich wynajmowanych nieruchomości łącznie. Na kolejny rok możesz go zmienić, wstecz w złożonym zeznaniu nie.',
    },
    {
      otazka: 'Czy wkład na fundusz remontowy jest kosztem podatkowym?',
      odpoved: 'Tak. Według wytycznej GFŘ D-59 płatności właściciela lokalu na wydatki eksploatacyjne, czyli na fundusz remontowy i na konto wspólnoty, są u osoby, która nie prowadzi księgowości, kosztem podatkowym w chwili zapłaty. Część wykorzystana na ulepszenie techniczne rozlicza się jednak dopiero przez odpisy.',
    },
    {
      otazka: 'Gdzie jest granica między naprawą a ulepszeniem technicznym?',
      odpoved: 'Naprawa przywraca rzecz do pierwotnego stanu. Ulepszenie techniczne to nadbudowa, rozbudowa, przebudowa, rekonstrukcja lub modernizacja. Jeśli wydatki na nie przy jednym składniku majątku łącznie przekroczą 80 000 CZK, nie trafiają do wydatków od razu, ale podwyższają cenę nabycia i są amortyzowane.',
    },
    {
      otazka: 'Jak długo muszę przechowywać paragony za naprawy?',
      odpoved: 'Co najmniej do końca terminu na ustalenie podatku za dany rok. Wynosi on trzy lata od upływu terminu na złożenie zeznania i w pewnych okolicznościach się wydłuża, najdłużej do dziesięciu lat. Dokumenty dotyczące kupna mieszkania i ulepszenia technicznego trzymaj przez cały okres amortyzacji.',
    },
    {
      otazka: 'Wynajmujemy mieszkanie z żoną we wspólności majątkowej. Kto składa zeznanie?',
      odpoved: 'Przychody z najmu z majątku wspólnego małżonków opodatkowuje według § 9 ust. 2 ustawy o podatkach dochodowych tylko jedno z małżonków. Ta osoba wykazuje cały przychód i wszystkie wydatki. Kto z was to będzie, ustalacie sami, drugie z małżonków najmu wtedy nie wykazuje.',
    },
  ],
  zdroje: [
    '§ 9, § 12, § 26 ust. 8 i § 33 ustawy nr 586/1992 Sb. o podatkach dochodowych',
    'wytyczna Generalnej Dyrekcji Finansowej GFŘ D-59, część dotycząca § 9 ust. 3',
    '§ 97 ust. 5 i § 148 ordynacji podatkowej (ustawa nr 280/2009 Sb.)',
  ],
}

export default function VydajeZPronajmu() {
  return (
    <>
      <Perex>
        Ryczałt jest wygodny: odliczasz 30 % i niczego nie dokumentujesz. Tylko że kto ma kredyt hipoteczny, amortyzuje mieszkanie
        albo w tym roku wymieniał kocioł, płaci przy ryczałcie niepotrzebnie wyższy podatek. Ten artykuł wchodzi w szczegóły
        tylko w kwestii wydatków. Podstawy, czyli kiedy złożyć zeznanie i jak działa § 9, znajdziesz w artykule
        o <OdkazClanek slug="dane-z-pronajmu">podatkach od najmu</OdkazClanek>.
      </Perex>

      <Shrnuti>
        <li>Rzeczywiste wydatki (skutečné výdaje) opłacają się, gdy tylko przekraczają 30 % przychodów. Przy kredycie hipotecznym i odpisach jest tak prawie zawsze.</li>
        <li>Wkład na fundusz remontowy (fond oprav) jest wydatkiem w roku, w którym go zapłacisz. Wyjątkiem jest część, która idzie na ulepszenie techniczne.</li>
        <li>Prace powyżej 80 000 CZK, które ulepszają mieszkanie, nie są odliczane od razu, ale amortyzowane.</li>
        <li>Dokumenty trzymaj co najmniej trzy lata po terminie na złożenie zeznania. Te do odpisów przez cały okres amortyzacji.</li>
        <li>Ryczałtu i rzeczywistych wydatków nie można łączyć przy różnych mieszkaniach. Wybierasz raz dla wszystkich.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Kiedy rzeczywiste wydatki się opłacają</H2>
      <P>
        Według <Zakon>§ 9 ust. 4 ustawy o podatkach dochodowych</Zakon> możesz zamiast udokumentowanych wydatków odliczyć 30 % przychodów
        z najmu, najwyżej 600 000 CZK rocznie. Zasada jest więc prosta: gdy twoje rzeczywiste
        wydatki za rok przekraczają 30 % czynszu, opłaca się je rozliczyć.
      </P>
      <P>
        Ryczałt (výdajový paušál) ma dwa haczyki, o których mało się mówi:
      </P>
      <Seznam>
        <Polozka>
          <strong>Pokrywa absolutnie wszystko.</strong> Według <Zakon>§ 9 ust. 5 ustawy o podatkach dochodowych</Zakon> są w nim
          zawarte wszelkie wydatki związane z najmem. Do ryczałtu nie można dodać odsetek ani dużej naprawy.
        </Polozka>
        <Polozka>
          <strong>Odpisy w latach z ryczałtem przepadają.</strong> Według <Zakon>§ 26 ust. 8 ustawy o podatkach dochodowych</Zakon> w
          roku z ryczałtem prowadzisz je tylko ewidencyjnie. Ten rok odpisu przepada, a okres amortyzacji się o niego
          nie wydłuża.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          <strong>Mieszkanie 2+kk o cenie nabycia 2 000 000 CZK bez udziału w gruncie, czynsz 15 000 CZK miesięcznie, czyli 180 000 CZK rocznie.</strong>
        </p>
        <p>
          <strong>Ryczałt:</strong> wydatki 54 000 CZK, podstawa opodatkowania 126 000 CZK, podatek 15 % = 18 900 CZK.
        </p>
        <p>
          <strong>Rzeczywiste wydatki:</strong> odpis (liniowy, 3,4 % w drugim i kolejnych latach) 68 000 + odsetki od kredytu hipotecznego 40 000 + fundusz remontowy
          18 000 + naprawy 6 000 + ubezpieczenie 3 000 + podatek od nieruchomości 1 200 = 136 200 CZK.
          Podstawa opodatkowania 43 800 CZK, podatek 15 % = 6 570 CZK.
        </p>
        <p>
          Różnica to ponad 12 000 CZK za jeden rok. Bez kredytu hipotecznego i bez odpisu rzeczywiste wydatki
          wyniosłyby jednak tylko 28 200 CZK, a ryczałt wyraźnie by wygrał.
        </p>
      </Ramecek>
      <P>
        Swoje liczby możesz sprawdzić w <OdkazKalkulacka slug="dan-z-pronajmu">kalkulatorze podatku
        od najmu</OdkazKalkulacka>, a odpis policzyć w <OdkazKalkulacka slug="odpisy-nemovitosti">kalkulatorze
        odpisów</OdkazKalkulacka>. Uwaga: wybranego sposobu w złożonym zeznaniu nie można już zmienić wstecz.
      </P>

      <H2 id="seznam">Co możesz odliczyć</H2>
      <P>
        Ogólnie wydatkiem jest to, co poniosłeś na uzyskanie, zabezpieczenie i zachowanie przychodów
        z najmu. Przy zwykłym mieszkaniu chodzi głównie o to:
      </P>
      <Tabulka
        hlavicka={['Wydatek', 'Na co uważać']}
        radky={[
          ['Odsetki od kredytu hipotecznego lub pożyczki na wynajmowane mieszkanie', 'Tylko odsetki, nie spłaty kapitału. Zaświadczenie co roku przyśle ci bank.'],
          ['Odpisy amortyzacyjne mieszkania', 'Piąta grupa amortyzacyjna, 30 lat. Grunt nie podlega amortyzacji.'],
          ['Wkłady na fundusz remontowy i na zarząd budynkiem', 'Wydatek w chwili zapłaty, z wyjątkiem części na ulepszenie techniczne. Więcej niżej.'],
          ['Naprawy i konserwacja, które płacisz ty', 'Nie drobne naprawy, które płaci najemca.'],
          ['Ubezpieczenie mieszkania i OC', 'Tylko ubezpieczenie, które dotyczy wynajmowanego mieszkania.'],
          ['Podatek od nieruchomości', 'Za wynajmowane mieszkanie, w roku zapłaty.'],
          ['Wynagrodzenie zarządcy, prowizja dla biura nieruchomości, ogłoszenia', 'Jeśli dotyczą najmu, a nie sprzedaży mieszkania.'],
          ['Opłaty za konto do najmu, dojazdy do mieszkania, poczta', 'Musisz umieć udokumentować związek z najmem.'],
        ]}
      />
      <H3>Co nie jest wydatkiem</H3>
      <Seznam>
        <Polozka>
          <strong>Usługi przerzucane na najemcę.</strong> Gdy pobierasz zaliczki na wodę, ciepło czy
          sprzątanie i rozliczasz je według rzeczywistych kosztów, nie są one według wytycznej GFŘ D-59 ani twoim
          przychodem, ani wydatkiem. Nie wpisuj ich więc do wydatków, nawet jeśli wspólnota właścicieli (SVJ) obciąża nimi ciebie.
        </Polozka>
        <Polozka>
          <strong>Spłaty kapitału.</strong> Pieniądze na kupno mieszkania przechodzą do wydatków przez odpisy.
        </Polozka>
        <Polozka>
          <strong>Wyposażenie i prace na własne potrzeby.</strong> Gdy przez część roku mieszkasz w mieszkaniu sam,
          wydatki proporcjonalnie się zmniejsza.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Odsetek od kredytu hipotecznego nie możesz odliczyć dwa razy. Odliczenie odsetek od podstawy opodatkowania według{' '}
          <Zakon>§ 15 ustawy o podatkach dochodowych</Zakon> jest przeznaczone dla własnych potrzeb mieszkaniowych, a gdy używasz mieszkania do najmu, można je
          według ustawy zastosować tylko proporcjonalnie. Odsetki za okres najmu należą do wydatków z najmu, i to tylko
          przy rzeczywistych wydatkach. Przy ryczałcie nic z nich nie masz.
        </p>
      </Ramecek>

      <H2 id="fond-oprav">Fundusz remontowy: wydatek już w chwili zapłaty</H2>
      <P>
        Wokół <OdkazHeslo slug="fond-oprav">funduszu remontowego</OdkazHeslo> krąży do dziś mnóstwo
        sprzecznych rad. Dawniej rzeczywiście twierdzono, że wydatkiem jest dopiero naprawa, którą z funduszu zapłaci
        wspólnota. Dziś obowiązuje wytyczna Generalnej Dyrekcji Finansowej (Generální finanční ředitelství) <strong>GFŘ D-59</strong>,
        konkretnie jej część dotycząca <Zakon>§ 9 ust. 3</Zakon>:
      </P>
      <Seznam>
        <Polozka>
          Płatności właściciela lokalu na wydatki eksploatacyjne, czyli na fundusz remontowy i na konto wspólnoty,
          są u podatnika bez księgowości <strong>kosztem podatkowym w chwili zapłaty</strong>.
          Fundusz remontowy zapłacony w 2026 roku należy do zeznania za 2026 rok.
        </Polozka>
        <Polozka>
          Jeśli płatności lub ich część są przeznaczone na <strong>ulepszenie techniczne</strong> części
          wspólnych, na przykład na docieplenie lub nową windę, są wydatkiem dopiero po jego zakończeniu, i to przez odpisy.
        </Polozka>
        <Polozka>
          Gdy pieniądze, które już rozliczyłeś jako wydatek eksploatacyjny, ostatecznie zostaną wykorzystane na ulepszenie
          techniczne, zmniejszasz wydatki w roku, w którym ulepszenie zakończono. O twój udział w nim
          wzrośnie cena nabycia mieszkania.
        </Polozka>
      </Seznam>
      <P>
        W praktyce oznacza to śledzenie, co zatwierdzi wspólnota. Gdy zgromadzenie przegłosuje docieplenie
        finansowane z funduszu, to sygnał, że dotyczy cię punkt o zmniejszeniu wydatków. Zarządca zwykle
        powie ci, jaki udział w przedsięwzięciu przypada na twój lokal.
      </P>
      <Ramecek druh="pozor">
        <p>
          Naliczenie od wspólnoty miesza dwie różne rzeczy: wkłady na zarząd budynkiem, które są twoim kosztem
          właściciela, i zaliczki na usługi, które przerzucasz na najemcę. Do wydatków należy tylko ta pierwsza
          część. Dlaczego fundusz remontowy nie należy do zaliczek najemcy, omawiam w artykule
          o <OdkazClanek slug="co-nelze-uctovat-najemnikovi">tym, czego wynajmujący nie może doliczać
          najemcy</OdkazClanek>.
        </p>
      </Ramecek>

      <H2 id="oprava">Naprawa czy ulepszenie techniczne</H2>
      <P>
        To miejsce, w którym w zeznaniach najczęściej popełnia się błędy. Naprawę odliczasz w całości w roku, w którym
        ją zapłaciłeś. <OdkazHeslo slug="technicke-zhodnoceni">Ulepszenie techniczne</OdkazHeslo> (technické zhodnocení)
        rozkłada się w odpisach na dziesiątki lat.
      </P>
      <Tabulka
        hlavicka={['', 'Naprawa', 'Ulepszenie techniczne']}
        radky={[
          ['Co się dzieje', 'Usuwa się zużycie lub uszkodzenie, rzecz wraca do pierwotnego stanu.', 'Nadbudowa, rozbudowa, przebudowa, rekonstrukcja lub modernizacja.'],
          ['Przykład', 'Wymiana pękniętej umywalki na podobną, nowy tynk, naprawa pokrycia dachowego.', 'Przebudowa łazienki ze zmianą układu, nowe instalacje, docieplenie, klimatyzacja.'],
          ['Podatkowo', 'Wydatek w roku zapłaty.', 'Powyżej 80 000 CZK podwyższa cenę nabycia i jest amortyzowane.'],
        ]}
      />
      <P>
        <Zakon>§ 33 ustawy o podatkach dochodowych</Zakon> definiuje <strong>rekonstrukcję</strong> jako ingerencję, która zmienia przeznaczenie lub parametry
        techniczne majątku, a <strong>modernizację</strong> jako rozszerzenie wyposażenia lub
        użyteczności. Próg 80 000 CZK liczy się łącznie dla poszczególnego składnika majątku, czyli dla mieszkania.
        Jeśli wydatki na ulepszenie nie przekroczą 80 000 CZK, możesz wybrać: odliczyć je od razu jako
        wydatek albo doliczyć do ceny nabycia i amortyzować.
      </P>
      <Ramecek druh="priklad">
        <p>
          Między najemcami wymieniasz w łazience wannę na taką samą, kładziesz nowe płytki zamiast
          popękanych i malujesz. Łącznie 70 000 CZK. To naprawa i odliczysz ją w tym roku w całości.
        </p>
        <p>
          Gdybyś zastąpił wannę kabiną prysznicową, przeniósł umywalkę i poprowadził nowe instalacje za
          150 000 CZK, zmieniają się parametry techniczne i chodzi o ulepszenie techniczne. Do wydatków trafi
          tylko przez odpisy, rozłożone na pozostały okres amortyzacji mieszkania.
        </p>
      </Ramecek>
      <P>
        Przy pracach budowlanych granica bywa sporna. Faktury mieszane każ więc rozpisać na pozycje,
        żeby dało się oddzielić, co jest naprawą, a co ulepszeniem. Przy dużym przedsięwzięciu możesz poprosić urząd skarbowy
        o <strong>wiążącą ocenę</strong> (závazné posouzení) według <Zakon>§ 33a ustawy o podatkach dochodowych</Zakon>, czy chodzi o ulepszenie
        techniczne. Dostaniesz w ten sposób pewność, zanim wyślesz zeznanie.
      </P>

      <H2 id="doklady">Ewidencja i jak długo trzymać dokumenty</H2>
      <P>
        Kto rozlicza rzeczywiste wydatki, musi według <Zakon>§ 9 ust. 6 ustawy o podatkach dochodowych</Zakon> prowadzić:
      </P>
      <Seznam>
        <Polozka>zapisy przychodów i wydatków w porządku chronologicznym,</Polozka>
        <Polozka>ewidencję majątku, który amortyzuje,</Polozka>
        <Polozka>ewidencję tworzenia i wykorzystania rezerwy na naprawy, jeśli ją tworzy,</Polozka>
        <Polozka>w roku, w którym najem się kończy, ewidencję należności i długów.</Polozka>
      </Seznam>
      <P>
        Nie musi to być nic skomplikowanego, wystarczy przejrzysta tabela. Do każdego wydatku potrzebujesz jednak
        dokumentu, z którego widać co, kiedy, za ile i dla którego mieszkania.
      </P>
      <H3>Jak długo przechowywać dokumenty</H3>
      <P>
        Według <Zakon>§ 97 ust. 5 ordynacji podatkowej</Zakon> zapisy i dokumenty przechowuje się do upływu terminu
        na ustalenie podatku. Według <Zakon>§ 148 ordynacji podatkowej</Zakon> wynosi on trzy lata i zaczyna
        biec w dniu, w którym upłynął termin na złożenie zeznania. W pewnych okolicznościach, na przykład po
        zeznaniu uzupełniającym lub przy kontroli podatkowej, się wydłuża, najdłużej jednak do dziesięciu lat.
      </P>
      <Tabulka
        hlavicka={['Dokument', 'Ile lat przechowywać']}
        radky={[
          ['Faktury za naprawy, ubezpieczenie, podatek od nieruchomości, fundusz remontowy', 'Co najmniej 3 lata po terminie na złożenie zeznania, lepiej dłużej.'],
          ['Zaświadczenie banku o odsetkach', 'Tak samo jak pozostałe wydatki danego roku.'],
          ['Umowa kupna, dokumenty dotyczące ceny nabycia i ulepszenia technicznego', 'Przez cały okres amortyzacji, a potem jeszcze do końca terminu za ostatni rok odpisu.'],
          ['Umowy najmu, wyciągi z czynszem', 'Co najmniej 3 lata po terminie na złożenie zeznania.'],
        ]}
      />
      <P>
        Przy odpisach chodzi praktycznie o dziesiątki lat, bo mieszkanie amortyzuje się 30 lat, a cenę nabycia musisz
        umieć udokumentować w każdej chwili w tym czasie. Kopie elektroniczne wystarczą, jeśli są czytelne
        i kompletne.
      </P>

      <H2 id="vice-bytu">Kilka mieszkań, małżonkowie i współwłaściciele</H2>
      <H3>Kilka mieszkań</H3>
      <P>
        Wszystkie przychody z najmu według § 9 tworzą jedną częściową podstawę opodatkowania. Dlatego <strong>nie można przy jednym
        mieszkaniu zastosować ryczałtu, a przy drugim rzeczywistych wydatków</strong>. Wybierasz raz dla wszystkiego.
        Jeśli jedno mieszkanie ma kredyt hipoteczny, a drugie jest spłacone, rozstrzyga suma. Wydatki przy tym ewidencjonuj według
        mieszkań. Gdy będziesz jedno sprzedawać albo zastanawiać się, czy się opłaca, będzie ci to potrzebne.
      </P>
      <H3>Małżonkowie we wspólności majątkowej</H3>
      <P>
        Jeśli mieszkanie należy do majątku wspólnego małżonków, przychody z najmu opodatkowuje według{' '}
        <Zakon>§ 9 ust. 2 ustawy o podatkach dochodowych</Zakon> <strong>tylko jedno z małżonków</strong>. Ta osoba wykazuje cały przychód
        i wszystkie wydatki. Najmu nie dzieli się między małżonków po połowie.
      </P>
      <H3>Współwłasność w częściach ułamkowych</H3>
      <P>
        Gdy jesteś właścicielem mieszkania na przykład z rodzeństwem lub z partnerem poza małżeństwem, każdy opodatkowuje swoją
        część. Według <Zakon>§ 12 ust. 2 ustawy o podatkach dochodowych</Zakon> obowiązuje: jeśli przychodów i wydatków nie podzielicie według
        udziałów we współwłasności, możecie rozliczyć wydatki tylko w udokumentowanej wysokości, czyli nie ryczałtem.
        Najprościej jest dzielić wszystko według udziałów w księdze wieczystej (list vlastnictví).
      </P>
      <Ramecek druh="priklad">
        <p>
          Bracia są właścicielami mieszkania po połowie. Czynsz 200 000 CZK rocznie, rzeczywiste wydatki 90 000 CZK. Każdy
          wykazuje 100 000 CZK przychodów i 45 000 CZK wydatków. Gdyby się umówili, że starszy weźmie
          60 % czynszu, ale wydatki nadal dzielą po połowie, stracą możliwość zastosowania ryczałtu.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          W Housio zapisujesz wydatki przy konkretnym mieszkaniu z fakturą i kategorią, a na koniec roku
          pobierasz je do Excela razem z otrzymanymi płatnościami. Przydaje się to jako podstawa do zeznania lub
          dla księgowej, zwłaszcza gdy masz więcej mieszkań.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 grudnia 2026" zdroje={META.zdroje} />
    </>
  )
}
