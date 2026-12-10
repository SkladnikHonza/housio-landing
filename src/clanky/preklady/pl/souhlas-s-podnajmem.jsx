import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'souhlas-s-podnajmem',
  nadpis: 'Zgoda na podnajem w Czechach: milczysz miesiąc — zgodziłeś się',
  perex: 'Najemca poprosił na piśmie o zgodę na podnajem, a ty odłożyłeś to na później. Po miesiącu zgoda obowiązuje, choć niczego nie podpisałeś. Jak działa ten termin, kiedy nie biegnie i co napisać, gdy zgodę dać chcesz — ale z warunkami.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 7,
  sekce: [
    { id: 'lhuta', nadpis: 'Miesiąc milczenia oznacza zgodę' },
    { id: 'kdy-nebezi', nadpis: 'Kiedy termin nie biegnie' },
    { id: 'odmitnout', nadpis: 'Jak odmówić zgody' },
    { id: 'podminky', nadpis: 'Zgoda z warunkami' },
    { id: 'co-dal', nadpis: 'Czego pilnować przy podnajmie' },
  ],
  faq: [
    {
      otazka: 'Czy naprawdę zgoda obowiązuje, jeśli nie odpowiem na prośbę?',
      odpoved: 'Tak. Zgodnie z § 2275 ust. 2 kodeksu cywilnego zgodę uważa się za udzieloną, jeśli wynajmujący nie wypowie się w sprawie pisemnej prośby w terminie jednego miesiąca. Wyjątkiem jest sytuacja, gdy w umowie najmu uzgodniono zakaz podnajmu.',
    },
    {
      otazka: 'Czy prośba o zgodę musi być pisemna?',
      odpoved: 'Tak, ustawa wymaga formy pisemnej dla prośby i dla zgody. Ustna prośba nie uruchamia więc miesięcznego terminu — ale poleganie na tym jest ryzykowne, bo e-mail bywa uznawany za formę pisemną.',
    },
    {
      otazka: 'Czy mogę w umowie całkowicie zakazać podnajmu?',
      odpoved: 'Zakaz podnajmu można uzgodnić i ma on ten skutek, że wyłącza zasadę o milczącej zgodzie. Nie dotyczy jednak podnajmu części mieszkania, w którym najemca sam stale mieszka — to prawo daje mu bezpośrednio ustawa.',
    },
    {
      otazka: 'Od kiedy liczy się miesiąc?',
      odpoved: 'Od doręczenia prośby, a nie od jej wysłania. Gdy najemca wyśle ci prośbę e-mailem, termin biegnie od chwili, gdy dotarła do twojej sfery — czyli praktycznie od doręczenia do skrzynki, a nie od przeczytania.',
    },
    {
      otazka: 'Co jeśli dam zgodę, a podnajemca zniszczy mieszkanie?',
      odpoved: 'Odpowiada przed tobą najemca, nie podnajemca. Z podnajemcą nie łączy cię umowa, więc szkodę załatwiasz z najemcą i możesz ją pokryć z kaucji. Obowiązuje to niezależnie od tego, czy zgodę dałeś, czy nie.',
    },
  ],
  zdroje: ['§ 2274–§ 2278 kodeksu cywilnego'],
}

export default function SouhlasSPodnajmem() {
  return (
    <>
      <Perex>
        Większość wynajmujących nie wie, że na prośbę o zgodę na podnajem (podnájem) musi odpowiedzieć.
        Ustawa odpowiada za nich sama — i odpowiada twierdząco.
      </Perex>

      <Shrnuti>
        <li>Prośba i zgoda muszą być pisemne.</li>
        <li>Jeśli nie odpowiesz w ciągu miesiąca, zgodę uważa się za udzieloną.</li>
        <li>Uzgodniony zakaz podnajmu wyłącza tę zasadę.</li>
        <li>Podnajmu części mieszkania, w którym najemca mieszka, zgoda w ogóle nie dotyczy.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="lhuta">Miesiąc milczenia oznacza zgodę</H2>
      <P>
        <Zakon>§ 2275</Zakon> ust. 2 jest krótki i ma dla wynajmującego nieprzyjemny finał: prośba
        o udzielenie zgody i sama zgoda wymagają formy pisemnej, a jeśli wynajmujący nie wypowie się
        w sprawie prośby w terminie jednego miesiąca, <strong>zgodę uważa się za udzieloną</strong>.
      </P>
      <P>
        Nie jest więc tak, że masz prawo milczeć. Milczenie jest w tym przypadku zgodą.
      </P>
      <Ramecek druh="priklad">
        <p>
          3 marca przychodzi do ciebie e-mail: „Wyprowadziłem się za pracą do Brna, mieszkanie chętnie
          podnająłbym do końca najmu koledze. Proszę o zgodę.” Nie odpowiadasz, bo chcesz to przemyśleć,
          a potem o tym zapominasz.<br />
          4 kwietnia zgoda jest udzielona. Najemca może podnająć mieszkanie, a ty nic z tym nie
          zrobisz — zarzucić mu podnajmu bez zgody już nie możesz.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Termin biegnie od <strong>doręczenia</strong> prośby, a nie od chwili, gdy ją przeczytasz.
          E-mail doręczony do skrzynki, do której zaglądasz raz na dwa tygodnie, uruchamia termin
          tak samo.
        </p>
      </Ramecek>

      <H2 id="kdy-nebezi">Kiedy termin nie biegnie</H2>
      <Tabulka
        hlavicka={['Sytuacja', 'Czy biegnie miesięczny termin?']}
        radky={[
          ['Prośba o podnajem całego mieszkania, bez zakazu w umowie', 'tak — milczenie = zgoda'],
          ['W umowie uzgodniono zakaz podnajmu', 'nie — milczenie nie oznacza zgody'],
          ['Podnajem części mieszkania, najemca tam mieszka', 'zgoda w ogóle nie jest wymagana'],
          ['Ustna prośba', 'ustawa wymaga formy pisemnej'],
        ]}
      />
      <P>
        Drugi wiersz to ten, dla którego opłaca się mieć zakaz podnajmu w umowie — nawet jeśli wiesz,
        że zgodę najpewniej dasz. Nie chodzi o to, żeby podnajem uniemożliwić, tylko o to, żeby
        decydowała o nim twoja odpowiedź, a nie kalendarz.
      </P>
      <P>
        Trzeci wiersz przypomina, czego zakaz nigdy nie obejmie: podnajem części mieszkania, w którym
        najemca sam stale mieszka, umożliwia mu bezpośrednio <Zakon>§ 2274</Zakon>. Różnice między
        obiema sytuacjami omawia <OdkazClanek slug="podnajem">artykuł o podnajmie</OdkazClanek>.
      </P>

      <H2 id="odmitnout">Jak odmówić zgody</H2>
      <P>
        Ustawa nie nakłada na ciebie obowiązku uzasadnienia odmowy. Wystarczy wypowiedzieć się
        w terminie, i to na piśmie. Z praktycznego punktu widzenia uzasadnienie się jednak opłaca —
        zmniejsza prawdopodobieństwo, że najemca i tak to zrobi.
      </P>
      <Ramecek druh="vzor">
        <p>
          „W odpowiedzi na Pana prośbę z dnia 3 marca 2026 o zgodę na oddanie mieszkania w podnajem
          informuję, że zgody nie udzielam. Umowa najmu została zawarta z uwagi na Pana osobę i nie
          przewiduje oddania mieszkania osobie trzeciej. Zwracam uwagę, że oddanie mieszkania
          w podnajem bez zgody wynajmującego jest zgodnie z § 2276 kodeksu cywilnego rażącym
          naruszeniem obowiązków najemcy.”
        </p>
      </Ramecek>
      <P>
        Wyślij to tak, żebyś umiał udowodnić doręczenie. Przy e-mailu zachowaj wysłaną wiadomość,
        list wysyłaj poleconym.
      </P>

      <H2 id="podminky">Zgoda z warunkami</H2>
      <P>
        Między „tak” a „nie” jest trzecia możliwość, z której ludzie nie korzystają: zgoda na konkretną
        osobę i na konkretnych warunkach. Zwykle jest to rozsądniejsze niż odmowa — najemca, który się
        wyprowadził, i tak będzie mieszkanie jakoś wykorzystywał.
      </P>
      <Ramecek druh="vzor">
        <p>
          „Udzielam zgody na oddanie mieszkania w podnajem panu Janowi Novákowi, ur. …, na czas do
          zakończenia najmu. Zgoda dotyczy wyłącznie wskazanej osoby; podnajem innej osobie wymaga
          nowej zgody. Najemca pozostaje odpowiedzialny wobec wynajmującego za wykonanie wszystkich
          obowiązków z umowy najmu, w tym zapłatę czynszu i naprawienie szkody. Najemca przedłoży
          wynajmującemu kopię umowy podnajmu w ciągu 14 dni od jej zawarcia.”
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>Konkretna osoba.</strong> Ogólna zgoda „na podnajem” odbiera ci kontrolę nad tym,
          kto będzie się w mieszkaniu zmieniał.
        </Polozka>
        <Polozka>
          <strong>Ograniczenie do czasu najmu.</strong> Podnajem i tak
          zgodnie z <Zakon>§ 2277</Zakon> kończy się z najmem, ale na piśmie jest to jaśniejsze —
          zwłaszcza dla podnajemcy, który zobaczy umowę.
        </Polozka>
        <Polozka>
          <strong>Przedłożenie umowy podnajmu.</strong> Będziesz wiedział, za ile mieszka się w twoim
          mieszkaniu i kto tam jest.
        </Polozka>
      </Seznam>

      <H2 id="co-dal">Czego pilnować przy podnajmie</H2>
      <Seznam>
        <Polozka>
          <strong>Zaliczki na usługi.</strong> Jeśli zmieni się liczba osób, przestaną się zgadzać.
          Wodę i odpady
          <OdkazHeslo slug="rozuctovani"> rozliczasz</OdkazHeslo> według liczby osób, a niedopłatę
          ściąga się trudniej niż wyższą zaliczkę.
        </Polozka>
        <Polozka>
          <strong>Kaucja pokrywa dług najemcy.</strong> Podnajemca prawnie nie jest ci nic winien —
          jest winien najemcy. Z <OdkazClanek slug="jistota-kauce">kaucji</OdkazClanek> potrącasz więc
          to, co jest winien najemca, łącznie ze szkodą wyrządzoną przez podnajemcę.
        </Polozka>
        <Polozka>
          <strong>Nie traktuj podnajemcy jak najemcy.</strong> Nie przyjmuj od niego płatności
          bezpośrednio i nie ustalaj z nim warunków korzystania z mieszkania. Mogłoby to stworzyć
          wrażenie, że powstał między wami stosunek najmu.
        </Polozka>
        <Polozka>
          <strong>Krótkoterminowe zakwaterowanie to nie podnajem.</strong> To usługa zakwaterowania
          z innymi obowiązkami i w umowie najmu wyłącza się ją osobno —
          zob. <OdkazClanek slug="kratkodoby-pronajem">artykuł o wynajmie krótkoterminowym</OdkazClanek>.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Zgodę na podnajem i umowę podnajmu zapisz w Housiu przy umowie najmu. Za dwa lata, gdy
          trzeba będzie ustalić, kto właściwie mieszkał w mieszkaniu i od kiedy, będzie to jedyne
          miejsce, gdzie to znajdziesz.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 października 2026" zdroje={META.zdroje} />
    </>
  )
}
