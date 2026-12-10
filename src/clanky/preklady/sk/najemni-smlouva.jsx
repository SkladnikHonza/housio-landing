import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'najemni-smlouva',
  nadpis: 'Nájomná zmluva na byt v Česku: čo v nej musí byť (a čo zákon nepustí)',
  perex: 'Povinné náležitosti, strop na zábezpeku a zmluvnú pokutu, dojednania, na ktoré sa neprihliada, aj to, čo si do zmluvy pridať navyše. So štruktúrou, podľa ktorej si zmluvu skontroluješ za desať minút.',
  tema: 'smlouva',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 10,
  sekce: [
    { id: 'povinne', nadpis: 'Čo v zmluve musí byť' },
    { id: 'navic', nadpis: 'Čo tam zákon nevyžaduje, ale ty to chceš' },
    { id: 'jistota', nadpis: 'Zábezpeka a zmluvná pokuta: spoločný strop' },
    { id: 'nesmi', nadpis: 'Dojednania, na ktoré sa neprihliada' },
    { id: 'doba', nadpis: 'Doba určitá, neurčitá a automatické predĺženie' },
    { id: 'predani', nadpis: 'Odovzdanie bytu a meradlá' },
    { id: 'kontrola', nadpis: 'Kontrolný zoznam pred podpisom' },
  ],
  faq: [
    {
      otazka: 'Musí byť nájomná zmluva písomná?',
      odpoved: 'Áno, zákon pri nájme bytu vyžaduje písomnú formu. Ak zmluva písomná nie je, ale nájomca byt v dobrej viere užíva aspoň tri roky, prenajímateľ nemôže neplatnosť pre nedostatok formy namietať. V praxi na ústnej dohode vždy prerobí ten, kto nemá čo doložiť.',
    },
    {
      otazka: 'Môžem nájomcovi zakázať prihlásiť si v byte trvalý pobyt?',
      odpoved: 'Nie. Trvalý pobyt je evidenčný údaj a zákaz v nájomnej zmluve nemá účinky. Prihlásenie trvalého pobytu nijako nezakladá právo k bytu a po skončení nájmu sa adresa prehlasuje nezávisle od toho, čo je v zmluve.',
    },
    {
      otazka: 'Môžem obmedziť počet osôb v byte?',
      odpoved: 'Áno, primeraný počet osôb vzhľadom na veľkosť bytu si dohodnúť môžeš. Nemôžeš však nájomcovi zakázať, aby k sebe prijal blízku osobu — o prijatí ďalšieho člena domácnosti ťa musí bez zbytočného odkladu informovať.',
    },
    {
      otazka: 'Čo ak nájomca podpíše niečo, čo zákon zakazuje?',
      odpoved: 'Na také dojednanie sa neprihliada — podpis na tom nič nemení. Zvyšok zmluvy však zostáva v platnosti, takže jedna chybná veta celú zmluvu nezhodí.',
    },
    {
      otazka: 'Môžem v zmluve dohodnúť, že si nájomca platí drobné opravy?',
      odpoved: 'Bežná údržba a drobné opravy idú zo zákona na nájomcu aj bez dojednania. Čo je drobná oprava a bežná údržba, vymedzuje nariadenie vlády č. 308/2015 Sb. Od 1. 1. 2026 platia nové limity: jedna drobná oprava do 1 500 Kč a ročne najviac 150 Kč za m² bytu. V zmluve odkáž na nariadenie „v platnom znení“, nie na pevnú sumu — pri starých zmluvách s napísanou tisíckorunou je sporné, či neplatí ďalej tá.',
    },
  ],
  zdroje: ['§ 2235 a nasl. českého Občianskeho zákonníka', 'nariadenie vlády č. 308/2015 Sb. v znení nariadenia č. 493/2025 Sb.'],
}

export default function NajemniSmlouva() {
  return (
    <>
      <Perex>
        Nájomná zmluva na byt nemusí byť zložitá. Musí však mať niekoľko vecí, bez ktorých sa dohoda
        ťažko preukazuje — a nesmie obsahovať dojednania, na ktoré zákon jednoducho neprihliada, aj keď ich
        nájomca podpíše.
      </Perex>

      <Shrnuti>
        <li>Zmluva musí byť písomná a musí z nej byť jasné, kto, čo, za koľko a na ako dlho.</li>
        <li>Zábezpeka a zmluvná pokuta dokopy nesmú presiahnuť trojnásobok mesačného nájomného.</li>
        <li>Zákaz trvalého pobytu, vzdanie sa práv nájomcu a výpovedné dôvody nad rámec zákona sú neúčinné.</li>
        <li>Nájom na dobu určitú sa po troch mesiacoch mlčania automaticky predlžuje.</li>
        <li>Odovzdávací protokol nie je povinný, ale je to najlacnejšia poistka, akú máš.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="povinne">Čo v zmluve musí byť</H2>
      <P>
        Nájom bytu upravuje <Zakon>§ 2235 a nasl. českého Občianskeho zákonníka</Zakon> a zmluva musí byť
        písomná. Minimum, bez ktorého sa nezaobídeš:
      </P>
      <Seznam>
        <Polozka>
          <strong>Zmluvné strany.</strong> Meno, dátum narodenia a adresa pri oboch stranách. Pri prenajímateľovi
          firme názov, IČO a sídlo. Pri viacerých spoluvlastníkoch všetci, alebo ten, kto je splnomocnený.
        </Polozka>
        <Polozka>
          <strong>Predmet nájmu.</strong> Presné označenie bytu — číslo jednotky, adresa, podlažie,
          dispozícia, podlahová plocha a čo k bytu patrí (pivnica, parkovacie miesto, pivničná kója, vybavenie).
        </Polozka>
        <Polozka>
          <strong>Nájomné.</strong> Konkrétna suma, alebo aspoň spôsob, ako sa určí. Nájomné
          a zálohy na služby uvádzaj oddelene — potrebuješ to pri vyúčtovaní aj pri daniach.
        </Polozka>
        <Polozka>
          <strong>Služby a zálohy.</strong> Ktoré služby zabezpečuješ, aké sú zálohy a ako sa budú
          vyúčtovávať. Čo v zmluve nie je, nemôžeš nájomcovi neskôr naúčtovať.
        </Polozka>
        <Polozka>
          <strong>Doba nájmu.</strong> Na dobu určitú s konkrétnym dátumom, alebo na dobu neurčitú.
          Keď to v zmluve chýba, platí nájom na dobu neurčitú.
        </Polozka>
        <Polozka>
          <strong>Splatnosť a spôsob platenia.</strong> K akému dňu, na aký účet a s akým variabilným
          symbolom. Bez variabilného symbolu sa pri viacerých bytoch zle páruje, kto čo zaplatil.
        </Polozka>
      </Seznam>

      <H2 id="navic">Čo tam zákon nevyžaduje, ale ty to chceš</H2>
      <Tabulka
        hlavicka={['Dojednanie', 'Prečo sa oplatí']}
        radky={[
          ['Počet osôb v byte', 'Rozhoduje o zálohách na vodu a odpad a dáva ti prehľad, kto v byte býva'],
          ['Stav meradiel pri odovzdaní', 'Bez neho sa prvé vyúčtovanie robí od oka'],
          ['Pravidlá pre domáce zvieratá', 'Chov zvieraťa zakázať nemožno, ale môžeš dohodnúť podmienky a upratovanie'],
          ['Súhlas s podnájmom', 'Bez neho môže nájomca časť bytu prenajať do podnájmu aj bez tvojho vedomia, ak v byte sám býva'],
          ['Kontakt pre havárie', 'Ušetrí škodu, keď praskne stúpačka v nedeľu večer'],
          ['Odkaz na evidenčný list', 'Umožní meniť zálohy bez dodatku k zmluve'],
        ]}
      />
      <P>
        Posledný riadok je dôležitejší, než vyzerá. Bez vety, že výška záloh sa stanovuje evidenčným
        listom (evidenční list), musíš každú zmenu záloh robiť dodatkom. Podrobnosti rozoberám
        v článku <OdkazClanek slug="evidencni-list">o evidenčnom liste</OdkazClanek>.
      </P>

      <H2 id="jistota">Zábezpeka a zmluvná pokuta: spoločný strop</H2>
      <P>
        Zábezpeku (jistota, ľudovo kaucia) zákon dovoľuje, ale obmedzuje jej výšku. Podľa <Zakon>§ 2254</Zakon> smie
        zábezpeka <em>spolu so zmluvnou pokutou</em> dosiahnuť najviac trojnásobok mesačného nájomného.
        Možnosť dohodnúť zmluvnú pokutu sa do zákona vrátila novelou účinnou od 1. júla 2020 —
        práve s týmto spoločným stropom.
      </P>
      <Ramecek druh="priklad">
        <p>
          Nájomné 20 000 Kč. Zábezpeka a zmluvná pokuta dokopy nesmú presiahnuť
          <strong> 60 000 Kč</strong>. Ak si vezmeš zábezpeku 50 000 Kč, na zmluvné pokuty zostáva
          priestor 10 000 Kč.
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>Zo zábezpeky hradíš dlh na nájomnom, na službách aj škodu nad rámec bežného opotrebenia.</Polozka>
        <Polozka>Pri skončení nájmu ju vraciaš — zníženú o to, čo ti nájomca právom dlží.</Polozka>
        <Polozka>Nájomca má zo zákona právo na úroky zo zábezpeky od jej poskytnutia, aj keď o nich zmluva mlčí.</Polozka>
      </Seznam>
      <P>
        Viac o tom, z čoho si smieš strhnúť a kedy musíš vracať, nájdeš
        v článku <OdkazClanek slug="jistota-kauce">o zábezpeke</OdkazClanek>.
      </P>

      <H2 id="nesmi">Dojednania, na ktoré sa neprihliada</H2>
      <P>
        Nájomca sa nemôže vopred vzdať práv, ktoré mu zákon dáva. Také dojednanie je neúčinné bez
        ohľadu na podpis. V praxi ide najčastejšie o toto:
      </P>
      <Seznam>
        <Polozka><strong>Zákaz prihlásiť si v byte trvalý pobyt.</strong></Polozka>
        <Polozka><strong>Zákaz prijať do domácnosti blízku osobu.</strong> Primeraný počet osôb dohodnúť môžeš, zákaz blízkych nie.</Polozka>
        <Polozka><strong>Vzdanie sa náhrady nákladov</strong>, ktoré nájomca vynaložil na nutné opravy, ktoré si neurobil ani po výzve.</Polozka>
        <Polozka><strong>Výpovedné dôvody nad rámec zákona</strong> alebo kratšia výpovedná lehota, než zákon dovoľuje.</Polozka>
        <Polozka><strong>Zmluvné pokuty nad spoločný strop</strong> so zábezpekou.</Polozka>
        <Polozka><strong>Povinnosť nájomcu hradiť všetky opravy</strong> vrátane tých, ktoré idú zo zákona na prenajímateľa.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Neúčinné dojednanie nezhodí celú zmluvu — zvyšok platí ďalej. Problém nastane až vo chvíli,
          keď sa na také dojednanie spoliehaš. Typicky keď vypovieš nájom z dôvodu, ktorý je síce
          v zmluve, ale zákon ho nepozná.
        </p>
      </Ramecek>

      <H2 id="doba">Doba určitá, neurčitá a automatické predĺženie</H2>
      <H3>Nájom na dobu určitú</H3>
      <P>
        Skončí uplynutím doby. Pozor na automatické predĺženie: ak nájomca užíva byt ďalej
        aspoň tri mesiace po dni, keď mal nájom skončiť, a ty ho písomne nevyzveš, aby byt opustil,
        nájom sa obnovuje na rovnakú dobu — najviac však na dva roky.
      </P>
      <H3>Nájom na dobu neurčitú</H3>
      <P>
        Nájomca môže vypovedať bez udania dôvodu s trojmesačnou výpovednou lehotou. Ty potrebuješ
        zákonný dôvod a výpoveď musí obsahovať poučenie o práve podať námietky na súd —
        inak je neplatná. Celý postup rozoberám
        v článku <OdkazClanek slug="vypoved-z-najmu">o výpovedi z nájmu</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Zmluva na dobu určitú nie je ochrana pred zlým nájomcom — počas dohodnutej doby
          ju tiež nemôžeš len tak vypovedať. Výhodou je len to, že raz skončí sama.
        </p>
      </Ramecek>

      <H2 id="predani">Odovzdanie bytu a meradlá</H2>
      <P>
        Odovzdávací protokol (předávací protokol) nie je zákonná povinnosť, ale je to najlacnejšia poistka, akú máš.
        Zapíš doň dátum, stavy všetkých meradiel, počet odovzdaných kľúčov, stav vybavenia a prilož fotky.
        Bez neho sa po roku zle dokazuje, že škrabanec na dverách tam nebol. Podrobný návod
        je v článku <OdkazClanek slug="predavaci-protokol">o odovzdávacom protokole</OdkazClanek>.
      </P>

      <H2 id="kontrola">Kontrolný zoznam pred podpisom</H2>
      <Seznam>
        <Polozka>Sedí meno, dátum narodenia a adresa pri oboch stranách?</Polozka>
        <Polozka>Je byt opísaný tak, že ho nemožno zameniť?</Polozka>
        <Polozka>Je nájomné oddelené od záloh na služby?</Polozka>
        <Polozka>Je pri zálohách napísané, ktoré služby pokrývajú?</Polozka>
        <Polozka>Je jasné, odkedy dokedy nájom trvá?</Polozka>
        <Polozka>Nepresahuje zábezpeka so zmluvnou pokutou trojnásobok nájomného?</Polozka>
        <Polozka>Je v zmluve odkaz na evidenčný list a na drobné opravy?</Polozka>
        <Polozka>Má zmluva prílohu s odovzdávacím protokolom a stavmi meradiel?</Polozka>
        <Polozka>Podpísali ju všetci spoluvlastníci a všetci nájomcovia?</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          V Housiu vedieš zmluvy pri konkrétnej nehnuteľnosti aj nájomcovi — dátum podpisu, platnosť,
          zábezpeku aj rozpis nájomného a záloh. Na končiace zmluvy upozorní nástenka dopredu, takže
          nájom na dobu určitú neprejde do automatického predĺženia len preto, že sa naň
          zabudlo. Súbor so zmluvou si nahráš na to isté miesto, takže ho nemusíš hľadať v e-maile.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
