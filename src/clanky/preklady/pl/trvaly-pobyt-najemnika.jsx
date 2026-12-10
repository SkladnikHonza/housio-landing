import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'trvaly-pobyt-najemnika',
  nadpis: 'Pobyt stały najemcy w Czechach: czy może go mieć, kto jest zameldowany i jak go wymeldować',
  perex: 'Najemca może zameldować się na pobyt stały nawet bez twojej zgody, wystarczy mu umowa najmu. Co to dla ciebie oznacza, jak sprawdzić, kto jest zameldowany pod adresem, i jak unieważnić pobyt stały byłego najemcy, który się wyprowadził i nie przemeldował.',
  tema: 'kdo-bydli',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-znamena', nadpis: 'Co pobyt stały oznacza, a czego nie' },
    { id: 'prihlaseni', nadpis: 'Zameldowanie: umowa najmu wystarczy' },
    { id: 'kdo-je-hlasen', nadpis: 'Jak sprawdzić, kto jest zameldowany pod adresem' },
    { id: 'zruseni', nadpis: 'Unieważnienie pobytu stałego po zakończeniu najmu' },
    { id: 'posta-exekutor', nadpis: 'Poczta i komornik pod adresem byłego najemcy' },
    { id: 'smlouva', nadpis: 'Co uzgodnić w umowie' },
  ],
  faq: [
    {
      otazka: 'Czy najemca może zameldować się na pobyt stały bez zgody wynajmującego?',
      odpoved: 'Tak. W urzędzie meldunkowym wystarczy, że przedstawi dokument potwierdzający prawo do korzystania z mieszkania, typowo umowę najmu. Twojej zgody potrzebuje tylko ten, kto takiego dokumentu nie ma, na przykład partner najemcy, którego nie ma w umowie.',
    },
    {
      otazka: 'Czy pobyt stały daje najemcy prawo mieszkać w mieszkaniu?',
      odpoved: 'Nie. Ustawa o ewidencji ludności wyraźnie mówi, że z zameldowania na pobyt stały nie wynikają żadne prawa do obiektu ani wobec jego właściciela. To, czy może w mieszkaniu mieszkać, rozstrzyga umowa najmu, a nie dane w ewidencji ludności.',
    },
    {
      otazka: 'Jak sprawdzę, kto ma w moim mieszkaniu pobyt stały?',
      odpoved: 'Pisemnym wnioskiem do urzędu meldunkowego, czyli urzędu gminy właściwego dla adresu budynku. Urząd meldunkowy przekaże właścicielowi obiektu imię, nazwisko i datę urodzenia obywateli Czech zameldowanych pod adresem. Opłata wynosi 30 CZK za pierwszą stronę wyciągu i 10 CZK za każdą kolejną. Ewidencja prowadzi jednak pobyt dla budynku, a nie dla konkretnego mieszkania.',
    },
    {
      otazka: 'Ile kosztuje unieważnienie pobytu stałego byłego najemcy?',
      odpoved: 'Opłata administracyjna wynosi 100 CZK za każdą osobę wymienioną we wniosku. Wniosek składasz w urzędzie meldunkowym i musisz udowodnić, że najem się zakończył i że dana osoba rzeczywiście nie korzysta z mieszkania.',
    },
    {
      otazka: 'Czy komornik może zająć moje rzeczy w mieszkaniu, gdzie dłużnik ma pobyt stały?',
      odpoved: 'Komornik może spisać ruchomości w miejscu, w którym dłużnik przebywa. Gdy spisze twoje rzeczy, masz 30 dni od chwili, gdy dowiedziałeś się o spisie, na wniosek o wykreślenie rzeczy ze spisu. Własność udowadniasz na przykład umową kupna lub fakturą.',
    },
    {
      otazka: 'Czy mogę w umowie zakazać najemcy zameldowania się na pobyt stały?',
      odpoved: 'Skutecznie nie. Urząd meldunkowy do zameldowania potrzebuje tylko dokumentu potwierdzającego prawo do korzystania z mieszkania, a jest nim umowa najmu. Rozsądniej jest uzgodnić, że najemca po zakończeniu najmu niezwłocznie zamelduje się gdzie indziej.',
    },
  ],
  zdroje: [
    '§ 10 i § 12 ustawy nr 133/2000 Sb. o ewidencji ludności',
    'ustawa nr 634/2004 Sb. o opłatach administracyjnych (opłata za unieważnienie danych o miejscu pobytu stałego)',
    'Portal administracji publicznej (Portál veřejné správy): udostępnienie danych na wniosek właściciela obiektu; unieważnienie danych o miejscu pobytu stałego na wniosek',
    '§ 68 ustawy nr 120/2001 Sb., ordynacja egzekucyjna',
  ],
}

export default function TrvalyPobytNajemnika() {
  return (
    <>
      <Perex>
        Najemca wyprowadził się rok temu, ale na adres mieszkania nadal przychodzą mu koperty z banku,
        a raz zadzwonił komornik. Pobyt stały to jedna z najbardziej niezrozumianych rzeczy w najmie:
        wynajmujący boją się go bardziej, niż trzeba, a przy tym po zakończeniu najmu zapominają się nim
        zająć. Co pobyt stały naprawdę oznacza, kto może go mieć i jak się go pozbyć.
      </Perex>

      <Shrnuti>
        <li>Pobyt stały (trvalý pobyt) to dana ewidencyjna. Nie daje najemcy żadnego prawa do pozostania w mieszkaniu.</li>
        <li>Do zameldowania wystarczy mu umowa najmu, twojej zgody nie potrzebuje.</li>
        <li>Kto jest zameldowany pod adresem, przekaże ci na pisemny wniosek urząd meldunkowy. Ewidencja jest jednak prowadzona dla budynku, nie dla mieszkania.</li>
        <li>Po zakończeniu najmu możesz złożyć wniosek o unieważnienie pobytu stałego. Opłata wynosi 100 CZK za osobę.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-znamena">Co pobyt stały oznacza, a czego nie</H2>
      <P>
        Pobyt stały to adres, który obywatel ma wpisany w ewidencji ludności. Urzędy na niego
        doręczają, na jego podstawie ustala się na przykład właściwy miejscowo urząd czy obwód wyborczy. Każdy może
        mieć tylko jedno miejsce pobytu stałego, i to w budynku z numerem porządkowym lub ewidencyjnym,
        który jest przeznaczony do mieszkania, zakwaterowania lub rekreacji.
      </P>
      <P>
        Dla wynajmującego najważniejsze jest jedno zdanie ustawy. <Zakon>§ 10 ust. 2</Zakon> ustawy
        o ewidencji ludności mówi, że z zameldowania na pobyt stały <strong>nie wynikają żadne prawa
        do obiektu ani wobec jego właściciela</strong>.
      </P>
      <Tabulka
        hlavicka={['Pobyt stały najemcy…', 'Tak czy nie']}
        radky={[
          ['daje mu prawo mieszkać w mieszkaniu po zakończeniu najmu', 'nie, to określa tylko umowa najmu'],
          ['przeszkadza ci sprzedać mieszkanie lub znów je wynająć', 'nie'],
          ['oznacza, że odpowiadasz za jego długi', 'nie'],
          ['ściąga pod adres jego pocztę, urzędowe koperty i ewentualnie komornika', 'tak'],
          ['znika sam, gdy najemca się wyprowadzi', 'nie, dopóki nie zamelduje się gdzie indziej albo go nie unieważnisz'],
        ]}
      />
      <P>
        Obawa, że najemcy z pobytem stałym „nie da się wyprowadzić”, jest więc zbędna. Gdy najem
        się skończy, a najemca nie odchodzi, rozwiązujesz to tak samo jak u kogokolwiek innego, na przykład
        przez <OdkazClanek slug="rozkaz-k-vyklizeni">nakaz opróżnienia</OdkazClanek>. Pobyt stały
        niczego w tym nie zmienia.
      </P>

      <H2 id="prihlaseni">Zameldowanie: umowa najmu wystarczy</H2>
      <P>
        Kto melduje się w urzędzie meldunkowym (ohlašovna) na pobyt stały, musi udowodnić, że ma prawo do mieszkania.
        Według <Zakon>§ 10 ust. 6</Zakon> możliwości są trzy:
      </P>
      <Seznam>
        <Polozka><strong>jest właścicielem</strong>, co urząd może sprawdzić w katastrze,</Polozka>
        <Polozka>
          <strong>ma dokument potwierdzający prawo do korzystania z mieszkania</strong>, u najemcy jest to
          ważna <OdkazHeslo slug="najemni-smlouva">umowa najmu</OdkazHeslo>,
        </Polozka>
        <Polozka>
          <strong>ma zgodę osoby uprawnionej</strong>, albo z urzędowo poświadczonym podpisem, albo
          potwierdzoną bezpośrednio na formularzu meldunkowym przed urzędnikiem.
        </Polozka>
      </Seznam>
      <P>
        Najemca z umowy zamelduje się więc sam i nie musi cię pytać. Twoja zgoda nie jest potrzebna.
        Inaczej jest u osób, których nie ma w umowie, na przykład u partnerki czy dorosłego dziecka
        najemcy. One potrzebują zgody „osoby uprawnionej”, a jest nią w tym celu także sam najemca,
        bo zgodnie z prawem korzysta z mieszkania.
      </P>
      <Ramecek druh="pozor">
        <p>
          Przez to może się zdarzyć, że pod adresem twojego mieszkania jest zameldowany ktoś, o kim nie wiesz. Ustawa
          wprawdzie nakłada na urząd meldunkowy obowiązek zawiadomienia właściciela obiektu w ciągu 15 dni o zmianie liczby osób
          zameldowanych za zgodą osoby uprawnionej. Ewidencja prowadzi jednak pobyt dla budynku, nie dla mieszkania,
          a kto w budynku wielorodzinnym jest właścicielem tylko lokalu, w praktyce często o zameldowaniu się nie dowie.
        </p>
      </Ramecek>
      <P>
        Kto wszystko może mieszkać w mieszkaniu z najemcą i kiedy musi ci to zgłosić, omawia
        artykuł <OdkazClanek slug="clenove-domacnosti">Kto może mieszkać w mieszkaniu</OdkazClanek>.
        Obowiązek zgłoszenia według kodeksu cywilnego obowiązuje bez względu na to, czy ta osoba
        zameldowała się na pobyt stały.
      </P>

      <H2 id="kdo-je-hlasen">Jak sprawdzić, kto jest zameldowany pod adresem</H2>
      <P>
        Właściciel obiektu może w urzędzie meldunkowym złożyć pisemny wniosek o informację, kto jest pod adresem obiektu
        zameldowany na pobyt stały (<Zakon>§ 10 ust. 8</Zakon>). Urzędem meldunkowym jest urząd gminy właściwy dla
        adresu budynku, w większych miastach urząd dzielnicy lub obwodu.
      </P>
      <Seznam>
        <Polozka><strong>Forma:</strong> dowolny pisemny wniosek z imieniem, nazwiskiem, datą urodzenia i adresem wnioskodawcy oraz oznaczeniem urzędu meldunkowego.</Polozka>
        <Polozka><strong>Złożenie:</strong> osobiście, pocztą, przez skrzynkę danych (datová schránka) lub e-mailem z uznanym podpisem elektronicznym.</Polozka>
        <Polozka><strong>Udokumentowanie własności:</strong> nie jest potrzebne, jeśli urząd sprawdzi ją bezpłatnie w katastrze.</Polozka>
        <Polozka><strong>Co dostaniesz:</strong> imię, nazwisko i datę urodzenia każdego zameldowanego obywatela Czech.</Polozka>
        <Polozka><strong>Opłata:</strong> 30 CZK za pierwszą stronę wyciągu, 10 CZK za każdą kolejną rozpoczętą.</Polozka>
        <Polozka><strong>Doręczenie:</strong> wyciąg wysyłany pocztą przychodzi do rąk własnych.</Polozka>
      </Seznam>
      <H3>Haczyk: ewidencja zna budynek, nie mieszkanie</H3>
      <P>
        Pobyt stały ewidencjonuje się dziś dla adresu budynku, a nie dla konkretnego lokalu mieszkalnego. Przy domu
        jednorodzinnym to proste. Przy mieszkaniu w kamienicy wyciąg pokaże jednak wszystkich zameldowanych w całym budynku, a według
        rzecznika praw obywatelskich, który zwracał uwagę na ten problem w styczniu 2026 roku, o wyciąg dla budynku wielorodzinnego w praktyce może
        wnioskować tylko przedstawiciel <OdkazHeslo slug="svj">wspólnoty właścicieli</OdkazHeslo>. Właściciel lokalu często sam nie dotrze do swoich
        danych.
      </P>
      <P>
        Ministerstwo finansów i ministerstwo rozwoju regionalnego przygotowują wprowadzenie osobnej
        jednostki ewidencyjnej „mieszkanie” w rejestrze adresów, dzięki której pobyt dałoby się ewidencjonować dla konkretnego
        mieszkania. Pod koniec 2026 roku nie działa ona jednak, a termin nie jest znany. Do tego czasu najlepszą
        drogą jest porozumienie z zarządem wspólnoty, ewentualnie zapytanie bezpośrednio w urzędzie meldunkowym, jak postępują w przypadku waszego budynku.
      </P>
      <Ramecek druh="pozor">
        <p>
          Wyciąg zawiera tylko <strong>obywateli Czech</strong>. Czy pod adresem są zameldowani cudzoziemcy,
          urząd meldunkowy nie wie. W tej sprawie zwracasz się do Departamentu Polityki Azylowej i Migracyjnej (odbor azylové a migrační politiky) Ministerstwa
          Spraw Wewnętrznych.
        </p>
      </Ramecek>

      <H2 id="zruseni">Unieważnienie pobytu stałego po zakończeniu najmu</H2>
      <P>
        Z pobytu stałego się „nie wymeldowuje”. Wygasa on, gdy dana osoba zamelduje się pod innym adresem. Jeśli
        były najemca tego nie zrobi, zostanie zameldowany u ciebie nawet przez lata. Wtedy możesz złożyć wniosek o
        unieważnienie danych o miejscu pobytu stałego (zrušení údaje o místu trvalého pobytu) według <Zakon>§ 12 ustawy o ewidencji ludności</Zakon>.
      </P>
      <H3>Oba warunki muszą być spełnione jednocześnie</H3>
      <Seznam cislovany>
        <Polozka><strong>Prawo do korzystania wygasło</strong>, czyli najem się zakończył (upływem czasu, wypowiedzeniem, porozumieniem).</Polozka>
        <Polozka><strong>Dana osoba rzeczywiście nie korzysta z mieszkania</strong>, nie mieszka tam, nie ma tam rzeczy.</Polozka>
      </Seznam>
      <P>
        Wniosek może złożyć właściciel mieszkania lub budynku. Oba warunki musisz <strong>udowodnić ty</strong>,
        urząd meldunkowy sam ich nie ustala. Rozstrzyga w postępowaniu administracyjnym, a były najemca jest jego
        stroną.
      </P>
      <H3>Co dołączyć</H3>
      <Seznam>
        <Polozka>
          dokument o zakończeniu najmu: umowę na czas określony, która upłynęła, doręczone
          <OdkazClanek slug="vypoved-z-najmu"> wypowiedzenie</OdkazClanek> albo porozumienie o zakończeniu najmu,
        </Polozka>
        <Polozka>
          dowód, że nie korzysta z mieszkania: podpisany <OdkazClanek slug="predavaci-protokol">protokół
          zdawczo-odbiorczy</OdkazClanek> ze zwróconymi kluczami, nową umowę najmu z kimś innym, ewentualnie
          oświadczenia sąsiadów lub nowego najemcy,
        </Polozka>
        <Polozka>dokument potwierdzający własność, jeśli urząd nie może bezpłatnie sprawdzić jej w katastrze,</Polozka>
        <Polozka>opłatę administracyjną <strong>100 CZK za każdą osobę</strong> wymienioną we wniosku.</Polozka>
      </Seznam>
      <P>
        Gdy urząd meldunkowy uwzględni wniosek, przenosi pobyt stały danej osoby na adres siedziby urzędu meldunkowego
        z oznaczeniem „adres urzędu”. Pisma urzędowe odbiera ona wtedy tam. Wniosek można złożyć w każdej chwili,
        nie ma na to terminu.
      </P>
      <Ramecek druh="priklad">
        <p>
          Najem mieszkania zakończył się 31 maja, najemca z partnerką oddali klucze i podpisali protokół
          zdawczo-odbiorczy. We wrześniu odkrywasz, że oboje są nadal zameldowani pod adresem. Składasz jeden wniosek na obie
          osoby, dołączasz umowę na czas określony do 31 maja, protokół zdawczo-odbiorczy i nową umowę najmu
          od czerwca. Opłata wyniesie 200 CZK.
        </p>
      </Ramecek>

      <H2 id="posta-exekutor">Poczta i komornik pod adresem byłego najemcy</H2>
      <P>
        Dopóki nie unieważnisz pobytu stałego, adres twojego mieszkania jest dla urzędów, banków i wierzycieli adresem
        tej osoby. W praktyce oznacza to:
      </P>
      <Seznam>
        <Polozka>
          <strong>Koperty w skrzynce.</strong> Cudzej poczty nie otwieraj i nie wyrzucaj. Zwróć ją
          z adnotacją „adresat się wyprowadził” lub „adresat nieznany”.
        </Polozka>
        <Polozka>
          <strong>Komornik.</strong> Ruchomości może spisać tam, gdzie dłużnik przebywa, a pobyt
          stały jest dla niego pierwszym tropem. Mieszkania ci nie zabierze, ale meble i sprzęty, które należą do ciebie,
          spisać może.
        </Polozka>
        <Polozka>
          <strong>Obrona:</strong> gdy komornik spisze twoje rzeczy, składasz u niego wniosek o
          wykreślenie rzeczy ze spisu w ciągu <strong>30 dni</strong> od dnia, w którym dowiedziałeś się o spisie
          (<Zakon>§ 68 ordynacji egzekucyjnej</Zakon>). Własność udowodnisz fakturami, umową kupna
          lub spisem wyposażenia w protokole zdawczo-odbiorczym. Gdy komornik nie uwzględni wniosku, zostaje powództwo
          o wyłączenie rzeczy spod egzekucji w sądzie.
        </Polozka>
      </Seznam>
      <P>
        Najlepsza obrona jest przy tym szybka: unieważnić pobyt stały zaraz po zakończeniu najmu i przechowywać
        dokumenty o tym, co w mieszkaniu należy do ciebie.
      </P>

      <H2 id="smlouva">Co uzgodnić w umowie</H2>
      <P>
        Zakazywanie najemcy zameldowania się na pobyt stały nie ma sensu. Urząd meldunkowy potrzebuje do niego tylko
        umowy najmu, a zakaz w umowie go nie interesuje. Sens ma uregulowanie tego, co stanie się na koniec
        najmu, i posiadanie dokumentów do ewentualnego wniosku o unieważnienie.
      </P>
      <Ramecek druh="vzor">
        <p>
          „Najemca jest zobowiązany pisemnie zawiadomić wynajmującego o każdej osobie, która pod adresem mieszkania
          zamelduje się na pobyt stały. Najpóźniej w ciągu 30 dni od zakończenia najmu najemca jest zobowiązany
          zapewnić zmianę miejsca pobytu stałego swojego oraz wszystkich osób, które zameldowały się pod adresem mieszkania
          za jego zgodą. Jeśli tego nie uczyni, zwróci wynajmującemu opłaty administracyjne związane
          z wnioskiem o unieważnienie danych o miejscu pobytu stałego.”
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>Spis wyposażenia.</strong> W protokole zdawczo-odbiorczym na początku najmu
          spisz wyposażenie, które należy do ciebie. Przyda się to także wobec komornika.
        </Polozka>
        <Polozka>
          <strong>Kontakt po zakończeniu najmu.</strong> Weź od odchodzącego najemcy nowy
          adres albo przynajmniej e-mail. Ułatwi to rozliczenie opłat za usługi i zwrot
          <OdkazHeslo slug="jistota"> kaucji</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Porozumienie o zakończeniu najmu.</strong> Gdy najem kończy się porozumieniem, wpisz do niego datę
          przekazania mieszkania i wyraźnie, że najemca z dniem przekazania przestał korzystać z mieszkania. Urząd meldunkowy ma wtedy
          oba warunki na jednym papierze.
        </Polozka>
      </Seznam>
      <P>
        Karę umowną za brak przemeldowania rozważ ostrożnie: umowa z najemcą jest umową konsumencką,
        a nieproporcjonalna kara się nie utrzyma. Zwrot faktycznie zapłaconych opłat jest bezpieczniejszy.
      </P>

      <Ramecek druh="housio">
        <p>
          W Housio masz przy każdym najemcy kontakty i adres stały, a byli najemcy po
          zakończeniu najmu nie są usuwani. Gdy po roku zajmujesz się unieważnieniem pobytu stałego albo listem od komornika,
          znajdziesz przy mieszkaniu historię najemców, umowy i dokumenty, których potrzebujesz do wniosku.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 grudnia 2026" zdroje={META.zdroje} />
    </>
  )
}
