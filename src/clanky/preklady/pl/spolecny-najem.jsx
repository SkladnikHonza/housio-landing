import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'spolecny-najem',
  nadpis: 'Wspólny najem w Czechach: gdy na umowie jest kilka osób, a jedna odchodzi',
  perex: 'Trzech studentów na jednej umowie wygląda na pewniaka — płacą jeden za drugiego. Dopóki jeden nie odejdzie, a pozostali dwaj nie powiedzą, że za niego płacić nie będą. Co naprawdę mówi ustawa i jak zabezpieczyć się z góry.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'co-to-je', nadpis: 'Co oznacza wspólny najem' },
    { id: 'dluh', nadpis: 'Kto ci jest winien, gdy jeden nie zapłaci' },
    { id: 'odchod', nadpis: 'Jeden z najemców chce odejść' },
    { id: 'vypoved', nadpis: 'Wypowiedzenie przy wspólnym najmie' },
    { id: 'manzele', nadpis: 'Małżonkowie to szczególny przypadek' },
    { id: 'smlouva', nadpis: 'Co uzgodnić z góry' },
  ],
  faq: [
    {
      otazka: 'Czy mogę dochodzić całego czynszu od jednego ze wspólnych najemców?',
      odpoved: 'Tylko jeśli uzgodniliście zobowiązanie solidarne w umowie. Ustawa mówi, że wspólni najemcy mają te same prawa i obowiązki i że odpowiednio stosuje się przepisy o spółce — wywodzi się z tego raczej zobowiązanie podzielne. Bez wyraźnego postanowienia odzyskasz więc od jednego najemcy jego udział, a nie całość.',
    },
    {
      otazka: 'Jak jeden ze wspólnych najemców wystąpi z umowy?',
      odpoved: 'Za porozumieniem wszystkich stron, czyli aneksem, który podpiszesz ty i wszyscy najemcy. Sam z siebie ze wspólnego najmu wystąpić nie może — najem jest jeden i dotyczy wszystkich. Jednostronne wypowiedzenie kończy cały najem, a nie tylko jego część.',
    },
    {
      otazka: 'Czy nowy współlokator może przystąpić do umowy?',
      odpoved: 'Tak. Ustawa wyraźnie to przewiduje: wspólnym najemcą staje się też osoba, która za zgodą stron przystąpi do umowy. W praktyce oznacza to aneks podpisany przez ciebie i wszystkich dotychczasowych najemców.',
    },
    {
      otazka: 'Komu zwrócę kaucję, gdy najemcy odchodzą stopniowo?',
      odpoved: 'Kaucję (jistota) przyjąłeś raz i zwracasz ją raz, na koniec najmu. Komu dokładnie, uzgodnij już w umowie — inaczej na końcu będziesz rozstrzygać spór między ludźmi, z którymi nic cię nie łączy. Najprościej wskazać jedno konto do zwrotu.',
    },
    {
      otazka: 'Czy muszę wręczyć wypowiedzenie wszystkim wspólnym najemcom?',
      odpoved: 'Tak. Najem jest jeden, więc wypowiedzenie musi zostać doręczone każdemu z nich. Jeśli jednemu nie zostanie doręczone, wypowiedzenie jest nieważne — a trzymiesięczny termin liczy się od nowa dopiero po prawidłowym doręczeniu wszystkim.',
    },
    {
      otazka: 'Czy wspólny najem jest korzystniejszy niż jeden najemca i podnajemcy?',
      odpoved: 'Dla ciebie z reguły tak: masz stosunek umowny z każdym, kto w mieszkaniu mieszka, i każdy z nich odpowiada za to, z czego korzysta. Przy jednym najemcy z podnajemcami masz stosunek tylko z nim i wszystko załatwiasz przez niego.',
    },
  ],
  zdroje: ['§ 2270 i § 2271 kodeksu cywilnego', '§ 745 i § 2272 kodeksu cywilnego'],
}

export default function SpolecnyNajem() {
  return (
    <>
      <Perex>
        Wspólny najem (společný nájem) wygląda jak zabezpieczenie — gdy jeden nie zapłaci, dopłacą pozostali. Tyle że
        z ustawy samo z siebie to nie wynika. Musisz to uzgodnić, a większość umów tego nie reguluje.
      </Perex>

      <Shrnuti>
        <li>Wspólny najem powstaje, gdy umowę podpisze kilka osób.</li>
        <li>Zobowiązanie solidarne nie wynika z ustawy — musi być w umowie.</li>
        <li>Jeden najemca może odejść tylko za porozumieniem, a nie sam.</li>
        <li>Wypowiedzenie musi dostać każdy z nich, inaczej jest nieważne.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">Co oznacza wspólny najem</H2>
      <P>
        Zgodnie z <Zakon>§ 2270</Zakon> wspólnymi najemcami stają się wszyscy, którzy zawrą umowę najmu
        z wynajmującym. To samo dotyczy tego, kto później za zgodą stron do umowy
        przystąpi. <Zakon>§ 2271</Zakon> dodaje, że wspólni najemcy mają te same prawa
        i obowiązki i że odpowiednio stosuje się przepisy o spółce.
      </P>
      <P>
        Istotne jest to, co z tego <strong>nie wynika</strong>: że każdy z nich byłby ci winien cały
        czynsz. Z odpowiedniego stosowania przepisów o spółce wywodzi się raczej, że partycypują
        w równych częściach. Gdy więc trzech studentów płaci 21 000 CZK i jeden przestanie przysyłać swoje
        7 000 CZK, nie masz bez dodatkowych postanowień prawa żądać od pozostałych dwóch, by to dopłacili.
      </P>
      <Ramecek druh="pozor">
        <p>
          To najczęstszy błąd przy mieszkaniach studenckich. Wynajmujący myśli, że ma trzech dłużników
          na całą kwotę, a w rzeczywistości ma trzech dłużników na jedną trzecią. Naprawić to można jednym
          zdaniem w umowie — zob. ostatni rozdział.
        </p>
      </Ramecek>

      <H2 id="dluh">Kto ci jest winien, gdy jeden nie zapłaci</H2>
      <Tabulka
        hlavicka={['', 'Bez postanowienia w umowie', 'Ze zobowiązaniem solidarnym']}
        radky={[
          ['Od kogo dochodzisz', 'od każdego jego udziału', 'od dowolnego z nich całej zaległej kwoty'],
          ['Gdy jeden zniknie', 'jego udziału dochodzisz od niego', 'dopłacą pozostali, ty nie rozstrzygasz kto'],
          ['Rozliczenie między najemcami', 'nie dotyczy cię', 'nie dotyczy cię'],
          ['Kaucja', 'pokrywa dług wszystkich razem', 'pokrywa dług wszystkich razem'],
        ]}
      />
      <P>
        Różnica praktyczna jest ogromna i ujawnia się dokładnie w chwili, gdy z jednym z najemców
        nie można się już skontaktować. Postępowanie przy długu opisuje
        artykuł <OdkazClanek slug="neplatici-najemnik">o najemcy, który nie płaci</OdkazClanek> —
        przy wspólnym najmie tylko sprawdź dwa razy, do kogo dokładnie wysyłasz wezwanie.
      </P>

      <H2 id="odchod">Jeden z najemców chce odejść</H2>
      <P>
        Z tym mierzy się prawie każde wspólne mieszkanie. A ustawa nie ma na to odpowiedzi — najem jest jeden
        i nie da się z niego „wypisać”.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Porozumienie wszystkich stron.</strong> Jedyna czysta droga. Aneks, w którym odchodzący
          najemca występuje z umowy, a pozostali kontynuują najem, podpisany przez ciebie i wszystkich.
          Co ma zawierać aneks, omawia <OdkazClanek slug="dodatek-ke-smlouve">artykuł o aneksach</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Przystąpienie następcy.</strong> Nowy współlokator staje się wspólnym najemcą,
          jeśli wszyscy się zgodzą. To ten sam aneks, tylko o jeden podpis dłuższy. Pamiętaj,
          że nowego najemcę masz <OdkazClanek slug="provereni-najemnika">sprawdzić</OdkazClanek> tak samo
          jak pierwszego — to nie formalność.
        </Polozka>
        <Polozka>
          <strong>Nic nie podpiszesz.</strong> Wtedy odchodzący najemca pozostaje najemcą ze wszystkim, co się z tym wiąże:
          nadal ciąży na nim obowiązek płacenia i nadal ma prawo korzystać z mieszkania. Bywa to nieprzyjemne dla wszystkich
          i zwykle kończy się wypowiedzeniem całego najmu.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Trzech najemców, umowa na dwa lata. Po roku jeden wyjeżdża na Erasmusa i chce wyjść z umowy.
          Dobrze: aneks, w którym on występuje, wstępuje czwarty, a wszyscy czterej plus ty go
          podpisujecie. Źle: odchodzący wysyła ci e-mail „od września już tam nie mieszkam”. Tym nic
          się nie dzieje — dalej jest najemcą i dalej ciążą na nim obowiązki z umowy.
        </p>
      </Ramecek>

      <H2 id="vypoved">Wypowiedzenie przy wspólnym najmie</H2>
      <P>
        Najem jest jeden, więc wypowiedzenie dotyczy wszystkich. Wynikają z tego dwie rzeczy, na których upadają
        wypowiedzenia w sądzie:
      </P>
      <Seznam>
        <Polozka>
          <strong>Doręczyć musisz każdemu.</strong> Nie wystarczy wrzucić jednej koperty do skrzynki mieszkania.
          Każdy wspólny najemca musi dostać wypowiedzenie — a ty musisz umieć to udowodnić.
          Jeśli nie doręczysz jednemu, wypowiedzenie nie wywoła w ogóle skutków.
        </Polozka>
        <Polozka>
          <strong>Wezwanie do usunięcia naruszenia też każdemu.</strong> Przy wypowiedzeniu z powodu naruszenia obowiązku
          wcześniejsze pisemne wezwanie jest warunkiem. Dotyczy go to samo.
          Szczegóły w artykule <OdkazClanek slug="vypoved-z-najmu">o wypowiedzeniu najmu</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Okres wypowiedzenia również tu wynosi trzy miesiące i biegnie od pierwszego dnia miesiąca następującego po doręczeniu
        — po doręczeniu <strong>ostatniemu</strong> z najemców.
      </P>

      <H2 id="manzele">Małżonkowie to szczególny przypadek</H2>
      <P>
        U małżonków wspólny najem jest uregulowany gdzie indziej. Jeśli umowę najmu zawrze jeden z małżonków
        w trakcie trwania małżeństwa, zgodnie z <Zakon>§ 745</Zakon> powstaje wspólne prawo najmu obojga —
        nawet jeśli umowę podpisał tylko jeden.
      </P>
      <P>
        Dla ciebie oznacza to, że drugi małżonek jest najemcą, nawet jeśli nigdy go nie widziałeś: wypowiedzenie
        i wezwania musisz doręczyć obojgu. Małżonkowie mogą uzgodnić inaczej, ale takie porozumienie musisz mieć
        udokumentowane, w przeciwnym razie zakładaj, że najemców jest dwoje.
      </P>

      <H2 id="smlouva">Co uzgodnić z góry</H2>
      <P>
        Wspólny najem jest dla ciebie lepszy niż jeden najemca z podnajemcami — masz stosunek z każdym,
        kto w mieszkaniu mieszka. Wszystko zależy jednak od trzech zdań w umowie.
      </P>
      <Ramecek druh="vzor">
        <p>
          „Najemcy są zobowiązani solidarnie; wynajmujący jest uprawniony żądać spełnienia
          całego długu od któregokolwiek z nich. Zmiana w osobach najemców, w tym przystąpienie kolejnego
          najemcy i wystąpienie któregoś z nich, jest możliwa wyłącznie pisemnym aneksem podpisanym przez wszystkie
          strony umowy. Kaucja zostanie po zakończeniu najmu zwrócona na konto nr … bez względu na to,
          kto ją wpłacił.”
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>Zobowiązanie solidarne</strong> jest najważniejsze. Bez niego dochodzisz od każdego tylko
          jego udziału.
        </Polozka>
        <Polozka>
          <strong>Zmiana tylko aneksem</strong> daje ci narzędzie, by nowego współlokatora sprawdzić,
          zanim stanie się najemcą.
        </Polozka>
        <Polozka>
          <strong>Jedno konto do zwrotu kaucji.</strong> Inaczej na koniec najmu rozstrzygasz spór,
          który cię nie dotyczy. Jak zwraca się kaucję i co wolno z niej potrącić, omawia
          artykuł <OdkazClanek slug="jistota-kauce">o kaucji</OdkazClanek>; odsetki, które do niej
          na koniec najmu dojdą, obliczy <OdkazKalkulacka slug="urok-z-kauce">kalkulator
          odsetek od kaucji</OdkazKalkulacka>.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          W Housio prowadzisz przy jednej umowie wszystkich najemców i ich kontakty, więc przy wezwaniu czy
          wypowiedzeniu wiesz, komu wszystkiemu trzeba doręczyć. Płatności i kaucja pozostają przy umowie, a nie przy jednym
          człowieku — a gdy skład współlokatorów się zmieni, historię wciąż da się odnaleźć.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 października 2026" zdroje={META.zdroje} />
    </>
  )
}
