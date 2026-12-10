import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vypoved-z-najmu',
  nadpis: 'Wypowiedzenie najmu mieszkania w Czechach: przyczyny, terminy i co musi zawierać',
  perex: 'Kiedy wystarczy trzymiesięczny okres wypowiedzenia, kiedy najem można zakończyć natychmiast i dlaczego większość wypowiedzeń jest nieważna przez jedno brakujące zdanie. Z procedurą i wzorem.',
  tema: 'problemy',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 10,
  sekce: [
    { id: 'kdo', nadpis: 'Kto może wypowiedzieć i na jakich warunkach' },
    { id: 'duvody', nadpis: 'Przyczyny wypowiedzenia z trzymiesięcznym okresem' },
    { id: 'okamzita', nadpis: 'Wypowiedzenie bez okresu wypowiedzenia' },
    { id: 'nalezitosti', nadpis: 'Co musi zawierać wypowiedzenie' },
    { id: 'namitky', nadpis: 'Zastrzeżenia najemcy i sąd' },
    { id: 'vyklizeni', nadpis: 'Co jeśli najemca się nie wyprowadzi' },
    { id: 'chyby', nadpis: 'Najczęstsze błędy' },
  ],
  faq: [
    {
      otazka: 'Czy mogę wypowiedzieć najem na czas określony?',
      odpoved: 'Tylko z przyczyn ustawowych, tak samo jak przy najmie na czas nieokreślony. Przyczyna „potrzebuję mieszkania dla siebie albo krewnego” nie dotyczy jednak czasu określonego — jest zarezerwowana dla najmu na czas nieokreślony.',
    },
    {
      otazka: 'Czy przed wypowiedzeniem muszę najemcę przed czymś ostrzec?',
      odpoved: 'Przy naruszaniu obowiązków tak. Przed wypowiedzeniem bez okresu wypowiedzenia musisz wezwać najemcę, aby zaprzestał niewłaściwego zachowania lub usunął stan niezgodny z prawem. Bez wezwania sąd z reguły uchyli wypowiedzenie.',
    },
    {
      otazka: 'Od kiedy biegnie okres wypowiedzenia?',
      odpoved: 'Trzymiesięczny okres wypowiedzenia biegnie od pierwszego dnia miesiąca kalendarzowego następującego po miesiącu, w którym wypowiedzenie dotarło do drugiej strony. Wypowiedzenie doręczone 20 maja oznacza więc koniec najmu z dniem 31 sierpnia.',
    },
    {
      otazka: 'Co jeśli najemca nie odbierze wypowiedzenia?',
      odpoved: 'Decyduje dotarcie, nie odebranie. Przesyłkę doręczoną na adres mieszkania z reguły uważa się za doręczoną, nawet jeśli adresat jej nie odbierze. Dlatego ważne jest, żeby wysyłać na właściwy adres i udokumentować doręczenie.',
    },
    {
      otazka: 'Czy mogę najemcy wymienić zamek albo wyłączyć wodę?',
      odpoved: 'Nie. To samopomoc, na którą ustawa nie pozwala, i stawiasz się tym w roli tego, kto narusza prawo — łącznie z odszkodowaniem. Eksmisją zajmuje się sąd, a następnie komornik.',
    },
  ],
  zdroje: ['§ 2286–§ 2296 kodeksu cywilnego'],
}

export default function VypovedZNajmu() {
  return (
    <>
      <Perex>
        Wypowiedzenie najmu mieszkania (výpověď z nájmu) to jedna z niewielu rzeczy, w których błąd
        formalny kosztuje trzy miesiące. Ustawa chroni najemcę jako słabszą stronę i daje mu prawo
        do sądowej kontroli wypowiedzenia — dlatego przyczyny i elementy wypowiedzenia są ściśle
        określone.
      </Perex>

      <Shrnuti>
        <li>Najemca może wypowiedzieć najem na czas nieokreślony bez przyczyny, ty zawsze potrzebujesz przyczyny ustawowej.</li>
        <li>Wypowiedzenie musi być pisemne, musi zawierać przyczynę i pouczenie o prawie do wniesienia zastrzeżeń — inaczej jest nieważne.</li>
        <li>Okres wypowiedzenia to trzy miesiące i biegnie od pierwszego dnia następnego miesiąca.</li>
        <li>Przy zaległości za co najmniej trzy miesiące można wypowiedzieć bez okresu wypowiedzenia, ale dopiero po wezwaniu do usunięcia naruszenia.</li>
        <li>Najemca ma dwa miesiące na to, żeby wnieść do sądu o kontrolę.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Kto może wypowiedzieć i na jakich warunkach</H2>
      <Tabulka
        hlavicka={['', 'Najemca', 'Wynajmujący']}
        radky={[
          ['Czas nieokreślony', 'bez przyczyny, 3 miesiące', 'tylko z przyczyny ustawowej, 3 miesiące'],
          ['Czas określony', 'przy istotnej zmianie okoliczności', 'tylko z przyczyny ustawowej'],
          ['Szczególnie poważne naruszenie', '—', 'bez okresu wypowiedzenia, po wezwaniu do usunięcia naruszenia'],
        ]}
      />
      <P>
        Wypowiedzenie musi zawsze dotrzeć do drugiej strony na piśmie. Obowiązuje zasada dotarcia:
        decyduje chwila, w której przesyłka trafiła do sfery adresata, a nie to, kiedy ją odebrał.
      </P>

      <H2 id="duvody">Przyczyny wypowiedzenia z trzymiesięcznym okresem</H2>
      <P>
        Zgodnie z <Zakon>§ 2288</Zakon> możesz wypowiedzieć najem, jeśli:
      </P>
      <Seznam>
        <Polozka><strong>najemca rażąco naruszył swój obowiązek</strong> — typowo zaległość z czynszem lub opłatami za usługi, niezgłoszenie podnajmu, niszczenie mieszkania;</Polozka>
        <Polozka><strong>został skazany za umyślne przestępstwo</strong> popełnione na szkodę wynajmującego, członka jego gospodarstwa domowego, osoby mieszkającej w budynku albo cudzego mienia w budynku;</Polozka>
        <Polozka><strong>mieszkanie ma zostać opróżnione</strong>, bo ze względu na interes publiczny trzeba z nim postąpić tak, że nie można go dalej użytkować;</Polozka>
        <Polozka><strong>istnieje inna podobnie poważna przyczyna</strong> wypowiedzenia najmu.</Polozka>
      </Seznam>
      <P>
        Przy najmie <strong>na czas nieokreślony</strong> możesz dodatkowo wypowiedzieć, gdy potrzebujesz
        mieszkania dla siebie albo dla swojego małżonka, który się rozwiódł, albo dla krewnego w linii
        prostej lub rodzeństwa. Uważaj: mieszkanie musisz potem rzeczywiście wykorzystać w podanym celu —
        inaczej najemcy przysługuje odszkodowanie.
      </P>

      <H2 id="okamzita">Wypowiedzenie bez okresu wypowiedzenia</H2>
      <P>
        Zgodnie z <Zakon>§ 2291</Zakon> możesz wypowiedzieć najem bez okresu wypowiedzenia, gdy najemca
        narusza swoje obowiązki <strong>w sposób szczególnie poważny</strong>. Ustawa sama wymienia:
      </P>
      <Seznam>
        <Polozka>niezapłacenie czynszu i kosztów usług za okres <strong>co najmniej trzech miesięcy</strong>,</Polozka>
        <Polozka>niszczenie mieszkania lub budynku w sposób poważny albo nieodwracalny,</Polozka>
        <Polozka>wyrządzanie innych poważnych szkód lub uciążliwości wynajmującemu albo osobom mieszkającym w budynku,</Polozka>
        <Polozka>nieuprawnione korzystanie z mieszkania w inny sposób lub w innym celu, niż uzgodniono.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Najpierw wezwanie, dopiero potem wypowiedzenie.</strong> Przed wypowiedzeniem bez
          okresu wypowiedzenia musisz wezwać najemcę, aby zaprzestał niewłaściwego zachowania lub
          usunął stan niezgodny z prawem. Bez udokumentowanego wezwania sąd z reguły uchyli
          wypowiedzenie, nawet jeśli dług naprawdę istnieje.
        </p>
      </Ramecek>
      <P>
        Zaległość za trzy miesiące nie musi przypadać na kolejne miesiące — decyduje łączny dług
        odpowiadający trzem miesięcznym płatnościom. Praktyczną procedurę wobec niepłacącego najemcy
        opisuję w artykule <OdkazClanek slug="neplatici-najemnik">o niepłacącym najemcy</OdkazClanek>.
      </P>

      <H2 id="nalezitosti">Co musi zawierać wypowiedzenie</H2>
      <Seznam cislovany>
        <Polozka><strong>Formę pisemną</strong> i oznaczenie obu stron oraz mieszkania.</Polozka>
        <Polozka><strong>Konkretną przyczynę wypowiedzenia</strong> opisaną faktycznie — nie tylko odesłanie do paragrafu. „Zaległość z czynszem za okres od czerwca do sierpnia 2026 w wysokości 60 000 CZK” to opis faktów, „rażące naruszenie obowiązków” już nie.</Polozka>
        <Polozka><strong>Pouczenie o prawie do wniesienia zastrzeżeń</strong> i do złożenia wniosku o sądową kontrolę zasadności wypowiedzenia. <strong>Bez pouczenia wypowiedzenie jest nieważne</strong> — to najczęstszy powód, dla którego wypowiedzenia upadają.</Polozka>
        <Polozka><strong>Podpis</strong> i udokumentowane doręczenie.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          „Pouczenie: Ma Pan/Pani prawo wnieść zastrzeżenia wobec niniejszego wypowiedzenia i złożyć
          do sądu wniosek o zbadanie jego zasadności w terminie dwóch miesięcy od dnia, w którym
          wypowiedzenie zostało Panu/Pani doręczone.”
        </p>
      </Ramecek>

      <H2 id="namitky">Zastrzeżenia najemcy i sąd</H2>
      <P>
        Najemca ma prawo w ciągu dwóch miesięcy od doręczenia wypowiedzenia złożyć do sądu wniosek
        o zbadanie, czy wypowiedzenie jest zasadne. Do rozstrzygnięcia sądu najem biegnie dalej zgodnie
        z okresem wypowiedzenia — wypowiedzenie nie zostaje więc wstrzymane, ale jeśli sąd orzeknie
        na korzyść najemcy, najem trwa dalej.
      </P>
      <P>
        W praktyce oznacza to, że nie opłaca się liczyć na datę opróżnienia mieszkania wcześniej, niż
        upłynie ten dwumiesięczny termin.
      </P>

      <H2 id="vyklizeni">Co jeśli najemca się nie wyprowadzi</H2>
      <Seznam cislovany>
        <Polozka><strong>Pisemne wezwanie do opróżnienia mieszkania</strong> z terminem i ostrzeżeniem o odszkodowaniu za korzystanie z mieszkania bez tytułu prawnego. Wyślij je co najmniej 14 dni przed złożeniem pozwu do sądu.</Polozka>
        <Polozka><strong>Pozew o opróżnienie mieszkania</strong> do sądu rejonowego właściwego według położenia mieszkania. Od 1 stycznia 2026 sąd może wydać nakaz opróżnienia bez rozprawy — najemca ma wtedy 15 dni na wyprowadzkę albo sprzeciw. Procedurę omawiam w artykule <OdkazClanek slug="neplatici-najemnik">o niepłacącym najemcy</OdkazClanek>.</Polozka>
        <Polozka><strong>Egzekucja przez opróżnienie</strong>, którą przeprowadza komornik sądowy po prawomocnym nakazie lub wyroku.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Wymiana zamków, wyłączenie wody albo wyniesienie rzeczy to niedozwolona samopomoc. Stawiasz
          się tym w pozycji tego, kto narusza prawo — i do długu najemcy dokładasz własną
          odpowiedzialność za szkodę.
        </p>
      </Ramecek>

      <H2 id="chyby">Najczęstsze błędy</H2>
      <Seznam>
        <Polozka>brak pouczenia o prawie do wniesienia zastrzeżeń,</Polozka>
        <Polozka>ogólnie sformułowana przyczyna bez opisu faktów,</Polozka>
        <Polozka>wypowiedzenie bez wcześniejszego wezwania do usunięcia naruszenia,</Polozka>
        <Polozka>przyczyna wypowiedzenia, która jest w umowie, ale ustawa jej nie zna,</Polozka>
        <Polozka>nieudokumentowane doręczenie — e-mail bez potwierdzenia w sądzie się nie obroni,</Polozka>
        <Polozka>liczenie okresu wypowiedzenia od dnia doręczenia zamiast od pierwszego dnia następnego miesiąca.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio trzyma przy każdej umowie harmonogram płatności i faktycznie otrzymane płatności
          w podziale na miesiące. Gdy dojdzie do wypowiedzenia, masz dług udokumentowany miesiąc po
          miesiącu zamiast domysłów z wyciągów — a pulpit ostrzeże cię o niezapłaconych miesiącach,
          zanim zrobią się z nich trzy.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 grudnia 2026" zdroje={META.zdroje} />
    </>
  )
}
