import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'pojisteni-pronajimaneho-bytu',
  nadpis: 'Pojištění pronajímaného bytu: nemovitost, vybavení a odpovědnost',
  perex: 'Co pojišťuje SVJ a co musíš ty, proč pojišťovně říct o pronájmu, jak funguje odpovědnost z vlastnictví, co můžeš chtít po nájemníkovi, jestli jde pojistit neplacení nájmu a jak pojistku včas vypovědět.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'svj', nadpis: 'Co pojišťuje dům a co ty' },
    { id: 'byt', nadpis: 'Pojištění bytu a vybavení' },
    { id: 'odpovednost', nadpis: 'Odpovědnost pronajímatele' },
    { id: 'najemnik', nadpis: 'Pojištění nájemníka ve smlouvě' },
    { id: 'najemne', nadpis: 'Dá se pojistit neplacení nájmu?' },
    { id: 'vypoved', nadpis: 'Výročí, změna a výpověď pojistky' },
    { id: 'dane', nadpis: 'Pojistné v daních' },
  ],
  faq: [
    {
      otazka: 'Stačí pronajímanému bytu pojištění domu, které platí SVJ?',
      odpoved: 'Většinou ne. Pojistka SVJ chrání hlavně dům a jeho společné části. Co je uvnitř bytu, tvoje vybavení a tvoje odpovědnost za škody sousedům tím automaticky kryté být nemusí. Rozsah zjistíš z pojistné smlouvy SVJ, kterou si můžeš vyžádat u výboru nebo správce.',
    },
    {
      otazka: 'Musím pojišťovně oznámit, že byt pronajímám?',
      odpoved: 'Pokud se na to pojišťovna při sjednání ptala, nebo to ve smlouvě stojí, ano. Občanský zákoník ukládá oznámit bez zbytečného odkladu změnu okolností, které zvyšují pojistné riziko. Když to neoznámíš, může pojišťovna pojištění vypovědět nebo snížit plnění.',
    },
    {
      otazka: 'Můžu po nájemníkovi chtít, aby měl pojištění odpovědnosti?',
      odpoved: 'Do smlouvy to dát můžeš a v praxi se to běžně dělá. Zákon to výslovně neřeší a soudní praxe k tomu není ustálená, takže to ber jako doplněk. Nájemník může pojistku později zrušit nebo nezaplatit, proto chtěj doklad nejen při podpisu, ale třeba jednou ročně.',
    },
    {
      otazka: 'Jak vypovědět pojištění bytu?',
      odpoved: 'Nejčastěji ke konci pojistného období, typicky k výročí. Výpověď musí pojišťovně dojít aspoň šest týdnů předem, jinak pojištění trvá ještě další období. Dál jde vypovědět do dvou měsíců od uzavření smlouvy s osmidenní výpovědní dobou a do tří měsíců od oznámení pojistné události s měsíční.',
    },
    {
      otazka: 'Je pojištění pronajímaného bytu daňový výdaj?',
      odpoved: 'Ano, pokud uplatňuješ skutečné výdaje. Pojistné na pronajímaný byt a jeho vybavení patří mezi běžné výdaje z pronájmu. U paušálu se nic navíc neuplatňuje, protože 30 % pokrývá všechny výdaje. Pojistku, která kryje i tvůj soukromý život, nech posoudit účetní.',
    },
  ],
  zdroje: [
    '§ 2790 až 2793 a § 2803 až 2807 občanského zákoníku (změna pojistného rizika, zánik pojištění)',
    '§ 2854 občanského zákoníku (podpojištění)',
    '§ 10 odst. 1 nařízení vlády č. 366/2013 Sb., o úpravě některých záležitostí souvisejících se správou domu a pozemku',
    '§ 9 zákona č. 586/1992 Sb., o daních z příjmů',
  ],
}

export default function PojisteniPronajimanehoBytu() {
  return (
    <>
      <Perex>
        U vlastního bytu stačí jedna pojistka a trocha štěstí. U pronajímaného bytu bydlí někdo jiný,
        tvoje vybavení používá cizí člověk a když z bytu vyteče voda k sousedům, ptají se tebe.
        Pojištění tu nejde vyřešit jednou smlouvou. Je potřeba vědět, co kryje dům, co ty
        a co nájemník, a kde mezi tím zůstávají díry.
      </Perex>

      <Shrnuti>
        <li>Pojistka SVJ chrání hlavně dům a společné části. Byt zevnitř, vybavení a odpovědnost si řeš sám.</li>
        <li>Pojišťovně řekni, že byt pronajímáš. Jinak riskuješ výpověď nebo nižší plnění.</li>
        <li>Pojištění odpovědnosti z vlastnictví nemovitosti kryje škody, které byt způsobí ostatním.</li>
        <li>Pojištění odpovědnosti po nájemníkovi chtít můžeš, ale hlídej, že ho opravdu má.</li>
        <li>Pojistku vypovíš nejčastěji k výročí. Výpověď musí dojít aspoň šest týdnů předem.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="svj">Co pojišťuje dům a co ty</H2>
      <P>
        V bytovém domě se SVJ stará o pojištění domu. Nařízení o správě domu ho výslovně uvádí mezi
        smlouvami, které osoba odpovědná za správu domu uzavírá <Zakon>§ 10 odst. 1 NV 366/2013 Sb.</Zakon>.
        Platíš ho ve svých příspěvcích na správu domu. Co přesně kryje, ale určuje konkrétní pojistná
        smlouva, a ta se dům od domu liší.
      </P>
      <Tabulka
        hlavicka={['Co', 'Obvykle pojišťuje', 'Poznámka']}
        radky={[
          ['Střecha, fasáda, chodby, výtah, společné rozvody', 'SVJ (pojištění domu)', 'platíš v příspěvcích na správu'],
          ['Byt zevnitř: podlahy, obklady, vnitřní dveře, vestavěné věci', 'ty, pojištěním bytové jednotky', 'záleží na pojistce SVJ, ověř'],
          ['Tvoje vybavení: kuchyňská linka, spotřebiče, nábytek', 'ty, pojištěním domácnosti nebo vybavení', 'pojistka SVJ ho kryté mít nemusí'],
          ['Škody, které byt způsobí sousedům', 'ty, pojištěním odpovědnosti z vlastnictví', 'vytopení, požár, pád věci'],
          ['Věci nájemníka a jeho odpovědnost', 'nájemník', 'tvoje pojistka na ně nedosáhne'],
        ]}
      />
      <P>
        Pojistnou smlouvu domu si vyžádej od výboru nebo správce. Hledej v ní, jestli pojišťuje celý
        dům včetně jednotek, nebo jen společné části, na jakou hodnotu a jaká je spoluúčast. Teprve
        pak víš, co máš pojistit sám. V rodinném domě nebo u bytu mimo SVJ je všechno na tobě.
      </P>

      <H2 id="byt">Pojištění bytu a vybavení</H2>
      <P>
        Pojištění bytové jednotky kryje stavební součásti bytu: zdi, podlahy, okna, dveře, rozvody
        v bytě. Pojištění domácnosti nebo vybavení kryje movité věci. U pronájmu jde o to, co v bytě
        nechává pronajímatel: spotřebiče, nábytek, kuchyň. Kde přesně je hranice, určují pojistné
        podmínky. Kuchyňská linka může být jednou stavební součástí, jindy vybavením.
      </P>
      <H3>Řekni, že pronajímáš</H3>
      <P>
        Pojišťovny se na pronájem ptají, protože mění riziko. Byt pojištěný jako vlastní bydlení
        a pak pronajatý je přesně případ, kdy se změnily okolnosti uvedené ve smlouvě. Zákon
        ukládá takovou změnu oznámit bez zbytečného odkladu <Zakon>§ 2790 OZ</Zakon>. Když to
        neuděláš, může pojišťovna pojištění vypovědět a při škodě snížit plnění{' '}
        <Zakon>§ 2793 OZ</Zakon>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Projdi si pojistné podmínky i z druhé strany: některé pojistky domácnosti počítají s tím,
          že v bytě bydlíš ty. Dlouhodobě pronajatý byt pak nemusí splňovat podmínky, na které byla
          smlouva postavená. Zeptej se pojišťovny písemně a odpověď si schovej.
        </p>
      </Ramecek>
      <H3>Podpojištění</H3>
      <P>
        Pojistná částka má odpovídat tomu, kolik by stálo byt opravit nebo vybavení koupit znovu.
        Když je nižší, pojišťovna sníží plnění ve stejném poměru <Zakon>§ 2854 OZ</Zakon>, pokud
        smlouva neříká jinak.
      </P>
      <Ramecek druh="priklad">
        <p>
          Vybavení bytu má dnes hodnotu 400 000 Kč, ale pojištěné je na 200 000 Kč, protože to tak
          bylo nastavené před deseti lety. Při požáru vznikne škoda 100 000 Kč. Pojištění kryje
          polovinu hodnoty, a tak pojišťovna zaplatí 50 000 Kč. Zbytek jde za tebou, přestože škoda
          byla hluboko pod pojistnou částkou.
        </p>
      </Ramecek>
      <P>
        Pojistnou částku si proto zkontroluj při každém výročí, po rekonstrukci a po větším nákupu
        vybavení. Některé smlouvy mají automatickou indexaci nebo ujednání, že se podpojištění
        neuplatní. Stojí za to vědět, jestli je ta tvoje má.
      </P>

      <H2 id="odpovednost">Odpovědnost pronajímatele</H2>
      <P>
        Pojištění odpovědnosti z vlastnictví nemovitosti kryje škodu, kterou tvůj byt způsobí
        někomu jinému. Typicky praskne přívod vody a vyteče to o patro níž, oheň z bytu se rozšíří
        k sousedům nebo upadne kus balkonu. Jako vlastník za stav bytu odpovídáš, i když v něm
        nebydlíš.
      </P>
      <Seznam>
        <Polozka>
          <strong>Nejde o odpovědnost v běžném životě.</strong> Ta kryje, co způsobíš ty jako
          člověk. U pronájmu potřebuješ odpovědnost z vlastnictví té konkrétní nemovitosti. Často se
          sjednává jako součást pojištění bytu, ale ne automaticky.
        </Polozka>
        <Polozka>
          <strong>Limit plnění.</strong> Vytopení několika bytů nebo škoda na zdraví se rychle dostane
          do milionů. Nízký limit je falešná úspora.
        </Polozka>
        <Polozka>
          <strong>Škodu z bytu způsobenou nájemníkem</strong> řeší primárně jeho pojištění
          odpovědnosti. Jestli plní i tvoje, záleží na tom, kdo za škodu odpovídá. Proto se vyplatí
          mít pojištěné obě strany.
        </Polozka>
      </Seznam>
      <P>
        Pojišťovna při škodě často chce vidět, že bylo zařízení v pořádku. Revizní zprávy plynu
        a elektřiny se tu hodí. Které jsou povinné, je v článku
        o <OdkazClanek slug="povinne-revize">povinných revizích</OdkazClanek>.
      </P>

      <H2 id="najemnik">Pojištění nájemníka ve smlouvě</H2>
      <P>
        Nájemník si pojišťuje své věci, tedy domácnost, a svou odpovědnost. Tvoje pojistka na jeho
        věci nedosáhne a jeho pojistka nekryje tvoje vybavení, pokud nemá zvlášť sjednané pojištění
        odpovědnosti za škodu na pronajatých věcech. To ale nabízí jen část pojišťoven.
      </P>
      <H3>Můžeš pojištění po nájemníkovi chtít?</H3>
      <P>
        Zákon tuhle povinnost neupravuje. Ujednání ve smlouvě, že si nájemník sjedná pojištění
        odpovědnosti a na požádání ho doloží, je v praxi běžné. Například právníci dTestu ho
        považují za přiměřené, protože pojištění je i v zájmu nájemníka. Soudní praxe k tomu
        ustálená není a k ujednání, které nájemníkovi ukládá zjevně nepřiměřenou povinnost,
        se nepřihlíží <Zakon>§ 2239 OZ</Zakon>. Proto:
      </P>
      <Seznam>
        <Polozka>formuluj to věcně: pojištění odpovědnosti za škodu s rozumným limitem a doložení na požádání,</Polozka>
        <Polozka>neváž na to přísné sankce, spor by se pak točil právě kolem přiměřenosti,</Polozka>
        <Polozka>doklad chtěj při podpisu a pak třeba jednou ročně, pojistku jde kdykoli zrušit nebo přestat platit,</Polozka>
        <Polozka>počítej s tím, že běžné opotřebení ani úmyslné škody pojištění nekryje.</Polozka>
      </Seznam>
      <P>
        Pojištění nájemníka nenahrazuje <OdkazClanek slug="jistota-kauce">kauci</OdkazClanek>{' '}
        ani tvoje vlastní pojištění. Je to další vrstva. Jak smlouvu postavit celou, najdeš v článku
        o <OdkazClanek slug="najemni-smlouva">nájemní smlouvě</OdkazClanek>.
      </P>

      <H2 id="najemne">Dá se pojistit neplacení nájmu?</H2>
      <P>
        Na českém trhu se setkáš s připojištěním ztráty nájemného. Podle veřejně dostupných pojistných
        podmínek ale kryje situaci, kdy byt po pojištěné škodě, třeba požáru nebo vytopení,
        nejde užívat a ty přicházíš o nájem. Plní obvykle za omezený počet měsíců nebo do limitu.
        Na nájemníka, který prostě přestane platit, se podle nich nevztahuje.
      </P>
      <P>
        Běžně dostupné pojištění proti neplatičům pro malé pronajímatele jsme nenašli. Když ti
        ho někdo nabízí, přečti si podmínky: co je pojistná událost, po kolika měsících plní,
        jaká je čekací doba a co musíš sám udělat, než pojišťovna zaplatí. Proti neplacení tě
        spolehlivěji chrání <OdkazClanek slug="provereni-najemnika">prověření nájemníka</OdkazClanek>,
        kauce a rychlá reakce. Co dělat, když už nájemník neplatí, je v článku
        o <OdkazClanek slug="neplatici-najemnik">neplatícím nájemníkovi</OdkazClanek>.
      </P>

      <H2 id="vypoved">Výročí, změna a výpověď pojistky</H2>
      <P>
        Pojistku na dobu neurčitou s ročním pojistným nejde vypovědět kdykoli. Zákon dává tyhle možnosti:
      </P>
      <Tabulka
        hlavicka={['Kdy', 'Jak', 'Kdy pojištění skončí']}
        radky={[
          ['ke konci pojistného období (obvykle výročí)', 'výpověď doručená aspoň 6 týdnů předem', 'ke konci období; pozdě doručená až ke konci dalšího'],
          ['do 2 měsíců od uzavření smlouvy', 'výpověď', 'po 8 dnech'],
          ['do 3 měsíců od oznámení pojistné události', 'výpověď', 'po 1 měsíci'],
          ['kdykoli', 'dohoda s pojišťovnou', 'podle dohody'],
        ]}
      />
      <P>
        Vychází to z <Zakon>§ 2805 a 2807 OZ</Zakon>. Pojistka na dobu určitou s automatickým
        prodloužením se neprodlouží, když ji aspoň šest týdnů před koncem odmítneš{' '}
        <Zakon>§ 2803 OZ</Zakon>. Konkrétní smlouva může mít další důvody, třeba při změně pojistného.
      </P>
      <Ramecek druh="pozor">
        <p>
          Nová pojistka by měla začít platit nejpozději v den, kdy stará skončí. Byt bez pojištění
          i na týden je zbytečné riziko. Termín výpovědi si dej do kalendáře dva měsíce před výročím,
          ať máš čas srovnat nabídky.
        </p>
      </Ramecek>
      <P>
        Když nezaplatíš pojistné, pojišťovna tě upomene a dá ti nejméně měsíc. Pak pojištění
        zanikne <Zakon>§ 2804 OZ</Zakon>. Jako způsob, jak se pojistky zbavit, to nepoužívej:
        dlužné pojistné za uplynulé období zůstává a byt můžeš nechat nepojištěný dřív, než
        čekáš. Výročí se týká i odpovědnosti a domácnosti, každá pojistka může mít jiné.
      </P>

      <H2 id="dane">Pojistné v daních</H2>
      <P>
        Pokud u příjmů z nájmu uplatňuješ
        <OdkazHeslo slug="skutecne-vydaje"> skutečné výdaje</OdkazHeslo>, je pojistné na
        pronajímaný byt, jeho vybavení a odpovědnost z jeho vlastnictví běžným výdajem. Schovej
        si pojistnou smlouvu a doklad o zaplacení. U
        <OdkazHeslo slug="vydajovy-pausal"> 30% paušálu</OdkazHeslo> se pojistné zvlášť neuplatňuje,
        paušál pokrývá všechny výdaje.
      </P>
      <Seznam>
        <Polozka>
          <strong>Pojistka pro víc věcí najednou</strong>, třeba byt k pronájmu i vlastní bydlení
          nebo odpovědnost i v běžném životě: do výdajů patří jen část týkající se pronájmu.
          Jak ji určit, nech posoudit účetní.
        </Polozka>
        <Polozka>
          <strong>Pojistné plnění:</strong> když ti pojišťovna za škodu na bytě zaplatila, pošli
          účetní kromě faktury za opravu i doklad o plnění, ať ví, jak s tím naložit.
        </Polozka>
      </Seznam>
      <P>
        Víc o výdajích u pronájmu je v článku o <OdkazClanek slug="vydaje-z-pronajmu">skutečných
        výdajích</OdkazClanek>, o <OdkazClanek slug="dane-z-pronajmu">daních
        z pronájmu</OdkazClanek> a v hesle <OdkazHeslo slug="pojisteni-nemovitosti">pojištění
        pronajímané nemovitosti</OdkazHeslo>.
      </P>

      <Ramecek druh="housio">
        <p>
          V Housiu si ke každému bytu zapíšeš pojistky: která patří ke kterému bytu, kolik stojí
          ročně a kdy končí. V exportu do Excelu je pojištění na samostatném listu, takže ho máš
          po ruce i pro účetní.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
