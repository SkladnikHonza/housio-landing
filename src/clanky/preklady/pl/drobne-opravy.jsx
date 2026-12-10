import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'drobne-opravy',
  nadpis: 'Drobne naprawy w najmie w Czechach od 2026 roku: nowe limity i co płaci najemca',
  perex: 'Od stycznia 2026 roku najemca płaci za drobne naprawy do 1 500 CZK, a rocznie najwyżej 150 CZK za metr kwadratowy mieszkania. Co liczy się jako drobna naprawa, jak pilnować rocznego limitu i kiedy płacisz już ty.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'zmena', nadpis: 'Co zmieniło się od 1 stycznia 2026 roku' },
    { id: 'udrzba', nadpis: 'Bieżąca konserwacja: zawsze najemca' },
    { id: 'vycet', nadpis: 'Drobne naprawy według wykazu' },
    { id: 'castka', nadpis: 'Drobne naprawy według kwoty' },
    { id: 'strop', nadpis: 'Roczny limit i jak go liczyć' },
    { id: 'smlouva', nadpis: 'Co z tym zrobić w umowie' },
    { id: 'pronajimatel', nadpis: 'Co zostaje po twojej stronie' },
  ],
  faq: [
    {
      otazka: 'Jaki jest od 2026 roku limit drobnej naprawy?',
      odpoved: 'Naprawa, której rozporządzenie wyraźnie nie wymienia, jest drobna, gdy jej koszt nie przekracza 1 500 CZK. Do 2025 roku było to 1 000 CZK. Powiązane naprawy tej samej rzeczy, które następują po sobie w czasie, się sumuje.',
    },
    {
      otazka: 'Jaki jest roczny limit drobnych napraw na mieszkanie?',
      odpoved: 'Najwyżej 150 CZK za metr kwadratowy powierzchni podłogi za rok kalendarzowy, wcześniej 100 CZK. Przy mieszkaniu o powierzchni 60 m² to 9 000 CZK rocznie. To, co jest powyżej limitu, nie jest już drobną naprawą i płaci za to wynajmujący.',
    },
    {
      otazka: 'Czy najemca płaci też za dojazd fachowca?',
      odpoved: 'Tak. Koszty dojazdu nie wliczają się do limitu i najemca płaci je dodatkowo. Od 2026 roku rozporządzenie mówi to wyraźnie także w odniesieniu do rocznego limitu.',
    },
    {
      otazka: 'Czy nowe limity obowiązują też dla umów zawartych przed 2026 rokiem?',
      odpoved: 'Jeśli umowa odwołuje się do rozporządzenia rządu, nowe limity obowiązują automatycznie. Jeśli jest w niej wpisana stała kwota, np. „drobne naprawy do 1 000 CZK”, jest sporne, czy nadal obowiązuje ta kwota. Nowelizacja nie ma przepisów przejściowych, dlatego warto to wyjaśnić aneksem.',
    },
    {
      otazka: 'Kto płaci za naprawę grzejnika lub instalacji grzewczej?',
      odpoved: 'Wynajmujący. Rozporządzenie wyraźnie wyłącza naprawy grzejników i instalacji centralnego ogrzewania z drobnych napraw, więc najemca ich nie płaci bez względu na kwotę.',
    },
  ],
  zdroje: [
    '§ 2257 kodeksu cywilnego',
    'rozporządzenie rządu nr 308/2015 Sb., w brzmieniu rozporządzenia nr 493/2025 Sb. (obowiązujące od 1.01.2026)',
  ],
}

export default function DrobneOpravy() {
  return (
    <>
      <Perex>
        Cieknie bateria, nie działa gniazdko, zepsuła się klamka. Kto za to zapłaci? Przy najmie mieszkania nie rozstrzyga tego
        umowa przy kawie, tylko rozporządzenie rządu — a to od 1 stycznia 2026 roku po raz pierwszy od dziesięciu lat
        się zmieniło. Limity wzrosły o połowę, a kto ma w umowie wpisane stare kwoty, powinien się zainteresować.
      </Perex>

      <Shrnuti>
        <li>Drobną naprawą (drobná oprava) jest od 2026 roku każda naprawa do 1 500 CZK, a do tego naprawy wymienione w wykazie bez względu na cenę.</li>
        <li>Rocznie najemca płaci za drobne naprawy najwyżej do 150 CZK za m² mieszkania. Ponad to płacisz ty.</li>
        <li>Dojazd fachowca najemca płaci dodatkowo i nie wlicza się on do limitu.</li>
        <li>W umowie odwołuj się do rozporządzenia w obowiązującym brzmieniu, a nie do stałej kwoty.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="zmena">Co zmieniło się od 1 stycznia 2026 roku</H2>
      <Tabulka
        hlavicka={['', 'Do końca 2025 roku', 'Od 1 stycznia 2026 roku']}
        radky={[
          ['Limit jednej naprawy', '1 000 CZK', '1 500 CZK'],
          ['Roczny limit na mieszkanie', '100 CZK/m²', '150 CZK/m²'],
          ['Mieszkanie 50 m² — roczny limit', '5 000 CZK', '7 500 CZK'],
          ['Dojazd fachowca', 'najemca, poza limitem', 'najemca, poza limitem (nowo wyraźnie także przy limicie rocznym)'],
        ]}
      />
      <P>
        Nowelizacja ma numer 493/2025 Sb. i zmienia pierwotne rozporządzenie nr 308/2015 Sb. Wykaz drobnych napraw
        pozostał taki sam. Zmieniły się tylko kwoty i kilka sformułowań. Przepisów przejściowych nowelizacja nie ma,
        nowe limity obowiązują więc od stycznia dla wszystkich napraw.
      </P>

      <H2 id="udrzba">Bieżąca konserwacja: zawsze najemca</H2>
      <P>
        Zanim przejdziesz do napraw, pamiętaj, że bieżącą konserwację (běžná údržba) najemca płaci zawsze i bez limitu.
        Należy do niej malowanie, naprawa tynków, tapetowanie, czyszczenie podłóg i okładzin, przetykanie
        zatkanych odpływów aż do pionów, kontrola czujnika dymu wraz z wymianą baterii
        czy regularne czyszczenie kuchenki, okapu lub kotła.
      </P>
      <Ramecek druh="priklad">
        <p>
          Najemca wyprowadza się po czterech latach, a ściany są przybrudzone. Malowanie to bieżąca konserwacja,
          ale przybrudzona farba po latach jest zarazem <OdkazHeslo slug="bezne-opotrebeni">zwykłym
          zużyciem</OdkazHeslo>, którego nie możesz potrącić z kaucji. Potrącić można dopiero uszkodzenia ponad
          zwykłe użytkowanie: dziury po dziesiątkach kołków, bazgroły, pleśń z zaniedbanego wietrzenia.
        </p>
      </Ramecek>

      <H2 id="vycet">Drobne naprawy według wykazu</H2>
      <P>
        Te naprawy najemca płaci <strong>bez względu na to, ile kosztują</strong>. Muszą się jednak
        zmieścić w rocznym limicie. Wykaz jest w § 4 rozporządzenia, w skrócie:
      </P>
      <Seznam>
        <Polozka><strong>Podłogi:</strong> naprawy wierzchnich warstw i wykładzin, wymiana progów i listew.</Polozka>
        <Polozka><strong>Drzwi i okna:</strong> poszczególne części, okucia, klamki, zamki wraz z elektronicznym otwieraniem, rolety i żaluzje wewnątrz mieszkania.</Polozka>
        <Polozka><strong>Elektryka:</strong> włączniki, gniazdka, bezpieczniki, dzwonki, domofony, gniazda danych i TV, żarówki i źródła światła.</Polozka>
        <Polozka><strong>Woda i gaz:</strong> zawory odcinające i armatura (poza głównym zaworem mieszkania), syfony, separatory tłuszczu.</Polozka>
        <Polozka><strong>Liczniki:</strong> naprawy i legalizacja mieszkaniowych wodomierzy i podzielników ciepła, czujników dymu i termostatów.</Polozka>
        <Polozka><strong>Kuchnia i łazienka:</strong> baterie, prysznice, podgrzewacze wody, umywalki, wanny, zlewy, spłuczki, kuchenki, piekarniki, okapy, zabudowa kuchenna i szafy wnękowe.</Polozka>
        <Polozka><strong>Ogrzewanie w mieszkaniu:</strong> piece, kotły etażowe, czopuchy, armatura regulacyjna i termostaty ogrzewania etażowego.</Polozka>
        <Polozka><strong>Drobne części</strong> wszystkich rzeczy z dwóch ostatnich punktów.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Grzejniki i instalacja centralnego ogrzewania nie są drobną naprawą</strong>, nawet jeśli
          kosztują kilkaset koron. Płaci za nie zawsze wynajmujący, ewentualnie wspólnota mieszkaniowa (SVJ).
        </p>
      </Ramecek>

      <H2 id="castka">Drobne naprawy według kwoty</H2>
      <P>
        Wszystko, czego nie ma w wykazie, jest drobną naprawą wtedy, gdy koszt nie przekracza 1 500 CZK.
        Uważaj na dwie zasady:
      </P>
      <Seznam>
        <Polozka>
          <strong>Powiązane naprawy się sumuje.</strong> Gdy ta sama rzecz jest naprawiana kilka razy z rzędu,
          a naprawy są ze sobą powiązane, decyduje ich suma. Nie da się więc podzielić naprawy za 2 400 CZK
          na dwie faktury po 1 200 CZK.
        </Polozka>
        <Polozka>
          <strong>Dojazdu się nie wlicza.</strong> Naprawa za 1 400 CZK plus 500 CZK za dojazd to nadal
          drobna naprawa. Dojazd najemca zapłaci dodatkowo.
        </Polozka>
      </Seznam>
      <H3>Przykład</H3>
      <Ramecek druh="priklad">
        <p>
          Zmywarka w mieszkaniu o powierzchni 55 m² przestaje pompować. Zmywarki nie ma w wykazie z § 4, decyduje więc kwota.
          Wymiana pompy kosztuje 1 300 CZK, a dojazd 450 CZK. To drobna naprawa i najemca zapłaci
          1 750 CZK. Gdyby naprawa kosztowała 1 900 CZK, płacisz za nią w całości ty. Nie dzieli się jej na 1 500 CZK dla
          najemcy i resztę dla ciebie.
        </p>
      </Ramecek>

      <H2 id="strop">Roczny limit i jak go liczyć</H2>
      <P>
        Suma wszystkich drobnych napraw za rok kalendarzowy nie może przekroczyć 150 CZK za metr kwadratowy
        powierzchni podłogi. To, co jest powyżej limitu, nie jest już drobną naprawą i płaci za to wynajmujący.
      </P>
      <Zakon>
        Do powierzchni podłogi wlicza się mieszkanie i pomieszczenia, z których korzysta wyłącznie najemca, np. piwnicę.
        Piwnice, które nie są pomieszczeniem, oraz balkony, loggie i tarasy wlicza się tylko w połowie.
      </Zakon>
      <Tabulka
        hlavicka={['Mieszkanie', 'Powierzchnia do wliczenia', 'Roczny limit 2026']}
        radky={[
          ['kawalerka z aneksem (1+kk), 30 m²', '30 m²', '4 500 CZK'],
          ['2 pokoje z kuchnią (2+1), 55 m² + balkon 6 m²', '58 m²', '8 700 CZK'],
          ['3 pokoje z kuchnią (3+1), 75 m² + piwnica 4 m² (nie jest pomieszczeniem)', '77 m²', '11 550 CZK'],
        ]}
      />
      <P>
        W praktyce limit przekracza się rzadko. Gdy jednak najemca zgłasza trzecią naprawę w roku, warto
        mieć pod ręką, ile już w tym roku zapłacił. Inaczej skończysz w sporze, w którym żadna ze stron nie ma liczb.
      </P>

      <H2 id="smlouva">Co z tym zrobić w umowie</H2>
      <Seznam>
        <Polozka>
          <strong>Odwołuj się do rozporządzenia „w obowiązującym brzmieniu”.</strong> Limity same przesuną się wtedy
          z każdą nowelizacją i nie musisz zmieniać umowy.
        </Polozka>
        <Polozka>
          <strong>Stała kwota w starej umowie to ryzyko.</strong> Gdy masz wpisane „drobne naprawy
          do 1 000 CZK”, jest sporne, czy nie obowiązuje nadal ta kwota. Nowelizacja tego nie rozstrzyga. Bezpieczniejszy jest
          <OdkazClanek slug="dodatek-ke-smlouve"> aneks</OdkazClanek> z odwołaniem do rozporządzenia.
        </Polozka>
        <Polozka>
          <strong>Na najemcę nie przeniesiesz więcej, niż pozwala ustawa.</strong> Postanowienie, że najemca
          płaci za wszystkie naprawy do 5 000 CZK, działa na jego niekorzyść i nie ma zastosowania.
        </Polozka>
        <Polozka>
          <strong>Uzgodnij, jak zgłasza się naprawy.</strong> Najemca ma obowiązek zgłosić wadę bez
          zbędnej zwłoki. Umowa może określić, gdzie i jak, np. e-mailem ze zdjęciem.
        </Polozka>
      </Seznam>
      <P>
        Pełna lista tego, co powinno znaleźć się w umowie, jest w artykule
        o <OdkazClanek slug="najemni-smlouva">umowie najmu</OdkazClanek>.
      </P>

      <H2 id="pronajimatel">Co zostaje po twojej stronie</H2>
      <Seznam>
        <Polozka>naprawy powyżej 1 500 CZK, których nie ma w wykazie,</Polozka>
        <Polozka>wszystko powyżej rocznego limitu,</Polozka>
        <Polozka>grzejniki i instalacja centralnego ogrzewania,</Polozka>
        <Polozka>wymiany rzeczy u kresu żywotności, np. starego bojlera czy lodówki,</Polozka>
        <Polozka>
          <OdkazClanek slug="povinne-revize">obowiązkowe przeglądy</OdkazClanek> instalacji gazowej, elektrycznej
          i przewodów spalinowych.
        </Polozka>
      </Seznam>
      <P>
        Naprawy, które płacisz ty, są przy najmie kosztem uzyskania przychodu, jeśli rozliczasz rzeczywiste
        wydatki. Dlatego zachowuj faktury. Więcej w artykule
        o <OdkazClanek slug="dane-z-pronajmu">podatkach od najmu</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          W Housio zapisujesz przy każdym mieszkaniu wydatki, w tym naprawy z fakturą. Na koniec roku widzisz,
          co szło na twój koszt, a co na koszt najemcy, a materiały do zeznania podatkowego wygenerujesz jednym eksportem.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 grudnia 2026" zdroje={META.zdroje} />
    </>
  )
}
