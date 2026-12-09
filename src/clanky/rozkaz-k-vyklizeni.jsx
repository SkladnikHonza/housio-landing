import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'rozkaz-k-vyklizeni',
  nadpis: 'Rozkaz k vyklizení: jak dostat bývalého nájemníka z bytu za týdny, ne za rok',
  perex: 'Od roku 2026 může soud nařídit vyklizení bytu bez jednání. Kdy to jde, jakou výzvu poslat 14 dní předem, co přiložit k návrhu a co se stane, když nájemník podá odpor.',
  tema: 'problemy',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-to-je', nadpis: 'Co je rozkaz k vyklizení' },
    { id: 'kdy', nadpis: 'Kdy ho můžeš použít a kdy ne' },
    { id: 'vyzva', nadpis: 'Krok 1: výzva k vyklizení' },
    { id: 'navrh', nadpis: 'Krok 2: návrh k soudu' },
    { id: 'lhuta', nadpis: 'Krok 3: 15 dnů pro nájemníka' },
    { id: 'odpor', nadpis: 'Když nájemník podá odpor' },
    { id: 'chyby', nadpis: 'Chyby, kvůli kterým to nevyjde' },
  ],
  faq: [
    {
      otazka: 'Od kdy platí rozkaz k vyklizení?',
      odpoved: 'Od 1. ledna 2026, kdy ho do občanského soudního řádu přinesla novela. Soud ho vydá bez jednání, jen na základě listin, které k návrhu přiložíš.',
    },
    {
      otazka: 'Kolik dní předem musím poslat výzvu k vyklizení?',
      odpoved: 'Písemnou výzvu musíš nájemníkovi poslat nejméně 14 dní před podáním návrhu k soudu, na adresu pro doručování nebo poslední známou adresu. Bez ní soud rozkaz nevydá.',
    },
    {
      otazka: 'Co když nájemník podá odpor?',
      odpoved: 'Odporem se rozkaz celý ruší a soud věc projedná běžně, s ústním jednáním. Odpor nemusí nájemník nijak zdůvodnit. Řízení se tím protáhne, ale soud má na rozhodnutí lhůtu šesti měsíců od zahájení.',
    },
    {
      otazka: 'Můžu rozkaz k vyklizení použít, když nájemník napadl výpověď u soudu?',
      odpoved: 'Ne. Když běží řízení o přezkoumání oprávněnosti výpovědi, rozkaz soud nevydá, protože skončení nájmu je sporné. Musíš počkat na výsledek, nebo podat běžnou žalobu na vyklizení.',
    },
    {
      otazka: 'Vymůžu rozkazem i dlužné nájemné?',
      odpoved: 'Ne, rozkaz řeší jen vyklizení bytu. Dlužné nájemné a náhradu za užívání bytu bez právního důvodu vymáháš zvlášť, typicky žalobou na zaplacení s platebním rozkazem.',
    },
  ],
  zdroje: [
    'zákon č. 99/1963 Sb., občanský soudní řád, ve znění účinném od 1. 1. 2026',
    '§ 2286 a násl. občanského zákoníku',
  ],
}

export default function RozkazKVyklizeni() {
  return (
    <>
      <Perex>
        Nájem skončil, výpovědní doba uběhla a nájemník pořád bydlí. Dřív tě čekala žaloba,
        jednání, odvolání a rok čekání, během kterého jsi platil hypotéku a fond oprav za byt,
        do kterého ses nedostal. Od ledna 2026 existuje zkratka: rozkaz k vyklizení.
      </Perex>

      <Shrnuti>
        <li>Rozkaz k vyklizení vydá soud bez jednání, když nájem prokazatelně skončil.</li>
        <li>Nejméně 14 dní před návrhem musíš nájemníkovi poslat písemnou výzvu k vyklizení.</li>
        <li>Nájemník má 15 dnů od doručení: vystěhovat se, nebo podat odpor.</li>
        <li>Bez odporu je z rozkazu exekuční titul. S odporem se jde k běžnému jednání.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">Co je rozkaz k vyklizení</H2>
      <P>
        Je to obdoba platebního rozkazu, jen místo peněz nařizuje opustit byt. Soud ho vydá jen
        na základě listin, které přiložíš, bez ústního jednání a bez dokazování. Rozkaz se
        doručí nájemníkovi do vlastních rukou a dá mu na výběr: do 15 dnů se vystěhovat, nebo
        ve stejné lhůtě podat odpor.
      </P>
      <Tabulka
        hlavicka={['', 'Běžná žaloba na vyklizení', 'Rozkaz k vyklizení']}
        radky={[
          ['Jednání u soudu', 'ano, často víc', 'ne'],
          ['Dokazování', 'svědci, listiny, výslechy', 'jen přiložené listiny'],
          ['Typická doba do pravomocného rozhodnutí', 'měsíce až rok', 'týdny, pokud nepřijde odpor'],
          ['Co musí předcházet', 'výzva kvůli nákladům řízení', 'písemná výzva nejméně 14 dní předem'],
        ]}
      />

      <H2 id="kdy">Kdy ho můžeš použít a kdy ne</H2>
      <P>Rozkaz je jen pro situaci, kdy <strong>nájem už platně skončil</strong> a bývalý nájemník přesto zůstává:</P>
      <Seznam>
        <Polozka>uplynula doba, na kterou byla smlouva uzavřená, a ty jsi nájemníka vyzval k odchodu,</Polozka>
        <Polozka>skončila výpovědní doba po tvé výpovědi,</Polozka>
        <Polozka>uplynula lhůta po výpovědi bez výpovědní doby kvůli hrubému porušení, například dluhu za tři měsíce,</Polozka>
        <Polozka>nájem skončil dohodou a nájemník termín vystěhování nedodržel.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Rozkaz soud <strong>nevydá</strong>, když je skončení nájmu sporné. Typicky když nájemník
          u soudu napadl oprávněnost výpovědi, nebo když z listin není jasné, že nájem opravdu
          skončil. Proto na bezchybné výpovědi stojí všechno. Náležitosti rozebírám v článku
          o <OdkazClanek slug="vypoved-z-najmu">výpovědi z nájmu</OdkazClanek>.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Pozor na smlouvy na dobu určitou. Když doba uplyne a nájemník bydlí dál tři měsíce,
          aniž bys ho vyzval k odchodu, nájem se sám obnoví. Pak žádný skončený nájem nemáš
          a rozkaz nedostaneš.
        </p>
      </Ramecek>

      <H2 id="vyzva">Krok 1: výzva k vyklizení</H2>
      <P>
        Nejméně <strong>14 dní před podáním návrhu</strong> pošli bývalému nájemníkovi písemnou
        výzvu, aby byt vyklidil. Bez ní soud rozkaz nevydá.
      </P>
      <Seznam>
        <Polozka>Pošli ji na <strong>adresu pro doručování</strong>, kterou ti nájemník sdělil, nebo na poslední známou adresu.</Polozka>
        <Polozka>Doporučeně s dodejkou nebo datovou schránkou. Potřebuješ doklad o odeslání a datum.</Polozka>
        <Polozka>Uveď byt, důvod a datum skončení nájmu, termín vyklizení a předání klíčů.</Polozka>
        <Polozka>Připoj upozornění, že jinak podáš návrh na vydání rozkazu k vyklizení.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          <em>„Nájem bytu č. 12 v domě Dlouhá 8, Ostrava, skončil dne 31. 1. 2027 uplynutím
          výpovědní doby. Vyzývám Vás, abyste byt vyklidil a předal mi klíče nejpozději do
          15. 2. 2027. Pokud tak neučiníte, podám u soudu návrh na vydání rozkazu k vyklizení.“</em>
        </p>
      </Ramecek>

      <H2 id="navrh">Krok 2: návrh k soudu</H2>
      <P>
        Návrh podáváš k <strong>okresnímu soudu podle místa bytu</strong>. Protože soud rozhoduje
        jen z listin, nesmí nic chybět:
      </P>
      <Seznam cislovany>
        <Polozka><strong>Nájemní smlouva</strong> včetně dodatků.</Polozka>
        <Polozka><strong>Doklad o skončení nájmu:</strong> výpověď s dodejkou, dohoda o skončení, nebo smlouva na dobu určitou s výzvou k odchodu.</Polozka>
        <Polozka><strong>Výzva k vyklizení</strong> s dokladem, že odešla nejméně 14 dní před návrhem.</Polozka>
        <Polozka><strong>Výpis z katastru nemovitostí</strong>, který dokládá, že jsi vlastník.</Polozka>
      </Seznam>
      <P>
        Soud může rozkaz vydat i tehdy, když o něj v žalobě na vyklizení výslovně nežádáš, pokud
        listiny stačí. Přesto se vyplatí to v návrhu napsat.
      </P>

      <H2 id="lhuta">Krok 3: 15 dnů pro nájemníka</H2>
      <P>
        Rozkaz se doručuje do vlastních rukou. Od doručení má bývalý nájemník 15 dnů, aby byt
        vyklidil, nebo podal odpor.
      </P>
      <Seznam>
        <Polozka>
          <strong>Vystěhuje se:</strong> převezmi byt s předávacím protokolem a fotkami. Vzor
          najdeš v článku o <OdkazClanek slug="predavaci-protokol">předávacím protokolu</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Nereaguje:</strong> rozkaz nabude právní moci a je exekučním titulem. Podáš návrh
          na exekuci vyklizením a byt vyklidí soudní exekutor.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Ani s pravomocným rozkazem v ruce nevyklízej sám. Výměna zámků nebo vynesení věcí je
          nedovolená svépomoc. Vyklizení provádí exekutor.
        </p>
      </Ramecek>

      <H2 id="odpor">Když nájemník podá odpor</H2>
      <P>
        Odpor nemusí být zdůvodněný a rozkaz tím celý padá. Soud pak věc projedná běžným
        způsobem s ústním jednáním. Novela ale zrychlila i tohle: rozhodnutí ve věci samé má
        přijít do šesti měsíců od zahájení řízení a odročit na žádost účastníků jde jen jednou.
      </P>
      <P>
        Neztratil jsi nic. Listiny, které jsi přiložil, poslouží i v běžném řízení. Proto se
        vyplatí připravit návrh pečlivě od začátku.
      </P>

      <H2 id="chyby">Chyby, kvůli kterým to nevyjde</H2>
      <Seznam>
        <Polozka>výzva odešla později než 14 dní před návrhem, nebo nejde doložit, kdy odešla,</Polozka>
        <Polozka>výpověď nemá poučení o právu podat námitky, a nájem proto neskončil,</Polozka>
        <Polozka>u nájmu na dobu určitou chybí výzva k odchodu a nájem se obnovil,</Polozka>
        <Polozka>chybí výpis z katastru nebo dodatek, který měnil smluvní strany,</Polozka>
        <Polozka>nájemník už u soudu napadl výpověď.</Polozka>
      </Seznam>
      <P>
        Dlužné nájemné rozkaz neřeší. Jak postupovat s dluhem od první upomínky, je v článku
        o <OdkazClanek slug="neplatici-najemnik">neplatícím nájemníkovi</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          K návrhu potřebuješ smlouvu, výpověď a přehled dluhu pohromadě. V Housiu máš u každého
          bytu smlouvu, dokumenty i platby měsíc po měsíci, takže podklady pro soud nehledáš
          v e-mailech, ale stáhneš je na jednom místě.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
