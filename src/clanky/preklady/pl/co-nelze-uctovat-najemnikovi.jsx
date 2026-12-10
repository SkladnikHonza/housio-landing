import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'co-nelze-uctovat-najemnikovi',
  nadpis: 'Czego wynajmujący w Czechach nie może doliczyć najemcy: fundusz remontowy, zarząd, ubezpieczenie',
  perex: 'Fundusz remontowy, wynagrodzenie zarządcy, ubezpieczenie budynku ani podatek od nieruchomości nie są usługami i nie należą do zaliczek najemcy. Dlaczego tak jest, jak podzielić naliczenie od wspólnoty, jak legalnie ująć te koszty w czynszu i co grozi, gdy zrobisz to źle.',
  tema: 'najemne',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'sluzby', nadpis: 'Co jest usługą, a co kosztem właściciela' },
    { id: 'zakaz', nadpis: 'Dlaczego nie da się tego „dopisać do zaliczek”' },
    { id: 'predpis', nadpis: 'Jak podzielić naliczenie od wspólnoty' },
    { id: 'soud', nadpis: 'Co o funduszu remontowym powiedział Sąd Najwyższy' },
    { id: 'najemne', nadpis: 'Jak legalnie ująć to w czynszu' },
    { id: 'hrozi', nadpis: 'Co grozi, gdy rozliczasz to jako usługę' },
  ],
  faq: [
    {
      otazka: 'Czy wynajmujący może żądać od najemcy funduszu remontowego?',
      odpoved: 'Jako zaliczki na usługi nie. Fundusz remontowy to wkład właściciela na zarząd budynkiem, a nie usługa związana z korzystaniem z mieszkania. Wynajmujący może jednak uwzględnić ten swój koszt w wysokości czynszu, który uzgodni z najemcą.',
    },
    {
      otazka: 'Czy ubezpieczenie budynku należy do rozliczenia opłat za usługi?',
      odpoved: 'Nie. Ubezpieczenie budynku jest częścią zarządu budynkiem, za który płaci właściciel. Ustawa o usługach nie zalicza go do usług i nie należy ono do rozliczenia dla najemcy. Wynajmujący może je tylko ująć w czynszu.',
    },
    {
      otazka: 'Czy mogę podnieść najemcy czynsz, gdy wspólnota podniesie fundusz remontowy?',
      odpoved: 'Jednostronnie tylko według zasad podwyższania czynszu. Albo na podstawie klauzuli inflacyjnej lub innej w umowie, albo propozycją według § 2249 kodeksu cywilnego, najwyżej o 20 % w ciągu trzech lat i do wysokości czynszu porównywalnego. W innym wypadku zostaje tylko porozumienie.',
    },
    {
      otazka: 'Czy najemca może żądać zwrotu funduszu remontowego, który płacił w zaliczkach?',
      odpoved: 'Może spróbować jako zwrotu bezpodstawnego wzbogacenia. Ogólny termin przedawnienia wynosi trzy lata od chwili, gdy się o tym dowiedział, najdłużej dziesięć lat. Sąd bada jednak, co strony rzeczywiście uzgodniły, a nie tylko jak płatność nazwały.',
    },
    {
      otazka: 'Kto płaci za przeglądy w budynku, najemca czy wynajmujący?',
      odpoved: 'Ustawa o usługach wyraźnie mówi, że przeglądy urządzeń i części budynku nie są kosztem usług. Nie wpiszesz ich więc do zaliczek na usługi. Przeglądy są kosztem właściciela i do najmu mogą przejść tylko przez wysokość czynszu.',
    },
  ],
  zdroje: [
    '§ 2247, § 2249, § 2251 i § 2257 kodeksu cywilnego (ustawa nr 89/2012 Sb.)',
    '§ 2 i § 3 ustawy nr 67/2013 Sb. o usługach związanych z korzystaniem z mieszkań',
    '§ 10 rozporządzenia rządu nr 366/2013 Sb. o zarządzie budynkiem i gruntem',
    'wyrok Sądu Najwyższego z dnia 6.11.2025, sygn. akt 26 Cdo 331/2025',
    '§ 629, § 638 i § 2991 kodeksu cywilnego',
  ],
}

export default function CoNelzeUctovatNajemnikovi() {
  return (
    <>
      <Perex>
        Co miesiąc przychodzi ci od wspólnoty naliczenie na kilka tysięcy i kusi, żeby przesłać je w całości najemcy
        jako „usługi”. Tylko że część tych pieniędzy to koszty, które ponosi właściciel, i do zaliczek
        najemcy nie należą. Nie znaczy to, że musisz je płacić z własnej kieszeni. Trzeba je tylko mieć we
        właściwej rubryce.
      </Perex>

      <Shrnuti>
        <li>Najemca płaci tylko dwie rzeczy: czynsz (nájemné) i zaliczki na usługi (zálohy na služby). Niczego więcej nie możesz od niego żądać.</li>
        <li>Fundusz remontowy (fond oprav), wynagrodzenie zarządcy, ubezpieczenie budynku, podatek od nieruchomości ani przeglądy nie są usługami.</li>
        <li>Te koszty możesz legalnie wliczyć do wysokości czynszu. Najlepiej od razu przy zawarciu umowy.</li>
        <li>Sąd Najwyższy w 2025 roku potwierdził, że fundusz remontowy nie jest usługą, ale może być częścią uzgodnionego czynszu (z podnajmu).</li>
        <li>Gdy rozliczasz go jako usługę, ryzykujesz spór o zwrot i błędne rozliczenie.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="sluzby">Co jest usługą, a co kosztem właściciela</H2>
      <P>
        Usługi związane z korzystaniem z mieszkania wymienia <Zakon>§ 3 ustawy nr 67/2013 Sb.</Zakon> Są to
        przede wszystkim:
      </P>
      <Seznam>
        <Polozka>dostawa ciepła i centralne dostarczanie ciepłej wody,</Polozka>
        <Polozka>dostawa wody i odprowadzanie ścieków,</Polozka>
        <Polozka>eksploatacja windy,</Polozka>
        <Polozka>oświetlenie i sprzątanie części wspólnych budynku,</Polozka>
        <Polozka>wywóz ścieków i czyszczenie szamb,</Polozka>
        <Polozka>umożliwienie odbioru sygnału radiowego i telewizyjnego,</Polozka>
        <Polozka>eksploatacja i czyszczenie kominów,</Polozka>
        <Polozka>wywóz odpadów komunalnych.</Polozka>
      </Seznam>
      <P>
        Wykaz jest przykładowy, więc możecie uzgodnić także inne usługi. Musi to jednak być naprawdę
        usługa, którą najemca zużywa, a nie koszt posiadania budynku. Ustawa mówi o tym
        w <Zakon>§ 2 lit. d)</Zakon> wyraźnie, że kosztem usług <strong>nie są przeglądy
        urządzeń i części budynku, odpisy amortyzacyjne budynku i inne podobne pozycje</strong>.
      </P>
      <Tabulka
        hlavicka={['Usługa, może trafić do zaliczek', 'Koszt właściciela, do zaliczek nie należy']}
        radky={[
          ['Ciepło i ciepła woda', 'Wkład na fundusz remontowy (na zarząd budynkiem)'],
          ['Zimna woda i odprowadzanie ścieków', 'Wynagrodzenie zarządcy, wynagrodzenia zarządu wspólnoty'],
          ['Winda (eksploatacja)', 'Ubezpieczenie budynku'],
          ['Sprzątanie i oświetlenie części wspólnych', 'Podatek od nieruchomości'],
          ['Wywóz odpadów', 'Przeglądy, odpisy, naprawy budynku'],
          ['Wspólna antena, komin', 'Koszty sporządzenia i doręczenia rozliczenia'],
        ]}
      />
      <P>
        Ostatnia pozycja po prawej też wynika z ustawy: według <Zakon>§ 7 ust. 4 ustawy nr 67/2013 Sb.</Zakon> kosztów
        sporządzenia i doręczenia rozliczenia nie wolno wliczać do kosztów usług. Jeśli za
        rozliczenie płacisz firmie, to twój koszt.
      </P>

      <H2 id="zakaz">Dlaczego nie da się tego „dopisać do zaliczek”</H2>
      <P>
        Rozstrzyga <Zakon>§ 2251 kodeksu cywilnego</Zakon>. Najemca płaci czynsz, a razem
        z nim zaliczki lub koszty usług, które zapewniasz. Ustęp 2 dodaje, że
        <strong> wynajmujący nie może żądać od najemcy innych świadczeń</strong>, czy to w formie wkładu,
        czy inaczej.
      </P>
      <P>
        Najemca może ci więc płacić tylko dwie kategorie pieniędzy:
      </P>
      <Seznam>
        <Polozka>
          <strong><OdkazHeslo slug="najemne">Czynsz</OdkazHeslo></strong>, którego wysokość uzgadniacie.
          To twoje pieniądze, niczego z nich nie rozliczasz i płacisz od nich podatek.
        </Polozka>
        <Polozka>
          <strong><OdkazHeslo slug="zalohy-na-sluzby">Zaliczki na usługi</OdkazHeslo></strong>, które
          raz w roku rozliczasz według rzeczywistych kosztów. Nadpłatę zwracasz, niedopłatę
          pobierasz.
        </Polozka>
      </Seznam>
      <P>
        Fundusz remontowy, zarząd budynkiem i ubezpieczenie to nie zużycie najemcy, ale dbałość o majątek, który
        posiadasz ty. Należy do tego także twój obowiązek według <Zakon>§ 2257 k.c.</Zakon> utrzymywać mieszkanie i budynek w
        stanie przydatnym do użytku. Najemca płaci tylko bieżącą konserwację
        i <OdkazClanek slug="drobne-opravy">drobne naprawy</OdkazClanek>.
      </P>
      <P>
        Podatek od nieruchomości (daň z nemovitých věcí) płaci z mocy ustawy właściciel. Przerzucić go na najemcę jako osobną
        płatność nie można z tego samego powodu co fundusz remontowy.
      </P>

      <H2 id="predpis">Jak podzielić naliczenie od wspólnoty</H2>
      <P>
        Naliczenie zaliczek (předpis) od wspólnoty właścicieli (SVJ) lub zarządcy zwykle zawiera jedno i drugie naraz. Część to wkłady
        na <OdkazHeslo slug="svj">zarząd budynkiem</OdkazHeslo> według <Zakon>§ 1180 k.c.</Zakon>, część to zaliczki
        na usługi. <Zakon>Rozporządzenie rządu nr 366/2013 Sb.</Zakon> wyraźnie zalicza przy tym do umów zawieranych
        w ramach zarządu budynkiem także ubezpieczenie budynku.
      </P>
      <Ramecek druh="priklad">
        <p>
          <strong>Miesięczne naliczenie od wspólnoty: 4 200 CZK.</strong>
        </p>
        <p>
          <strong>Koszty właściciela:</strong> fundusz remontowy 1 800 + wynagrodzenie zarządcy i zarządu 250
          + ubezpieczenie budynku 150 = <strong>2 200 CZK</strong>. Te zostają po twojej stronie, rocznie 26 400 CZK.
        </p>
        <p>
          <strong>Usługi:</strong> ciepło 1 200 + woda 500 + winda 100 + sprzątanie 120 + oświetlenie
          i antena 80 = <strong>2 000 CZK</strong>. To są zaliczki, których żądasz od najemcy
          i raz w roku mu je rozliczasz.
        </p>
        <p>
          Gdy najemca płaci 15 000 CZK czynszu i 2 000 CZK zaliczek, wychodzi to czysto. Fundusz remontowy
          i zarząd są ukryte w czynszu tak, jak je sobie policzysz. Najemca ma w umowie jasno
          napisane, za co płaci.
        </p>
      </Ramecek>
      <P>
        Gdy wspólnota zmieni zaliczki na usługi, możesz zmienić zaliczki najemcy. Według{' '}
        <Zakon>§ 4 ust. 4 ustawy nr 67/2013 Sb.</Zakon> jest to możliwe w zakresie odpowiadającym zmianie ceny usługi
        lub z innych uzasadnionych powodów, i to najwcześniej od miesiąca po doręczeniu pisemnego, należycie
        uzasadnionego zawiadomienia. Do podwyżki funduszu remontowego ta zasada się nie stosuje, bo to nie jest
        usługa. Jak sporządzić rozliczenie, opisuje artykuł
        o <OdkazClanek slug="vyuctovani-sluzeb">rozliczeniu opłat za usługi</OdkazClanek>.
      </P>

      <H2 id="soud">Co o funduszu remontowym powiedział Sąd Najwyższy</H2>
      <P>
        Sąd Najwyższy (Nejvyšší soud) zajął się tym tematem w wyroku z dnia 6 listopada 2025 roku,
        sygn. akt <strong>26 Cdo 331/2025</strong>. Chodziło o podnajem mieszkania spółdzielczego. Podnajemcy płacili
        oprócz czynszu z podnajmu także zaliczki, w których ukryty był fundusz remontowy i opłaty na rzecz spółdzielni na eksploatację
        budynku. Później domagali się ich zwrotu w sądzie, a sądy pierwszej i drugiej instancji przyznały im rację, uznając, że
        nie chodzi o usługi.
      </P>
      <P>
        Sąd Najwyższy uchylił ich wyroki i przekazał sprawę do ponownego rozpoznania. Z uzasadnienia:
      </P>
      <Seznam>
        <Polozka>
          Wpłaty na fundusz remontowy i na eksploatację budynku <strong>nie są usługami</strong> w rozumieniu ustawy
          nr 67/2013 Sb., mimo że wykaz usług jest przykładowy.
        </Polozka>
        <Polozka>
          Jeśli strony tak uzgodnią, mogą być <strong>częścią czynszu z podnajmu</strong>, a nie
          opłatami za usługi.
        </Polozka>
        <Polozka>
          Niewłaściwe nazwanie w umowie samo w sobie nie oznacza, że postanowienie jest nieważne. Rozstrzyga
          rzeczywista wola stron, czyli to, czy podnajemcy wiedzieli, że płacą fundusz remontowy.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Wyrok dotyczy podnajmu mieszkania spółdzielczego, gdzie strony mają większą swobodę umów. Przy zwykłym
          najmie mieszkania od właściciela obowiązuje dodatkowo zakaz innych płatności według § 2251 k.c. Nie wyciągaj więc z wyroku
          wniosku, że „jak się to źle nazwie, nic się nie dzieje”. Wyciągnij z niego to, że fundusz remontowy do usług
          nie należy, a bezpieczną drogą jest mieć go wyraźnie w czynszu.
        </p>
      </Ramecek>

      <H2 id="najemne">Jak legalnie ująć to w czynszu</H2>
      <H3>Przy nowej umowie</H3>
      <P>
        Przy nowej umowie wysokość czynszu jest kwestią porozumienia. Policz roczne koszty właściciela, czyli fundusz
        remontowy, zarząd, ubezpieczenie, podatek od nieruchomości i rezerwę na naprawy, i uwzględnij je w kwocie,
        której chcesz. Jak dojść do rozsądnej liczby, omawia artykuł
        o <OdkazClanek slug="vyse-najemneho">wysokości czynszu</OdkazClanek>, a zwrot sprawdzisz
        w <OdkazKalkulacka slug="vynos-z-pronajmu">kalkulatorze zysku z najmu</OdkazKalkulacka>.
      </P>
      <Ramecek druh="vzor">
        <p>
          „Czynsz wynosi 15 000 CZK miesięcznie. Czynsz obejmuje także koszty wynajmującego związane z zarządem budynkiem,
          w szczególności wkład na fundusz remontowy, wynagrodzenie zarządcy i ubezpieczenie budynku. Oprócz czynszu najemca
          płaci miesięczne zaliczki na usługi w wysokości 2 000 CZK, które wynajmujący rozliczy zgodnie
          z ustawą nr 67/2013 Sb.”
        </p>
      </Ramecek>
      <P>
        Rozpisywać składników czynszu w umowie nie musisz. Jeśli to zrobisz, najemca wie, za co płaci,
        i unikniesz późniejszych sporów. Funduszu remontowego jednak nigdy nie wpisuj do tabeli zaliczek na usługi.
      </P>
      <H3>W trakcie najmu</H3>
      <P>
        Gdy wspólnota podniesie fundusz remontowy w trakcie trwającej umowy, nie możesz po prostu dopisać różnicy do
        zaliczek. Zostają drogi podwyższenia czynszu:
      </P>
      <Seznam>
        <Polozka>
          <strong>Klauzula w umowie.</strong> Według <Zakon>§ 2248 k.c.</Zakon> możecie uzgodnić
          coroczne podwyższanie czynszu, typowo o inflację. Dlatego warto ją mieć.
        </Polozka>
        <Polozka>
          <strong>Propozycja według § 2249 k.c.</strong> Jeśli podwyżek nie macie uzgodnionych ani wyłączonych,
          możesz pisemnie zaproponować podwyżkę aż do wysokości czynszu porównywalnego w danym miejscu, najwyżej jednak
          o 20 % w ciągu trzech lat i najwcześniej 12 miesięcy po ostatniej podwyżce.
        </Polozka>
        <Polozka>
          <strong>Po pracach budowlanych według § 2250 k.c.</strong> Gdy prace trwale ulepszają mieszkanie
          lub budynek albo oszczędzają energię, możecie się porozumieć co do podwyżki najwyżej o 10 % celowo
          poniesionych kosztów rocznie.
        </Polozka>
        <Polozka>
          <strong>Porozumienie.</strong> Wyjaśnij najemcy, co się zmieniło, i spiszcie
          <OdkazClanek slug="dodatek-ke-smlouve"> aneks</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Szczegółową procedurę razem z terminami znajdziesz w artykule
        o <OdkazClanek slug="zvyseni-najmu">podwyżce czynszu</OdkazClanek>.
      </P>

      <H2 id="hrozi">Co grozi, gdy rozliczasz to jako usługę</H2>
      <Seznam>
        <Polozka>
          <strong>Roszczenie o zwrot.</strong> To, co najemca zapłacił bez podstawy prawnej, może żądać
          z powrotem jako bezpodstawne wzbogacenie według <Zakon>§ 2991 k.c.</Zakon> Termin przedawnienia wynosi trzy lata
          od chwili, gdy się o tym dowiedział lub powinien był się dowiedzieć, najdłużej jednak dziesięć lat od wzbogacenia.
          Przy umyślnym wzbogaceniu nawet piętnaście lat (<Zakon>§ 629 i § 638 k.c.</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Błędne rozliczenie.</strong> Rozliczenie opłat za usługi musi zawierać rzeczywiste koszty
          w podziale na poszczególne usługi. Fundusz remontowy nie ma w nim czego szukać, a najemca może wnieść zastrzeżenia do rozliczenia według § 8 ustawy nr 67/2013 Sb.
        </Polozka>
        <Polozka>
          <strong>Bałagan w podatkach.</strong> Pieniądze na fundusz remontowy są twoim przychodem z najmu, a fundusz
          remontowy, który zapłacisz wspólnocie, jest twoim wydatkiem. Gdy masz go wśród zaliczek, łatwo się to
          w zeznaniu pomyli. Jak rozlicza się fundusz remontowy, wyjaśnia artykuł
          o <OdkazClanek slug="vydaje-z-pronajmu">rzeczywistych wydatkach przy najmie</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Jeśli do tej pory rozliczałeś fundusz remontowy w zaliczkach, popraw to od następnego okresu rozliczeniowego. Porozum się
        z najemcą co do aneksu, w którym łączna kwota się nie zmieni, tylko fundusz remontowy przejdzie z zaliczek
        do czynszu. Najemca nic nie dopłaci, a ty masz umowę w porządku.
      </P>

      <Ramecek druh="housio">
        <p>
          W Housio każda miesięczna płatność ma naliczenie z czynszem i zaliczkami osobno. Roczne rozliczenie
          usług uwzględnia wtedy tylko zaliczki i powstaje jako dokument dla najemcy, łącznie z zalecaną nową
          zaliczką na kolejny rok.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 grudnia 2026" zdroje={META.zdroje} />
    </>
  )
}
