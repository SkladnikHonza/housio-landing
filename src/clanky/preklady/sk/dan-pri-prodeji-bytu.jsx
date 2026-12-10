import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dan-pri-prodeji-bytu',
  nadpis: 'Daň pri predaji bytu v Česku: päť rokov, desať rokov, alebo vôbec',
  perex: 'Časový test sa v roku 2021 predĺžil z piatich rokov na desať — ale len pre byty nadobudnuté odvtedy. Pri starších platí naďalej päťročný. Kedy je príjem z predaja oslobodený, čo robiť, keď test nesplníš, a ako sa počíta základ dane.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 9,
  sekce: [
    { id: 'tri-cesty', nadpis: 'Tri cesty k oslobodeniu' },
    { id: 'casovy-test', nadpis: 'Časový test: päť, alebo desať rokov' },
    { id: 'bydliste', nadpis: 'Dva roky bydliska' },
    { id: 'bytova-potreba', nadpis: 'Peniaze použité na vlastné bývanie' },
    { id: 'zaklad', nadpis: 'Keď oslobodený nie si: ako sa počíta daň' },
    { id: 'chyby', nadpis: 'Štyri chyby, ktoré stoja státisíce' },
  ],
  faq: [
    {
      otazka: 'Platí pri mojom byte päťročný, alebo desaťročný test?',
      odpoved: 'Rozhoduje deň nadobudnutia vlastníckeho práva. Pri nehnuteľnostiach nadobudnutých do 31. 12. 2020 platí pôvodný päťročný test, pri nadobudnutých od 1. 1. 2021 desaťročný. Vyplýva to z prechodného ustanovenia zákona č. 386/2020 Sb.',
    },
    {
      otazka: 'Odkedy sa doba počíta — od podpisu zmluvy, alebo od katastra?',
      odpoved: 'Od nadobudnutia vlastníckeho práva, teda od právnych účinkov vkladu do katastra. Tie nastávajú ku dňu podania návrhu na vklad, nie ku dňu, keď kataster rozhodol. Deň podpisu kúpnej zmluvy sám osebe nerozhoduje.',
    },
    {
      otazka: 'Musím predaj uviesť v priznaní, aj keď je oslobodený?',
      odpoved: 'Do priznania oslobodený príjem neuvádzaš. Pozor však na oznamovaciu povinnosť pri oslobodených príjmoch nad 5 miliónov korún — tú splníš samostatným oznámením finančnému úradu (finanční úřad), nie priznaním.',
    },
    {
      otazka: 'Platí sa ešte daň z nadobudnutia nehnuteľných vecí?',
      odpoved: 'Nie. Bola zrušená zákonom č. 386/2020 Sb. a zanikli aj povinnosti, pri ktorých lehota na podanie priznania uplynula od 31. 3. 2020. Kupujúci teda zo štyroch percent ceny neplatí nič.',
    },
    {
      otazka: 'Čo ak byt predám so stratou?',
      odpoved: 'Stratu z predaja nehnuteľnosti podľa § 10 nemožno uplatniť proti iným druhom príjmov. Dá sa len započítať proti inému príjmu toho istého druhu v tom istom roku — teda proti zisku z iného predaja.',
    },
    {
      otazka: 'Skracuje sa test, keď som byt zdedil?',
      odpoved: 'Pri dedení po príbuznom v priamom rade alebo po manželovi sa doba skracuje o dobu, počas ktorej nehnuteľnosť preukázateľne vlastnil poručiteľ. Pri ostatných poručiteľoch sa neskracuje.',
    },
  ],
  zdroje: [
    '§ 4 ods. 1 písm. a) a b) českého zákona o daniach z príjmov',
    'zákon č. 386/2020 Sb. (zrušenie dane z nadobudnutia, prechodné ustanovenia)',
    '§ 10 a § 38v českého zákona o daniach z príjmov',
  ],
}

export default function DanPriProdejiBytu() {
  return (
    <>
      <Perex>
        Väčšina predajov bytu je od dane oslobodená. „Väčšina“ je však slabá útecha, keď sa do nej
        práve nezmestíš — pri byte za päť miliónov ide o státisíce.
      </Perex>

      <Shrnuti>
        <li>Nadobudnuté do konca 2020 → časový test 5 rokov. Od 2021 → 10 rokov.</li>
        <li>Dva roky bydliska v byte oslobodzujú bez ohľadu na časový test.</li>
        <li>Použitie peňazí na vlastnú bytovú potrebu oslobodzuje aj pri nesplnenom teste.</li>
        <li>Daň z nadobudnutia nehnuteľných vecí bola zrušená, kupujúci neplatí nič.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="tri-cesty">Tri cesty k oslobodeniu</H2>
      <P>
        Český zákon o daniach z príjmov ponúka tri samostatné dôvody, prečo nemusíš príjem z predaja zdaniť. Stačí splniť
        jeden z nich.
      </P>
      <Tabulka
        hlavicka={['Cesta', 'Podmienka', 'Kde v zákone']}
        radky={[
          ['Časový test', 'vlastnil si 5 alebo 10 rokov podľa dátumu nadobudnutia', '§ 4 ods. 1 písm. b)'],
          ['Bydlisko', 'mal si v byte bydlisko posledné 2 roky pred predajom', '§ 4 ods. 1 písm. a)'],
          ['Bytová potreba', 'peniaze použiješ na zabezpečenie vlastnej bytovej potreby', '§ 4 ods. 1 písm. a) a b)'],
        ]}
      />
      <P>
        Pri investičnom byte, v ktorom si nikdy nebýval a peniaze chceš použiť inde, zostáva
        jediná — časový test. Preto sa o ňom hovorí najviac.
      </P>

      <H2 id="casovy-test">Časový test: päť, alebo desať rokov</H2>
      <P>
        Do roku 2020 bol časový test päťročný. Zákon č. 386/2020 Sb. ho od 1. januára 2021 predĺžil
        na desať rokov. Zásadné je, čo stojí v jeho prechodnom ustanovení: pri nehnuteľnosti nadobudnutej
        <strong> pred</strong> účinnosťou zmeny sa použije oslobodenie podľa doterajšieho znenia.
      </P>
      <Ramecek druh="priklad">
        <p>
          Byt kúpený v septembri 2019 → platí päťročný test, od septembra 2024 je predaj oslobodený.<br />
          Byt kúpený vo februári 2021 → platí desaťročný test, oslobodené bude až od februára 2031.<br />
          Dvaja susedia, skoro rovnaké byty, rozdiel päť rokov.
        </p>
      </Ramecek>
      <P>
        Doba sa počíta od <strong>nadobudnutia vlastníckeho práva</strong>, a to je pri nehnuteľnosti
        zapísanej v katastri deň, ku ktorému nastali právne účinky vkladu — teda deň podania návrhu
        na vklad. Nie deň podpisu kúpnej zmluvy a nie deň, keď kataster rozhodol.
      </P>
      <Ramecek druh="pozor">
        <p>
          <Zakon>§ 4</Zakon> má pri oboch testoch výnimku, na ktorú sa zabúda: oslobodenie sa
          nevzťahuje na nehnuteľnosti, ktoré sú alebo v rozhodnom období boli zahrnuté do obchodného
          majetku. Pri päťročnom teste sú to 2 roky od vyradenia, pri desaťročnom 10 rokov pred
          predajom. Ak si byt mal v obchodnom majetku ako živnostník (OSVČ), počítaj s tým osobitne.
        </p>
      </Ramecek>

      <H2 id="bydliste">Dva roky bydliska</H2>
      <P>
        Druhá cesta sa týka vlastného bývania: ak si mal v byte <strong>bydlisko najmenej 2 roky
        bezprostredne pred predajom</strong>, je príjem oslobodený bez ohľadu na to, ako dlho
        byt vlastníš.
      </P>
      <P>
        Bydlisko nie je to isté ako trvalý pobyt zapísaný na úrade. Je to miesto, kde sa skutočne
        zdržiavaš s úmyslom žiť tam — trvalý pobyt je len jeden z dôkazov. Finančný úrad sa pozerá
        aj na to, kam ti chodí pošta, kde máš uzavreté zmluvy na energie a kde si reálne býval.
      </P>
      <P>
        Pri investičnom byte táto cesta spravidla neprichádza do úvahy. Spomínam ju preto, že sa
        hodí vo chvíli, keď sa rozhoduješ, ktorý z dvoch bytov predať.
      </P>

      <H2 id="bytova-potreba">Peniaze použité na vlastné bývanie</H2>
      <P>
        Tretia cesta je záchranná brzda: aj keď test nesplníš, je príjem oslobodený, ak získané
        prostriedky <strong>použiješ na zabezpečenie vlastnej bytovej potreby</strong>.
      </P>
      <Seznam>
        <Polozka>
          <strong>Musí ísť o tvoju vlastnú bytovú potrebu</strong>, nie o byt pre deti či rodičov
          a nie o ďalší investičný byt.
        </Polozka>
        <Polozka>
          <strong>Použitie je viazané lehotami</strong> a musí sa finančnému úradu oznámiť.
          Toto je bod, kde sa oplatí jedna konzultácia s daňovým poradcom skôr, než podpíšeš
          kúpnu zmluvu — nie až v marci pri priznaní.
        </Polozka>
        <Polozka>
          <strong>Splatenie hypotéky</strong> na vlastné bývanie sa za bytovú potrebu považuje.
          Splatenie hypotéky na prenajímaný byt nie.
        </Polozka>
      </Seznam>

      <H2 id="zaklad">Keď oslobodený nie si: ako sa počíta daň</H2>
      <P>
        Neoslobodený príjem z predaja nehnuteľnosti patrí medzi ostatné príjmy
        podľa <Zakon>§ 10</Zakon>. Základom dane je rozdiel medzi príjmom a výdavkami.
      </P>
      <Tabulka
        hlavicka={['Čo sa odpočítava', 'Poznámka']}
        radky={[
          ['Kúpna cena, za ktorú si byt kúpil', 'pri zdedenom a darovanom sa postupuje inak'],
          ['Preukázateľne vynaložené náklady na opravy a údržbu', 'treba mať doklady'],
          ['Technické zhodnotenie', 'rekonštrukcia, ktorá zvýšila hodnotu'],
          ['Náklady spojené s predajom', 'provízia, znalecký posudok, právne služby'],
          ['Odpisy, ak si byt odpisoval', 'nie sú položkou navyše — o uplatnené odpisy sa obstarávacia cena naopak znižuje'],
        ]}
      />
      <P>
        Posledný riadok je pri investičných bytoch podstatný. Ak si byt
        <OdkazHeslo slug="odpis"> odpisoval</OdkazHeslo> a znižoval si tým daň z nájmu, pri predaji
        sa to prejaví — odpočítaš len zostatkovú cenu, nie celú obstarávaciu. Daňová úspora z odpisov
        sa tak čiastočne vracia.
      </P>
      <P>
        Výsledok sa zdaní sadzbou podľa tvojho celkového základu: 15 %, nad zákonným limitom 23 %.
        Jednorazový predaj bytu pritom dokáže základ vyhnať do vyššej sadzby — a to je presne
        situácia, keď sa oplatí pýtať sa poradcu dopredu.
      </P>

      <H2 id="chyby">Štyri chyby, ktoré stoja státisíce</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Počítať test od podpisu zmluvy.</strong> Počíta sa od právnych účinkov vkladu.
          Pár týždňov rozhodne, či si vnútri, alebo vonku.
        </Polozka>
        <Polozka>
          <strong>Nevedieť o budúcom predaji.</strong> Zákon rieši aj prípad, keď sa predaj
          uskutoční až po uplynutí testu, ale <strong>zmluva o budúcom predaji</strong> bola
          uzavretá skôr. Oslobodenie sa na taký príjem nevzťahuje. Posunúť podpis rezervačnej
          zmluvy o dva mesiace teda nemusí stačiť.
        </Polozka>
        <Polozka>
          <strong>Zahodiť doklady o rekonštrukcii.</strong> Faktúry za novú kúpeľňu znižujú základ
          dane. Bez nich zaplatíš z celého rozdielu. Odkladaj si ich počas celej doby držby.
        </Polozka>
        <Polozka>
          <strong>Zabudnúť na oznámenie oslobodeného príjmu.</strong> Oslobodený príjem nad
          5 miliónov korún sa finančnému úradu oznamuje podľa <Zakon>§ 38v</Zakon>, aj keď sa nezdaňuje.
          Za nesplnenie hrozí pokuta.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Dobrá správa na záver: <strong>daň z nadobudnutia nehnuteľných vecí už neexistuje.</strong>{' '}
          Zrušil ju zákon č. 386/2020 Sb. a kupujúci teda zo štyroch percent z ceny neplatí nič.
          Ak na ňu niekto pri predaji upozorňuje, pracuje so zastaranými informáciami.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          V Housiu máš pri byte obstarávaciu cenu, cenu rekonštrukcie aj priložené faktúry za opravy —
          teda presne to, čo pri predaji odpočítavaš od príjmu. Export do Excelu z toho urobí
          podklad pre daňového poradcu za pár sekúnd namiesto večera nad šanónmi.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7. 10. 2026" zdroje={META.zdroje} />
    </>
  )
}
