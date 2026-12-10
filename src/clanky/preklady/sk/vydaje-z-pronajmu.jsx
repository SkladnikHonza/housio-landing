import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vydaje-z-pronajmu',
  nadpis: 'Skutočné výdavky pri prenájme v Česku: čo si odpočítať a aké doklady odložiť',
  perex: 'Kedy skutočné výdavky porazia 30 % paušál, čo presne si od nájomného smieš odpočítať, ako je to s fondom opráv a technickým zhodnotením, ako dlho držať doklady a čo keď máš viac bytov alebo ich vlastníte dvaja.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'kdy', nadpis: 'Kedy sa skutočné výdavky oplatia' },
    { id: 'seznam', nadpis: 'Čo si môžeš odpočítať' },
    { id: 'fond-oprav', nadpis: 'Fond opráv: výdavok už pri zaplatení' },
    { id: 'oprava', nadpis: 'Oprava, alebo technické zhodnotenie' },
    { id: 'doklady', nadpis: 'Evidencia a ako dlho držať doklady' },
    { id: 'vice-bytu', nadpis: 'Viac bytov, manželia a spoluvlastníci' },
  ],
  faq: [
    {
      otazka: 'Môžem pri jednom byte uplatniť paušál a pri druhom skutočné výdavky?',
      odpoved: 'Nie. Príjmy z nájmu podľa § 9 tvoria jeden čiastkový základ dane a spôsob uplatnenia výdavkov volíš pre všetky prenajímané nehnuteľnosti spolu. Na ďalší rok ho zmeniť môžeš, spätne v podanom priznaní nie.',
    },
    {
      otazka: 'Je príspevok do fondu opráv daňový výdavok?',
      odpoved: 'Áno. Podľa pokynu GFŘ D-59 sú platby vlastníka jednotky na prevádzkové výdavky, teda do fondu opráv a na účet spoločenstva, u toho, kto nevedie účtovníctvo, daňovým výdavkom v okamihu úhrady. Časť použitá na technické zhodnotenie sa však uplatní až odpismi.',
    },
    {
      otazka: 'Kde je hranica medzi opravou a technickým zhodnotením?',
      odpoved: 'Oprava vracia vec do pôvodného stavu. Technické zhodnotenie je nadstavba, prístavba, stavebná úprava, rekonštrukcia alebo modernizácia. Ak výdavky naň pri jednom majetku v úhrne presiahnu 80 000 Kč, nejdú do výdavkov hneď, ale zvyšujú vstupnú cenu a odpisujú sa.',
    },
    {
      otazka: 'Ako dlho musím odkladať bločky za opravy?',
      odpoved: 'Minimálne do konca lehoty na stanovenie dane za daný rok. Tá je tri roky od uplynutia lehoty na podanie priznania a za určitých okolností sa predlžuje, najdlhšie na desať rokov. Doklady ku kúpe bytu a k technickému zhodnoteniu drž počas celého odpisovania.',
    },
    {
      otazka: 'Prenajímame byt so ženou v spoločnom imaní. Kto podáva priznanie?',
      odpoved: 'Príjmy z nájmu zo spoločného imania manželov sa podľa § 9 ods. 2 českého zákona o daniach z príjmov zdaňujú len u jedného z manželov. Ten uvedie celý príjem aj všetky výdavky. Ktorý z vás to bude, si určíte sami, druhý z manželov potom nájom nepriznáva.',
    },
  ],
  zdroje: [
    '§ 9, § 12, § 26 ods. 8 a § 33 českého zákona č. 586/1992 Sb., o daniach z príjmov',
    'pokyn GFŘ D-59 (české Generálne finančné riaditeľstvo), časť k § 9 ods. 3',
    '§ 97 ods. 5 a § 148 českého Daňového poriadku (zákon č. 280/2009 Sb.)',
  ],
}

export default function VydajeZPronajmu() {
  return (
    <>
      <Perex>
        Paušál je pohodlný: odpočítaš 30 % a nič nedokladáš. Lenže kto má hypotéku, odpisuje byt
        alebo tento rok menil kotol, platí s paušálom zbytočne vyššiu daň. Tento článok ide do hĺbky
        len pri výdavkoch. Základy, teda kedy podať priznanie a ako funguje § 9, nájdeš v článku
        o <OdkazClanek slug="dane-z-pronajmu">daniach z prenájmu</OdkazClanek>.
      </Perex>

      <Shrnuti>
        <li>Skutočné výdavky sa oplatia, keď sú vyššie než 30 % príjmov. S hypotékou a odpismi to býva takmer vždy.</li>
        <li>Príspevok do fondu opráv je výdavok v roku, keď ho zaplatíš. Výnimkou je časť, ktorá ide na technické zhodnotenie.</li>
        <li>Úpravy nad 80 000 Kč, ktoré byt zhodnocujú, sa neodpočítavajú hneď, ale odpisujú.</li>
        <li>Doklady drž aspoň tri roky po lehote na priznanie. K odpisom počas celého odpisovania.</li>
        <li>Paušál a skutočné výdavky nejde kombinovať pri rôznych bytoch. Volíš raz za všetky.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Kedy sa skutočné výdavky oplatia</H2>
      <P>
        Podľa <Zakon>§ 9 ods. 4 ZDP</Zakon> (český zákon o daniach z príjmov) si môžeš namiesto
        preukázaných výdavkov odpočítať 30 % príjmov z nájmu, najviac 600 000 Kč za rok. Pravidlo je
        teda jednoduché: keď sú tvoje skutočné výdavky za rok vyššie než 30 % nájomného, oplatí sa
        ich uplatniť.
      </P>
      <P>
        Paušál má dva háčiky, o ktorých sa veľa nehovorí:
      </P>
      <Seznam>
        <Polozka>
          <strong>Pokrýva úplne všetko.</strong> Podľa <Zakon>§ 9 ods. 5 ZDP</Zakon> sú v ňom
          zahrnuté všetky výdavky spojené s nájmom. K paušálu nejde pridať úroky ani veľkú opravu.
        </Polozka>
        <Polozka>
          <strong>Odpisy v paušálnych rokoch prepadnú.</strong> Podľa <Zakon>§ 26 ods. 8 ZDP</Zakon> ich
          v roku s paušálom vedieš len evidenčne. Ten rok odpisu sa ti stratí a odpisovanie sa oň
          nepredĺži.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          <strong>Dvojizbový byt (2+kk) so vstupnou cenou 2 000 000 Kč bez podielu na pozemku, nájomné 15 000 Kč mesačne, teda 180 000 Kč ročne.</strong>
        </p>
        <p>
          <strong>Paušál:</strong> výdavky 54 000 Kč, základ dane 126 000 Kč, daň 15 % = 18 900 Kč.
        </p>
        <p>
          <strong>Skutočné výdavky:</strong> odpis (rovnomerne, 3,4 % v druhom a ďalších rokoch) 68 000 + úroky z hypotéky 40 000 + fond opráv
          18 000 + opravy 6 000 + poistenie 3 000 + daň z nehnuteľných vecí 1 200 = 136 200 Kč.
          Základ dane 43 800 Kč, daň 15 % = 6 570 Kč.
        </p>
        <p>
          Rozdiel je cez 12 000 Kč za jediný rok. Bez hypotéky a bez odpisu by však skutočné výdavky
          robili len 28 200 Kč a paušál by jasne vyhral.
        </p>
      </Ramecek>
      <P>
        Svoje čísla si môžeš prejsť v <OdkazKalkulacka slug="dan-z-pronajmu">kalkulačke dane
        z prenájmu</OdkazKalkulacka> a odpis spočítať v <OdkazKalkulacka slug="odpisy-nemovitosti">kalkulačke
        odpisov</OdkazKalkulacka>. Pozor, zvolený spôsob už v podanom priznaní spätne meniť nejde.
      </P>

      <H2 id="seznam">Čo si môžeš odpočítať</H2>
      <P>
        Všeobecne platí, že výdavkom je to, čo si vynaložil na dosiahnutie, zabezpečenie a udržanie príjmov
        z nájmu. Pri bežnom byte ide hlavne o toto:
      </P>
      <Tabulka
        hlavicka={['Výdavok', 'Na čo si dať pozor']}
        radky={[
          ['Úroky z hypotéky alebo úveru na prenajímaný byt', 'Len úroky, nie splátky istiny. Potvrdenie ti každý rok pošle banka.'],
          ['Odpisy bytu', 'Piata odpisová skupina, 30 rokov. Pozemok sa neodpisuje.'],
          ['Príspevky do fondu opráv a na správu domu', 'Výdavok pri zaplatení, okrem časti na technické zhodnotenie. Viac nižšie.'],
          ['Opravy a údržba, ktoré platíš ty', 'Nie drobné opravy, ktoré platí nájomca.'],
          ['Poistenie bytu a zodpovednosti', 'Len poistenie, ktoré sa týka prenajímaného bytu.'],
          ['Daň z nehnuteľných vecí', 'Za prenajímaný byt, v roku zaplatenia.'],
          ['Odmena správcovi, provízia realitke, inzercia', 'Ak sa týkajú nájmu, nie predaja bytu.'],
          ['Poplatky za účet k nájmu, cesty k bytu, poštovné', 'Musíš vedieť doložiť súvislosť s nájmom.'],
        ]}
      />
      <H3>Čo výdavkom nie je</H3>
      <Seznam>
        <Polozka>
          <strong>Služby preúčtované nájomcovi.</strong> Keď vyberáš zálohy na vodu, teplo alebo
          upratovanie a vyúčtuješ ich podľa skutočných nákladov, nie sú podľa pokynu GFŘ D-59 ani tvojím
          príjmom, ani výdavkom. Nedávaj ich teda do výdavkov, aj keď ich spoločenstvo vlastníkov (SVJ) účtuje tebe.
        </Polozka>
        <Polozka>
          <strong>Splátky istiny.</strong> Peniaze na kúpu bytu sa do výdavkov premietajú cez odpisy.
        </Polozka>
        <Polozka>
          <strong>Vybavenie a úpravy pre vlastnú potrebu.</strong> Keď v byte časť roka bývaš sám,
          výdavky sa pomerne krátia.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Úroky z hypotéky si nemôžeš odpočítať dvakrát. Odpočet úrokov od základu dane podľa{' '}
          <Zakon>§ 15 ZDP</Zakon> je určený na vlastné bývanie, a keď byt používaš na nájom, dá sa
          podľa zákona uplatniť len pomerne. Úroky za čas nájmu patria do výdavkov z nájmu, a to len
          pri skutočných výdavkoch. S paušálom z nich nemáš nič.
        </p>
      </Ramecek>

      <H2 id="fond-oprav">Fond opráv: výdavok už pri zaplatení</H2>
      <P>
        Okolo <OdkazHeslo slug="fond-oprav">fondu opráv</OdkazHeslo> koluje dodnes veľa
        protichodných rád. Kedysi sa naozaj tvrdilo, že výdavkom je až oprava, ktorú z fondu zaplatí
        spoločenstvo. Dnes platí pokyn českého Generálneho finančného riaditeľstva (Generální finanční
        ředitelství) <strong>GFŘ D-59</strong>, konkrétne jeho časť k <Zakon>§ 9 ods. 3</Zakon>:
      </P>
      <Seznam>
        <Polozka>
          Platby vlastníka jednotky na prevádzkové výdavky, teda do fondu opráv a na účet spoločenstva,
          sú u daňovníka bez účtovníctva <strong>daňovým výdavkom v okamihu úhrady</strong>.
          Fond opráv zaplatený v roku 2026 patrí do priznania za rok 2026.
        </Polozka>
        <Polozka>
          Ak sú platby alebo ich časť určené na <strong>technické zhodnotenie</strong> spoločných
          častí, napríklad na zateplenie alebo nový výťah, sú výdavkom až po jeho dokončení, a to cez odpisy.
        </Polozka>
        <Polozka>
          Keď sa peniaze, ktoré si už uplatnil ako prevádzkový výdavok, nakoniec použijú na technické
          zhodnotenie, znížiš si výdavky v roku, keď bolo zhodnotenie dokončené. O tvoj podiel naň
          sa zvýši vstupná cena bytu.
        </Polozka>
      </Seznam>
      <P>
        V praxi to znamená sledovať, čo spoločenstvo schváli. Keď zhromaždenie odhlasuje zateplenie
        financované z fondu, je to signál, že sa ťa bod o znížení výdavkov týka. Správca ti zvyčajne
        povie, aký podiel na akcii pripadá na tvoju jednotku.
      </P>
      <Ramecek druh="pozor">
        <p>
          Predpis od SVJ mieša dve rôzne veci: príspevky na správu domu, ktoré sú tvojím nákladom
          vlastníka, a zálohy na služby, ktoré preúčtuješ nájomcovi. Do výdavkov patrí len tá prvá
          časť. Prečo fond opráv nepatrí do záloh nájomcu, rozoberám v článku
          o <OdkazClanek slug="co-nelze-uctovat-najemnikovi">tom, čo prenajímateľ nesmie účtovať
          nájomcovi</OdkazClanek>.
        </p>
      </Ramecek>

      <H2 id="oprava">Oprava, alebo technické zhodnotenie</H2>
      <P>
        Toto je miesto, kde sa v priznaniach chybuje najčastejšie. Opravu odpočítaš celú v roku, keď
        si ju zaplatil. <OdkazHeslo slug="technicke-zhodnoceni">Technické zhodnotenie</OdkazHeslo> sa
        rozpúšťa do odpisov na desiatky rokov.
      </P>
      <Tabulka
        hlavicka={['', 'Oprava', 'Technické zhodnotenie']}
        radky={[
          ['Čo sa deje', 'Odstraňuje sa opotrebovanie alebo poškodenie, vec sa vracia do pôvodného stavu.', 'Nadstavba, prístavba, stavebná úprava, rekonštrukcia alebo modernizácia.'],
          ['Príklad', 'Výmena prasknutého umývadla za podobné, nová omietka, oprava strešnej krytiny.', 'Prestavba kúpeľne so zmenou dispozície, nové rozvody, zateplenie, klimatizácia.'],
          ['Daňovo', 'Výdavok v roku zaplatenia.', 'Nad 80 000 Kč zvyšuje vstupnú cenu a odpisuje sa.'],
        ]}
      />
      <P>
        <Zakon>§ 33 ZDP</Zakon> definuje <strong>rekonštrukciu</strong> ako zásah, ktorý mení účel alebo technické
        parametre majetku, a <strong>modernizáciu</strong> ako rozšírenie vybavenosti alebo
        použiteľnosti. Hranica 80 000 Kč sa počíta v úhrne pri jednotlivom majetku, teda pri byte.
        Ak výdavky na zhodnotenie 80 000 Kč nepresiahnu, môžeš si vybrať: odpočítať ich hneď ako
        výdavok, alebo ich pripočítať k vstupnej cene a odpisovať.
      </P>
      <Ramecek druh="priklad">
        <p>
          Medzi nájomcami vymeníš v kúpeľni vaňu za rovnako veľkú, dáš nové obklady namiesto
          popraskaných a vymaľuješ. Spolu 70 000 Kč. To je oprava a odpočítaš ju tento rok celú.
        </p>
        <p>
          Keby si vaňu nahradil sprchovým kútom, presunul umývadlo a viedol nové rozvody za
          150 000 Kč, menia sa technické parametre a ide o technické zhodnotenie. Do výdavkov sa dostane
          len cez odpisy, rozložené do zvyšku odpisovej doby bytu.
        </p>
      </Ramecek>
      <P>
        Hranica býva pri stavebných prácach sporná. Zmiešané faktúry preto nechaj rozpísať po položkách,
        nech sa dá oddeliť, čo je oprava a čo zhodnotenie. Pri veľkej akcii môžeš finančný úrad požiadať
        o <strong>záväzné posúdenie</strong> podľa <Zakon>§ 33a ZDP</Zakon>, či ide o technické
        zhodnotenie. Dostaneš tak istotu skôr, než pošleš priznanie.
      </P>

      <H2 id="doklady">Evidencia a ako dlho držať doklady</H2>
      <P>
        Kto uplatňuje skutočné výdavky, musí podľa <Zakon>§ 9 ods. 6 ZDP</Zakon> viesť:
      </P>
      <Seznam>
        <Polozka>záznamy o príjmoch a výdavkoch v časovom slede,</Polozka>
        <Polozka>evidenciu majetku, ktorý odpisuje,</Polozka>
        <Polozka>evidenciu tvorby a použitia rezervy na opravy, ak ju tvorí,</Polozka>
        <Polozka>v roku, keď nájom skončí, evidenciu pohľadávok a dlhov.</Polozka>
      </Seznam>
      <P>
        Nemusí to byť nič zložité, stačí prehľadná tabuľka. Ku každému výdavku však potrebuješ
        doklad, z ktorého je vidieť, čo, kedy, za koľko a pre ktorý byt.
      </P>
      <H3>Ako dlho doklady odkladať</H3>
      <P>
        Podľa <Zakon>§ 97 ods. 5 českého daňového poriadku</Zakon> sa záznamy a doklady držia do uplynutia lehoty
        na stanovenie dane. Tá je podľa <Zakon>§ 148 daňového poriadku</Zakon> tri roky a začína
        plynúť dňom, keď uplynula lehota na podanie priznania. Za určitých okolností, napríklad po
        dodatočnom priznaní alebo pri daňovej kontrole, sa predlžuje, najdlhšie však na desať rokov.
      </P>
      <Tabulka
        hlavicka={['Doklad', 'Koľko rokov odkladať']}
        radky={[
          ['Faktúry za opravy, poistenie, daň z nehnuteľných vecí, fond opráv', 'Aspoň 3 roky po lehote na podanie priznania, radšej dlhšie.'],
          ['Potvrdenie banky o úrokoch', 'Rovnako ako ostatné výdavky daného roka.'],
          ['Kúpna zmluva, doklady k vstupnej cene a technickému zhodnoteniu', 'Počas celého odpisovania a potom ešte do konca lehoty za posledný rok odpisu.'],
          ['Nájomné zmluvy, výpisy s nájomným', 'Aspoň 3 roky po lehote na podanie priznania.'],
        ]}
      />
      <P>
        Pri odpisoch ide prakticky o desiatky rokov, pretože byt sa odpisuje 30 rokov a vstupnú cenu musíš
        vedieť doložiť kedykoľvek počas tej doby. Elektronické kópie stačia, ak sú čitateľné
        a kompletné.
      </P>

      <H2 id="vice-bytu">Viac bytov, manželia a spoluvlastníci</H2>
      <H3>Viac bytov</H3>
      <P>
        Všetky príjmy z nájmu podľa § 9 tvoria jeden čiastkový základ dane. Preto <strong>nejde pri jednom
        byte uplatniť paušál a pri druhom skutočné výdavky</strong>. Vyberáš raz za všetko.
        Ak má jeden byt hypotéku a druhý je splatený, rozhoduje súčet. Výdavky pritom eviduj po
        bytoch. Keď budeš jeden predávať alebo riešiť, či sa oplatí, budeš to potrebovať.
      </P>
      <H3>Manželia v spoločnom imaní</H3>
      <P>
        Ak patrí byt do spoločného imania manželov (společné jmění manželů), zdaňujú sa príjmy z nájmu podľa{' '}
        <Zakon>§ 9 ods. 2 ZDP</Zakon> <strong>len u jedného z manželov</strong>. Ten uvedie celý príjem
        aj všetky výdavky. Nájom sa medzi manželov nedelí napoly.
      </P>
      <H3>Podielové spoluvlastníctvo</H3>
      <P>
        Keď byt vlastníš napríklad so súrodencom alebo s partnerom mimo manželstva, zdaňuje každý svoj
        diel. Podľa <Zakon>§ 12 ods. 2 ZDP</Zakon> platí: ak príjmy a výdavky nerozdelíte podľa
        spoluvlastníckych podielov, môžete uplatniť výdavky len v preukázanej výške, teda nie paušálom.
        Najjednoduchšie je deliť všetko podľa podielov na liste vlastníctva.
      </P>
      <Ramecek druh="priklad">
        <p>
          Bratia vlastnia byt napoly. Nájomné 200 000 Kč ročne, skutočné výdavky 90 000 Kč. Každý
          prizná 100 000 Kč príjmov a 45 000 Kč výdavkov. Keby sa dohodli, že starší si vezme
          60 % nájomného, ale výdavky ďalej delia napoly, prídu o možnosť paušálu.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          V Housiu zapisuješ výdavky ku konkrétnemu bytu s faktúrou a kategóriou a na konci roka ich
          stiahneš do Excelu spolu s prijatými platbami. Hodí sa to ako podklad pre priznanie alebo
          pre účtovníčku, hlavne keď máš viac bytov.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
