import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'garance-najemneho',
  nadpis: 'Garance nájemného od státu: vyplatí se pronajmout přes kontaktní místo pro bydlení?',
  perex: 'Od roku 2026 platí zákon o podpoře bydlení a s ním bydlení s garancí: pověřený poskytovatel ti ručí za nájemné, služby i škody, když pronajmeš domácnosti v bytové nouzi. Jak to funguje doopravdy, kolik ručení kryje, jaké má háčky a jak začít.',
  tema: 'najemne',
  datum: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'co-to-je', nadpis: 'Co je bydlení s garancí' },
    { id: 'kdo-ruci', nadpis: 'Kdo ti ručí: ne kontaktní místo, ale poskytovatel' },
    { id: 'rozsah', nadpis: 'Co ručení kryje a kolik' },
    { id: 'podminky', nadpis: 'Podmínky: strop nájemného a délka smluv' },
    { id: 'postup', nadpis: 'Postup krok za krokem' },
    { id: 'plusy-minusy', nadpis: 'Plusy a minusy pro malého pronajímatele' },
  ],
  faq: [
    {
      otazka: 'Ručí mi za nájemné přímo stát?',
      odpoved: 'Ne přímo. Ručí ti pověřený poskytovatel, se kterým uzavřeš smlouvu o spolupráci. Může to být obec, poskytovatel sociálních služeb nebo realitní či správcovská firma s pověřením od kraje. Stát poskytovatele financuje příspěvky přes kraj.',
    },
    {
      otazka: 'Kolik ručení pokryje?',
      odpoved: 'Zákon stanoví minimum: celkem nejméně dvojnásobek nejvyššího přípustného nájemného platného při podpisu smlouvy o spolupráci. Víc si můžete s poskytovatelem ujednat. Ručení kryje jen tu část dluhu, kterou nepokryje kauce nebo pojištění.',
    },
    {
      otazka: 'Můžu si za byt říct tržní nájemné?',
      odpoved: 'Jen do nejvyššího přípustného nájemného. To počítá ministerstvo pro místní rozvoj z nabídkových cen nebo cenové mapy nájemného alespoň jednou ročně a zveřejňuje ho na svém webu. V prvním roce nájmu nájemné zvýšit nesmíš a po dobu smlouvy o spolupráci nesmí stoupnout nad strop.',
    },
    {
      otazka: 'Na jak dlouho se zavazuju?',
      odpoved: 'U bydlení s ručením se smlouva o spolupráci uzavírá nejméně na dva roky nebo na dobu neurčitou a nájemní smlouva na dobu určitou nejméně na rok. U podnájemního bydlení pronajímáš byt poskytovateli na dobu určitou nejméně na dva roky.',
    },
    {
      otazka: 'Co když nájemník nezaplatí a já to poskytovateli neohlásím?',
      odpoved: 'Smlouva o spolupráci tě musí zavazovat hlásit prodlení s platbou a stížnosti nejpozději do 15 dnů. Když to nestihneš, ručení se sníží o částku, se kterou byl nájemník v prodlení. Hlídat platby je proto podmínka, ne doporučení.',
    },
    {
      otazka: 'Kde zjistím, kdo v mém okrese bydlení s garancí poskytuje?',
      odpoved: 'Na kontaktním místě pro bydlení, které je od září 2026 na obecním úřadě každé obce s rozšířenou působností, v Praze na úřadech městských částí. Pověření poskytovatelům uděluje krajský úřad, takže informaci má i kraj.',
    },
  ],
  zdroje: [
    'zákon č. 175/2025 Sb., o podpoře bydlení, zejména § 9 a § 41 až § 53',
    'zákon č. 129/2026 Sb., novela zákona o podpoře bydlení (účinná od 1. 9. 2026)',
    'MMR: Krokovník Bydlení s garancí; stránka Zákon o podpoře bydlení na mmr.gov.cz',
    '§ 2295 občanského zákoníku',
  ],
}

export default function GaranceNajemneho() {
  return (
    <>
      <Perex>
        „Stát ti zaručí nájemné.“ Tak se o zákonu o podpoře bydlení psalo od chvíle, kdy vznikl
        jeho první návrh. Pravda je o něco složitější. Garance existuje, ale nedává ji úřad
        a nedostaneš ji za každého nájemníka. Tady je, jak bydlení s garancí funguje od roku 2026,
        co z něj máš a kdy se vyplatí.
      </Perex>

      <Shrnuti>
        <li>Zákon o podpoře bydlení č. 175/2025 Sb. platí od 1. 1. 2026, velká novela č. 129/2026 Sb. od 1. 9. 2026.</li>
        <li>Ručení nedává kontaktní místo, ale pověřený poskytovatel: obec, sociální služba nebo realitní či správcovská firma.</li>
        <li>Ručení kryje nájemné, služby, škody i náhradu za nevyklizený byt, celkem nejméně dvojnásobek nejvyššího přípustného nájemného.</li>
        <li>Platíš za to nižším nájemným (strop), delší vazbou a povinností hlásit dluhy do 15 dnů.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">Co je bydlení s garancí</H2>
      <P>
        Zákon o podpoře bydlení zavádí několik „bytových podpůrných opatření“ pro domácnosti
        v bytové nouzi. Dvě z nich, které ministerstvo pro místní rozvoj souhrnně
        nazývá <strong>bydlení s garancí</strong>, počítají se soukromými byty:
      </P>
      <Tabulka
        hlavicka={['', 'Bydlení s ručením', 'Podnájemní bydlení']}
        radky={[
          ['Komu pronajímáš', 'přímo domácnosti v evidenci', 'poskytovateli, ten byt dá do podnájmu domácnosti'],
          ['Tvoje smlouvy', 'smlouva o spolupráci s poskytovatelem + nájemní smlouva s domácností', 'nájemní smlouva s poskytovatelem'],
          ['Kdo ti platí nájem', 'nájemník přímo, nebo přes poskytovatele (podle dohody)', 'poskytovatel'],
          ['Minimální délka', 'spolupráce 2 roky, nájem na dobu určitou aspoň 1 rok', 'nájem poskytovateli na dobu určitou aspoň 2 roky'],
          ['Jistota pro tebe', 'ručení poskytovatele', 'nájemcem je poskytovatel, ne domácnost'],
        ]}
      />
      <P>
        Nájemníkem není kdokoli. Jde o domácnost, která má v evidenci zapsanou potřebu bytového
        podpůrného opatření. Od září 2026 o zápisu rozhoduje Úřad práce ČR a předchází mu
        poradenství na kontaktním místě pro bydlení. K domácnosti navíc často patří asistence
        v bydlení: sociální pracovník, který s ní dlouhodobě řeší, aby bydlení udržela.
      </P>

      <H2 id="kdo-ruci">Kdo ti ručí: ne kontaktní místo, ale poskytovatel</H2>
      <P>
        Tady se plete nejvíc věcí. <strong>Kontaktní místo pro bydlení</strong> je obecní úřad
        obce s rozšířenou působností (od 1. 9. 2026 všech, v Praze 22 úřadů městských částí). Radí
        komukoli, kdo má s bydlením problém, a koordinuje podpůrná opatření. Byty ale samo
        neprovozuje a nájemné ti negarantuje.
      </P>
      <P>
        Ručí ti <strong>poskytovatel</strong>, tedy osoba s pověřením od krajského úřadu. Podle
        zákona to může být registrovaný poskytovatel sociálních služeb, realitní nebo správcovská
        firma s aspoň tříletou praxí v oboru, obec, městská část nebo kraj. Pověření s větším
        rozsahem (od 11 bytů) mají obce a kraje a zkušení poskytovatelé.
      </P>
      <P>
        Poskytovatel na to dostává od kraje <strong>příspěvky</strong> ze státních peněz a z nich
        kryje i výpadky a škody. „Garance od státu“ je tedy garance od poskytovatele, kterou stát
        financuje. Pro tebe z toho plyne praktická věc: ručení je jen tak pevné jako poskytovatel,
        se kterým podepisuješ.
      </P>
      <Ramecek druh="pozor">
        <p>
          Sám se jako soukromý pronajímatel do systému přihlásit nemůžeš. Byt do evidence bytů
          zapisuje poskytovatel, s tvým písemným souhlasem. Bez poskytovatele v tvém okrese žádná
          garance není.
        </p>
      </Ramecek>

      <H2 id="rozsah">Co ručení kryje a kolik</H2>
      <P>
        Smlouva o spolupráci zavazuje poskytovatele uhradit ti dluhy podporované osoby
        (<Zakon>§ 42 zákona o podpoře bydlení</Zakon>):
      </P>
      <Seznam>
        <Polozka><strong>nájemné,</strong></Polozka>
        <Polozka><strong>náklady na služby</strong> (zálohy, nedoplatek z vyúčtování),</Polozka>
        <Polozka>
          <strong>náhradu podle § 2295 občanského zákoníku</strong>, tedy částku ve výši nájemného
          za dobu, kdy nájemník po skončení nájmu byt neodevzdal,
        </Polozka>
        <Polozka><strong>škodu na bytě nebo jeho vybavení.</strong></Polozka>
      </Seznam>
      <H3>Výše ručení</H3>
      <P>
        Zákon určuje jen minimum: v souhrnu <strong>nejméně dvojnásobek nejvyššího přípustného
        nájemného</strong> platného ke dni uzavření smlouvy o spolupráci. Víc si s poskytovatelem
        sjednat můžeš, záleží na jeho podmínkách. Ručení se navíc vztahuje jen na tu část dluhu,
        kterou nepokryje <OdkazClanek slug="jistota-kauce">kauce</OdkazClanek> nebo pojištění.
        Poskytovatel ručí i za dluhy vzniklé za trvání smlouvy, když už skončila.
      </P>
      <Ramecek druh="priklad">
        <p>
          Byt 50 m² v okrese, kde nejvyšší přípustné nájemné vychází na 260 Kč/m² (číslo je jen
          ilustrační, skutečné zveřejňuje MMR). Strop nájemného je 13 000 Kč. Zákonné minimum
          ručení je 26 000 Kč. Nájemník přestane platit, dluh za tři měsíce je 39 000 Kč a máš
          kauci 26 000 Kč. Nejprve se započte kauce, zbylých 13 000 Kč uhradí poskytovatel.
        </p>
      </Ramecek>
      <H3>Pozor na 15 dnů</H3>
      <P>
        Když nájemník platí přímo tobě, smlouva o spolupráci tě musí zavazovat oznámit
        poskytovateli každé prodlení s platbou a každou stížnost <strong>nejpozději do 15
        dnů</strong> (<Zakon>§ 43</Zakon>). Když to nestihneš, ručení se sníží o částku, se kterou
        byl nájemník v prodlení. Do 15 dnů musíš hlásit i změnu výše nájemného. Kdo platby
        kontroluje jednou za čtvrt roku, o část garance přijde.
      </P>

      <H2 id="podminky">Podmínky: strop nájemného a délka smluv</H2>
      <H3>Nejvyšší přípustné nájemné</H3>
      <P>
        Nájemné nesmí při podpisu smlouvy přesáhnout <strong>nejvyšší přípustné nájemné</strong>{' '}
        (<Zakon>§ 9</Zakon>). Spočítá se jako podlahová plocha bytu krát údaj o výši nájemného,
        který ministerstvo pro místní rozvoj určuje aspoň jednou ročně z nabídkových cen nájmů
        nebo z cenové mapy nájemného ministerstva financí. Údaje jsou pro jednotlivé obvody obcí
        s rozšířenou působností a velikostní kategorie bytů, Praha má jeden údaj. Zveřejňuje je
        MMR na svém webu.
      </P>
      <P>
        Strop se má blížit místně obvyklému nájemnému. U bytu, který je na trhu nadprůměrný, ale
        dostaneš méně, než bys dostal volně. Porovnej si to s tím, co ukazuje
        článek o <OdkazClanek slug="vyse-najemneho">výši nájemného</OdkazClanek>.
      </P>
      <H3>Zvyšování nájemného</H3>
      <Seznam>
        <Polozka>v <strong>prvním roce nájmu</strong> nájemné zvýšit nesmíš,</Polozka>
        <Polozka>po celou dobu smlouvy o spolupráci nesmí nájemné stoupnout nad nejvyšší přípustné nájemné,</Polozka>
        <Polozka>
          jinak platí běžná pravidla <OdkazClanek slug="zvyseni-najmu">zvyšování nájmu</OdkazClanek> podle
          občanského zákoníku.
        </Polozka>
      </Seznam>
      <H3>Byt a délka smluv</H3>
      <Seznam>
        <Polozka>byt musí splňovat základní funkční standardy a projít kontrolou na místě,</Polozka>
        <Polozka>nesmíš dlužit na fondu oprav a službách vůči SVJ nebo správci domu,</Polozka>
        <Polozka>umístění bytu nesmí prohlubovat sociální vyloučení v lokalitě,</Polozka>
        <Polozka>
          smlouva o spolupráci nejméně na 2 roky nebo na dobu neurčitou, nájem
          na <OdkazHeslo slug="doba-urcita">dobu určitou</OdkazHeslo> nejméně na 1 rok,
        </Polozka>
        <Polozka>u podnájemního bydlení nájem poskytovateli na dobu určitou nejméně na 2 roky.</Polozka>
      </Seznam>

      <H2 id="postup">Postup krok za krokem</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Zjisti, kdo ve tvém okrese bydlení s garancí poskytuje.</strong> Zeptej se na
          kontaktním místě pro bydlení na úřadě obce s rozšířenou působností nebo na krajském
          úřadě, který pověření uděluje.
        </Polozka>
        <Polozka>
          <strong>Domluv si podmínky.</strong> Bydlení s ručením, nebo podnájemní bydlení? Jaká výše
          ručení, kdo zajišťuje opravy, platí nájemník přímo tobě, nebo přes poskytovatele? To
          všechno má smlouva o spolupráci upravit.
        </Polozka>
        <Polozka>
          <strong>Zápis bytu do evidence.</strong> Podává ho poskytovatel s tvým písemným souhlasem,
          fotkami a údaji o bytě. Doložíš bezdlužnost vůči SVJ. Následuje kontrola podkladů a bytu
          na místě. Byt v tu chvíli nemusí být prázdný.
        </Polozka>
        <Polozka>
          <strong>Výběr domácnosti.</strong> Poskytovatel ti bezplatně zprostředkuje nájemníka
          z evidence, ve spolupráci s kontaktním místem a asistencí.
        </Polozka>
        <Polozka>
          <strong>Podpis smluv.</strong> Smlouva o spolupráci s poskytovatelem a nájemní smlouva
          s domácností, nebo u podnájemního bydlení nájemní smlouva s poskytovatelem. Projdi si
          i běžné náležitosti <OdkazClanek slug="najemni-smlouva">nájemní smlouvy</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Nájem běží.</strong> Hlídáš platby a do 15 dnů hlásíš prodlení i stížnosti.
          Poskytovatel tě do 15 dnů informuje o problémech, o kterých se dozví jinak, a o vyřízení
          stížností do 5 pracovních dnů.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Systém je nový. Poskytovatelé žádají o pověření od ledna 2026 a ministerstvo samo počítalo
          s tím, že první domácnosti se do bytů nastěhují nejdřív v září 2026. V řadě okresů proto
          poskytovatel teprve začíná, nebo ještě není. Konkrétní podmínky, které se od zákona
          liší podle poskytovatele, si nech potvrdit písemně.
        </p>
      </Ramecek>

      <H2 id="plusy-minusy">Plusy a minusy pro malého pronajímatele</H2>
      <Tabulka
        hlavicka={['Co získáš', 'Co za to dáš']}
        radky={[
          ['ručení za nájemné, služby, škody a nevyklizený byt', 'nájemné nejvýš do stropu, první rok bez zvýšení'],
          ['nájemníka ti bezplatně najde poskytovatel', 'nájemníka si nevybíráš úplně volně, jde o domácnost v bytové nouzi'],
          ['asistence, která s domácností řeší problémy dřív, než přeroste v dluh', 'vazba aspoň na 1 až 2 roky'],
          ['u podnájemního bydlení jednáš jen s poskytovatelem', 'povinnost hlásit prodlení a stížnosti do 15 dnů, jinak se ručení snižuje'],
          ['stabilní nájem bez hledání nových nájemníků', 'ručení má strop, u velké škody nemusí stačit'],
        ]}
      />
      <H3>Kdy to dává smysl</H3>
      <Seznam>
        <Polozka>byt je spíš průměrný a tržní nájemné se od stropu moc neliší,</Polozka>
        <Polozka>stojí prázdný nebo se v něm často střídají nájemníci,</Polozka>
        <Polozka>chceš stabilní nájem na roky a nevadí ti spolupráce se sociálním pracovníkem,</Polozka>
        <Polozka>v okrese působí poskytovatel, kterému věříš.</Polozka>
      </Seznam>
      <H3>Kdy spíš ne</H3>
      <Seznam>
        <Polozka>nadstandardní byt, u kterého strop výrazně srazí nájemné,</Polozka>
        <Polozka>byt, který budeš do dvou let potřebovat pro sebe nebo na prodej,</Polozka>
        <Polozka>nemáš kapacitu platby hlídat a dluhy hlásit včas.</Polozka>
      </Seznam>
      <P>
        Ať se rozhodneš jakkoli, základ zůstává stejný: <OdkazClanek slug="provereni-najemnika">prověřit
        nájemníka</OdkazClanek>, mít rozumnou kauci a vědět,
        co dělat, když <OdkazClanek slug="neplatici-najemnik">nájemník neplatí</OdkazClanek>.
        Garance riziko snižuje, ale nepřebírá za tebe správu bytu.
      </P>

      <Ramecek druh="housio">
        <p>
          Lhůta 15 dnů na nahlášení dluhu je přesně místo, kde se garance ztrácí. Housio ti
          u každého nájmu vede předpis plateb a historii dluhu měsíc po měsíci a v placených tarifech tě e-mailem upozorní, když nájem nepřijde. Na nahlášení poskytovateli pak máš čísla po ruce.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
