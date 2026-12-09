import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zalohy-na-sluzby',
  nadpis: 'Zálohy na služby v roce 2027: jak je nastavit a kdy je změnit',
  perex: 'Regulovaná složka elektřiny i plynu od ledna 2027 mírně zdraží a vyúčtování za rok 2026 ukáže, jestli zálohy stačily. Kdy smíš zálohy změnit bez podpisu nájemníka, jak novou zálohu spočítat a jak změnu oznámit, aby platila.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'energie', nadpis: 'Co dělají ceny energií v roce 2027' },
    { id: 'kdo-plati', nadpis: 'Elektřina a plyn: na nájemníkovi, nebo přes tebe' },
    { id: 'zakon', nadpis: 'Kdy smíš zálohy změnit' },
    { id: 'vypocet', nadpis: 'Jak spočítat novou zálohu' },
    { id: 'oznameni', nadpis: 'Oznámení a evidenční list' },
    { id: 'komunikace', nadpis: 'Jak to nájemníkovi podat' },
  ],
  faq: [
    {
      otazka: 'Můžu zvýšit zálohy na služby bez souhlasu nájemníka?',
      odpoved: 'Ano. Podle § 4 odst. 4 zákona č. 67/2013 Sb. může poskytovatel služeb změnit měsíční zálohu v míře odpovídající změně ceny služby nebo z jiných oprávněných důvodů, třeba při změně rozsahu služby. Změnu musíš nájemníkovi písemně oznámit a řádně odůvodnit.',
    },
    {
      otazka: 'Od kdy platí nová výše zálohy?',
      odpoved: 'Nejdříve od prvního dne měsíce, který následuje po doručení písemného oznámení. Když nájemník dostane oznámení 20. ledna, může nová záloha platit nejdřív od 1. února. Zpětně zálohu zvýšit nejde.',
    },
    {
      otazka: 'Co když změnu záloh neodůvodním?',
      odpoved: 'Pak ke zvýšení nedojde, zákon to říká výslovně. Nájemník dál platí původní zálohu. Odůvodnění proto napiš konkrétně: o kolik zdražil dodavatel nebo co ukázalo vyúčtování, nejlépe s čísly.',
    },
    {
      otazka: 'Musím zálohy měnit kvůli zdražení regulované složky energií od ledna 2027?',
      odpoved: 'Nemusíš. Regulovaná složka elektřiny roste v průměru o 2,8 % a u plynu o 3,6 %, celkovou cenu ale ovlivňuje i ceník dodavatele. Když zálohy za rok 2026 jen tak tak stačily, je rozumné je upravit. Když vyšel přeplatek, často stačí nechat je, jak jsou.',
    },
    {
      otazka: 'Můžu zálohy i snížit?',
      odpoved: 'Ano, a když vyúčtování ukáže velký přeplatek, je to fér vůči nájemníkovi. Zálohy mají odpovídat předpokládaným nákladům, nemají to být nucené úspory. Snížení oznam stejně jako zvýšení, písemně a s důvodem.',
    },
  ],
  zdroje: [
    'zákon č. 67/2013 Sb., § 3, § 4, § 7, § 8 a § 12',
    'Energetický regulační úřad, cenová rozhodnutí na rok 2027 (tisková zpráva z prosince 2026)',
  ],
}

export default function ZalohyNaSluzby() {
  return (
    <>
      <Perex>
        Zálohy na služby jsou nejméně zábavná část pronájmu. Nikdo je neřeší, dokud na jaře
        nepřijde vyúčtování s nedoplatkem, který nájemník nemá z čeho zaplatit. Přelom roku je
        přitom ideální chvíle je srovnat: energie mají nové ceny, máš v ruce čísla za celý rok
        a zákon ti dovoluje zálohy upravit i bez podpisu nájemníka. Jen to musíš udělat správně.
      </Perex>

      <Shrnuti>
        <li>Regulovaná složka elektřiny od ledna 2027 roste v průměru o 2,8 %, u plynu o 3,6 %. Příspěvek na POZE zůstává nulový.</li>
        <li>Zálohy můžeš změnit jednostranně, ale jen s písemným a odůvodněným oznámením.</li>
        <li>Nová záloha platí nejdřív od prvního dne měsíce po doručení oznámení. Zpětně nikdy.</li>
        <li>Novou zálohu počítej po jednotlivých službách ze skutečných nákladů a známého zdražení.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="energie">Co dělají ceny energií v roce 2027</H2>
      <P>
        Cena elektřiny i plynu má dvě části. <strong>Regulovanou složku</strong> (distribuce,
        systémové služby a další poplatky) určuje Energetický regulační úřad a platí ji každý
        stejně podle distribučního území a sazby. <strong>Obchodní složka</strong> (silová
        elektřina, komodita plynu) je podle ceníku nebo smlouvy u dodavatele.
      </P>
      <Tabulka
        hlavicka={['', 'Co se děje od 1. 1. 2027']}
        radky={[
          ['Elektřina, regulovaná složka pro domácnosti', 'v průměru +2,8 % meziročně'],
          ['Plyn, regulovaná složka pro domácnosti', 'v průměru +3,6 % meziročně'],
          ['Příspěvek na POZE (obnovitelné zdroje)', 'zůstává nulový, podporu dál platí stát z rozpočtu'],
          ['Obchodní složka', 'podle dodavatele; u fixace beze změny do jejího konce'],
        ]}
      />
      <P>
        Pro většinu bytů z toho plyne mírné zdražení, žádný skok. Jenže regulovaná složka je jen
        část účtu. Když nájemníkovi nebo tobě v roce 2027 končí fixace, může se celková cena
        pohnout víc než o pár procent oběma směry. Stejně tak teplo z teplárny a vodné se stočným
        mají vlastní ceníky, které se mění podle dodavatele a obce. Proto nemá smysl zvedat
        všechny zálohy plošně o „inflaci“. Podívej se, co konkrétně v tvém bytě platíš a komu.
      </P>

      <H2 id="kdo-plati">Elektřina a plyn: na nájemníkovi, nebo přes tebe</H2>
      <P>
        Rozhoduje, na koho je napsané <OdkazHeslo slug="odberne-misto">odběrné místo</OdkazHeslo>.
      </P>
      <H3>Odběrné místo přepsané na nájemníka</H3>
      <P>
        Nájemník má vlastní smlouvu s dodavatelem, platí mu zálohy napřímo a dodavatel mu je sám
        upravuje. Ty s tím nemáš nic společného. Elektřina ani plyn pak do tvých záloh ani do
        vyúčtování nepatří. Je to nejjednodušší varianta a u dlouhodobého nájmu ji doporučujeme.
        Jen si při předání bytu zapiš stavy měřidel do{' '}
        <OdkazClanek slug="predavaci-protokol">předávacího protokolu</OdkazClanek>.
      </P>
      <H3>Smlouva s dodavatelem zůstává na tobě</H3>
      <P>
        Dodavateli platíš zálohy ty a od nájemníka je vybíráš. Elektřinu zákon č. 67/2013 Sb.
        ve výčtu služeb v <Zakon>§ 3</Zakon> výslovně nejmenuje, výčet je ale jen příkladmý
        („zejména“). Když elektřinu nebo plyn přeúčtováváš, uveď je ve smlouvě jako službu se
        samostatnou zálohou a na konci roku je vyúčtuj stejně jako vodu nebo teplo. Na nájemníka
        přeúčtuj skutečné náklady podle faktur, žádnou přirážku.
      </P>
      <Ramecek druh="pozor">
        <p>
          Když máš energie na sobě a dodavatel ti od ledna zvedne zálohy, nepřenese se to na
          nájemníka samo. Musíš mu novou zálohu oznámit postupem níže. Jinak rozdíl celý rok
          platíš ty a dorovnáš ho až ve vyúčtování, tedy nejdřív na jaře 2028.
        </p>
      </Ramecek>

      <H2 id="zakon">Kdy smíš zálohy změnit</H2>
      <P>
        Pravidla jsou v <Zakon>§ 4 zákona č. 67/2013 Sb.</Zakon> Výši záloh si s nájemníkem
        nejdřív ujednáte ve smlouvě. Když se nedohodnete, určíš je jako měsíční podíl
        předpokládaných ročních nákladů podle uplynulého roku, posledního zúčtovacího období,
        nebo podle předpokládaných cen běžného roku.
      </P>
      <P>
        Během roku pak smíš měsíční zálohu změnit:
      </P>
      <Seznam>
        <Polozka>
          <strong>v míře odpovídající změně ceny služby</strong>, například když teplárna nebo
          vodárna zdraží nebo když ti SVJ zvýší zálohy na teplo,
        </Polozka>
        <Polozka>
          <strong>z dalších oprávněných důvodů</strong>, zákon jako příklad uvádí změnu rozsahu
          nebo kvality služby.
        </Polozka>
      </Seznam>
      <P>
        Častý důvod v praxi je změna počtu osob v bytě, podle kterého se některé služby
        rozúčtovávají. Nájemník ti ji má podle <Zakon>§ 12</Zakon> písemně a bez zbytečného
        odkladu oznámit. Totéž platí pro vyšší spotřebu, kterou ukázalo vyúčtování. Zákon ji
        výslovně nejmenuje, proto ji v oznámení vždycky dolož čísly.
      </P>
      <P>
        Dvě věty z <Zakon>§ 4 odst. 4</Zakon> jsou pro praxi klíčové: změněnou zálohu lze
        požadovat <strong>nejdříve od prvního dne měsíce následujícího po doručení písemného
        oznámení</strong>. A když změna není v oznámení řádně odůvodněná, <strong>ke zvýšení
        nedojde</strong>.
      </P>
      <P>
        Z toho plynou tři praktická pravidla. Oznámení musí být <strong>písemné</strong>, musí
        být <strong>doručené</strong> (rozhoduje den, kdy ho nájemník dostal, ne kdy jsi ho
        odeslal) a musí mít <strong>konkrétní důvod</strong>. Souhlas nájemníka nepotřebuješ.
        Zvýšit zálohu jen proto, abys měl jistotu, nebo ji použít jako skryté zvýšení nájemného
        ale nejde. Nájemné má <OdkazClanek slug="zvyseni-najmu">vlastní pravidla</OdkazClanek>.
      </P>

      <H2 id="vypocet">Jak spočítat novou zálohu</H2>
      <P>
        Nejlepší podklad je čerstvé <OdkazClanek slug="vyuctovani-sluzeb">vyúčtování
        služeb</OdkazClanek> za rok 2026. Když je zúčtovacím obdobím kalendářní rok, musíš ho
        nájemníkovi doručit do 30. dubna 2027.
        Postup:
      </P>
      <Seznam cislovany>
        <Polozka>Vezmi skutečné náklady za rok <strong>po jednotlivých službách</strong>, ne jednou částkou.</Polozka>
        <Polozka>Vyděl je dvanácti, nebo počtem měsíců, kdy nájemník v bytě bydlel.</Polozka>
        <Polozka>Přičti zdražení, o kterém už víš: nový ceník, nové zálohy od SVJ, konec fixace.</Polozka>
        <Polozka>Zaokrouhli rozumně nahoru, třeba na padesátikoruny.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Byt 2+1 ve městě, teplo a voda jdou přes SVJ, elektřinu má nájemník přepsanou na sebe.
          Zálohy dosud 2 500 Kč měsíčně (teplo 1 400, voda 700, výtah a úklid 250, odpad 150), tedy 30 000 Kč za rok. Vyúčtování za rok 2026 ukázalo
          náklady 32 800 Kč a nedoplatek 2 800 Kč. SVJ od ledna 2027 zvedá zálohy na teplo o 5 %.
        </p>
      </Ramecek>
      <Tabulka
        hlavicka={['Služba', 'Náklady 2026', 'Měsíčně', 'Nová záloha 2027']}
        radky={[
          ['Teplo a teplá voda', '18 400 Kč', '1 533 Kč', '1 650 Kč (+5 % a zaokrouhlení)'],
          ['Studená voda a stočné', '9 600 Kč', '800 Kč', '800 Kč'],
          ['Výtah, úklid, osvětlení', '3 000 Kč', '250 Kč', '250 Kč'],
          ['Odvoz odpadu', '1 800 Kč', '150 Kč', '150 Kč'],
          ['Celkem', '32 800 Kč', '2 733 Kč', '2 850 Kč'],
        ]}
      />
      <P>
        Rozdíl 350 Kč měsíčně vypadá nepříjemně, ale nájemník je na tom líp než s dalším
        nedoplatkem tři tisíce na jaře. Hrubý výsledek ti spočítá i{' '}
        <OdkazKalkulacka slug="vyuctovani-sluzeb">kalkulačka vyúčtování služeb</OdkazKalkulacka>,
        která z vyúčtování rovnou navrhne novou zálohu. Rezervu na zdražení k ní přidej sám.
      </P>

      <H2 id="oznameni">Oznámení a evidenční list</H2>
      <P>
        Jak změnu technicky provést, záleží na tvé smlouvě. Když smlouva říká, že výše záloh je
        uvedená v <OdkazHeslo slug="evidencni-list">evidenčním listu</OdkazHeslo> a že ji smíš
        změnit písemným oznámením, pošleš nájemníkovi nový evidenční list s průvodním dopisem.
        Jak má list vypadat a jaká věta ve smlouvě rozhoduje, je v článku
        o <OdkazClanek slug="evidencni-list">evidenčním listu</OdkazClanek>.
      </P>
      <P>V oznámení nesmí chybět:</P>
      <Seznam>
        <Polozka>označení bytu a nájemní smlouvy,</Polozka>
        <Polozka>dosavadní a nová výše záloh, rozepsaná po službách,</Polozka>
        <Polozka>datum, od kterého nová záloha platí (první den měsíce po doručení nebo později),</Polozka>
        <Polozka>důvod změny s čísly, třeba „vyúčtování za rok 2026 a zvýšení záloh na teplo od SVJ o 5 % od 1. 1. 2027“,</Polozka>
        <Polozka>nová celková měsíční platba, aby nájemník věděl, kolik posílat.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          „Na základě vyúčtování služeb za rok 2026, které jste obdržel(a) 15. 3. 2027, a zvýšení
          záloh na teplo, které nám od 1. 1. 2027 předepsalo SVJ, upravuji podle § 4 odst. 4
          zákona č. 67/2013 Sb. měsíční zálohy na služby takto: teplo a teplá voda 1 650 Kč
          (dosud 1 400 Kč), studená voda a stočné 800 Kč (dosud 700 Kč), ostatní služby beze
          změny. Nová výše platí od 1. 4. 2027. Celková měsíční platba včetně nájemného činí
          od tohoto data … Kč.“
        </p>
      </Ramecek>
      <P>
        Doručení si pohlídej. Nejjistější je předat oznámení osobně proti podpisu, poslat ho
        doporučeně nebo e-mailem, pokud smlouva e-mail jako způsob doručování výslovně připouští.
        Když nájemník oznámení nedostane, nová záloha neplatí.
      </P>

      <H2 id="komunikace">Jak to nájemníkovi podat</H2>
      <P>
        Zákon souhlas nájemníka nevyžaduje, dobrý vztah ale ano. Pár věcí, které fungují:
      </P>
      <Seznam>
        <Polozka>
          <strong>Pošli změnu spolu s vyúčtováním.</strong> Nájemník vidí čísla a chápe, proč se
          záloha mění. Bez vyúčtování to působí jako libovůle.
        </Polozka>
        <Polozka>
          <strong>Ukaž, že je to v jeho zájmu.</strong> Zálohy nejsou tvůj příjem, všechno se na
          konci roku vyúčtuje. Vyšší záloha jen rozpustí nedoplatek do měsíců.
        </Polozka>
        <Polozka>
          <strong>Dej mu čas.</strong> I když by nová záloha mohla platit od příštího měsíce,
          posunout ji o měsíc nic nestojí a nájemník si stihne změnit trvalý příkaz.
        </Polozka>
        <Polozka>
          <strong>Snižuj, když je to namístě.</strong> Po velkém přeplatku zálohy sniž. Nájemník
          si to pamatuje, až budeš příště zvyšovat.
        </Polozka>
        <Polozka>
          <strong>Nabídni podklady.</strong> Nájemník má právo do 30 dnů od doručení vyúčtování
          požádat o doložení nákladů a způsobu stanovení záloh a ty mu musíš vyhovět do 30 dnů
          (<Zakon>§ 8</Zakon>). Když mu faktury ukážeš sám, většina otázek odpadne.
        </Polozka>
      </Seznam>
      <P>
        Když se nájemník brání nebo dál posílá starou částku, nedělej z toho hned spor.
        Zkontroluj, že oznámení bylo doručené a odůvodněné. Pokud ano, rozdíl je dlužná záloha
        a řešíš ji jako jakýkoli jiný nedoplatek. Nejpozději se srovná ve vyúčtování.
      </P>

      <Ramecek druh="housio">
        <p>
          V Housiu máš u každého nájmu předpis plateb s nájemným a zálohami zvlášť. Novou zálohu nastavíš ve smlouvě a už zapsané měsíce zůstanou na původní částce. Roční vyúčtování
          služeb z Housia ti rovnou ukáže i doporučenou novou zálohu. Oznámení nájemníkovi ale
          posíláš sám, Housio nájemníkům nic nerozesílá.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
