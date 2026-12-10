import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'povinne-revize',
  nadpis: 'Obowiązkowe przeglądy w wynajmowanym mieszkaniu w Czechach: prąd, gaz i komin',
  perex: 'Które kontrole muszą się odbyć, jak często, kto za nie płaci i co się stanie, gdy brakuje papieru, a dojdzie do szkody. Z terminami i z tym, co wpisać do umowy.',
  tema: 'provoz',
  datum: '2026-10-05',
  upraveno: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co', nadpis: 'Co właściwie podlega przeglądom w mieszkaniu' },
    { id: 'lhuty', nadpis: 'Terminy, które musisz znać' },
    { id: 'kdo', nadpis: 'Kto organizuje przegląd i kto za niego płaci' },
    { id: 'smlouva', nadpis: 'Co o przeglądach wpisać do umowy' },
    { id: 'skoda', nadpis: 'Co się stanie, gdy brakuje papieru i powstanie szkoda' },
    { id: 'evidence', nadpis: 'Jak tego pilnować, żeby nic nie przepadło' },
  ],
  faq: [
    {
      otazka: 'Czy wynajmowane mieszkanie musi mieć przegląd instalacji elektrycznej?',
      odpoved: 'Okresowy przegląd instalacji elektrycznej w mieszkaniach przeprowadza się z reguły raz na pięć lat. Odpowiedzialność ponosi właściciel; przy wspólnych instalacjach w budynku zapewnia go wspólnota właścicieli, przy instalacjach w mieszkaniu właściciel lokalu.',
    },
    {
      otazka: 'Jak często kontroluje się gaz?',
      odpoved: 'Przy wewnętrznej instalacji gazowej i urządzeniach gazowych robi się kontrolę raz w roku i przegląd eksploatacyjny raz na trzy lata. Dotyczy to także mieszkania, które wynajmujesz.',
    },
    {
      otazka: 'Czy przegląd może opłacić najemca?',
      odpoved: 'Koszt przeglądu urządzenia, które jest częścią mieszkania, ponosi z reguły właściciel — to nie jest drobna naprawa ani zwykła konserwacja. Przeniesienie kosztu na najemcę można uzgodnić w umowie tylko w granicach ustawy, a przy przeglądach bywa to sporne.',
    },
    {
      otazka: 'Co jeśli najemca nie wpuści mnie do mieszkania na przegląd?',
      odpoved: 'Najemca musi umożliwić oględziny mieszkania i dostęp do urządzeń, jeśli wynajmujący uprzedzi go o tym z rozsądnym wyprzedzeniem. Powtarzająca się odmowa to naruszenie obowiązków najemcy.',
    },
    {
      otazka: 'Jak długo przechowywać protokoły z przeglądów?',
      odpoved: 'Co najmniej do następnego przeglądu, w praktyce jednak dłużej — przy szkodzie dokumentuje się nawet kilka lat wstecz. Cyfrowe archiwum nic nie kosztuje, a papier się gubi.',
    },
  ],
  zdroje: ['rozporządzenie rządu nr 190/2022 Sb. i nr 191/2022 Sb.', 'rozporządzenie rządu nr 34/2016 Sb.'],
}

export default function PovinneRevize() {
  return (
    <>
      <Perex>
        Przeglądy (revize) to cichy obowiązek. Nikt o nie nie dba, dopóki nic się nie stanie — a w chwili,
        gdy spali się gniazdko albo ulatnia się gaz, protokół z przeglądu to pierwszy papier, który
        chcą zobaczyć ubezpieczyciel i straż pożarna. Ten poradnik mówi, co podlega przeglądom, jak
        często i kto za to płaci.
      </Perex>

      <Shrnuti>
        <li>Instalacja elektryczna z reguły raz na pięć lat, gaz — kontrola co roku i przegląd raz na trzy lata.</li>
        <li>Odpowiedzialność ponosi właściciel, nawet jeśli z urządzenia korzysta najemca.</li>
        <li>Najemca musi umożliwić dostęp, jeśli uprzedzisz go z rozsądnym wyprzedzeniem.</li>
        <li>Bez protokołu z przeglądu trudno po szkodzie udowodnić, że urządzenie było sprawne.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">Co właściwie podlega przeglądom w mieszkaniu</H2>
      <P>
        Pod pojęcie <OdkazHeslo slug="revize">przeglądu</OdkazHeslo> podpada kilka różnych kontroli,
        które mają własne przepisy i terminy. W zwykłym mieszkaniu chodzi głównie o to:
      </P>
      <Seznam>
        <Polozka><strong>Instalacja elektryczna</strong> — przewody w mieszkaniu, gniazdka, bezpieczniki, ewentualnie kuchenka elektryczna albo bojler.</Polozka>
        <Polozka><strong>Urządzenia gazowe</strong> — wewnętrzna instalacja gazowa i urządzenia: kocioł, piecyk przepływowy, kuchenka gazowa.</Polozka>
        <Polozka><strong>Przewód spalinowy</strong> — komin albo czopuch przy każdym urządzeniu, które gdzieś odprowadza spaliny.</Polozka>
        <Polozka><strong>Instalacja odgromowa</strong> i <strong>winda</strong> — to już sprawa budynku, czyli wspólnoty właścicieli.</Polozka>
      </Seznam>
      <P>
        Granica między „mieszkaniem” a „budynkiem” to przy tym to, co w praktyce robi najwięcej
        zamieszania. Wspólnych instalacji i urządzeń budynku pilnuje <OdkazHeslo slug="svj">wspólnota
        właścicieli</OdkazHeslo> (SVJ), a to, co jest wewnątrz mieszkania, należy do właściciela
        lokalu — czyli do ciebie.
      </P>

      <H2 id="lhuty">Terminy, które musisz znać</H2>
      <Tabulka
        hlavicka={['Urządzenie', 'Jak często', 'Kto to zwykle załatwia']}
        radky={[
          ['Instalacja elektryczna w mieszkaniu', 'przegląd raz na 5 lat', 'właściciel lokalu'],
          ['Urządzenia i instalacja gazowa', 'kontrola 1× w roku, przegląd 1× na 3 lata', 'właściciel lokalu'],
          ['Przewód spalinowy', 'kontrola z reguły 1× w roku', 'właściciel lokalu'],
          ['Instalacja odgromowa', 'zależnie od typu obiektu, zwykle co 2–4 lata', 'wspólnota właścicieli'],
          ['Winda', 'regularnie według normy', 'wspólnota właścicieli'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Terminy różnią się w zależności od typu urządzenia, paliwa i wieku obiektu, a przepisy
          w ostatnich latach się zmieniały. Liczby w tabeli są typowe dla zwykłego mieszkania — przy
          konkretnym urządzeniu autorytetem jest technik przeglądowy i przepis, który go dotyczy,
          a nie ta tabela.
        </p>
      </Ramecek>

      <H2 id="kdo">Kto organizuje przegląd i kto za niego płaci</H2>
      <P>
        Odpowiedzialność za stan urządzenia ponosi właściciel, nawet jeśli na co dzień używa go ktoś
        inny. Najemca ma obowiązek zgłosić usterkę i umożliwić jej usunięcie; nie ma obowiązku szukać
        technika do przeglądu.
      </P>
      <P>
        Koszt przeglądu nie jest drobną naprawą ani zwykłą konserwacją — te pokrywa najemca zgodnie
        z rozporządzeniem rządu nr 308/2015 Sb. (od 1 stycznia 2026 z limitami 1 500 CZK za naprawę
        i 150 CZK za m² rocznie). Przegląd wykracza poza ich zakres, więc płaci za niego właściciel.
        Wyjątkiem bywa urządzenie, które najemca sam kupił do mieszkania.
      </P>
      <Ramecek druh="priklad">
        <p>
          Kocioł gazowy w mieszkaniu jest twój: roczną kontrolę i trzyletni przegląd opłacasz ty.
          Najemca przyniósł do mieszkania własny grill gazowy na balkon — to jego sprawa i twoja
          odpowiedzialność go nie obejmuje.
        </p>
      </Ramecek>

      <H2 id="smlouva">Co o przeglądach wpisać do umowy</H2>
      <P>
        Nie musi to być akapit na pół strony. Wystarczą trzy zdania, które zapobiegną sporom:
      </P>
      <Ramecek druh="vzor">
        <p>
          „Wynajmujący zapewnia na swój koszt regularne przeglądy i kontrole urządzeń technicznych,
          które są częścią mieszkania. Najemca zobowiązuje się umożliwić dostęp do mieszkania w celu
          przeprowadzenia przeglądu, kontroli lub odczytu, jeżeli zostanie o tym zawiadomiony co
          najmniej pięć dni wcześniej. Najemca jest zobowiązany bez zbędnej zwłoki zgłosić
          wynajmującemu usterkę urządzenia technicznego w mieszkaniu.”
        </p>
      </Ramecek>
      <P>
        Dostęp do mieszkania to zresztą najczęstszy powód, dla którego przegląd nie dochodzi do
        skutku. Ustawa nakłada na najemcę obowiązek umożliwienia oględzin i dostępu do urządzeń,
        jeśli uprzedzisz go z rozsądnym wyprzedzeniem — ale konkretny termin w umowie oszczędzi ci
        kłótni o to, co jest rozsądne.
      </P>

      <H2 id="skoda">Co się stanie, gdy brakuje papieru i powstanie szkoda</H2>
      <Seznam>
        <Polozka>
          <strong>Ubezpieczyciel</strong> może obniżyć albo odmówić wypłaty, jeśli wykaże, że szkoda
          wiąże się z zaniedbanym obowiązkiem. Będzie chciał zobaczyć protokół z przeglądu.
        </Polozka>
        <Polozka>
          <strong>Odpowiedzialność za szkodę</strong> na zdrowiu lub mieniu osób trzecich spada na
          właściciela urządzenia. Przy pożarze albo zatruciu tlenkiem węgla może to być bardzo drogie.
        </Polozka>
        <Polozka>
          <strong>Udowodnienie</strong> czegokolwiek bez protokołu z przeglądu jest prawie beznadziejne.
          Ważny przegląd pokazuje natomiast, że obowiązek spełniłeś.
        </Polozka>
      </Seznam>
      <P>
        Polisa na wynajmowane mieszkanie ma do tego własne pułapki — piszę o nich
        w haśle <OdkazHeslo slug="pojisteni-nemovitosti">ubezpieczenie wynajmowanej nieruchomości</OdkazHeslo>.
      </P>

      <H2 id="evidence">Jak tego pilnować, żeby nic nie przepadło</H2>
      <P>
        Przeglądy mają jedną nieprzyjemną cechę: przypominają o sobie dopiero tym, że wygasły. Przy
        jednym mieszkaniu da się to jeszcze upilnować w głowie, przy pięciu już nie.
      </P>
      <Seznam cislovany>
        <Polozka>Przy każdym urządzeniu zapisz datę ostatniego przeglądu i interwał.</Polozka>
        <Polozka>Policz datę następnego i ustaw przypomnienie co najmniej dwa miesiące wcześniej — technicy bywają zajęci.</Polozka>
        <Polozka>Protokół z przeglądu zapisz cyfrowo przy tej konkretnej nieruchomości, nie w e-mailu.</Polozka>
        <Polozka>Przy zmianie najemcy sprawdź, czy któryś przegląd nie wygaśnie w trakcie nowego najmu.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio ma przy każdej nieruchomości zakładkę Przeglądy: typ, data wykonania, ważność do
          i interwał. O tym, co zbliża się do końca, uprzedzi z wyprzedzeniem, a to, co już wygasło,
          świeci na czerwono. Protokół z przeglądu wgrywasz w to samo miejsce, więc przy szkodzie nie
          szukasz go w starych e-mailach.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 grudnia 2026" zdroje={META.zdroje} />
    </>
  )
}
