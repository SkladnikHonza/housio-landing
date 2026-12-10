import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'kratkodoby-pronajem',
  nadpis: 'Wynajem krótkoterminowy i Airbnb w Czechach: jakie obowiązki musisz spełnić',
  perex: 'Dlaczego wynajem krótkoterminowy opodatkowuje się inaczej niż zwykły najem, co oznacza opłata pobytowa, kiedy stajesz się osobą zidentyfikowaną do VAT i jaką ewidencję musisz prowadzić.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 10,
  sekce: [
    { id: 'rozdil', nadpis: 'Najem czy usługa zakwaterowania' },
    { id: 'zivnost', nadpis: 'Uprawnienie do działalności gospodarczej' },
    { id: 'dane', nadpis: 'Podatki i składki' },
    { id: 'dph', nadpis: 'VAT i osoba zidentyfikowana' },
    { id: 'poplatek', nadpis: 'Opłata pobytowa' },
    { id: 'evidence', nadpis: 'Ewidencja gości i cudzoziemcy' },
    { id: 'dum', nadpis: 'Wspólnota właścicieli i sąsiedzi' },
    { id: 'vyplati', nadpis: 'Czy to się opłaca w porównaniu z najmem długoterminowym?' },
  ],
  faq: [
    {
      otazka: 'Czy mogę opodatkować przychody z Airbnb według § 9 jak najem?',
      odpoved: 'Z reguły nie. Gdy tylko do zakwaterowania świadczysz usługi takie jak sprzątanie, wymiana pościeli czy przekazywanie kluczy gościom, chodzi o usługę zakwaterowania według § 7, czyli o przychód z samodzielnej działalności ze wszystkim, co się z tym wiąże.',
    },
    {
      otazka: 'Ile wynosi opłata pobytowa?',
      odpoved: 'Górna granica stawki to 50 CZK za osobę i rozpoczęty dzień pobytu, z wyjątkiem dnia przyjazdu. Konkretną stawkę ustala gmina uchwałą, więc w każdym mieście może być inna — a opłata nie jest twoim przychodem, tylko ją pobierasz i odprowadzasz.',
    },
    {
      otazka: 'Czy muszę być płatnikiem VAT?',
      odpoved: 'Płatnikiem stajesz się dopiero po przekroczeniu progu obrotu. Osobą zidentyfikowaną stajesz się jednak praktycznie od razu, gdy tylko przyjmiesz usługę z zagranicy — na przykład prowizję od Airbnb albo Booking.com. Wtedy składasz deklarację VAT od otrzymanych usług, choć nie jesteś płatnikiem.',
    },
    {
      otazka: 'Czy muszę zgłaszać gości policji dla cudzoziemców?',
      odpoved: 'Kwaterujący prowadzi księgę meldunkową i zgłasza cudzoziemców policji dla cudzoziemców w wyznaczonym terminie. Platformy nie zrobią tego za ciebie.',
    },
    {
      otazka: 'Czy wspólnota właścicieli może mi zakazać wynajmu krótkoterminowego?',
      odpoved: 'Sama w sobie zakazać go nie może, ale może przyjąć zasady korzystania z części wspólnych i dochodzić zwrotu zwiększonych kosztów. Spory o wynajem krótkoterminowy w budynkach mieszkalnych są częste — zajrzyj do statutu, zanim zaczniesz.',
    },
  ],
  zdroje: ['§ 7 ustawy o podatkach dochodowych', 'ustawa nr 565/1990 Sb. o opłatach lokalnych', 'ustawa nr 326/1999 Sb. o pobycie cudzoziemców'],
}

export default function KratkodobyPronajem() {
  return (
    <>
      <Perex>
        Wynajem krótkoterminowy (krátkodobý pronájem) wygląda jak najem, ale prawnie i podatkowo
        to coś innego — usługa zakwaterowania (ubytovací služba). Różnicę widać w rejestrze
        działalności gospodarczej, w zeznaniu podatkowym, przy VAT i w tym, co musisz zgłaszać gminie
        i policji.
      </Perex>

      <Shrnuti>
        <li>Krótkoterminowe zakwaterowanie opodatkowuje się według § 7 jako samodzielną działalność, a nie według § 9 jako najem.</li>
        <li>Płaci się od niego składki na ubezpieczenie społeczne i zdrowotne, w odróżnieniu od zwykłego najmu.</li>
        <li>Opłatę pobytową pobierasz od gości i odprowadzasz gminie — górna stawka to 50 CZK za osobę i noc.</li>
        <li>Prowizja od zagranicznej platformy robi z ciebie osobę zidentyfikowaną do VAT.</li>
        <li>Prowadzisz księgę meldunkową i zgłaszasz cudzoziemców policji dla cudzoziemców.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="rozdil">Najem czy usługa zakwaterowania</H2>
      <P>
        Decyduje cel i to, co zapewniasz wokół mieszkania. Najem służy zaspokojeniu potrzeb
        mieszkaniowych — człowiek tam mieszka. Usługa zakwaterowania to przejściowe zakwaterowanie
        z usługami.
      </P>
      <Tabulka
        hlavicka={['', 'Najem mieszkania', 'Usługa zakwaterowania']}
        radky={[
          ['Cel', 'mieszkanie', 'przejściowe zakwaterowanie'],
          ['Okres', 'miesiące i lata', 'dni i tygodnie'],
          ['Usługi', 'tylko energia i utrzymanie budynku', 'sprzątanie, pościel, przekazanie kluczy, recepcja'],
          ['Opodatkowanie według', '§ 9', '§ 7'],
          ['Składki', 'nie płaci się', 'społeczne i zdrowotne'],
          ['Działalność gospodarcza', 'niepotrzebna', 'potrzebna'],
        ]}
      />

      <H2 id="zivnost">Uprawnienie do działalności gospodarczej</H2>
      <P>
        Do usług zakwaterowania potrzebujesz uprawnienia do prowadzenia działalności gospodarczej
        (živnostenské oprávnění). Zgłasza się je w urzędzie ds. działalności gospodarczej
        (živnostenský úřad) i jest to działalność wolna, więc nie potrzebujesz kwalifikacji
        zawodowych — ale musisz ją mieć, zanim zaczniesz przyjmować gości.
      </P>

      <H2 id="dane">Podatki i składki</H2>
      <P>
        Przychód z usługi zakwaterowania jest przychodem z samodzielnej działalności zgodnie
        z <Zakon>§ 7</Zakon>. To oznacza:
      </P>
      <Seznam>
        <Polozka>podatek dochodowy od zysku, z możliwością ryczałtowych kosztów zależnie od rodzaju działalności,</Polozka>
        <Polozka><strong>składki na ubezpieczenie społeczne i zdrowotne</strong>, których przy najmie według § 9 się nie płaci,</Polozka>
        <Polozka>roczne zestawienia dla zakładu ubezpieczeń społecznych (ČSSZ) i kasy chorych,</Polozka>
        <Polozka>w niektórych przypadkach także możliwość podatku ryczałtowego (paušální daň), jeśli spełnisz warunki.</Polozka>
      </Seznam>
      <P>
        To właśnie składki zwykle zrównują dochód z wynajmu krótkoterminowego z najmem długoterminowym
        bardziej, niż ludzie się spodziewają. Porównanie reżimów podatkowych przy zwykłym najmie omawiam
        w artykule <OdkazClanek slug="dane-z-pronajmu">o podatku od najmu</OdkazClanek>.
      </P>

      <H2 id="dph">VAT i osoba zidentyfikowana</H2>
      <P>
        Płatnikiem VAT (DPH) stajesz się dopiero po przekroczeniu progu obrotu. Dużo wcześniej stajesz
        się jednak
        <strong> osobą zidentyfikowaną</strong> (identifikovaná osoba) — wystarczy przyjąć usługę od
        podatnika z siedzibą w innym państwie. Prowizja Airbnb albo Booking.com jest dokładnie taką usługą.
      </P>
      <Ramecek druh="pozor">
        <p>
          Osoba zidentyfikowana nie jest płatnikiem: od własnego zakwaterowania VAT nie odprowadza
          i nie ma prawa do odliczenia. Musi się jednak zarejestrować i od otrzymanych usług
          zagranicznych zadeklarować i odprowadzić podatek. O tym zapomina się najczęściej, a podatek
          wymierza się wstecz.
        </p>
      </Ramecek>
      <P>
        Platformy w ramach unijnych przepisów przekazują ponadto dane o kwaterujących administracji
        podatkowej. Licz się z tym, że przychód z platformy jest widoczny.
      </P>

      <H2 id="poplatek">Opłata pobytowa</H2>
      <P>
        Opłatę pobytową (poplatek z pobytu) płaci gość, ty ją tylko pobierasz i odprowadzasz gminie.
        Górna granica stawki to
        <strong> 50 CZK za osobę i każdy rozpoczęty dzień pobytu</strong> z wyjątkiem dnia przyjazdu;
        konkretną wysokość ustala gmina uchwałą i może być niższa.
      </P>
      <Seznam>
        <Polozka>prowadzisz księgę ewidencyjną zgodnie z uchwałą gminy,</Polozka>
        <Polozka>opłatę odprowadzasz w terminach, które ustala uchwała,</Polozka>
        <Polozka>opłata <strong>nie jest twoim przychodem</strong> — nie należy do zeznania podatkowego.</Polozka>
      </Seznam>
      <P>
        Niektóre grupy gości są zwolnione z opłaty. Sprawdź to w uchwale swojej gminy — stawki
        i zwolnienia różnią się w zależności od miasta.
      </P>

      <H2 id="evidence">Ewidencja gości i cudzoziemcy</H2>
      <Seznam>
        <Polozka><strong>Księga meldunkowa</strong> (domovní kniha) — imię i nazwisko, data urodzenia, dokument, okres pobytu, adres.</Polozka>
        <Polozka><strong>Zgłaszanie cudzoziemców</strong> policji dla cudzoziemców (cizinecká policie) w wyznaczonym terminie od zakwaterowania.</Polozka>
        <Polozka><strong>Przechowywanie zapisów</strong> przez okres, który wymagają przepisy.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Platforma niczego za ciebie nie zgłasza. Kontrole przy wynajmie krótkoterminowym często
          koncentrują się właśnie na ewidencji gości i opłacie pobytowej, bo łatwo to sprawdzić
          w zestawieniu z publicznym kalendarzem obłożenia.
        </p>
      </Ramecek>

      <H2 id="dum">Wspólnota właścicieli i sąsiedzi</H2>
      <P>
        Wynajem krótkoterminowy obciąża części wspólne budynku bardziej niż zwykłe mieszkanie.
        Wspólnota właścicieli (SVJ) sama w sobie nie może ci go zakazać, ale może przyjmować zasady
        korzystania z części wspólnych i żądać zwrotu zwiększonych kosztów — a sąsiedzi mogą bronić się
        przed uciążliwościami ponad miarę wynikającą ze stosunków.
      </P>
      <P>
        Praktyczna rada: przeczytaj statut i regulamin budynku, zanim kupisz zamek na kod.
      </P>

      <H2 id="vyplati">Czy to się opłaca w porównaniu z najmem długoterminowym?</H2>
      <Ramecek druh="priklad">
        <p>
          Mieszkanie w centrum stolicy regionu (krajské město). <strong>Długoterminowo</strong> 20 000 CZK
          miesięcznie, czyli 240 000 CZK rocznie, przy minimum pracy i bez składek.
        </p>
        <p>
          <strong>Krótkoterminowo</strong> przy 60% obłożeniu i 1 800 CZK za noc to około
          394 000 CZK brutto. Odejmij prowizję platformy, sprzątanie między gośćmi, pościel, materiały
          eksploatacyjne, większe zużycie, składki i swój czas — a różnica zwykle kurczy się do
          dziesiątek tysięcy, a nie do dwukrotności.
        </p>
      </Ramecek>
      <P>
        Wynajem krótkoterminowy ma sens w atrakcyjnej lokalizacji, gdzie obłożenie jest naprawdę wysokie,
        i dla kogoś, kto traktuje to jako biznes na pełen etat. Jako sposób, żeby „trochę więcej
        zarobić” na mieszkaniu, bywa nieopłacalny.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio potrafi przełączyć nieruchomość w tryb wynajmu krótkoterminowego i prowadzić
          poszczególne pobyty — przyjazd, wyjazd, liczbę gości, cenę za noc, sprzątanie i opłatę lokalną.
          Z tego widzisz przychód i obłożenie, a pobierzesz je jednym eksportem, gdy trzeba będzie
          udokumentować liczby.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 października 2026" zdroje={META.zdroje} />
    </>
  )
}
