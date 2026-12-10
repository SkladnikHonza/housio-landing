import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'souhlas-s-podnajmem',
  nadpis: 'Súhlas s podnájmom v Česku: keď mesiac mlčíš, súhlasil si',
  perex: 'Nájomca písomne požiadal o súhlas s podnájmom a ty si to odložil na neskôr. Po mesiaci platí súhlas, aj keď si nič nepodpísal. Ako lehota funguje, kedy nebeží a čo napísať, keď súhlas dať chceš — ale s podmienkami.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 7,
  sekce: [
    { id: 'lhuta', nadpis: 'Mesiac mlčania znamená súhlas' },
    { id: 'kdy-nebezi', nadpis: 'Kedy lehota nebeží' },
    { id: 'odmitnout', nadpis: 'Ako súhlas odmietnuť' },
    { id: 'podminky', nadpis: 'Súhlas s podmienkami' },
    { id: 'co-dal', nadpis: 'Čo si pri podnájme postrážiť' },
  ],
  faq: [
    {
      otazka: 'Naozaj platí súhlas, keď na žiadosť neodpoviem?',
      odpoved: 'Áno. Podľa § 2275 ods. 2 českého Občianskeho zákonníka sa súhlas považuje za daný, ak sa prenajímateľ k písomnej žiadosti nevyjadrí v lehote jedného mesiaca. Výnimkou je prípad, keď bol v nájomnej zmluve dohodnutý zákaz podnájmu.',
    },
    {
      otazka: 'Musí byť žiadosť o súhlas písomná?',
      odpoved: 'Áno, zákon vyžaduje písomnú formu pre žiadosť aj pre súhlas. Ústna žiadosť teda mesačnú lehotu nespúšťa — ale spoliehať sa na to je riskantné, pretože e-mail sa za písomnú formu zvyčajne považuje.',
    },
    {
      otazka: 'Môžem podnájom v zmluve zakázať úplne?',
      odpoved: 'Zákaz podnájmu sa dá dohodnúť a má ten účinok, že vyradí pravidlo o mlčky danom súhlase. Nevzťahuje sa však na podnájom časti bytu, v ktorom nájomca sám trvalo býva — toto právo mu dáva priamo zákon.',
    },
    {
      otazka: 'Odkedy sa mesiac počíta?',
      odpoved: 'Od doručenia žiadosti, nie od jej odoslania. Keď ti nájomca pošle žiadosť e-mailom, lehota beží od chvíle, keď sa dostala do tvojej sféry — teda prakticky od doručenia do schránky, nie od prečítania.',
    },
    {
      otazka: 'Čo ak súhlas dám a podnájomník byt zničí?',
      odpoved: 'Zodpovedá ti nájomca, nie podnájomník. S podnájomníkom nemáš zmluvný vzťah, takže škodu riešiš s nájomcom a môžeš ju uplatniť zo zábezpeky. To platí bez ohľadu na to, či si súhlas dal, alebo nie.',
    },
  ],
  zdroje: ['§ 2274 až § 2278 českého Občianskeho zákonníka'],
}

export default function SouhlasSPodnajmem() {
  return (
    <>
      <Perex>
        Väčšina prenajímateľov nevie, že na žiadosť o podnájom musí odpovedať. Zákon za nich odpovedá
        sám — a odpovedá kladne.
      </Perex>

      <Shrnuti>
        <li>Žiadosť aj súhlas musia byť písomné.</li>
        <li>Ak neodpovieš do mesiaca, súhlas sa považuje za daný.</li>
        <li>Dohodnutý zákaz podnájmu toto pravidlo vyradí.</li>
        <li>Na podnájom časti bytu, kde nájomca býva, sa súhlas nevyžaduje vôbec.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="lhuta">Mesiac mlčania znamená súhlas</H2>
      <P>
        <Zakon>§ 2275</Zakon> ods. 2 je krátky a má pre prenajímateľa nepríjemné vyústenie:
        žiadosť o udelenie súhlasu aj samotný súhlas vyžadujú písomnú formu, a ak sa prenajímateľ
        k žiadosti nevyjadrí v lehote jedného mesiaca, <strong>súhlas sa považuje za daný</strong>.
      </P>
      <P>
        Nie je to teda tak, že by si mal právo mlčať. Mlčanie je v tomto prípade súhlas.
      </P>
      <Ramecek druh="priklad">
        <p>
          3. marca ti príde e-mail: „Odsťahoval som sa za prácou do Brna, byt by som rád do konca
          nájmu dal do podnájmu kolegovi. Žiadam o súhlas.“ Neodpovieš, pretože si to chceš premyslieť,
          a potom na to zabudneš.<br />
          4. apríla je súhlas daný. Nájomca môže byt dať do podnájmu a ty s tým nič neurobíš —
          vyčítať mu podnájom bez súhlasu už nemôžeš.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Lehota beží od <strong>doručenia</strong> žiadosti, nie od tvojho prečítania. E-mail doručený
          do schránky, do ktorej sa pozeráš raz za štrnásť dní, lehotu spustí rovnako.
        </p>
      </Ramecek>

      <H2 id="kdy-nebezi">Kedy lehota nebeží</H2>
      <Tabulka
        hlavicka={['Situácia', 'Beží mesačná lehota?']}
        radky={[
          ['Žiadosť o podnájom celého bytu, bez zákazu v zmluve', 'áno — mlčanie = súhlas'],
          ['V zmluve je dohodnutý zákaz podnájmu', 'nie — mlčanie súhlas nezakladá'],
          ['Podnájom časti bytu, nájomca tam býva', 'súhlas sa nevyžaduje vôbec'],
          ['Ústna žiadosť', 'zákon vyžaduje písomnú formu'],
        ]}
      />
      <P>
        Druhý riadok je ten, kvôli ktorému sa oplatí mať zákaz podnájmu v zmluve — aj keď vieš,
        že súhlas najskôr dáš. Nejde o to podnájom znemožniť, ide o to, aby o ňom rozhodovalo
        tvoje vyjadrenie, nie kalendár.
      </P>
      <P>
        Tretí riadok pripomína, čo zákaz nikdy nepokryje: podnájom časti bytu, v ktorom nájomca
        sám trvalo býva, mu umožňuje priamo <Zakon>§ 2274</Zakon>. Rozdiely medzi oboma situáciami
        rozoberá <OdkazClanek slug="podnajem">článok o podnájme</OdkazClanek>.
      </P>

      <H2 id="odmitnout">Ako súhlas odmietnuť</H2>
      <P>
        Zákon ti neukladá odmietnutie zdôvodniť. Stačí sa v lehote vyjadriť, a to písomne.
        Z praktického hľadiska sa však zdôvodnenie oplatí — znižuje pravdepodobnosť, že to
        nájomca urobí aj tak.
      </P>
      <Ramecek druh="vzor">
        <p>
          „K Vašej žiadosti zo dňa 3. 3. 2026 o súhlas s prenechaním bytu do podnájmu oznamujem,
          že súhlas neudeľujem. Nájomná zmluva bola uzavretá s ohľadom na Vašu osobu
          a s prenechaním bytu tretej osobe nepočíta. Upozorňujem, že prenechanie bytu do podnájmu
          bez súhlasu prenajímateľa je podľa § 2276 českého Občianskeho zákonníka hrubým porušením
          povinnosti nájomcu.“
        </p>
      </Ramecek>
      <P>
        Odošli to tak, aby si vedel doložiť doručenie. Pri e-maile si ulož odoslanú správu, list
        posielaj doporučene.
      </P>

      <H2 id="podminky">Súhlas s podmienkami</H2>
      <P>
        Medzi „áno“ a „nie“ je tretia možnosť, ktorú ľudia nevyužívajú: súhlas s konkrétnou osobou
        a za konkrétnych podmienok. Je to spravidla rozumnejšie než odmietnuť — nájomca, ktorý sa
        odsťahoval, bude byt nejako užívať tak či tak.
      </P>
      <Ramecek druh="vzor">
        <p>
          „Udeľujem súhlas s prenechaním bytu do podnájmu pánovi Janovi Novákovi, nar. …, a to na dobu
          do skončenia nájmu. Súhlas sa vzťahuje výlučne na uvedenú osobu; podnájom inej osobe
          vyžaduje nový súhlas. Nájomca zostáva prenajímateľovi zodpovedný za plnenie všetkých povinností
          z nájomnej zmluvy vrátane platenia nájomného a náhrady škody. Nájomca doloží
          prenajímateľovi kópiu podnájomnej zmluvy do 14 dní od jej uzavretia.“
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>Konkrétna osoba.</strong> Všeobecný súhlas „s podnájmom“ ti vezme kontrolu nad
          tým, kto sa bude v byte striedať.
        </Polozka>
        <Polozka>
          <strong>Obmedzenie na dobu nájmu.</strong> Podnájom aj tak
          podľa <Zakon>§ 2277</Zakon> končí s nájmom, ale napísané je to jasnejšie — najmä pre
          podnájomníka, ktorý zmluvu uvidí.
        </Polozka>
        <Polozka>
          <strong>Doloženie podnájomnej zmluvy.</strong> Budeš vedieť, za koľko sa v tvojom byte
          býva a kto tam je.
        </Polozka>
      </Seznam>

      <H2 id="co-dal">Čo si pri podnájme postrážiť</H2>
      <Seznam>
        <Polozka>
          <strong>Zálohy na služby.</strong> Ak sa zmení počet osôb, prestanú sedieť. Vodu a odpad
          <OdkazHeslo slug="rozuctovani"> rozúčtovávaš</OdkazHeslo> podľa osôb a nedoplatok
          sa vymáha horšie než vyššia záloha.
        </Polozka>
        <Polozka>
          <strong>Zábezpeka kryje dlh nájomcu.</strong> Podnájomník ti podľa práva nedlží nič —
          dlží nájomcovi. Zo <OdkazClanek slug="jistota-kauce">zábezpeky</OdkazClanek> si teda
          strhávaš to, čo dlží nájomca, vrátane škody spôsobenej podnájomníkom.
        </Polozka>
        <Polozka>
          <strong>Nejednaj s podnájomníkom ako s nájomcom.</strong> Neprijímaj od neho platby
          priamo a nedohováraj s ním podmienky užívania. Mohol by z toho vzniknúť dojem, že medzi
          vami vznikol nájomný vzťah.
        </Polozka>
        <Polozka>
          <strong>Krátkodobé ubytovanie nie je podnájom.</strong> Je to ubytovacia služba s inými
          povinnosťami a v nájomnej zmluve sa vylučuje zvlášť —
          pozri <OdkazClanek slug="kratkodoby-pronajem">článok o krátkodobom prenájme</OdkazClanek>.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Súhlas s podnájmom aj podnájomnú zmluvu si ulož k nájomnej zmluve v Housiu. O dva roky,
          keď sa bude riešiť, kto v byte vlastne býval a odkedy, to bude jediné miesto, kde to nájdeš.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7. 10. 2026" zdroje={META.zdroje} />
    </>
  )
}
