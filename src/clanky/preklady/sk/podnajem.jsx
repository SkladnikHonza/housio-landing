import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'podnajem',
  nadpis: 'Podnájom v Česku: v čom sa líši od nájmu a kedy naň potrebuješ súhlas',
  perex: 'Kedy smie nájomca dať byt do podnájmu bez tvojho povolenia, kedy nie, čo riskuješ pri podnájme bez súhlasu a ako to ošetriť v zmluve.',
  tema: 'kdo-bydli',
  datum: '2026-10-05',
  minut: 7,
  sekce: [
    { id: 'rozdil', nadpis: 'Nájom a podnájom nie sú to isté' },
    { id: 'souhlas', nadpis: 'Kedy treba tvoj súhlas' },
    { id: 'bez-souhlasu', nadpis: 'Čo robiť, keď nájomca dal byt do podnájmu bez povolenia' },
    { id: 'rizika', nadpis: 'Čím sa podnájom líši v praxi' },
    { id: 'smlouva', nadpis: 'Čo napísať do nájomnej zmluvy' },
  ],
  faq: [
    {
      otazka: 'Môže nájomca dať časť bytu do podnájmu bez môjho súhlasu?',
      odpoved: 'Áno, ak v byte sám trvalo býva. Zákon mu to dovoľuje — stačí, aby ti oznámil zvýšenie počtu osôb v byte. Celý byt alebo byt, v ktorom sám nebýva, dať do podnájmu bez písomného súhlasu nesmie.',
    },
    {
      otazka: 'Môžem podnájom v zmluve úplne zakázať?',
      odpoved: 'Právo dať do podnájmu časť bytu, v ktorom nájomca sám býva, mu dáva zákon a nedá sa zmluvne vylúčiť. Môžeš však dohodnúť primeraný maximálny počet osôb v byte a povinnosť zmenu oznámiť.',
    },
    {
      otazka: 'Mám s podnájomníkom priamy vzťah?',
      odpoved: 'Nie. Zmluvu máš s nájomcom, podnájomník je jeho zmluvný partner. Nájomné ti platí nájomca a za škodu v byte zodpovedá tiež on — aj keď ju spôsobil podnájomník.',
    },
    {
      otazka: 'Čo sa stane s podnájmom, keď skončí nájom?',
      odpoved: 'Skončí automaticky s ním. Podnájom je odvodený od nájmu a nemôže ho prežiť. Podnájomník potom byt užíva bez právneho dôvodu.',
    },
    {
      otazka: 'Je krátkodobé ubytovanie cez platformu podnájom?',
      odpoved: 'Spravidla nie — ide o ubytovaciu službu, nie o podnájom. Pre nájomcu to znamená živnosť, poplatok z pobytu a evidenciu hostí a v nájomnej zmluve to býva vylúčené.',
    },
  ],
  zdroje: ['§ 2274 až § 2278 českého Občianskeho zákonníka'],
}

export default function Podnajem() {
  return (
    <>
      <Perex>
        Podnájom je pre prenajímateľa nepríjemný hlavne tým, že o ňom často nevie. Zákon pritom
        rozlišuje dve úplne odlišné situácie: nájomcu, ktorý v byte býva a prenajme izbu, a nájomcu,
        ktorý sa odsťahoval a byt ďalej prenajíma niekomu inému.
      </Perex>

      <Shrnuti>
        <li>Časť bytu, v ktorom nájomca sám býva, smie dať do podnájmu aj bez tvojho súhlasu.</li>
        <li>Celý byt alebo byt, kde nebýva, len s tvojím písomným súhlasom.</li>
        <li>Podnájomník s tebou nemá priamy vzťah — všetko riešiš s nájomcom.</li>
        <li>Podnájom bez potrebného súhlasu je hrubé porušenie povinností nájomcu.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="rozdil">Nájom a podnájom nie sú to isté</H2>
      <Tabulka
        hlavicka={['', 'Nájom', 'Podnájom']}
        radky={[
          ['Kto prenecháva byt', 'vlastník', 'nájomca'],
          ['Komu sa platí nájomné', 'nájomca vlastníkovi', 'podnájomník nájomcovi'],
          ['Vzťah k vlastníkovi', 'priamy', 'žiadny'],
          ['Ochrana podľa zákona', 'silná (nájom bytu)', 'slabšia, odvodená od nájmu'],
          ['Koniec', 'výpoveďou alebo uplynutím doby', 'automaticky so skončením nájmu'],
        ]}
      />
      <P>
        Najdôležitejší riadok je ten posledný. Podnájom nemôže prežiť nájom, z ktorého vychádza.
        Keď <OdkazClanek slug="vypoved-z-najmu">vypovieš nájom</OdkazClanek>, končí aj podnájom —
        a podnájomník, ktorý o ničom nevedel, sa ocitne v byte bez právneho dôvodu.
      </P>

      <H2 id="souhlas">Kedy treba tvoj súhlas</H2>
      <P>
        Podľa <Zakon>§ 2274</Zakon> môže nájomca dať <strong>časť bytu</strong> do podnájmu tretej
        osobe aj bez súhlasu prenajímateľa, ak v byte sám trvalo býva. Typicky ide o spolubývajúceho
        v druhej izbe.
      </P>
      <P>
        Ak chce dať do podnájmu <strong>celý byt</strong> alebo v ňom sám nebýva, potrebuje tvoj
        súhlas — a ten musí byť písomný. Bez neho ide o porušenie povinností.
      </P>
      <Ramecek druh="pozor">
        <p>
          Aj pri podnájme časti bytu platí, že nájomca ti musí oznámiť zvýšenie počtu osôb v byte,
          a to bez zbytočného odkladu. Má to praktický dopad na
          <OdkazHeslo slug="zalohy-na-sluzby"> zálohy na služby</OdkazHeslo>, pretože voda a odpad
          sa rozúčtovávajú podľa osôb.
        </p>
      </Ramecek>

      <H2 id="bez-souhlasu">Čo robiť, keď nájomca dal byt do podnájmu bez povolenia</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Over si situáciu.</strong> Býva nájomca v byte ďalej? Ak áno a ide o jednu izbu,
          súhlas nepotrebuje a riešiš len oznámenie počtu osôb.
        </Polozka>
        <Polozka>
          <strong>Pošli písomnú výzvu</strong> na nápravu s primeranou lehotou. Bez nej nemôžeš
          postupovať ďalej a na súde by si neuspel.
        </Polozka>
        <Polozka>
          <strong>Ak nájomca nezjedná nápravu</strong>, je podnájom bez súhlasu hrubým
          porušením povinností — teda výpovedný dôvod s trojmesačnou výpovednou lehotou.
        </Polozka>
        <Polozka>
          <strong>S podnájomníkom nejednaj ako s nájomcom.</strong> Neprijímaj od neho platby
          a nedohováraj sa s ním na užívaní bytu; mohol by z toho vzniknúť dojem, že si podnájom
          schválil.
        </Polozka>
      </Seznam>

      <H2 id="rizika">Čím sa podnájom líši v praxi</H2>
      <Seznam>
        <Polozka><strong>Viac ľudí, vyššia spotreba.</strong> Zálohy nastavené na jedného človeka pri troch nesedia a na konci roka z toho je nedoplatok.</Polozka>
        <Polozka><strong>Vyššie opotrebenie.</strong> Čo je pri dvoch ľuďoch bežné opotrebenie, pri piatich už býva škoda.</Polozka>
        <Polozka><strong>Horší prehľad, kto v byte je.</strong> Pri havárii alebo revízii nevieš, s kým jednať.</Polozka>
        <Polozka><strong>Zábezpeka kryje dlh nájomcu, nie podnájomníka.</strong> Ten ti podľa práva nedlží nič — dlží nájomcovi.</Polozka>
      </Seznam>

      <H2 id="smlouva">Čo napísať do nájomnej zmluvy</H2>
      <P>
        Zakázať podnájom časti bytu, v ktorom nájomca býva, nejde. Dá sa však rozumne vymedziť,
        čo od seba strany očakávajú:
      </P>
      <Ramecek druh="vzor">
        <p>
          „Byt je určený na bývanie najviac troch osôb. Nájomca je povinný bez zbytočného odkladu
          písomne oznámiť prenajímateľovi zmenu počtu osôb žijúcich v byte. Prenechanie celého bytu
          do podnájmu vyžaduje predchádzajúci písomný súhlas prenajímateľa. Poskytovanie ubytovacích
          služieb v byte, vrátane krátkodobého ubytovania sprostredkovaného internetovými platformami,
          sa nepripúšťa.“
        </p>
      </Ramecek>
      <P>
        Posledná veta je dnes dôležitejšia než tá o podnájme. Krátkodobé ubytovanie je
        <OdkazHeslo slug="ubytovaci-sluzba"> ubytovacia služba</OdkazHeslo>, nie podnájom, a dopady
        na dom aj na susedov sú úplne iné — rozoberám ich v článku
        o <OdkazClanek slug="kratkodoby-pronajem">krátkodobom prenájme</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          V Housiu vedieš pri byte počet osôb a jednotlivých nájomcov vrátane partnerov a detí. Keď sa
          počet zmení, premietne sa to do záloh a do rozúčtovania vody — a ty máš doložené, odkedy
          v byte býva koľko ľudí.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5. 10. 2026" zdroje={META.zdroje} />
    </>
  )
}
