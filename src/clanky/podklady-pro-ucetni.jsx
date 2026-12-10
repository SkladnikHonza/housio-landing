import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'podklady-pro-ucetni',
  nadpis: 'Podklady pro účetní: jak předat pronájmy za rok bez chaosu',
  perex: 'Příjmy po bytech a měsících, nájemné odděleně od záloh, výdaje s doklady, odpisy, úroky z hypotéky a spoluvlastnické podíly. Co účetní k přiznání z pronájmu potřebuje, jak to dát do jedné tabulky a do kdy to poslat.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-potrebuje', nadpis: 'Co účetní potřebuje vědět' },
    { id: 'prijmy', nadpis: 'Příjmy: nájemné zvlášť, zálohy zvlášť' },
    { id: 'vydaje', nadpis: 'Výdaje, odpisy a úroky' },
    { id: 'vlastnici', nadpis: 'Spoluvlastníci a manželé' },
    { id: 'tabulka', nadpis: 'Jak postavit tabulku' },
    { id: 'chyby', nadpis: 'Nejčastější chyby' },
    { id: 'terminy', nadpis: 'Termíny a e-mail účetní' },
  ],
  faq: [
    {
      otazka: 'Patří zálohy na služby do příjmů z pronájmu?',
      odpoved: 'Zpravidla ne. Podle výkladu Finanční správy (pokyn GFŘ D-59) se zálohy, které pronajímatel jen přeposílá dodavatelům a po roce vyúčtuje se skutečnými náklady, do příjmů nezahrnují a náklady na tyto služby nejsou výdajem. Jiné je to u paušálu za služby bez vyúčtování nebo u služeb, které poskytuješ sám.',
    },
    {
      otazka: 'Do kdy musím dát účetní podklady, když přiznání podává daňový poradce?',
      odpoved: 'Zákonná lhůta je u poradce šest měsíců po konci roku, za rok 2026 tedy do 1. července 2027. Přiznání ale musí opravdu podat poradce, kterého jsi zmocnil. Termín pro podklady si domluv s ním, obvykle chce mít všechno nejpozději v květnu.',
    },
    {
      otazka: 'Musí být plná moc pro poradce na finančním úřadě do 1. dubna?',
      odpoved: 'Od roku 2021 už ne. Prodloužená lhůta platí, když přiznání nepodáš v základní lhůtě a následně ho podá poradce, kterého jsi zmocnil. Plnou moc ale podepiš včas a nenechávej to na poslední chvíli, poradce s ní musí počítat.',
    },
    {
      otazka: 'Jak se daní pronájem bytu, který mají manželé ve společném jmění?',
      odpoved: 'Příjmy z nájmu ze společného jmění manželů se podle § 9 odst. 2 zákona o daních z příjmů zdaňují jen u jednoho z nich. Manželé si vyberou, kdo to bude, a ten uvede celé příjmy i výdaje. U podílového spoluvlastnictví se příjmy a výdaje dělí podle podílů.',
    },
    {
      otazka: 'Stačí účetní poslat výpisy z banky?',
      odpoved: 'Jako doklad ano, jako podklad ne. Z výpisu nepozná, která platba patří ke kterému bytu, kolik z ní je nájemné a kolik zálohy a jestli nejde o vrácenou kauci. Účetní to pak skládá sama a platíš jí za to.',
    },
  ],
  zdroje: [
    '§ 9 a § 12 zákona č. 586/1992 Sb., o daních z příjmů',
    '§ 136 zákona č. 280/2009 Sb., daňový řád',
    'pokyn GFŘ D-59 (výklad k zálohám na služby u nájmu)',
  ],
}

export default function PodkladyProUcetni() {
  return (
    <>
      <Perex>
        Účetní ti přiznání z pronájmu udělá za hodinu, nebo za tři. Rozdíl není v tom, jak je šikovná,
        ale v tom, co jí pošleš. Krabice účtenek a výpis z účtu znamenají, že bude dohledávat, ptát se
        a účtovat si to. Tabulka po bytech a měsících s přiloženými doklady znamená, že jen zkontroluje
        a vyplní.
      </Perex>

      <Shrnuti>
        <li>Příjmy dej po bytech a měsících a nájemné odděl od záloh na služby.</li>
        <li>Výdaje s doklady, vstupní cenu bytu kvůli odpisům a potvrzení banky o úrocích.</li>
        <li>Napiš, kdo je vlastník a v jakém podílu. U manželů, kdo z nich bude pronájem danit.</li>
        <li>S poradcem máš na přiznání za rok 2026 čas do 1. 7. 2027, podklady ale chce dřív.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-potrebuje">Co účetní potřebuje vědět</H2>
      <P>
        Příjmy z pronájmu bytu jsou <OdkazHeslo slug="prijem-podle-paragrafu-9">příjmy podle § 9</OdkazHeslo> zákona
        o daních z příjmů. Účetní z nich potřebuje spočítat dílčí základ daně a k tomu musí znát
        odpovědi na pár otázek. Čím víc jich dostane rovnou, tím méně se bude ptát:
      </P>
      <Seznam cislovany>
        <Polozka><strong>Které byty</strong> jsi v roce pronajímal, od kdy a do kdy. Prázdné měsíce taky.</Polozka>
        <Polozka><strong>Kolik ti skutečně přišlo</strong> na nájemném, po bytech a po měsících.</Polozka>
        <Polozka><strong>Jak řešíš služby:</strong> zálohy s ročním vyúčtováním, paušál, nebo si energie platí nájemník sám.</Polozka>
        <Polozka><strong>Jaké výdaje</strong> máš a čím je doložíš.</Polozka>
        <Polozka><strong>Kdy a za kolik</strong> jsi byt pořídil a jestli se odpisuje. U nového bytu kupní smlouvu.</Polozka>
        <Polozka><strong>Úroky z hypotéky</strong> na pořízení bytu, s potvrzením banky.</Polozka>
        <Polozka><strong>Kdo je vlastník</strong> a jestli máš spoluvlastníka.</Polozka>
        <Polozka><strong>Co se změnilo</strong> proti loňsku: nový byt, prodej, rekonstrukce, nový nájemník.</Polozka>
      </Seznam>
      <P>
        Z toho účetní rozhodne i o tom, jestli se ti letos víc vyplatí 30%
        <OdkazHeslo slug="vydajovy-pausal"> výdajový paušál</OdkazHeslo>,
        nebo <OdkazHeslo slug="skutecne-vydaje">skutečné výdaje</OdkazHeslo>. Bez čísel to neví ani ona.
      </P>

      <H2 id="prijmy">Příjmy: nájemné zvlášť, zálohy zvlášť</H2>
      <P>
        Daní se to, co ti v roce skutečně přišlo, ne to, co ti nájemník dlužil. Nájemné zaplacené
        v lednu 2027 za prosinec 2026 patří do příjmů roku 2027. Účetní proto potřebuje vidět,
        kdy platba opravdu dorazila, ne jen předpis.
      </P>
      <H3>Zálohy na služby</H3>
      <P>
        Tady vzniká nejvíc nejasností. Finanční správa ve svém výkladu (pokyn GFŘ D-59) říká, že
        <OdkazHeslo slug="zalohy-na-sluzby"> zálohy na služby</OdkazHeslo>, které vybíráš, platíš
        z nich dodavatelům a po roce je vyúčtuješ se skutečnými náklady, do příjmů nezahrnuješ.
        Náklady na tyto služby pak nejsou ani tvým výdajem. Obojí jde mimo přiznání.
      </P>
      <Seznam>
        <Polozka>
          <strong>Zálohy s ročním vyúčtováním:</strong> do příjmů nepatří, ale účetní chce vidět,
          že je máš oddělené od nájemného. Přeplatek, který nájemníkovi vracíš, a nedoplatek, který
          doplácí, se týkají služeb, ne nájemného.
        </Polozka>
        <Polozka>
          <strong>Paušál za služby bez vyúčtování:</strong> už nejde o zálohy. Obvykle se bere jako
          součást příjmu a náklady na služby jako výdaj. Jak přesně to u tebe udělat, rozhodne účetní.
        </Polozka>
        <Polozka>
          <strong>Služby, které poskytuješ sám</strong> (třeba úklid nebo internet za cenu, kterou
          si určuješ ty): podle stejného pokynu jsou zálohy na ně tvým příjmem.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Když v tabulce máš jen „přišlo 18 500 Kč“, účetní neví, kolik z toho je nájemné. Pošli
          rozpis: nájemné 13 000 Kč, zálohy 5 500 Kč. Rozpis plyne z předpisu ve smlouvě nebo
          z <OdkazHeslo slug="evidencni-list">evidenčního listu</OdkazHeslo>.
        </p>
      </Ramecek>
      <H3>Co do příjmů nepatří</H3>
      <Seznam>
        <Polozka><strong>Kauce.</strong> Je to vratná <OdkazHeslo slug="jistota">jistota</OdkazHeslo>. Příjmem se stane až část, kterou si oprávněně ponecháš, třeba na dlužné nájemné.</Polozka>
        <Polozka><strong>Vrácené přeplatky</strong> od SVJ nebo dodavatelů, které patří nájemníkovi.</Polozka>
        <Polozka><strong>Splátka dluhu z minulého roku</strong> do příjmů patří, ale do roku, kdy přišla. Napiš to k ní, ať účetní neřeší, proč ti v lednu přišly dvě platby.</Polozka>
      </Seznam>

      <H2 id="vydaje">Výdaje, odpisy a úroky</H2>
      <P>
        Pokud uplatňuješ skutečné výdaje, výdaj bez dokladu nemáš. U každého potřebuje účetní datum,
        částku, k jakému bytu patří a co to bylo. Typicky:
      </P>
      <Seznam>
        <Polozka>opravy a údržba s fakturou nebo účtenkou,</Polozka>
        <Polozka>pojištění bytu a odpovědnosti z vlastnictví,</Polozka>
        <Polozka>daň z nemovitých věcí,</Polozka>
        <Polozka>platby SVJ a odměna správci (které z plateb SVJ jsou výdaj, posoudí účetní),</Polozka>
        <Polozka>revize, inzerce, poplatky za vedení účtu na nájem,</Polozka>
        <Polozka>vybavení bytu (pračka, lednice) s fakturou.</Polozka>
      </Seznam>
      <P>
        Velké stavební úpravy jsou zvláštní případ. Co je
        <OdkazHeslo slug="technicke-zhodnoceni"> technické zhodnocení</OdkazHeslo>, nejde do výdajů
        najednou, ale zvyšuje vstupní cenu a odpisuje se. Kde je hranice mezi opravou a zhodnocením,
        nech posoudit účetní. Pošli jí proto fakturu celou, ne jen součet.
      </P>
      <H3>Odpisy</H3>
      <P>
        <OdkazHeslo slug="odpis">Odpis</OdkazHeslo> bývá největší výdaj, a paušál ho nezohledňuje.
        Účetní potřebuje vstupní cenu bytu: kupní smlouvu, náklady spojené s pořízením a doklady
        k pozdějšímu technickému zhodnocení. V dalších letech už jen informaci, že se nic nezměnilo,
        a loňskou zůstatkovou cenu. Pokud pronajímáš první rok, napiš, od kdy. Pokud jsi byt měl
        dřív, než jsi ho začal pronajímat, upozorni ji na to, vstupní cena se pak určuje jinak.
        Odhad si uděláš v <OdkazKalkulacka slug="odpisy-nemovitosti">kalkulačce odpisů</OdkazKalkulacka>.
      </P>
      <H3>Úroky z hypotéky</H3>
      <P>
        Výdajem jsou jen úroky z úvěru na pořízení pronajímaného bytu, ne splátka jistiny. Banka
        vystavuje potvrzení o zaplacených úrocích za kalendářní rok, obvykle začátkem roku
        a často jen v internetovém bankovnictví. Stáhni ho a přilož. Když jedna hypotéka financovala
        dva byty nebo i vlastní bydlení, napiš to, úroky se pak musí rozdělit.
      </P>

      <H2 id="vlastnici">Spoluvlastníci a manželé</H2>
      <P>
        Kdo je vlastníkem, mění, kdo daní a kolik. Napiš to účetní hned v první větě, ne až
        když se zeptá.
      </P>
      <Tabulka
        hlavicka={['Situace', 'Kdo daní', 'Co účetní potřebuje']}
        radky={[
          ['Byt ve společném jmění manželů', 'jen jeden z manželů, celé příjmy i výdaje', 'kdo z vás to bude'],
          ['Podílové spoluvlastnictví (třeba sourozenci)', 'každý svůj podíl', 'velikost podílů a jestli se příjmy a výdaje dělí podle nich'],
          ['Byt vlastníš sám', 'ty', 'nic navíc'],
        ]}
      />
      <P>
        U manželů to říká <Zakon>§ 9 odst. 2 ZDP</Zakon>: příjmy z nájmu ze společného jmění se zdaňují
        jen u jednoho z nich. U spoluvlastníků platí <Zakon>§ 12 odst. 2 ZDP</Zakon>: pokud si příjmy
        a výdaje nerozdělí podle spoluvlastnických podílů, můžou uplatnit jen prokázané výdaje, ne
        paušál. Když tedy bratr inkasuje celý nájem a ty platíš opravy, řekni to účetní dopředu.
      </P>

      <H2 id="tabulka">Jak postavit tabulku</H2>
      <P>
        Nejlíp funguje jeden sešit se třemi listy. Nemusí být hezký, musí být úplný.
      </P>
      <H3>List 1: příjmy</H3>
      <Tabulka
        hlavicka={['Byt', 'Měsíc', 'Den platby', 'Nájemné', 'Zálohy na služby', 'Poznámka']}
        radky={[
          ['2+kk Brno', 'leden 2026', '3. 1.', '13 000', '5 500', ''],
          ['2+kk Brno', 'únor 2026', '4. 2.', '13 000', '5 500', ''],
          ['2+kk Brno', 'leden 2026', '8. 1.', '13 000', '5 500', 'doplatek za prosinec 2025, patří do příjmů 2026'],
          ['1+kk Praha', 'březen 2026', '5. 3.', '11 500', '3 000', 'první měsíc nájmu'],
        ]}
      />
      <H3>List 2: výdaje</H3>
      <Tabulka
        hlavicka={['Byt', 'Datum', 'Dodavatel', 'Co', 'Kategorie', 'Částka', 'Doklad']}
        radky={[
          ['2+kk Brno', '14. 3. 2026', 'instalatér', 'výměna baterie', 'oprava', '2 800', 'F2026-031.pdf'],
          ['2+kk Brno', '20. 5. 2026', 'finanční úřad', 'daň z nemovitých věcí', 'daň', '1 940', 'výpis'],
          ['1+kk Praha', '1. 6. 2026', 'pojišťovna', 'pojištění bytu', 'pojištění', '3 200', 'pojistka.pdf'],
        ]}
      />
      <H3>List 3: jednou za život</H3>
      <P>
        Vstupní cena a datum zařazení každého bytu, zůstatková cena z loňska, hypotéka a podíly
        vlastníků. Tenhle list se mění zřídka, ale účetní ho potřebuje vidět pokaždé.
      </P>
      <Ramecek druh="priklad">
        <p>
          Doklady pojmenuj tak, aby šly najít podle tabulky: <em>2026-03-14 Brno instalater 2800.pdf</em>.
          Účetní pak nemusí otevírat dvacet souborů s názvem <em>scan0001.pdf</em>, aby našla jednu fakturu.
        </p>
      </Ramecek>

      <H2 id="chyby">Nejčastější chyby</H2>
      <Seznam cislovany>
        <Polozka><strong>Nájemné a zálohy v jednom čísle.</strong> Účetní pak buď odhaduje, nebo zdaní i zálohy.</Polozka>
        <Polozka><strong>Předpis místo skutečných plateb.</strong> Nájemník, který tři měsíce neplatil, ti nájemné nepřinesl a nedaní se.</Polozka>
        <Polozka><strong>Kauce v příjmech.</strong> Přijatá jistota není příjem, vrácená není výdaj.</Polozka>
        <Polozka><strong>Celá splátka hypotéky jako výdaj.</strong> Výdajem je jen úrok.</Polozka>
        <Polozka><strong>Soukromé nákupy mezi výdaji.</strong> Lednice do vlastní kuchyně nejde do výdajů jen proto, že je na stejné faktuře.</Polozka>
        <Polozka><strong>Chybějící změny.</strong> Prodaný byt, nový nájemník nebo rekonstrukce, o kterých se účetní dozví až v červnu.</Polozka>
        <Polozka><strong>Podklady na poslední chvíli.</strong> Poradce má lhůtu do července, ale termín si určuje sám a v červnu už nové klienty nebere.</Polozka>
      </Seznam>

      <H2 id="terminy">Termíny a e-mail účetní</H2>
      <P>
        Přiznání za rok 2026 se podává do 1. 4. 2027 papírově a do 3. 5. 2027 elektronicky. Když ho
        podává daňový poradce, prodlužuje se lhůta podle <Zakon>§ 136 odst. 2 daňového řádu</Zakon> na
        šest měsíců po konci roku, tedy do 1. 7. 2027.
      </P>
      <Seznam>
        <Polozka>
          <strong>Musí ho podat poradce.</strong> Prodloužená lhůta platí jen pro přiznání, které
          podá poradce, kterého jsi zmocnil. Poradcem se tu myslí daňový poradce nebo advokát. Účetní bez tohoto oprávnění ti ji nezajistí.
          Když ti přiznání účetní jen připraví a podáš ho sám, máš lhůtu 1. 4., případně 3. 5. elektronicky.
        </Polozka>
        <Polozka>
          <strong>Plná moc už nemusí být na úřadě do 1. dubna.</strong> Tohle pravidlo platilo do roku
          2020. Dnes stačí, že přiznání nepodáš v základní lhůtě a podá ho poradce. Plnou moc přesto
          podepiš na jaře, ať se s tebou poradce počítá.
        </Polozka>
        <Polozka>
          <strong>Podklady posílej dřív než v červnu.</strong> Rozumný termín je březen až duben.
          Na vyúčtování služeb od SVJ nečekej. Zálohy, které nájemníkům vyúčtováváš, do přiznání stejně nevstupují.
        </Polozka>
      </Seznam>
      <P>
        Lhůty si pro jistotu ověř v daňovém kalendáři Finanční správy. Kdy co přichází na přelomu
        roku, je v článku o <OdkazClanek slug="uzaverka-roku-pronajimatele">uzávěrce roku
        pronajímatele</OdkazClanek>, výpočet paušálu proti skutečným výdajům v článku
        o <OdkazClanek slug="dane-z-pronajmu">daních z pronájmu</OdkazClanek> a v
        <OdkazKalkulacka slug="dan-z-pronajmu"> kalkulačce daně z pronájmu</OdkazKalkulacka>.
        Které výdaje si můžeš odečíst, rozebírá článek
        o <OdkazClanek slug="vydaje-z-pronajmu">skutečných výdajích</OdkazClanek>, jak nastavit
        zálohy na další rok článek o <OdkazClanek slug="zalohy-na-sluzby">zálohách na služby</OdkazClanek>.
      </P>
      <Ramecek druh="vzor">
        <p>
          <strong>Předmět:</strong> Podklady k přiznání 2026 – pronájem bytů
        </p>
        <p>
          Dobrý den, posílám podklady k příjmům z nájmu za rok 2026. V příloze je tabulka se třemi
          listy (příjmy po bytech a měsících, výdaje s odkazem na doklady, vstupní ceny a hypotéka),
          složka s doklady a potvrzení banky o úrocích.
        </p>
        <p>
          Pronajímám dva byty: 2+kk Brno celý rok, 1+kk Praha od 1. 3. 2026 (koupen v únoru, kupní
          smlouva v příloze). U obou vybírám zálohy na služby a vyúčtovávám je, v tabulce jsou
          odděleně od nájemného. Byt v Brně máme se ženou ve společném jmění, danit ho budu já.
          Jiné změny proti loňsku nejsou.
        </p>
        <p>
          Prosím o porovnání paušálu a skutečných výdajů. Plnou moc posílám podepsanou. Kdyby
          něco chybělo, dejte vědět. Děkuji.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Housio u každého bytu vede měsíční platby s předpisem, kde je nájemné a zálohy zvlášť,
          a výdaje s fakturou, dodavatelem a kategorií. Export do Excelu dá platby, výdaje, smlouvy,
          nájemníky a pojištění do samostatných listů, za celé portfolio nebo za jeden byt.
          Tabulku pro účetní tak nemusíš skládat ručně.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
