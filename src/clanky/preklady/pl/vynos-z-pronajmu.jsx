import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vynos-z-pronajmu',
  nadpis: 'Rentowność najmu mieszkania w Czechach: jak ją policzyć, żeby nie kłamała',
  perex: 'Rentowność brutto powie ci, że mieszkanie zarabia pięć procent. Po odjęciu tego, co naprawdę się płaci, zostaje z tego często połowa. Jak liczyć rentowność netto, co należy do kosztów i dlaczego zwrot z kapitału własnego to inna liczba niż rentowność z ceny mieszkania.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 9,
  sekce: [
    { id: 'hruby', nadpis: 'Rentowność brutto i dlaczego sama nie wystarcza' },
    { id: 'cisty', nadpis: 'Rentowność netto: co trzeba odjąć' },
    { id: 'kapital', nadpis: 'Zwrot z kapitału własnego' },
    { id: 'neobsazenost', nadpis: 'Licz się z tym, że mieszkanie czasem będzie puste' },
    { id: 'zhodnoceni', nadpis: 'Wzrost ceny to nie zysk, dopóki nie sprzedasz' },
    { id: 'srovnani', nadpis: 'Z czym porównywać rentowność' },
  ],
  faq: [
    {
      otazka: 'Jaka rentowność mieszkania jest dobra?',
      odpoved: 'Uniwersalna liczba nie istnieje, a kto ją podaje, ten sprzedaje. Sensowne porównanie to porównanie z alternatywą bez ryzyka: jeśli konto oszczędnościowe albo obligacja skarbowa daje ci podobnie jak rentowność netto mieszkania, nie dostajesz nic ekstra za ryzyko i pracę. Różnica między nimi to to, co najem płaci ci za kłopot.',
    },
    {
      otazka: 'Czy do rentowności mam wliczać ratę kredytu hipotecznego?',
      odpoved: 'Do rentowności netto z ceny nieruchomości nie — ma ona mierzyć nieruchomość, a nie sposób finansowania. Do zwrotu z kapitału własnego tak, ale tylko część odsetkową; spłata kapitału nie jest kosztem, tylko przesunięciem pieniędzy z konta do majątku.',
    },
    {
      otazka: 'Czy amortyzacja należy do kosztów?',
      odpoved: 'Do wyliczenia podatkowego tak, do pieniężnego nie. Amortyzacja obniża podatek, ale z konta nie wychodzą ci żadne pieniądze. Oceniając, czy mieszkanie się opłaca, licz przede wszystkim pieniądze; amortyzację doliczasz potem jako oszczędność podatkową.',
    },
    {
      otazka: 'Jak liczyć rentowność, gdy mieszkanie dopiero kupuję?',
      odpoved: 'Do ceny nabycia wlicz też koszty dodatkowe — opłatę za wpis do katastru nieruchomości, wycenę, usługi prawne, prowizję, a przede wszystkim koszty doprowadzenia mieszkania do stanu nadającego się do wynajmu. Bez nich rentowność wyjdzie optymistycznie o cały punkt procentowy.',
    },
    {
      otazka: 'Czy ma sens liczyć rentowność mieszkania, które mam od lat?',
      odpoved: 'Tak, ale nie z pierwotnej ceny zakupu. Licz z dzisiejszej wartości rynkowej: to kwota, którą naprawdę trzymasz w mieszkaniu. Mieszkanie kupione dziesięć lat temu może wykazywać piękną rentowność z ówczesnej ceny i mizerną z dzisiejszej — a właśnie ta druga liczba decyduje, czy trzymać je dalej.',
    },
  ],
  zdroje: ['Własne wyliczenia; zastosowane stawki i terminy wynikają z czeskich przepisów podatkowych obowiązujących na dzień aktualizacji.'],
}

export default function VynosZPronajmu() {
  return (
    <>
      <Perex>
        „To mieszkanie robi sześć procent.” Prawie zawsze chodzi o rentowność brutto, czyli roczny czynsz
        podzielony przez cenę. Liczby, które zostają po podatku, ubezpieczeniu, funduszu remontowym
        i jednym pustym miesiącu, wyglądają zupełnie inaczej.
      </Perex>

      <Shrnuti>
        <li>Rentowność brutto = roczny czynsz ÷ cena nabycia łącznie z kosztami dodatkowymi.</li>
        <li>Rentowność netto odejmuje wszystko, co wychodzi ci z konta.</li>
        <li>Pustostan to nie pech, tylko pozycja w budżecie.</li>
        <li>Wzrost ceny nie jest przychodem, dopóki nie sprzedasz.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="hruby">Rentowność brutto i dlaczego sama nie wystarcza</H2>
      <P>
        Rentowność brutto to najprostsza liczba, jaką możesz mieć o mieszkaniu:
      </P>
      <Ramecek druh="priklad">
        <p>
          Mieszkanie za 4 500 000 CZK, czynsz 18 000 CZK miesięcznie bez usług.<br />
          Roczny czynsz 216 000 CZK ÷ 4 500 000 CZK = <strong>4,8 % rentowności brutto</strong>.
        </p>
      </Ramecek>
      <P>
        Dwie rzeczy, przez które ta liczba najczęściej jest napompowana. Po pierwsze: do ceny liczy się tylko
        cenę zakupu, a nie to, ile zakup naprawdę kosztował. Po drugie: do czynszu wlicza się też zaliczki na usługi,
        które jednak nie są twoim przychodem — tylko je pobierasz i na koniec roku
        <OdkazClanek slug="vyuctovani-sluzeb"> rozliczasz</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Do ceny nabycia należą też koszty dodatkowe: opłata za wpis do katastru nieruchomości, wycena dla
          banku, usługi prawne, ewentualna prowizja, a przede wszystkim to, co musiałeś włożyć w mieszkanie,
          zanim dało się je wynająć. Przy starszym mieszkaniu to bywają setki tysięcy i przesuwają rentowność
          o pół punktu procentowego, a nawet więcej.
        </p>
      </Ramecek>

      <H2 id="cisty">Rentowność netto: co trzeba odjąć</H2>
      <P>
        Rentowność netto uwzględnia to, co naprawdę wychodzi ci z konta. Lista nie jest długa, ale prawie nikt
        nie ma jej w całości:
      </P>
      <Tabulka
        hlavicka={['Pozycja', 'Typowo rocznie', 'Uwaga']}
        radky={[
          ['Podatek od nieruchomości (daň z nemovitých věcí)', 'setki do kilku tysięcy', 'płaci właściciel, stawki wzrosły od 2024'],
          ['Ubezpieczenie nieruchomości', 'kilka tysięcy', 'koszt uznawany podatkowo'],
          ['Wpłata na fundusz remontowy (fond oprav)', 'tysiące do dziesiątek tysięcy', 'przy lokalu we wspólnocie właścicieli (SVJ), ponosi ją właściciel'],
          ['Naprawy i konserwacja', 'trudno oszacować, odkładaj rezerwę', 'najbardziej niedoszacowana pozycja'],
          ['Przeglądy', 'setki do tysięcy', 'gaz, elektryka, komin'],
          ['Pustostan', 'patrz niżej', 'licz się z nim, nawet jeśli w tym roku go nie było'],
          ['Podatek dochodowy', '15 % od podstawy', 'po odjęciu kosztów albo ryczałtu'],
        ]}
      />
      <P>
        Rentowność netto policzysz wtedy jako <strong>(roczny czynsz − roczne koszty) ÷ cena nabycia</strong>.
        Z przykładu wyżej: 216 000 CZK czynszu, 38 000 CZK kosztów, podatek 26 700 CZK od różnicy —
        zostaje 151 300 CZK, czyli <strong>3,4 % rentowności netto</strong>. Z 4,8 % zniknęła prawie
        jedna trzecia.
      </P>
      <P>
        Ile dokładnie podatku zapłacisz, zależy od tego, czy zastosujesz rzeczywiste koszty, czy
        <OdkazHeslo slug="vydajovy-pausal"> ryczałt kosztowy</OdkazHeslo>. Oba warianty obok siebie
        policzy <OdkazKalkulacka slug="dan-z-pronajmu">kalkulator podatku od najmu</OdkazKalkulacka>,
        a szerszy kontekst omawia <OdkazClanek slug="dane-z-pronajmu">artykuł o podatkach od najmu</OdkazClanek>.
      </P>

      <H2 id="kapital">Zwrot z kapitału własnego</H2>
      <P>
        Dwa różne pytania, dwie różne liczby:
      </P>
      <Seznam>
        <Polozka>
          <strong>Czy to mieszkanie się opłaca?</strong> → rentowność z całej ceny nabycia, niezależnie od tego,
          jak jest finansowane. Mierzy nieruchomość.
        </Polozka>
        <Polozka>
          <strong>Czy opłaca mi się włożyć w nie swoje pieniądze?</strong> → zwrot z kapitału własnego,
          czyli z tego, co włożyłeś w mieszkanie z własnych środków. Mierzy twoją inwestycję.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          To samo mieszkanie za 4 500 000 CZK, kredyt hipoteczny 3 000 000 CZK, własne pieniądze 1 500 000 CZK.
          Odsetki za rok 135 000 CZK (4,5 %). Dochód netto po kosztach i podatku wyniósł 151 300 CZK,
          po odsetkach zostaje 16 300 CZK.<br />
          Zwrot z kapitału własnego: 16 300 ÷ 1 500 000 = <strong>1,1 %</strong>.<br />
          Jednocześnie jednak najemcy spłacili ci w ciągu roku część kapitału kredytu — a ta zostaje w twoim majątku.
        </p>
      </Ramecek>
      <P>
        To jest właśnie to, co dźwignia robi w obie strony. Gdy oprocentowanie jest niższe niż rentowność netto
        nieruchomości, kredyt podnosi twój zwrot z własnych pieniędzy. Gdy jest wyższe, obniża go —
        i może ściągnąć go nawet poniżej zera. Limity i warunki
        omawia <OdkazClanek slug="hypoteka-na-investicni-byt">artykuł o kredycie hipotecznym na mieszkanie inwestycyjne</OdkazClanek>.
      </P>

      <H2 id="neobsazenost">Licz się z tym, że mieszkanie czasem będzie puste</H2>
      <P>
        Między dwoma najemcami prawie zawsze jest przerwa: okres wypowiedzenia, sprzątanie, malowanie, ogłoszenie,
        oglądanie, podpisanie umowy. Miesiąc to optymistyczne założenie.
      </P>
      <P>
        Jeden pusty miesiąc w roku oznacza, że wpłynie 11 czynszów zamiast 12 — czyli przychód niższy o 8,3 %.
        Z rentowności netto 3,4 % w przykładzie wyżej robi się 3,1 %. A to przypadek, w którym nic
        się nie psuje.
      </P>
      <Ramecek druh="pozor">
        <p>
          Pustostanu nie licz jako „w tym roku się nie zdarzył, więc zero”. Licz go jako średnią:
          gdy najemcy zmieniają ci się co trzy lata, a zmiana trwa miesiąc, to jeden miesiąc na
          36 — czyli około 2,8 % rocznie na stałe.
        </p>
      </Ramecek>

      <H2 id="zhodnoceni">Wzrost ceny to nie zysk, dopóki nie sprzedasz</H2>
      <P>
        Mieszkanie, które kupiłeś za 3 000 000 CZK, a dziś jest warte 4 500 000 CZK, zarobiło ci
        1 500 000 CZK. Na papierze. Dopóki nie sprzedasz, to nie jest przychód — nie da się z tego żyć ani
        zapłacić za naprawę dachu.
      </P>
      <P>
        W dodatku nie wszystko to jest twoje. Jeśli przychód ze sprzedaży nie będzie zwolniony, opodatkujesz go —
        a tu decyduje, kiedy nabyłeś mieszkanie.
        Omawia to <OdkazClanek slug="dan-pri-prodeji-bytu">artykuł o podatku przy sprzedaży mieszkania</OdkazClanek>.
      </P>
      <P>
        Wliczanie wzrostu ceny do rentowności najmu to więc mieszanie dwóch różnych rzeczy. Najem to
        regularny przychód z regularnymi kosztami. Wzrost wartości to jednorazowa i niepewna pozycja,
        która ujawni się raz — albo wcale.
      </P>

      <H2 id="srovnani">Z czym porównywać rentowność</H2>
      <P>
        Sama liczba nic nie mówi. Sens ma dopiero w porównaniu — i to nie z innym mieszkaniem, ale
        z alternatywą, którą masz.
      </P>
      <Seznam>
        <Polozka>
          <strong>Ze stopą wolną od ryzyka.</strong> Konto oszczędnościowe albo obligacja skarbowa nic nie kosztują
          i nie zabierają czasu. Różnica między nimi a rentownością netto mieszkania to to, co płaci ci najem
          za ryzyko i pracę. Gdy różnica wynosi zero, robisz to za darmo.
        </Polozka>
        <Polozka>
          <strong>Z własnym czasem.</strong> Najem to nie dochód pasywny. Oglądanie mieszkania, rozliczenia,
          przeglądy, naprawy, czasem spór. Gdy robisz to sam, to kilkadziesiąt godzin rocznie —
          a tych w rentowności nie uwzględniono.
        </Polozka>
        <Polozka>
          <strong>Ze stanem mieszkania.</strong> Mieszkanie, które za pięć lat będzie potrzebowało nowej łazienki
          i okien, nie ma rentowności, jaką pokazuje tabela. Ma ją niższą o ten remont — tylko jeszcze
          niezapłacony.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          W Housiu widzisz przy każdym mieszkaniu przychody i wydatki za rok obok siebie, a do tego obłożenie —
          czyli dokładnie te liczby, z których liczy się rentowność netto. Nie musisz ich szukać w banku
          i w teczce z fakturami ani zgadywać, ile miesięcy mieszkanie stało puste.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 października 2026" zdroje={META.zdroje} />
    </>
  )
}
