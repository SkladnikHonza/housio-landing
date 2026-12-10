import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vypoved-z-najmu',
  nadpis: 'Výpoveď z nájmu bytu v Česku: dôvody, lehoty a čo v nej nesmie chýbať',
  perex: 'Kedy stačí trojmesačná výpovedná lehota, kedy sa dá nájom ukončiť okamžite a prečo je väčšina výpovedí neplatná pre jednu chýbajúcu vetu. S postupom aj vzorom.',
  tema: 'problemy',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 10,
  sekce: [
    { id: 'kdo', nadpis: 'Kto môže vypovedať a za akých podmienok' },
    { id: 'duvody', nadpis: 'Výpovedné dôvody s trojmesačnou lehotou' },
    { id: 'okamzita', nadpis: 'Výpoveď bez výpovednej lehoty' },
    { id: 'nalezitosti', nadpis: 'Čo musí výpoveď obsahovať' },
    { id: 'namitky', nadpis: 'Námietky nájomcu a súd' },
    { id: 'vyklizeni', nadpis: 'Čo ak sa nájomca nevysťahuje' },
    { id: 'chyby', nadpis: 'Najčastejšie chyby' },
  ],
  faq: [
    {
      otazka: 'Môžem vypovedať nájom na dobu určitú?',
      odpoved: 'Len zo zákonných dôvodov, rovnako ako pri nájme na dobu neurčitú. Dôvod „potrebujem byt pre seba alebo príbuzného“ sa však na dobu určitú nevzťahuje — ten je vyhradený nájmu na dobu neurčitú.',
    },
    {
      otazka: 'Musím pred výpoveďou nájomcu na niečo upozorniť?',
      odpoved: 'Pri porušovaní povinností áno. Pred výpoveďou bez výpovednej lehoty musíš nájomcu vyzvať, aby závadné správanie alebo protiprávny stav odstránil. Bez výzvy súd výpoveď spravidla zruší.',
    },
    {
      otazka: 'Odkedy beží výpovedná lehota?',
      odpoved: 'Trojmesačná výpovedná lehota beží od prvého dňa kalendárneho mesiaca nasledujúceho po mesiaci, v ktorom výpoveď došla druhej strane. Výpoveď doručená 20. mája teda znamená koniec nájmu k 31. augustu.',
    },
    {
      otazka: 'Čo ak nájomca výpoveď neprevezme?',
      odpoved: 'Rozhoduje dôjdenie, nie prevzatie. Zásielka doručená na adresu bytu sa spravidla považuje za došlú, aj keď si ju adresát nevyzdvihne. Preto je dôležité posielať na správnu adresu a doručenie doložiť.',
    },
    {
      otazka: 'Môžem nájomcovi vymeniť zámok alebo vypnúť vodu?',
      odpoved: 'Nie. Je to svojpomoc, ktorú zákon nedovoľuje, a dostaneš sa tým do roly toho, kto porušuje právo — vrátane náhrady škody. Vysťahovanie rieši súd a následne exekútor.',
    },
  ],
  zdroje: ['§ 2286 až § 2296 českého Občianskeho zákonníka'],
}

export default function VypovedZNajmu() {
  return (
    <>
      <Perex>
        Výpoveď z nájmu bytu je jedna z mála vecí, kde formálna chyba stojí tri mesiace času.
        Zákon chráni nájomcu ako slabšiu stranu a dáva mu právo nechať výpoveď preskúmať súdom —
        preto má presne dané dôvody aj náležitosti.
      </Perex>

      <Shrnuti>
        <li>Nájomca môže vypovedať nájom na dobu neurčitú bez dôvodu, ty vždy potrebuješ zákonný dôvod.</li>
        <li>Výpoveď musí byť písomná, musí obsahovať dôvod a poučenie o práve podať námietky — inak je neplatná.</li>
        <li>Výpovedná lehota (výpovědní doba) sú tri mesiace a beží od prvého dňa ďalšieho mesiaca.</li>
        <li>Pri dlhu za najmenej tri mesiace sa dá vypovedať bez výpovednej lehoty, ale až po výzve na nápravu.</li>
        <li>Nájomca má dva mesiace na to, aby navrhol súdu preskúmanie.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Kto môže vypovedať a za akých podmienok</H2>
      <Tabulka
        hlavicka={['', 'Nájomca', 'Prenajímateľ']}
        radky={[
          ['Doba neurčitá', 'bez dôvodu, 3 mesiace', 'len zo zákonného dôvodu, 3 mesiace'],
          ['Doba určitá', 'pri podstatnej zmene okolností', 'len zo zákonného dôvodu'],
          ['Obzvlášť závažné porušenie', '—', 'bez výpovednej lehoty, po výzve na nápravu'],
        ]}
      />
      <P>
        Výpoveď musí vždy dôjsť druhej strane písomne. Platí princíp dôjdenia: rozhoduje okamih,
        keď sa zásielka dostala do sféry adresáta, nie kedy si ju vyzdvihol.
      </P>

      <H2 id="duvody">Výpovedné dôvody s trojmesačnou lehotou</H2>
      <P>
        Podľa <Zakon>§ 2288</Zakon> môžeš vypovedať nájom, ak:
      </P>
      <Seznam>
        <Polozka><strong>nájomca hrubo porušil svoju povinnosť</strong> — typicky dlh na nájomnom alebo službách, neoznámenie podnájmu, poškodzovanie bytu;</Polozka>
        <Polozka><strong>bol odsúdený za úmyselný trestný čin</strong> spáchaný na prenajímateľovi, členovi jeho domácnosti, osobe bývajúcej v dome alebo na cudzom majetku v dome;</Polozka>
        <Polozka><strong>má byť byt vypratený</strong>, pretože je z dôvodu verejného záujmu potrebné s ním naložiť tak, že ho nemožno ďalej užívať;</Polozka>
        <Polozka><strong>je tu iný obdobne závažný dôvod</strong> na vypovedanie nájmu.</Polozka>
      </Seznam>
      <P>
        Pri nájme <strong>na dobu neurčitú</strong> navyše môžeš vypovedať, keď potrebuješ byt pre seba
        alebo pre svojho manžela, ktorý sa rozviedol, alebo pre príbuzného v priamom rade či súrodenca.
        Pozor na to, že byt potom musíš na uvedený účel naozaj použiť — inak nájomcovi vzniká
        nárok na náhradu.
      </P>

      <H2 id="okamzita">Výpoveď bez výpovednej lehoty</H2>
      <P>
        Podľa <Zakon>§ 2291</Zakon> môžeš vypovedať nájom bez výpovednej lehoty, keď nájomca porušuje
        svoje povinnosti <strong>obzvlášť závažným spôsobom</strong>. Zákon sám menuje:
      </P>
      <Seznam>
        <Polozka>nezaplatenie nájomného a nákladov na služby za dobu <strong>aspoň troch mesiacov</strong>,</Polozka>
        <Polozka>poškodzovanie bytu alebo domu závažným či nenapraviteľným spôsobom,</Polozka>
        <Polozka>spôsobovanie inak závažných škôd alebo ťažkostí prenajímateľovi či osobám bývajúcim v dome,</Polozka>
        <Polozka>neoprávnené užívanie bytu iným spôsobom alebo na iný účel, než bolo dohodnuté.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Najprv výzva, až potom výpoveď.</strong> Pred výpoveďou bez výpovednej lehoty musíš
          nájomcu vyzvať, aby závadné správanie alebo protiprávny stav odstránil. Bez preukázateľnej
          výzvy súd výpoveď spravidla zruší, aj keď dlh naozaj existuje.
        </p>
      </Ramecek>
      <P>
        Dlh za tri mesiace nemusí ísť po sebe — rozhoduje celkový dlh zodpovedajúci trom mesačným
        platbám. Praktický postup pri neplatičovi opisujem
        v článku <OdkazClanek slug="neplatici-najemnik">o neplatiacom nájomcovi</OdkazClanek>.
      </P>

      <H2 id="nalezitosti">Čo musí výpoveď obsahovať</H2>
      <Seznam cislovany>
        <Polozka><strong>Písomnú formu</strong> a označenie oboch strán a bytu.</Polozka>
        <Polozka><strong>Konkrétny výpovedný dôvod</strong> opísaný skutkovo — nie len odkaz na paragraf. „Dlh na nájomnom za jún až august 2026 vo výške 60 000 Kč“ je skutkový opis, „hrubé porušenie povinností“ nie je.</Polozka>
        <Polozka><strong>Poučenie o práve podať námietky</strong> a navrhnúť súdu preskúmanie oprávnenosti výpovede. <strong>Bez poučenia je výpoveď neplatná</strong> — toto je najčastejší dôvod, prečo výpovede padajú.</Polozka>
        <Polozka><strong>Podpis</strong> a preukázateľné doručenie.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          „Poučenie: Máte právo podať proti tejto výpovedi námietky a navrhnúť súdu, aby preskúmal
          jej oprávnenosť, a to v lehote dvoch mesiacov odo dňa, keď Vám bola výpoveď doručená.“
        </p>
      </Ramecek>

      <H2 id="namitky">Námietky nájomcu a súd</H2>
      <P>
        Nájomca má právo do dvoch mesiacov od doručenia výpovede navrhnúť súdu, aby preskúmal, či
        je výpoveď oprávnená. Do rozhodnutia súdu nájom beží ďalej podľa výpovednej lehoty — výpoveď sa
        teda nepozastavuje, ale ak súd rozhodne v prospech nájomcu, nájom trvá ďalej.
      </P>
      <P>
        Prakticky to znamená, že sa neoplatí počítať s dátumom vypratania skôr, než táto dvojmesačná
        lehota uplynie.
      </P>

      <H2 id="vyklizeni">Čo ak sa nájomca nevysťahuje</H2>
      <Seznam cislovany>
        <Polozka><strong>Písomná výzva na vypratanie</strong> s termínom a upozornením na náhradu škody za užívanie bytu bez právneho dôvodu. Pošli ju najmenej 14 dní pred podaním návrhu na súd.</Polozka>
        <Polozka><strong>Návrh na vypratanie</strong> na okresnom súde podľa miesta bytu. Od 1. 1. 2026 môže súd vydať rozkaz na vypratanie (rozkaz k vyklizení) bez pojednávania — nájomca má potom 15 dní na vysťahovanie alebo odpor. Postup rozoberám v článku <OdkazClanek slug="neplatici-najemnik">o neplatiacom nájomcovi</OdkazClanek>.</Polozka>
        <Polozka><strong>Exekúcia vyprataním</strong>, ktorú vykonáva súdny exekútor po právoplatnom rozkaze alebo rozsudku.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Výmena zámkov, vypnutie vody alebo vynesenie vecí je nedovolená svojpomoc. Dostaneš sa tým
          do pozície toho, kto porušuje právo — a k dlhu nájomcu si pridáš vlastnú zodpovednosť
          za škodu.
        </p>
      </Ramecek>

      <H2 id="chyby">Najčastejšie chyby</H2>
      <Seznam>
        <Polozka>chýbajúce poučenie o práve podať námietky,</Polozka>
        <Polozka>všeobecne formulovaný dôvod bez opisu skutku,</Polozka>
        <Polozka>výpoveď bez predchádzajúcej výzvy na nápravu,</Polozka>
        <Polozka>výpovedný dôvod, ktorý je v zmluve, ale zákon ho nepozná,</Polozka>
        <Polozka>nedoložené doručenie — e-mail bez potvrdenia na súde neobstojí,</Polozka>
        <Polozka>počítanie výpovednej lehoty odo dňa doručenia namiesto od prvého dňa ďalšieho mesiaca.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio drží pri každej zmluve predpis aj skutočne prijaté platby po mesiacoch. Keď dôjde
          na výpoveď, máš dlh doložený mesiac po mesiaci namiesto dohadovania z výpisov — a nástenka
          ťa na nezaplatené mesiace upozorní skôr, než sa z nich stanú tri.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
