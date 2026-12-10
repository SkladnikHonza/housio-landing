import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vyuctovani-sluzeb',
  nadpis: 'Vyúčtovanie služieb v Česku: lehoty, podklady a pokuta 50 Kč za deň',
  perex: 'Dokedy musí byť vyúčtovanie doručené, čo v ňom musí byť, ako dlho má nájomca na námietky a koľko stojí, keď sa oneskoríš. Podľa českého zákona č. 67/2013 Sb., s vypočítaným príkladom.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 9,
  sekce: [
    { id: 'co', nadpis: 'Čo sa vyúčtováva a čo nie' },
    { id: 'lhuty', nadpis: 'Štyri lehoty, ktoré musíš poznať' },
    { id: 'jak', nadpis: 'Ako vyúčtovanie zostaviť krok za krokom' },
    { id: 'obsah', nadpis: 'Čo musí vyúčtovanie obsahovať' },
    { id: 'namitky', nadpis: 'Námietky a nahliadanie do podkladov' },
    { id: 'pokuta', nadpis: 'Pokuta 50 Kč za každý deň' },
    { id: 'zalohy', nadpis: 'Zmena záloh na budúci rok' },
  ],
  faq: [
    {
      otazka: 'Čo ak vyúčtovanie nestihnem do štyroch mesiacov?',
      odpoved: 'Povinnosť tým nezaniká — vyúčtovanie musíš urobiť aj s oneskorením. Nájomcovi však vzniká nárok na pokutu 50 Kč za každý začatý deň omeškania, ak ste si v zmluve nedohodli inú výšku. Tú si môže započítať proti nedoplatku.',
    },
    {
      otazka: 'Musím nájomcovi ukazovať faktúry od dodávateľov?',
      odpoved: 'Áno, ak o to písomne požiada do 30 dní od doručenia vyúčtovania. Musíš doložiť náklady na jednotlivé služby, spôsob rozúčtovania aj stanovenia záloh a umožniť zhotovenie kópií. Na žiadosť máš 30 dní.',
    },
    {
      otazka: 'Čo ak nájomca nedoplatok nezaplatí?',
      odpoved: 'Nedoplatok je splatný v lehote dohodnutej vo vyúčtovaní, najneskôr do štyroch mesiacov od jeho doručenia. Potom ide o dlh ako každý iný — môžeš ho započítať proti zábezpeke a vymáhať. Dlh na službách sa navyše započítava pri posudzovaní, či nájomca porušuje povinnosti obzvlášť závažným spôsobom.',
    },
    {
      otazka: 'Môžem zvýšiť zálohy bez súhlasu nájomcu?',
      odpoved: 'Áno, pri zmene ceny služby, spotreby alebo počtu osôb. Zmenu musíš písomne oznámiť a odôvodniť — typicky posledným vyúčtovaním. Dodatok k zmluve nie je potrebný, ak zmluva stanovenie záloh umožňuje.',
    },
    {
      otazka: 'Dá sa dohodnúť na paušálnej platbe namiesto vyúčtovania?',
      odpoved: 'Zákon paušálnu platbu za služby pripúšťa, ale len písomnou dohodou a s obmedzeniami — najmä pri teple a teplej vode, ktoré sa spravidla musia rozúčtovať podľa meradiel. Kým na paušál pristúpiš, nechaj si podmienky overiť; chybne dohodnutý paušál ťa nezbaví povinnosti vyúčtovať.',
    },
  ],
  zdroje: ['zákon č. 67/2013 Sb. (český), § 6 až § 13'],
}

export default function VyuctovaniSluzeb() {
  return (
    <>
      <Perex>
        Vyúčtovanie služieb (vyúčtování služeb) má pevné lehoty a za ich zmeškanie hrozí pokuta za každý deň omeškania.
        Pravidlá nájdeš v českom <Zakon>zákone č. 67/2013 Sb.</Zakon> Spory o vyúčtovanie patria medzi
        najčastejšie, ktoré medzi prenajímateľom a nájomcom vznikajú — a skoro vždy ide o to,
        že chýbajú podklady alebo sa nestihla lehota.
      </Perex>

      <Shrnuti>
        <li>Vyúčtovanie musíš doručiť do 4 mesiacov od konca zúčtovacieho obdobia.</li>
        <li>Nájomca má 30 dní na námietky aj na žiadosť o podklady; ty máš na oboje 30 dní.</li>
        <li>Preplatok aj nedoplatok sa vyrovná do 4 mesiacov od doručenia vyúčtovania.</li>
        <li>Za omeškanie vzniká nárok na 50 Kč za každý začatý deň.</li>
        <li>Nájomné sa nevyúčtováva — len zálohy na služby.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">Čo sa vyúčtováva a čo nie</H2>
      <P>
        Službami sa rozumejú plnenia spojené s užívaním bytu — dodávka tepla a teplej vody, studená
        voda, odvádzanie odpadových vôd, osvetlenie a upratovanie spoločných priestorov, odvoz odpadu, prevádzka
        výťahu, komíny, prípadne ďalšie, na ktorých sa dohodnete.
      </P>
      <Tabulka
        hlavicka={['Vyúčtováva sa', 'Nevyúčtováva sa']}
        radky={[
          ['Zálohy na teplo a teplú vodu', 'Nájomné — to je pevná suma'],
          ['Zálohy na studenú vodu a stočné', 'Zábezpeka (kaucia) — tá sa vracia samostatne'],
          ['Upratovanie, výťah, osvetlenie spoločných priestorov', 'Energie písané priamo na nájomcu'],
          ['Odvoz odpadu', 'Fond opráv, ak ide o tvoj náklad vlastníka'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Čo v zmluve nie je dohodnuté ako služba, nemôžeš nájomcovi naúčtovať ani vo vyúčtovaní.
          Preto patrí výpočet služieb priamo do <OdkazClanek slug="najemni-smlouva">nájomnej zmluvy</OdkazClanek>,
          nie až do vyúčtovania.
        </p>
      </Ramecek>

      <H2 id="lhuty">Štyri lehoty, ktoré musíš poznať</H2>
      <Tabulka
        hlavicka={['Lehota', 'Čo sa musí stihnúť', 'Od čoho beží']}
        radky={[
          ['4 mesiace', 'doručiť vyúčtovanie nájomcovi', 'od konca zúčtovacieho obdobia'],
          ['30 dní', 'nájomca môže požiadať o podklady a podať námietky', 'od doručenia vyúčtovania'],
          ['30 dní', 'ty musíš doložiť podklady a vybaviť námietky', 'od doručenia žiadosti či námietok'],
          ['4 mesiace', 'vyrovnať preplatok alebo nedoplatok', 'od doručenia vyúčtovania'],
        ]}
      />
      <P>
        Pri kalendárnom roku ako zúčtovacom období to znamená: vyúčtovanie za rok 2026 musí byť
        u nájomcu najneskôr <strong>do konca apríla 2027</strong> a peniaze sa vyrovnajú
        najneskôr do konca augusta 2027.
      </P>
      <Ramecek druh="pozor">
        <p>
          Lehota sa počíta od <strong>doručenia</strong>, nie od odoslania. Pošli vyúčtovanie tak, aby si
          doručenie vedel doložiť — doporučene, dátovou schránkou alebo proti podpisu. Keď nájomca
          tvrdí, že nič nedostal, nesie dôkazné bremeno ten, kto to mal doručiť.
        </p>
      </Ramecek>

      <H2 id="jak">Ako vyúčtovanie zostaviť krok za krokom</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Pozbieraj faktúry</strong> od dodávateľov za celé obdobie a vyúčtovanie od spoločenstva
          vlastníkov alebo družstva, ak je byt v takom dome.
        </Polozka>
        <Polozka>
          <strong>Rozúčtuj náklady.</strong> Čo sa meria, rozúčtuj podľa meradiel. Čo sa nemeria,
          podľa dohodnutého kľúča — najčastejšie počtu osôb alebo podlahovej plochy. Pri teple a spoločne
          pripravovanej teplej vode má zákon vlastné pravidlá pre pomer základnej a spotrebnej zložky.
        </Polozka>
        <Polozka>
          <strong>Odpočítaj zaplatené zálohy</strong> za dané obdobie. Pozor: tie, ktoré nájomca
          <em> skutočne zaplatil</em>, nie ktoré mal zaplatiť.
        </Polozka>
        <Polozka>
          <strong>Vyčísli preplatok alebo nedoplatok</strong> a napíš, dokedy a ako sa vyrovná.
        </Polozka>
        <Polozka>
          <strong>Doruč to preukázateľne</strong> a dátum doručenia si poznač — od neho bežia
          všetky ďalšie lehoty.
        </Polozka>
      </Seznam>

      <H2 id="obsah">Čo musí vyúčtovanie obsahovať</H2>
      <Seznam>
        <Polozka>označenie bytu, nájomcu a zúčtovacieho obdobia,</Polozka>
        <Polozka>pri každej službe skutočnú výšku nákladu a spôsob jeho rozúčtovania,</Polozka>
        <Polozka>spotrebu podľa meradiel tam, kde sa podľa nich rozúčtováva,</Polozka>
        <Polozka>súčet záloh, ktoré nájomca za obdobie zaplatil,</Polozka>
        <Polozka>výsledný preplatok alebo nedoplatok,</Polozka>
        <Polozka>termín a spôsob vyrovnania.</Polozka>
      </Seznam>
      <P>
        Jedna súhrnná suma „služby 55 600 Kč“ nie je vyúčtovanie. Musí byť vidieť, koľko stálo teplo,
        koľko voda a podľa čoho sa to rozdelilo.
      </P>

      <Ramecek druh="priklad">
        <p>
          Zálohy 4 000 Kč mesačne, teda 48 000 Kč za rok. Skutočné náklady 55 600 Kč:
          teplo 31 000, studená voda 9 800, teplá voda 8 300, spoločné priestory a odpad 6 500.
        </p>
        <p>
          Nedoplatok je <strong>7 600 Kč</strong>. Vyúčtovanie doručíš 20. apríla, vyrovnanie teda
          najneskôr 20. augusta. Zároveň je to signál zvýšiť zálohu zhruba na
          <strong> 4 650 Kč</strong>, aby sa to budúci rok neopakovalo.
        </p>
      </Ramecek>

      <H2 id="namitky">Námietky a nahliadanie do podkladov</H2>
      <P>
        Do 30 dní od doručenia vyúčtovania ťa môže nájomca písomne požiadať, aby si doložil náklady
        na jednotlivé služby, spôsob ich rozúčtovania, spôsob stanovenia záloh a vykonania
        vyúčtovania — a aby si mu umožnil zhotoviť si kópie podkladov. Tejto žiadosti musíš vyhovieť
        do 30 dní od jej doručenia.
      </P>
      <P>
        Námietky k spôsobu a obsahu vyúčtovania podáva nájomca takisto do 30 dní od doručenia
        vyúčtovania, prípadne od doloženia podkladov. <strong>Ak ich v tejto lehote nepodá, platí, že
        s vyúčtovaním súhlasí.</strong> Včas podané námietky musíš vybaviť do 30 dní.
      </P>

      <H2 id="pokuta">Pokuta 50 Kč za každý deň</H2>
      <P>
        Keď nesplníš povinnosť zo zákona — typicky nedoručíš vyúčtovanie včas alebo nedoložíš
        podklady — vzniká druhej strane nárok na pokutu <strong>50 Kč za každý začatý deň
        omeškania</strong>, ibaže ste si v zmluve dohodli inú výšku.
      </P>
      <Ramecek druh="priklad">
        <p>
          Vyúčtovanie malo byť doručené 30. apríla, poslal si ho 31. júla. To je 92 dní
          omeškania, teda <strong>4 600 Kč</strong>. Nájomca si ich môže započítať proti nedoplatku
          7 600 Kč — zaplatí ti teda len 3 000 Kč.
        </p>
      </Ramecek>
      <P>
        Pokuta funguje oboma smermi: rovnako ju platí nájomca, keď neoznámi zmenu počtu osôb
        alebo nedoloží, čo má.
      </P>

      <H2 id="zalohy">Zmena záloh na budúci rok</H2>
      <P>
        Vyúčtovanie je najlepšia chvíľa zosúladiť zálohy s realitou. Zálohy môžeš zmeniť pri zmene ceny
        služby, spotreby alebo počtu osôb v byte. Zmenu písomne oznám a odôvodni — stačí odkaz
        na posledné vyúčtovanie. Novú výšku zapíš
        do <OdkazClanek slug="evidencni-list">evidenčného listu</OdkazClanek>, ak naň zmluva
        odkazuje; potom nepotrebuješ dodatok. Ako novú zálohu vypočítať, je v článku
        o <OdkazClanek slug="zalohy-na-sluzby">zálohách na služby</OdkazClanek>.
      </P>
      <P>
        Nájomné je iná vec a mení sa vlastným postupom — pozri
        článok <OdkazClanek slug="zvyseni-najmu">o zvýšení nájomného</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio vedie pri každom byte zálohy aj skutočne prijaté platby po mesiacoch, takže podklad
          pre vyúčtovanie vzniká priebežne namiesto jedného aprílového popoludnia. Rozdiel medzi predpisom
          a zaplateným vidíš pri každom mesiaci, a keď záloha dlhodobo nestačí, všimneš si to
          skôr než na konci roka.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          Nechceš to počítať ručne? Použi <OdkazKalkulacka slug="vyuctovani-sluzeb">kalkulačku vyúčtovania služieb</OdkazKalkulacka> —
          počíta priamo v prehliadači, nič sa nikam neodosiela.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1. 10. 2026" zdroje={META.zdroje} />
    </>
  )
}
