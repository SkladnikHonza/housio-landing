import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'pojisteni-pronajimaneho-bytu',
  nadpis: 'Ubezpieczenie wynajmowanego mieszkania w Czechach: lokal, wyposażenie i OC',
  perex: 'Co ubezpiecza wspólnota właścicieli (SVJ), a co musisz ty, dlaczego powiedzieć ubezpieczycielowi o najmie, jak działa OC z tytułu własności, czego możesz wymagać od najemcy, czy da się ubezpieczyć niepłacenie czynszu i jak na czas wypowiedzieć polisę.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'svj', nadpis: 'Co ubezpiecza budynek, a co ty' },
    { id: 'byt', nadpis: 'Ubezpieczenie mieszkania i wyposażenia' },
    { id: 'odpovednost', nadpis: 'Odpowiedzialność wynajmującego' },
    { id: 'najemnik', nadpis: 'Ubezpieczenie najemcy w umowie' },
    { id: 'najemne', nadpis: 'Czy da się ubezpieczyć niepłacenie czynszu?' },
    { id: 'vypoved', nadpis: 'Rocznica, zmiana i wypowiedzenie polisy' },
    { id: 'dane', nadpis: 'Składka w podatkach' },
  ],
  faq: [
    {
      otazka: 'Czy wynajmowanemu mieszkaniu wystarczy ubezpieczenie budynku, które płaci wspólnota?',
      odpoved: 'Zwykle nie. Polisa wspólnoty właścicieli (SVJ) chroni przede wszystkim budynek i jego części wspólne. To, co jest wewnątrz mieszkania, twoje wyposażenie i twoja odpowiedzialność za szkody wyrządzone sąsiadom nie muszą być nią automatycznie objęte. Zakres sprawdzisz w umowie ubezpieczenia wspólnoty, o którą możesz poprosić zarząd albo zarządcę.',
    },
    {
      otazka: 'Czy muszę zgłosić ubezpieczycielowi, że wynajmuję mieszkanie?',
      odpoved: 'Jeśli ubezpieczyciel pytał o to przy zawieraniu umowy albo jest to zapisane w umowie, tak. Kodeks cywilny nakazuje bez zbędnej zwłoki zgłosić zmianę okoliczności, które zwiększają ryzyko ubezpieczeniowe. Jeśli tego nie zgłosisz, ubezpieczyciel może wypowiedzieć ubezpieczenie albo obniżyć odszkodowanie.',
    },
    {
      otazka: 'Czy mogę wymagać od najemcy, żeby miał ubezpieczenie OC?',
      odpoved: 'Możesz to wpisać do umowy i w praktyce często się to robi. Ustawa nie reguluje tego wprost, a orzecznictwo w tej sprawie nie jest ugruntowane, więc traktuj to jako uzupełnienie. Najemca może polisę później anulować albo jej nie opłacić, dlatego wymagaj dokumentu nie tylko przy podpisaniu umowy, ale np. raz w roku.',
    },
    {
      otazka: 'Jak wypowiedzieć ubezpieczenie mieszkania?',
      odpoved: 'Najczęściej na koniec okresu ubezpieczenia, typowo na rocznicę. Wypowiedzenie musi dotrzeć do ubezpieczyciela co najmniej sześć tygodni wcześniej, inaczej ubezpieczenie trwa jeszcze przez kolejny okres. Poza tym można wypowiedzieć w ciągu dwóch miesięcy od zawarcia umowy z ośmiodniowym okresem wypowiedzenia i w ciągu trzech miesięcy od zgłoszenia szkody z miesięcznym.',
    },
    {
      otazka: 'Czy ubezpieczenie wynajmowanego mieszkania jest kosztem podatkowym?',
      odpoved: 'Tak, jeśli rozliczasz rzeczywiste koszty. Składka za wynajmowane mieszkanie i jego wyposażenie należy do zwykłych kosztów najmu. Przy ryczałcie niczego dodatkowo się nie odlicza, bo 30 % pokrywa wszystkie koszty. Polisę, która obejmuje także twoje życie prywatne, daj do oceny księgowej.',
    },
  ],
  zdroje: [
    '§ 2790 do 2793 oraz § 2803 do 2807 kodeksu cywilnego (zmiana ryzyka ubezpieczeniowego, wygaśnięcie ubezpieczenia)',
    '§ 2854 kodeksu cywilnego (niedoubezpieczenie)',
    '§ 10 ust. 1 rozporządzenia rządu nr 366/2013 Sb., w sprawie uregulowania niektórych kwestii związanych z zarządem budynku i gruntu',
    '§ 9 ustawy nr 586/1992 Sb., o podatkach dochodowych',
  ],
}

export default function PojisteniPronajimanehoBytu() {
  return (
    <>
      <Perex>
        Przy własnym mieszkaniu wystarczy jedna polisa i odrobina szczęścia. W wynajmowanym mieszkaniu mieszka
        ktoś inny, twojego wyposażenia używa obcy człowiek, a gdy z mieszkania wycieknie woda do sąsiadów,
        pytają ciebie. Ubezpieczenia nie da się tu załatwić jedną umową. Trzeba wiedzieć, co pokrywa budynek, co ty,
        a co najemca, i gdzie pomiędzy tym zostają dziury.
      </Perex>

      <Shrnuti>
        <li>Polisa wspólnoty chroni głównie budynek i części wspólne. Wnętrze mieszkania, wyposażenie i OC załatw sam.</li>
        <li>Powiedz ubezpieczycielowi, że wynajmujesz mieszkanie. Inaczej ryzykujesz wypowiedzenie albo niższe odszkodowanie.</li>
        <li>Ubezpieczenie OC z tytułu własności nieruchomości pokrywa szkody, które mieszkanie wyrządzi innym.</li>
        <li>Ubezpieczenia OC możesz wymagać od najemcy, ale pilnuj, czy naprawdę je ma.</li>
        <li>Polisę wypowiesz najczęściej na rocznicę. Wypowiedzenie musi dotrzeć co najmniej sześć tygodni wcześniej.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="svj">Co ubezpiecza budynek, a co ty</H2>
      <P>
        W budynku wielomieszkaniowym o ubezpieczenie budynku dba wspólnota właścicieli (SVJ). Rozporządzenie o zarządzie
        budynkiem wymienia je wprost wśród umów, które zawiera osoba odpowiedzialna za zarząd budynkiem <Zakon>§ 10 ust. 1 rozporządzenia rządu nr 366/2013 Sb.</Zakon>.
        Płacisz je w swoich wpłatach na zarząd budynkiem. Co dokładnie pokrywa, określa jednak konkretna umowa
        ubezpieczenia, a ta różni się w zależności od budynku.
      </P>
      <Tabulka
        hlavicka={['Co', 'Zwykle ubezpiecza', 'Uwaga']}
        radky={[
          ['Dach, elewacja, korytarze, winda, wspólne instalacje', 'wspólnota (ubezpieczenie budynku)', 'płacisz we wpłatach na zarząd'],
          ['Wnętrze mieszkania: podłogi, okładziny, drzwi wewnętrzne, elementy wbudowane', 'ty, ubezpieczeniem lokalu', 'zależy od polisy wspólnoty, sprawdź'],
          ['Twoje wyposażenie: zabudowa kuchenna, sprzęty, meble', 'ty, ubezpieczeniem mienia domowego albo wyposażenia', 'polisa wspólnoty nie musi go obejmować'],
          ['Szkody, które mieszkanie wyrządzi sąsiadom', 'ty, ubezpieczeniem OC z tytułu własności', 'zalanie, pożar, spadający przedmiot'],
          ['Rzeczy najemcy i jego odpowiedzialność', 'najemca', 'twoja polisa ich nie obejmie'],
        ]}
      />
      <P>
        O umowę ubezpieczenia budynku poproś zarząd albo zarządcę. Sprawdź w niej, czy ubezpiecza cały
        budynek łącznie z lokalami, czy tylko części wspólne, na jaką wartość i jaki jest udział własny. Dopiero
        wtedy wiesz, co musisz ubezpieczyć sam. W domu jednorodzinnym albo w mieszkaniu poza wspólnotą wszystko jest na tobie.
      </P>

      <H2 id="byt">Ubezpieczenie mieszkania i wyposażenia</H2>
      <P>
        Ubezpieczenie lokalu mieszkalnego pokrywa elementy budowlane mieszkania: ściany, podłogi, okna, drzwi, instalacje
        w mieszkaniu. Ubezpieczenie mienia domowego albo wyposażenia pokrywa rzeczy ruchome. Przy najmie chodzi o to, co
        zostawia w mieszkaniu wynajmujący: sprzęty, meble, kuchnię. Gdzie dokładnie leży granica, określają ogólne
        warunki ubezpieczenia. Zabudowa kuchenna może być raz elementem budowlanym, a raz wyposażeniem.
      </P>
      <H3>Powiedz, że wynajmujesz</H3>
      <P>
        Ubezpieczyciele pytają o najem, bo zmienia on ryzyko. Mieszkanie ubezpieczone jako własne lokum,
        a potem wynajęte, to dokładnie przypadek, w którym zmieniły się okoliczności podane w umowie. Ustawa
        nakazuje zgłosić taką zmianę bez zbędnej zwłoki <Zakon>§ 2790 kodeksu cywilnego</Zakon>. Jeśli tego
        nie zrobisz, ubezpieczyciel może wypowiedzieć ubezpieczenie, a przy szkodzie obniżyć odszkodowanie{' '}
        <Zakon>§ 2793 kodeksu cywilnego</Zakon>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Przejrzyj warunki ubezpieczenia także z drugiej strony: niektóre polisy mienia domowego zakładają,
          że w mieszkaniu mieszkasz ty. Mieszkanie wynajęte długoterminowo może wtedy nie spełniać warunków, na których
          oparto umowę. Zapytaj ubezpieczyciela pisemnie i zachowaj odpowiedź.
        </p>
      </Ramecek>
      <H3>Niedoubezpieczenie</H3>
      <P>
        Suma ubezpieczenia powinna odpowiadać temu, ile kosztowałaby naprawa mieszkania albo ponowny zakup wyposażenia.
        Gdy jest niższa, ubezpieczyciel obniży odszkodowanie w tej samej proporcji <Zakon>§ 2854 kodeksu cywilnego</Zakon>, jeśli
        umowa nie stanowi inaczej.
      </P>
      <Ramecek druh="priklad">
        <p>
          Wyposażenie mieszkania jest dziś warte 400 000 CZK, ale ubezpieczone jest na 200 000 CZK, bo tak
          ustawiono to dziesięć lat temu. Przy pożarze powstaje szkoda 100 000 CZK. Ubezpieczenie pokrywa
          połowę wartości, więc ubezpieczyciel zapłaci 50 000 CZK. Reszta idzie na twój koszt, choć szkoda
          była dużo niższa niż suma ubezpieczenia.
        </p>
      </Ramecek>
      <P>
        Sumę ubezpieczenia sprawdzaj więc przy każdej rocznicy, po remoncie i po większym zakupie
        wyposażenia. Niektóre umowy mają automatyczną indeksację albo postanowienie, że niedoubezpieczenia się
        nie stosuje. Warto wiedzieć, czy twoja je ma.
      </P>

      <H2 id="odpovednost">Odpowiedzialność wynajmującego</H2>
      <P>
        Ubezpieczenie OC z tytułu własności nieruchomości pokrywa szkodę, którą twoje mieszkanie wyrządzi
        komuś innemu. Typowo pęknie wężyk doprowadzający wodę i zaleje piętro niżej, ogień z mieszkania przeniesie się
        do sąsiadów albo odpadnie kawałek balkonu. Jako właściciel odpowiadasz za stan mieszkania, nawet jeśli w nim
        nie mieszkasz.
      </P>
      <Seznam>
        <Polozka>
          <strong>To nie jest OC w życiu prywatnym.</strong> Ono pokrywa to, co wyrządzisz ty jako
          osoba. Przy najmie potrzebujesz OC z tytułu własności tej konkretnej nieruchomości. Często
          zawiera się je w ramach ubezpieczenia mieszkania, ale nie automatycznie.
        </Polozka>
        <Polozka>
          <strong>Suma gwarancyjna.</strong> Zalanie kilku mieszkań albo szkoda na zdrowiu szybko dochodzi
          do milionów. Niski limit to fałszywa oszczędność.
        </Polozka>
        <Polozka>
          <strong>Szkodę z mieszkania wyrządzoną przez najemcę</strong> pokrywa przede wszystkim jego ubezpieczenie
          OC. Czy wypłaci także twoje, zależy od tego, kto za szkodę odpowiada. Dlatego warto,
          żeby obie strony były ubezpieczone.
        </Polozka>
      </Seznam>
      <P>
        Przy szkodzie ubezpieczyciel często chce zobaczyć, że instalacje były w porządku. Przydają się tu protokoły
        z przeglądów gazu i elektryki. Które są obowiązkowe, znajdziesz w artykule
        o <OdkazClanek slug="povinne-revize">obowiązkowych przeglądach</OdkazClanek>.
      </P>

      <H2 id="najemnik">Ubezpieczenie najemcy w umowie</H2>
      <P>
        Najemca ubezpiecza swoje rzeczy, czyli mienie domowe, i swoją odpowiedzialność. Twoja polisa nie obejmie
        jego rzeczy, a jego polisa nie pokrywa twojego wyposażenia, chyba że ma osobno wykupione ubezpieczenie
        OC za szkody w rzeczach najętych. To jednak oferuje tylko część ubezpieczycieli.
      </P>
      <H3>Czy możesz wymagać ubezpieczenia od najemcy?</H3>
      <P>
        Ustawa nie reguluje takiego obowiązku. Postanowienie w umowie, że najemca zawrze ubezpieczenie
        OC i na żądanie je udokumentuje, jest w praktyce powszechne. Na przykład prawnicy czeskiej organizacji
        konsumenckiej dTest uważają je za rozsądne, bo ubezpieczenie leży też w interesie najemcy. Orzecznictwo
        w tej sprawie nie jest ugruntowane, a postanowienia, które nakłada na najemcę oczywiście nieproporcjonalny obowiązek,
        się nie uwzględnia <Zakon>§ 2239 kodeksu cywilnego</Zakon>. Dlatego:
      </P>
      <Seznam>
        <Polozka>formułuj to rzeczowo: ubezpieczenie OC z rozsądnym limitem i udokumentowanie na żądanie,</Polozka>
        <Polozka>nie wiąż z tym surowych sankcji, bo spór toczyłby się wtedy właśnie wokół proporcjonalności,</Polozka>
        <Polozka>dokumentu wymagaj przy podpisaniu umowy, a potem np. raz w roku — polisę można w każdej chwili anulować albo przestać opłacać,</Polozka>
        <Polozka>licz się z tym, że ubezpieczenie nie pokrywa ani zwykłego zużycia, ani szkód umyślnych.</Polozka>
      </Seznam>
      <P>
        Ubezpieczenie najemcy nie zastępuje <OdkazClanek slug="jistota-kauce">kaucji</OdkazClanek> (jistota){' '}
        ani twojego własnego ubezpieczenia. To kolejna warstwa. Jak zbudować całą umowę, przeczytasz w artykule
        o <OdkazClanek slug="najemni-smlouva">umowie najmu</OdkazClanek>.
      </P>

      <H2 id="najemne">Czy da się ubezpieczyć niepłacenie czynszu?</H2>
      <P>
        Na czeskim rynku spotkasz się z dodatkowym ubezpieczeniem utraty czynszu. Według publicznie dostępnych warunków
        ubezpieczenia pokrywa ono jednak sytuację, gdy po ubezpieczonej szkodzie, np. pożarze albo zalaniu, z mieszkania
        nie da się korzystać i tracisz czynsz. Wypłata następuje zwykle za ograniczoną liczbę miesięcy albo do limitu.
        Na najemcę, który po prostu przestaje płacić, według tych warunków się nie rozciąga.
      </P>
      <P>
        Powszechnie dostępnego ubezpieczenia od niepłacących najemców dla małych wynajmujących nie znaleźliśmy. Jeśli
        ktoś ci je oferuje, przeczytaj warunki: co jest zdarzeniem ubezpieczeniowym, po ilu miesiącach następuje wypłata,
        jaki jest okres karencji i co musisz sam zrobić, zanim ubezpieczyciel zapłaci. Przed niepłaceniem
        skuteczniej chroni cię <OdkazClanek slug="provereni-najemnika">sprawdzenie najemcy</OdkazClanek>,
        kaucja i szybka reakcja. Co robić, gdy najemca już nie płaci, znajdziesz w artykule
        o <OdkazClanek slug="neplatici-najemnik">niepłacącym najemcy</OdkazClanek>.
      </P>

      <H2 id="vypoved">Rocznica, zmiana i wypowiedzenie polisy</H2>
      <P>
        Polisy na czas nieoznaczony z roczną składką nie da się wypowiedzieć w dowolnym momencie. Ustawa daje takie możliwości:
      </P>
      <Tabulka
        hlavicka={['Kiedy', 'Jak', 'Kiedy ubezpieczenie się kończy']}
        radky={[
          ['na koniec okresu ubezpieczenia (zwykle rocznica)', 'wypowiedzenie doręczone co najmniej 6 tygodni wcześniej', 'z końcem okresu; doręczone za późno dopiero z końcem kolejnego'],
          ['w ciągu 2 miesięcy od zawarcia umowy', 'wypowiedzenie', 'po 8 dniach'],
          ['w ciągu 3 miesięcy od zgłoszenia szkody', 'wypowiedzenie', 'po 1 miesiącu'],
          ['w każdej chwili', 'porozumienie z ubezpieczycielem', 'według porozumienia'],
        ]}
      />
      <P>
        Wynika to z <Zakon>§ 2805 i 2807 kodeksu cywilnego</Zakon>. Polisa na czas oznaczony z automatycznym
        przedłużeniem nie przedłuży się, jeśli co najmniej sześć tygodni przed końcem ją odrzucisz{' '}
        <Zakon>§ 2803 kodeksu cywilnego</Zakon>. Konkretna umowa może przewidywać dodatkowe powody, np. przy zmianie składki.
      </P>
      <Ramecek druh="pozor">
        <p>
          Nowa polisa powinna zacząć obowiązywać najpóźniej w dniu, w którym kończy się stara. Mieszkanie bez ubezpieczenia
          nawet przez tydzień to niepotrzebne ryzyko. Termin wypowiedzenia wpisz do kalendarza dwa miesiące przed rocznicą,
          żeby mieć czas porównać oferty.
        </p>
      </Ramecek>
      <P>
        Gdy nie zapłacisz składki, ubezpieczyciel wyśle ci upomnienie i da co najmniej miesiąc. Potem ubezpieczenie
        wygasa <Zakon>§ 2804 kodeksu cywilnego</Zakon>. Nie używaj tego jako sposobu na pozbycie się polisy:
        zaległa składka za miniony okres pozostaje, a mieszkanie może zostać bez ubezpieczenia wcześniej, niż
        się spodziewasz. Rocznica dotyczy też OC i mienia domowego — każda polisa może mieć inną.
      </P>

      <H2 id="dane">Składka w podatkach</H2>
      <P>
        Jeśli przy przychodach z najmu rozliczasz
        <OdkazHeslo slug="skutecne-vydaje"> rzeczywiste koszty</OdkazHeslo>, składka za
        wynajmowane mieszkanie, jego wyposażenie i OC z tytułu jego własności jest zwykłym kosztem. Zachowaj
        umowę ubezpieczenia i potwierdzenie zapłaty. Przy
        <OdkazHeslo slug="vydajovy-pausal"> ryczałcie 30 %</OdkazHeslo> składki osobno się nie odlicza,
        ryczałt pokrywa wszystkie koszty.
      </P>
      <Seznam>
        <Polozka>
          <strong>Polisa obejmująca kilka rzeczy naraz</strong>, np. mieszkanie na wynajem i własne lokum
          albo również OC w życiu prywatnym: do kosztów należy tylko część dotycząca najmu.
          Jak ją ustalić, niech oceni księgowa.
        </Polozka>
        <Polozka>
          <strong>Odszkodowanie:</strong> gdy ubezpieczyciel zapłacił ci za szkodę w mieszkaniu, wyślij
          księgowej oprócz faktury za naprawę także dokument o wypłacie, żeby wiedziała, jak to potraktować.
        </Polozka>
      </Seznam>
      <P>
        Więcej o kosztach najmu znajdziesz w artykule o <OdkazClanek slug="vydaje-z-pronajmu">rzeczywistych
        kosztach</OdkazClanek>, o <OdkazClanek slug="dane-z-pronajmu">podatkach
        od najmu</OdkazClanek> i w haśle <OdkazHeslo slug="pojisteni-nemovitosti">ubezpieczenie
        wynajmowanej nieruchomości</OdkazHeslo>.
      </P>

      <Ramecek druh="housio">
        <p>
          W Housiu zapiszesz przy każdym mieszkaniu polisy: która należy do którego mieszkania, ile kosztuje
          rocznie i kiedy się kończy. W eksporcie do Excela ubezpieczenia są w osobnym arkuszu, więc masz je
          pod ręką także dla księgowej.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 grudnia 2026" zdroje={META.zdroje} />
    </>
  )
}
