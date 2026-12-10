import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vydaje-z-pronajmu',
  nadpis: 'Skutečné výdaje u pronájmu: co si odečíst a jaké doklady schovat',
  perex: 'Kdy skutečné výdaje porazí 30% paušál, co přesně si od nájemného smíš odečíst, jak je to s fondem oprav a technickým zhodnocením, jak dlouho držet doklady a co když bytů máš víc nebo je vlastníte ve dvou.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'kdy', nadpis: 'Kdy se skutečné výdaje vyplatí' },
    { id: 'seznam', nadpis: 'Co si můžeš odečíst' },
    { id: 'fond-oprav', nadpis: 'Fond oprav: výdaj už při zaplacení' },
    { id: 'oprava', nadpis: 'Oprava, nebo technické zhodnocení' },
    { id: 'doklady', nadpis: 'Evidence a jak dlouho držet doklady' },
    { id: 'vice-bytu', nadpis: 'Víc bytů, manželé a spoluvlastníci' },
  ],
  faq: [
    {
      otazka: 'Můžu u jednoho bytu uplatnit paušál a u druhého skutečné výdaje?',
      odpoved: 'Ne. Příjmy z nájmu podle § 9 tvoří jeden dílčí základ daně a způsob uplatnění výdajů volíš pro všechny pronajímané nemovitosti dohromady. Pro další rok ho změnit můžeš, zpětně v podaném přiznání ne.',
    },
    {
      otazka: 'Je příspěvek do fondu oprav daňový výdaj?',
      odpoved: 'Ano. Podle pokynu GFŘ D-59 jsou platby vlastníka jednotky na provozní výdaje, tedy do fondu oprav a na účet společenství, u toho, kdo nevede účetnictví, daňovým výdajem v okamžiku úhrady. Část použitá na technické zhodnocení se ale uplatní až odpisy.',
    },
    {
      otazka: 'Kde je hranice mezi opravou a technickým zhodnocením?',
      odpoved: 'Oprava vrací věc do původního stavu. Technické zhodnocení je nástavba, přístavba, stavební úprava, rekonstrukce nebo modernizace. Pokud výdaje na něj u jednoho majetku v úhrnu převýší 80 000 Kč, nejdou do výdajů hned, ale zvyšují vstupní cenu a odepisují se.',
    },
    {
      otazka: 'Jak dlouho musím schovávat účtenky za opravy?',
      odpoved: 'Minimálně do konce lhůty pro stanovení daně za daný rok. Ta činí tři roky od uplynutí lhůty pro podání přiznání a za určitých okolností se prodlužuje, nejdéle na deset let. Doklady ke koupi bytu a k technickému zhodnocení drž po celou dobu odpisování.',
    },
    {
      otazka: 'Pronajímáme byt se ženou ve společném jmění. Kdo podává přiznání?',
      odpoved: 'Příjmy z nájmu ze společného jmění manželů se podle § 9 odst. 2 zákona o daních z příjmů zdaňují jen u jednoho z manželů. Ten uvede celý příjem i všechny výdaje. Který z vás to bude, si určíte sami, druhý z manželů pak nájem nepřiznává.',
    },
  ],
  zdroje: [
    '§ 9, § 12, § 26 odst. 8 a § 33 zákona č. 586/1992 Sb., o daních z příjmů',
    'pokyn GFŘ D-59, část k § 9 odst. 3',
    '§ 97 odst. 5 a § 148 daňového řádu (zákon č. 280/2009 Sb.)',
  ],
}

export default function VydajeZPronajmu() {
  return (
    <>
      <Perex>
        Paušál je pohodlný: odečteš 30 % a nic nedokládáš. Jenže kdo má hypotéku, odepisuje byt
        nebo letos měnil kotel, platí s paušálem zbytečně vyšší daň. Tenhle článek jde do hloubky
        jen u výdajů. Základy, tedy kdy podat přiznání a jak funguje § 9, najdeš v článku
        o <OdkazClanek slug="dane-z-pronajmu">daních z pronájmu</OdkazClanek>.
      </Perex>

      <Shrnuti>
        <li>Skutečné výdaje se vyplatí, jakmile jsou vyšší než 30 % příjmů. S hypotékou a odpisy to bývá skoro vždy.</li>
        <li>Příspěvek do fondu oprav je výdaj v roce, kdy ho zaplatíš. Výjimkou je část, která jde na technické zhodnocení.</li>
        <li>Úpravy nad 80 000 Kč, které byt zhodnocují, se neodečítají hned, ale odepisují.</li>
        <li>Doklady drž aspoň tři roky po lhůtě pro přiznání. K odpisům po celou dobu odpisování.</li>
        <li>Paušál a skutečné výdaje nejde kombinovat u různých bytů. Volíš jednou za všechny.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Kdy se skutečné výdaje vyplatí</H2>
      <P>
        Podle <Zakon>§ 9 odst. 4 ZDP</Zakon> si můžeš místo prokázaných výdajů odečíst 30 % příjmů
        z nájmu, nejvýše 600 000 Kč za rok. Pravidlo je tedy jednoduché: když jsou tvoje skutečné
        výdaje za rok vyšší než 30 % nájemného, vyplatí se je uplatnit.
      </P>
      <P>
        Paušál má dva háčky, o kterých se moc nemluví:
      </P>
      <Seznam>
        <Polozka>
          <strong>Pokrývá úplně všechno.</strong> Podle <Zakon>§ 9 odst. 5 ZDP</Zakon> jsou v něm
          zahrnuté veškeré výdaje spojené s nájmem. Nejde k paušálu přidat úroky ani velkou opravu.
        </Polozka>
        <Polozka>
          <strong>Odpisy v paušálních letech propadnou.</strong> Podle <Zakon>§ 26 odst. 8 ZDP</Zakon> je
          v roce s paušálem vedeš jen evidenčně. Ten rok odpisu se ti ztratí a odpisování se o něj
          neprodlouží.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          <strong>Byt 2+kk se vstupní cenou 2 000 000 Kč bez podílu na pozemku, nájemné 15 000 Kč měsíčně, tedy 180 000 Kč ročně.</strong>
        </p>
        <p>
          <strong>Paušál:</strong> výdaje 54 000 Kč, základ daně 126 000 Kč, daň 15 % = 18 900 Kč.
        </p>
        <p>
          <strong>Skutečné výdaje:</strong> odpis (rovnoměrně, 3,4 % ve druhém a dalších letech) 68 000 + úroky z hypotéky 40 000 + fond oprav
          18 000 + opravy 6 000 + pojištění 3 000 + daň z nemovitých věcí 1 200 = 136 200 Kč.
          Základ daně 43 800 Kč, daň 15 % = 6 570 Kč.
        </p>
        <p>
          Rozdíl je přes 12 000 Kč za jediný rok. Bez hypotéky a bez odpisu by ale skutečné výdaje
          dělaly jen 28 200 Kč a paušál by jasně vyhrál.
        </p>
      </Ramecek>
      <P>
        Svoje čísla si můžeš projet v <OdkazKalkulacka slug="dan-z-pronajmu">kalkulačce daně
        z pronájmu</OdkazKalkulacka> a odpis spočítat v <OdkazKalkulacka slug="odpisy-nemovitosti">kalkulačce
        odpisů</OdkazKalkulacka>. Pozor, že zvolený způsob už v podaném přiznání zpětně měnit nejde.
      </P>

      <H2 id="seznam">Co si můžeš odečíst</H2>
      <P>
        Obecně platí, že výdajem je to, co jsi vynaložil na dosažení, zajištění a udržení příjmů
        z nájmu. U běžného bytu jde hlavně o tohle:
      </P>
      <Tabulka
        hlavicka={['Výdaj', 'Na co si dát pozor']}
        radky={[
          ['Úroky z hypotéky nebo úvěru na pronajímaný byt', 'Jen úroky, ne splátky jistiny. Potvrzení ti každý rok pošle banka.'],
          ['Odpisy bytu', 'Pátá odpisová skupina, 30 let. Pozemek se neodepisuje.'],
          ['Příspěvky do fondu oprav a na správu domu', 'Výdaj při zaplacení, kromě části na technické zhodnocení. Víc níž.'],
          ['Opravy a údržba, které platíš ty', 'Ne drobné opravy, které platí nájemník.'],
          ['Pojištění bytu a odpovědnosti', 'Jen pojištění, které se týká pronajímaného bytu.'],
          ['Daň z nemovitých věcí', 'Za pronajímaný byt, v roce zaplacení.'],
          ['Odměna správci, provize realitce, inzerce', 'Pokud se týkají nájmu, ne prodeje bytu.'],
          ['Poplatky za účet k nájmu, cesty k bytu, poštovné', 'Musíš umět doložit souvislost s nájmem.'],
        ]}
      />
      <H3>Co výdajem není</H3>
      <Seznam>
        <Polozka>
          <strong>Služby přeúčtované nájemníkovi.</strong> Když vybíráš zálohy na vodu, teplo nebo
          úklid a vyúčtuješ je podle skutečných nákladů, nejsou podle pokynu GFŘ D-59 ani tvým
          příjmem, ani výdajem. Nedávej je tedy do výdajů, i když je SVJ účtuje tobě.
        </Polozka>
        <Polozka>
          <strong>Splátky jistiny.</strong> Peníze na koupi bytu se do výdajů promítají přes odpisy.
        </Polozka>
        <Polozka>
          <strong>Vybavení a úpravy pro vlastní potřebu.</strong> Když v bytě část roku bydlíš sám,
          výdaje se poměrně krátí.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Úroky z hypotéky si nemůžeš odečíst dvakrát. Odpočet úroků od základu daně podle{' '}
          <Zakon>§ 15 ZDP</Zakon> je určený pro vlastní bydlení, a když byt používáš k nájmu, jde
          podle zákona uplatnit jen poměrně. Úroky za dobu nájmu patří do výdajů z nájmu, a to jen
          při skutečných výdajích. S paušálem z nich nemáš nic.
        </p>
      </Ramecek>

      <H2 id="fond-oprav">Fond oprav: výdaj už při zaplacení</H2>
      <P>
        Kolem <OdkazHeslo slug="fond-oprav">fondu oprav</OdkazHeslo> koluje dodnes spousta
        protichůdných rad. Dřív se opravdu tvrdilo, že výdajem je až oprava, kterou z fondu zaplatí
        společenství. Dnes platí pokyn Generálního finančního ředitelství <strong>GFŘ D-59</strong>,
        konkrétně jeho část k <Zakon>§ 9 odst. 3</Zakon>:
      </P>
      <Seznam>
        <Polozka>
          Platby vlastníka jednotky na provozní výdaje, tedy do fondu oprav a na účet společenství,
          jsou u poplatníka bez účetnictví <strong>daňovým výdajem v okamžiku úhrady</strong>.
          Fond oprav zaplacený v roce 2026 patří do přiznání za rok 2026.
        </Polozka>
        <Polozka>
          Pokud jsou platby nebo jejich část určené na <strong>technické zhodnocení</strong> společných
          částí, třeba na zateplení nebo nový výtah, jsou výdajem až po jeho dokončení, a to přes odpisy.
        </Polozka>
        <Polozka>
          Když se peníze, které jsi už uplatnil jako provozní výdaj, nakonec použijí na technické
          zhodnocení, snížíš si výdaje v roce, kdy bylo zhodnocení dokončeno. O svůj podíl na něm
          se zvýší vstupní cena bytu.
        </Polozka>
      </Seznam>
      <P>
        V praxi to znamená sledovat, co společenství schválí. Když shromáždění odhlasuje zateplení
        financované z fondu, je to signál, že se tě bod o snížení výdajů týká. Správce ti obvykle
        řekne, jaký podíl na akci připadá na tvou jednotku.
      </P>
      <Ramecek druh="pozor">
        <p>
          Předpis od SVJ míchá dvě různé věci: příspěvky na správu domu, které jsou tvým nákladem
          vlastníka, a zálohy na služby, které přeúčtuješ nájemníkovi. Do výdajů patří jen ta první
          část. Proč fond oprav nepatří do záloh nájemníka, rozebírám v článku
          o <OdkazClanek slug="co-nelze-uctovat-najemnikovi">tom, co pronajímatel nesmí účtovat
          nájemníkovi</OdkazClanek>.
        </p>
      </Ramecek>

      <H2 id="oprava">Oprava, nebo technické zhodnocení</H2>
      <P>
        Tohle je místo, kde se v přiznáních chybuje nejčastěji. Opravu odečteš celou v roce, kdy
        jsi ji zaplatil. <OdkazHeslo slug="technicke-zhodnoceni">Technické zhodnocení</OdkazHeslo> se
        rozpouští do odpisů na desítky let.
      </P>
      <Tabulka
        hlavicka={['', 'Oprava', 'Technické zhodnocení']}
        radky={[
          ['Co se děje', 'Odstraňuje se opotřebení nebo poškození, věc se vrací do původního stavu.', 'Nástavba, přístavba, stavební úprava, rekonstrukce nebo modernizace.'],
          ['Příklad', 'Výměna prasklého umyvadla za obdobné, nová omítka, oprava střešní krytiny.', 'Přestavba koupelny se změnou dispozice, nové rozvody, zateplení, klimatizace.'],
          ['Daňově', 'Výdaj v roce zaplacení.', 'Nad 80 000 Kč zvyšuje vstupní cenu a odepisuje se.'],
        ]}
      />
      <P>
        <Zakon>§ 33 ZDP</Zakon> definuje <strong>rekonstrukci</strong> jako zásah, který mění účel nebo technické
        parametry majetku, a <strong>modernizaci</strong> jako rozšíření vybavenosti nebo
        použitelnosti. Hranice 80 000 Kč se počítá v úhrnu u jednotlivého majetku, tedy u bytu.
        Pokud výdaje na zhodnocení 80 000 Kč nepřesáhnou, můžeš si vybrat: odečíst je hned jako
        výdaj, nebo je přičíst ke vstupní ceně a odepisovat.
      </P>
      <Ramecek druh="priklad">
        <p>
          Mezi nájemníky vyměníš v koupelně vanu za stejně velkou, přidáš nové obklady místo
          popraskaných a vymaluješ. Celkem 70 000 Kč. To je oprava a odečteš ji letos celou.
        </p>
        <p>
          Kdybys vanu nahradil sprchovým koutem, přesunul umyvadlo a vedl nové rozvody za
          150 000 Kč, mění se technické parametry a jde o technické zhodnocení. Do výdajů se dostane
          jen přes odpisy, rozložené do zbytku odpisové doby bytu.
        </p>
      </Ramecek>
      <P>
        Hranice bývá u stavebních prací sporná. Smíšené faktury proto nech rozepsat po položkách,
        ať jde oddělit, co je oprava a co zhodnocení. U velké akce můžeš finanční úřad požádat
        o <strong>závazné posouzení</strong> podle <Zakon>§ 33a ZDP</Zakon>, zda jde o technické
        zhodnocení. Dostaneš tak jistotu dřív, než pošleš přiznání.
      </P>

      <H2 id="doklady">Evidence a jak dlouho držet doklady</H2>
      <P>
        Kdo uplatňuje skutečné výdaje, musí podle <Zakon>§ 9 odst. 6 ZDP</Zakon> vést:
      </P>
      <Seznam>
        <Polozka>záznamy o příjmech a výdajích v časovém sledu,</Polozka>
        <Polozka>evidenci majetku, který odepisuje,</Polozka>
        <Polozka>evidenci tvorby a použití rezervy na opravy, pokud ji tvoří,</Polozka>
        <Polozka>v roce, kdy nájem skončí, evidenci pohledávek a dluhů.</Polozka>
      </Seznam>
      <P>
        Nemusí to být nic složitého, stačí přehledná tabulka. Ke každému výdaji ale potřebuješ
        doklad, ze kterého je vidět, co, kdy, za kolik a pro který byt.
      </P>
      <H3>Jak dlouho doklady schovávat</H3>
      <P>
        Podle <Zakon>§ 97 odst. 5 daňového řádu</Zakon> se záznamy a doklady drží do uplynutí lhůty
        pro stanovení daně. Ta podle <Zakon>§ 148 daňového řádu</Zakon> činí tři roky a začíná
        běžet dnem, kdy uplynula lhůta pro podání přiznání. Za určitých okolností, třeba po
        dodatečném přiznání nebo při daňové kontrole, se prodlužuje, nejdéle však na deset let.
      </P>
      <Tabulka
        hlavicka={['Doklad', 'Kolik let schovávat']}
        radky={[
          ['Faktury za opravy, pojištění, daň z nemovitých věcí, fond oprav', 'Aspoň 3 roky po lhůtě pro podání přiznání, raději déle.'],
          ['Potvrzení banky o úrocích', 'Stejně jako ostatní výdaje daného roku.'],
          ['Kupní smlouva, doklady ke vstupní ceně a technickému zhodnocení', 'Po celou dobu odpisování a pak ještě do konce lhůty za poslední rok odpisu.'],
          ['Nájemní smlouvy, výpisy s nájemným', 'Aspoň 3 roky po lhůtě pro podání přiznání.'],
        ]}
      />
      <P>
        U odpisů jde prakticky o desítky let, protože byt se odepisuje 30 let a vstupní cenu musíš
        umět doložit kdykoli během té doby. Elektronické kopie stačí, pokud jsou čitelné
        a kompletní.
      </P>

      <H2 id="vice-bytu">Víc bytů, manželé a spoluvlastníci</H2>
      <H3>Víc bytů</H3>
      <P>
        Všechny příjmy z nájmu podle § 9 tvoří jeden dílčí základ daně. Proto <strong>nejde u jednoho
        bytu uplatnit paušál a u druhého skutečné výdaje</strong>. Vybíráš jednou za všechno.
        Má-li jeden byt hypotéku a druhý je splacený, rozhoduje součet. Výdaje přitom eviduj po
        bytech. Až budeš jeden prodávat nebo řešit, jestli se vyplatí, budeš to potřebovat.
      </P>
      <H3>Manželé ve společném jmění</H3>
      <P>
        Patří-li byt do společného jmění manželů, zdaňují se příjmy z nájmu podle{' '}
        <Zakon>§ 9 odst. 2 ZDP</Zakon> <strong>jen u jednoho z manželů</strong>. Ten uvede celý příjem
        i všechny výdaje. Nájem se mezi manžele nedělí napůl.
      </P>
      <H3>Podílové spoluvlastnictví</H3>
      <P>
        Když byt vlastníš třeba se sourozencem nebo s partnerem mimo manželství, zdaňuje každý svůj
        díl. Podle <Zakon>§ 12 odst. 2 ZDP</Zakon> platí: pokud příjmy a výdaje nerozdělíte podle
        spoluvlastnických podílů, můžete uplatnit výdaje jen v prokázané výši, tedy ne paušálem.
        Nejjednodušší je dělit všechno podle podílů na listu vlastnictví.
      </P>
      <Ramecek druh="priklad">
        <p>
          Bratři vlastní byt napůl. Nájemné 200 000 Kč ročně, skutečné výdaje 90 000 Kč. Každý
          přizná 100 000 Kč příjmů a 45 000 Kč výdajů. Kdyby se dohodli, že starší si vezme
          60 % nájmu, ale výdaje dál dělí napůl, přijdou o možnost paušálu.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          V Housiu zapisuješ výdaje ke konkrétnímu bytu s fakturou a kategorií a na konci roku je
          stáhneš do Excelu spolu s přijatými platbami. Hodí se to jako podklad pro přiznání nebo
          pro účetní, hlavně když bytů máš víc.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
