import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zvyseni-najmu',
  nadpis: 'Ako zvýšiť nájomné v Česku v roku 2026: inflačná doložka aj postup podľa zákona',
  perex: 'Kedy stačí oznámenie, kedy potrebuješ súhlas nájomcu, prečo existuje strop dvadsať percent za tri roky a ako dlho celé zvýšenie trvá. Vrátane vzoru návrhu a piatich chýb, ktoré zvýšenie zhodia.',
  tema: 'najemne',
  datum: '2026-10-01',
  minut: 9,
  sekce: [
    { id: 'kdy', nadpis: 'Kedy môžem nájomné vôbec zvýšiť' },
    { id: 'dolozka', nadpis: 'Inflačná doložka: ako ju napísať a ako podľa nej počítať' },
    { id: 'postup', nadpis: 'Postup podľa § 2249 krok za krokom' },
    { id: 'strop', nadpis: 'Strop 20 % za tri roky a pravidlo raz za rok' },
    { id: 'soud', nadpis: 'Keď nájomca nesúhlasí alebo mlčí' },
    { id: 'zalohy', nadpis: 'Zálohy na služby sa menia úplne inak' },
    { id: 'chyby', nadpis: 'Päť chýb, kvôli ktorým zvýšenie neplatí' },
  ],
  faq: [
    {
      otazka: 'Môžem zvýšiť nájomné pri zmluve na dobu určitú?',
      odpoved: 'Áno. Postup podľa § 2249 aj inflačná doložka fungujú rovnako pri nájme na dobu určitú aj neurčitú. Rozdiel je len v tom, že pri krátkej zmluve na rok sa väčšinou oplatí počkať a novú výšku dohodnúť rovno v ďalšej zmluve.',
    },
    {
      otazka: 'Musí nájomca so zvýšením súhlasiť?',
      odpoved: 'Jednostranne mu nájomné zvýšiť nemôžeš. Keď však na písomný návrh do dvoch mesiacov neodpovie súhlasom, máš ďalšie tri mesiace na to, aby si navrhol súdu, aby výšku nájomného určil sám. Súd potom nájomné stanoví do výšky obvyklej v mieste.',
    },
    {
      otazka: 'Ako často môžem nájomné zvyšovať?',
      odpoved: 'Na návrh podaný skôr než rok od posledného zvýšenia sa neprihliada. Prakticky teda raz za dvanásť mesiacov — a vždy len do stropu dvadsať percent za posledné tri roky dokopy.',
    },
    {
      otazka: 'Čo ak nájomca na návrh vôbec nereaguje?',
      odpoved: 'Mlčanie sa berie ako nesúhlas, nie ako súhlas. Po uplynutí dvoch mesiacov ti beží trojmesačná lehota na podanie návrhu na súd. Keď ju necháš uplynúť, musíš začať znova novým návrhom.',
    },
    {
      otazka: 'Platí strop 20 % aj pri inflačnej doložke?',
      odpoved: 'Nie. Strop sa viaže na zákonný postup. Ak máte v zmluve dohodnuté, ako sa nájomné mení, postupuje sa podľa zmluvy a § 2249 sa nepoužije. Preto je dobre napísaná doložka pre prenajímateľa výhodnejšia.',
    },
  ],
  zdroje: ['§ 2249 a § 2250 českého Občianskeho zákonníka', 'nariadenie vlády č. 453/2013 Sb.'],
}

export default function ZvyseniNajmu() {
  return (
    <>
      <Perex>
        Nájomné sa nezvyšuje tým, že nájomcovi napíšeš vyššiu sumu do ďalšieho predpisu. Záleží
        na jedinej veci — či máš v zmluve inflačnú doložku. Keď ju nemáš, platí presný postup
        z českého Občianskeho zákonníka, ktorý má svoje lehoty, strop aj následky, keď ho porušíš.
      </Perex>

      <Shrnuti>
        <li>Inflačná doložka v zmluve vyhráva nad zákonom a nemá strop dvadsať percent.</li>
        <li>Bez doložky potrebuješ písomný návrh, dva mesiace na vyjadrenie a trpezlivosť — nové nájomné platí najskôr od tretieho mesiaca.</li>
        <li>Zvýšenie spolu so zvýšeniami za posledné tri roky nesmie presiahnuť 20 %.</li>
        <li>Nový návrh môžeš podať najskôr rok po tom predchádzajúcom.</li>
        <li>Zálohy na služby s nájomným nesúvisia a menia sa samostatne.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Kedy môžem nájomné vôbec zvýšiť</H2>
      <P>
        Všetko sa odvíja od toho, čo máš v zmluve. Sú tri možnosti a každá vedie inam.
      </P>
      <Tabulka
        hlavicka={['Čo je v zmluve', 'Čo platí', 'Ako dlho to trvá']}
        radky={[
          ['Inflačná doložka', 'Postupuje sa podľa nej, zákonný postup sa nepoužije', 'Oznámenie a hotovo'],
          ['O zvyšovaní nič', 'Platí § 2249 — návrh, lehoty, strop 20 %', 'Najmenej 3 mesiace'],
          ['Zvyšovanie je vylúčené', 'Jednostranne nezvýšiš, len dohodou', 'Podľa dohody'],
        ]}
      />
      <P>
        Pozor na jednu vec, ktorú veľa prenajímateľov prehliadne: dojednanie o zvyšovaní nemusí
        byť nadpísané „inflačná doložka“. Stačí akákoľvek veta o tom, ako sa nájomné v čase mení —
        a už sa postupuje podľa nej.
      </P>

      <H2 id="dolozka">Inflačná doložka: ako ju napísať a ako podľa nej počítať</H2>
      <P>
        Inflačná doložka je najčistejšia cesta. Nájomca dopredu vie, čo ho čaká, ty nemusíš nič
        vyjednávať a neplatí pre teba strop dvadsať percent. Dobre napísaná doložka vždy pomenuje
        štyri veci.
      </P>
      <Seznam>
        <Polozka><strong>Podľa čoho</strong> sa zvyšuje — najčastejšie podľa indexu spotrebiteľských cien, ktorý zverejňuje Český štatistický úrad (Český statistický úřad).</Polozka>
        <Polozka><strong>Za aké obdobie</strong> sa index berie — typicky miera inflácie za predchádzajúci kalendárny rok.</Polozka>
        <Polozka><strong>Odkedy</strong> nová suma platí — od januára, alebo od výročia zmluvy.</Polozka>
        <Polozka><strong>Ako sa to nájomcovi oznámi</strong> — písomne, s uvedením výpočtu.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          „Nájomné sa každoročne k 1. januáru zvyšuje o mieru inflácie vyjadrenú prírastkom priemerného
          indexu spotrebiteľských cien za predchádzajúci kalendárny rok, vyhlásenú Českým štatistickým
          úradom. Prenajímateľ novú výšku nájomného oznámi nájomcovi písomne najneskôr do 31. januára
          vrátane výpočtu. Ak k oznámeniu nedôjde, zostáva nájomné bez zmeny.“
        </p>
      </Ramecek>
      <Ramecek druh="priklad">
        <p>
          Nájomné 20 000 Kč, inflácia za predchádzajúci rok 3,1 % (číslo je len ilustračné, skutočné
          vyhlasuje ČSÚ). Nové nájomné je 20 000 × 1,031 = <strong>20 620 Kč</strong>.
        </p>
        <p>
          Zálohy na služby sa tým nemenia — tie sa riadia skutočnou spotrebou, nie infláciou.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Doložka, ktorá hovorí len „nájomné sa každoročne zvýši o infláciu“, býva v praxi zdrojom
          sporu: nie je jasné, o akú infláciu ide, za aké obdobie ani odkedy nové nájomné platí.
          Keď ide o spor, vykladá sa nejasné dojednanie skôr v prospech nájomcu ako slabšej strany.
        </p>
      </Ramecek>

      <H2 id="postup">Postup podľa § 2249 krok za krokom</H2>
      <P>
        Nemáš doložku? Zákon ti nedovolí zvýšiť nájomné jednostranne, ale dá ti cestu, ako sa
        k vyššiemu nájomnému dopracovať aj bez súhlasu nájomcu. Len to trvá a má to pravidlá.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Zisti porovnateľné nájomné.</strong> Navrhnúť môžeš najviac takú sumu, aká
          je v mieste a čase obvyklá pri porovnateľných bytoch. Hľadisko porovnateľnosti opisuje nariadenie
          vlády č. 453/2013 Sb. — v praxi stačí vytlačiť tri aktuálne ponuky v rovnakej lokalite,
          veľkosti a stave a priložiť ich k návrhu.
        </Polozka>
        <Polozka>
          <strong>Napíš písomný návrh.</strong> Musí z neho byť zrejmá <em>konkrétna výška</em> nového
          nájomného a musí doložiť splnenie podmienok. Na návrh, ktorý výšku neobsahuje alebo podmienky
          nedokladá, sa neprihliada — nespustí teda vôbec žiadnu lehotu.
        </Polozka>
        <Polozka>
          <strong>Doruč ho preukázateľne.</strong> Doporučene, dátovou schránkou alebo proti podpisu.
          Od doručenia bežia všetky lehoty, takže potrebuješ vedieť, kedy presne prišiel.
        </Polozka>
        <Polozka>
          <strong>Počkaj dva mesiace.</strong> Toľko má nájomca na písomné vyjadrenie. Ak súhlasí,
          platí nové nájomné počnúc tretím kalendárnym mesiacom po doručení návrhu.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Návrh príde nájomcovi 10. februára. Lehota na vyjadrenie beží do 10. apríla.
          Keď súhlasí, nové nájomné platí <strong>od 1. mája</strong> — teda od tretieho
          kalendárneho mesiaca po doručení návrhu. Od návrhu k prvej vyššej platbe uplynie takmer štvrť roka.
        </p>
      </Ramecek>

      <H2 id="strop">Strop 20 % za tri roky a pravidlo raz za rok</H2>
      <P>
        Dve obmedzenia, ktoré sa najčastejšie prehliadajú:
      </P>
      <Seznam>
        <Polozka>
          <strong>Navrhnuté zvýšenie spolu so zvýšeniami za posledné tri roky nesmie presiahnuť 20 %.</strong>{' '}
          Zmyslom je zabrániť tomu, aby sa nájomca nalákal na nízke nájomné a potom mu skokovo narástlo.
        </Polozka>
        <Polozka>
          <strong>Na návrh podaný skôr než rok od posledného zvýšenia sa neprihliada.</strong>{' '}
          Zvyšovať teda môžeš najviac raz za dvanásť mesiacov.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Nájomné je 20 000 Kč. Pred dvoma rokmi si ho zvýšil z 18 000 Kč. Strop 20 % počítaj
          bezpečne z nájomného pred týmto zvýšením: 18 000 × 1,2 = 21 600 Kč. Tento rok teda môžeš navrhnúť
          najviac <strong>21 600 Kč</strong> — a len vtedy, ak toľko dávajú porovnateľné byty v okolí.
        </p>
        <p>
          O rok sa do trojročného okna to staré zvýšenie prestane počítať a priestor sa znova otvorí.
        </p>
      </Ramecek>

      <H2 id="soud">Keď nájomca nesúhlasí alebo mlčí</H2>
      <P>
        Mlčanie nie je súhlas. Ak ti nájomca do dvoch mesiacov písomne neoznámi, že súhlasí, máš
        <strong> ďalšie tri mesiace</strong> na to, aby si navrhol súdu, aby výšku nájomného určil.
        Súd ho stanoví do výšky obvyklej v mieste a jeho rozhodnutie pôsobí spätne.
      </P>
      <P>
        Trojmesačná lehota je prekluzívna. Keď ju necháš uplynúť, celý postup začína znova od nového
        návrhu — a medzitým beží aj to ročné pravidlo.
      </P>
      <Ramecek druh="pozor">
        <p>
          Nájomné nikdy nezvyšuj tým, že jednoducho pošleš vyšší predpis. Nájomca ti bude ďalej platiť
          pôvodnú sumu právom a rozdiel od neho nevymôžeš. Horšie je, že z toho vznikne dojem
          dlhu, na základe ktorého by si mohol neplatne vypovedať nájom.
        </p>
      </Ramecek>

      <H2 id="zalohy">Zálohy na služby sa menia úplne inak</H2>
      <P>
        Zálohy na vodu, teplo alebo elektrinu so zvyšovaním nájomného nesúvisia. Tie môžeš meniť
        samostatne, keď sa zmení cena služby, spotreba alebo počet osôb v byte — typicky po
        vyúčtovaní, ktoré ukáže, že doterajšia záloha nestačila. Zmenu stačí písomne oznámiť
        a odôvodniť, najčastejšie práve odkazom na posledné vyúčtovanie.
      </P>
      <P>
        Podrobne to rozoberám v článku <OdkazClanek slug="vyuctovani-sluzeb">Vyúčtovanie služieb</OdkazClanek>,
        kam patria aj lehoty a pokuta za omeškanie. Praktické je zapísať novú výšku záloh
        do <OdkazClanek slug="evidencni-list">evidenčného listu</OdkazClanek>, ktorý sa dá meniť
        bez dodatku k zmluve.
      </P>

      <H2 id="chyby">Päť chýb, kvôli ktorým zvýšenie neplatí</H2>
      <Seznam cislovany>
        <Polozka><strong>Návrh bez konkrétnej sumy.</strong> „Zvyšujem o infláciu“ nestačí, musí tam byť číslo.</Polozka>
        <Polozka><strong>Nedoložené porovnateľné nájomné.</strong> Bez podkladov sa na návrh neprihliada.</Polozka>
        <Polozka><strong>Zvýšenie nad strop.</strong> Dvadsať percent sa počíta za tri roky spätne, nie za jeden.</Polozka>
        <Polozka><strong>Dva návrhy krátko po sebe.</strong> Skôr než rok po predchádzajúcom zvýšení sa na návrh neprihliada.</Polozka>
        <Polozka><strong>Nedoložené doručenie.</strong> E-mail bez potvrdenia na súde neobstojí a lehoty ti nebežia.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio drží pri každej nehnuteľnosti históriu nájomného podľa zmlúv. Keď zapíšeš novú výšku
          od konkrétneho dátumu, mesačné platby sa podľa nej prepočítajú samy — staršie mesiace zostanú
          na pôvodnej sume a nové sa počítajú z novej. Nemusíš nič prepisovať spätne ani si
          pamätať, odkedy platí čo. Z toho istého miesta potom vytiahneš aj podklad na vyúčtovanie
          alebo pre účtovníka.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1. 10. 2026" zdroje={META.zdroje} />
    </>
  )
}
