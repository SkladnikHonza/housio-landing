import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'clenove-domacnosti',
  nadpis: 'Kto všetko smie v prenajatom byte v Česku bývať: domácnosť, spolubývajúci, návštevy',
  perex: 'Nájomca sa nasťahoval sám a dnes je ich v byte päť. Čo s tým zákon robí, kedy si môžeš vyhradiť súhlas, kde je hranica medzi návštevou a členom domácnosti a čo s tým má spoločné vyúčtovanie.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'pravo', nadpis: 'Nájomca má právo prijať kohokoľvek' },
    { id: 'souhlas', nadpis: 'Kedy si môžeš vyhradiť súhlas' },
    { id: 'pocet', nadpis: 'Koľko ľudí je ešte primerane' },
    { id: 'navsteva', nadpis: 'Návšteva, spolubývajúci, alebo podnájomník' },
    { id: 'zalohy', nadpis: 'Prečo to nie je len formalita: zálohy a opotrebenie' },
    { id: 'smlouva', nadpis: 'Čo si dohodnúť v zmluve' },
  ],
  faq: [
    {
      otazka: 'Môže sa nájomca nasťahovať s partnerkou bez toho, aby sa ma opýtal?',
      odpoved: 'Áno. Zákon dáva nájomcovi právo prijať do svojej domácnosti kohokoľvek a pri blízkej osobe si súhlas vyhradiť nemôžeš. Musí ti však bez zbytočného odkladu oznámiť, že sa počet osôb v byte zvýšil — ak to neurobí do dvoch mesiacov, predpokladá sa, že závažne porušil svoju povinnosť.',
    },
    {
      otazka: 'Môžem v zmluve zakázať, aby v byte býval niekto ďalší?',
      odpoved: 'Úplne zakázať nie. Môžeš si však v zmluve vyhradiť súhlas s prijatím nového člena domácnosti — to neplatí pri blízkych osobách a v prípadoch hodných osobitného zreteľa. Súhlas s prijatím inej než blízkej osoby musí byť písomný.',
    },
    {
      otazka: 'Koľko ľudí smie v byte bývať?',
      odpoved: 'Zákon číslo neuvádza. Máš právo požadovať, aby počet osôb zodpovedal veľkosti bytu a aby v ňom všetci mohli žiť v obvyklých pohodlných a hygienicky vyhovujúcich podmienkach. Štyria dospelí v garsónke túto podmienku nespĺňajú, dvaja dospelí a dve deti v 3+1 áno.',
    },
    {
      otazka: 'Je spolubývajúci podnájomník?',
      odpoved: 'Záleží na tom, či za bývanie platí nájomcovi. Keď platí, ide o podnájom časti bytu — ten smie nájomca zriadiť bez tvojho súhlasu, ak v byte sám trvalo býva. Keď neplatí a len tam býva, je to člen domácnosti. Pre teba je rozdiel hlavne v tom, čo môžeš požadovať doložiť.',
    },
    {
      otazka: 'Musí mi nájomca hlásiť, keď sa niekto odsťahuje?',
      odpoved: 'Áno, zníženie počtu členov domácnosti má oznámiť bez zbytočného odkladu rovnako ako zvýšenie. V praxi sa na to zabúda častejšie — a je to v prospech nájomcu, pretože zálohy na vodu a odpad sa počítajú podľa osôb.',
    },
    {
      otazka: 'Čo sa stane, keď nájomca zomrie?',
      odpoved: 'Nájom prejde na člena domácnosti, ktorý v byte žil ku dňu smrti a nemá vlastný byt. Pri blízkych príbuzných automaticky, pri ostatných len s tvojím súhlasom. Takto prešlý nájom skončí najneskôr o dva roky — to neplatí, ak mala tá osoba ku dňu prechodu aspoň sedemdesiat rokov.',
    },
  ],
  zdroje: ['§ 2272 a § 2273 českého Občianskeho zákonníka', '§ 2279 českého Občianskeho zákonníka', '§ 22 ods. 1 českého Občianskeho zákonníka'],
}

export default function CleneDomacnosti() {
  return (
    <>
      <Perex>
        Prenajal si byt jednému človeku a o rok tam býva päť ľudí. Je to porušenie zmluvy, alebo
        tvoja smola? Odpoveď je oboje podľa toho, kto sú tí ľudia a či ti o nich nájomca
        povedal.
      </Perex>

      <Shrnuti>
        <li>Nájomca má právo prijať do domácnosti kohokoľvek — a oznámiť ti to.</li>
        <li>Súhlas si môžeš vyhradiť, ale nikdy pri blízkych osobách.</li>
        <li>Počet osôb smieš obmedziť na primeraný veľkosti bytu, nie ľubovoľne.</li>
        <li>Neoznámenie do dvoch mesiacov je závažné porušenie povinnosti.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="pravo">Nájomca má právo prijať kohokoľvek</H2>
      <P>
        <Zakon>§ 2272</Zakon> českého Občianskeho zákonníka začína vetou, ktorá prekvapí skoro každého prenajímateľa:
        „Nájomca má právo prijímať vo svojej domácnosti kohokoľvek.“ Byt si neprenajal len pre seba,
        prenajal si ho na bývanie — a s kým býva, je jeho vec.
      </P>
      <P>
        Zákon k tomu však pridáva povinnosť: zvýšenie počtu osôb žijúcich v byte ti nájomca musí
        oznámiť <strong>bez zbytočného odkladu</strong>. Ak to neurobí ani do dvoch mesiacov od zmeny,
        predpokladá sa, že závažne porušil svoju povinnosť — a to už je výpovedný dôvod.
      </P>
      <Ramecek druh="pozor">
        <p>
          Všimni si, čo je porušením a čo nie. Porušením nie je to, že sa niekto nasťahoval.
          Porušením je to, že ti to nikto nepovedal. Keď teda píšeš výzvu, nevyčítaj nájomcovi
          prítomnosť partnerky — vytkni mu nesplnenú oznamovaciu povinnosť.
        </p>
      </Ramecek>

      <H2 id="souhlas">Kedy si môžeš vyhradiť súhlas</H2>
      <P>
        Druhý odsek § 2272 ti dáva nástroj: v zmluve si môžeš vyhradiť súhlas s prijatím
        nového člena do domácnosti nájomcu. Má to však dve pevné hranice.
      </P>
      <Seznam>
        <Polozka>
          <strong>Neplatí to pri blízkej osobe (osoba blízká).</strong> Partner, rodič, súrodenec, dieťa, vnuk —
          pri nich súhlas vyžadovať nemôžeš, ani keby to v zmluve stálo. Okruh blízkych osôb
          vymedzuje <Zakon>§ 22</Zakon>: príbuzný v priamom rade, súrodenec, manžel alebo partner
          a ďalej osoby, ktoré spolu trvalo žijú.
        </Polozka>
        <Polozka>
          <strong>Neplatí to v prípadoch hodných osobitného zreteľa.</strong> Zákon ich nevymenúva.
          V praxi ide o situácie ako prijatie osoby odkázanej na starostlivosť alebo dočasné prijatie človeka
          v núdzi.
        </Polozka>
      </Seznam>
      <P>
        Pri komkoľvek inom — spolužiak, kamarát, kolega z práce — súhlas vyžadovať môžeš. A musí
        mať <strong>písomnú formu</strong>. Súhlas po telefóne alebo mlčky je pri inej než blízkej
        osobe bez právneho významu.
      </P>

      <H2 id="pocet">Koľko ľudí je ešte primerane</H2>
      <P>
        Tretí odsek je ten, o ktorý sa vedú spory. Máš právo požadovať, aby v byte žil len
        taký počet osôb, ktorý je <strong>primeraný veľkosti bytu</strong> a nebráni tomu, aby
        všetky mohli žiť v obvyklých pohodlných a hygienicky vyhovujúcich podmienkach.
      </P>
      <P>
        Žiadne číslo v zákone nie je a nebude — posudzuje sa to prípad od prípadu. Čo z formulácie
        plynie prakticky:
      </P>
      <Tabulka
        hlavicka={['Situácia', 'Ako to najskôr dopadne']}
        radky={[
          ['2 dospelí + 2 deti v 3+1', 'v poriadku'],
          ['4 nepríbuzní dospelí v 2+1', 'sporné, záleží na ploche a dispozícii'],
          ['3 dospelí v garsónke', 'pravdepodobne neprimerané'],
          ['V zmluve „najviac 1 osoba“ pri 3+1', 'neplatné — obmedzenie nie je primerané veľkosti bytu'],
        ]}
      />
      <P>
        Posledný riadok je dôležitý. Dohodu, ktorá obmedzuje počet osôb hlboko pod kapacitu bytu,
        súd neuzná — obchádza totiž právo nájomcu prijať do domácnosti kohokoľvek.
      </P>

      <H2 id="navsteva">Návšteva, spolubývajúci, alebo podnájomník</H2>
      <P>
        Tri rôzne situácie, tri rôzne pravidlá. Ak si ich pletieš, napíšeš zlú výzvu.
      </P>
      <Tabulka
        hlavicka={['', 'Návšteva', 'Člen domácnosti', 'Podnájomník']}
        radky={[
          ['Ako dlho', 'dni až týždne', 'trvalo', 'trvalo'],
          ['Platí za bývanie', 'nie', 'nie', 'áno, nájomcovi'],
          ['Tvoj súhlas', 'nikdy', 'dá sa vyhradiť (nie pri blízkych)', 'pri časti bytu nie, pri celom áno'],
          ['Oznámiť počet osôb', 'nie', 'áno', 'áno'],
        ]}
      />
      <P>
        Hranica medzi dlhou návštevou a členom domácnosti nie je v zákone a v praxi sa posudzuje
        podľa toho, či tam ten človek <strong>býva</strong> — má tam veci, poštu, spí tam
        pravidelne. Podrobnosti k podnájmu rozoberá
        samostatný <OdkazClanek slug="podnajem">článok o podnájme</OdkazClanek>.
      </P>

      <H2 id="zalohy">Prečo to nie je len formalita: zálohy a opotrebenie</H2>
      <P>
        Oznamovacia povinnosť nie je byrokracia pre byrokraciu. Visia na nej peniaze.
      </P>
      <Seznam>
        <Polozka>
          <strong>Vodné, stočné a odpad sa rozúčtovávajú podľa osôb.</strong> Keď sa v byte
          nenápadne zdvojnásobí počet ľudí, zálohy nastavené na jedného prestanú stačiť a na konci
          roka z toho je nedoplatok, ktorý sa vymáha horšie ako vyššia záloha.
          Postup rozoberá <OdkazClanek slug="vyuctovani-sluzeb">článok o vyúčtovaní služieb</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Opotrebenie rastie rýchlejšie ako lineárne.</strong> Čo je pri dvoch ľuďoch
          <OdkazHeslo slug="bezne-opotrebeni"> bežné opotrebenie</OdkazHeslo>, pri piatich už býva škoda,
          ktorú možno strhnúť zo zábezpeky.
        </Polozka>
        <Polozka>
          <strong>Pri havárii potrebuješ vedieť, s kým jednať.</strong> A pri revízii plynu potrebuješ
          do bytu — s niekým, kto o tebe nikdy nepočul, sa to dohovára horšie.
        </Polozka>
      </Seznam>

      <H2 id="smlouva">Čo si dohodnúť v zmluve</H2>
      <P>
        Zmysel má jediné: vyhradiť si súhlas tam, kde to zákon dovolí, stanoviť primeraný počet
        osôb a pripomenúť oznamovaciu povinnosť. Viac z toho nevytĺčeš.
      </P>
      <Ramecek druh="vzor">
        <p>
          „Byt je určený na bývanie najviac troch osôb. Nájomca je povinný bez zbytočného odkladu
          písomne oznámiť prenajímateľovi každú zmenu počtu osôb žijúcich v byte, a to aj zníženie.
          Na prijatie nového člena domácnosti nájomcu, ktorý nie je osobou nájomcovi blízkou,
          sa vyžaduje predchádzajúci písomný súhlas prenajímateľa.“
        </p>
      </Ramecek>
      <Ramecek druh="priklad">
        <p>
          Nájomca býva v 2+kk sám. V máji sa k nemu nasťahuje priateľka, v júli jej
          sestra. O priateľke ti nájomca napísal na druhý deň — tam nie je čo riešiť, je to blízka osoba
          a oznámené to bolo včas. O sestre mlčal. V auguste to zistíš pri revízii. Sestra nie je osoba
          blízka nájomcovi, takže ak si si v zmluve súhlas vyhradil, prijatá byť nemala —
          a oznámenie neprišlo vôbec. Výzva mieri na oboje.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          V Housiu vedieš pri byte jednotlivých nájomcov aj počet osôb. Keď sa počet zmení, máš
          doložené, odkedy v byte býva koľko ľudí — a to je presne ten údaj, ktorý potrebuješ
          doložiť pri vyúčtovaní vody aj pri spore o zálohy.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7. 10. 2026" zdroje={META.zdroje} />
    </>
  )
}
