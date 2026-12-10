import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'garance-najemneho',
  nadpis: 'Garancia nájomného od štátu v Česku: oplatí sa prenajať cez kontaktné miesto?',
  perex: 'Od roku 2026 platí český zákon o podpore bývania a s ním bývanie s garanciou: poverený poskytovateľ ti ručí za nájomné, služby aj škody, keď prenajmeš domácnosti v bytovej núdzi. Ako to funguje naozaj, koľko ručenie kryje, aké má háčiky a ako začať.',
  tema: 'najemne',
  datum: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'co-to-je', nadpis: 'Čo je bývanie s garanciou' },
    { id: 'kdo-ruci', nadpis: 'Kto ti ručí: nie kontaktné miesto, ale poskytovateľ' },
    { id: 'rozsah', nadpis: 'Čo ručenie kryje a koľko' },
    { id: 'podminky', nadpis: 'Podmienky: strop nájomného a dĺžka zmlúv' },
    { id: 'postup', nadpis: 'Postup krok za krokom' },
    { id: 'plusy-minusy', nadpis: 'Plusy a mínusy pre malého prenajímateľa' },
  ],
  faq: [
    {
      otazka: 'Ručí mi za nájomné priamo štát?',
      odpoved: 'Nie priamo. Ručí ti poverený poskytovateľ, s ktorým uzavrieš zmluvu o spolupráci. Môže to byť obec, poskytovateľ sociálnych služieb alebo realitná či správcovská firma s poverením od kraja. Štát poskytovateľov financuje príspevkami cez kraj.',
    },
    {
      otazka: 'Koľko ručenie pokryje?',
      odpoved: 'Zákon stanovuje minimum: spolu najmenej dvojnásobok najvyššieho prípustného nájomného platného pri podpise zmluvy o spolupráci. Viac si môžete s poskytovateľom dohodnúť. Ručenie kryje len tú časť dlhu, ktorú nepokryje kaucia alebo poistenie.',
    },
    {
      otazka: 'Môžem si za byt pýtať trhové nájomné?',
      odpoved: 'Len do najvyššieho prípustného nájomného. To počíta české ministerstvo pre miestny rozvoj z ponukových cien alebo z cenovej mapy nájomného aspoň raz ročne a zverejňuje ho na svojom webe. V prvom roku nájmu nájomné zvýšiť nesmieš a počas zmluvy o spolupráci nesmie stúpnuť nad strop.',
    },
    {
      otazka: 'Na ako dlho sa zaväzujem?',
      odpoved: 'Pri bývaní s ručením sa zmluva o spolupráci uzatvára najmenej na dva roky alebo na dobu neurčitú a nájomná zmluva na dobu určitú najmenej na rok. Pri podnájomnom bývaní prenajímaš byt poskytovateľovi na dobu určitú najmenej na dva roky.',
    },
    {
      otazka: 'Čo ak nájomca nezaplatí a ja to poskytovateľovi neohlásim?',
      odpoved: 'Zmluva o spolupráci ťa musí zaväzovať hlásiť omeškanie s platbou a sťažnosti najneskôr do 15 dní. Keď to nestihneš, ručenie sa zníži o sumu, s ktorou bol nájomca v omeškaní. Strážiť platby je preto podmienka, nie odporúčanie.',
    },
    {
      otazka: 'Kde zistím, kto v mojom okrese bývanie s garanciou poskytuje?',
      odpoved: 'Na kontaktnom mieste pre bývanie, ktoré je od septembra 2026 na obecnom úrade každej obce s rozšírenou pôsobnosťou, v Prahe na úradoch mestských častí. Poverenie poskytovateľom udeľuje krajský úrad, takže informáciu má aj kraj.',
    },
  ],
  zdroje: [
    'zákon č. 175/2025 Sb. (český), o podpore bývania, najmä § 9 a § 41 až § 53',
    'zákon č. 129/2026 Sb. (český), novela zákona o podpore bývania (účinná od 1. 9. 2026)',
    'MMR (české ministerstvo pre miestny rozvoj): Krokovník Bydlení s garancí; stránka Zákon o podpoře bydlení na mmr.gov.cz',
    '§ 2295 českého Občianskeho zákonníka',
  ],
}

export default function GaranceNajemneho() {
  return (
    <>
      <Perex>
        „Štát ti zaručí nájomné.“ Tak sa o zákone o podpore bývania písalo od chvíle, keď vznikol
        jeho prvý návrh. Pravda je o niečo zložitejšia. Garancia existuje, ale nedáva ju úrad
        a nedostaneš ju za každého nájomcu. Tu je, ako bývanie s garanciou (bydlení s garancí)
        v Česku funguje od roku 2026, čo z neho máš a kedy sa oplatí.
      </Perex>

      <Shrnuti>
        <li>Zákon o podpore bývania č. 175/2025 Sb. platí od 1. 1. 2026, veľká novela č. 129/2026 Sb. od 1. 9. 2026.</li>
        <li>Ručenie nedáva kontaktné miesto, ale poverený poskytovateľ: obec, sociálna služba alebo realitná či správcovská firma.</li>
        <li>Ručenie kryje nájomné, služby, škody aj náhradu za nevypratený byt, spolu najmenej dvojnásobok najvyššieho prípustného nájomného.</li>
        <li>Platíš za to nižším nájomným (strop), dlhšou viazanosťou a povinnosťou hlásiť dlhy do 15 dní.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">Čo je bývanie s garanciou</H2>
      <P>
        Zákon o podpore bývania zavádza niekoľko „bytových podporných opatrení“ pre domácnosti
        v bytovej núdzi. Dve z nich, ktoré české ministerstvo pre miestny rozvoj (MMR) súhrnne
        nazýva <strong>bývanie s garanciou</strong>, počítajú so súkromnými bytmi:
      </P>
      <Tabulka
        hlavicka={['', 'Bývanie s ručením', 'Podnájomné bývanie']}
        radky={[
          ['Komu prenajímaš', 'priamo domácnosti v evidencii', 'poskytovateľovi, ten dá byt do podnájmu domácnosti'],
          ['Tvoje zmluvy', 'zmluva o spolupráci s poskytovateľom + nájomná zmluva s domácnosťou', 'nájomná zmluva s poskytovateľom'],
          ['Kto ti platí nájomné', 'nájomca priamo, alebo cez poskytovateľa (podľa dohody)', 'poskytovateľ'],
          ['Minimálna dĺžka', 'spolupráca 2 roky, nájom na dobu určitú aspoň 1 rok', 'nájom poskytovateľovi na dobu určitú aspoň 2 roky'],
          ['Istota pre teba', 'ručenie poskytovateľa', 'nájomcom je poskytovateľ, nie domácnosť'],
        ]}
      />
      <P>
        Nájomcom nie je hocikto. Ide o domácnosť, ktorá má v evidencii zapísanú potrebu bytového
        podporného opatrenia. Od septembra 2026 o zápise rozhoduje český Úrad práce (Úřad práce ČR)
        a predchádza mu poradenstvo na kontaktnom mieste pre bývanie. K domácnosti navyše často
        patrí asistencia v bývaní: sociálny pracovník, ktorý s ňou dlhodobo rieši, aby bývanie udržala.
      </P>

      <H2 id="kdo-ruci">Kto ti ručí: nie kontaktné miesto, ale poskytovateľ</H2>
      <P>
        Tu sa mieša najviac vecí. <strong>Kontaktné miesto pre bývanie</strong> (kontaktní místo pro
        bydlení) je obecný úrad obce s rozšírenou pôsobnosťou (od 1. 9. 2026 všetkých, v Prahe 22 úradov
        mestských častí). Radí každému, kto má s bývaním problém, a koordinuje podporné opatrenia.
        Byty však samo neprevádzkuje a nájomné ti negarantuje.
      </P>
      <P>
        Ručí ti <strong>poskytovateľ</strong>, teda osoba s poverením od krajského úradu. Podľa
        zákona to môže byť registrovaný poskytovateľ sociálnych služieb, realitná alebo správcovská
        firma s aspoň trojročnou praxou v odbore, obec, mestská časť alebo kraj. Poverenie s väčším
        rozsahom (od 11 bytov) majú obce a kraje a skúsení poskytovatelia.
      </P>
      <P>
        Poskytovateľ na to dostáva od kraja <strong>príspevky</strong> zo štátnych peňazí a z nich
        kryje aj výpadky a škody. „Garancia od štátu“ je teda garancia od poskytovateľa, ktorú štát
        financuje. Pre teba z toho plynie praktická vec: ručenie je len také pevné ako poskytovateľ,
        s ktorým podpisuješ.
      </P>
      <Ramecek druh="pozor">
        <p>
          Sám sa ako súkromný prenajímateľ do systému prihlásiť nemôžeš. Byt do evidencie bytov
          zapisuje poskytovateľ, s tvojím písomným súhlasom. Bez poskytovateľa v tvojom okrese žiadna
          garancia nie je.
        </p>
      </Ramecek>

      <H2 id="rozsah">Čo ručenie kryje a koľko</H2>
      <P>
        Zmluva o spolupráci zaväzuje poskytovateľa uhradiť ti dlhy podporovanej osoby
        (<Zakon>§ 42 zákona o podpore bývania</Zakon>):
      </P>
      <Seznam>
        <Polozka><strong>nájomné,</strong></Polozka>
        <Polozka><strong>náklady na služby</strong> (zálohy, nedoplatok z vyúčtovania),</Polozka>
        <Polozka>
          <strong>náhradu podľa § 2295 českého Občianskeho zákonníka</strong>, teda sumu vo výške
          nájomného za čas, keď nájomca po skončení nájmu byt neodovzdal,
        </Polozka>
        <Polozka><strong>škodu na byte alebo jeho vybavení.</strong></Polozka>
      </Seznam>
      <H3>Výška ručenia</H3>
      <P>
        Zákon určuje len minimum: v súhrne <strong>najmenej dvojnásobok najvyššieho prípustného
        nájomného</strong> platného ku dňu uzavretia zmluvy o spolupráci. Viac si s poskytovateľom
        dohodnúť môžeš, záleží na jeho podmienkach. Ručenie sa navyše vzťahuje len na tú časť dlhu,
        ktorú nepokryje <OdkazClanek slug="jistota-kauce">kaucia</OdkazClanek> alebo poistenie.
        Poskytovateľ ručí aj za dlhy vzniknuté počas trvania zmluvy, keď už skončila.
      </P>
      <Ramecek druh="priklad">
        <p>
          Byt 50 m² v okrese, kde najvyššie prípustné nájomné vychádza na 260 Kč/m² (číslo je len
          ilustračné, skutočné zverejňuje MMR). Strop nájomného je 13 000 Kč. Zákonné minimum
          ručenia je 26 000 Kč. Nájomca prestane platiť, dlh za tri mesiace je 39 000 Kč a máš
          kauciu 26 000 Kč. Najprv sa započíta kaucia, zvyšných 13 000 Kč uhradí poskytovateľ.
        </p>
      </Ramecek>
      <H3>Pozor na 15 dní</H3>
      <P>
        Keď nájomca platí priamo tebe, zmluva o spolupráci ťa musí zaväzovať oznámiť
        poskytovateľovi každé omeškanie s platbou a každú sťažnosť <strong>najneskôr do 15
        dní</strong> (<Zakon>§ 43</Zakon>). Keď to nestihneš, ručenie sa zníži o sumu, s ktorou
        bol nájomca v omeškaní. Do 15 dní musíš hlásiť aj zmenu výšky nájomného. Kto platby
        kontroluje raz za štvrťrok, o časť garancie príde.
      </P>

      <H2 id="podminky">Podmienky: strop nájomného a dĺžka zmlúv</H2>
      <H3>Najvyššie prípustné nájomné</H3>
      <P>
        Nájomné nesmie pri podpise zmluvy presiahnuť <strong>najvyššie prípustné nájomné</strong>{' '}
        (<Zakon>§ 9</Zakon>). Spočíta sa ako podlahová plocha bytu krát údaj o výške nájomného,
        ktorý ministerstvo pre miestny rozvoj určuje aspoň raz ročne z ponukových cien nájmov
        alebo z cenovej mapy nájomného ministerstva financií. Údaje sú pre jednotlivé obvody obcí
        s rozšírenou pôsobnosťou a veľkostné kategórie bytov, Praha má jeden údaj. Zverejňuje ich
        MMR na svojom webe.
      </P>
      <P>
        Strop sa má blížiť miestne obvyklému nájomnému. Pri byte, ktorý je na trhu nadpriemerný, však
        dostaneš menej, než by si dostal voľne. Porovnaj si to s tým, čo ukazuje
        článok o <OdkazClanek slug="vyse-najemneho">výške nájomného</OdkazClanek>.
      </P>
      <H3>Zvyšovanie nájomného</H3>
      <Seznam>
        <Polozka>v <strong>prvom roku nájmu</strong> nájomné zvýšiť nesmieš,</Polozka>
        <Polozka>počas celej zmluvy o spolupráci nesmie nájomné stúpnuť nad najvyššie prípustné nájomné,</Polozka>
        <Polozka>
          inak platia bežné pravidlá <OdkazClanek slug="zvyseni-najmu">zvyšovania nájomného</OdkazClanek> podľa
          českého Občianskeho zákonníka.
        </Polozka>
      </Seznam>
      <H3>Byt a dĺžka zmlúv</H3>
      <Seznam>
        <Polozka>byt musí spĺňať základné funkčné štandardy a prejsť kontrolou na mieste,</Polozka>
        <Polozka>nesmieš dlžiť na fonde opráv a službách voči spoločenstvu vlastníkov (SVJ) alebo správcovi domu,</Polozka>
        <Polozka>umiestnenie bytu nesmie prehlbovať sociálne vylúčenie v lokalite,</Polozka>
        <Polozka>
          zmluva o spolupráci najmenej na 2 roky alebo na dobu neurčitú, nájom
          na <OdkazHeslo slug="doba-urcita">dobu určitú</OdkazHeslo> najmenej na 1 rok,
        </Polozka>
        <Polozka>pri podnájomnom bývaní nájom poskytovateľovi na dobu určitú najmenej na 2 roky.</Polozka>
      </Seznam>

      <H2 id="postup">Postup krok za krokom</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Zisti, kto v tvojom okrese bývanie s garanciou poskytuje.</strong> Opýtaj sa na
          kontaktnom mieste pre bývanie na úrade obce s rozšírenou pôsobnosťou alebo na krajskom
          úrade, ktorý poverenie udeľuje.
        </Polozka>
        <Polozka>
          <strong>Dohodni si podmienky.</strong> Bývanie s ručením, alebo podnájomné bývanie? Aká výška
          ručenia, kto zabezpečuje opravy, platí nájomca priamo tebe, alebo cez poskytovateľa? To
          všetko má zmluva o spolupráci upraviť.
        </Polozka>
        <Polozka>
          <strong>Zápis bytu do evidencie.</strong> Podáva ho poskytovateľ s tvojím písomným súhlasom,
          fotkami a údajmi o byte. Doložíš bezdlžnosť voči SVJ. Nasleduje kontrola podkladov a bytu
          na mieste. Byt v tej chvíli nemusí byť prázdny.
        </Polozka>
        <Polozka>
          <strong>Výber domácnosti.</strong> Poskytovateľ ti bezplatne sprostredkuje nájomcu
          z evidencie, v spolupráci s kontaktným miestom a asistenciou.
        </Polozka>
        <Polozka>
          <strong>Podpis zmlúv.</strong> Zmluva o spolupráci s poskytovateľom a nájomná zmluva
          s domácnosťou, alebo pri podnájomnom bývaní nájomná zmluva s poskytovateľom. Prejdi si
          aj bežné náležitosti <OdkazClanek slug="najemni-smlouva">nájomnej zmluvy</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Nájom beží.</strong> Strážiš platby a do 15 dní hlásiš omeškanie aj sťažnosti.
          Poskytovateľ ťa do 15 dní informuje o problémoch, o ktorých sa dozvie inak, a o vybavení
          sťažností do 5 pracovných dní.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Systém je nový. Poskytovatelia žiadajú o poverenie od januára 2026 a ministerstvo samo počítalo
          s tým, že prvé domácnosti sa do bytov nasťahujú najskôr v septembri 2026. V mnohých okresoch preto
          poskytovateľ ešte len začína, alebo ešte nie je. Konkrétne podmienky, ktoré sa nad rámec zákona
          líšia podľa poskytovateľa, si nechaj potvrdiť písomne.
        </p>
      </Ramecek>

      <H2 id="plusy-minusy">Plusy a mínusy pre malého prenajímateľa</H2>
      <Tabulka
        hlavicka={['Čo získaš', 'Čo za to dáš']}
        radky={[
          ['ručenie za nájomné, služby, škody a nevypratený byt', 'nájomné najviac do stropu, prvý rok bez zvýšenia'],
          ['nájomcu ti bezplatne nájde poskytovateľ', 'nájomcu si nevyberáš úplne voľne, ide o domácnosť v bytovej núdzi'],
          ['asistencia, ktorá s domácnosťou rieši problémy skôr, než prerastú do dlhu', 'viazanosť aspoň na 1 až 2 roky'],
          ['pri podnájomnom bývaní jednáš len s poskytovateľom', 'povinnosť hlásiť omeškanie a sťažnosti do 15 dní, inak sa ručenie znižuje'],
          ['stabilný nájom bez hľadania nových nájomcov', 'ručenie má strop, pri veľkej škode nemusí stačiť'],
        ]}
      />
      <H3>Kedy to dáva zmysel</H3>
      <Seznam>
        <Polozka>byt je skôr priemerný a trhové nájomné sa od stropu veľmi nelíši,</Polozka>
        <Polozka>stojí prázdny alebo sa v ňom často striedajú nájomcovia,</Polozka>
        <Polozka>chceš stabilný nájom na roky a nevadí ti spolupráca so sociálnym pracovníkom,</Polozka>
        <Polozka>v okrese pôsobí poskytovateľ, ktorému veríš.</Polozka>
      </Seznam>
      <H3>Kedy skôr nie</H3>
      <Seznam>
        <Polozka>nadštandardný byt, pri ktorom strop výrazne zrazí nájomné,</Polozka>
        <Polozka>byt, ktorý budeš do dvoch rokov potrebovať pre seba alebo na predaj,</Polozka>
        <Polozka>nemáš kapacitu platby strážiť a dlhy hlásiť včas.</Polozka>
      </Seznam>
      <P>
        Nech sa rozhodneš akokoľvek, základ zostáva rovnaký: <OdkazClanek slug="provereni-najemnika">preveriť
        nájomcu</OdkazClanek>, mať rozumnú kauciu a vedieť,
        čo robiť, keď <OdkazClanek slug="neplatici-najemnik">nájomca neplatí</OdkazClanek>.
        Garancia riziko znižuje, ale nepreberá za teba správu bytu.
      </P>

      <Ramecek druh="housio">
        <p>
          Lehota 15 dní na nahlásenie dlhu je presne miesto, kde sa garancia stráca. Housio ti
          pri každom nájme vedie predpis platieb a históriu dlhu mesiac po mesiaci a v platených tarifoch ťa e-mailom upozorní, keď nájomné nepríde. Na nahlásenie poskytovateľovi potom máš čísla poruke.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
