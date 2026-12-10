import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'predavaci-protokol',
  nadpis: 'Protokół zdawczo-odbiorczy mieszkania w Czechach: co wpisać, żeby się nie przydał',
  perex: 'Nieobowiązkowy papier, który rozstrzyga spory o kaucję. Co zapisać, jak robić zdjęcia, dlaczego stany liczników są ważniejsze niż opis ścian i jak wygląda protokół przy zwrocie mieszkania.',
  tema: 'smlouva',
  datum: '2026-10-01',
  minut: 7,
  sekce: [
    { id: 'proc', nadpis: 'Po co go robić, skoro nie jest obowiązkowy' },
    { id: 'co', nadpis: 'Co powinno być w protokole' },
    { id: 'meridla', nadpis: 'Liczniki: najważniejsza linijka protokołu' },
    { id: 'fotky', nadpis: 'Jak robić zdjęcia, żeby się do czegoś przydały' },
    { id: 'konec', nadpis: 'Protokół przy zwrocie mieszkania' },
    { id: 'chyby', nadpis: 'Czego unikać' },
  ],
  faq: [
    {
      otazka: 'Czy protokół zdawczo-odbiorczy jest obowiązkowy?',
      odpoved: 'Nie, ustawa go nie wymaga. W praktyce jednak rozstrzyga spory o kaucję i o rozliczenie — bez niego nie udowodnisz, w jakim stanie było mieszkanie na początku i jakie były stany liczników.',
    },
    {
      otazka: 'Co jeśli najemca odmówi podpisania protokołu?',
      odpoved: 'Bez podpisu protokół ma mniejszą wagę, ale nie zerową — zrób dokumentację zdjęciową z datą i zaproś świadka. Odmowa podpisu sama w sobie jest sygnałem, że w ten najem nie musisz wchodzić.',
    },
    {
      otazka: 'Czy protokół musi być częścią umowy?',
      odpoved: 'Nie musi, ale to praktyczne. Jako załącznik umowy jasno wiadomo, czego dotyczy, a najemca podpisuje go razem z umową.',
    },
    {
      otazka: 'Jak długo przechowywać protokół i zdjęcia?',
      odpoved: 'Co najmniej do rozliczenia kaucji i rozliczenia usług po zakończeniu najmu, lepiej dłużej. Spory o szkodę mogą pojawić się nawet po czasie, a cyfrowe archiwum nic nie kosztuje.',
    },
  ],
  zdroje: ['praktyka według § 2235 i nast. kodeksu cywilnego'],
}

export default function PredavaciProtokol() {
  return (
    <>
      <Perex>
        Protokół zdawczo-odbiorczy (předávací protokol) to nieobowiązkowy papier, który rozstrzyga
        większość sporów o kaucję. Gdy go masz, prawie nigdy go nie potrzebujesz — bo nie ma się o co
        kłócić. Gdy go nie masz, płacisz.
      </Perex>

      <Shrnuti>
        <li>Bez protokołu nie udowodnisz, że szkoda powstała w czasie najmu, i nie możesz jej potrącić z kaucji.</li>
        <li>Stany liczników są ważniejsze niż opis ścian — bez nich pierwsze rozliczenie to szacunek.</li>
        <li>Rób zdjęcia z datą, całość i szczegóły, i dołącz je do protokołu.</li>
        <li>Taki sam protokół zrób przy zwrocie mieszkania.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="proc">Po co go robić, skoro nie jest obowiązkowy</H2>
      <P>
        Na koniec najmu rozstrzyga się dwie kwestie: ile wody i ciepła najemca zużył i co w mieszkaniu
        zepsuł. Na obie odpowiada protokół z pierwszego dnia. Bez niego stoi słowo przeciwko słowu —
        a ponieważ ciężar dowodu spoczywa na tym, kto chce coś potrącić z kaucji, przegrywasz ty.
      </P>
      <P>
        To piętnaście minut pracy przy przekazaniu mieszkania. Nie formalność dla prawników, tylko
        dokument, z którego liczy się pieniądze.
      </P>

      <H2 id="co">Co powinno być w protokole</H2>
      <Seznam>
        <Polozka><strong>Data i godzina przekazania</strong> oraz kto był obecny.</Polozka>
        <Polozka><strong>Oznaczenie mieszkania</strong> i umowy, której protokół dotyczy.</Polozka>
        <Polozka><strong>Stany wszystkich liczników</strong> łącznie z numerami fabrycznymi.</Polozka>
        <Polozka><strong>Liczba przekazanych kluczy</strong> do mieszkania, budynku, skrzynki, piwnicy i ewentualnych chipów.</Polozka>
        <Polozka><strong>Spis wyposażenia</strong> — sprzęty AGD z modelem, meble, oświetlenie.</Polozka>
        <Polozka><strong>Stan pomieszczeń</strong> krótko i konkretnie, łącznie z już istniejącymi usterkami.</Polozka>
        <Polozka><strong>Stan czystości</strong> — kiedy mieszkanie było ostatnio malowane, stan podłóg.</Polozka>
        <Polozka><strong>Podpisy obu stron</strong> i adnotacja, że zdjęcia stanowią załącznik.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Istniejące usterki też należą do protokołu. Gdy zapiszesz „pęknięta płytka w łazience”,
          chronisz siebie i najemcę — i na koniec najmu nie będziecie się o nią przepychać.
        </p>
      </Ramecek>

      <H2 id="meridla">Liczniki: najważniejsza linijka protokołu</H2>
      <Tabulka
        hlavicka={['Licznik', 'Co zapisać', 'Dlaczego']}
        radky={[
          ['Zimna woda', 'stan w m³ + numer fabryczny', 'rozliczenie wody i ścieków'],
          ['Ciepła woda', 'stan w m³ + numer fabryczny', 'ciepłą wodę rozlicza się osobno'],
          ['Prąd', 'stan + numer licznika + EAN', 'przepisanie punktu poboru'],
          ['Gaz', 'stan + numer gazomierza + EIC', 'przepisanie punktu poboru'],
          ['Ciepło / podzielniki', 'stan na podzielnikach', 'proporcjonalny podział kosztów ogrzewania'],
        ]}
      />
      <P>
        Gdy punkt poboru jest zapisany bezpośrednio na najemcę, przepisanie u dostawcy załatw tego
        samego dnia co przekazanie — inaczej przyjdzie ci faktura za energię, którą zużył ktoś inny.
      </P>

      <H2 id="fotky">Jak robić zdjęcia, żeby się do czegoś przydały</H2>
      <Seznam>
        <Polozka><strong>Każde pomieszczenie z rogu</strong>, żeby widać było całość.</Polozka>
        <Polozka><strong>Zbliżenie każdej zapisanej usterki</strong> — i jedno zdjęcie z dystansu, żeby było jasne, gdzie jest.</Polozka>
        <Polozka><strong>Wyświetlacze liczników</strong> tak, żeby czytelne były cyfry i numer fabryczny.</Polozka>
        <Polozka><strong>Sprzęty łącznie z tabliczkami znamionowymi.</strong></Polozka>
        <Polozka><strong>Bez filtrów i edycji</strong> — oryginały z datą wykonania.</Polozka>
      </Seznam>
      <P>
        Zdjęcia zapisz tam, gdzie znajdziesz je i za trzy lata. Telefon się zgubi, e-mail się skasuje.
      </P>

      <H2 id="konec">Protokół przy zwrocie mieszkania</H2>
      <P>
        Ta sama procedura, tylko odwrotnie. Odbierz mieszkanie osobiście i protokolarnie, zapisz stany
        liczników i stan mieszkania, odbierz wszystkie klucze i dopisz, co trzeba naprawić albo
        doliczyć.
      </P>
      <Seznam cislovany>
        <Polozka>Przejdź mieszkanie według protokołu z wprowadzenia, pozycja po pozycji.</Polozka>
        <Polozka>Sfotografuj te same miejsca co na początku.</Polozka>
        <Polozka>Zapisz końcowe stany liczników i zgłoś je dostawcom.</Polozka>
        <Polozka>Spisz, co wykracza poza normalne zużycie, i daj to najemcy do podpisu.</Polozka>
        <Polozka>W protokole podaj, kiedy i jak rozliczysz <OdkazClanek slug="jistota-kauce">kaucję</OdkazClanek>.</Polozka>
      </Seznam>

      <H2 id="chyby">Czego unikać</H2>
      <Seznam>
        <Polozka><strong>Ogólnikowe sformułowania.</strong> „Mieszkanie jest w dobrym stanie” niczego nie dowodzi.</Polozka>
        <Polozka><strong>Brak numerów fabrycznych liczników.</strong> Bez nich nie poznasz, że licznik został wymieniony.</Polozka>
        <Polozka><strong>Protokół bez podpisów.</strong> Niepodpisany papier ma w sądzie o połowę mniejszą wagę.</Polozka>
        <Polozka><strong>Zdjęcia bez daty.</strong> Zawsze można zarzucić, że powstały dopiero później.</Polozka>
        <Polozka><strong>Jeden egzemplarz.</strong> Oboje go podpisujecie, oboje zabieracie swój.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Protokół i zdjęcia wgrywasz w Housiu do tej konkretnej nieruchomości, więc nie szukasz ich
          w e-mailu sprzed dwóch lat. Stany liczników zapisuje się jako odczyty, z których potem
          liczy się <OdkazClanek slug="vyuctovani-sluzeb">rozliczenie usług</OdkazClanek> — i wszystko
          to wychodzi w jednym eksporcie, gdy trzeba będzie coś udokumentować.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 października 2026" zdroje={META.zdroje} />
    </>
  )
}
