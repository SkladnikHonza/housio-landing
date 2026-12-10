import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'neplatici-najemnik',
  nadpis: 'Najemca nie płaci w Czechach: krok po kroku od pierwszego upomnienia do egzekucji',
  perex: 'Co zrobić już w pierwszym tygodniu, kiedy zająć się wypowiedzeniem, jak liczy się dług za trzy miesiące i czego unikać, żebyś z poszkodowanego nie stał się tym, kto łamie prawo.',
  tema: 'problemy',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'tyden', nadpis: 'Pierwszy tydzień: upomnienie, a nie milczenie' },
    { id: 'mesic', nadpis: 'Drugi miesiąc: pisemne wezwanie i harmonogram spłat' },
    { id: 'tri', nadpis: 'Trzy miesiące długu: wypowiedzenie' },
    { id: 'jistota', nadpis: 'Kiedy sięgnąć po kaucję' },
    { id: 'soud', nadpis: 'Pozew, nakaz zapłaty i egzekucja' },
    { id: 'vyklizeni', nadpis: 'Nowy nakaz opróżnienia (od 2026 roku)' },
    { id: 'nesmis', nadpis: 'Czego nie wolno ci robić nigdy' },
    { id: 'prevence', nadpis: 'Jak zapobiec temu przy kolejnym najemcy' },
  ],
  faq: [
    {
      otazka: 'Od ilu miesięcy długu mogę wypowiedzieć bez okresu wypowiedzenia?',
      odpoved: 'Niezapłacenie czynszu i kosztów usług za okres co najmniej trzech miesięcy ustawa wyraźnie określa jako szczególnie poważne naruszenie obowiązków. Dług nie musi dotyczyć trzech kolejnych miesięcy — decyduje jego łączna wysokość odpowiadająca trzem płatnościom.',
    },
    {
      otazka: 'Czy przed wypowiedzeniem muszę wysłać wezwanie?',
      odpoved: 'Przy wypowiedzeniu bez okresu wypowiedzenia tak — musisz wezwać najemcę do usunięcia stanu niezgodnego z prawem, czyli do zapłaty długu. Bez udokumentowanego wezwania sąd z reguły uchyli wypowiedzenie.',
    },
    {
      otazka: 'Czy mogę potrącić dług z kaucji jeszcze w trakcie najmu?',
      odpoved: 'Kaucja (jistota) zabezpiecza przede wszystkim długi przy zakończeniu najmu. Jeśli chcesz jej użyć wcześniej, musisz mieć w umowie uzgodnione także to, że najemca ją uzupełni — inaczej zostaniesz bez zabezpieczenia do końca najmu.',
    },
    {
      otazka: 'Czy opłaca się dochodzić długu w sądzie?',
      odpoved: 'Przy długu rzędu dziesiątek tysięcy koron zwykle tak — opłatę sądową i koszty zastępstwa procesowego w razie wygranej pokrywa dłużnik. Problemem nie jest wyrok, tylko ściągalność: przy dłużniku bez majątku skończysz z prawomocnym wyrokiem i bez pieniędzy.',
    },
    {
      otazka: 'Czy mogę sam wyprowadzić najemcę, gdy skończył mu się najem?',
      odpoved: 'Nie. Także po zakończeniu najmu eksmisja to sprawa sądu i komornika. Samowolne opróżnienie mieszkania, wymiana zamków czy odłączenie mediów są niezgodne z prawem i narażają cię na obowiązek naprawienia szkody.',
    },
    {
      otazka: 'Jak szybko pozbędę się najemcy z mieszkania, gdy najem się skończył, a on nie odchodzi?',
      odpoved: 'Od 1 stycznia 2026 roku sąd może wydać nakaz opróżnienia (rozkaz k vyklizení) bez rozprawy. Co najmniej 14 dni przed złożeniem wniosku musisz wysłać najemcy pisemne wezwanie do opróżnienia. Najemca ma po doręczeniu nakazu 15 dni, aby się wyprowadzić albo wnieść sprzeciw. Jeśli sprzeciwu nie wniesie, nakaz działa jak wyrok i sprawa idzie od razu do egzekucji. Jeśli go wniesie, nakaz upada, a sąd rozpatruje sprawę w zwykłym trybie.',
    },
  ],
  zdroje: ['§ 2288, § 2291 kodeksu cywilnego', 'ustawa nr 99/1963 Sb., kodeks postępowania cywilnego, w brzmieniu obowiązującym od 1.01.2026 (nakaz opróżnienia)'],
}

export default function NeplaticiNajemnik() {
  return (
    <>
      <Perex>
        Niezapłacony czynsz nie rozwiąże się sam, a każdy miesiąc czekania kosztuje pieniądze. Dobra wiadomość jest taka,
        że procedura jest dość prosta — trzeba tylko zachować kolejność kroków, inaczej wypowiedzenie upadnie
        w sądzie i zaczynasz od nowa.
      </Perex>

      <Shrnuti>
        <li>Odezwij się już w pierwszym tygodniu, a nie po miesiącu. Większość długów bierze się z bałaganu, a nie ze złej woli.</li>
        <li>Wszystko na piśmie i z dowodem doręczenia — bez tego nie masz czego przedstawić w sądzie.</li>
        <li>Dług w wysokości trzech miesięcznych płatności to szczególnie poważne naruszenie, ale wezwanie do naprawy musi przyjść wcześniej.</li>
        <li>Samowolna eksmisja czy odłączenie mediów zrobią z ciebie tego, kto łamie prawo.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="tyden">Pierwszy tydzień: upomnienie, a nie milczenie</H2>
      <P>
        Płatność nie wpłynęła w ciągu trzech dni od terminu? Napisz. Nie groźbę, tylko jedno zdanie: płatność za październik
        nie dotarła, przesyłam numer konta i symbol zmienny (variabilní symbol). Większość pierwszych przerw to zapomniane
        zlecenie stałe albo zmiana pracy — i załatwia je jedna wiadomość.
      </P>
      <Ramecek druh="pozor">
        <p>
          Łagodny początek nie oznacza nieformalnego. Także to upomnienie powinno trafić do e-maila lub SMS-a, a nie tylko
          do rozmowy telefonicznej. Później będziesz musiał udowodnić, że na dług zwracałeś uwagę wielokrotnie.
        </p>
      </Ramecek>

      <H2 id="mesic">Drugi miesiąc: pisemne wezwanie i harmonogram spłat</H2>
      <P>
        Gdy dług przechodzi na drugi miesiąc, zaostrz formę. Wyślij listem poleconym lub przez skrzynkę danych (datová schránka)
        wezwanie do zapłaty, które zawiera:
      </P>
      <Seznam>
        <Polozka>rozpisanie długu na miesiące i pozycje (czynsz, zaliczki),</Polozka>
        <Polozka>łączną kwotę i numer konta,</Polozka>
        <Polozka>termin zapłaty — rozsądne 10 do 15 dni,</Polozka>
        <Polozka>uprzedzenie, że w razie niezapłacenia przystąpisz do zakończenia najmu i windykacji.</Polozka>
      </Seznam>
      <P>
        Jeśli najemca się komunikuje i ma realny plan, harmonogram spłat się opłaca — na piśmie,
        z dokładnymi terminami i z postanowieniem, że w razie jego niedotrzymania cały dług staje się wymagalny od razu.
        Sąd i egzekucja kosztują czas, którego nie masz.
      </P>

      <H2 id="tri">Trzy miesiące długu: wypowiedzenie</H2>
      <Tabulka
        hlavicka={['Sytuacja', 'Co możesz', 'Co musi poprzedzać']}
        radky={[
          ['Dług 1–2 miesiące', 'wezwanie, harmonogram spłat', 'nic'],
          ['Dług 3 miesiące i więcej', 'wypowiedzenie bez okresu wypowiedzenia', 'udokumentowane wezwanie do naprawy'],
          ['Powtarzające się spóźnione płatności', 'wypowiedzenie z trzymiesięcznym okresem z powodu rażącego naruszenia', 'udokumentowane upomnienia'],
        ]}
      />
      <P>
        Dług odpowiadający trzem miesięcznym płatnościom czynszu i usług ustawa wyraźnie określa jako
        szczególnie poważne naruszenie obowiązków. Mimo to najpierw musi przyjść wezwanie, by najemca
        usunął stan niezgodny z prawem. Wymogi wypowiedzenia — przede wszystkim pouczenie, bez którego jest
        nieważne — omawiam
        w artykule <OdkazClanek slug="vypoved-z-najmu">o wypowiedzeniu najmu</OdkazClanek>.
      </P>

      <H2 id="jistota">Kiedy sięgnąć po kaucję</H2>
      <P>
        Kaucję z reguły rozlicza się przy zakończeniu najmu. Użyć jej wcześniej można tylko wtedy, gdy
        masz to uzgodnione w umowie wraz z obowiązkiem najemcy, by kaucję uzupełnił. Inaczej zużyjesz
        zabezpieczenie w połowie problemu i do końca najmu nie masz już nic.
      </P>
      <P>
        Jak rozlicza się kaucję i co wolno z niej potrącić, znajdziesz
        w artykule <OdkazClanek slug="jistota-kauce">o kaucji</OdkazClanek>.
      </P>

      <H2 id="soud">Pozew, nakaz zapłaty i egzekucja</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Wezwanie przedsądowe.</strong> Wysyła się je co najmniej 7 dni przed złożeniem pozwu. Bez niego
          ryzykujesz, że sąd nie przyzna ci zwrotu kosztów postępowania.
        </Polozka>
        <Polozka>
          <strong>Pozew o zapłatę.</strong> Przy jasnym długu udokumentowanym umową i wyciągami sąd
          często wydaje nakaz zapłaty bez rozprawy.
        </Polozka>
        <Polozka>
          <strong>Wniosek o opróżnienie</strong>, jeśli najemca po zakończeniu najmu się nie wyprowadził.
          Od 2026 roku istnieje na to szybszy nakaz opróżnienia — zob. kolejną część.
        </Polozka>
        <Polozka>
          <strong>Egzekucja</strong> po uprawomocnieniu — potrącenia z wynagrodzenia, konto, rzeczy ruchome,
          ewentualnie opróżnienie mieszkania.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Pieniądze ściąga się nadal równie wolno — od pierwszej niezapłaconej płatności do faktycznej zapłaty
          mijają często miesiące. Dlatego warto reagować od razu i nie pozwolić, by dług urósł do wysokości,
          której najemca już nigdy nie spłaci.
        </p>
      </Ramecek>

      <H2 id="vyklizeni">Nowy nakaz opróżnienia (od 2026 roku)</H2>
      <P>
        Kiedyś eksmisja najemcy po zakończeniu najmu trwała nawet rok. Od 1 stycznia 2026 roku sąd może
        wydać <strong>nakaz opróżnienia</strong> — bez rozprawy i bez długiego postępowania dowodowego, podobnie jak
        nakaz zapłaty przy długu. Dotyczy to tylko sytuacji, gdy najem <strong>już ważnie się zakończył</strong>{' '}
        (wypowiedzeniem, porozumieniem lub upływem okresu), a najemca mimo to zostaje.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Pisemne wezwanie do opróżnienia</strong> co najmniej 14 dni przed złożeniem wniosku. Wyślij je
          na adres do doręczeń albo ostatni znany adres, listem poleconym lub przez skrzynkę danych.
        </Polozka>
        <Polozka>
          <strong>Wniosek do sądu rejonowego</strong> właściwego dla miejsca położenia mieszkania. Dołącz umowę najmu, dowód
          zakończenia najmu (wypowiedzenie z potwierdzeniem odbioru, porozumienie), wezwanie do opróżnienia i wypis z katastru.
        </Polozka>
        <Polozka>
          <strong>15 dni dla najemcy.</strong> Nakaz doręcza mu się do rąk własnych i w ciągu 15 dni
          musi się wyprowadzić albo wnieść sprzeciw.
        </Polozka>
        <Polozka>
          <strong>Bez sprzeciwu</strong> nakaz staje się prawomocny i jest tytułem egzekucyjnym — komornik
          może opróżnić mieszkanie. <strong>Ze sprzeciwem</strong> nakaz zostaje uchylony, a sąd rozpatruje sprawę w zwykłym
          postępowaniu.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Sąd nie wyda nakazu, gdy zakończenie najmu jest sporne — typowo gdy najemca zaskarżył w sądzie
          zasadność wypowiedzenia. Dlatego tak wiele zależy od wypowiedzenia: bez błędów w wymogach i z udokumentowanym
          doręczeniem. Jak to zrobić, znajdziesz w artykule <OdkazClanek slug="vypoved-z-najmu">o wypowiedzeniu najmu</OdkazClanek>.
        </p>
      </Ramecek>

      <H2 id="nesmis">Czego nie wolno ci robić nigdy</H2>
      <Seznam>
        <Polozka><strong>Wymienić zamka</strong> ani w inny sposób uniemożliwić najemcy wejścia.</Polozka>
        <Polozka><strong>Odłączyć wody, ogrzewania lub prądu.</strong></Polozka>
        <Polozka><strong>Wynieść rzeczy</strong> ani zatrzymać ich jako „zastawu”.</Polozka>
        <Polozka><strong>Wejść do mieszkania bez zgody</strong> poza awarią.</Polozka>
        <Polozka><strong>Ujawnić długu</strong> sąsiadom lub pracodawcy.</Polozka>
      </Seznam>
      <P>
        Każdy z tych kroków zrobi z ciebie tego, kto łamie prawo — a dłużnik, który miał przegrać,
        nagle ma prawo do odszkodowania.
      </P>

      <H2 id="prevence">Jak zapobiec temu przy kolejnym najemcy</H2>
      <Seznam>
        <Polozka><strong>Kaucja w pełnej wysokości</strong>, na jaką pozwala ustawa.</Polozka>
        <Polozka><strong>Termin płatności na początku miesiąca</strong>, a nie na końcu — zyskasz miesiąc przewagi.</Polozka>
        <Polozka><strong>Symbol zmienny dla każdego mieszkania</strong>, żeby było jasne, kto zapłacił.</Polozka>
        <Polozka><strong>Sprawdzanie płatności tego samego dnia każdego miesiąca</strong> — a nie raz na kwartał.</Polozka>
        <Polozka><strong>Dokumenty potwierdzające dochód</strong> przed podpisaniem i sprawdzenie w rejestrze upadłościowym (insolvenční rejstřík), który jest publiczny i bezpłatny.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio pokazuje przy każdym miesiącu różnicę między harmonogramem płatności a tym, co naprawdę wpłynęło, więc
          niezapłacony miesiąc widzisz od razu, a nie dopiero przy szukaniu w banku. Gdy dojdzie do wezwania czy pozwu,
          wyciągniesz dług rozpisany miesiąc po miesiącu jednym eksportem.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 grudnia 2026" zdroje={META.zdroje} />
    </>
  )
}
