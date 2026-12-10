import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dan-z-nemovitych-veci',
  nadpis: 'Podatek od nieruchomości w Czechach przy wynajmowanym mieszkaniu: terminy i kwoty',
  perex: 'Zeznanie składasz tylko po zmianie, w 2027 roku do 1 lutego. Zapłacić musisz do 31 maja, wyższy podatek w dwóch ratach. Jak oblicza się podatek od mieszkania, dlaczego od 2024 roku płacisz prawie dwa razy więcej i dlaczego nie możesz wpisać go najemcy do rozliczenia.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kdo', nadpis: 'Kto płaci podatek i według jakiego stanu' },
    { id: 'priznani', nadpis: 'Kiedy złożyć zeznanie, a kiedy nie' },
    { id: 'terminy', nadpis: 'Terminy w 2027 roku' },
    { id: 'vypocet', nadpis: 'Jak oblicza się podatek od mieszkania' },
    { id: 'zmeny', nadpis: 'Co zmieniło się od 2024 roku i czego się spodziewać w 2027' },
    { id: 'najemnik', nadpis: 'Podatek a najemca' },
    { id: 'vydaj', nadpis: 'Podatek jako wydatek w zeznaniu o podatku dochodowym' },
  ],
  faq: [
    {
      otazka: 'Czy co roku muszę składać zeznanie w sprawie podatku od nieruchomości?',
      odpoved: 'Nie. Zeznanie składasz tylko wtedy, gdy zmienią się okoliczności istotne dla podatku, typowo gdy mieszkanie kupisz, sprzedasz albo dostaniesz w darowiźnie lub spadku. Gdy zmienia się tylko stawka, współczynnik gminy lub współczynnik inflacyjny, zeznania się nie składa, a urząd sam przelicza podatek.',
    },
    {
      otazka: 'Do kiedy złożyć zeznanie w sprawie podatku od nieruchomości na 2027 rok?',
      odpoved: 'Ustawowy termin to 31 stycznia. W 2027 roku 31 stycznia przypada w niedzielę, więc według § 33 ust. 4 ordynacji podatkowej termin przesuwa się na najbliższy dzień roboczy, czyli na poniedziałek 1 lutego 2027 roku.',
    },
    {
      otazka: 'Kiedy jest płatny podatek od nieruchomości za 2027 rok?',
      odpoved: 'Gdy roczny podatek nie przekracza 5 000 CZK, płacisz go jednorazowo do 31 maja 2027 roku. Wyższy podatek jest płatny w dwóch równych ratach do 31 maja i do 30 listopada 2027 roku, ale możesz go też zapłacić w całości jednorazowo w maju.',
    },
    {
      otazka: 'Czy mogę przerzucić podatek od nieruchomości na najemcę?',
      odpoved: 'Nie jako usługę. Podatek nie jest usługą związaną z korzystaniem z mieszkania, nie należy do zaliczek ani do rozliczenia, a podatnikiem jest zawsze właściciel. Możesz go tylko uwzględnić w wysokości czynszu. Wtedy jest to jednak czynsz, od którego płacisz podatek i którego podwyższanie ma własne zasady.',
    },
    {
      otazka: 'Czy podatek od nieruchomości jest kosztem uzyskania przychodu przy najmie?',
      odpoved: 'Tak, jeśli przy przychodach z najmu rozliczasz rzeczywiste wydatki. Zapłacony podatek za wynajmowane mieszkanie wliczasz do wydatków. Gdy stosujesz ryczałt kosztowy 30 %, podatek jest już zawarty w ryczałcie i nie odliczasz go osobno.',
    },
    {
      otazka: 'Sprzedałem mieszkanie w ciągu roku. Kto płaci podatek za ten rok?',
      odpoved: 'Ty. Podatek ustala się według stanu na 1 stycznia, więc kto był właścicielem w tym dniu, płaci podatek za cały rok. Kupujący płaci dopiero od następnego roku i do 31 stycznia składa zeznanie.',
    },
  ],
  zdroje: [
    'ustawa nr 338/1992 Sb. o podatku od nieruchomości, § 8, § 10, § 11, § 11f, § 12, § 13a, § 13b i § 15',
    '§ 33 ust. 4 ustawy nr 280/2009 Sb., ordynacja podatkowa',
    'ustawa nr 349/2023 Sb. (pakiet konsolidacyjny)',
    'Ministerstwo Finansów: współczynnik inflacyjny na 2027 rok (lipiec 2026)',
  ],
}

export default function DanZNemovitychVeci() {
  return (
    <>
      <Perex>
        Podatek od nieruchomości to najmniejszy podatek, jaki płacisz jako wynajmujący, i może właśnie
        dlatego się o nim zapomina. Zeznanie składa się tylko raz, potem latami nic, a gdy pojawi się
        nowe mieszkanie albo sprzedaż, nikt nie pamięta, jak to działa. Od 2024 roku podatek
        nie jest już przy tym znikomy. Przy mieszkaniu w dużym mieście to dziś spokojnie setki, a nawet kilka
        tysięcy koron rocznie za każde mieszkanie.
      </Perex>

      <Shrnuti>
        <li>Płaci go właściciel według stanu na 1 stycznia, nawet jeśli mieszkanie wynajmuje.</li>
        <li>Zeznanie tylko po zmianie: kupno, sprzedaż, darowizna, spadek. Na 2027 rok do 1 lutego 2027 roku.</li>
        <li>Termin płatności do 31 maja 2027 roku, podatek powyżej 5 000 CZK w dwóch ratach (31 maja i 30 listopada).</li>
        <li>Współczynnik inflacyjny na 2027 rok nadal wynosi 1,0. Wysokość zmieniają jednak gminy współczynnikami lokalnymi.</li>
        <li>Najemcy nie rozliczysz go jako usługi. Przy rzeczywistych wydatkach odliczysz go od podatku dochodowego.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Kto płaci podatek i według jakiego stanu</H2>
      <P>
        Podatnikiem podatku od budynków i lokali jest <strong>właściciel</strong> (<Zakon>§ 8 ustawy
        nr 338/1992 Sb.</Zakon>). To, że mieszkanie wynajmujesz, niczego nie zmienia. Urząd skarbowy (finanční úřad) interesuje się
        tobą, nie najemcą.
      </P>
      <P>
        Podatek ustala się <strong>według stanu na 1 stycznia</strong> danego roku (<Zakon>§ 13b</Zakon>).
        Wynikają z tego dwie rzeczy, które często zaskakują wynajmujących:
      </P>
      <Seznam>
        <Polozka>
          Gdy sprzedasz mieszkanie w marcu, podatek <strong>za cały rok</strong> płacisz ty. Kupujący zacznie
          płacić dopiero od następnego roku. Czasem wyrównuje się to w umowie kupna, z mocy ustawy jednak nie.
        </Polozka>
        <Polozka>
          Gdy kupisz mieszkanie w ciągu roku, za ten rok podatku nie płacisz. Zeznanie złożysz dopiero do końca
          stycznia następnego roku.
        </Polozka>
      </Seznam>
      <P>
        O tym, kto jest właścicielem, rozstrzyga kataster. Przy kupnie liczy się więc wpis{' '}
        <OdkazHeslo slug="vklad-do-katastru">do katastru nieruchomości</OdkazHeslo>, a nie podpisanie umowy
        kupna. Szczegółowiej opisuje to hasło <OdkazHeslo slug="dan-z-nemovitych-veci">podatek od
        nieruchomości</OdkazHeslo> w encyklopedii.
      </P>

      <H2 id="priznani">Kiedy złożyć zeznanie, a kiedy nie</H2>
      <P>
        Zeznanie składa się <strong>tylko wtedy, gdy coś się zmieni</strong>. Gdy raz je złożysz,
        podatek w kolejnych latach ustala się w wysokości ostatniego znanego podatku i nie musisz robić nic poza
        płaceniem (<Zakon>§ 13a</Zakon>).
      </P>
      <Tabulka
        hlavicka={['Sytuacja', 'Złożyć zeznanie?']}
        radky={[
          ['Kupiłeś mieszkanie (wpis do katastru w 2026 roku)', 'tak, do 1 lutego 2027 roku'],
          ['Sprzedałeś mieszkanie, a w kraju zostają ci inne nieruchomości', 'tak, jeśli zmienia się podatek — sprawdź w swoim urzędzie skarbowym'],
          ['Dostałeś mieszkanie w darowiźnie lub w spadku', 'tak, do 31 stycznia roku po nabyciu'],
          ['Gmina zmieniła współczynnik lokalny', 'nie, urząd sam przeliczy podatek'],
          ['Zmieniła się stawka w ustawie lub współczynnik inflacyjny', 'nie'],
          ['Nic się nie zmieniło', 'nie'],
        ]}
      />
      <P>
        Gdy w tym samym okręgu urzędu skarbowego zmienia się tylko coś, składasz{' '}
        <strong>zeznanie częściowe</strong> tylko co do zmienionej części, a nie wszystko od nowa. Zeznanie złożysz
        na formularzu papierowym albo elektronicznie przez portal Moje daně.
      </P>
      <Ramecek druh="pozor">
        <p>
          <strong>Kupno na przełomie roku.</strong> Gdy wniosek o wpis złożyłeś w grudniu, ale
          kataster wpisał go dopiero w styczniu, obowiązuje szczególny termin: zeznanie składasz do końca trzeciego
          miesiąca po miesiącu, w którym dokonano wpisu (<Zakon>§ 13a ust. 11</Zakon>). Dokładne
          warunki sprawdź w swoim urzędzie skarbowym.
        </p>
      </Ramecek>
      <P>
        Przy współwłasności wystarczy, że zeznanie złoży jeden ze współwłaścicieli. Jeśli jednak ktoś złoży
        zeznanie tylko za swój udział, musi je złożyć każdy współwłaściciel osobno.
      </P>

      <H2 id="terminy">Terminy w 2027 roku</H2>
      <Tabulka
        hlavicka={['Termin', 'Co', 'Dlaczego akurat ten dzień']}
        radky={[
          ['1 lutego 2027', 'zeznanie na 2027 rok', 'ustawowy 31 stycznia to niedziela, termin przesuwa się na poniedziałek'],
          ['31 maja 2027', 'podatek do 5 000 CZK w całości, wyższy podatek pierwsza połowa', '§ 15 ustawy o podatku od nieruchomości'],
          ['30 listopada 2027', 'druga połowa podatku powyżej 5 000 CZK', '§ 15 ustawy o podatku od nieruchomości'],
        ]}
      />
      <P>
        Przesunięcie terminu wynika z <Zakon>§ 33 ust. 4 ordynacji podatkowej</Zakon>: gdy ostatni dzień terminu
        przypada w sobotę, niedzielę lub święto, ostatnim dniem jest najbliższy następny dzień
        roboczy. Podatek powyżej 5 000 CZK możesz zapłacić także jednorazowo w całości do 31 maja.
      </P>
      <P>
        Obowiązek zapłaty na czas masz, nawet jeśli z urzędu skarbowego nie przyjdzie ci żaden blankiet. Pozostałe terminy przełomu roku, od odczytów liczników po zeznanie o podatku
        dochodowym, znajdziesz w artykule{' '}
        <OdkazClanek slug="uzaverka-roku-pronajimatele">zamknięcie roku wynajmującego</OdkazClanek>.
      </P>

      <H2 id="vypocet">Jak oblicza się podatek od mieszkania</H2>
      <P>
        Przy mieszkaniu stanowiącym odrębną własność (ustawa mówi o lokalu) podatek składa się z pięciu liczb:
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Skorygowana powierzchnia podłogi</strong>: powierzchnia podłogi mieszkania razy 1,22, gdy
          do mieszkania należy udział w gruncie, w przeciwnym razie razy 1,20 (<Zakon>§ 10 ust. 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Stawka</strong>: dla mieszkań 3,50 CZK za m² (<Zakon>§ 11 ust. 1</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Współczynnik według wielkości gminy</strong>: od 1,0 w gminie do 1 000 mieszkańców przez
          3,5 w miastach powyżej 50 000 mieszkańców i miastach statutowych po 4,5 w Pradze. Gmina może go
          uchwałą podnieść o jedną kategorię, Praga aż do 5,0 (<Zakon>§ 11 ust. 4 i 5</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Współczynnik lokalny</strong>: gmina może go ustalić od 0,5 do 5,0. Jeśli go
          nie ustali, wynosi 1,0 (<Zakon>§ 12</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Współczynnik inflacyjny</strong>: na 2027 rok wynosi 1,0 (<Zakon>§ 11f</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Mieszkanie dwupokojowe z aneksem (2+kk) o powierzchni podłogi 55 m² z udziałem w gruncie. Skorygowana powierzchnia wynosi
          55 × 1,22 = 67,1 m². Podstawa to 67,1 × 3,50 CZK = 234,85 CZK, a potem mnoży się ją przez współczynniki.
        </p>
      </Ramecek>
      <Tabulka
        hlavicka={['Gdzie stoi mieszkanie', 'Współczynniki', 'Podatek za rok (w przybliżeniu)']}
        radky={[
          ['Gmina z 8 000 mieszkańców, bez współczynnika lokalnego', '1,6 × 1,0', '376 CZK'],
          ['Miasto statutowe, bez współczynnika lokalnego', '3,5 × 1,0', '822 CZK'],
          ['Praga, bez współczynnika lokalnego', '4,5 × 1,0', '1 057 CZK'],
          ['Praga, współczynnik lokalny 2,0', '4,5 × 2,0', '2 114 CZK'],
        ]}
      />
      <P>
        To gminy modelowe. Jaki współczynnik obowiązuje w twojej, dowiesz się z powszechnie obowiązującej uchwały
        gminy (znajdziesz ją w Zbiorze aktów prawnych jednostek samorządu terytorialnego na
        sbirkapp.gov.cz) albo zapytaj w urzędzie skarbowym. Gdy masz więcej mieszkań, każde liczy się
        osobno, a podatki potem się sumuje.
      </P>

      <H2 id="zmeny">Co zmieniło się od 2024 roku i czego się spodziewać w 2027</H2>
      <H3>Pakiet konsolidacyjny: prawie dwa razy więcej</H3>
      <P>
        Ustawa nr 349/2023 Sb., znana jako pakiet konsolidacyjny, podniosła od 2024 roku stawki podatku
        od nieruchomości średnio 1,8-krotnie. Przy mieszkaniach stawka wzrosła z 2 CZK do 3,50 CZK za m².
        To samo mieszkanie w Pradze, które wcześniej kosztowało 600 CZK rocznie, przy tych samych współczynnikach
        kosztuje dziś ponad 1 050 CZK. Wpływy z podatku między 2023 a 2024 rokiem mniej więcej się podwoiły.
      </P>
      <H3>Współczynnik inflacyjny: na razie 1,0</H3>
      <P>
        Pakiet wprowadził też współczynnik inflacyjny, który ma automatycznie podnosić podatek według wzrostu cen.
        Oblicza się go z indeksu cen konsumpcyjnych za maj w stosunku do maja 2023 roku, zaokrągla
        do jednego miejsca po przecinku w dół i nie może spaść. Na 2024 rok wynosił z mocy ustawy 1,0,
        a ministerstwo finansów w lipcu 2026 roku ogłosiło, że <strong>także na 2027 rok pozostaje
        1,0</strong>. Z powodu inflacji podatek w 2027 roku więc nie rośnie. Gdy jednak skumulowana inflacja od
        maja 2023 roku osiągnie 10 %, współczynnik skoczy do 1,1, a podatek wzrośnie od razu o jedną dziesiątą.
      </P>
      <H3>Gminy: tu w tym roku coś się dzieje</H3>
      <P>
        O ostatecznym podatku najbardziej decyduje dziś gmina. Uchwały ze współczynnikami lokalnymi na 2027 rok
        gminy przyjmowały w ciągu 2026 roku, więc na przyszły rok wszystko jest już jasne. Niektóre gminy podatek
        podnoszą, inne obniżają.
        Na przykład Říčany obniżają współczynnik dla mieszkań z 5,0 do 0,8, tłumacząc, że poprawiają błąd z uchwały
        na 2026 rok. Zmiany współczynnika lokalnego nie musisz zgłaszać, urząd sam przeliczy podatek.
        Sprawdź go jednak, gdy przyjdzie informacja o płatności. Kto wynajmuje w gminie, która współczynnik
        podniosła, zobaczy to w zysku.
      </P>

      <H2 id="najemnik">Podatek a najemca</H2>
      <P>
        Częste pytanie: czy mogę wpisać podatek najemcy do rozliczenia opłat za usługi? <strong>Nie możesz.</strong>{' '}
        Zaliczki i rozliczenie dotyczą tylko usług związanych z korzystaniem z mieszkania według ustawy nr 67/2013
        Sb., czyli ciepła, wody, windy, sprzątania, odpadów i podobnych. Podatek od nieruchomości do nich
        nie należy, to obowiązek właściciela. To samo dotyczy funduszu remontowego wspólnoty właścicieli (SVJ) czy ubezpieczenia mieszkania.
      </P>
      <P>
        Możesz natomiast <strong>wliczyć podatek do czynszu</strong>. Gdy ustalasz{' '}
        <OdkazClanek slug="vyse-najemneho">wysokość czynszu</OdkazClanek>, podatek jest jednym z kosztów,
        które czynsz ma pokryć. Pamiętaj jednak o dwóch rzeczach:
      </P>
      <Seznam>
        <Polozka>
          Jest to wtedy po prostu czynsz. Obowiązują dla niego{' '}
          <OdkazClanek slug="zvyseni-najmu">zasady podwyższania</OdkazClanek> i nie możesz go
          w trakcie umowy podnieść tylko dlatego, że gmina podniosła współczynnik.
        </Polozka>
        <Polozka>
          Gdy najemca „płaci podatek”, jest to twój przychód z najmu i musisz go opodatkować w całości.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Gmina podniosła współczynnik lokalny i podatek od twojego mieszkania wzrósł z 800 do 2 400 CZK rocznie.
          To 133 CZK miesięcznie więcej. Do trwającej umowy nie możesz tego przenieść, chyba że pozwala ci na to
          klauzula inflacyjna lub ustawowa procedura podwyższenia czynszu. Przy nowej umowie lub przedłużeniu
          możesz to jednak wliczyć do czynszu.
        </p>
      </Ramecek>

      <H2 id="vydaj">Podatek jako wydatek w zeznaniu o podatku dochodowym</H2>
      <P>
        Podatek od nieruchomości za wynajmowane mieszkanie jest wydatkiem na uzyskanie przychodu z najmu. Jak
        odzwierciedli się w zeznaniu o podatku dochodowym, zależy od tego, jakie wydatki rozliczasz:
      </P>
      <Seznam>
        <Polozka>
          <strong>Rzeczywiste wydatki:</strong> zapłacony podatek wliczasz do wydatków razem
          z naprawami, ubezpieczeniem, odsetkami od kredytu hipotecznego czy{' '}
          <OdkazHeslo slug="odpis">odpisami amortyzacyjnymi</OdkazHeslo>. Zachowaj dowód zapłaty.
          Zobacz <OdkazHeslo slug="skutecne-vydaje">rzeczywiste wydatki</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Ryczałt kosztowy 30 %:</strong> podatek jest już „ukryty” w ryczałcie i nie odliczasz go
          osobno. Zobacz <OdkazHeslo slug="vydajovy-pausal">ryczałt kosztowy</OdkazHeslo>.
        </Polozka>
      </Seznam>
      <P>
        Przy jednym mieszkaniu podatek od nieruchomości w zeznaniu to drobiazg. Przy kilku mieszkaniach i rzeczywistych
        wydatkach szkoda jednak go stracić. Co wszystko można odliczyć i jak wybrać między
        ryczałtem a rzeczywistymi wydatkami, opisuje artykuł{' '}
        <OdkazClanek slug="dane-z-pronajmu">podatki od najmu</OdkazClanek>. Szybkie porównanie
        policzy <OdkazKalkulacka slug="dan-z-pronajmu">kalkulator podatku od najmu</OdkazKalkulacka>.
      </P>

      <Ramecek druh="housio">
        <p>
          W Housio zapisujesz zapłacony podatek od nieruchomości przy mieszkaniu jako wydatek z kategorią
          i dokumentem. Na koniec roku masz go razem z pozostałymi wydatkami w eksporcie do Excela, który
          jest podstawą do zeznania o podatku dochodowym.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 grudnia 2026" zdroje={META.zdroje} />
    </>
  )
}
