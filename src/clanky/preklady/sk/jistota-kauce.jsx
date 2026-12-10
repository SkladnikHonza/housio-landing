import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'jistota-kauce',
  nadpis: 'Kaucia pri nájme bytu v Česku: koľko si smieš vziať, z čoho strhnúť a kedy vrátiť',
  perex: 'Zábezpeka je najčastejší zdroj hádky na konci nájmu. Koľko smie byť, ako sa počítajú úroky, čo je bežné opotrebenie a ako doložiť, že škodu spôsobil nájomca.',
  tema: 'smlouva',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kolik', nadpis: 'Koľko smie zábezpeka byť' },
    { id: 'uroky', nadpis: 'Úroky zo zábezpeky' },
    { id: 'zcoho', nadpis: 'Z čoho si smieš strhnúť' },
    { id: 'opotrebeni', nadpis: 'Bežné opotrebenie verzus škoda' },
    { id: 'vraceni', nadpis: 'Kedy a ako zábezpeku vrátiť' },
    { id: 'spor', nadpis: 'Keď sa nedohodnete' },
  ],
  faq: [
    {
      otazka: 'Koľko smie byť kaucia pri nájme bytu?',
      odpoved: 'Zábezpeka spolu s prípadnou zmluvnou pokutou nesmie v súhrne presiahnuť trojnásobok mesačného nájomného. Do výpočtu sa berie nájomné bez záloh na služby.',
    },
    {
      otazka: 'Musím z kaucie platiť úroky?',
      odpoved: 'Áno. Nájomca má právo na úroky zo zábezpeky od jej poskytnutia, a to aspoň vo výške zákonnej sadzby. Nárok vzniká zo zákona, aj keď o ňom zmluva mlčí.',
    },
    {
      otazka: 'Môžem si z kaucie strhnúť nezaplatené nájomné počas nájmu?',
      odpoved: 'Zábezpeka slúži na zabezpečenie dlhov a započítava sa spravidla pri skončení nájmu. Ak ju použiješ skôr, dohodni si v zmluve aj povinnosť nájomcu zábezpeku doplniť — inak zostaneš bez zabezpečenia.',
    },
    {
      otazka: 'Dokedy musím kauciu vrátiť?',
      odpoved: 'Pri skončení nájmu, po započítaní toho, čo ti nájomca dlží. V praxi sa oplatí dohodnúť si v zmluve konkrétnu lehotu — typicky do 30 dní od odovzdania bytu alebo do vyúčtovania služieb, keď sa čaká na posledné odpočty.',
    },
    {
      otazka: 'Môžem si z kaucie strhnúť vymaľovanie?',
      odpoved: 'Len vtedy, ak ide nad rámec bežného opotrebenia — napríklad po fajčení alebo po poškodení stien. Vymaľovanie po niekoľkoročnom bývaní je bežná údržba a strhávať ho paušálne nemožno.',
    },
  ],
  zdroje: ['§ 2254 českého Občianskeho zákonníka', 'nariadenie vlády č. 308/2015 Sb. v znení nariadenia č. 493/2025 Sb.'],
}

export default function JistotaKauce() {
  return (
    <>
      <Perex>
        Zábezpeka (jistota) — ľudovo kaucia — je najčastejší zdroj hádky na konci nájmu. Zákon okolo
        nej má len pár pravidiel, zato jasných: strop, úroky a povinnosť vrátiť, čo ti nepatrí.
      </Perex>

      <Shrnuti>
        <li>Zábezpeka a zmluvná pokuta dokopy najviac trojnásobok mesačného nájomného.</li>
        <li>Zo zábezpeky hradíš dlh na nájomnom, na službách a škodu nad rámec bežného opotrebenia.</li>
        <li>Nájomca má zo zákona nárok na úroky od poskytnutia zábezpeky.</li>
        <li>Bez odovzdávacieho protokolu nepreukážeš, že škoda vznikla počas nájomcu.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kolik">Koľko smie zábezpeka byť</H2>
      <P>
        Podľa <Zakon>§ 2254</Zakon> smie zábezpeka spolu s prípadnou zmluvnou pokutou dosiahnuť najviac
        <strong> trojnásobok mesačného nájomného</strong>. Počíta sa nájomné, nie nájomné plus zálohy
        na služby — to je rozdiel, ktorý sa v praxi často pletie.
      </P>
      <Tabulka
        hlavicka={['Nájomné', 'Zálohy', 'Maximálna zábezpeka + pokuta']}
        radky={[
          ['15 000 Kč', '3 500 Kč', '45 000 Kč'],
          ['20 000 Kč', '4 000 Kč', '60 000 Kč'],
          ['28 000 Kč', '5 000 Kč', '84 000 Kč'],
        ]}
      />
      <P>
        Možnosť dohodnúť zmluvnú pokutu sa do zákona vrátila novelou účinnou od 1. júla 2020 —
        práve s týmto spoločným stropom. Keď si teda vezmeš zábezpeku v plnej výške troch nájmov,
        na zmluvnú pokutu ti už nezostáva priestor.
      </P>

      <H2 id="uroky">Úroky zo zábezpeky</H2>
      <P>
        Nájomca má právo na úroky zo zábezpeky od jej poskytnutia, najmenej vo výške zákonnej sadzby.
        Nárok vzniká zo zákona — nemusí byť v zmluve a nemožno ho vylúčiť.
      </P>
      <Ramecek druh="pozor">
        <p>
          Na úroky sa pri vracaní bežne zabúda a nájomcovia ich dnes vedia spočítať. Oplatí sa
          mať zábezpeku na oddelenom účte a pri vracaní poslať jednoduchý výpočet: suma, doba,
          sadzba, úrok.
        </p>
      </Ramecek>

      <H2 id="zcoho">Z čoho si smieš strhnúť</H2>
      <Seznam>
        <Polozka><strong>dlžné nájomné</strong> a dlžné zálohy na služby,</Polozka>
        <Polozka><strong>nedoplatok z vyúčtovania</strong> služieb,</Polozka>
        <Polozka><strong>škodu na byte a vybavení</strong> nad rámec bežného opotrebenia,</Polozka>
        <Polozka><strong>náklady na odvoz vecí</strong>, ktoré nájomca v byte nechal,</Polozka>
        <Polozka><strong>zmluvnú pokutu</strong>, ak je platne dohodnutá.</Polozka>
      </Seznam>
      <P>
        Každý odpočet musíš vedieť doložiť — faktúrou, fotografiou, odpočtom meradiel. Holé tvrdenie
        „byt bol zdevastovaný“ na súde neobstojí.
      </P>

      <H2 id="opotrebeni">Bežné opotrebenie verzus škoda</H2>
      <Tabulka
        hlavicka={['Bežné opotrebenie (nesieš ty)', 'Škoda (nesie nájomca)']}
        radky={[
          ['Vyblednutá maľba po niekoľkých rokoch', 'Veľa dier po hmoždinkách, dymom zažltnuté steny'],
          ['Opotrebovaná podlaha v prechodovej časti', 'Prešliapnutá alebo prerezaná podlaha, škvrny od vody'],
          ['Doslúžené tesnenie, kvapkajúca batéria', 'Odlomená batéria, prasknuté umývadlo'],
          ['Prirodzené starnutie kuchynskej linky', 'Vytrhnuté dvierka, prepálená pracovná doska'],
        ]}
      />
      <P>
        Bežnú údržbu a drobné opravy nesie nájomca zo zákona — čo presne to je, vymedzuje nariadenie
        vlády č. 308/2015 Sb. Od 1. 1. 2026 je drobnou opravou tá do 1 500 Kč a ročne platí nájomca
        najviac 150 Kč za meter štvorcový bytu. Veľké opravy a výmeny na konci životnosti sú tvoja vec.
      </P>
      <P>
        Bez <OdkazClanek slug="predavaci-protokol">odovzdávacieho protokolu</OdkazClanek> s fotkami
        nepreukážeš, v akom stave bol byt na začiatku — a strhnúť potom nemôžeš takmer nič.
      </P>

      <H2 id="vraceni">Kedy a ako zábezpeku vrátiť</H2>
      <Seznam cislovany>
        <Polozka><strong>Prevezmi byt protokolárne</strong> a zapíš stavy meradiel.</Polozka>
        <Polozka><strong>Spočítaj dlhy</strong> — nájomné, zálohy, nedoplatok z vyúčtovania, doložená škoda.</Polozka>
        <Polozka><strong>Spočítaj úroky</strong> zo zábezpeky za dobu, počas ktorej si ju držal.</Polozka>
        <Polozka><strong>Pošli písomné vyúčtovanie zábezpeky</strong> — čo bolo, čo sa strhlo a prečo, koľko sa vracia.</Polozka>
        <Polozka><strong>Zvyšok pošli na účet</strong> v lehote, ktorú máte v zmluve.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Zábezpeka 50 000 Kč. Nájomca dlží posledný mesiac nájmu 20 000 Kč a nedoplatok z vyúčtovania
          3 400 Kč. Rozbité umývadlo stálo podľa faktúry 4 200 Kč. Úroky za tri roky sú
          podľa výpočtu 2 100 Kč.
        </p>
        <p>
          Vraciaš 50 000 − 20 000 − 3 400 − 4 200 + 2 100 = <strong>24 500 Kč</strong>{' '}
          a k tomu prikladáš faktúru a vyúčtovanie.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Ak čakáš na posledné vyúčtovanie služieb, nedrž celú zábezpeku. Rozumné je vrátiť časť,
          ktorá zjavne nebude potrebná, a zvyšok doúčtovať po vyúčtovaní — a mať taký postup
          opísaný v zmluve.
        </p>
      </Ramecek>

      <H2 id="spor">Keď sa nedohodnete</H2>
      <P>
        Nájomca môže zadržanú zábezpeku vymáhať ako každú inú pohľadávku. Dôkazná pozícia je
        v takom spore jednoduchá: vyhrá ten, kto má papiere. Protokol pri nasťahovaní,
        protokol pri vysťahovaní, fotky, faktúry a doručené vyúčtovanie zábezpeky.
      </P>

      <Ramecek druh="housio">
        <p>
          V Housiu máš pri zmluve zapísanú výšku zábezpeky aj dátum, kedy si ju prijal, takže sa pri
          skončení nájmu nedohľadáva v starých e-mailoch. Spolu s prehľadom skutočne prijatých
          platieb z toho vyúčtovanie zábezpeky zložíš za pár minút.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          Nechceš to počítať ručne? Použi <OdkazKalkulacka slug="urok-z-kauce">kalkulačku úroku z kaucie</OdkazKalkulacka> —
          počíta priamo v prehliadači, nič sa nikam neodosiela.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
