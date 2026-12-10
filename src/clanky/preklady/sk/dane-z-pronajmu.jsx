import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dane-z-pronajmu',
  nadpis: 'Daň z prenájmu bytu v Česku: paušál 30 %, alebo skutočné výdavky?',
  perex: 'Spočítané na konkrétnom byte — kde sa paušál oplatí, kedy vyhrajú odpisy a úroky z hypotéky, aké sú lehoty na priznanie a čo si odkladať celý rok.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 11,
  sekce: [
    { id: 'kdy', nadpis: 'Kedy musíš podať priznanie a dokedy' },
    { id: 'paragraf', nadpis: 'Nájom podľa § 9, nie živnosť' },
    { id: 'pausal', nadpis: 'Paušál 30 % so stropom 600 000 Kč' },
    { id: 'skutecne', nadpis: 'Skutočné výdavky: čo všetko si smieš odpočítať' },
    { id: 'odpisy', nadpis: 'Odpisy — položka, ktorú paušál nikdy nedobehne' },
    { id: 'srovnani', nadpis: 'Porovnanie na jednom byte' },
    { id: 'omyly', nadpis: 'Štyri omyly, ktoré stoja peniaze' },
    { id: 'doklady', nadpis: 'Čo si odkladať celý rok' },
  ],
  faq: [
    {
      otazka: 'Platí sa z nájmu sociálne a zdravotné poistenie?',
      odpoved: 'Nie. Príjmy z nájmu podľa § 9 nevstupujú do vymeriavacích základov pre sociálne ani zdravotné poistenie. Práve preto sa prenajímanie zvyčajne neoplatí viesť ako živnosť — tam by sa poistné platiť muselo.',
    },
    {
      otazka: 'Môžem každý rok striedať paušál a skutočné výdavky?',
      odpoved: 'Spôsob si volíš pre celé zdaňovacie obdobie a v priebehu roka ho nemožno meniť. Medzi rokmi prejsť môžeš, ale prechod má daňové dôsledky — typicky úpravu základu dane. Spočítaj si ho dopredu, ideálne s daňovým poradcom.',
    },
    {
      otazka: 'Ako dlho sa byt odpisuje?',
      odpoved: 'Byt a bytový dom patria do piatej odpisovej skupiny, teda 30 rokov. Pri rovnomernom odpisovaní ide v prvom roku o nižšie percento vstupnej ceny a v ďalších rokoch o stálu sumu.',
    },
    {
      otazka: 'Zdaňuje sa nájomné, ktoré nájomca nezaplatil?',
      odpoved: 'Pri fyzickej osobe s príjmami podľa § 9 sa zdaňuje to, čo ti v danom roku skutočne prišlo. Predpísané, ale nezaplatené nájomné nezdaňuješ. Keď ho nájomca doplatí neskôr, zdaníš ho v roku, keď platba prišla.',
    },
    {
      otazka: 'Potrebujem na prenájom bytu živnostenský list?',
      odpoved: 'Na bežný dlhodobý nájom nie. Akonáhle však k bývaniu pridávaš služby ako upratovanie, výmenu bielizne alebo recepciu — typicky pri krátkodobom prenájme cez platformy — ide o ubytovaciu službu, ktorá živnostenské oprávnenie vyžaduje.',
    },
  ],
  zdroje: ['§ 9 a § 38g českého zákona o daniach z príjmov', 'informácie Finančnej správy (Finanční správa)'],
}

export default function DaneZPronajmu() {
  return (
    <>
      <Perex>
        Príjem z prenájmu bytu sa zdaňuje podľa <Zakon>§ 9 českého zákona o daniach z príjmov</Zakon>. Rozhodnutie,
        ktoré ťa stojí najviac peňazí, je jediné: či uplatníš paušál 30 %, alebo skutočné výdavky.
        Pri byte s hypotékou je rozdiel pokojne desaťtisíce ročne.
      </Perex>

      <Shrnuti>
        <li>Z nájmu podľa § 9 sa neplatí sociálne ani zdravotné poistenie.</li>
        <li>Paušál je 30 % príjmov, najviac 600 000 Kč — teda plne využitý do príjmu 2 milióny ročne.</li>
        <li>Skutočné výdavky takmer vždy vyhrajú, ak máš hypotéku alebo odpisuješ.</li>
        <li>Zdaňuje sa to, čo ti naozaj prišlo, nie čo si predpísal.</li>
        <li>Lehota sú tri mesiace po skončení roka, elektronicky štyri, s poradcom šesť.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Kedy musíš podať priznanie a dokedy</H2>
      <P>
        Dve hranice, podľa ktorých sa to spozná:
      </P>
      <Seznam>
        <Polozka>
          <strong>Máš zamestnanie</strong> a popri ňom príjmy z nájmu nad <strong>20 000 Kč</strong> za
          rok? Priznanie podávaš a zamestnávateľ ti ročné zúčtovanie neurobí.
        </Polozka>
        <Polozka>
          <strong>Nemáš zamestnanie</strong>? Rozhoduje celkový ročný príjem — priznanie sa podáva,
          keď presiahne <strong>50 000 Kč</strong>.
        </Polozka>
      </Seznam>
      <Tabulka
        hlavicka={['Ako podávaš', 'Lehota', 'Pre koho']}
        radky={[
          ['Papierovo', '3 mesiace po skončení roka (spravidla 1. apríla)', 'Kto nemá dátovú schránku'],
          ['Elektronicky', '4 mesiace (spravidla začiatok mája)', 'Dátovou schránkou alebo cez portál'],
          ['Cez daňového poradcu', '6 mesiacov (spravidla 1. júla)', 'Plnú moc treba uplatniť včas'],
        ]}
      />
      <P>
        Keď lehota pripadne na víkend alebo sviatok, posúva sa na najbližší pracovný deň — preto býva
        elektronický termín niekedy 2. a inokedy 4. mája.
      </P>

      <H2 id="paragraf">Nájom podľa § 9, nie živnosť</H2>
      <P>
        Bežný dlhodobý prenájom bytu je príjem z nájmu podľa § 9. Nie je to podnikanie, nepotrebuješ
        živnostenské oprávnenie a neplatíš z neho poistné. Hranica sa posunie vo chvíli, keď
        k bývaniu pridáš služby — upratovanie, výmenu bielizne, recepciu, krátke pobyty hostí. Potom už ide
        o ubytovaciu službu podľa § 7 so všetkým, čo k tomu patrí, ako rozoberám
        v článku <OdkazClanek slug="kratkodoby-pronajem">o krátkodobom prenájme</OdkazClanek>.
      </P>

      <H2 id="pausal">Paušál 30 % so stropom 600 000 Kč</H2>
      <P>
        Od príjmov odpočítaš 30 %, najviac však 600 000 Kč za rok. Strop sa naplno využije pri príjme
        2 milióny korún ročne; nad túto hranicu už paušál nerastie. Nemusíš nič dokladať
        ani odkladať bločky a vedieš len evidenciu príjmov.
      </P>
      <P>
        Paušál dáva zmysel pri byte bez hypotéky, ktorý si zdedil alebo dávno splatil a kde si
        vlani nič neopravoval. Akonáhle však máš odpis alebo úroky, zvyčajne prehráva.
      </P>

      <H2 id="skutecne">Skutočné výdavky: čo všetko si smieš odpočítať</H2>
      <Seznam>
        <Polozka><strong>Odpisy</strong> bytu — najväčšia položka, pozri nižšie.</Polozka>
        <Polozka><strong>Úroky z hypotéky</strong> na kúpu prenajímaného bytu (istinu nie, len úroky).</Polozka>
        <Polozka><strong>Opravy a údržba</strong> — maľovanie, oprava kotla, výmena batérie.</Polozka>
        <Polozka><strong>Poistenie</strong> nehnuteľnosti a zodpovednosti.</Polozka>
        <Polozka><strong>Daň z nehnuteľných vecí</strong> za prenajímaný byt.</Polozka>
        <Polozka><strong>Príspevky do fondu opráv</strong> v rozsahu, v akom ide o náklady na opravy a správu.</Polozka>
        <Polozka><strong>Odmena správcovi</strong>, realitná provízia za sprostredkovanie nájmu, inzercia.</Polozka>
        <Polozka><strong>Poplatky banke</strong> za účet vedený na prenájom, poštovné, cestovné k bytu.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Technické zhodnotenie (technické zhodnocení) nie je oprava.</strong> Nová kuchynská linka, zateplenie alebo
          prestavba kúpeľne sa nedávajú do výdavkov naraz — zvyšujú vstupnú cenu a odpisujú sa.
          Hranicou je 80 000 Kč za zdaňovacie obdobie na jednom majetku.
        </p>
      </Ramecek>
      <P>
        Podrobný rozbor jednotlivých položiek a dokladov je v článku
        o <OdkazClanek slug="vydaje-z-pronajmu">skutočných výdavkoch z prenájmu</OdkazClanek>.
      </P>

      <H2 id="odpisy">Odpisy — položka, ktorú paušál nikdy nedobehne</H2>
      <P>
        Byt patrí do piatej odpisovej skupiny, odpisuje sa teda 30 rokov. Vstupnou cenou je obstarávacia
        cena bytu; hodnota pozemku sa neodpisuje, takže pri rodinnom dome treba cenu rozdeliť.
      </P>
      <Ramecek druh="priklad">
        <p>
          Byt kúpený za 2 400 000 Kč. Pri rovnomernom odpisovaní je ročný odpis v ďalších rokoch
          zhruba <strong>80 000 Kč</strong>. O toľko sa ti každý rok znižuje základ dane bez toho, aby si
          čokoľvek zaplatil — peniaze si vydal pri kúpe.
        </p>
      </Ramecek>
      <P>
        Ak si byt kúpil výrazne skôr, než si ho začal prenajímať, existujú osobitné pravidlá
        na určenie vstupnej ceny. To je presne otázka pre účtovníka — rozdiel v odpise môže byť
        značný a zle určená vstupná cena sa ťahá celých tridsať rokov.
      </P>

      <H2 id="srovnani">Porovnanie na jednom byte</H2>
      <Ramecek druh="priklad">
        <p>
          <strong>Nájomné 20 000 Kč mesačne, teda 240 000 Kč za rok.</strong>
        </p>
        <p>
          <strong>Paušál:</strong> výdavky 72 000 Kč, základ dane 168 000 Kč, daň 15 % =
          <strong> 25 200 Kč</strong>.
        </p>
        <p>
          <strong>Skutočné výdavky:</strong> odpis 80 000 + úroky z hypotéky 48 000 + opravy 25 000
          + poistenie 4 000 + daň z nehnuteľných vecí 1 500 = 158 500 Kč. Základ dane 81 500 Kč,
          daň 15 % = <strong>12 225 Kč</strong>.
        </p>
        <p>
          Rozdiel <strong>12 975 Kč ročne</strong>, teda takmer sedem mesačných nájmov za desať rokov.
        </p>
      </Ramecek>
      <P>
        Sadzba dane je 15 % pre časť základu dane do 36-násobku priemernej mzdy a 23 % nad touto
        hranicou. Pri jednom prenajímanom byte sa k vyššej sadzbe zvyčajne nedostaneš, ak k tomu
        nemáš vysoký príjem zo zamestnania.
      </P>

      <H2 id="omyly">Štyri omyly, ktoré stoja peniaze</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Zálohy na služby nie sú tvoj príjem</strong>, ak ich len vyberáš, platíš z nich
          dodávateľom a na konci roka vyúčtuješ. Príjmom je nájomné.
        </Polozka>
        <Polozka>
          <strong>Zábezpeka (jistota) nie je príjem</strong> — je to vratná záloha. Príjmom sa stane až vo chvíli,
          keď si z nej niečo oprávnene ponecháš.
        </Polozka>
        <Polozka>
          <strong>Nezaplatené nájomné nezdaňuješ.</strong> Zdaňuje sa, čo ti v danom roku skutočne prišlo.
        </Polozka>
        <Polozka>
          <strong>Paušál neznamená žiadnu evidenciu.</strong> Výšku príjmov musíš vedieť doložiť aj tak —
          typicky výpisom z účtu.
        </Polozka>
      </Seznam>

      <H2 id="doklady">Čo si odkladať celý rok</H2>
      <Seznam>
        <Polozka>prehľad prijatých platieb po mesiacoch a po bytoch,</Polozka>
        <Polozka>faktúry za opravy a údržbu s dátumom a dodávateľom,</Polozka>
        <Polozka>ročné vyúčtovanie služieb a vyúčtovanie od spoločenstva vlastníkov (SVJ),</Polozka>
        <Polozka>potvrdenie banky o zaplatených úrokoch,</Polozka>
        <Polozka>poistné zmluvy a doklad o zaplatení dane z nehnuteľných vecí,</Polozka>
        <Polozka>kúpnu zmluvu a doklady k technickému zhodnoteniu kvôli odpisom.</Polozka>
      </Seznam>
      <P>
        Doklady sa uchovávajú dlho — pri platbách súvisiacich s DPH ide o desať rokov od konca
        zdaňovacieho obdobia, v ktorom sa platba uskutočnila. Prakticky to znamená nič nemazať.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio vie stiahnuť jeden zošit so všetkým, čo k nehnuteľnosti za celý čas máš — prijaté
          platby po mesiacoch, výdavky s dodávateľmi a kategóriami, zmluvy, poistenie aj revízie.
          Účtovník tak dostane podklad na priznanie jedným klikom namiesto skladania z e-mailov
          a bankových výpisov. A keďže sa eviduje, čo naozaj prišlo, sedia čísla s tým,
          čo sa má zdaniť.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          Nechceš to počítať ručne? Použi <OdkazKalkulacka slug="dan-z-pronajmu">kalkulačku dane z prenájmu</OdkazKalkulacka> —
          počíta priamo v prehliadači, nič sa nikam neodosiela.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1. 10. 2026" zdroje={META.zdroje} />
    </>
  )
}
