import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'jistota-kauce',
  nadpis: 'Kaucja za mieszkanie w Czechach: ile wziąć, co potrącić i kiedy zwrócić',
  perex: 'Kaucja to najczęstsze źródło kłótni na koniec najmu. Ile może wynosić, jak liczy się odsetki, co jest normalnym zużyciem i jak udowodnić, że szkodę wyrządził najemca.',
  tema: 'smlouva',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kolik', nadpis: 'Ile może wynosić kaucja' },
    { id: 'uroky', nadpis: 'Odsetki od kaucji' },
    { id: 'zcoho', nadpis: 'Co możesz potrącić' },
    { id: 'opotrebeni', nadpis: 'Normalne zużycie a szkoda' },
    { id: 'vraceni', nadpis: 'Kiedy i jak zwrócić kaucję' },
    { id: 'spor', nadpis: 'Gdy się nie dogadacie' },
  ],
  faq: [
    {
      otazka: 'Ile może wynosić kaucja za wynajem mieszkania?',
      odpoved: 'Kaucja razem z ewentualną karą umowną nie może łącznie przekroczyć trzykrotności miesięcznego czynszu. Do obliczenia bierze się czynsz bez zaliczek na usługi.',
    },
    {
      otazka: 'Czy muszę płacić odsetki od kaucji?',
      odpoved: 'Tak. Najemca ma prawo do odsetek od kaucji od chwili jej wpłacenia, co najmniej w wysokości stopy ustawowej. Roszczenie powstaje z mocy ustawy, nawet jeśli umowa o nim milczy.',
    },
    {
      otazka: 'Czy mogę potrącić z kaucji niezapłacony czynsz w trakcie najmu?',
      odpoved: 'Kaucja służy do zabezpieczenia długów i rozlicza się ją z reguły przy zakończeniu najmu. Jeśli użyjesz jej wcześniej, zapisz w umowie także obowiązek najemcy uzupełnienia kaucji — inaczej zostaniesz bez zabezpieczenia.',
    },
    {
      otazka: 'Do kiedy muszę zwrócić kaucję?',
      odpoved: 'Przy zakończeniu najmu, po potrąceniu tego, co najemca ci jest winien. W praktyce opłaca się ustalić w umowie konkretny termin — typowo do 30 dni od przekazania mieszkania albo do rozliczenia usług, gdy czeka się na ostatnie odczyty.',
    },
    {
      otazka: 'Czy mogę potrącić z kaucji malowanie?',
      odpoved: 'Tylko wtedy, gdy wykracza poza normalne zużycie — na przykład po paleniu albo po uszkodzeniu ścian. Malowanie po kilku latach mieszkania to zwykła konserwacja i nie można go potrącać ryczałtowo.',
    },
  ],
  zdroje: ['§ 2254 kodeksu cywilnego', 'rozporządzenie rządu nr 308/2015 Sb., w brzmieniu rozporządzenia nr 493/2025 Sb.'],
}

export default function JistotaKauce() {
  return (
    <>
      <Perex>
        Kaucja (w ustawie jistota, potocznie kauce) to najczęstsze źródło kłótni na koniec najmu.
        Ustawa ma dla niej tylko kilka zasad, za to jasnych: limit, odsetki i obowiązek zwrotu tego,
        co do ciebie nie należy.
      </Perex>

      <Shrnuti>
        <li>Kaucja i kara umowna łącznie najwyżej trzykrotność miesięcznego czynszu.</li>
        <li>Z kaucji pokrywasz zaległy czynsz, zaległości za usługi i szkody ponad normalne zużycie.</li>
        <li>Najemca ma z mocy ustawy prawo do odsetek od chwili wpłacenia kaucji.</li>
        <li>Bez protokołu zdawczo-odbiorczego nie udowodnisz, że szkoda powstała w czasie najmu.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kolik">Ile może wynosić kaucja</H2>
      <P>
        Zgodnie z <Zakon>§ 2254</Zakon> kaucja razem z ewentualną karą umowną może wynieść najwyżej
        <strong> trzykrotność miesięcznego czynszu</strong>. Liczy się czynsz, a nie czynsz plus
        zaliczki na usługi — to różnica, którą w praktyce często się myli.
      </P>
      <Tabulka
        hlavicka={['Czynsz', 'Zaliczki', 'Maksymalna kaucja + kara']}
        radky={[
          ['15 000 CZK', '3 500 CZK', '45 000 CZK'],
          ['20 000 CZK', '4 000 CZK', '60 000 CZK'],
          ['28 000 CZK', '5 000 CZK', '84 000 CZK'],
        ]}
      />
      <P>
        Możliwość zastrzeżenia kary umownej wróciła do ustawy nowelizacją obowiązującą od 1 lipca 2020 —
        właśnie z tym wspólnym limitem. Jeśli więc weźmiesz kaucję w pełnej wysokości trzech czynszów,
        na karę umowną nie zostaje już miejsca.
      </P>

      <H2 id="uroky">Odsetki od kaucji</H2>
      <P>
        Najemca ma prawo do odsetek od kaucji od chwili jej wpłacenia, co najmniej w wysokości stopy
        ustawowej. Roszczenie powstaje z mocy ustawy — nie musi być w umowie i nie można go wyłączyć.
      </P>
      <Ramecek druh="pozor">
        <p>
          O odsetkach przy zwrocie często się zapomina, a najemcy umieją je dziś policzyć. Opłaca się
          trzymać kaucję na osobnym koncie i przy zwrocie wysłać proste wyliczenie: kwota, okres,
          stopa, odsetki.
        </p>
      </Ramecek>

      <H2 id="zcoho">Co możesz potrącić</H2>
      <Seznam>
        <Polozka><strong>zaległy czynsz</strong> i zaległe zaliczki na usługi,</Polozka>
        <Polozka><strong>niedopłatę z rozliczenia</strong> usług,</Polozka>
        <Polozka><strong>szkody w mieszkaniu i wyposażeniu</strong> ponad normalne zużycie,</Polozka>
        <Polozka><strong>koszty wywozu rzeczy</strong>, które najemca zostawił w mieszkaniu,</Polozka>
        <Polozka><strong>karę umowną</strong>, jeśli została ważnie zastrzeżona.</Polozka>
      </Seznam>
      <P>
        Każde potrącenie musisz umieć udokumentować — fakturą, zdjęciem, odczytem liczników. Samo
        twierdzenie „mieszkanie było zdewastowane” w sądzie się nie obroni.
      </P>

      <H2 id="opotrebeni">Normalne zużycie a szkoda</H2>
      <Tabulka
        hlavicka={['Normalne zużycie (ponosisz ty)', 'Szkoda (ponosi najemca)']}
        radky={[
          ['Spłowiała farba po kilku latach', 'Duża liczba dziur po kołkach, ściany pożółkłe od dymu'],
          ['Wytarta podłoga w przechodniej części', 'Przetarta na wylot lub porysowana podłoga, plamy od wody'],
          ['Zużyta uszczelka, kapiąca bateria', 'Ułamana bateria, pęknięta umywalka'],
          ['Naturalne starzenie się zabudowy kuchennej', 'Wyrwane drzwiczki, przypalony blat'],
        ]}
      />
      <P>
        Zwykłą konserwację i drobne naprawy ponosi najemca z mocy ustawy — co dokładnie to jest, określa
        rozporządzenie rządu nr 308/2015 Sb. Od 1 stycznia 2026 drobną naprawą jest naprawa do 1 500 CZK,
        a rocznie najemca płaci najwyżej 150 CZK za metr kwadratowy mieszkania. Duże naprawy i wymiany
        pod koniec okresu użytkowania to twoja sprawa.
      </P>
      <P>
        Bez <OdkazClanek slug="predavaci-protokol">protokołu zdawczo-odbiorczego</OdkazClanek> ze
        zdjęciami nie udowodnisz, w jakim stanie było mieszkanie na początku — i wtedy nie możesz
        potrącić prawie nic.
      </P>

      <H2 id="vraceni">Kiedy i jak zwrócić kaucję</H2>
      <Seznam cislovany>
        <Polozka><strong>Odbierz mieszkanie protokolarnie</strong> i zapisz stany liczników.</Polozka>
        <Polozka><strong>Policz długi</strong> — czynsz, zaliczki, niedopłatę z rozliczenia, udokumentowaną szkodę.</Polozka>
        <Polozka><strong>Policz odsetki</strong> od kaucji za okres, w którym ją trzymałeś.</Polozka>
        <Polozka><strong>Wyślij pisemne rozliczenie kaucji</strong> — ile było, co potrącono i dlaczego, ile wraca.</Polozka>
        <Polozka><strong>Resztę przelej na konto</strong> w terminie, który macie w umowie.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Kaucja 50 000 CZK. Najemca zalega z czynszem za ostatni miesiąc 20 000 CZK i z niedopłatą
          z rozliczenia 3 400 CZK. Rozbita umywalka kosztowała według faktury 4 200 CZK. Odsetki za trzy
          lata wynoszą według wyliczenia 2 100 CZK.
        </p>
        <p>
          Zwracasz 50 000 − 20 000 − 3 400 − 4 200 + 2 100 = <strong>24 500 CZK</strong>,
          a do tego dołączasz fakturę i rozliczenie.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Jeśli czekasz na ostatnie rozliczenie usług, nie trzymaj całej kaucji. Rozsądnie jest zwrócić
          część, która na pewno nie będzie potrzebna, a resztę dorozliczyć po rozliczeniu — i mieć taki
          sposób postępowania opisany w umowie.
        </p>
      </Ramecek>

      <H2 id="spor">Gdy się nie dogadacie</H2>
      <P>
        Najemca może dochodzić zatrzymanej kaucji jak każdej innej wierzytelności. Pozycja dowodowa
        w takim sporze jest prosta: wygrywa ten, kto ma papiery. Protokół przy wprowadzeniu, protokół
        przy wyprowadzce, zdjęcia, faktury i doręczone rozliczenie kaucji.
      </P>

      <Ramecek druh="housio">
        <p>
          W Housiu masz przy umowie zapisaną wysokość kaucji i datę, kiedy ją przyjąłeś, więc przy
          zakończeniu najmu nie szukasz tego w starych e-mailach. Razem z zestawieniem faktycznie
          otrzymanych płatności złożysz z tego rozliczenie kaucji w kilka minut.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          Nie chcesz liczyć ręcznie? Skorzystaj z <OdkazKalkulacka slug="urok-z-kauce">kalkulatora odsetek od kaucji</OdkazKalkulacka> —
          liczy bezpośrednio w przeglądarce, nic nigdzie nie jest wysyłane.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 grudnia 2026" zdroje={META.zdroje} />
    </>
  )
}
