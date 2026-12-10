import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dodatek-ke-smlouve',
  nadpis: 'Aneks do umowy najmu w Czechach: kiedy jest potrzebny i co w nim zawrzeć',
  perex: 'Co można zmienić zawiadomieniem, co tylko aneksem, a czego nie da się zmienić nawet z podpisem obu stron. Z wzorem i listą zmian, przy których najczęściej zapomina się o aneksie.',
  tema: 'smlouva',
  datum: '2026-10-05',
  minut: 7,
  sekce: [
    { id: 'kdy', nadpis: 'Kiedy aneks jest potrzebny, a kiedy nie' },
    { id: 'co-patri', nadpis: 'Co powinno być w aneksie' },
    { id: 'vzor', nadpis: 'Jak wygląda aneks' },
    { id: 'nejde', nadpis: 'Czego aneksem nie zmienisz nawet z podpisem' },
    { id: 'chyby', nadpis: 'Najczęstsze błędy' },
  ],
  faq: [
    {
      otazka: 'Czy aneks musi mieć formę pisemną?',
      odpoved: 'Tak. Umowa najmu mieszkania musi mieć formę pisemną i taką samą formę powinna mieć jej zmiana. Ustne porozumienie o wyższym czynszu bardzo trudno udowodnić w sądzie.',
    },
    {
      otazka: 'Czy potrzebuję aneksu, żeby zmienić zaliczki na usługi?',
      odpoved: 'Jeśli umowa odwołuje się do karty ewidencyjnej i pozwala na zmianę zaliczek pisemnym zawiadomieniem, aneksu nie potrzebujesz. Bez tego zdania — tak.',
    },
    {
      otazka: 'Jak przedłużyć najem na czas określony?',
      odpoved: 'Aneksem z nową datą końca, podpisanym przed upływem pierwotnego okresu. Gdy okres upłynie, a najemca mieszka dalej przez trzy miesiące bez twojego wezwania do opuszczenia mieszkania, najem odnawia się sam — na ten sam okres, najwyżej na dwa lata.',
    },
    {
      otazka: 'Czy mogę aneksem podnieść czynsz?',
      odpoved: 'Za zgodą obu stron tak i to najszybsza droga. Gdy najemca się nie zgadza, aneks nie powstanie i zostaje procedura ustawowa z propozycją, dwumiesięcznym terminem i limitem dwudziestu procent w ciągu trzech lat.',
    },
    {
      otazka: 'Ile aneksów może mieć umowa?',
      odpoved: 'Tyle, ile trzeba, ale po trzecim warto pomyśleć o nowej umowie. Numerowane aneksy, które nawzajem się nadpisują, to częste źródło sporu o to, co właściwie obowiązuje.',
    },
  ],
  zdroje: ['§ 2235 i nast. kodeksu cywilnego', '§ 564 kodeksu cywilnego'],
}

export default function DodatekKeSmlouve() {
  return (
    <>
      <Perex>
        Aneks (dodatek) to najprostszy sposób, żeby zmienić podpisaną umowę — i zarazem rzecz, o której
        najczęściej się zapomina. Połowa sporów między wynajmującym a najemcą bierze się stąd, że strony
        umówiły się na coś ustnie, a po roku każda pamięta to inaczej.
      </Perex>

      <Shrnuti>
        <li>Aneks musi być pisemny i podpisany przez obie strony.</li>
        <li>Zaliczki na usługi można zmieniać bez aneksu, jeśli umowa przewiduje to przez kartę ewidencyjną.</li>
        <li>Czynsz podniesiesz aneksem tylko za zgodą; bez niej obowiązuje procedura ustawowa.</li>
        <li>Po trzecim aneksie czyściej jest spisać nową umowę.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Kiedy aneks jest potrzebny, a kiedy nie</H2>
      <Tabulka
        hlavicka={['Zmiana', 'Wystarczy zawiadomienie?', 'Potrzebny aneks?']}
        radky={[
          ['Wysokość zaliczek na usługi', 'tak, jeśli umowa to przewiduje', 'w przeciwnym razie tak'],
          ['Wysokość czynszu za porozumieniem', 'nie', 'tak'],
          ['Przedłużenie czasu określonego', 'nie', 'tak'],
          ['Zmiana liczby osób w mieszkaniu', 'zawiadamia najemca', 'nie'],
          ['Zmiana numeru konta wynajmującego', 'tak, pisemne zawiadomienie', 'nie'],
          ['Przystąpienie kolejnego najemcy', 'nie', 'tak'],
          ['Zmiana wysokości kaucji', 'nie', 'tak'],
        ]}
      />
      <P>
        Najwięcej pracy oszczędza pierwszy wiersz. Gdy umowa zawiera zdanie, że wysokość zaliczek
        ustala się
        <OdkazHeslo slug="evidencni-list"> kartą ewidencyjną</OdkazHeslo>, a wynajmujący może ją
        zmienić pisemnym zawiadomieniem z uzasadnieniem, nie musisz po każdym rozliczeniu zbierać
        podpisu.
      </P>

      <H2 id="co-patri">Co powinno być w aneksie</H2>
      <Seznam>
        <Polozka><strong>Oznaczenie pierwotnej umowy</strong> — data zawarcia i strony umowy, żeby było jasne, co się zmienia.</Polozka>
        <Polozka><strong>Numer kolejny aneksu.</strong></Polozka>
        <Polozka><strong>Dokładnie wskazany artykuł, który się zmienia</strong>, i jego nowe brzmienie w całości — nie tylko „zmienia się kwota”.</Polozka>
        <Polozka><strong>Data wejścia zmiany w życie.</strong></Polozka>
        <Polozka><strong>Zdanie, że pozostałe postanowienia pozostają bez zmian.</strong></Polozka>
        <Polozka><strong>Podpisy obu stron</strong> i data podpisania.</Polozka>
      </Seznam>

      <H2 id="vzor">Jak wygląda aneks</H2>
      <Ramecek druh="vzor">
        <p><strong>Aneks nr 1 do umowy najmu z dnia 14 marca 2025</strong></p>
        <p>
          Strony umowy: [wynajmujący] i [najemca] zawarły w dniu 14 marca 2025 umowę najmu mieszkania
          nr 4, Opavská 3, Krnov. Uzgodniły następującą zmianę:
        </p>
        <p>
          Art. III ust. 1 umowy otrzymuje brzmienie: „Czynsz wynosi 21 500 CZK miesięcznie i jest
          płatny zawsze do 15. dnia danego miesiąca kalendarzowego na konto wynajmującego
          nr 123456789/0800.”
        </p>
        <p>
          Zmiana wchodzi w życie z dniem 1 stycznia 2027. Pozostałe postanowienia umowy pozostają bez
          zmian. Aneks sporządzono w dwóch jednobrzmiących egzemplarzach, po jednym dla każdej strony.
        </p>
      </Ramecek>

      <H2 id="nejde">Czego aneksem nie zmienisz nawet z podpisem</H2>
      <P>
        Aneks to wciąż tylko umowa, więc nie może obejść tego, czego ustawa przy najmie mieszkania
        zakazuje:
      </P>
      <Seznam>
        <Polozka>Skrócić ustawowego <OdkazHeslo slug="vypovedni-doba">okresu wypowiedzenia</OdkazHeslo> ani dodać przyczyn wypowiedzenia ponad te przewidziane w ustawie.</Polozka>
        <Polozka>Podnieść <OdkazHeslo slug="jistota">kaucji</OdkazHeslo> razem z karą umowną powyżej trzykrotności miesięcznego czynszu.</Polozka>
        <Polozka>Wyłączyć prawa najemcy do odsetek od kaucji.</Polozka>
        <Polozka>Zakazać zameldowania na pobyt stały albo przyjęcia osoby bliskiej do gospodarstwa domowego.</Polozka>
      </Seznam>
      <P>
        Takich postanowień nie bierze się pod uwagę, nawet jeśli najemca je podpisze. Reszta aneksu
        jednak przez to nie upada — obowiązuje dalej.
      </P>

      <H2 id="chyby">Najczęstsze błędy</H2>
      <Seznam cislovany>
        <Polozka><strong>Ustne porozumienie.</strong> „Umówiliśmy się przez telefon” po roku udowadnia się marnie.</Polozka>
        <Polozka><strong>Aneks bez daty wejścia w życie.</strong> Wtedy strony spierają się, od kiedy obowiązuje nowa kwota.</Polozka>
        <Polozka><strong>Zmiana opisana tylko różnicą.</strong> Zamiast „czynsz wzrasta o 1 500 CZK” napisz całe nowe brzmienie artykułu.</Polozka>
        <Polozka><strong>Przedłużenie podpisane po upływie okresu.</strong> Jeśli najemca w międzyczasie dalej mieszkał, a ty nie wezwałeś go do opróżnienia lokalu, najem mógł po trzech miesiącach sam się odnowić (na ten sam okres, najwyżej na dwa lata), a aneks reguluje wtedy coś innego, niż myślisz.</Polozka>
        <Polozka><strong>Aneks zmieniający artykuł, który zmienił już inny aneks.</strong> Zawsze odwołuj się do aktualnego brzmienia.</Polozka>
      </Seznam>
      <P>
        Przy podwyżce czynszu bez zgody najemcy aneks nie powstanie i trzeba iść drogą ustawową —
        omawiam ją w artykule <OdkazClanek slug="zvyseni-najmu">Jak podnieść czynsz</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          W Housiu prowadzisz umowę przy konkretnej nieruchomości razem z okresem obowiązywania
          i rozpisem płatności. Gdy aneks zmieni czynsz od określonej daty, wpisujesz nową kwotę,
          a miesięczne płatności przeliczają się według niej — starsze miesiące zostają przy pierwotnej
          kwocie, więc ewidencja odpowiada temu, co naprawdę obowiązywało.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5 października 2026" zdroje={META.zdroje} />
    </>
  )
}
