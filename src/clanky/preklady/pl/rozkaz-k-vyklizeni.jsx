import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'rozkaz-k-vyklizeni',
  nadpis: 'Nakaz opróżnienia mieszkania w Czechach: byłego najemcę usuniesz w tygodnie, nie w rok',
  perex: 'Od 2026 roku sąd może nakazać opróżnienie mieszkania bez rozprawy. Kiedy to możliwe, jakie wezwanie wysłać 14 dni wcześniej, co dołączyć do wniosku i co się stanie, gdy najemca wniesie sprzeciw.',
  tema: 'problemy',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-to-je', nadpis: 'Czym jest nakaz opróżnienia' },
    { id: 'kdy', nadpis: 'Kiedy możesz go użyć, a kiedy nie' },
    { id: 'vyzva', nadpis: 'Krok 1: wezwanie do opróżnienia' },
    { id: 'navrh', nadpis: 'Krok 2: wniosek do sądu' },
    { id: 'lhuta', nadpis: 'Krok 3: 15 dni dla najemcy' },
    { id: 'odpor', nadpis: 'Gdy najemca wniesie sprzeciw' },
    { id: 'chyby', nadpis: 'Błędy, przez które się nie uda' },
  ],
  faq: [
    {
      otazka: 'Od kiedy obowiązuje nakaz opróżnienia?',
      odpoved: 'Od 1 stycznia 2026 roku, kiedy wprowadziła go do czeskiego kodeksu postępowania cywilnego nowelizacja. Sąd wydaje go bez rozprawy, wyłącznie na podstawie dokumentów, które dołączysz do wniosku.',
    },
    {
      otazka: 'Ile dni wcześniej muszę wysłać wezwanie do opróżnienia?',
      odpoved: 'Pisemne wezwanie musisz wysłać najemcy co najmniej 14 dni przed złożeniem wniosku do sądu, na adres do doręczeń albo ostatni znany adres. Bez niego sąd nakazu nie wyda.',
    },
    {
      otazka: 'Co jeśli najemca wniesie sprzeciw?',
      odpoved: 'Sprzeciw uchyla nakaz w całości i sąd rozpatruje sprawę w zwykłym trybie, z rozprawą ustną. Najemca nie musi sprzeciwu w żaden sposób uzasadniać. Postępowanie się przez to wydłuży, ale sąd ma na rozstrzygnięcie termin sześciu miesięcy od jego wszczęcia.',
    },
    {
      otazka: 'Czy mogę użyć nakazu opróżnienia, gdy najemca zaskarżył wypowiedzenie w sądzie?',
      odpoved: 'Nie. Gdy toczy się postępowanie o zbadanie zasadności wypowiedzenia, sąd nakazu nie wyda, bo zakończenie najmu jest sporne. Musisz poczekać na wynik albo wnieść zwykły pozew o opróżnienie.',
    },
    {
      otazka: 'Czy nakazem odzyskam też zaległy czynsz?',
      odpoved: 'Nie, nakaz dotyczy tylko opróżnienia mieszkania. Zaległego czynszu i odszkodowania za korzystanie z mieszkania bez tytułu prawnego dochodzisz osobno, typowo pozwem o zapłatę z nakazem zapłaty.',
    },
  ],
  zdroje: [
    'ustawa nr 99/1963 Sb., kodeks postępowania cywilnego, w brzmieniu obowiązującym od 1.01.2026',
    '§ 2286 i nast. kodeksu cywilnego',
  ],
}

export default function RozkazKVyklizeni() {
  return (
    <>
      <Perex>
        Najem się skończył, okres wypowiedzenia minął, a najemca dalej mieszka. Kiedyś czekał cię pozew,
        rozprawa, apelacja i rok czekania, podczas którego płaciłeś kredyt hipoteczny i fundusz remontowy za mieszkanie,
        do którego nie mogłeś wejść. Od stycznia 2026 roku istnieje skrót: nakaz opróżnienia (rozkaz k vyklizení).
      </Perex>

      <Shrnuti>
        <li>Nakaz opróżnienia sąd wydaje bez rozprawy, gdy najem w sposób udokumentowany się zakończył.</li>
        <li>Co najmniej 14 dni przed wnioskiem musisz wysłać najemcy pisemne wezwanie do opróżnienia.</li>
        <li>Najemca ma 15 dni od doręczenia: wyprowadzić się albo wnieść sprzeciw.</li>
        <li>Bez sprzeciwu nakaz staje się tytułem egzekucyjnym. Ze sprzeciwem sprawa trafia na zwykłą rozprawę.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">Czym jest nakaz opróżnienia</H2>
      <P>
        To odpowiednik nakazu zapłaty (platební rozkaz), tyle że zamiast pieniędzy nakazuje opuścić mieszkanie. Sąd wydaje go wyłącznie
        na podstawie dokumentów, które dołączysz, bez rozprawy ustnej i bez postępowania dowodowego. Nakaz
        doręcza się najemcy do rąk własnych i daje mu wybór: w ciągu 15 dni się wyprowadzić albo
        w tym samym terminie wnieść sprzeciw.
      </P>
      <Tabulka
        hlavicka={['', 'Zwykły pozew o opróżnienie', 'Nakaz opróżnienia']}
        radky={[
          ['Rozprawa w sądzie', 'tak, często kilka', 'nie'],
          ['Postępowanie dowodowe', 'świadkowie, dokumenty, przesłuchania', 'tylko dołączone dokumenty'],
          ['Typowy czas do prawomocnego rozstrzygnięcia', 'od miesięcy do roku', 'tygodnie, jeśli nie wpłynie sprzeciw'],
          ['Co musi poprzedzać', 'wezwanie ze względu na koszty postępowania', 'pisemne wezwanie co najmniej 14 dni wcześniej'],
        ]}
      />

      <H2 id="kdy">Kiedy możesz go użyć, a kiedy nie</H2>
      <P>Nakaz jest tylko na sytuację, gdy <strong>najem już ważnie się zakończył</strong>, a były najemca mimo to zostaje:</P>
      <Seznam>
        <Polozka>upłynął okres, na który zawarto umowę, a ty wezwałeś najemcę do wyprowadzki,</Polozka>
        <Polozka>skończył się okres wypowiedzenia po twoim wypowiedzeniu,</Polozka>
        <Polozka>upłynął termin po wypowiedzeniu bez okresu wypowiedzenia z powodu rażącego naruszenia, na przykład długu za trzy miesiące,</Polozka>
        <Polozka>najem zakończył się porozumieniem, a najemca nie dotrzymał terminu wyprowadzki.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Sąd nakazu <strong>nie wyda</strong>, gdy zakończenie najmu jest sporne. Typowo gdy najemca
          zaskarżył w sądzie zasadność wypowiedzenia albo gdy z dokumentów nie wynika jasno, że najem naprawdę
          się skończył. Dlatego wszystko opiera się na bezbłędnym wypowiedzeniu. Jego wymogi omawiam w artykule
          o <OdkazClanek slug="vypoved-z-najmu">wypowiedzeniu najmu</OdkazClanek>.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Uważaj na umowy na czas określony. Gdy okres upłynie, a najemca mieszka dalej przez trzy miesiące,
          a ty nie wezwiesz go do wyprowadzki, najem sam się odnawia. Wtedy nie masz żadnego zakończonego najmu
          i nakazu nie dostaniesz.
        </p>
      </Ramecek>

      <H2 id="vyzva">Krok 1: wezwanie do opróżnienia</H2>
      <P>
        Co najmniej <strong>14 dni przed złożeniem wniosku</strong> wyślij byłemu najemcy pisemne
        wezwanie do opróżnienia mieszkania. Bez niego sąd nakazu nie wyda.
      </P>
      <Seznam>
        <Polozka>Wyślij je na <strong>adres do doręczeń</strong>, który podał ci najemca, albo na ostatni znany adres.</Polozka>
        <Polozka>Listem poleconym za potwierdzeniem odbioru albo przez skrzynkę danych (datová schránka). Potrzebujesz dowodu nadania i daty.</Polozka>
        <Polozka>Podaj mieszkanie, przyczynę i datę zakończenia najmu, termin opróżnienia i oddania kluczy.</Polozka>
        <Polozka>Dodaj uprzedzenie, że w przeciwnym razie złożysz wniosek o wydanie nakazu opróżnienia.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          <em>„Najem mieszkania nr 12 w budynku Dlouhá 8, Ostrawa, zakończył się dnia 31 stycznia 2027 roku z upływem
          okresu wypowiedzenia. Wzywam Pana do opróżnienia mieszkania i oddania mi kluczy najpóźniej do
          15 lutego 2027 roku. Jeżeli Pan tego nie uczyni, złożę w sądzie wniosek o wydanie nakazu opróżnienia.”</em>
        </p>
      </Ramecek>

      <H2 id="navrh">Krok 2: wniosek do sądu</H2>
      <P>
        Wniosek składasz do <strong>sądu rejonowego (okresní soud) właściwego dla miejsca położenia mieszkania</strong>. Ponieważ sąd rozstrzyga
        wyłącznie na podstawie dokumentów, niczego nie może zabraknąć:
      </P>
      <Seznam cislovany>
        <Polozka><strong>Umowa najmu</strong> wraz z aneksami.</Polozka>
        <Polozka><strong>Dowód zakończenia najmu:</strong> wypowiedzenie z potwierdzeniem odbioru, porozumienie o zakończeniu albo umowa na czas określony z wezwaniem do wyprowadzki.</Polozka>
        <Polozka><strong>Wezwanie do opróżnienia</strong> z dowodem, że zostało wysłane co najmniej 14 dni przed wnioskiem.</Polozka>
        <Polozka><strong>Wypis z katastru nieruchomości</strong>, który potwierdza, że jesteś właścicielem.</Polozka>
      </Seznam>
      <P>
        Sąd może wydać nakaz także wtedy, gdy w pozwie o opróżnienie wyraźnie o niego nie wnosisz, jeśli
        dokumenty wystarczą. Mimo to warto to we wniosku napisać.
      </P>

      <H2 id="lhuta">Krok 3: 15 dni dla najemcy</H2>
      <P>
        Nakaz doręcza się do rąk własnych. Od doręczenia były najemca ma 15 dni, aby mieszkanie
        opróżnić albo wnieść sprzeciw.
      </P>
      <Seznam>
        <Polozka>
          <strong>Wyprowadzi się:</strong> odbierz mieszkanie z protokołem zdawczo-odbiorczym i zdjęciami. Wzór
          znajdziesz w artykule o <OdkazClanek slug="predavaci-protokol">protokole zdawczo-odbiorczym</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Nie reaguje:</strong> nakaz staje się prawomocny i jest tytułem egzekucyjnym. Składasz wniosek
          o egzekucję przez opróżnienie, a mieszkanie opróżni komornik sądowy (soudní exekutor).
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Nawet z prawomocnym nakazem w ręku nie opróżniaj mieszkania sam. Wymiana zamków czy wyniesienie rzeczy to
          niedozwolona samopomoc. Opróżnienie przeprowadza komornik.
        </p>
      </Ramecek>

      <H2 id="odpor">Gdy najemca wniesie sprzeciw</H2>
      <P>
        Sprzeciw nie musi być uzasadniony i nakaz upada w całości. Sąd rozpatruje wtedy sprawę w zwykłym
        trybie z rozprawą ustną. Nowelizacja przyspieszyła jednak i to: rozstrzygnięcie co do istoty sprawy ma
        zapaść w ciągu sześciu miesięcy od wszczęcia postępowania, a odroczyć rozprawę na wniosek stron można tylko raz.
      </P>
      <P>
        Nic nie straciłeś. Dokumenty, które dołączyłeś, posłużą też w zwykłym postępowaniu. Dlatego
        warto przygotować wniosek starannie od samego początku.
      </P>

      <H2 id="chyby">Błędy, przez które się nie uda</H2>
      <Seznam>
        <Polozka>wezwanie wysłano później niż 14 dni przed wnioskiem albo nie da się udowodnić, kiedy zostało wysłane,</Polozka>
        <Polozka>wypowiedzenie nie zawiera pouczenia o prawie do wniesienia zarzutów, więc najem się nie zakończył,</Polozka>
        <Polozka>przy najmie na czas określony brakuje wezwania do wyprowadzki i najem się odnowił,</Polozka>
        <Polozka>brakuje wypisu z katastru albo aneksu, który zmieniał strony umowy,</Polozka>
        <Polozka>najemca już zaskarżył wypowiedzenie w sądzie.</Polozka>
      </Seznam>
      <P>
        Zaległego czynszu nakaz nie rozwiązuje. Jak postępować z długiem od pierwszego upomnienia, znajdziesz w artykule
        o <OdkazClanek slug="neplatici-najemnik">najemcy, który nie płaci</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          Do wniosku potrzebujesz umowy, wypowiedzenia i zestawienia długu w jednym miejscu. W Housio masz przy każdym
          mieszkaniu umowę, dokumenty i płatności miesiąc po miesiącu, więc materiałów dla sądu nie szukasz
          w e-mailach, tylko pobierasz je z jednego miejsca.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 grudnia 2026" zdroje={META.zdroje} />
    </>
  )
}
