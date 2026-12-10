import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'co-nelze-uctovat-najemnikovi',
  nadpis: 'Co pronajímatel nesmí účtovat nájemníkovi: fond oprav, správa, pojištění domu',
  perex: 'Fond oprav, odměna správce, pojištění domu ani daň z nemovitosti nejsou služby a do záloh nájemníka nepatří. Proč to tak je, jak rozdělit předpis od SVJ, jak ty náklady legálně dostat do nájemného a co hrozí, když to uděláš špatně.',
  tema: 'najemne',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'sluzby', nadpis: 'Co jsou služby a co náklady vlastníka' },
    { id: 'zakaz', nadpis: 'Proč to nejde „přidat do záloh“' },
    { id: 'predpis', nadpis: 'Jak rozdělit předpis od SVJ' },
    { id: 'soud', nadpis: 'Co k fondu oprav řekl Nejvyšší soud' },
    { id: 'najemne', nadpis: 'Jak to legálně promítnout do nájemného' },
    { id: 'hrozi', nadpis: 'Co hrozí, když to účtuješ jako službu' },
  ],
  faq: [
    {
      otazka: 'Může pronajímatel chtít po nájemníkovi fond oprav?',
      odpoved: 'Jako zálohu na služby ne. Fond oprav je příspěvek vlastníka na správu domu, ne služba spojená s užíváním bytu. Pronajímatel ale může tenhle svůj náklad zohlednit ve výši nájemného, které si s nájemníkem sjedná.',
    },
    {
      otazka: 'Patří pojištění domu do vyúčtování služeb?',
      odpoved: 'Ne. Pojištění domu je součástí správy domu, kterou platí vlastník. Zákon o službách ho mezi služby neřadí a do vyúčtování nájemníkovi nepatří. Pronajímatel ho může jen promítnout do nájemného.',
    },
    {
      otazka: 'Můžu nájemníkovi zvýšit nájem, když SVJ zvedne fond oprav?',
      odpoved: 'Jednostranně jen podle pravidel zvyšování nájemného. Buď podle inflační nebo jiné doložky ve smlouvě, nebo návrhem podle § 2249 občanského zákoníku, nejvýš o 20 % za tři roky a do výše srovnatelného nájemného. Jinak jde jen o dohodu.',
    },
    {
      otazka: 'Může nájemník chtít zpátky fond oprav, který platil v zálohách?',
      odpoved: 'Může to zkusit jako vydání bezdůvodného obohacení. Obecná promlčecí lhůta je tři roky od chvíle, kdy se o tom dozvěděl, nejdéle deset let. Soud ale zkoumá, co strany ve skutečnosti ujednaly, nejen jak platbu nazvaly.',
    },
    {
      otazka: 'Kdo platí revize v domě, nájemník, nebo pronajímatel?',
      odpoved: 'Zákon o službách výslovně říká, že revize zařízení a součástí domu nejsou nákladem na služby. Do záloh na služby je tedy nedáš. Revize jsou náklad vlastníka a do nájmu se mohou promítnout jen přes výši nájemného.',
    },
  ],
  zdroje: [
    '§ 2247, § 2249, § 2251 a § 2257 občanského zákoníku (zákon č. 89/2012 Sb.)',
    '§ 2 a § 3 zákona č. 67/2013 Sb., o službách spojených s užíváním bytů',
    '§ 10 nařízení vlády č. 366/2013 Sb., o správě domu a pozemku',
    'rozsudek Nejvyššího soudu ze dne 6. 11. 2025, sp. zn. 26 Cdo 331/2025',
    '§ 629, § 638 a § 2991 občanského zákoníku',
  ],
}

export default function CoNelzeUctovatNajemnikovi() {
  return (
    <>
      <Perex>
        Každý měsíc ti od SVJ přijde předpis na pár tisíc a nabízí se ho celý přeposlat nájemníkovi
        jako „služby“. Jenže část z těch peněz jsou náklady, které nese vlastník, a do záloh
        nájemníka nepatří. Neznamená to, že je musíš platit ze svého. Jen je potřeba je mít ve
        správné kolonce.
      </Perex>

      <Shrnuti>
        <li>Nájemník platí jen dvě věci: nájemné a zálohy na služby. Nic dalšího po něm chtít nesmíš.</li>
        <li>Fond oprav, odměna správce, pojištění domu, daň z nemovitých věcí ani revize nejsou služby.</li>
        <li>Tyhle náklady můžeš legálně zahrnout do výše nájemného. Nejlépe hned při uzavření smlouvy.</li>
        <li>Nejvyšší soud v roce 2025 potvrdil, že fond oprav není služba, ale může být součástí sjednaného (pod)nájemného.</li>
        <li>Když ho účtuješ jako službu, riskuješ spor o vrácení a chybné vyúčtování.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="sluzby">Co jsou služby a co náklady vlastníka</H2>
      <P>
        Služby spojené s užíváním bytu vyjmenovává <Zakon>§ 3 zákona č. 67/2013 Sb.</Zakon> Jsou to
        zejména:
      </P>
      <Seznam>
        <Polozka>dodávka tepla a centralizované poskytování teplé vody,</Polozka>
        <Polozka>dodávka vody a odvádění odpadních vod,</Polozka>
        <Polozka>provoz výtahu,</Polozka>
        <Polozka>osvětlení a úklid společných prostor v domě,</Polozka>
        <Polozka>odvoz odpadních vod a čištění jímek,</Polozka>
        <Polozka>umožnění příjmu rozhlasového a televizního signálu,</Polozka>
        <Polozka>provoz a čištění komínů,</Polozka>
        <Polozka>odvoz komunálního odpadu.</Polozka>
      </Seznam>
      <P>
        Výčet je demonstrativní, takže si můžete ujednat i další služby. Musí to ale být opravdu
        služba, kterou nájemník spotřebovává, ne náklad na vlastnictví domu. Zákon k tomu
        v <Zakon>§ 2 písm. d)</Zakon> výslovně říká, že nákladem na služby <strong>nejsou revize
        zařízení a součástí domu, odpisy domu a další podobné položky</strong>.
      </P>
      <Tabulka
        hlavicka={['Služba, může do záloh', 'Náklad vlastníka, do záloh nepatří']}
        radky={[
          ['Teplo a teplá voda', 'Příspěvek do fondu oprav (na správu domu)'],
          ['Studená voda a stočné', 'Odměna správce, odměny výboru SVJ'],
          ['Výtah (provoz)', 'Pojištění domu'],
          ['Úklid a osvětlení společných prostor', 'Daň z nemovitých věcí'],
          ['Odvoz odpadu', 'Revize, odpisy, opravy domu'],
          ['Společná anténa, komín', 'Náklady na vyhotovení a doručení vyúčtování'],
        ]}
      />
      <P>
        Poslední položka vpravo je taky ze zákona: podle <Zakon>§ 7 odst. 4 zákona č. 67/2013 Sb.</Zakon> se
        náklady na vyhotovení a doručení vyúčtování nesmějí zahrnout do nákladů na služby. Pokud za
        vyúčtování platíš firmě, je to tvůj náklad.
      </P>

      <H2 id="zakaz">Proč to nejde „přidat do záloh“</H2>
      <P>
        Rozhodující je <Zakon>§ 2251 občanského zákoníku</Zakon>. Nájemník platí nájemné a společně
        s ním zálohy nebo náklady na služby, které zajišťuješ. A odstavec 2 dodává, že
        <strong> pronajímatel nesmí požadovat po nájemci jiná plnění</strong>, ať ve formě vkladu,
        nebo jinak.
      </P>
      <P>
        Nájemník ti tedy může platit jen dvě kategorie peněz:
      </P>
      <Seznam>
        <Polozka>
          <strong><OdkazHeslo slug="najemne">Nájemné</OdkazHeslo></strong>, jehož výši si sjednáte.
          Jsou to tvoje peníze, nic z nich nevyúčtováváš a daníš je.
        </Polozka>
        <Polozka>
          <strong><OdkazHeslo slug="zalohy-na-sluzby">Zálohy na služby</OdkazHeslo></strong>, které
          jednou ročně vyúčtuješ podle skutečných nákladů. Přeplatek vracíš, nedoplatek
          vybíráš.
        </Polozka>
      </Seznam>
      <P>
        Fond oprav, správa domu a pojištění nejsou spotřeba nájemníka, ale péče o majetek, který
        vlastníš ty. Patří k tomu i tvá povinnost podle <Zakon>§ 2257 OZ</Zakon> udržovat byt a dům ve
        stavu způsobilém k užívání. Nájemník platí jen běžnou údržbu
        a <OdkazClanek slug="drobne-opravy">drobné opravy</OdkazClanek>.
      </P>
      <P>
        Daň z nemovitých věcí platí ze zákona vlastník. Přeúčtovat ji nájemníkovi jako zvláštní
        platbu nejde ze stejného důvodu jako fond oprav.
      </P>

      <H2 id="predpis">Jak rozdělit předpis od SVJ</H2>
      <P>
        Předpis záloh od společenství nebo správce obvykle obsahuje obojí naráz. Část jsou příspěvky
        na <OdkazHeslo slug="svj">správu domu</OdkazHeslo> podle <Zakon>§ 1180 OZ</Zakon>, část zálohy
        na služby. <Zakon>Nařízení vlády č. 366/2013 Sb.</Zakon> přitom mezi smlouvy, které se uzavírají
        v rámci správy domu, výslovně řadí i pojištění domu.
      </P>
      <Ramecek druh="priklad">
        <p>
          <strong>Měsíční předpis od SVJ: 4 200 Kč.</strong>
        </p>
        <p>
          <strong>Náklady vlastníka:</strong> fond oprav 1 800 + odměna správce a výboru 250
          + pojištění domu 150 = <strong>2 200 Kč</strong>. Ty zůstávají na tobě, ročně 26 400 Kč.
        </p>
        <p>
          <strong>Služby:</strong> teplo 1 200 + voda 500 + výtah 100 + úklid 120 + osvětlení
          a anténa 80 = <strong>2 000 Kč</strong>. To jsou zálohy, které chceš po nájemníkovi
          a jednou ročně mu je vyúčtuješ.
        </p>
        <p>
          Když nájemník platí 15 000 Kč nájemné a 2 000 Kč zálohy, vychází to čistě. Fond oprav
          a správa jsou v nájemném schované tak, jak si je spočítáš. Nájemník má ve smlouvě jasně
          řečeno, co platí.
        </p>
      </Ramecek>
      <P>
        Když SVJ změní zálohy na služby, můžeš změnit zálohy nájemníkovi. Podle{' '}
        <Zakon>§ 4 odst. 4 zákona č. 67/2013 Sb.</Zakon> to jde v míře odpovídající změně ceny služby
        nebo z jiných oprávněných důvodů, a to nejdřív od měsíce po doručení písemného, řádně
        odůvodněného oznámení. Na zvýšení fondu oprav se tohle pravidlo nevztahuje, protože to
        služba není. Jak sestavit vyúčtování, popisuje článek
        o <OdkazClanek slug="vyuctovani-sluzeb">vyúčtování služeb</OdkazClanek>.
      </P>

      <H2 id="soud">Co k fondu oprav řekl Nejvyšší soud</H2>
      <P>
        Nejvyšší soud se tématem zabýval v rozsudku ze dne 6. 11. 2025,
        sp. zn. <strong>26 Cdo 331/2025</strong>. Šlo o podnájem družstevního bytu. Podnájemníci platili
        vedle podnájemného i zálohy, ve kterých byl schovaný fond oprav a platby družstvu na provoz
        domu. Později je žalovali zpátky a soudy prvního i druhého stupně jim vyhověly s tím, že
        nejde o služby.
      </P>
      <P>
        Nejvyšší soud jejich rozsudky zrušil a věc vrátil k novému projednání. Z odůvodnění:
      </P>
      <Seznam>
        <Polozka>
          Úhrady do fondu oprav a na provoz domu <strong>nejsou služby</strong> ve smyslu zákona
          č. 67/2013 Sb., přestože je výčet služeb demonstrativní.
        </Polozka>
        <Polozka>
          Pokud si to strany sjednají, mohou být <strong>součástí podnájemného</strong>, nikoli
          úhrady za služby.
        </Polozka>
        <Polozka>
          Nesprávné označení ve smlouvě samo o sobě neznamená, že je ujednání neplatné. Rozhoduje
          skutečná vůle stran, tedy jestli podnájemníci věděli, že fond oprav platí.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Rozsudek se týká podnájmu družstevního bytu, kde mají strany větší smluvní volnost. U běžného
          nájmu bytu od vlastníka platí navíc zákaz jiných plateb podle § 2251 OZ. Z rozsudku si proto
          neber, že „když se to špatně nazve, nic se neděje“. Ber si z něj, že fond oprav do služeb
          nepatří a že bezpečná cesta je mít ho výslovně v nájemném.
        </p>
      </Ramecek>

      <H2 id="najemne">Jak to legálně promítnout do nájemného</H2>
      <H3>Při nové smlouvě</H3>
      <P>
        U nové smlouvy je výše nájemného věcí dohody. Spočítej si roční náklady vlastníka, tedy fond
        oprav, správu, pojištění, daň z nemovitých věcí a rezervu na opravy, a promítni je do částky,
        kterou chceš. Jak dojít k rozumnému číslu, rozebírá článek
        o <OdkazClanek slug="vyse-najemneho">výši nájemného</OdkazClanek> a návratnost ověříš
        v <OdkazKalkulacka slug="vynos-z-pronajmu">kalkulačce výnosu z pronájmu</OdkazKalkulacka>.
      </P>
      <Ramecek druh="vzor">
        <p>
          „Nájemné činí 15 000 Kč měsíčně. Nájemné zahrnuje i náklady pronajímatele na správu domu,
          zejména příspěvek do fondu oprav, odměnu správce a pojištění domu. Vedle nájemného platí
          nájemce měsíční zálohy na služby ve výši 2 000 Kč, které pronajímatel vyúčtuje podle
          zákona č. 67/2013 Sb.“
        </p>
      </Ramecek>
      <P>
        Rozepsat složky nájemného ve smlouvě nemusíš. Když to uděláš, má nájemník jasno, za co platí,
        a předejdeš pozdějším dohadům. Fond oprav ale nikdy nedávej do tabulky záloh na služby.
      </P>
      <H3>Během nájmu</H3>
      <P>
        Když SVJ zvedne fond oprav během běžící smlouvy, nemůžeš si rozdíl jednoduše připsat do
        záloh. Zbývají cesty ke zvýšení nájemného:
      </P>
      <Seznam>
        <Polozka>
          <strong>Doložka ve smlouvě.</strong> Podle <Zakon>§ 2248 OZ</Zakon> si můžete sjednat
          každoroční zvyšování nájemného, typicky o inflaci. Proto se vyplatí ji mít.
        </Polozka>
        <Polozka>
          <strong>Návrh podle § 2249 OZ.</strong> Pokud zvyšování nemáte ujednané ani vyloučené,
          můžeš písemně navrhnout zvýšení až do výše srovnatelného nájemného v místě, nejvýš však
          o 20 % za tři roky a nejdřív 12 měsíců po posledním zvýšení.
        </Polozka>
        <Polozka>
          <strong>Po stavebních úpravách podle § 2250 OZ.</strong> Když úpravy trvale zlepšují byt
          nebo dům nebo šetří energii, můžete se dohodnout na zvýšení nejvýš o 10 % účelně
          vynaložených nákladů ročně.
        </Polozka>
        <Polozka>
          <strong>Dohoda.</strong> Vysvětli nájemníkovi, co se změnilo, a sepište
          <OdkazClanek slug="dodatek-ke-smlouve"> dodatek</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Podrobný postup včetně lhůt najdeš v článku
        o <OdkazClanek slug="zvyseni-najmu">zvýšení nájmu</OdkazClanek>.
      </P>

      <H2 id="hrozi">Co hrozí, když to účtuješ jako službu</H2>
      <Seznam>
        <Polozka>
          <strong>Nárok na vrácení.</strong> Co nájemník zaplatil bez právního důvodu, může požadovat
          zpět jako bezdůvodné obohacení podle <Zakon>§ 2991 OZ</Zakon>. Promlčecí lhůta je tři roky
          od chvíle, kdy se o tom dozvěděl nebo dozvědět měl, nejdéle však deset let od obohacení.
          Při úmyslném obohacení až patnáct let (<Zakon>§ 629 a § 638 OZ</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Chybné vyúčtování.</strong> Vyúčtování služeb musí obsahovat skutečné náklady po
          jednotlivých službách. Fond oprav v něm nemá co dělat a nájemník proti vyúčtování může vznést námitky podle § 8 zákona č. 67/2013 Sb.
        </Polozka>
        <Polozka>
          <strong>Zmatek v daních.</strong> Peníze na fond oprav jsou tvůj příjem z nájmu a fond
          oprav, který SVJ zaplatíš, je tvůj výdaj. Když je máš mezi zálohami, snadno se to
          v přiznání poplete. Jak se fond oprav uplatňuje, vysvětluje článek
          o <OdkazClanek slug="vydaje-z-pronajmu">skutečných výdajích u pronájmu</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Pokud jsi fond oprav dosud účtoval v zálohách, oprav to od příštího zúčtovacího období. Dohodni
        se s nájemníkem na dodatku, kde se celková částka nezmění, jen se fond oprav přesune ze záloh
        do nájemného. Nájemník nic nepřiplatí a ty máš smlouvu v pořádku.
      </P>

      <Ramecek druh="housio">
        <p>
          V Housiu má každá měsíční platba předpis s nájemným a zálohami zvlášť. Roční vyúčtování
          služeb pak počítá jen se zálohami a vyjde jako doklad pro nájemníka, včetně doporučené nové
          zálohy na další rok.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
