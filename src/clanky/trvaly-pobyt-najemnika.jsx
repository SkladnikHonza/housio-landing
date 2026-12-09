import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'trvaly-pobyt-najemnika',
  nadpis: 'Trvalý pobyt nájemníka: smí ho mít, jak zjistit, kdo je hlášen, a jak ho zrušit',
  perex: 'Nájemník se může k trvalému pobytu přihlásit i bez tvého souhlasu, stačí mu nájemní smlouva. Co to pro tebe znamená, jak zjistit, kdo je na adrese hlášen, a jak trvalý pobyt bývalého nájemníka zrušit, když se odstěhoval a nepřehlásil.',
  tema: 'kdo-bydli',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-znamena', nadpis: 'Co trvalý pobyt znamená a co ne' },
    { id: 'prihlaseni', nadpis: 'Přihlášení: nájemní smlouva stačí' },
    { id: 'kdo-je-hlasen', nadpis: 'Jak zjistit, kdo je na adrese hlášen' },
    { id: 'zruseni', nadpis: 'Zrušení trvalého pobytu po skončení nájmu' },
    { id: 'posta-exekutor', nadpis: 'Pošta a exekutor na adrese bývalého nájemníka' },
    { id: 'smlouva', nadpis: 'Co si ujednat ve smlouvě' },
  ],
  faq: [
    {
      otazka: 'Může se nájemník přihlásit k trvalému pobytu bez souhlasu pronajímatele?',
      odpoved: 'Ano. Na ohlašovně stačí, když předloží doklad o oprávnění byt užívat, typicky nájemní smlouvu. Tvůj souhlas potřebuje jen ten, kdo takový doklad nemá, třeba partner nájemníka, který na smlouvě není.',
    },
    {
      otazka: 'Dává trvalý pobyt nájemníkovi právo v bytě bydlet?',
      odpoved: 'Ne. Zákon o evidenci obyvatel výslovně říká, že z přihlášení k trvalému pobytu nevyplývají žádná práva k objektu ani k jeho vlastníkovi. Jestli smí v bytě bydlet, rozhoduje nájemní smlouva, ne údaj v evidenci obyvatel.',
    },
    {
      otazka: 'Jak zjistím, kdo má v mém bytě trvalý pobyt?',
      odpoved: 'Písemnou žádostí na ohlašovně, tedy na obecním úřadě podle adresy domu. Ohlašovna vlastníkovi objektu sdělí jméno a datum narození občanů ČR hlášených na adrese. Poplatek je 30 Kč za první stránku výpisu a 10 Kč za každou další. Evidence ale vede pobyt k domu, ne ke konkrétnímu bytu.',
    },
    {
      otazka: 'Kolik stojí zrušení trvalého pobytu bývalého nájemníka?',
      odpoved: 'Správní poplatek je 100 Kč za každou osobu uvedenou v návrhu. Návrh podáváš na ohlašovně a musíš doložit, že nájem skončil a že dotyčný byt skutečně neužívá.',
    },
    {
      otazka: 'Může exekutor zabavit moje věci v bytě, kde má dlužník trvalý pobyt?',
      odpoved: 'Exekutor může sepsat movité věci v místě, kde se dlužník zdržuje. Když sepíše tvoje věci, máš 30 dnů od doby, kdy ses o soupisu dozvěděl, na návrh na vyškrtnutí věci ze soupisu. Vlastnictví dokládáš třeba kupní smlouvou nebo fakturou.',
    },
    {
      otazka: 'Můžu nájemníkovi ve smlouvě zakázat přihlásit se k trvalému pobytu?',
      odpoved: 'Účinně ne. Ohlašovna k přihlášení potřebuje jen doklad o oprávnění byt užívat a tím je nájemní smlouva. Rozumnější je ujednat, že se nájemník po skončení nájmu bez odkladu přihlásí jinam.',
    },
  ],
  zdroje: [
    '§ 10 a § 12 zákona č. 133/2000 Sb., o evidenci obyvatel',
    'zákon č. 634/2004 Sb., o správních poplatcích (poplatek za zrušení údaje o místu trvalého pobytu)',
    'Portál veřejné správy: Sdělení údajů na žádost vlastníka objektu; Zrušení údaje o místu trvalého pobytu na návrh',
    '§ 68 zákona č. 120/2001 Sb., exekuční řád',
  ],
}

export default function TrvalyPobytNajemnika() {
  return (
    <>
      <Perex>
        Nájemník se před rokem odstěhoval, ale na adresu bytu mu dál chodí obálky z banky
        a jednou zazvonil exekutor. Trvalý pobyt je jedna z nejvíc nepochopených věcí v nájmu:
        pronajímatelé se ho bojí víc, než je třeba, a přitom ho po skončení nájmu zapomínají
        řešit. Co trvalý pobyt doopravdy znamená, kdo ho smí mít a jak se ho zbavit.
      </Perex>

      <Shrnuti>
        <li>Trvalý pobyt je evidenční údaj. Nájemníkovi nedává žádné právo v bytě zůstat.</li>
        <li>K přihlášení mu stačí nájemní smlouva, tvůj souhlas nepotřebuje.</li>
        <li>Kdo je na adrese hlášen, ti na písemnou žádost sdělí ohlašovna. Evidence je ale vedená k domu, ne k bytu.</li>
        <li>Po skončení nájmu můžeš navrhnout zrušení trvalého pobytu. Poplatek je 100 Kč za osobu.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-znamena">Co trvalý pobyt znamená a co ne</H2>
      <P>
        Trvalý pobyt je adresa, kterou o sobě občan vede v evidenci obyvatel. Úřady na ni
        doručují, podle ní se určuje třeba místně příslušný úřad nebo volební okrsek. Každý může
        mít jen jedno místo trvalého pobytu, a to v budově s číslem popisným nebo evidenčním,
        která je určená k bydlení, ubytování nebo rekreaci.
      </P>
      <P>
        Pro pronajímatele je nejdůležitější jedna věta zákona. <Zakon>§ 10 odst. 2</Zakon> zákona
        o evidenci obyvatel říká, že z přihlášení k trvalému pobytu <strong>nevyplývají žádná práva
        k objektu ani k jeho vlastníkovi</strong>.
      </P>
      <Tabulka
        hlavicka={['Trvalý pobyt nájemníka…', 'Ano, nebo ne']}
        radky={[
          ['dává mu právo v bytě bydlet po skončení nájmu', 'ne, to určuje jen nájemní smlouva'],
          ['brání ti byt prodat nebo znovu pronajmout', 'ne'],
          ['znamená, že ručíš za jeho dluhy', 'ne'],
          ['přitahuje na adresu jeho poštu, úřední obálky a případně exekutora', 'ano'],
          ['zmizí sám, když se nájemník odstěhuje', 'ne, dokud se nepřihlásí jinam nebo ho nezrušíš'],
        ]}
      />
      <P>
        Strach, že nájemník s trvalým pobytem „nepůjde vystěhovat“, je tedy zbytečný. Když nájem
        skončí a nájemník neodchází, řešíš to stejně jako u kohokoli jiného, třeba
        přes <OdkazClanek slug="rozkaz-k-vyklizeni">rozkaz k vyklizení</OdkazClanek>. Trvalý pobyt
        na tom nic nemění.
      </P>

      <H2 id="prihlaseni">Přihlášení: nájemní smlouva stačí</H2>
      <P>
        Kdo se na ohlašovně přihlašuje k trvalému pobytu, musí doložit, že je k bytu oprávněný.
        Možnosti jsou podle <Zakon>§ 10 odst. 6</Zakon> tři:
      </P>
      <Seznam>
        <Polozka><strong>je vlastník</strong>, což si úřad může ověřit v katastru,</Polozka>
        <Polozka>
          <strong>má doklad o oprávnění byt užívat</strong>, u nájemníka je to
          platná <OdkazHeslo slug="najemni-smlouva">nájemní smlouva</OdkazHeslo>,
        </Polozka>
        <Polozka>
          <strong>má souhlas oprávněné osoby</strong>, buď s úředně ověřeným podpisem, nebo
          potvrzený přímo na přihlašovacím tiskopisu před úředníkem.
        </Polozka>
      </Seznam>
      <P>
        Nájemník na smlouvě se tedy přihlásí sám a nemusí se tě ptát. Tvůj souhlas není potřeba.
        Jinak je to u lidí, kteří ve smlouvě nejsou, třeba u partnerky nebo dospělého dítěte
        nájemníka. Ti potřebují souhlas „oprávněné osoby“, a tou je pro tento účel i sám nájemník,
        protože byt oprávněně užívá.
      </P>
      <Ramecek druh="pozor">
        <p>
          Kvůli tomu se může stát, že na adrese tvého bytu je hlášen člověk, o kterém nevíš. Zákon
          sice ukládá ohlašovně, aby vlastníkovi objektu do 15 dnů oznámila změnu v počtu osob
          přihlášených se souhlasem oprávněné osoby. Evidence ale vede pobyt k domu, ne k bytu,
          a kdo v bytovém domě vlastní jen jednotku, se o přihlášení v praxi často nedozví.
        </p>
      </Ramecek>
      <P>
        Kdo všechno smí v bytě s nájemníkem bydlet a kdy ti to musí oznámit, rozebírá
        článek <OdkazClanek slug="clenove-domacnosti">Kdo všechno smí v bytě bydlet</OdkazClanek>.
        Oznamovací povinnost podle občanského zákoníku platí bez ohledu na to, jestli se ten člověk
        přihlásil k trvalému pobytu.
      </P>

      <H2 id="kdo-je-hlasen">Jak zjistit, kdo je na adrese hlášen</H2>
      <P>
        Vlastník objektu může na ohlašovně písemně požádat o sdělení, kdo je na adrese objektu
        hlášen k trvalému pobytu (<Zakon>§ 10 odst. 8</Zakon>). Ohlašovnou je obecní úřad podle
        adresy domu, ve větších městech úřad městské části nebo obvodu.
      </P>
      <Seznam>
        <Polozka><strong>Forma:</strong> volná písemná žádost se jménem, datem narození a adresou žadatele a označením ohlašovny.</Polozka>
        <Polozka><strong>Podání:</strong> osobně, poštou, datovou schránkou nebo e-mailem s uznávaným elektronickým podpisem.</Polozka>
        <Polozka><strong>Doložení vlastnictví:</strong> není potřeba, pokud si ho úřad ověří zdarma v katastru.</Polozka>
        <Polozka><strong>Co dostaneš:</strong> jméno, příjmení a datum narození každého hlášeného občana ČR.</Polozka>
        <Polozka><strong>Poplatek:</strong> 30 Kč za první stránku výpisu, 10 Kč za každou další započatou.</Polozka>
        <Polozka><strong>Doručení:</strong> výpis zasílaný poštou chodí do vlastních rukou.</Polozka>
      </Seznam>
      <H3>Háček: evidence zná dům, ne byt</H3>
      <P>
        Trvalý pobyt se dnes eviduje k adrese domu, ne ke konkrétní bytové jednotce. U rodinného
        domu je to jednoduché. U bytu v činžáku ale výpis ukáže všechny hlášené v celém domě a podle
        ombudsmana, který na problém upozorňoval v lednu 2026, o výpis za bytový dům v praxi smí
        žádat jen zástupce <OdkazHeslo slug="svj">SVJ</OdkazHeslo>. Vlastník jednotky se ke svým
        údajům sám často nedostane.
      </P>
      <P>
        Ministerstvo financí a ministerstvo pro místní rozvoj připravují zavedení samostatné
        evidenční jednotky „byt“ v registru adres, díky které by šel pobyt evidovat ke konkrétnímu
        bytu. Ke konci roku 2026 ale v provozu není a termín známý není. Do té doby je nejlepší
        cesta domluva s výborem SVJ, případně dotaz přímo na ohlašovně, jak u vašeho domu postupují.
      </P>
      <Ramecek druh="pozor">
        <p>
          Výpis obsahuje jen <strong>občany ČR</strong>. Jestli jsou na adrese hlášeni cizinci,
          ohlašovna neví. S tím se obracíš na odbor azylové a migrační politiky ministerstva
          vnitra.
        </p>
      </Ramecek>

      <H2 id="zruseni">Zrušení trvalého pobytu po skončení nájmu</H2>
      <P>
        Trvalý pobyt se „neodhlašuje“. Zanikne tím, že se člověk přihlásí na jinou adresu. Když to
        bývalý nájemník neudělá, zůstane hlášený u tebe klidně roky. Pak můžeš podat návrh na
        zrušení údaje o místu trvalého pobytu podle <Zakon>§ 12 zákona o evidenci obyvatel</Zakon>.
      </P>
      <H3>Musí platit obě podmínky zároveň</H3>
      <Seznam cislovany>
        <Polozka><strong>Užívací právo zaniklo</strong>, tedy nájem skončil (uplynutím doby, výpovědí, dohodou).</Polozka>
        <Polozka><strong>Dotyčný byt skutečně neužívá</strong>, nebydlí tam, nemá tam věci.</Polozka>
      </Seznam>
      <P>
        Návrh může podat vlastník bytu nebo domu. Obě podmínky musíš <strong>doložit ty</strong>,
        ohlašovna je sama nezjišťuje. Rozhoduje ve správním řízení a bývalý nájemník je jeho
        účastníkem.
      </P>
      <H3>Co přiložit</H3>
      <Seznam>
        <Polozka>
          doklad o skončení nájmu: smlouvu na dobu určitou, která uplynula, doručenou
          <OdkazClanek slug="vypoved-z-najmu"> výpověď</OdkazClanek>, nebo dohodu o skončení nájmu,
        </Polozka>
        <Polozka>
          doklad, že byt neužívá: podepsaný <OdkazClanek slug="predavaci-protokol">předávací
          protokol</OdkazClanek> s vrácenými klíči, novou nájemní smlouvu s někým jiným, případně
          čestná prohlášení sousedů nebo nového nájemníka,
        </Polozka>
        <Polozka>doklad o vlastnictví, pokud si ho úřad nemůže zdarma ověřit v katastru,</Polozka>
        <Polozka>správní poplatek <strong>100 Kč za každou osobu</strong> uvedenou v návrhu.</Polozka>
      </Seznam>
      <P>
        Když ohlašovna návrhu vyhoví, přesune člověku trvalý pobyt na adresu sídla ohlašovny
        s označením „adresa úřadu“. Úřední písemnosti si pak vyzvedává tam. Návrh jde podat kdykoli,
        lhůta na to není.
      </P>
      <Ramecek druh="priklad">
        <p>
          Nájem bytu skončil 31. května, nájemník s partnerkou předali klíče a podepsali předávací
          protokol. V září zjistíš, že oba jsou na adrese pořád hlášení. Podáš jeden návrh na obě
          osoby, přiložíš smlouvu na dobu určitou do 31. 5., předávací protokol a novou nájemní
          smlouvu od června. Poplatek zaplatíš 200 Kč.
        </p>
      </Ramecek>

      <H2 id="posta-exekutor">Pošta a exekutor na adrese bývalého nájemníka</H2>
      <P>
        Dokud trvalý pobyt nezrušíš, adresa tvého bytu je pro úřady, banky a věřitele adresou
        toho člověka. Prakticky to znamená:
      </P>
      <Seznam>
        <Polozka>
          <strong>Obálky do schránky.</strong> Cizí poštu neotvírej a nevyhazuj. Vrať ji
          s poznámkou „adresát se odstěhoval“ nebo „adresát neznámý“.
        </Polozka>
        <Polozka>
          <strong>Exekutor.</strong> Movité věci může sepsat tam, kde se dlužník zdržuje, a trvalý
          pobyt je pro něj první stopa. Byt ti nevezme, nábytek a spotřebiče, které patří tobě,
          ale sepsat může.
        </Polozka>
        <Polozka>
          <strong>Obrana:</strong> když exekutor sepíše tvoje věci, podáš u něj návrh na
          vyškrtnutí věci ze soupisu do <strong>30 dnů</strong> ode dne, kdy ses o soupisu dozvěděl
          (<Zakon>§ 68 exekučního řádu</Zakon>). Vlastnictví doložíš fakturami, kupní smlouvou
          nebo soupisem vybavení v předávacím protokolu. Když exekutor nevyhoví, zbývá vylučovací
          žaloba u soudu.
        </Polozka>
      </Seznam>
      <P>
        Nejlepší obrana je přitom rychlá: zrušit trvalý pobyt hned po skončení nájmu a schovávat si
        doklady o tom, co v bytě patří tobě.
      </P>

      <H2 id="smlouva">Co si ujednat ve smlouvě</H2>
      <P>
        Zakázat nájemníkovi přihlášení k trvalému pobytu nemá smysl. Ohlašovna k němu potřebuje jen
        nájemní smlouvu a zákaz ve smlouvě ji nezajímá. Smysl má upravit, co se stane na konci
        nájmu, a mít podklady pro případný návrh na zrušení.
      </P>
      <Ramecek druh="vzor">
        <p>
          „Nájemce je povinen písemně oznámit pronajímateli každou osobu, která se na adrese bytu
          přihlásí k trvalému pobytu. Nejpozději do 30 dnů od skončení nájmu je nájemce povinen
          zajistit změnu místa trvalého pobytu svého i všech osob, které se na adrese bytu přihlásily
          s jeho souhlasem. Pokud tak neučiní, uhradí pronajímateli správní poplatky spojené
          s návrhem na zrušení údaje o místu trvalého pobytu.“
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>Soupis vybavení.</strong> V předávacím protokolu na začátku nájmu
          sepiš vybavení, které patří tobě. Hodí se to i proti exekutorovi.
        </Polozka>
        <Polozka>
          <strong>Kontakt po skončení nájmu.</strong> Nech si od odcházejícího nájemníka novou
          adresu nebo aspoň e-mail. Usnadní to vyúčtování služeb i vrácení
          <OdkazHeslo slug="jistota"> jistoty</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Dohoda o skončení nájmu.</strong> Když nájem končí dohodou, napiš do ní datum
          předání bytu a výslovně, že nájemník ke dni předání byt přestal užívat. Ohlašovna pak
          má obě podmínky na jednom papíře.
        </Polozka>
      </Seznam>
      <P>
        Smluvní pokutu za nepřehlášení zvaž opatrně: smlouva s nájemníkem je spotřebitelská
        a nepřiměřená pokuta neobstojí. Náhrada skutečně zaplacených poplatků je bezpečnější.
      </P>

      <Ramecek druh="housio">
        <p>
          V Housiu máš u každého nájemníka kontakty i trvalou adresu a bývalí nájemníci se po
          skončení nájmu nemažou. Když za rok řešíš zrušení trvalého pobytu nebo dopis od exekutora,
          najdeš u bytu historii nájemníků, smlouvy i dokumenty, které k návrhu potřebuješ.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
