import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'najemni-smlouva',
  nadpis: 'Umowa najmu mieszkania w Czechach: co musi zawierać (a czego prawo nie przepuści)',
  perex: 'Obowiązkowe elementy, limit kaucji i kary umownej, postanowienia, których się nie uwzględnia, oraz to, co warto dopisać do umowy. Ze strukturą, według której sprawdzisz umowę w dziesięć minut.',
  tema: 'smlouva',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 10,
  sekce: [
    { id: 'povinne', nadpis: 'Co musi być w umowie' },
    { id: 'navic', nadpis: 'Czego prawo nie wymaga, ale ty tego chcesz' },
    { id: 'jistota', nadpis: 'Kaucja i kara umowna: wspólny limit' },
    { id: 'nesmi', nadpis: 'Postanowienia, których się nie uwzględnia' },
    { id: 'doba', nadpis: 'Czas oznaczony, nieoznaczony i automatyczne przedłużenie' },
    { id: 'predani', nadpis: 'Przekazanie mieszkania i liczniki' },
    { id: 'kontrola', nadpis: 'Lista kontrolna przed podpisem' },
  ],
  faq: [
    {
      otazka: 'Czy umowa najmu musi być pisemna?',
      odpoved: 'Tak, przy najmie mieszkania prawo wymaga formy pisemnej. Jeśli umowa nie jest pisemna, ale najemca w dobrej wierze korzysta z mieszkania co najmniej trzy lata, wynajmujący nie może podnieść nieważności z powodu braku formy. W praktyce na ustnej umowie zawsze traci ten, kto nie ma czym się wykazać.',
    },
    {
      otazka: 'Czy mogę zabronić najemcy zameldowania się w mieszkaniu na pobyt stały?',
      odpoved: 'Nie. Pobyt stały (trvalý pobyt) to dana ewidencyjna i zakaz w umowie najmu nie ma skutków. Zameldowanie na pobyt stały w żaden sposób nie daje prawa do mieszkania, a po zakończeniu najmu adres przemeldowuje się niezależnie od tego, co jest w umowie.',
    },
    {
      otazka: 'Czy mogę ograniczyć liczbę osób w mieszkaniu?',
      odpoved: 'Tak, rozsądną liczbę osób w stosunku do wielkości mieszkania możesz uzgodnić. Nie możesz jednak zabronić najemcy przyjęcia do siebie osoby bliskiej — o przyjęciu kolejnego członka gospodarstwa domowego musi cię poinformować bez zbędnej zwłoki.',
    },
    {
      otazka: 'Co jeśli najemca podpisze coś, czego prawo zabrania?',
      odpoved: 'Takiego postanowienia się nie uwzględnia — podpis niczego tu nie zmienia. Reszta umowy pozostaje jednak w mocy, więc jedno wadliwe zdanie nie obala całej umowy.',
    },
    {
      otazka: 'Czy mogę w umowie ustalić, że drobne naprawy opłaca najemca?',
      odpoved: 'Bieżąca konserwacja i drobne naprawy obciążają najemcę z mocy prawa nawet bez postanowienia w umowie. Co jest drobną naprawą i bieżącą konserwacją, określa rozporządzenie rządu nr 308/2015 Sb. Od 1 stycznia 2026 obowiązują nowe limity: jedna drobna naprawa do 1 500 CZK i rocznie najwyżej 150 CZK za m² mieszkania. W umowie odwołaj się do rozporządzenia „w obowiązującym brzmieniu”, a nie do stałej kwoty — przy starych umowach z wpisanym tysiącem koron jest sporne, czy nie obowiązuje nadal właśnie ta kwota.',
    },
  ],
  zdroje: ['§ 2235 i nast. kodeksu cywilnego', 'rozporządzenie rządu nr 308/2015 Sb., w brzmieniu rozporządzenia nr 493/2025 Sb.'],
}

export default function NajemniSmlouva() {
  return (
    <>
      <Perex>
        Umowa najmu mieszkania nie musi być skomplikowana. Musi jednak zawierać kilka rzeczy, bez których
        trudno udowodnić, co zostało uzgodnione — i nie może zawierać postanowień, których prawo po prostu
        nie uwzględnia, nawet jeśli najemca je podpisze.
      </Perex>

      <Shrnuti>
        <li>Umowa musi być pisemna i musi z niej jasno wynikać kto, co, za ile i na jak długo.</li>
        <li>Kaucja (jistota) i kara umowna łącznie nie mogą przekroczyć trzykrotności miesięcznego czynszu.</li>
        <li>Zakaz pobytu stałego, zrzeczenie się praw najemcy i przyczyny wypowiedzenia ponad to, co przewiduje ustawa, są bezskuteczne.</li>
        <li>Najem na czas oznaczony po trzech miesiącach milczenia przedłuża się automatycznie.</li>
        <li>Protokół zdawczo-odbiorczy nie jest obowiązkowy, ale to najtańsze zabezpieczenie, jakie masz.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="povinne">Co musi być w umowie</H2>
      <P>
        Najem mieszkania reguluje <Zakon>§ 2235 i nast. kodeksu cywilnego</Zakon> (ustawa nr 89/2012 Sb.),
        a umowa musi być pisemna. Minimum, bez którego się nie obejdziesz:
      </P>
      <Seznam>
        <Polozka>
          <strong>Strony umowy.</strong> Imię i nazwisko, data urodzenia i adres obu stron. Gdy wynajmującym jest
          firma — nazwa, numer identyfikacyjny (IČO) i siedziba. Przy kilku współwłaścicielach wszyscy albo ten,
          kto ma pełnomocnictwo.
        </Polozka>
        <Polozka>
          <strong>Przedmiot najmu.</strong> Dokładne oznaczenie mieszkania — numer lokalu, adres, piętro,
          układ, powierzchnia użytkowa i to, co należy do mieszkania (piwnica, miejsce parkingowe, komórka lokatorska, wyposażenie).
        </Polozka>
        <Polozka>
          <strong>Czynsz.</strong> Konkretna kwota albo przynajmniej sposób, w jaki się ją ustali. Czynsz
          i zaliczki na usługi podawaj osobno — potrzebujesz tego przy rozliczeniu i przy podatkach.
        </Polozka>
        <Polozka>
          <strong>Usługi i zaliczki.</strong> Jakie usługi zapewniasz, jakie są zaliczki i jak będą
          rozliczane. Czego nie ma w umowie, tego nie możesz najemcy później doliczyć.
        </Polozka>
        <Polozka>
          <strong>Czas trwania najmu.</strong> Na czas oznaczony z konkretną datą albo na czas nieoznaczony.
          Gdy w umowie tego brakuje, obowiązuje najem na czas nieoznaczony.
        </Polozka>
        <Polozka>
          <strong>Termin i sposób płatności.</strong> Do którego dnia, na jakie konto i z jakim symbolem
          zmiennym (variabilní symbol). Bez symbolu zmiennego przy kilku mieszkaniach trudno przypisać, kto co zapłacił.
        </Polozka>
      </Seznam>

      <H2 id="navic">Czego prawo nie wymaga, ale ty tego chcesz</H2>
      <Tabulka
        hlavicka={['Postanowienie', 'Dlaczego się opłaca']}
        radky={[
          ['Liczba osób w mieszkaniu', 'Decyduje o zaliczkach na wodę i odpady i daje ci wiedzę, kto w mieszkaniu mieszka'],
          ['Stan liczników przy przekazaniu', 'Bez niego pierwsze rozliczenie robi się na oko'],
          ['Zasady dotyczące zwierząt domowych', 'Zakazać trzymania zwierzęcia się nie da, ale możesz uzgodnić warunki i sprzątanie'],
          ['Zgoda na podnajem', 'Bez niej najemca może podnająć część mieszkania nawet bez twojej wiedzy, jeśli sam w nim mieszka'],
          ['Kontakt w razie awarii', 'Oszczędzi szkody, gdy w niedzielę wieczorem pęknie pion'],
          ['Odwołanie do karty ewidencyjnej', 'Pozwala zmieniać zaliczki bez aneksu do umowy'],
        ]}
      />
      <P>
        Ostatni wiersz jest ważniejszy, niż się wydaje. Bez zdania, że wysokość zaliczek ustala się w karcie
        ewidencyjnej (evidenční list), każdą zmianę zaliczek musisz robić aneksem. Szczegóły omawiam
        w artykule <OdkazClanek slug="evidencni-list">o karcie ewidencyjnej</OdkazClanek>.
      </P>

      <H2 id="jistota">Kaucja i kara umowna: wspólny limit</H2>
      <P>
        Kaucję (jistota) prawo dopuszcza, ale ogranicza jej wysokość. Według <Zakon>§ 2254</Zakon> kaucja
        <em> razem z karą umowną</em> może wynieść najwyżej trzykrotność miesięcznego czynszu.
        Możliwość zastrzeżenia kary umownej wróciła do ustawy nowelizacją obowiązującą od 1 lipca 2020 —
        właśnie z tym wspólnym limitem.
      </P>
      <Ramecek druh="priklad">
        <p>
          Czynsz 20 000 CZK. Kaucja i kara umowna łącznie nie mogą przekroczyć
          <strong> 60 000 CZK</strong>. Jeśli weźmiesz kaucję 50 000 CZK, na kary umowne zostaje
          10 000 CZK.
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>Z kaucji pokrywasz zaległy czynsz, zaległości za usługi i szkody ponad zwykłe zużycie.</Polozka>
        <Polozka>Po zakończeniu najmu ją zwracasz — pomniejszoną o to, co najemca jest ci zasadnie winien.</Polozka>
        <Polozka>Najemca ma z mocy prawa prawo do odsetek od kaucji od chwili jej wpłacenia, nawet jeśli umowa o nich milczy.</Polozka>
      </Seznam>
      <P>
        Więcej o tym, z czego wolno ci potrącić i kiedy musisz zwrócić kaucję, znajdziesz
        w artykule <OdkazClanek slug="jistota-kauce">o kaucji</OdkazClanek>.
      </P>

      <H2 id="nesmi">Postanowienia, których się nie uwzględnia</H2>
      <P>
        Najemca nie może z góry zrzec się praw, które daje mu ustawa. Takie postanowienie jest bezskuteczne
        bez względu na podpis. W praktyce najczęściej chodzi o to:
      </P>
      <Seznam>
        <Polozka><strong>Zakaz zameldowania się w mieszkaniu na pobyt stały.</strong></Polozka>
        <Polozka><strong>Zakaz przyjęcia do gospodarstwa domowego osoby bliskiej.</strong> Rozsądną liczbę osób uzgodnić możesz, zakazu bliskich nie.</Polozka>
        <Polozka><strong>Zrzeczenie się zwrotu kosztów</strong>, które najemca poniósł na niezbędne naprawy, których nie wykonałeś nawet po wezwaniu.</Polozka>
        <Polozka><strong>Przyczyny wypowiedzenia ponad to, co przewiduje ustawa</strong>, albo krótszy okres wypowiedzenia, niż ustawa dopuszcza.</Polozka>
        <Polozka><strong>Kary umowne ponad wspólny limit</strong> z kaucją.</Polozka>
        <Polozka><strong>Obowiązek najemcy płacenia za wszystkie naprawy</strong>, w tym te, które z mocy prawa obciążają wynajmującego.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Bezskuteczne postanowienie nie obala całej umowy — reszta obowiązuje dalej. Problem pojawia się
          dopiero wtedy, gdy na takim postanowieniu polegasz. Typowo gdy wypowiadasz najem z przyczyny,
          która wprawdzie jest w umowie, ale ustawa jej nie zna.
        </p>
      </Ramecek>

      <H2 id="doba">Czas oznaczony, nieoznaczony i automatyczne przedłużenie</H2>
      <H3>Najem na czas oznaczony</H3>
      <P>
        Kończy się z upływem czasu. Uwaga na automatyczne przedłużenie: jeśli najemca dalej korzysta z mieszkania
        co najmniej trzy miesiące po dniu, w którym najem miał się skończyć, a ty nie wezwiesz go pisemnie
        do opuszczenia mieszkania, najem odnawia się na ten sam czas — najwyżej jednak na dwa lata.
      </P>
      <H3>Najem na czas nieoznaczony</H3>
      <P>
        Najemca może wypowiedzieć bez podania przyczyny z trzymiesięcznym okresem wypowiedzenia. Ty potrzebujesz
        ustawowej przyczyny, a wypowiedzenie musi zawierać pouczenie o prawie do wniesienia sprzeciwu do sądu —
        inaczej jest nieważne. Całą procedurę omawiam
        w artykule <OdkazClanek slug="vypoved-z-najmu">o wypowiedzeniu najmu</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Umowa na czas oznaczony nie chroni przed złym najemcą — w uzgodnionym okresie też nie możesz
          jej tak po prostu wypowiedzieć. Jej jedyna zaleta to to, że kiedyś skończy się sama.
        </p>
      </Ramecek>

      <H2 id="predani">Przekazanie mieszkania i liczniki</H2>
      <P>
        Protokół zdawczo-odbiorczy (předávací protokol) nie jest obowiązkiem ustawowym, ale to najtańsze zabezpieczenie,
        jakie masz. Wpisz do niego datę, stany wszystkich liczników, liczbę przekazanych kluczy, stan wyposażenia
        i dołącz zdjęcia. Bez niego po roku trudno udowodnić, że rysy na drzwiach wcześniej nie było. Szczegółowy
        poradnik znajdziesz w artykule <OdkazClanek slug="predavaci-protokol">o protokole zdawczo-odbiorczym</OdkazClanek>.
      </P>

      <H2 id="kontrola">Lista kontrolna przed podpisem</H2>
      <Seznam>
        <Polozka>Czy imię i nazwisko, data urodzenia i adres obu stron się zgadzają?</Polozka>
        <Polozka>Czy mieszkanie jest opisane tak, że nie da się go pomylić?</Polozka>
        <Polozka>Czy czynsz jest oddzielony od zaliczek na usługi?</Polozka>
        <Polozka>Czy przy zaliczkach jest napisane, jakie usługi pokrywają?</Polozka>
        <Polozka>Czy jest jasne, od kiedy do kiedy trwa najem?</Polozka>
        <Polozka>Czy kaucja z karą umowną nie przekracza trzykrotności czynszu?</Polozka>
        <Polozka>Czy w umowie jest odwołanie do karty ewidencyjnej i do drobnych napraw?</Polozka>
        <Polozka>Czy umowa ma załącznik z protokołem zdawczo-odbiorczym i stanami liczników?</Polozka>
        <Polozka>Czy podpisali ją wszyscy współwłaściciele i wszyscy najemcy?</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          W Housiu prowadzisz umowy przy konkretnej nieruchomości i najemcy — datę podpisania, okres obowiązywania,
          kaucję oraz rozpis czynszu i zaliczek. O kończących się umowach pulpit przypomni z wyprzedzeniem, więc
          najem na czas oznaczony nie przejdzie w automatyczne przedłużenie tylko dlatego, że ktoś o nim
          zapomniał. Plik z umową wgrasz w to samo miejsce, więc nie musisz go szukać w e-mailach.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 grudnia 2026" zdroje={META.zdroje} />
    </>
  )
}
