import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'spolecny-najem',
  nadpis: 'Spoločný nájom v Česku: viac ľudí na zmluve a jeden z nich odíde',
  perex: 'Traja študenti na jednej zmluve vyzerajú ako istota — platia jeden za druhého. Kým jeden neodíde a zvyšní dvaja nepovedia, že zaňho platiť nebudú. Čo zákon naozaj hovorí a ako to ošetriť vopred.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'co-to-je', nadpis: 'Čo znamená spoločný nájom' },
    { id: 'dluh', nadpis: 'Kto ti dlhuje, keď jeden nezaplatí' },
    { id: 'odchod', nadpis: 'Jeden z nájomcov chce odísť' },
    { id: 'vypoved', nadpis: 'Výpoveď pri spoločnom nájme' },
    { id: 'manzele', nadpis: 'Manželia sú osobitný prípad' },
    { id: 'smlouva', nadpis: 'Čo si dohodnúť vopred' },
  ],
  faq: [
    {
      otazka: 'Môžem vymáhať celé nájomné od jedného zo spoločných nájomcov?',
      odpoved: 'Len ak ste si solidárny záväzok dohodli v zmluve. Zákon hovorí, že spoloční nájomcovia majú rovnaké práva a povinnosti a že sa primerane použijú ustanovenia o spoločnosti — z toho sa vyvodzuje skôr delený záväzok. Bez výslovnej dohody teda od jedného nájomcu vymôžeš jeho podiel, nie celok.',
    },
    {
      otazka: 'Ako jeden zo spoločných nájomcov vystúpi zo zmluvy?',
      odpoved: 'Dohodou všetkých strán, teda dodatkom, ktorý podpíšeš ty aj všetci nájomcovia. Sám od seba zo spoločného nájmu vystúpiť nemôže — nájom je jeden a vzťahuje sa na všetkých. Jednostranná výpoveď ukončí nájom celý, nie len jeho časť.',
    },
    {
      otazka: 'Môže nový spolubývajúci pristúpiť k zmluve?',
      odpoved: 'Áno. Zákon s tým výslovne počíta: spoločným nájomcom sa stane aj osoba, ktorá so súhlasom strán pristúpi k zmluve. Prakticky to znamená dodatok podpísaný tebou aj všetkými súčasnými nájomcami.',
    },
    {
      otazka: 'Komu vrátim kauciu, keď nájomcovia odchádzajú postupne?',
      odpoved: 'Zábezpeku (jistota) si prijal raz a vraciaš ju raz, na konci nájmu. Komu presne, si dohodni už v zmluve — inak budeš na konci rozhodovať spor medzi ľuďmi, s ktorými nemáš nič spoločné. Najjednoduchšie je určiť jeden účet na vrátenie.',
    },
    {
      otazka: 'Musím dať výpoveď všetkým spoločným nájomcom?',
      odpoved: 'Áno. Nájom je jeden, takže výpoveď musí byť doručená každému z nich. Keď jednému doručená nebude, výpoveď neplatí — a trojmesačná lehota sa počíta znova až po riadnom doručení všetkým.',
    },
    {
      otazka: 'Je spoločný nájom výhodnejší ako jeden nájomca a podnájomníci?',
      odpoved: 'Pre teba spravidla áno: máš zmluvný vzťah s každým, kto v byte býva, a každý z nich ručí za to, čo užíva. Pri jednom nájomcovi s podnájomníkmi máš vzťah len s ním a všetko riešiš cez neho.',
    },
  ],
  zdroje: ['§ 2270 a § 2271 českého Občianskeho zákonníka', '§ 745 a § 2272 českého Občianskeho zákonníka'],
}

export default function SpolecnyNajem() {
  return (
    <>
      <Perex>
        Spoločný nájom (společný nájem) vyzerá ako poistka — keď jeden nezaplatí, doplatia to ostatní. Lenže to
        zo zákona samo od seba neplynie. Musíš si to dohodnúť, a väčšina zmlúv to nerieši.
      </Perex>

      <Shrnuti>
        <li>Spoločný nájom vznikne, keď zmluvu podpíše viac osôb.</li>
        <li>Solidárny záväzok zo zákona neplynie — musí byť v zmluve.</li>
        <li>Odísť môže jeden nájomca len dohodou, nie sám.</li>
        <li>Výpoveď musí dostať každý z nich, inak neplatí.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">Čo znamená spoločný nájom</H2>
      <P>
        Podľa <Zakon>§ 2270</Zakon> českého Občianskeho zákonníka sa spoločnými nájomcami stanú všetci, kto uzavrú nájomnú
        zmluvu s prenajímateľom. To isté platí o tom, kto k zmluve neskôr so súhlasom strán
        pristúpi. <Zakon>§ 2271</Zakon> k tomu dodáva, že spoloční nájomcovia majú rovnaké práva
        a povinnosti a že sa primerane použijú ustanovenia o spoločnosti.
      </P>
      <P>
        Podstatné je, čo z toho <strong>neplynie</strong>: že by ti každý z nich dlhoval celé
        nájomné. Z primeraného použitia pravidiel o spoločnosti sa skôr vyvodzuje, že sa podieľajú
        rovným dielom. Keď teda traja študenti platia 21 000 Kč a jeden prestane posielať svojich
        7 000 Kč, nemáš bez ďalšieho nárok žiadať od zvyšných dvoch, aby to doplatili.
      </P>
      <Ramecek druh="pozor">
        <p>
          Toto je najčastejší omyl pri študentských bytoch. Prenajímateľ si myslí, že má troch dlžníkov
          na celú sumu, a v skutočnosti má troch dlžníkov na tretinu. Opraviť sa to dá jedinou
          vetou v zmluve — pozri poslednú kapitolu.
        </p>
      </Ramecek>

      <H2 id="dluh">Kto ti dlhuje, keď jeden nezaplatí</H2>
      <Tabulka
        hlavicka={['', 'Bez dohody v zmluve', 'So solidárnym záväzkom']}
        radky={[
          ['Od koho vymáhaš', 'od každého jeho podiel', 'od ktoréhokoľvek celú dlžnú sumu'],
          ['Keď jeden zmizne', 'jeho podiel vymáhaš od neho', 'doplatia ostatní, ty neriešiš kto'],
          ['Vyrovnanie medzi nájomcami', 'netýka sa ťa', 'netýka sa ťa'],
          ['Zábezpeka', 'pokrýva dlh všetkých dohromady', 'pokrýva dlh všetkých dohromady'],
        ]}
      />
      <P>
        Praktický rozdiel je obrovský a prejaví sa presne vo chvíli, keď jeden z nájomcov
        prestane byť k zastihnutiu. Postup pri dlhu opisuje
        článok <OdkazClanek slug="neplatici-najemnik">o neplatiacom nájomcovi</OdkazClanek> —
        pri spoločnom nájme len dvakrát skontroluj, komu presne výzvu posielaš.
      </P>

      <H2 id="odchod">Jeden z nájomcov chce odísť</H2>
      <P>
        Toto rieši pri spolubývaní skoro každý. A zákon na to odpoveď nemá — nájom je jeden
        a nedá sa z neho „odhlásiť“.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Dohoda všetkých strán.</strong> Jediná čistá cesta. Dodatok, v ktorom odchádzajúci
          nájomca zo zmluvy vystupuje a zvyšní v nájme pokračujú, podpísaný tebou aj všetkými.
          Čo má dodatok obsahovať, rozoberá <OdkazClanek slug="dodatek-ke-smlouve">článok o dodatkoch</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Pristúpenie náhradníka.</strong> Nový spolubývajúci sa stane spoločným nájomcom,
          ak sa všetci dohodnú. Je to ten istý dodatok, len o jeden podpis dlhší. Pozor na to,
          že nového nájomcu si máš <OdkazClanek slug="provereni-najemnika">preveriť</OdkazClanek> rovnako
          ako toho prvého — toto nie je formalita.
        </Polozka>
        <Polozka>
          <strong>Nič nepodpíšeš.</strong> Potom odchádzajúci nájomca zostáva nájomcom so všetkým, čo k tomu patrí:
          ďalej mu beží povinnosť platiť a ďalej má právo byt užívať. To býva nepríjemné pre všetkých
          a obvykle to skončí výpoveďou celého nájmu.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Traja nájomcovia, zmluva na dva roky. Po roku jeden odchádza na Erasmus a chce zo zmluvy von.
          Správne: dodatok, kde on vystupuje, nastupuje štvrtý, a všetci štyria plus ty ho
          podpíšete. Zle: odchádzajúci ti pošle e-mail „od septembra tam už nebývam“. Tým sa
          nestane nič — stále je nájomca a stále mu bežia povinnosti zo zmluvy.
        </p>
      </Ramecek>

      <H2 id="vypoved">Výpoveď pri spoločnom nájme</H2>
      <P>
        Nájom je jeden, takže výpoveď sa týka všetkých. Z toho plynú dve veci, na ktorých padajú
        výpovede na súde:
      </P>
      <Seznam>
        <Polozka>
          <strong>Doručiť musíš každému.</strong> Nestačí hodiť jednu obálku do schránky bytu.
          Každý spoločný nájomca musí výpoveď dostať — a ty to musíš vedieť doložiť.
          Ak nedoručíš jednému, výpoveď nevyvolá účinky vôbec.
        </Polozka>
        <Polozka>
          <strong>Výzva na nápravu tiež každému.</strong> Pri výpovedi pre porušenie povinnosti
          je predchádzajúca písomná výzva podmienkou. Platí pre ňu to isté.
          Podrobnosti v článku <OdkazClanek slug="vypoved-z-najmu">o výpovedi z nájmu</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Výpovedná lehota je aj tu tri mesiace a beží od prvého dňa mesiaca nasledujúceho po doručení
        — po doručení <strong>poslednému</strong> z nájomcov.
      </P>

      <H2 id="manzele">Manželia sú osobitný prípad</H2>
      <P>
        Pri manželoch sa spoločný nájom rieši inde. Ak uzavrie nájomnú zmluvu jeden z manželov počas
        trvania manželstva, vzniká podľa <Zakon>§ 745</Zakon> spoločné nájomné právo obom —
        aj keď je na zmluve podpísaný len jeden.
      </P>
      <P>
        Pre teba to znamená, že druhý manžel je nájomcom, aj keď si ho nikdy nevidel: výpoveď
        aj výzvy musíš doručiť obom. Manželia si môžu dohodnúť niečo iné, ale takú dohodu musíš mať
        doloženú, inak počítaj s tým, že nájomcovia sú dvaja.
      </P>

      <H2 id="smlouva">Čo si dohodnúť vopred</H2>
      <P>
        Spoločný nájom je pre teba lepší ako jeden nájomca s podnájomníkmi — máš vzťah s každým,
        kto v byte býva. Stojí a padá však na troch vetách v zmluve.
      </P>
      <Ramecek druh="vzor">
        <p>
          „Nájomcovia sú zaviazaní spoločne a nerozdielne; prenajímateľ je oprávnený požadovať splnenie
          celého dlhu od ktoréhokoľvek z nich. Zmena v osobách nájomcov, vrátane pristúpenia ďalšieho
          nájomcu a vystúpenia niektorého z nich, je možná iba písomným dodatkom podpísaným všetkými
          zmluvnými stranami. Zábezpeka bude po skončení nájmu vrátená na účet č. … bez ohľadu na to,
          kto ju zložil.“
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>Solidárny záväzok</strong> je tá najdôležitejšia. Bez nej vymáhaš od každého len
          jeho podiel.
        </Polozka>
        <Polozka>
          <strong>Zmena len dodatkom</strong> ti dá páku, aby si nového spolubývajúceho mohol preveriť
          skôr, než sa stane nájomcom.
        </Polozka>
        <Polozka>
          <strong>Jeden účet na vrátenie zábezpeky.</strong> Inak na konci nájmu rozhodneš spor,
          do ktorého ti nič nie je. Ako sa zábezpeka vracia a čo sa z nej smie strhnúť, rozoberá
          článok <OdkazClanek slug="jistota-kauce">o zábezpeke</OdkazClanek>; úrok, ktorý k nej
          na konci nájmu pribudne, vypočíta <OdkazKalkulacka slug="urok-z-kauce">kalkulačka
          úroku z kaucie</OdkazKalkulacka>.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          V Housiu vedieš pri jednej zmluve všetkých nájomcov aj ich kontakty, takže pri výzve alebo
          výpovedi vieš, komu všetkému sa doručuje. Platby aj zábezpeka zostávajú pri zmluve, nie pri jednom
          človeku — a keď sa zostava spolubývajúcich zmení, história zostáva dohľadateľná.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7. 10. 2026" zdroje={META.zdroje} />
    </>
  )
}
