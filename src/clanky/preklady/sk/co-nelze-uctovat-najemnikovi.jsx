import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'co-nelze-uctovat-najemnikovi',
  nadpis: 'Čo prenajímateľ nesmie účtovať nájomcovi v Česku: fond opráv, správa, poistenie domu',
  perex: 'Fond opráv, odmena správcu, poistenie domu ani daň z nehnuteľnosti nie sú služby a do záloh nájomcu nepatria. Prečo je to tak, ako rozdeliť predpis od spoločenstva vlastníkov, ako tieto náklady legálne dostať do nájomného a čo hrozí, keď to urobíš zle.',
  tema: 'najemne',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'sluzby', nadpis: 'Čo sú služby a čo náklady vlastníka' },
    { id: 'zakaz', nadpis: 'Prečo sa to nedá „pridať do záloh“' },
    { id: 'predpis', nadpis: 'Ako rozdeliť predpis od SVJ' },
    { id: 'soud', nadpis: 'Čo k fondu opráv povedal Najvyšší súd' },
    { id: 'najemne', nadpis: 'Ako to legálne premietnuť do nájomného' },
    { id: 'hrozi', nadpis: 'Čo hrozí, keď to účtuješ ako službu' },
  ],
  faq: [
    {
      otazka: 'Môže prenajímateľ chcieť od nájomcu fond opráv?',
      odpoved: 'Ako zálohu na služby nie. Fond opráv je príspevok vlastníka na správu domu, nie služba spojená s užívaním bytu. Prenajímateľ však môže tento svoj náklad zohľadniť vo výške nájomného, ktoré si s nájomcom dohodne.',
    },
    {
      otazka: 'Patrí poistenie domu do vyúčtovania služieb?',
      odpoved: 'Nie. Poistenie domu je súčasťou správy domu, ktorú platí vlastník. Zákon o službách ho medzi služby neradí a do vyúčtovania nájomcovi nepatrí. Prenajímateľ ho môže iba premietnuť do nájomného.',
    },
    {
      otazka: 'Môžem nájomcovi zvýšiť nájomné, keď SVJ zvýši fond opráv?',
      odpoved: 'Jednostranne len podľa pravidiel zvyšovania nájomného. Buď podľa inflačnej alebo inej doložky v zmluve, alebo návrhom podľa § 2249 českého Občianskeho zákonníka, najviac o 20 % za tri roky a do výšky porovnateľného nájomného. Inak ide len o dohodu.',
    },
    {
      otazka: 'Môže nájomca chcieť späť fond opráv, ktorý platil v zálohách?',
      odpoved: 'Môže to skúsiť ako vydanie bezdôvodného obohatenia. Všeobecná premlčacia lehota sú tri roky od chvíle, keď sa o tom dozvedel, najneskôr desať rokov. Súd však skúma, čo si strany v skutočnosti dohodli, nielen ako platbu nazvali.',
    },
    {
      otazka: 'Kto platí revízie v dome, nájomca, alebo prenajímateľ?',
      odpoved: 'Zákon o službách výslovne hovorí, že revízie zariadení a súčastí domu nie sú nákladom na služby. Do záloh na služby ich teda nedáš. Revízie sú náklad vlastníka a do nájmu sa môžu premietnuť len cez výšku nájomného.',
    },
  ],
  zdroje: [
    '§ 2247, § 2249, § 2251 a § 2257 českého Občianskeho zákonníka (zákon č. 89/2012 Sb.)',
    '§ 2 a § 3 českého zákona č. 67/2013 Sb., o službách spojených s užívaním bytov',
    '§ 10 nariadenia vlády č. 366/2013 Sb. (české), o správe domu a pozemku',
    'rozsudok českého Najvyššieho súdu zo dňa 6. 11. 2025, sp. zn. 26 Cdo 331/2025',
    '§ 629, § 638 a § 2991 českého Občianskeho zákonníka',
  ],
}

export default function CoNelzeUctovatNajemnikovi() {
  return (
    <>
      <Perex>
        Každý mesiac ti od spoločenstva vlastníkov príde predpis na pár tisíc a ponúka sa ho celý
        preposlať nájomcovi ako „služby“. Lenže časť z tých peňazí sú náklady, ktoré znáša vlastník,
        a do záloh nájomcu nepatria. Neznamená to, že ich musíš platiť zo svojho. Len ich treba mať
        v správnej kolónke.
      </Perex>

      <Shrnuti>
        <li>Nájomca platí iba dve veci: nájomné a zálohy na služby. Nič ďalšie od neho chcieť nesmieš.</li>
        <li>Fond opráv, odmena správcu, poistenie domu, daň z nehnuteľných vecí ani revízie nie sú služby.</li>
        <li>Tieto náklady môžeš legálne zahrnúť do výšky nájomného. Najlepšie hneď pri uzavretí zmluvy.</li>
        <li>Najvyšší súd v roku 2025 potvrdil, že fond opráv nie je služba, ale môže byť súčasťou dohodnutého (pod)nájomného.</li>
        <li>Keď ho účtuješ ako službu, riskuješ spor o vrátenie a chybné vyúčtovanie.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="sluzby">Čo sú služby a čo náklady vlastníka</H2>
      <P>
        Služby spojené s užívaním bytu vymenúva <Zakon>§ 3 českého zákona č. 67/2013 Sb.</Zakon> Sú to
        najmä:
      </P>
      <Seznam>
        <Polozka>dodávka tepla a centralizované poskytovanie teplej vody,</Polozka>
        <Polozka>dodávka vody a odvádzanie odpadových vôd,</Polozka>
        <Polozka>prevádzka výťahu,</Polozka>
        <Polozka>osvetlenie a upratovanie spoločných priestorov v dome,</Polozka>
        <Polozka>odvoz odpadových vôd a čistenie žúmp,</Polozka>
        <Polozka>umožnenie príjmu rozhlasového a televízneho signálu,</Polozka>
        <Polozka>prevádzka a čistenie komínov,</Polozka>
        <Polozka>odvoz komunálneho odpadu.</Polozka>
      </Seznam>
      <P>
        Výpočet je príkladný, takže si môžete dohodnúť aj ďalšie služby. Musí to však byť naozaj
        služba, ktorú nájomca spotrebúva, nie náklad na vlastníctvo domu. Zákon k tomu
        v <Zakon>§ 2 písm. d)</Zakon> výslovne hovorí, že nákladom na služby <strong>nie sú revízie
        zariadení a súčastí domu, odpisy domu a ďalšie podobné položky</strong>.
      </P>
      <Tabulka
        hlavicka={['Služba, môže do záloh', 'Náklad vlastníka, do záloh nepatrí']}
        radky={[
          ['Teplo a teplá voda', 'Príspevok do fondu opráv (na správu domu)'],
          ['Studená voda a stočné', 'Odmena správcu, odmeny výboru SVJ'],
          ['Výťah (prevádzka)', 'Poistenie domu'],
          ['Upratovanie a osvetlenie spoločných priestorov', 'Daň z nehnuteľných vecí'],
          ['Odvoz odpadu', 'Revízie, odpisy, opravy domu'],
          ['Spoločná anténa, komín', 'Náklady na vyhotovenie a doručenie vyúčtovania'],
        ]}
      />
      <P>
        Posledná položka vpravo je tiež zo zákona: podľa <Zakon>§ 7 ods. 4 zákona č. 67/2013 Sb.</Zakon> sa
        náklady na vyhotovenie a doručenie vyúčtovania nesmú zahrnúť do nákladov na služby. Ak za
        vyúčtovanie platíš firme, je to tvoj náklad.
      </P>

      <H2 id="zakaz">Prečo sa to nedá „pridať do záloh“</H2>
      <P>
        Rozhodujúci je <Zakon>§ 2251 českého Občianskeho zákonníka</Zakon>. Nájomca platí nájomné
        a spolu s ním zálohy alebo náklady na služby, ktoré zabezpečuješ. A odsek 2 dodáva, že
        <strong> prenajímateľ nesmie od nájomcu požadovať iné plnenia</strong>, či už vo forme vkladu,
        alebo inak.
      </P>
      <P>
        Nájomca ti teda môže platiť iba dve kategórie peňazí:
      </P>
      <Seznam>
        <Polozka>
          <strong><OdkazHeslo slug="najemne">Nájomné</OdkazHeslo></strong>, ktorého výšku si dohodnete.
          Sú to tvoje peniaze, nič z nich nevyúčtovávaš a zdaňuješ ich.
        </Polozka>
        <Polozka>
          <strong><OdkazHeslo slug="zalohy-na-sluzby">Zálohy na služby</OdkazHeslo></strong>, ktoré
          raz ročne vyúčtuješ podľa skutočných nákladov. Preplatok vraciaš, nedoplatok
          vyberáš.
        </Polozka>
      </Seznam>
      <P>
        Fond opráv, správa domu a poistenie nie sú spotreba nájomcu, ale starostlivosť o majetok,
        ktorý vlastníš ty. Patrí k tomu aj tvoja povinnosť podľa <Zakon>§ 2257 OZ</Zakon> udržiavať byt
        a dom v stave spôsobilom na užívanie. Nájomca platí iba bežnú údržbu
        a <OdkazClanek slug="drobne-opravy">drobné opravy</OdkazClanek>.
      </P>
      <P>
        Daň z nehnuteľných vecí platí zo zákona vlastník. Preúčtovať ju nájomcovi ako osobitnú
        platbu nejde z rovnakého dôvodu ako fond opráv.
      </P>

      <H2 id="predpis">Ako rozdeliť predpis od SVJ</H2>
      <P>
        Predpis záloh od spoločenstva vlastníkov (SVJ) alebo správcu zvyčajne obsahuje oboje naraz.
        Časť sú príspevky na <OdkazHeslo slug="svj">správu domu</OdkazHeslo> podľa <Zakon>§ 1180 OZ</Zakon>,
        časť zálohy na služby. <Zakon>Nariadenie vlády č. 366/2013 Sb.</Zakon> pritom medzi zmluvy, ktoré
        sa uzatvárajú v rámci správy domu, výslovne radí aj poistenie domu.
      </P>
      <Ramecek druh="priklad">
        <p>
          <strong>Mesačný predpis od SVJ: 4 200 Kč.</strong>
        </p>
        <p>
          <strong>Náklady vlastníka:</strong> fond opráv 1 800 + odmena správcu a výboru 250
          + poistenie domu 150 = <strong>2 200 Kč</strong>. Tie zostávajú na tebe, ročne 26 400 Kč.
        </p>
        <p>
          <strong>Služby:</strong> teplo 1 200 + voda 500 + výťah 100 + upratovanie 120 + osvetlenie
          a anténa 80 = <strong>2 000 Kč</strong>. To sú zálohy, ktoré chceš od nájomcu
          a raz ročne mu ich vyúčtuješ.
        </p>
        <p>
          Keď nájomca platí 15 000 Kč nájomné a 2 000 Kč zálohy, vychádza to čisto. Fond opráv
          a správa sú v nájomnom schované tak, ako si ich spočítaš. Nájomca má v zmluve jasne
          povedané, čo platí.
        </p>
      </Ramecek>
      <P>
        Keď SVJ zmení zálohy na služby, môžeš zmeniť zálohy nájomcovi. Podľa{' '}
        <Zakon>§ 4 ods. 4 zákona č. 67/2013 Sb.</Zakon> to ide v miere zodpovedajúcej zmene ceny služby
        alebo z iných oprávnených dôvodov, a to najskôr od mesiaca po doručení písomného, riadne
        odôvodneného oznámenia. Na zvýšenie fondu opráv sa toto pravidlo nevzťahuje, pretože to
        služba nie je. Ako zostaviť vyúčtovanie, opisuje článok
        o <OdkazClanek slug="vyuctovani-sluzeb">vyúčtovaní služieb</OdkazClanek>.
      </P>

      <H2 id="soud">Čo k fondu opráv povedal Najvyšší súd</H2>
      <P>
        Český Najvyšší súd (Nejvyšší soud) sa témou zaoberal v rozsudku zo dňa 6. 11. 2025,
        sp. zn. <strong>26 Cdo 331/2025</strong>. Išlo o podnájom družstevného bytu. Podnájomníci platili
        popri podnájomnom aj zálohy, v ktorých bol schovaný fond opráv a platby družstvu na prevádzku
        domu. Neskôr ich žalovali späť a súdy prvého aj druhého stupňa im vyhoveli s tým, že
        nejde o služby.
      </P>
      <P>
        Najvyšší súd ich rozsudky zrušil a vec vrátil na nové prejednanie. Z odôvodnenia:
      </P>
      <Seznam>
        <Polozka>
          Úhrady do fondu opráv a na prevádzku domu <strong>nie sú služby</strong> v zmysle zákona
          č. 67/2013 Sb., hoci je výpočet služieb príkladný.
        </Polozka>
        <Polozka>
          Ak si to strany dohodnú, môžu byť <strong>súčasťou podnájomného</strong>, nie
          úhradou za služby.
        </Polozka>
        <Polozka>
          Nesprávne označenie v zmluve samo osebe neznamená, že je dojednanie neplatné. Rozhoduje
          skutočná vôľa strán, teda či podnájomníci vedeli, že fond opráv platia.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Rozsudok sa týka podnájmu družstevného bytu, kde majú strany väčšiu zmluvnú voľnosť. Pri bežnom
          nájme bytu od vlastníka platí navyše zákaz iných platieb podľa § 2251 OZ. Z rozsudku si preto
          neber, že „keď sa to zle nazve, nič sa nedeje“. Ber si z neho, že fond opráv do služieb
          nepatrí a že bezpečná cesta je mať ho výslovne v nájomnom.
        </p>
      </Ramecek>

      <H2 id="najemne">Ako to legálne premietnuť do nájomného</H2>
      <H3>Pri novej zmluve</H3>
      <P>
        Pri novej zmluve je výška nájomného vecou dohody. Spočítaj si ročné náklady vlastníka, teda
        fond opráv, správu, poistenie, daň z nehnuteľných vecí a rezervu na opravy, a premietni ich
        do sumy, ktorú chceš. Ako dôjsť k rozumnému číslu, rozoberá článok
        o <OdkazClanek slug="vyse-najemneho">výške nájomného</OdkazClanek> a návratnosť overíš
        v <OdkazKalkulacka slug="vynos-z-pronajmu">kalkulačke výnosu z prenájmu</OdkazKalkulacka>.
      </P>
      <Ramecek druh="vzor">
        <p>
          „Nájomné je 15 000 Kč mesačne. Nájomné zahŕňa aj náklady prenajímateľa na správu domu,
          najmä príspevok do fondu opráv, odmenu správcu a poistenie domu. Popri nájomnom platí
          nájomca mesačné zálohy na služby vo výške 2 000 Kč, ktoré prenajímateľ vyúčtuje podľa
          zákona č. 67/2013 Sb.“
        </p>
      </Ramecek>
      <P>
        Rozpísať zložky nájomného v zmluve nemusíš. Keď to urobíš, má nájomca jasno, za čo platí,
        a predídeš neskorším dohadom. Fond opráv však nikdy nedávaj do tabuľky záloh na služby.
      </P>
      <H3>Počas nájmu</H3>
      <P>
        Keď SVJ zvýši fond opráv počas bežiacej zmluvy, nemôžeš si rozdiel jednoducho pripísať do
        záloh. Zostávajú cesty k zvýšeniu nájomného:
      </P>
      <Seznam>
        <Polozka>
          <strong>Doložka v zmluve.</strong> Podľa <Zakon>§ 2248 OZ</Zakon> si môžete dohodnúť
          každoročné zvyšovanie nájomného, typicky o infláciu. Preto sa oplatí ju mať.
        </Polozka>
        <Polozka>
          <strong>Návrh podľa § 2249 OZ.</strong> Ak zvyšovanie nemáte dohodnuté ani vylúčené,
          môžeš písomne navrhnúť zvýšenie až do výšky porovnateľného nájomného v mieste, najviac však
          o 20 % za tri roky a najskôr 12 mesiacov po poslednom zvýšení.
        </Polozka>
        <Polozka>
          <strong>Po stavebných úpravách podľa § 2250 OZ.</strong> Keď úpravy trvalo zlepšujú byt
          alebo dom alebo šetria energiu, môžete sa dohodnúť na zvýšení najviac o 10 % účelne
          vynaložených nákladov ročne.
        </Polozka>
        <Polozka>
          <strong>Dohoda.</strong> Vysvetli nájomcovi, čo sa zmenilo, a spíšte
          <OdkazClanek slug="dodatek-ke-smlouve"> dodatok</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Podrobný postup vrátane lehôt nájdeš v článku
        o <OdkazClanek slug="zvyseni-najmu">zvýšení nájomného</OdkazClanek>.
      </P>

      <H2 id="hrozi">Čo hrozí, keď to účtuješ ako službu</H2>
      <Seznam>
        <Polozka>
          <strong>Nárok na vrátenie.</strong> Čo nájomca zaplatil bez právneho dôvodu, môže požadovať
          späť ako bezdôvodné obohatenie podľa <Zakon>§ 2991 OZ</Zakon>. Premlčacia lehota sú tri roky
          od chvíle, keď sa o tom dozvedel alebo dozvedieť mal, najneskôr však desať rokov od obohatenia.
          Pri úmyselnom obohatení až pätnásť rokov (<Zakon>§ 629 a § 638 OZ</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Chybné vyúčtovanie.</strong> Vyúčtovanie služieb musí obsahovať skutočné náklady podľa
          jednotlivých služieb. Fond opráv v ňom nemá čo robiť a nájomca môže proti vyúčtovaniu vzniesť námietky podľa § 8 zákona č. 67/2013 Sb.
        </Polozka>
        <Polozka>
          <strong>Zmätok v daniach.</strong> Peniaze na fond opráv sú tvoj príjem z nájmu a fond
          opráv, ktorý zaplatíš SVJ, je tvoj výdavok. Keď ich máš medzi zálohami, ľahko sa to
          v priznaní poplete. Ako sa fond opráv uplatňuje, vysvetľuje článok
          o <OdkazClanek slug="vydaje-z-pronajmu">skutočných výdavkoch pri prenájme</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Ak si fond opráv doteraz účtoval v zálohách, oprav to od budúceho zúčtovacieho obdobia. Dohodni
        sa s nájomcom na dodatku, v ktorom sa celková suma nezmení, len sa fond opráv presunie zo záloh
        do nájomného. Nájomca nič nedoplatí a ty máš zmluvu v poriadku.
      </P>

      <Ramecek druh="housio">
        <p>
          V Housiu má každá mesačná platba predpis s nájomným a zálohami zvlášť. Ročné vyúčtovanie
          služieb potom počíta iba so zálohami a vyjde ako doklad pre nájomcu, vrátane odporúčanej novej
          zálohy na ďalší rok.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
