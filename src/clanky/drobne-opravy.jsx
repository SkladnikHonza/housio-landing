import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'drobne-opravy',
  nadpis: 'Drobné opravy v nájmu od roku 2026: nové limity a co platí nájemník',
  perex: 'Od ledna 2026 platí nájemník drobné opravy do 1 500 Kč a ročně nejvýš 150 Kč za metr čtvereční bytu. Co se za drobnou opravu počítá, jak hlídat roční strop a kdy už platíš ty.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'zmena', nadpis: 'Co se od 1. 1. 2026 změnilo' },
    { id: 'udrzba', nadpis: 'Běžná údržba: vždy nájemník' },
    { id: 'vycet', nadpis: 'Drobné opravy podle výčtu' },
    { id: 'castka', nadpis: 'Drobné opravy podle částky' },
    { id: 'strop', nadpis: 'Roční strop a jak ho počítat' },
    { id: 'smlouva', nadpis: 'Co s tím ve smlouvě' },
    { id: 'pronajimatel', nadpis: 'Co zůstává na tobě' },
  ],
  faq: [
    {
      otazka: 'Kolik je od roku 2026 limit drobné opravy?',
      odpoved: 'Oprava, kterou nařízení výslovně nevyjmenovává, je drobná, když náklad na ni nepřesáhne 1 500 Kč. Do roku 2025 to bylo 1 000 Kč. Související opravy téže věci, které na sebe časově navazují, se sčítají.',
    },
    {
      otazka: 'Jaký je roční limit drobných oprav na byt?',
      odpoved: 'Nejvýš 150 Kč za metr čtvereční podlahové plochy za kalendářní rok, dříve 100 Kč. U bytu se 60 m² je to 9 000 Kč ročně. Co je nad strop, už drobnou opravou není a platí to pronajímatel.',
    },
    {
      otazka: 'Platí nájemník i dopravu opraváře?',
      odpoved: 'Ano. Náklady na dopravu se do limitu nezapočítávají a nájemník je platí navíc. Od roku 2026 to nařízení výslovně říká i u ročního stropu.',
    },
    {
      otazka: 'Platí nové limity i pro smlouvy uzavřené před rokem 2026?',
      odpoved: 'Pokud smlouva odkazuje na nařízení vlády, platí nové limity automaticky. Pokud v ní je napsaná pevná částka, třeba „drobné opravy do 1 000 Kč“, je sporné, jestli platí dál ta. Novela přechodná ustanovení nemá, a tak se vyplatí to dodatkem vyjasnit.',
    },
    {
      otazka: 'Kdo platí opravu radiátoru nebo rozvodů topení?',
      odpoved: 'Pronajímatel. Nařízení opravy radiátorů a rozvodů ústředního topení výslovně z drobných oprav vyjímá, takže je nájemník neplatí bez ohledu na částku.',
    },
  ],
  zdroje: [
    '§ 2257 občanského zákoníku',
    'nařízení vlády č. 308/2015 Sb., ve znění nařízení č. 493/2025 Sb. (účinné od 1. 1. 2026)',
  ],
}

export default function DrobneOpravy() {
  return (
    <>
      <Perex>
        Kape baterie, nejde zásuvka, rozbila se klika. Kdo to zaplatí? U nájmu bytu to neřeší
        dohoda u kávy, ale nařízení vlády — a to se od 1. ledna 2026 poprvé po deseti letech
        změnilo. Limity vzrostly o polovinu, a kdo má ve smlouvě napsané staré částky, měl by zbystřit.
      </Perex>

      <Shrnuti>
        <li>Drobnou opravou je od roku 2026 každá oprava do 1 500 Kč a k tomu vyjmenované opravy bez ohledu na cenu.</li>
        <li>Ročně platí nájemník drobné opravy nejvýš do 150 Kč za m² bytu. Co je nad, platíš ty.</li>
        <li>Dopravu opraváře platí nájemník navíc a do limitu se nepočítá.</li>
        <li>Ve smlouvě odkazuj na nařízení v platném znění, ne na pevnou částku.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="zmena">Co se od 1. 1. 2026 změnilo</H2>
      <Tabulka
        hlavicka={['', 'Do konce roku 2025', 'Od 1. 1. 2026']}
        radky={[
          ['Limit jedné opravy', '1 000 Kč', '1 500 Kč'],
          ['Roční strop na byt', '100 Kč/m²', '150 Kč/m²'],
          ['Byt 50 m² — roční strop', '5 000 Kč', '7 500 Kč'],
          ['Doprava opraváře', 'nájemník, mimo limit', 'nájemník, mimo limit (nově výslovně i u stropu)'],
        ]}
      />
      <P>
        Novela má číslo 493/2025 Sb. a mění původní nařízení č. 308/2015 Sb. Výčet drobných oprav
        zůstal stejný. Změnily se jen částky a pár formulací. Přechodná ustanovení novela nemá,
        nové limity tedy platí od ledna pro všechny opravy.
      </P>

      <H2 id="udrzba">Běžná údržba: vždy nájemník</H2>
      <P>
        Než se dostaneš k opravám, pamatuj, že běžnou údržbu platí nájemník vždy a bez limitu.
        Patří sem malování, oprava omítek, tapetování, čištění podlah a obkladů, čištění
        zanesených odpadů až ke svislým rozvodům, kontrola hlásiče kouře včetně výměny baterie
        nebo pravidelné čištění sporáku, digestoře či kotle.
      </P>
      <Ramecek druh="priklad">
        <p>
          Nájemník se stěhuje po čtyřech letech a stěny jsou zašlé. Malování je běžná údržba,
          ale zašlá malba po letech je zároveň <OdkazHeslo slug="bezne-opotrebeni">běžné
          opotřebení</OdkazHeslo>, které z kauce strhnout nemůžeš. Strhnout jde až poškození nad
          běžné užívání: díry po desítkách hmoždinek, čmáranice, plíseň ze zanedbaného větrání.
        </p>
      </Ramecek>

      <H2 id="vycet">Drobné opravy podle výčtu</H2>
      <P>
        Tyhle opravy platí nájemník <strong>bez ohledu na to, kolik stojí</strong>. Musí se ale
        vejít do ročního stropu. Výčet je v § 4 nařízení, zkráceně:
      </P>
      <Seznam>
        <Polozka><strong>Podlahy:</strong> opravy vrchních vrstev a podlahových krytin, výměna prahů a lišt.</Polozka>
        <Polozka><strong>Dveře a okna:</strong> jednotlivé části, kování, kliky, zámky včetně elektronického otevírání, rolety a žaluzie uvnitř bytu.</Polozka>
        <Polozka><strong>Elektro:</strong> vypínače, zásuvky, jističe, zvonky, domácí telefony, datové a TV zásuvky, žárovky a zdroje světla.</Polozka>
        <Polozka><strong>Voda a plyn:</strong> uzavírací ventily a armatury (kromě hlavního uzávěru bytu), sifony, lapače tuku.</Polozka>
        <Polozka><strong>Měřidla:</strong> opravy a ověření bytových vodoměrů a měřičů tepla, hlásičů kouře a termostatů.</Polozka>
        <Polozka><strong>Kuchyň a koupelna:</strong> baterie, sprchy, ohřívače vody, umyvadla, vany, dřezy, splachovače, sporáky, trouby, digestoře, kuchyňská linka a vestavěné skříně.</Polozka>
        <Polozka><strong>Topení v bytě:</strong> kamna, etážové kotle, kouřovody, regulační armatury a termostaty etážového topení.</Polozka>
        <Polozka><strong>Drobné součástky</strong> všech věcí z posledních dvou bodů.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Radiátory a rozvody ústředního topení drobnou opravou nejsou</strong>, ani když
          stojí pár stovek. Platí je vždy pronajímatel, případně SVJ.
        </p>
      </Ramecek>

      <H2 id="castka">Drobné opravy podle částky</H2>
      <P>
        Všechno, co ve výčtu není, je drobná oprava tehdy, když náklad nepřesáhne 1 500 Kč.
        Pozor na dvě pravidla:
      </P>
      <Seznam>
        <Polozka>
          <strong>Související opravy se sčítají.</strong> Když se tatáž věc opravuje víckrát po sobě
          a opravy spolu souvisejí, rozhoduje jejich součet. Nejde tedy rozdělit opravu za 2 400 Kč
          na dvě faktury po 1 200 Kč.
        </Polozka>
        <Polozka>
          <strong>Doprava se nepočítá.</strong> Oprava za 1 400 Kč plus 500 Kč za výjezd je pořád
          drobná oprava. Výjezd zaplatí nájemník navíc.
        </Polozka>
      </Seznam>
      <H3>Příklad</H3>
      <Ramecek druh="priklad">
        <p>
          Myčka v bytě 55 m² přestane čerpat. Myčka ve výčtu § 4 není, rozhoduje tedy částka.
          Výměna čerpadla stojí 1 300 Kč a výjezd 450 Kč. Je to drobná oprava a nájemník zaplatí
          1 750 Kč. Kdyby oprava stála 1 900 Kč, platíš ji celou ty. Nedělí se na 1 500 Kč pro
          nájemníka a zbytek pro tebe.
        </p>
      </Ramecek>

      <H2 id="strop">Roční strop a jak ho počítat</H2>
      <P>
        Součet všech drobných oprav za kalendářní rok nesmí přesáhnout 150 Kč na metr čtvereční
        podlahové plochy. Co je nad strop, už drobnou opravou není a platí to pronajímatel.
      </P>
      <Zakon>
        Do podlahové plochy se počítá byt i prostory, které užívá jen nájemník, třeba sklep.
        Sklepy, které nejsou místností, a balkony, lodžie a terasy se počítají jen polovinou.
      </Zakon>
      <Tabulka
        hlavicka={['Byt', 'Započitatelná plocha', 'Roční strop 2026']}
        radky={[
          ['1+kk, 30 m²', '30 m²', '4 500 Kč'],
          ['2+1, 55 m² + balkon 6 m²', '58 m²', '8 700 Kč'],
          ['3+1, 75 m² + sklep 4 m² (není místnost)', '77 m²', '11 550 Kč'],
        ]}
      />
      <P>
        V praxi se strop překročí málokdy. Když ale nájemník hlásí třetí opravu za rok, vyplatí
        se mít po ruce, kolik už letos zaplatil. Jinak skončíš ve sporu, kde ani jeden nemá čísla.
      </P>

      <H2 id="smlouva">Co s tím ve smlouvě</H2>
      <Seznam>
        <Polozka>
          <strong>Odkazuj na nařízení „v platném znění“.</strong> Limity se pak samy posunou
          s každou novelou a smlouvu nemusíš měnit.
        </Polozka>
        <Polozka>
          <strong>Pevná částka ve staré smlouvě je riziko.</strong> Když máš napsáno „drobné opravy
          do 1 000 Kč“, je sporné, jestli neplatí dál ta. Novela to neřeší. Bezpečnější je
          <OdkazClanek slug="dodatek-ke-smlouve"> dodatek</OdkazClanek> s odkazem na nařízení.
        </Polozka>
        <Polozka>
          <strong>Na nájemníka nepřeneseš víc, než dovoluje zákon.</strong> Ujednání, že nájemník
          platí všechny opravy do 5 000 Kč, je proti němu a nepoužije se.
        </Polozka>
        <Polozka>
          <strong>Ujednej, jak se opravy hlásí.</strong> Nájemník má povinnost oznámit vadu bez
          zbytečného odkladu. Smlouva může říct kam a jak, třeba e-mailem s fotkou.
        </Polozka>
      </Seznam>
      <P>
        Kompletní seznam toho, co do smlouvy patří, je v článku
        o <OdkazClanek slug="najemni-smlouva">nájemní smlouvě</OdkazClanek>.
      </P>

      <H2 id="pronajimatel">Co zůstává na tobě</H2>
      <Seznam>
        <Polozka>opravy nad 1 500 Kč, které nejsou ve výčtu,</Polozka>
        <Polozka>všechno nad roční strop,</Polozka>
        <Polozka>radiátory a rozvody ústředního topení,</Polozka>
        <Polozka>výměny věcí na konci životnosti, třeba starého bojleru nebo lednice,</Polozka>
        <Polozka>
          <OdkazClanek slug="povinne-revize">povinné revize</OdkazClanek> plynu, elektro
          a spalinových cest.
        </Polozka>
      </Seznam>
      <P>
        Opravy, které platíš ty, jsou u pronájmu daňově uznatelný výdaj, pokud uplatňuješ skutečné
        výdaje. Faktury si proto schovávej. Víc v článku
        o <OdkazClanek slug="dane-z-pronajmu">daních z pronájmu</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          V Housiu si ke každému bytu zapisuješ výdaje včetně oprav s fakturou. Na konci roku vidíš,
          co šlo za tebou a co za nájemníkem, a podklady pro přiznání vyjedou jedním exportem.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
