import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'kratkodoby-pronajem',
  nadpis: 'Krátkodobý prenájom a Airbnb v Česku: čo všetko musíš splniť',
  perex: 'Prečo sa krátkodobý prenájom zdaňuje inak než klasický nájom, čo znamená poplatok z pobytu, kedy sa z teba stane identifikovaná osoba pre DPH a akú evidenciu musíš viesť.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 10,
  sekce: [
    { id: 'rozdil', nadpis: 'Nájom, alebo ubytovacia služba' },
    { id: 'zivnost', nadpis: 'Živnostenské oprávnenie' },
    { id: 'dane', nadpis: 'Dane a poistné' },
    { id: 'dph', nadpis: 'DPH a identifikovaná osoba' },
    { id: 'poplatek', nadpis: 'Poplatok z pobytu' },
    { id: 'evidence', nadpis: 'Evidencia hostí a cudzinci' },
    { id: 'dum', nadpis: 'Spoločenstvo vlastníkov a susedia' },
    { id: 'vyplati', nadpis: 'Oplatí sa to v porovnaní s dlhodobým nájmom?' },
  ],
  faq: [
    {
      otazka: 'Môžem príjmy z Airbnb zdaniť podľa § 9 ako nájom?',
      odpoved: 'Spravidla nie. Len čo k ubytovaniu poskytuješ služby typu upratovania, výmeny posteľnej bielizne alebo odovzdávania kľúčov hosťom, ide o ubytovaciu službu podľa § 7, teda o príjem zo samostatnej činnosti so všetkým, čo k tomu patrí.',
    },
    {
      otazka: 'Koľko je poplatok z pobytu?',
      odpoved: 'Horná hranica sadzby je 50 Kč za osobu a začatý deň pobytu, okrem dňa príchodu. Konkrétnu sadzbu si stanoví obec vyhláškou, takže v každom meste môže byť iná — a poplatok nie je tvoj príjem, len ho vyberáš a odvádzaš.',
    },
    {
      otazka: 'Musím byť platiteľ DPH?',
      odpoved: 'Platiteľom sa stávaš až po prekročení obratu. Identifikovanou osobou sa však staneš prakticky hneď, len čo prijmeš službu zo zahraničia — napríklad províziu od Airbnb alebo Booking.com. Potom podávaš daňové priznanie k DPH z prijatých služieb, hoci nie si platiteľ.',
    },
    {
      otazka: 'Musím hlásiť hostí cudzineckej polícii?',
      odpoved: 'Ubytovateľ vedie domovú knihu a cudzincov hlási cudzineckej polícii v stanovenej lehote. Platformy to za teba neurobia.',
    },
    {
      otazka: 'Môže mi spoločenstvo vlastníkov krátkodobý prenájom zakázať?',
      odpoved: 'Samo osebe ho zakázať nemôže, ale môže prijať pravidlá na užívanie spoločných častí a vymáhať náhradu zvýšených nákladov. Spory o krátkodobé prenájmy v bytových domoch sú časté — pozri sa do stanov skôr, než začneš.',
    },
  ],
  zdroje: ['§ 7 českého zákona o daniach z príjmov', 'zákon č. 565/1990 Sb. o miestnych poplatkoch', 'zákon č. 326/1999 Sb. o pobyte cudzincov'],
}

export default function KratkodobyPronajem() {
  return (
    <>
      <Perex>
        Krátkodobý prenájom vyzerá ako prenájom, ale právne aj daňovo je to niečo iné — ubytovacia
        služba (ubytovací služba). Rozdiel sa prejaví v živnostenskom registri, v daňovom priznaní,
        pri DPH aj v tom, čo musíš hlásiť obci a polícii.
      </Perex>

      <Shrnuti>
        <li>Krátkodobé ubytovanie sa zdaňuje podľa § 7 ako samostatná činnosť, nie podľa § 9 ako nájom.</li>
        <li>Platí sa z neho sociálne aj zdravotné poistenie, na rozdiel od klasického nájmu.</li>
        <li>Poplatok z pobytu vyberáš od hostí a odvádzaš obci — horná sadzba je 50 Kč za osobu a noc.</li>
        <li>Provízia od zahraničnej platformy z teba urobí identifikovanú osobu pre DPH.</li>
        <li>Vedieš domovú knihu a cudzincov hlásiš cudzineckej polícii.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="rozdil">Nájom, alebo ubytovacia služba</H2>
      <P>
        Rozhoduje účel a to, čo okolo bývania poskytuješ. Nájom je o uspokojení bytovej potreby —
        človek tam býva. Ubytovacia služba je prechodné ubytovanie so službami.
      </P>
      <Tabulka
        hlavicka={['', 'Nájom bytu', 'Ubytovacia služba']}
        radky={[
          ['Účel', 'bývanie', 'prechodné ubytovanie'],
          ['Doba', 'mesiace a roky', 'dni a týždne'],
          ['Služby', 'len energie a prevádzka domu', 'upratovanie, bielizeň, odovzdanie kľúčov, recepcia'],
          ['Zdaňuje sa podľa', '§ 9', '§ 7'],
          ['Poistné', 'neplatí sa', 'sociálne aj zdravotné'],
          ['Živnosť', 'nie je potrebná', 'je potrebná'],
        ]}
      />

      <H2 id="zivnost">Živnostenské oprávnenie</H2>
      <P>
        Na ubytovacie služby potrebuješ živnostenské oprávnenie. Ohlasuje sa na živnostenskom úrade
        a je to voľná živnosť, takže nepotrebuješ odbornú spôsobilosť — ale potrebuješ ju mať
        skôr, než začneš hostiť.
      </P>

      <H2 id="dane">Dane a poistné</H2>
      <P>
        Príjem z ubytovacej služby je príjmom zo samostatnej činnosti podľa <Zakon>§ 7</Zakon>.
        To znamená:
      </P>
      <Seznam>
        <Polozka>daň z príjmov zo zisku, s možnosťou paušálnych výdavkov podľa druhu živnosti,</Polozka>
        <Polozka><strong>sociálne a zdravotné poistenie</strong>, ktoré sa pri nájme podľa § 9 neplatí,</Polozka>
        <Polozka>prehľady pre správu sociálneho zabezpečenia (ČSSZ) a zdravotnú poisťovňu,</Polozka>
        <Polozka>v niektorých prípadoch aj možnosť paušálnej dane, ak splníš podmienky.</Polozka>
      </Seznam>
      <P>
        Práve poistné býva to, čo výnos z krátkodobého prenájmu vyrovná s dlhodobým nájmom viac,
        než ľudia čakajú. Porovnanie daňových režimov pri klasickom nájme rozoberám
        v článku <OdkazClanek slug="dane-z-pronajmu">o dani z prenájmu</OdkazClanek>.
      </P>

      <H2 id="dph">DPH a identifikovaná osoba</H2>
      <P>
        Platiteľom DPH sa stávaš až po prekročení obratu. Oveľa skôr sa však staneš
        <strong> identifikovanou osobou</strong> (identifikovaná osoba) — stačí prijať službu od osoby
        povinnej k dani so sídlom v inom štáte. Provízia Airbnb alebo Booking.com presne takou službou je.
      </P>
      <Ramecek druh="pozor">
        <p>
          Identifikovaná osoba nie je platiteľ: z vlastného ubytovania DPH neodvádza a nemá nárok
          na odpočet. Musí sa však registrovať a z prijatých zahraničných služieb daň priznať
          a odviesť. Na toto sa najčastejšie zabúda a daň sa potom dorubuje spätne.
        </p>
      </Ramecek>
      <P>
        Platformy navyše v rámci európskych pravidiel hlásia údaje o ubytovateľoch daňovej správe.
        Počítaj s tým, že príjem z platformy je viditeľný.
      </P>

      <H2 id="poplatek">Poplatok z pobytu</H2>
      <P>
        Poplatok z pobytu platí hosť, ty ho len vyberáš a odvádzaš obci. Horná hranica sadzby je
        <strong> 50 Kč za osobu a každý začatý deň pobytu</strong> s výnimkou dňa príchodu;
        konkrétnu výšku určuje obec vyhláškou a môže byť nižšia.
      </P>
      <Seznam>
        <Polozka>vedieš evidenčnú knihu podľa obecnej vyhlášky,</Polozka>
        <Polozka>poplatok odvádzaš v lehotách, ktoré vyhláška stanoví,</Polozka>
        <Polozka>poplatok <strong>nie je tvoj príjem</strong> — do daňového priznania nepatrí.</Polozka>
      </Seznam>
      <P>
        Niektoré skupiny hostí sú od poplatku oslobodené. Vo vyhláške svojej obce si to over, sadzby
        aj oslobodenia sa líšia mesto od mesta.
      </P>

      <H2 id="evidence">Evidencia hostí a cudzinci</H2>
      <Seznam>
        <Polozka><strong>Domová kniha</strong> — meno, dátum narodenia, doklad, doba pobytu, adresa.</Polozka>
        <Polozka><strong>Hlásenie cudzincov</strong> cudzineckej polícii v stanovenej lehote od ubytovania.</Polozka>
        <Polozka><strong>Uchovávanie záznamov</strong> počas doby, ktorú predpisujú predpisy.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Platforma za teba nehlási nič. Kontroly pri krátkodobých prenájmoch bývajú zamerané práve
          na evidenciu hostí a na poplatok z pobytu, pretože sa to ľahko overuje oproti verejnému
          kalendáru obsadenosti.
        </p>
      </Ramecek>

      <H2 id="dum">Spoločenstvo vlastníkov a susedia</H2>
      <P>
        Krátkodobý prenájom zaťažuje spoločné časti domu viac než bežné bývanie. Spoločenstvo
        vlastníkov (SVJ) ti ho samo osebe zakázať nemôže, ale môže prijímať pravidlá užívania spoločných
        častí a požadovať náhradu zvýšených nákladov — a susedia sa môžu brániť proti obťažovaniu
        nad mieru primeranú pomerom.
      </P>
      <P>
        Praktická rada: prečítaj si stanovy a domový poriadok skôr, než kúpiš zámok s kódom.
      </P>

      <H2 id="vyplati">Oplatí sa to v porovnaní s dlhodobým nájmom?</H2>
      <Ramecek druh="priklad">
        <p>
          Byt v centre krajského mesta. <strong>Dlhodobo</strong> 20 000 Kč mesačne, teda
          240 000 Kč ročne, s minimom práce a bez poistného.
        </p>
        <p>
          <strong>Krátkodobo</strong> pri 60 % obsadenosti a 1 800 Kč za noc ide o zhruba
          394 000 Kč hrubého. Odpočítaj províziu platformy, upratovanie medzi hosťami, bielizeň, spotrebný
          materiál, vyššie opotrebenie, poistné a svoj čas — a rozdiel sa obvykle scvrkne na
          desiatky tisíc, nie na dvojnásobok.
        </p>
      </Ramecek>
      <P>
        Krátkodobý prenájom dáva zmysel pri atraktívnej lokalite, kde je obsadenosť naozaj vysoká,
        a pri človeku, ktorý to berie ako podnikanie na plný úväzok. Ako spôsob, ako „trochu viac
        zarobiť“ na byte, to býva nevýhodné.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio vie pri nehnuteľnosti prepnúť režim na krátkodobý prenájom a viesť jednotlivé pobyty —
          príchod, odchod, počet hostí, cenu za noc, upratovanie aj miestny poplatok. Z toho potom vidíš
          tržbu aj obsadenosť a stiahneš si ich jedným exportom, keď bude treba doložiť čísla.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1. 10. 2026" zdroje={META.zdroje} />
    </>
  )
}
