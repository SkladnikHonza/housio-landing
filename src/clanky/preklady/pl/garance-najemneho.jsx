import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'garance-najemneho',
  nadpis: 'Państwowa gwarancja czynszu w Czechach: czy warto wynająć przez punkt mieszkaniowy?',
  perex: 'Od 2026 roku obowiązuje ustawa o wsparciu mieszkalnictwa, a wraz z nią mieszkanie z gwarancją: upoważniony dostawca poręcza ci za czynsz, usługi i szkody, gdy wynajmiesz gospodarstwu domowemu w potrzebie mieszkaniowej. Jak to naprawdę działa, ile pokrywa poręczenie, jakie ma haczyki i jak zacząć.',
  tema: 'najemne',
  datum: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'co-to-je', nadpis: 'Czym jest mieszkanie z gwarancją' },
    { id: 'kdo-ruci', nadpis: 'Kto ci poręcza: nie punkt kontaktowy, lecz dostawca' },
    { id: 'rozsah', nadpis: 'Co pokrywa poręczenie i ile' },
    { id: 'podminky', nadpis: 'Warunki: limit czynszu i długość umów' },
    { id: 'postup', nadpis: 'Krok po kroku' },
    { id: 'plusy-minusy', nadpis: 'Plusy i minusy dla małego wynajmującego' },
  ],
  faq: [
    {
      otazka: 'Czy za czynsz poręcza mi bezpośrednio państwo?',
      odpoved: 'Nie bezpośrednio. Poręcza ci upoważniony dostawca, z którym zawrzesz umowę o współpracy. Może to być gmina, dostawca usług społecznych albo firma pośrednictwa nieruchomości lub zarządzająca z upoważnieniem od kraju. Państwo finansuje dostawców dotacjami przez kraj.',
    },
    {
      otazka: 'Ile pokryje poręczenie?',
      odpoved: 'Ustawa określa minimum: łącznie co najmniej dwukrotność najwyższego dopuszczalnego czynszu obowiązującego w dniu podpisania umowy o współpracy. Więcej możecie uzgodnić z dostawcą. Poręczenie pokrywa tylko tę część długu, której nie pokryje kaucja lub ubezpieczenie.',
    },
    {
      otazka: 'Czy mogę żądać za mieszkanie czynszu rynkowego?',
      odpoved: 'Tylko do najwyższego dopuszczalnego czynszu. Wylicza go ministerstwo rozwoju regionalnego z cen ofertowych lub z mapy cen najmu co najmniej raz w roku i publikuje na swojej stronie. W pierwszym roku najmu czynszu podnieść nie możesz, a przez czas trwania umowy o współpracy nie może on przekroczyć limitu.',
    },
    {
      otazka: 'Na jak długo się zobowiązuję?',
      odpoved: 'Przy mieszkaniu z poręczeniem umowę o współpracy zawiera się na co najmniej dwa lata lub na czas nieokreślony, a umowę najmu na czas określony co najmniej na rok. Przy mieszkaniu w podnajmie wynajmujesz mieszkanie dostawcy na czas określony co najmniej na dwa lata.',
    },
    {
      otazka: 'Co jeśli najemca nie zapłaci, a ja nie zgłoszę tego dostawcy?',
      odpoved: 'Umowa o współpracy musi cię zobowiązywać do zgłaszania zaległości w płatnościach i skarg najpóźniej w ciągu 15 dni. Jeśli nie zdążysz, poręczenie zmniejsza się o kwotę, z którą najemca zalegał. Pilnowanie płatności jest więc warunkiem, a nie zaleceniem.',
    },
    {
      otazka: 'Gdzie dowiem się, kto w moim powiecie zapewnia mieszkania z gwarancją?',
      odpoved: 'W punkcie kontaktowym ds. mieszkalnictwa, który od września 2026 roku działa w urzędzie każdej gminy o rozszerzonych kompetencjach, w Pradze w urzędach dzielnic. Upoważnienia dostawcom wydaje urząd kraju, więc informację ma także kraj.',
    },
  ],
  zdroje: [
    'ustawa nr 175/2025 Sb. o wsparciu mieszkalnictwa, w szczególności § 9 oraz § 41 do § 53',
    'ustawa nr 129/2026 Sb., nowelizacja ustawy o wsparciu mieszkalnictwa (obowiązująca od 1.09.2026)',
    'Ministerstwo Rozwoju Regionalnego (MMR): przewodnik krok po kroku „Bydlení s garancí”; strona „Zákon o podpoře bydlení” na mmr.gov.cz',
    '§ 2295 kodeksu cywilnego',
  ],
}

export default function GaranceNajemneho() {
  return (
    <>
      <Perex>
        „Państwo zagwarantuje ci czynsz.” Tak pisano o ustawie o wsparciu mieszkalnictwa od chwili, gdy powstał
        jej pierwszy projekt. Prawda jest nieco bardziej skomplikowana. Gwarancja istnieje, ale nie daje jej urząd
        i nie dostaniesz jej za każdego najemcę. Oto jak od 2026 roku działa mieszkanie z gwarancją,
        co z tego masz i kiedy się opłaca.
      </Perex>

      <Shrnuti>
        <li>Ustawa o wsparciu mieszkalnictwa (zákon o podpoře bydlení) nr 175/2025 Sb. obowiązuje od 1 stycznia 2026 roku, duża nowelizacja nr 129/2026 Sb. od 1 września 2026 roku.</li>
        <li>Poręczenia nie daje punkt kontaktowy, lecz upoważniony dostawca: gmina, usługa społeczna albo firma pośrednictwa nieruchomości lub zarządzająca.</li>
        <li>Poręczenie pokrywa czynsz, usługi, szkody i odszkodowanie za nieopróżnione mieszkanie, łącznie co najmniej dwukrotność najwyższego dopuszczalnego czynszu.</li>
        <li>Płacisz za to niższym czynszem (limit), dłuższym zobowiązaniem i obowiązkiem zgłaszania długów w ciągu 15 dni.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">Czym jest mieszkanie z gwarancją</H2>
      <P>
        Ustawa o wsparciu mieszkalnictwa wprowadza kilka „mieszkaniowych środków wsparcia” dla gospodarstw domowych
        w potrzebie mieszkaniowej (bytová nouze). Dwa z nich, które ministerstwo rozwoju regionalnego (MMR) łącznie
        nazywa <strong>mieszkaniem z gwarancją</strong> (bydlení s garancí), przewidują prywatne mieszkania:
      </P>
      <Tabulka
        hlavicka={['', 'Mieszkanie z poręczeniem', 'Mieszkanie w podnajmie']}
        radky={[
          ['Komu wynajmujesz', 'bezpośrednio gospodarstwu domowemu z ewidencji', 'dostawcy, który oddaje mieszkanie w podnajem gospodarstwu domowemu'],
          ['Twoje umowy', 'umowa o współpracy z dostawcą + umowa najmu z gospodarstwem domowym', 'umowa najmu z dostawcą'],
          ['Kto płaci ci czynsz', 'najemca bezpośrednio albo przez dostawcę (według uzgodnienia)', 'dostawca'],
          ['Minimalna długość', 'współpraca 2 lata, najem na czas określony co najmniej 1 rok', 'najem dostawcy na czas określony co najmniej 2 lata'],
          ['Zabezpieczenie dla ciebie', 'poręczenie dostawcy', 'najemcą jest dostawca, nie gospodarstwo domowe'],
        ]}
      />
      <P>
        Najemcą nie jest byle kto. Chodzi o gospodarstwo domowe, które ma w ewidencji wpisaną potrzebę mieszkaniowego
        środka wsparcia. Od września 2026 roku o wpisie decyduje Urząd Pracy (Úřad práce ČR), a poprzedza go
        doradztwo w punkcie kontaktowym ds. mieszkalnictwa. Do gospodarstwa domowego często należy też asystencja
        mieszkaniowa: pracownik socjalny, który długofalowo pomaga mu utrzymać mieszkanie.
      </P>

      <H2 id="kdo-ruci">Kto ci poręcza: nie punkt kontaktowy, lecz dostawca</H2>
      <P>
        Tu myli się najwięcej rzeczy. <strong>Punkt kontaktowy ds. mieszkalnictwa</strong> (kontaktní místo pro bydlení) to urząd
        gminy o rozszerzonych kompetencjach (od 1 września 2026 roku wszystkich, w Pradze 22 urzędy dzielnic). Doradza
        każdemu, kto ma problem z mieszkaniem, i koordynuje środki wsparcia. Sam jednak mieszkań
        nie prowadzi i czynszu ci nie gwarantuje.
      </P>
      <P>
        Poręcza ci <strong>dostawca</strong> (poskytovatel), czyli podmiot z upoważnieniem od urzędu kraju. Według
        ustawy może to być zarejestrowany dostawca usług społecznych, firma pośrednictwa nieruchomości lub zarządzająca
        z co najmniej trzyletnim doświadczeniem w branży, gmina, dzielnica miasta albo kraj. Upoważnienia o większym
        zakresie (od 11 mieszkań) mają gminy i kraje oraz doświadczeni dostawcy.
      </P>
      <P>
        Dostawca dostaje na to od kraju <strong>dotacje</strong> z pieniędzy państwowych i z nich
        pokrywa także zaległości i szkody. „Gwarancja od państwa” to więc gwarancja od dostawcy, którą państwo
        finansuje. Dla ciebie wynika z tego praktyczna rzecz: poręczenie jest tylko tak mocne jak dostawca,
        z którym podpisujesz.
      </P>
      <Ramecek druh="pozor">
        <p>
          Sam jako prywatny wynajmujący nie możesz się zgłosić do systemu. Mieszkanie do ewidencji mieszkań
          wpisuje dostawca, za twoją pisemną zgodą. Bez dostawcy w twoim powiecie żadnej
          gwarancji nie ma.
        </p>
      </Ramecek>

      <H2 id="rozsah">Co pokrywa poręczenie i ile</H2>
      <P>
        Umowa o współpracy zobowiązuje dostawcę do zapłacenia ci długów osoby objętej wsparciem
        (<Zakon>§ 42 ustawy o wsparciu mieszkalnictwa</Zakon>):
      </P>
      <Seznam>
        <Polozka><strong>czynszu,</strong></Polozka>
        <Polozka><strong>kosztów usług</strong> (zaliczki, niedopłata z rozliczenia),</Polozka>
        <Polozka>
          <strong>odszkodowania według § 2295 kodeksu cywilnego</strong>, czyli kwoty w wysokości czynszu
          za czas, gdy najemca po zakończeniu najmu nie oddał mieszkania,
        </Polozka>
        <Polozka><strong>szkody na mieszkaniu lub jego wyposażeniu.</strong></Polozka>
      </Seznam>
      <H3>Wysokość poręczenia</H3>
      <P>
        Ustawa określa tylko minimum: łącznie <strong>co najmniej dwukrotność najwyższego dopuszczalnego
        czynszu</strong> obowiązującego w dniu zawarcia umowy o współpracy. Więcej możesz z dostawcą
        uzgodnić, zależy to od jego warunków. Poręczenie obejmuje przy tym tylko tę część długu,
        której nie pokryje <OdkazClanek slug="jistota-kauce">kaucja</OdkazClanek> lub ubezpieczenie.
        Dostawca poręcza także za długi powstałe w czasie trwania umowy, gdy ta już się zakończyła.
      </P>
      <Ramecek druh="priklad">
        <p>
          Mieszkanie 50 m² w powiecie, gdzie najwyższy dopuszczalny czynsz wychodzi 260 CZK/m² (liczba jest tylko
          poglądowa, rzeczywistą publikuje MMR). Limit czynszu wynosi 13 000 CZK. Ustawowe minimum
          poręczenia to 26 000 CZK. Najemca przestaje płacić, dług za trzy miesiące wynosi 39 000 CZK, a ty masz
          kaucję 26 000 CZK. Najpierw zalicza się kaucję, pozostałe 13 000 CZK zapłaci dostawca.
        </p>
      </Ramecek>
      <H3>Uwaga na 15 dni</H3>
      <P>
        Gdy najemca płaci bezpośrednio tobie, umowa o współpracy musi cię zobowiązywać do zgłaszania
        dostawcy każdej zaległości w płatności i każdej skargi <strong>najpóźniej w ciągu 15
        dni</strong> (<Zakon>§ 43</Zakon>). Jeśli nie zdążysz, poręczenie zmniejsza się o kwotę, z którą
        najemca zalegał. W ciągu 15 dni musisz zgłosić także zmianę wysokości czynszu. Kto płatności
        sprawdza raz na kwartał, straci część gwarancji.
      </P>

      <H2 id="podminky">Warunki: limit czynszu i długość umów</H2>
      <H3>Najwyższy dopuszczalny czynsz</H3>
      <P>
        Czynsz przy podpisaniu umowy nie może przekroczyć <strong>najwyższego dopuszczalnego czynszu</strong>{' '}
        (<Zakon>§ 9</Zakon>). Oblicza się go jako powierzchnię podłogi mieszkania razy stawkę czynszu,
        którą ministerstwo rozwoju regionalnego ustala co najmniej raz w roku na podstawie cen ofertowych najmu
        lub mapy cen najmu ministerstwa finansów. Stawki są dla poszczególnych obwodów gmin
        o rozszerzonych kompetencjach i kategorii wielkości mieszkań, Praga ma jedną stawkę. Publikuje je
        MMR na swojej stronie.
      </P>
      <P>
        Limit ma się zbliżać do czynszu zwyczajowego w danym miejscu. Przy mieszkaniu, które jest na rynku ponadprzeciętne,
        dostaniesz jednak mniej, niż dostałbyś na wolnym rynku. Porównaj to z tym, co pokazuje
        artykuł o <OdkazClanek slug="vyse-najemneho">wysokości czynszu</OdkazClanek>.
      </P>
      <H3>Podwyższanie czynszu</H3>
      <Seznam>
        <Polozka>w <strong>pierwszym roku najmu</strong> czynszu podnieść nie możesz,</Polozka>
        <Polozka>przez cały czas trwania umowy o współpracy czynsz nie może przekroczyć najwyższego dopuszczalnego czynszu,</Polozka>
        <Polozka>
          poza tym obowiązują zwykłe zasady <OdkazClanek slug="zvyseni-najmu">podwyższania czynszu</OdkazClanek> według
          kodeksu cywilnego.
        </Polozka>
      </Seznam>
      <H3>Mieszkanie i długość umów</H3>
      <Seznam>
        <Polozka>mieszkanie musi spełniać podstawowe standardy funkcjonalne i przejść kontrolę na miejscu,</Polozka>
        <Polozka>nie możesz mieć zaległości na funduszu remontowym i usługach wobec wspólnoty właścicieli (SVJ) lub zarządcy budynku,</Polozka>
        <Polozka>położenie mieszkania nie może pogłębiać wykluczenia społecznego w danej okolicy,</Polozka>
        <Polozka>
          umowa o współpracy co najmniej na 2 lata lub na czas nieokreślony, najem
          na <OdkazHeslo slug="doba-urcita">czas określony</OdkazHeslo> co najmniej na 1 rok,
        </Polozka>
        <Polozka>przy mieszkaniu w podnajmie najem dostawcy na czas określony co najmniej na 2 lata.</Polozka>
      </Seznam>

      <H2 id="postup">Krok po kroku</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Dowiedz się, kto w twoim powiecie zapewnia mieszkania z gwarancją.</strong> Zapytaj w
          punkcie kontaktowym ds. mieszkalnictwa w urzędzie gminy o rozszerzonych kompetencjach albo w urzędzie
          kraju, który wydaje upoważnienia.
        </Polozka>
        <Polozka>
          <strong>Uzgodnij warunki.</strong> Mieszkanie z poręczeniem czy mieszkanie w podnajmie? Jaka wysokość
          poręczenia, kto zapewnia naprawy, czy najemca płaci bezpośrednio tobie, czy przez dostawcę? To
          wszystko ma regulować umowa o współpracy.
        </Polozka>
        <Polozka>
          <strong>Wpis mieszkania do ewidencji.</strong> Składa go dostawca z twoją pisemną zgodą,
          zdjęciami i danymi o mieszkaniu. Przedstawiasz zaświadczenie o braku zaległości wobec wspólnoty. Następuje kontrola dokumentów i mieszkania
          na miejscu. Mieszkanie w tym momencie nie musi być puste.
        </Polozka>
        <Polozka>
          <strong>Wybór gospodarstwa domowego.</strong> Dostawca bezpłatnie znajdzie ci najemcę
          z ewidencji, we współpracy z punktem kontaktowym i asystencją.
        </Polozka>
        <Polozka>
          <strong>Podpisanie umów.</strong> Umowa o współpracy z dostawcą i umowa najmu
          z gospodarstwem domowym, albo przy mieszkaniu w podnajmie umowa najmu z dostawcą. Przejrzyj
          też zwykłe elementy <OdkazClanek slug="najemni-smlouva">umowy najmu</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Najem trwa.</strong> Pilnujesz płatności i w ciągu 15 dni zgłaszasz zaległości i skargi.
          Dostawca w ciągu 15 dni informuje cię o problemach, o których dowie się inaczej, a o załatwieniu
          skarg w ciągu 5 dni roboczych.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          System jest nowy. Dostawcy ubiegają się o upoważnienia od stycznia 2026 roku, a samo ministerstwo zakładało,
          że pierwsze gospodarstwa domowe wprowadzą się do mieszkań najwcześniej we wrześniu 2026 roku. W wielu powiatach
          dostawca dopiero zaczyna albo jeszcze go nie ma. Konkretne warunki, które poza ustawą
          różnią się w zależności od dostawcy, każ sobie potwierdzić na piśmie.
        </p>
      </Ramecek>

      <H2 id="plusy-minusy">Plusy i minusy dla małego wynajmującego</H2>
      <Tabulka
        hlavicka={['Co zyskujesz', 'Co dajesz w zamian']}
        radky={[
          ['poręczenie za czynsz, usługi, szkody i nieopróżnione mieszkanie', 'czynsz najwyżej do limitu, pierwszy rok bez podwyżki'],
          ['najemcę bezpłatnie znajdzie ci dostawca', 'najemcy nie wybierasz całkiem swobodnie, chodzi o gospodarstwo domowe w potrzebie mieszkaniowej'],
          ['asystencja, która rozwiązuje problemy z gospodarstwem domowym, zanim urosną do długu', 'zobowiązanie co najmniej na 1 do 2 lat'],
          ['przy mieszkaniu w podnajmie masz do czynienia tylko z dostawcą', 'obowiązek zgłaszania zaległości i skarg w ciągu 15 dni, inaczej poręczenie się zmniejsza'],
          ['stabilny najem bez szukania nowych najemców', 'poręczenie ma limit, przy dużej szkodzie może nie wystarczyć'],
        ]}
      />
      <H3>Kiedy to ma sens</H3>
      <Seznam>
        <Polozka>mieszkanie jest raczej przeciętne, a czynsz rynkowy niewiele różni się od limitu,</Polozka>
        <Polozka>stoi puste albo często zmieniają się w nim najemcy,</Polozka>
        <Polozka>chcesz stabilnego najmu na lata i nie przeszkadza ci współpraca z pracownikiem socjalnym,</Polozka>
        <Polozka>w powiecie działa dostawca, któremu ufasz.</Polozka>
      </Seznam>
      <H3>Kiedy raczej nie</H3>
      <Seznam>
        <Polozka>mieszkanie o podwyższonym standardzie, przy którym limit wyraźnie obniży czynsz,</Polozka>
        <Polozka>mieszkanie, którego w ciągu dwóch lat będziesz potrzebować dla siebie lub na sprzedaż,</Polozka>
        <Polozka>nie masz możliwości pilnować płatności i zgłaszać długów na czas.</Polozka>
      </Seznam>
      <P>
        Jakkolwiek się zdecydujesz, podstawa pozostaje ta sama: <OdkazClanek slug="provereni-najemnika">sprawdzić
        najemcę</OdkazClanek>, mieć rozsądną kaucję i wiedzieć,
        co robić, gdy <OdkazClanek slug="neplatici-najemnik">najemca nie płaci</OdkazClanek>.
        Gwarancja zmniejsza ryzyko, ale nie przejmuje za ciebie zarządzania mieszkaniem.
      </P>

      <Ramecek druh="housio">
        <p>
          Termin 15 dni na zgłoszenie długu to dokładnie miejsce, gdzie gwarancja przepada. Housio prowadzi ci
          przy każdym najmie naliczenie płatności i historię długu miesiąc po miesiącu, a w płatnych planach powiadomi cię e-mailem, gdy czynsz nie wpłynie. Do zgłoszenia dostawcy masz wtedy liczby pod ręką.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 grudnia 2026" zdroje={META.zdroje} />
    </>
  )
}
