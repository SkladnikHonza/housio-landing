import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'gdpr-pronajimatel',
  nadpis: 'RODO dla wynajmującego w Czechach: co możesz wiedzieć o najemcy i jak długo',
  perex: 'Wynajmujący jest administratorem danych osobowych, nawet jeśli ma jedno mieszkanie. Co możesz zbierać, na jakiej podstawie, jak długo to przechowywać i co zrobić, gdy najemca poprosi o usunięcie danych.',
  tema: 'provoz',
  datum: '2026-10-05',
  minut: 8,
  sekce: [
    { id: 'spravce', nadpis: 'Tak, ty też jesteś administratorem danych osobowych' },
    { id: 'zaklad', nadpis: 'Na jakiej podstawie przetwarzasz dane' },
    { id: 'co', nadpis: 'Co możesz zbierać, a co to już za dużo' },
    { id: 'jak-dlouho', nadpis: 'Jak długo co przechowywać' },
    { id: 'prava', nadpis: 'Prawa najemcy i co z nimi zrobić' },
    { id: 'prakticky', nadpis: 'Co zrobić w praktyce' },
  ],
  faq: [
    {
      otazka: 'Czy RODO dotyczy też wynajmującego z jednym mieszkaniem?',
      odpoved: 'Tak. Wyjątek dla działalności czysto osobistej nie obejmuje najmu — to działalność gospodarcza. Zakres obowiązków jest jednak proporcjonalny do tego, ile danych przetwarzasz; przy jednym mieszkaniu chodzi o kilka stron, a nie o system zarządzania.',
    },
    {
      otazka: 'Czy potrzebuję od najemcy zgody na przetwarzanie danych?',
      odpoved: 'Z reguły nie. Dane potrzebne do umowy przetwarzasz na podstawie wykonania umowy, dokumenty podatkowe ze względu na obowiązek prawny. Zgody potrzebujesz tylko na to, co wykracza poza te ramy — typowo na kopię dowodu osobistego albo marketing.',
    },
    {
      otazka: 'Czy muszę mieć umowę powierzenia z programem, w którym prowadzę najemców?',
      odpoved: 'Jeśli dostawca przetwarza dla ciebie dane osobowe, tak. Rzetelny dostawca udostępni ci ją na żądanie — w Housiu można ją pobrać ze strony internetowej.',
    },
    {
      otazka: 'Co jeśli najemca poprosi o usunięcie swoich danych?',
      odpoved: 'Prawo do usunięcia nie jest bezwzględne. Dopóki trwa umowa albo biegną terminy dla dokumentów podatkowych i ewentualnych roszczeń, danych usuwać nie musisz — musisz jednak odpowiedzieć i wyjaśnić dlaczego.',
    },
    {
      otazka: 'Czy mogę sfotografować mieszkanie z rzeczami najemcy i dać to do ogłoszenia?',
      odpoved: 'Zdjęcia mieszkania z rzeczami osobistymi, fotografiami albo dokumentami najemcy nie pasują do ogłoszenia. Umów się na zdjęcia z wyprzedzeniem i fotografuj puste albo posprzątane mieszkanie bez rzeczy osobistych.',
    },
  ],
  zdroje: ['rozporządzenie (UE) 2016/679 (RODO/GDPR)', 'ustawa nr 110/2019 Sb. o przetwarzaniu danych osobowych'],
}

export default function GdprPronajimatel() {
  return (
    <>
      <Perex>
        Gdy tylko zapiszesz imię, numer rodné číslo (czeski odpowiednik PESEL) i telefon najemcy,
        przetwarzasz dane osobowe i jesteś ich administratorem. Nie oznacza to papierologii na tydzień —
        przy jednym mieszkaniu chodzi o kilka decyzji, które podejmiesz raz i potem się ich trzymasz.
      </Perex>

      <Shrnuti>
        <li>Najem to działalność gospodarcza, więc wyjątek dla użytku osobistego nie obowiązuje.</li>
        <li>Na dane do umowy zgody nie potrzebujesz — wystarczy wykonanie umowy i obowiązek prawny.</li>
        <li>Kopii dowodu osobistego bez zgody nie, a zwykle nawet jej nie potrzebujesz.</li>
        <li>Dane kandydatów, którzy nie dostali mieszkania, usuń, gdy tylko mieszkanie zostanie wynajęte.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="spravce">Tak, ty też jesteś administratorem danych osobowych</H2>
      <P>
        RODO (GDPR) nie dotyczy działalności o czysto osobistym charakterze — ale najem mieszkania to
        działalność gospodarcza, więc na ten wyjątek się nie powołasz. Administratorem jest ten, kto
        ustala cele i sposoby przetwarzania. Przy najmie to ty: decydujesz, co wiesz o najemcy i po co.
      </P>
      <P>
        Zakres obowiązków jest jednak proporcjonalny do tego, co przetwarzasz. Wynajmujący jednego
        mieszkania nie potrzebuje inspektora ochrony danych ani rejestru czynności przetwarzania
        w takiej formie, jaką prowadzi bank. Musi wiedzieć, <strong>co</strong> ma, <strong>po co</strong> to
        ma i <strong>jak długo</strong> będzie to miał.
      </P>

      <H2 id="zaklad">Na jakiej podstawie przetwarzasz dane</H2>
      <Tabulka
        hlavicka={['Co', 'Podstawa prawna', 'Potrzebna zgoda?']}
        radky={[
          ['Imię i nazwisko, data urodzenia, adres w umowie', 'wykonanie umowy', 'nie'],
          ['Numer konta i historia płatności', 'wykonanie umowy', 'nie'],
          ['Dokumenty podatkowe i potwierdzenia płatności', 'obowiązek prawny', 'nie'],
          ['Udokumentowanie dochodu przed podpisaniem', 'działania przed zawarciem umowy', 'nie'],
          ['Kopia dowodu osobistego', 'zgoda (ustawa w przeciwnym razie tego zakazuje)', 'tak'],
          ['Wysyłanie ofert i nowości', 'zgoda', 'tak'],
        ]}
      />
      <P>
        Ponieważ większość danych przetwarzasz na podstawie umowy i ustawy, <strong>w ogóle nie
        proś najemcy o zgodę</strong>. Wyglądałoby to uprzejmie, ale w rzeczywistości skomplikowałbyś
        sobie życie — zgodę można w każdej chwili wycofać, a wtedy nie mógłbyś prowadzić nawet umowy,
        którą masz podpisaną.
      </P>

      <H2 id="co">Co możesz zbierać, a co to już za dużo</H2>
      <H3>Potrzebujesz</H3>
      <Seznam>
        <Polozka>Imię i nazwisko, datę urodzenia, adres stałego pobytu — do umowy.</Polozka>
        <Polozka>Telefon i e-mail — do komunikacji i doręczeń.</Polozka>
        <Polozka>Numer konta — do przypisywania płatności i zwrotu <OdkazHeslo slug="jistota">kaucji</OdkazHeslo>.</Polozka>
        <Polozka>Liczbę osób w mieszkaniu — ze względu na zaliczki i <OdkazHeslo slug="rozuctovani">rozliczanie kosztów</OdkazHeslo>.</Polozka>
      </Seznam>
      <H3>Nie potrzebujesz</H3>
      <Seznam>
        <Polozka>Numeru rodné číslo, jeśli nie wymaga go konkretny przepis. Do umowy najmu nie pasuje.</Polozka>
        <Polozka>Kopii dowodu osobistego, dokumentacji medycznej ani wyciągu z rejestru karnego.</Polozka>
        <Polozka>Danych o stanie zdrowia, religii czy poglądach politycznych — to szczególne kategorie danych z surowszym reżimem.</Polozka>
        <Polozka>Zdjęć z mieszkania z rzeczami osobistymi najemcy.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Kamera skierowana na części wspólne albo na drzwi mieszkania to osobny rozdział. Jeśli
          nagrywa przestrzeń, w której poruszają się ludzie, to pełnoprawne przetwarzanie danych
          osobowych — łącznie z tabliczką informacyjną i oceną, czy to w ogóle proporcjonalne.
        </p>
      </Ramecek>

      <H2 id="jak-dlouho">Jak długo co przechowywać</H2>
      <Tabulka
        hlavicka={['Dokument', 'Jak długo', 'Dlaczego']}
        radky={[
          ['Umowa najmu i aneksy', 'przez czas najmu, a potem przez okres przedawnienia', 'możliwe roszczenia z najmu'],
          ['Rozliczenia i dokumenty do nich', 'kilka lat po rozliczeniu', 'reklamacje i spory'],
          ['Dokumenty podatkowe', 'według przepisów podatkowych, przy VAT 10 lat', 'obowiązek prawny'],
          ['Protokół zdawczo-odbiorczy i zdjęcia', 'do rozliczenia kaucji, lepiej dłużej', 'udowodnienie szkody'],
          ['Dokumenty kandydatów, którzy odpadli', 'usunąć po wynajęciu mieszkania', 'brak powodu, by je trzymać'],
        ]}
      />
      <P>
        O ostatnim wierszu zapomina się najczęściej. Folder z dziesięcioma CV i zaświadczeniami
        o dochodach z zeszłorocznego ogłoszenia to niepotrzebne ryzyko.
      </P>

      <H2 id="prava">Prawa najemcy i co z nimi zrobić</H2>
      <Seznam>
        <Polozka><strong>Dostęp do danych</strong> — na żądanie powiesz mu, co o nim prowadzisz i po co.</Polozka>
        <Polozka><strong>Sprostowanie</strong> nieprawidłowych danych.</Polozka>
        <Polozka><strong>Usunięcie</strong> — ale tylko tam, gdzie nie masz innego powodu do przechowywania. Dopóki trwa umowa albo biegną terminy dla dokumentów podatkowych, usuwać nie musisz.</Polozka>
        <Polozka><strong>Sprzeciw</strong> wobec przetwarzania opartego na prawnie uzasadnionym interesie.</Polozka>
      </Seznam>
      <P>
        Na żądanie trzeba odpowiedzieć, i to bez zbędnej zwłoki, najpóźniej w ciągu miesiąca.
        Odpowiedzią może być też wyjaśnienie, dlaczego usunięcie teraz nie jest możliwe — milczenie już nie.
      </P>

      <H2 id="prakticky">Co zrobić w praktyce</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Napisz jednostronicową klauzulę informacyjną</strong> i dołącz ją jako załącznik do
          umowy: kto jest administratorem, jakie dane, po co, jak długo, komu je przekazujesz i jakie
          prawa ma najemca.
        </Polozka>
        <Polozka>
          <strong>Przejrzyj, co właściwie masz.</strong> E-mail, telefon, szuflada, chmura. Co nie ma
          powodu, usuń.
        </Polozka>
        <Polozka>
          <strong>Sprawdź, komu przekazujesz dane.</strong> Zarządca budynku, księgowa, oprogramowanie —
          z każdym, kto przetwarza dla ciebie dane, powinieneś mieć <OdkazHeslo slug="svj">umowę
          powierzenia przetwarzania</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Nie trzymaj umów w publicznym schowku bez hasła</strong> i nie wysyłaj skanów
          dokumentów niezweryfikowanymi kanałami.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio ma umowę powierzenia do pobrania, a na stronie o bezpieczeństwie wymienia wszystkie
          podmioty przetwarzające i to, co gdzie działa. Gdy najemca poprosi o zestawienie swoich danych,
          wyciągniesz je eksportem nieruchomości; gdy konto ma zostać usunięte, da się to zrobić nawet
          bez logowania przez publiczny wniosek.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5 października 2026" zdroje={META.zdroje} />
    </>
  )
}
