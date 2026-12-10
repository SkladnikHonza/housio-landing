import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'uzaverka-roku-pronajimatele',
  nadpis: 'Uzávěrka roku pronajímatele: co udělat v prosinci a lednu (checklist 2026/2027)',
  perex: 'Odečty měřidel k 31. prosinci, inflace a zvýšení nájemného, daň z nemovitých věcí, podklady pro přiznání a vyúčtování služeb do konce dubna. Všechny termíny přelomu roku na jednom místě.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 7,
  sekce: [
    { id: 'terminy', nadpis: 'Termíny na první půlrok 2027' },
    { id: 'prosinec', nadpis: 'Do 31. prosince' },
    { id: 'leden', nadpis: 'V lednu' },
    { id: 'jaro', nadpis: 'Únor až duben' },
    { id: 'plan', nadpis: 'Naplánuj si rok 2027' },
  ],
  faq: [
    {
      otazka: 'Do kdy musím nájemníkovi doručit vyúčtování služeb za rok 2026?',
      odpoved: 'Nejpozději do čtyř měsíců od konce zúčtovacího období. Když je zúčtovacím obdobím kalendářní rok, je to do 30. dubna 2027. Přeplatek nebo nedoplatek se pak vyrovná do čtyř měsíců od doručení vyúčtování.',
    },
    {
      otazka: 'Kdy se podává daňové přiznání za rok 2026?',
      odpoved: 'Papírově do 1. dubna 2027, elektronicky do 3. května 2027 (1. května je sobota a svátek, 2. května neděle) a s daňovým poradcem do 1. července 2027. Termín si pro jistotu ověř v daňovém kalendáři Finanční správy.',
    },
    {
      otazka: 'Musím každý rok podávat přiznání k dani z nemovitých věcí?',
      odpoved: 'Ne, jen když se něco změnilo, typicky po koupi nebo prodeji bytu. Za rok 2027 je lhůta 1. února 2027, protože 31. leden připadá na neděli. Daň je splatná do 31. května 2027.',
    },
    {
      otazka: 'Kdy můžu zvýšit nájemné o inflaci za rok 2026?',
      odpoved: 'Podle inflační doložky ve smlouvě, jakmile ČSÚ v lednu 2027 zveřejní průměrnou roční míru inflace za rok 2026, a od data, které doložka určuje. Bez doložky platí zákonný postup s návrhem nájemci a stropem 20 % za tři roky.',
    },
  ],
  zdroje: [
    'zákon č. 67/2013 Sb., § 7 a § 8',
    '§ 136 a § 33 zákona č. 280/2009 Sb., daňový řád',
    'zákon č. 338/1992 Sb., o dani z nemovitých věcí',
    '§ 2248 a § 2249 občanského zákoníku',
  ],
}

export default function UzaverkaRokuPronajimatele() {
  return (
    <>
      <Perex>
        Přelom roku je pro pronajímatele nejhustší období. Během čtyř měsíců se potkají odečty,
        inflace, dvě daně a vyúčtování služeb. Nic z toho není složité, jen se to nesmí prošvihnout.
        Tady je všechno v pořadí, v jakém to přijde.
      </Perex>

      <Shrnuti>
        <li>31. 12.: odečty měřidel a uzavřený přehled příjmů a výdajů za rok 2026.</li>
        <li>Leden: inflace za rok 2026, oznámení o zvýšení nájemného, přiznání k dani z nemovitých věcí do 1. 2.</li>
        <li>1. 4. papírově, 3. 5. elektronicky: přiznání k dani z příjmů za rok 2026.</li>
        <li>30. 4.: vyúčtování služeb za rok 2026 doručené nájemníkům.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="terminy">Termíny na první půlrok 2027</H2>
      <Tabulka
        hlavicka={['Termín', 'Co', 'Kdo se to týká']}
        radky={[
          ['31. 12. 2026', 'odečty vodoměrů a měřičů tepla', 'kdo vyúčtovává služby za kalendářní rok'],
          ['polovina ledna', 'ČSÚ zveřejní průměrnou inflaci za rok 2026', 'kdo má inflační doložku'],
          ['1. 2. 2027', 'přiznání k dani z nemovitých věcí', 'jen kdo v roce 2026 koupil, prodal nebo přestavěl'],
          ['1. 4. 2027', 'přiznání k dani z příjmů papírově', 'pronajímatelé nad hranicí pro přiznání'],
          ['30. 4. 2027', 'doručit vyúčtování služeb za rok 2026', 'kdo vybírá zálohy na služby'],
          ['3. 5. 2027', 'přiznání k dani z příjmů elektronicky', 'kdo podává přes datovou schránku nebo portál'],
          ['31. 5. 2027', 'splatnost daně z nemovitých věcí', 'všichni vlastníci'],
          ['1. 7. 2027', 'přiznání s daňovým poradcem', 'kdo podává přes daňového poradce nebo advokáta'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Když konec lhůty padne na víkend nebo svátek, posouvá se na nejbližší pracovní den. Proto
          letos 1. února místo 31. ledna a 3. května místo 1. května. Termíny si pro jistotu ověř
          v daňovém kalendáři Finanční správy.
        </p>
      </Ramecek>

      <H2 id="prosinec">Do 31. prosince</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Odečty měřidel.</strong> Když vyúčtováváš služby za kalendářní rok, odečti
          vodoměry a měřiče tepla k 31. 12. a vyfoť je i s datem. Fotka ušetří spor o každý kubík.
          Víc v hesle <OdkazHeslo slug="odecet-meridel">odečet měřidel</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Zkontroluj platby za celý rok.</strong> Každý měsíc u každého bytu: předpis proti
          tomu, co přišlo. Nedoplatek z března se v dubnu vymáhá snadno, v lednu příštího roku už hůř.
        </Polozka>
        <Polozka>
          <strong>Posbírej doklady o výdajích.</strong> Faktury za opravy, pojištění, fond oprav,
          úroky z hypotéky. Pokud uplatňuješ skutečné výdaje, bez dokladu výdaj nemáš. Co všechno se počítá, je
          v článku o <OdkazClanek slug="vydaje-z-pronajmu">skutečných výdajích</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Drobné opravy.</strong> Roční strop se počítá za kalendářní rok. Od ledna začíná
          nájemníkovi znovu od nuly. Limity od roku 2026 jsou v článku
          o <OdkazClanek slug="drobne-opravy">drobných opravách</OdkazClanek>.
        </Polozka>
      </Seznam>

      <H2 id="leden">V lednu</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Inflace a zvýšení nájemného.</strong> Pokud máš ve smlouvě
          <OdkazHeslo slug="inflacni-dolozka"> inflační doložku</OdkazHeslo>, počkej na průměrnou
          roční míru inflace, kterou ČSÚ zveřejňuje v polovině ledna. Pak nájemníkovi písemně oznam
          novou výši a datum, od kdy platí, přesně podle doložky. Bez doložky platí zákonný postup.
          Obojí rozebírám v článku <OdkazClanek slug="zvyseni-najmu">o zvýšení nájmu</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Daň z nemovitých věcí.</strong> Přiznání podáváš jen při změně, například když
          jsi v roce 2026 koupil byt. Lhůta je 1. 2. 2027. Pokud se nic nezměnilo, nepodáváš nic
          a jen zaplatíš do 31. 5. Obce mohou měnit místní koeficient, takže se částka může
          změnit, i když jsi nic nepodával. Víc v článku
          o <OdkazClanek slug="dan-z-nemovitych-veci">dani z nemovitých věcí</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Zálohy na služby na rok 2027.</strong> Od ledna se mění ceny energií. Když víš,
          že zálohy nebudou stačit, uprav je hned, ne až po vyúčtování. Jak novou zálohu spočítat
          a oznámit, je v článku o <OdkazClanek slug="zalohy-na-sluzby">zálohách na služby</OdkazClanek>.
        </Polozka>
      </Seznam>

      <H2 id="jaro">Únor až duben</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Přiznání k dani z příjmů za rok 2026.</strong> Rozhodni se mezi 30% paušálem
          a skutečnými výdaji, sečti příjmy po bytech a podej přiznání do 1. 4., elektronicky
          do 3. 5. Postup je v článku o <OdkazClanek slug="dane-z-pronajmu">daních
          z pronájmu</OdkazClanek>, co předat účetní, v článku
          o <OdkazClanek slug="podklady-pro-ucetni">podkladech pro účetní</OdkazClanek> a spočítat si to můžeš
          v <OdkazKalkulacka slug="dan-z-pronajmu">kalkulačce daně z pronájmu</OdkazKalkulacka>.
        </Polozka>
        <Polozka>
          <strong>Vyúčtování služeb do 30. 4.</strong> Skutečné náklady proti zálohám, rozpočítané
          podle měřidel. Nájemník má 30 dnů na námitky a přeplatek nebo nedoplatek se vyrovná
          do čtyř měsíců od doručení. Pomůže
          <OdkazKalkulacka slug="vyuctovani-sluzeb"> kalkulačka vyúčtování</OdkazKalkulacka>.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Vyúčtování od SVJ ti často přijde až v březnu nebo dubnu. Nečekej s nájemníky na poslední
          den. Lhůta 30. 4. platí pro tebe, i když ti správce domu poslal podklady pozdě.
        </p>
      </Ramecek>

      <H2 id="plan">Naplánuj si rok 2027</H2>
      <Seznam>
        <Polozka>
          <strong>Revize:</strong> spočítej, které vyprší v roce 2027, a objednej technika aspoň
          dva měsíce dopředu. Přehled je v článku
          o <OdkazClanek slug="povinne-revize">povinných revizích</OdkazClanek>.
        </Polozka>
        <Polozka><strong>Konce smluv na dobu určitou:</strong> u každé si poznač, kdy se rozhodneš o prodloužení. Tři měsíce mlčení po konci znamenají obnovení nájmu.</Polozka>
        <Polozka><strong>Výročí pojištění:</strong> pojistku bytu nebo odpovědnosti obvykle změníš nebo vypovíš k výročí. Co má pronajímatel pojistit, je v článku o <OdkazClanek slug="pojisteni-pronajimaneho-bytu">pojištění pronajímaného bytu</OdkazClanek>.</Polozka>
        <Polozka><strong>Kauce:</strong> zkontroluj, že máš u každé smlouvy zapsanou výši a datum přijetí.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio drží u každého bytu předpisy, platby, výdaje, revize, pojištění a konce smluv.
          Na přelomu roku tak nemusíš nic sbírat: přehled za rok i podklady pro účetní stáhneš
          jedním exportem. Na končící smlouvy a nezaplacený nájem tě Housio upozorní e-mailem.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
