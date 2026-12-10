import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zalohy-na-sluzby',
  nadpis: 'Zaliczki na usługi w Czechach w 2027 roku: jak je ustalić i kiedy zmienić',
  perex: 'Regulowana część ceny prądu i gazu od stycznia 2027 lekko podrożeje, a rozliczenie za 2026 rok pokaże, czy zaliczki wystarczyły. Kiedy wolno ci zmienić zaliczki bez podpisu najemcy, jak policzyć nową zaliczkę i jak zawiadomić o zmianie, żeby obowiązywała.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'energie', nadpis: 'Co dzieje się z cenami energii w 2027 roku' },
    { id: 'kdo-plati', nadpis: 'Prąd i gaz: na najemcy czy przez ciebie' },
    { id: 'zakon', nadpis: 'Kiedy wolno ci zmienić zaliczki' },
    { id: 'vypocet', nadpis: 'Jak policzyć nową zaliczkę' },
    { id: 'oznameni', nadpis: 'Zawiadomienie i karta ewidencyjna' },
    { id: 'komunikace', nadpis: 'Jak przekazać to najemcy' },
  ],
  faq: [
    {
      otazka: 'Czy mogę podnieść zaliczki na usługi bez zgody najemcy?',
      odpoved: 'Tak. Według § 4 ust. 4 ustawy nr 67/2013 Sb. dostawca usług może zmienić miesięczną zaliczkę w stopniu odpowiadającym zmianie ceny usługi albo z innych uzasadnionych powodów, na przykład przy zmianie zakresu usługi. Zmianę musisz najemcy pisemnie ogłosić i należycie uzasadnić.',
    },
    {
      otazka: 'Od kiedy obowiązuje nowa wysokość zaliczki?',
      odpoved: 'Najwcześniej od pierwszego dnia miesiąca następującego po doręczeniu pisemnego zawiadomienia. Gdy najemca dostanie zawiadomienie 20 stycznia, nowa zaliczka może obowiązywać najwcześniej od 1 lutego. Wstecz zaliczki podnieść się nie da.',
    },
    {
      otazka: 'Co jeśli nie uzasadnię zmiany zaliczek?',
      odpoved: 'Wtedy do podwyżki nie dochodzi, ustawa mówi to wprost. Najemca płaci dalej pierwotną zaliczkę. Uzasadnienie napisz więc konkretnie: o ile podrożał dostawca albo co pokazało rozliczenie, najlepiej z liczbami.',
    },
    {
      otazka: 'Czy muszę zmienić zaliczki z powodu podrożenia regulowanej części ceny energii od stycznia 2027?',
      odpoved: 'Nie musisz. Regulowana część ceny prądu rośnie średnio o 2,8 %, a gazu o 3,6 %, ale na łączną cenę wpływa też cennik dostawcy. Gdy zaliczki za 2026 rok ledwo wystarczyły, rozsądnie jest je skorygować. Gdy wyszła nadpłata, często wystarczy zostawić je bez zmian.',
    },
    {
      otazka: 'Czy mogę zaliczki także obniżyć?',
      odpoved: 'Tak, a gdy rozliczenie pokaże dużą nadpłatę, to uczciwe wobec najemcy. Zaliczki mają odpowiadać przewidywanym kosztom, a nie być przymusowymi oszczędnościami. O obniżce zawiadom tak samo jak o podwyżce, pisemnie i z uzasadnieniem.',
    },
  ],
  zdroje: [
    'ustawa nr 67/2013 Sb., § 3, § 4, § 7, § 8 i § 12',
    'czeski Urząd Regulacji Energetyki (Energetický regulační úřad), decyzje cenowe na 2027 rok (komunikat prasowy z grudnia 2026)',
  ],
}

export default function ZalohyNaSluzby() {
  return (
    <>
      <Perex>
        Zaliczki na usługi to najmniej zabawna część wynajmu. Nikt się nimi nie zajmuje, dopóki wiosną
        nie przyjdzie rozliczenie z niedopłatą, której najemca nie ma z czego zapłacić. A przełom roku to
        idealny moment, żeby je uporządkować: energia ma nowe ceny, masz w ręku liczby za cały rok,
        a ustawa pozwala ci skorygować zaliczki nawet bez podpisu najemcy. Trzeba to tylko zrobić prawidłowo.
      </Perex>

      <Shrnuti>
        <li>Regulowana część ceny prądu od stycznia 2027 rośnie średnio o 2,8 %, gazu o 3,6 %. Opłata na wsparcie odnawialnych źródeł energii (POZE) pozostaje zerowa.</li>
        <li>Zaliczki możesz zmienić jednostronnie, ale tylko z pisemnym i uzasadnionym zawiadomieniem.</li>
        <li>Nowa zaliczka obowiązuje najwcześniej od pierwszego dnia miesiąca po doręczeniu zawiadomienia. Nigdy wstecz.</li>
        <li>Nową zaliczkę licz osobno dla każdej usługi, z rzeczywistych kosztów i znanych podwyżek.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="energie">Co dzieje się z cenami energii w 2027 roku</H2>
      <P>
        Cena prądu i gazu ma dwie części. <strong>Część regulowaną</strong> (dystrybucja, usługi
        systemowe i inne opłaty) ustala czeski Urząd Regulacji Energetyki (Energetický regulační úřad) i płaci ją
        każdy tak samo według obszaru dystrybucyjnego i taryfy. <strong>Część handlowa</strong> (sama
        energia elektryczna, gaz jako towar) wynika z cennika albo umowy z dostawcą.
      </P>
      <Tabulka
        hlavicka={['', 'Co się dzieje od 1 stycznia 2027']}
        radky={[
          ['Prąd, część regulowana dla gospodarstw domowych', 'średnio +2,8 % rok do roku'],
          ['Gaz, część regulowana dla gospodarstw domowych', 'średnio +3,6 % rok do roku'],
          ['Opłata na POZE (odnawialne źródła energii)', 'pozostaje zerowa, wsparcie dalej płaci państwo z budżetu'],
          ['Część handlowa', 'według dostawcy; przy stałej cenie bez zmian do końca okresu jej obowiązywania'],
        ]}
      />
      <P>
        Dla większości mieszkań oznacza to lekkie podrożenie, żaden skok. Tyle że część regulowana to tylko
        kawałek rachunku. Gdy tobie albo najemcy w 2027 roku kończy się okres stałej ceny, łączna cena może
        zmienić się o więcej niż kilka procent w obie strony. Tak samo ciepło z ciepłowni oraz woda i ścieki
        mają własne cenniki, które zmieniają się w zależności od dostawcy i gminy. Dlatego nie ma sensu podnosić
        wszystkich zaliczek hurtem o „inflację”. Sprawdź, co konkretnie płacisz w swoim mieszkaniu i komu.
      </P>

      <H2 id="kdo-plati">Prąd i gaz: na najemcy czy przez ciebie</H2>
      <P>
        Decyduje to, na kogo zapisany jest <OdkazHeslo slug="odberne-misto">punkt poboru</OdkazHeslo> (odběrné místo).
      </P>
      <H3>Punkt poboru przepisany na najemcę</H3>
      <P>
        Najemca ma własną umowę z dostawcą, płaci mu zaliczki bezpośrednio, a dostawca sam je
        koryguje. Ty nie masz z tym nic wspólnego. Prąd ani gaz nie należą wtedy do twoich zaliczek ani do
        rozliczenia. To najprostszy wariant i przy najmie długoterminowym go polecamy.
        Przy przekazaniu mieszkania zapisz tylko stany liczników w{' '}
        <OdkazClanek slug="predavaci-protokol">protokole zdawczo-odbiorczym</OdkazClanek>.
      </P>
      <H3>Umowa z dostawcą zostaje na tobie</H3>
      <P>
        To ty płacisz zaliczki dostawcy i pobierasz je od najemcy. Ustawa nr 67/2013 Sb. w wyliczeniu usług
        w <Zakon>§ 3</Zakon> nie wymienia wprost prądu, wyliczenie jest jednak tylko przykładowe
        („w szczególności”). Gdy refakturujesz prąd albo gaz, wpisz je w umowie jako usługę z osobną
        zaliczką i na koniec roku rozlicz je tak samo jak wodę czy ciepło. Na najemcę przenoś rzeczywiste
        koszty według faktur, bez żadnej marży.
      </P>
      <Ramecek druh="pozor">
        <p>
          Gdy energia jest na tobie, a dostawca od stycznia podniesie ci zaliczki, nie przeniesie się to na
          najemcę samo. Musisz zawiadomić go o nowej zaliczce w sposób opisany niżej. Inaczej różnicę przez cały rok
          płacisz ty i wyrównasz ją dopiero w rozliczeniu, czyli najwcześniej wiosną 2028.
        </p>
      </Ramecek>

      <H2 id="zakon">Kiedy wolno ci zmienić zaliczki</H2>
      <P>
        Zasady są w <Zakon>§ 4 ustawy nr 67/2013 Sb.</Zakon> Wysokość zaliczek uzgadniacie z najemcą
        najpierw w umowie. Gdy się nie dogadacie, ustalasz je jako miesięczną część przewidywanych
        rocznych kosztów według poprzedniego roku, ostatniego okresu rozliczeniowego
        albo według przewidywanych cen bieżącego roku.
      </P>
      <P>
        W ciągu roku wolno ci potem zmienić miesięczną zaliczkę:
      </P>
      <Seznam>
        <Polozka>
          <strong>w stopniu odpowiadającym zmianie ceny usługi</strong>, na przykład gdy ciepłownia albo
          wodociągi podrożeją albo gdy wspólnota właścicieli (SVJ) podniesie ci zaliczki na ciepło,
        </Polozka>
        <Polozka>
          <strong>z innych uzasadnionych powodów</strong> — ustawa jako przykład podaje zmianę zakresu
          albo jakości usługi.
        </Polozka>
      </Seznam>
      <P>
        Częstym powodem w praktyce jest zmiana liczby osób w mieszkaniu, według której niektóre usługi się
        rozdziela. Najemca ma ci ją według <Zakon>§ 12</Zakon> zgłosić pisemnie i bez zbędnej
        zwłoki. To samo dotyczy wyższego zużycia, które pokazało rozliczenie. Ustawa nie wymienia go
        wprost, dlatego w zawiadomieniu zawsze udokumentuj je liczbami.
      </P>
      <P>
        Dwa zdania z <Zakon>§ 4 ust. 4</Zakon> są dla praktyki kluczowe: zmienionej zaliczki można
        żądać <strong>najwcześniej od pierwszego dnia miesiąca następującego po doręczeniu pisemnego
        zawiadomienia</strong>. A gdy zmiana nie jest w zawiadomieniu należycie uzasadniona, <strong>do podwyżki
        nie dochodzi</strong>.
      </P>
      <P>
        Wynikają z tego trzy praktyczne zasady. Zawiadomienie musi być <strong>pisemne</strong>, musi
        być <strong>doręczone</strong> (decyduje dzień, w którym najemca je dostał, a nie dzień, w którym je
        wysłałeś) i musi mieć <strong>konkretny powód</strong>. Zgody najemcy nie potrzebujesz.
        Podnieść zaliczkę tylko dla świętego spokoju albo użyć jej jako ukrytej podwyżki czynszu
        jednak nie można. Czynsz ma <OdkazClanek slug="zvyseni-najmu">własne zasady</OdkazClanek>.
      </P>

      <H2 id="vypocet">Jak policzyć nową zaliczkę</H2>
      <P>
        Najlepszą podstawą jest świeże <OdkazClanek slug="vyuctovani-sluzeb">rozliczenie
        usług</OdkazClanek> (vyúčtování služeb) za 2026 rok. Gdy okresem rozliczeniowym jest rok kalendarzowy, musisz je
        doręczyć najemcy do 30 kwietnia 2027.
        Procedura:
      </P>
      <Seznam cislovany>
        <Polozka>Weź rzeczywiste koszty za rok <strong>osobno dla każdej usługi</strong>, a nie jedną kwotą.</Polozka>
        <Polozka>Podziel je przez dwanaście albo przez liczbę miesięcy, w których najemca mieszkał w mieszkaniu.</Polozka>
        <Polozka>Dolicz podwyżki, o których już wiesz: nowy cennik, nowe zaliczki od wspólnoty, koniec stałej ceny.</Polozka>
        <Polozka>Zaokrąglij rozsądnie w górę, na przykład do pełnych 50 koron.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Mieszkanie 2+1 w mieście, ciepło i woda idą przez wspólnotę, prąd najemca ma przepisany na siebie.
          Dotychczasowe zaliczki 2 500 CZK miesięcznie (ciepło 1 400, woda 700, winda i sprzątanie 250, odpady 150), czyli 30 000 CZK rocznie. Rozliczenie za 2026 rok pokazało
          koszty 32 800 CZK i niedopłatę 2 800 CZK. Wspólnota od stycznia 2027 podnosi zaliczki na ciepło o 5 %.
        </p>
      </Ramecek>
      <Tabulka
        hlavicka={['Usługa', 'Koszty 2026', 'Miesięcznie', 'Nowa zaliczka 2027']}
        radky={[
          ['Ciepło i ciepła woda', '18 400 CZK', '1 533 CZK', '1 650 CZK (+5 % i zaokrąglenie)'],
          ['Zimna woda i ścieki', '9 600 CZK', '800 CZK', '800 CZK'],
          ['Winda, sprzątanie, oświetlenie', '3 000 CZK', '250 CZK', '250 CZK'],
          ['Wywóz odpadów', '1 800 CZK', '150 CZK', '150 CZK'],
          ['Razem', '32 800 CZK', '2 733 CZK', '2 850 CZK'],
        ]}
      />
      <P>
        Różnica 350 CZK miesięcznie wygląda nieprzyjemnie, ale najemca wychodzi na tym lepiej niż na kolejnej
        niedopłacie trzech tysięcy wiosną. Przybliżony wynik policzy ci też{' '}
        <OdkazKalkulacka slug="vyuctovani-sluzeb">kalkulator rozliczenia usług</OdkazKalkulacka>,
        który z rozliczenia od razu zaproponuje nową zaliczkę. Rezerwę na podwyżki dodaj do niej sam.
      </P>

      <H2 id="oznameni">Zawiadomienie i karta ewidencyjna</H2>
      <P>
        Jak technicznie przeprowadzić zmianę, zależy od twojej umowy. Gdy umowa mówi, że wysokość zaliczek jest
        podana w <OdkazHeslo slug="evidencni-list">karcie ewidencyjnej</OdkazHeslo> (evidenční list) i że wolno ci ją
        zmienić pisemnym zawiadomieniem, wysyłasz najemcy nową kartę ewidencyjną z pismem przewodnim.
        Jak powinna wyglądać karta i które zdanie w umowie jest decydujące, przeczytasz w artykule
        o <OdkazClanek slug="evidencni-list">karcie ewidencyjnej</OdkazClanek>.
      </P>
      <P>W zawiadomieniu nie może zabraknąć:</P>
      <Seznam>
        <Polozka>oznaczenia mieszkania i umowy najmu,</Polozka>
        <Polozka>dotychczasowej i nowej wysokości zaliczek, rozpisanej na usługi,</Polozka>
        <Polozka>daty, od której obowiązuje nowa zaliczka (pierwszy dzień miesiąca po doręczeniu albo później),</Polozka>
        <Polozka>powodu zmiany z liczbami, na przykład „rozliczenie za 2026 rok i podwyżka zaliczek na ciepło przez wspólnotę o 5 % od 1 stycznia 2027”,</Polozka>
        <Polozka>nowej łącznej miesięcznej płatności, żeby najemca wiedział, ile przelewać.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          „Na podstawie rozliczenia usług za 2026 rok, które otrzymał(a) Pan/Pani 15 marca 2027, oraz podwyżki
          zaliczek na ciepło, którą od 1 stycznia 2027 naliczyła nam wspólnota właścicieli (SVJ), zgodnie z § 4 ust. 4
          ustawy nr 67/2013 Sb. zmieniam miesięczne zaliczki na usługi następująco: ciepło i ciepła woda 1 650 CZK
          (dotychczas 1 400 CZK), zimna woda i ścieki 800 CZK (dotychczas 700 CZK), pozostałe usługi bez
          zmian. Nowa wysokość obowiązuje od 1 kwietnia 2027. Łączna miesięczna płatność wraz z czynszem wynosi
          od tego dnia … CZK.”
        </p>
      </Ramecek>
      <P>
        Dopilnuj doręczenia. Najpewniej jest przekazać zawiadomienie osobiście za podpisem, wysłać je
        listem poleconym albo e-mailem, jeśli umowa wyraźnie dopuszcza e-mail jako sposób doręczania.
        Gdy najemca zawiadomienia nie dostanie, nowa zaliczka nie obowiązuje.
      </P>

      <H2 id="komunikace">Jak przekazać to najemcy</H2>
      <P>
        Ustawa nie wymaga zgody najemcy, ale dobre relacje już tak. Kilka rzeczy, które działają:
      </P>
      <Seznam>
        <Polozka>
          <strong>Wyślij zmianę razem z rozliczeniem.</strong> Najemca widzi liczby i rozumie, dlaczego
          zaliczka się zmienia. Bez rozliczenia wygląda to na widzimisię.
        </Polozka>
        <Polozka>
          <strong>Pokaż, że to w jego interesie.</strong> Zaliczki nie są twoim przychodem, wszystko na
          koniec roku się rozlicza. Wyższa zaliczka tylko rozkłada niedopłatę na miesiące.
        </Polozka>
        <Polozka>
          <strong>Daj mu czas.</strong> Nawet jeśli nowa zaliczka mogłaby obowiązywać od następnego miesiąca,
          przesunięcie jej o miesiąc nic nie kosztuje, a najemca zdąży zmienić zlecenie stałe.
        </Polozka>
        <Polozka>
          <strong>Obniżaj, gdy to uzasadnione.</strong> Po dużej nadpłacie obniż zaliczki. Najemca
          zapamięta to, gdy następnym razem będziesz je podnosić.
        </Polozka>
        <Polozka>
          <strong>Zaproponuj dokumenty.</strong> Najemca ma prawo w ciągu 30 dni od doręczenia rozliczenia
          poprosić o udokumentowanie kosztów i sposobu ustalenia zaliczek, a ty musisz to zrobić w ciągu 30 dni
          (<Zakon>§ 8</Zakon>). Gdy sam pokażesz mu faktury, większość pytań odpadnie.
        </Polozka>
      </Seznam>
      <P>
        Gdy najemca się sprzeciwia albo dalej przelewa starą kwotę, nie rób z tego od razu sporu.
        Sprawdź, czy zawiadomienie zostało doręczone i uzasadnione. Jeśli tak, różnica to zaległa zaliczka
        i traktujesz ją jak każdą inną niedopłatę. Najpóźniej wyrówna się w rozliczeniu.
      </P>

      <Ramecek druh="housio">
        <p>
          W Housiu masz przy każdym najmie zestawienie należności z czynszem i zaliczkami osobno. Nową zaliczkę ustawisz w umowie, a już zapisane miesiące zostaną przy pierwotnej kwocie. Roczne rozliczenie
          usług z Housio od razu pokaże ci też zalecaną nową zaliczkę. Zawiadomienie do najemcy jednak
          wysyłasz sam, Housio niczego najemcom nie rozsyła.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 grudnia 2026" zdroje={META.zdroje} />
    </>
  )
}
