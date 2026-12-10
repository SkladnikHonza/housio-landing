import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zalohy-na-sluzby',
  nadpis: 'Zálohy na služby v Česku v roku 2027: ako ich nastaviť a kedy zmeniť',
  perex: 'Regulovaná zložka elektriny aj plynu od januára 2027 mierne zdražie a vyúčtovanie za rok 2026 ukáže, či zálohy stačili. Kedy smieš zálohy zmeniť bez podpisu nájomcu, ako novú zálohu spočítať a ako zmenu oznámiť, aby platila.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'energie', nadpis: 'Čo robia ceny energií v roku 2027' },
    { id: 'kdo-plati', nadpis: 'Elektrina a plyn: na nájomcovi, alebo cez teba' },
    { id: 'zakon', nadpis: 'Kedy smieš zálohy zmeniť' },
    { id: 'vypocet', nadpis: 'Ako spočítať novú zálohu' },
    { id: 'oznameni', nadpis: 'Oznámenie a evidenčný list' },
    { id: 'komunikace', nadpis: 'Ako to nájomcovi podať' },
  ],
  faq: [
    {
      otazka: 'Môžem zvýšiť zálohy na služby bez súhlasu nájomcu?',
      odpoved: 'Áno. Podľa § 4 ods. 4 zákona č. 67/2013 Sb. môže poskytovateľ služieb zmeniť mesačnú zálohu v miere zodpovedajúcej zmene ceny služby alebo z iných oprávnených dôvodov, napríklad pri zmene rozsahu služby. Zmenu musíš nájomcovi písomne oznámiť a riadne odôvodniť.',
    },
    {
      otazka: 'Odkedy platí nová výška zálohy?',
      odpoved: 'Najskôr od prvého dňa mesiaca, ktorý nasleduje po doručení písomného oznámenia. Keď nájomca dostane oznámenie 20. januára, môže nová záloha platiť najskôr od 1. februára. Spätne zálohu zvýšiť nemožno.',
    },
    {
      otazka: 'Čo ak zmenu záloh neodôvodním?',
      odpoved: 'Potom k zvýšeniu nedôjde, zákon to hovorí výslovne. Nájomca ďalej platí pôvodnú zálohu. Odôvodnenie preto napíš konkrétne: o koľko zdražel dodávateľ alebo čo ukázalo vyúčtovanie, najlepšie s číslami.',
    },
    {
      otazka: 'Musím zálohy meniť kvôli zdraženiu regulovanej zložky energií od januára 2027?',
      odpoved: 'Nemusíš. Regulovaná zložka elektriny rastie v priemere o 2,8 % a pri plyne o 3,6 %, celkovú cenu však ovplyvňuje aj cenník dodávateľa. Keď zálohy za rok 2026 len-len stačili, je rozumné ich upraviť. Keď vyšiel preplatok, často stačí nechať ich, ako sú.',
    },
    {
      otazka: 'Môžem zálohy aj znížiť?',
      odpoved: 'Áno, a keď vyúčtovanie ukáže veľký preplatok, je to fér voči nájomcovi. Zálohy majú zodpovedať predpokladaným nákladom, nemajú to byť nútené úspory. Zníženie oznám rovnako ako zvýšenie, písomne a s dôvodom.',
    },
  ],
  zdroje: [
    'zákon č. 67/2013 Sb., § 3, § 4, § 7, § 8 a § 12',
    'Energetický regulačný úrad (Energetický regulační úřad), cenové rozhodnutia na rok 2027 (tlačová správa z decembra 2026)',
  ],
}

export default function ZalohyNaSluzby() {
  return (
    <>
      <Perex>
        Zálohy na služby sú najmenej zábavná časť prenájmu. Nikto ich nerieši, kým na jar
        nepríde vyúčtovanie s nedoplatkom, ktorý nájomca nemá z čoho zaplatiť. Prelom roka je
        pritom ideálna chvíľa dať ich do poriadku: energie majú nové ceny, máš v ruke čísla za celý rok
        a zákon ti dovoľuje zálohy upraviť aj bez podpisu nájomcu. Len to musíš urobiť správne.
      </Perex>

      <Shrnuti>
        <li>Regulovaná zložka elektriny od januára 2027 rastie v priemere o 2,8 %, pri plyne o 3,6 %. Príspevok na POZE zostáva nulový.</li>
        <li>Zálohy môžeš zmeniť jednostranne, ale len s písomným a odôvodneným oznámením.</li>
        <li>Nová záloha platí najskôr od prvého dňa mesiaca po doručení oznámenia. Spätne nikdy.</li>
        <li>Novú zálohu počítaj po jednotlivých službách zo skutočných nákladov a známeho zdraženia.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="energie">Čo robia ceny energií v roku 2027</H2>
      <P>
        Cena elektriny aj plynu má dve časti. <strong>Regulovanú zložku</strong> (distribúcia,
        systémové služby a ďalšie poplatky) určuje Energetický regulačný úrad (Energetický regulační úřad) a platí ju každý
        rovnako podľa distribučného územia a sadzby. <strong>Obchodná zložka</strong> (silová
        elektrina, komodita plynu) je podľa cenníka alebo zmluvy u dodávateľa.
      </P>
      <Tabulka
        hlavicka={['', 'Čo sa deje od 1. 1. 2027']}
        radky={[
          ['Elektrina, regulovaná zložka pre domácnosti', 'v priemere +2,8 % medziročne'],
          ['Plyn, regulovaná zložka pre domácnosti', 'v priemere +3,6 % medziročne'],
          ['Príspevok na POZE (obnoviteľné zdroje)', 'zostáva nulový, podporu ďalej platí štát z rozpočtu'],
          ['Obchodná zložka', 'podľa dodávateľa; pri fixácii bez zmeny do jej konca'],
        ]}
      />
      <P>
        Pre väčšinu bytov z toho vyplýva mierne zdraženie, žiadny skok. Lenže regulovaná zložka je len
        časť účtu. Keď nájomcovi alebo tebe v roku 2027 končí fixácia, môže sa celková cena
        pohnúť viac než o pár percent oboma smermi. Rovnako teplo z teplárne a vodné so stočným
        majú vlastné cenníky, ktoré sa menia podľa dodávateľa a obce. Preto nemá zmysel zvyšovať
        všetky zálohy plošne o „infláciu“. Pozri sa, čo konkrétne v tvojom byte platíš a komu.
      </P>

      <H2 id="kdo-plati">Elektrina a plyn: na nájomcovi, alebo cez teba</H2>
      <P>
        Rozhoduje, na koho je napísané <OdkazHeslo slug="odberne-misto">odberné miesto</OdkazHeslo>.
      </P>
      <H3>Odberné miesto prepísané na nájomcu</H3>
      <P>
        Nájomca má vlastnú zmluvu s dodávateľom, platí mu zálohy priamo a dodávateľ mu ich sám
        upravuje. Ty s tým nemáš nič spoločné. Elektrina ani plyn potom do tvojich záloh ani do
        vyúčtovania nepatria. Je to najjednoduchšia varianta a pri dlhodobom nájme ju odporúčame.
        Len si pri odovzdaní bytu zapíš stavy meradiel do{' '}
        <OdkazClanek slug="predavaci-protokol">odovzdávacieho protokolu</OdkazClanek>.
      </P>
      <H3>Zmluva s dodávateľom zostáva na tebe</H3>
      <P>
        Dodávateľovi platíš zálohy ty a od nájomcu ich vyberáš. Elektrinu zákon č. 67/2013 Sb.
        vo výpočte služieb v <Zakon>§ 3</Zakon> výslovne nemenuje, výpočet je však len príkladný
        („najmä“). Keď elektrinu alebo plyn prefakturovávaš, uveď ich v zmluve ako službu so
        samostatnou zálohou a na konci roka ich vyúčtuj rovnako ako vodu alebo teplo. Na nájomcu
        prefakturuj skutočné náklady podľa faktúr, žiadnu prirážku.
      </P>
      <Ramecek druh="pozor">
        <p>
          Keď máš energie na sebe a dodávateľ ti od januára zvýši zálohy, neprenesie sa to na
          nájomcu samo. Musíš mu novú zálohu oznámiť postupom nižšie. Inak rozdiel celý rok
          platíš ty a dorovnáš ho až vo vyúčtovaní, teda najskôr na jar 2028.
        </p>
      </Ramecek>

      <H2 id="zakon">Kedy smieš zálohy zmeniť</H2>
      <P>
        Pravidlá sú v <Zakon>§ 4 zákona č. 67/2013 Sb.</Zakon> Výšku záloh si s nájomcom
        najprv dohodnete v zmluve. Keď sa nedohodnete, určíš ich ako mesačný podiel
        predpokladaných ročných nákladov podľa uplynulého roka, posledného zúčtovacieho obdobia
        alebo podľa predpokladaných cien bežného roka.
      </P>
      <P>
        Počas roka potom smieš mesačnú zálohu zmeniť:
      </P>
      <Seznam>
        <Polozka>
          <strong>v miere zodpovedajúcej zmene ceny služby</strong>, napríklad keď tepláreň alebo
          vodáreň zdražie alebo keď ti SVJ zvýši zálohy na teplo,
        </Polozka>
        <Polozka>
          <strong>z ďalších oprávnených dôvodov</strong>, zákon ako príklad uvádza zmenu rozsahu
          alebo kvality služby.
        </Polozka>
      </Seznam>
      <P>
        Častým dôvodom v praxi je zmena počtu osôb v byte, podľa ktorého sa niektoré služby
        rozúčtovávajú. Nájomca ti ju má podľa <Zakon>§ 12</Zakon> písomne a bez zbytočného
        odkladu oznámiť. To isté platí pre vyššiu spotrebu, ktorú ukázalo vyúčtovanie. Zákon ju
        výslovne nemenuje, preto ju v oznámení vždy dolož číslami.
      </P>
      <P>
        Dve vety z <Zakon>§ 4 ods. 4</Zakon> sú pre prax kľúčové: zmenenú zálohu možno
        požadovať <strong>najskôr od prvého dňa mesiaca nasledujúceho po doručení písomného
        oznámenia</strong>. A keď zmena nie je v oznámení riadne odôvodnená, <strong>k zvýšeniu
        nedôjde</strong>.
      </P>
      <P>
        Z toho vyplývajú tri praktické pravidlá. Oznámenie musí byť <strong>písomné</strong>, musí
        byť <strong>doručené</strong> (rozhoduje deň, keď ho nájomca dostal, nie keď si ho
        odoslal) a musí mať <strong>konkrétny dôvod</strong>. Súhlas nájomcu nepotrebuješ.
        Zvýšiť zálohu len preto, aby si mal istotu, alebo ju použiť ako skryté zvýšenie nájomného
        však nemožno. Nájomné má <OdkazClanek slug="zvyseni-najmu">vlastné pravidlá</OdkazClanek>.
      </P>

      <H2 id="vypocet">Ako spočítať novú zálohu</H2>
      <P>
        Najlepším podkladom je čerstvé <OdkazClanek slug="vyuctovani-sluzeb">vyúčtovanie
        služieb</OdkazClanek> za rok 2026. Keď je zúčtovacím obdobím kalendárny rok, musíš ho
        nájomcovi doručiť do 30. apríla 2027.
        Postup:
      </P>
      <Seznam cislovany>
        <Polozka>Vezmi skutočné náklady za rok <strong>po jednotlivých službách</strong>, nie jednou sumou.</Polozka>
        <Polozka>Vydeľ ich dvanástimi alebo počtom mesiacov, keď nájomca v byte býval.</Polozka>
        <Polozka>Pripočítaj zdraženie, o ktorom už vieš: nový cenník, nové zálohy od SVJ, koniec fixácie.</Polozka>
        <Polozka>Zaokrúhli rozumne nahor, napríklad na päťdesiatky.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Byt 2+1 v meste, teplo a voda idú cez SVJ, elektrinu má nájomca prepísanú na seba.
          Zálohy doteraz 2 500 Kč mesačne (teplo 1 400, voda 700, výťah a upratovanie 250, odpad 150), teda 30 000 Kč za rok. Vyúčtovanie za rok 2026 ukázalo
          náklady 32 800 Kč a nedoplatok 2 800 Kč. SVJ od januára 2027 zvyšuje zálohy na teplo o 5 %.
        </p>
      </Ramecek>
      <Tabulka
        hlavicka={['Služba', 'Náklady 2026', 'Mesačne', 'Nová záloha 2027']}
        radky={[
          ['Teplo a teplá voda', '18 400 Kč', '1 533 Kč', '1 650 Kč (+5 % a zaokrúhlenie)'],
          ['Studená voda a stočné', '9 600 Kč', '800 Kč', '800 Kč'],
          ['Výťah, upratovanie, osvetlenie', '3 000 Kč', '250 Kč', '250 Kč'],
          ['Odvoz odpadu', '1 800 Kč', '150 Kč', '150 Kč'],
          ['Spolu', '32 800 Kč', '2 733 Kč', '2 850 Kč'],
        ]}
      />
      <P>
        Rozdiel 350 Kč mesačne vyzerá nepríjemne, ale nájomca je na tom lepšie než s ďalším
        nedoplatkom tri tisíc na jar. Hrubý výsledok ti spočíta aj{' '}
        <OdkazKalkulacka slug="vyuctovani-sluzeb">kalkulačka vyúčtovania služieb</OdkazKalkulacka>,
        ktorá z vyúčtovania rovno navrhne novú zálohu. Rezervu na zdraženie k nej pridaj sám.
      </P>

      <H2 id="oznameni">Oznámenie a evidenčný list</H2>
      <P>
        Ako zmenu technicky vykonať, závisí od tvojej zmluvy. Keď zmluva hovorí, že výška záloh je
        uvedená v <OdkazHeslo slug="evidencni-list">evidenčnom liste</OdkazHeslo> a že ju smieš
        zmeniť písomným oznámením, pošleš nájomcovi nový evidenčný list so sprievodným listom.
        Ako má list vyzerať a ktorá veta v zmluve rozhoduje, je v článku
        o <OdkazClanek slug="evidencni-list">evidenčnom liste</OdkazClanek>.
      </P>
      <P>V oznámení nesmie chýbať:</P>
      <Seznam>
        <Polozka>označenie bytu a nájomnej zmluvy,</Polozka>
        <Polozka>doterajšia a nová výška záloh, rozpísaná po službách,</Polozka>
        <Polozka>dátum, od ktorého nová záloha platí (prvý deň mesiaca po doručení alebo neskôr),</Polozka>
        <Polozka>dôvod zmeny s číslami, napríklad „vyúčtovanie za rok 2026 a zvýšenie záloh na teplo od SVJ o 5 % od 1. 1. 2027“,</Polozka>
        <Polozka>nová celková mesačná platba, aby nájomca vedel, koľko posielať.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          „Na základe vyúčtovania služieb za rok 2026, ktoré ste dostali 15. 3. 2027, a zvýšenia
          záloh na teplo, ktoré nám od 1. 1. 2027 predpísalo SVJ, upravujem podľa § 4 ods. 4
          zákona č. 67/2013 Sb. mesačné zálohy na služby takto: teplo a teplá voda 1 650 Kč
          (doteraz 1 400 Kč), studená voda a stočné 800 Kč (doteraz 700 Kč), ostatné služby bez
          zmeny. Nová výška platí od 1. 4. 2027. Celková mesačná platba vrátane nájomného je
          od tohto dátumu … Kč.“
        </p>
      </Ramecek>
      <P>
        Doručenie si postráž. Najistejšie je odovzdať oznámenie osobne proti podpisu, poslať ho
        doporučene alebo e-mailom, ak zmluva e-mail ako spôsob doručovania výslovne pripúšťa.
        Keď nájomca oznámenie nedostane, nová záloha neplatí.
      </P>

      <H2 id="komunikace">Ako to nájomcovi podať</H2>
      <P>
        Zákon súhlas nájomcu nevyžaduje, dobrý vzťah však áno. Pár vecí, ktoré fungujú:
      </P>
      <Seznam>
        <Polozka>
          <strong>Pošli zmenu spolu s vyúčtovaním.</strong> Nájomca vidí čísla a chápe, prečo sa
          záloha mení. Bez vyúčtovania to pôsobí ako svojvôľa.
        </Polozka>
        <Polozka>
          <strong>Ukáž, že je to v jeho záujme.</strong> Zálohy nie sú tvoj príjem, všetko sa na
          konci roka vyúčtuje. Vyššia záloha len rozloží nedoplatok do mesiacov.
        </Polozka>
        <Polozka>
          <strong>Daj mu čas.</strong> Aj keď by nová záloha mohla platiť od budúceho mesiaca,
          posunúť ju o mesiac nič nestojí a nájomca si stihne zmeniť trvalý príkaz.
        </Polozka>
        <Polozka>
          <strong>Znižuj, keď je to namieste.</strong> Po veľkom preplatku zálohy zníž. Nájomca
          si to zapamätá, keď budeš nabudúce zvyšovať.
        </Polozka>
        <Polozka>
          <strong>Ponúkni podklady.</strong> Nájomca má právo do 30 dní od doručenia vyúčtovania
          požiadať o doloženie nákladov a spôsobu stanovenia záloh a ty mu musíš vyhovieť do 30 dní
          (<Zakon>§ 8</Zakon>). Keď mu faktúry ukážeš sám, väčšina otázok odpadne.
        </Polozka>
      </Seznam>
      <P>
        Keď sa nájomca bráni alebo ďalej posiela starú sumu, nerob z toho hneď spor.
        Skontroluj, či bolo oznámenie doručené a odôvodnené. Ak áno, rozdiel je dlžná záloha
        a riešiš ju ako akýkoľvek iný nedoplatok. Najneskôr sa vyrovná vo vyúčtovaní.
      </P>

      <Ramecek druh="housio">
        <p>
          V Housiu máš pri každom nájme predpis platieb s nájomným a zálohami zvlášť. Novú zálohu nastavíš v zmluve a už zapísané mesiace zostanú na pôvodnej sume. Ročné vyúčtovanie
          služieb z Housia ti rovno ukáže aj odporúčanú novú zálohu. Oznámenie nájomcovi však
          posielaš sám, Housio nájomcom nič nerozosiela.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
