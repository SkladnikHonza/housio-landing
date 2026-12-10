import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dodatek-ke-smlouve',
  nadpis: 'Dodatok k nájomnej zmluve v Česku: kedy ho potrebuješ a čo doň patrí',
  perex: 'Čo sa dá zmeniť oznámením, čo len dodatkom a čo nejde ani s podpisom oboch strán. So vzorom a so zoznamom zmien, pri ktorých sa na dodatok najčastejšie zabúda.',
  tema: 'smlouva',
  datum: '2026-10-05',
  minut: 7,
  sekce: [
    { id: 'kdy', nadpis: 'Kedy dodatok potrebuješ a kedy nie' },
    { id: 'co-patri', nadpis: 'Čo do dodatku patrí' },
    { id: 'vzor', nadpis: 'Ako dodatok vyzerá' },
    { id: 'nejde', nadpis: 'Čo dodatkom nezmeníš ani s podpisom' },
    { id: 'chyby', nadpis: 'Najčastejšie chyby' },
  ],
  faq: [
    {
      otazka: 'Musí byť dodatok písomný?',
      odpoved: 'Áno. Nájomná zmluva na byt musí mať písomnú formu a rovnakú formu má mať aj jej zmena. Ústna dohoda o vyššom nájomnom sa na súde dokazuje veľmi ťažko.',
    },
    {
      otazka: 'Potrebujem dodatok na zmenu záloh na služby?',
      odpoved: 'Ak zmluva odkazuje na evidenčný list a umožňuje zmenu záloh písomným oznámením, dodatok nepotrebuješ. Bez tejto vety áno.',
    },
    {
      otazka: 'Ako predĺžiť nájom na dobu určitú?',
      odpoved: 'Dodatkom s novým dátumom konca, podpísaným pred uplynutím pôvodnej doby. Keď doba uplynie a nájomca býva ďalej tri mesiace bez tvojej výzvy na vypratanie, nájom sa obnoví sám — na rovnakú dobu, najviac na dva roky.',
    },
    {
      otazka: 'Môžem dodatkom zvýšiť nájomné?',
      odpoved: 'Dohodou oboch strán áno a je to najrýchlejšia cesta. Keď nájomca nesúhlasí, dodatok nevznikne a zostáva zákonný postup s návrhom, dvojmesačnou lehotou a stropom dvadsiatich percent za tri roky.',
    },
    {
      otazka: 'Koľko dodatkov môže zmluva mať?',
      odpoved: 'Koľko treba, ale po treťom sa oplatí uvažovať o novej zmluve. Číslované dodatky, ktoré sa navzájom prepisujú, sú častým zdrojom sporu o to, čo vlastne platí.',
    },
  ],
  zdroje: ['§ 2235 a nasl. českého Občianskeho zákonníka', '§ 564 českého Občianskeho zákonníka'],
}

export default function DodatekKeSmlouve() {
  return (
    <>
      <Perex>
        Dodatok (dodatek) je najjednoduchší spôsob, ako zmeniť podpísanú zmluvu — a zároveň vec, na
        ktorú sa najčastejšie zabúda. Polovica sporov medzi prenajímateľom a nájomcom stojí na tom,
        že sa strany na niečom dohodli ústne a po roku si to každá pamätá inak.
      </Perex>

      <Shrnuti>
        <li>Dodatok musí byť písomný a podpísaný oboma stranami.</li>
        <li>Zálohy na služby sa dajú meniť bez dodatku, ak na to zmluva pamätá evidenčným listom.</li>
        <li>Nájomné dodatkom zvýšiš len dohodou; bez súhlasu platí zákonný postup.</li>
        <li>Po treťom dodatku je čistejšie spísať novú zmluvu.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Kedy dodatok potrebuješ a kedy nie</H2>
      <Tabulka
        hlavicka={['Zmena', 'Stačí oznámenie?', 'Treba dodatok?']}
        radky={[
          ['Výška záloh na služby', 'áno, ak na to zmluva pamätá', 'inak áno'],
          ['Výška nájomného dohodou', 'nie', 'áno'],
          ['Predĺženie doby určitej', 'nie', 'áno'],
          ['Zmena počtu osôb v byte', 'oznamuje nájomca', 'nie'],
          ['Zmena čísla účtu prenajímateľa', 'áno, písomné oznámenie', 'nie'],
          ['Pristúpenie ďalšieho nájomcu', 'nie', 'áno'],
          ['Zmena výšky zábezpeky', 'nie', 'áno'],
        ]}
      />
      <P>
        Najviac práce ušetrí prvý riadok. Keď zmluva obsahuje vetu, že výška záloh sa stanovuje
        <OdkazHeslo slug="evidencni-list"> evidenčným listom</OdkazHeslo> a prenajímateľ ju môže
        zmeniť písomným oznámením s odôvodnením, nemusíš po každom vyúčtovaní zháňať podpis.
      </P>

      <H2 id="co-patri">Čo do dodatku patrí</H2>
      <Seznam>
        <Polozka><strong>Označenie pôvodnej zmluvy</strong> — dátum uzavretia a zmluvné strany, aby bolo jasné, čo sa mení.</Polozka>
        <Polozka><strong>Poradové číslo dodatku.</strong></Polozka>
        <Polozka><strong>Presne určený článok, ktorý sa mení</strong>, a jeho nové znenie celé — nie len „mení sa suma“.</Polozka>
        <Polozka><strong>Dátum účinnosti</strong> zmeny.</Polozka>
        <Polozka><strong>Veta, že ostatné dojednania zostávajú bez zmeny.</strong></Polozka>
        <Polozka><strong>Podpisy oboch strán</strong> a dátum podpisu.</Polozka>
      </Seznam>

      <H2 id="vzor">Ako dodatok vyzerá</H2>
      <Ramecek druh="vzor">
        <p><strong>Dodatok č. 1 k nájomnej zmluve zo dňa 14. 3. 2025</strong></p>
        <p>
          Zmluvné strany: [prenajímateľ] a [nájomca], uzavreli dňa 14. 3. 2025 nájomnú zmluvu
          k bytu č. 4, Opavská 3, Krnov. Dohodli sa na tejto zmene:
        </p>
        <p>
          Článok III ods. 1 zmluvy sa nahrádza týmto znením: „Nájomné je 21 500 Kč mesačne
          a je splatné vždy do 15. dňa príslušného kalendárneho mesiaca na účet prenajímateľa
          č. 123456789/0800.“
        </p>
        <p>
          Táto zmena nadobúda účinnosť dňom 1. 1. 2027. Ostatné dojednania zmluvy zostávajú bez
          zmeny. Dodatok je vyhotovený v dvoch rovnopisoch, každá strana dostane jeden.
        </p>
      </Ramecek>

      <H2 id="nejde">Čo dodatkom nezmeníš ani s podpisom</H2>
      <P>
        Dodatok je stále len zmluva, takže nemôže obísť to, čo zákon pri nájme bytu zakazuje:
      </P>
      <Seznam>
        <Polozka>Skrátiť zákonnú <OdkazHeslo slug="vypovedni-doba">výpovednú lehotu</OdkazHeslo> (výpovědní doba) alebo pridať výpovedné dôvody nad rámec zákona.</Polozka>
        <Polozka>Zvýšiť <OdkazHeslo slug="jistota">zábezpeku</OdkazHeslo> (jistota) spolu so zmluvnou pokutou nad trojnásobok mesačného nájomného.</Polozka>
        <Polozka>Vylúčiť právo nájomcu na úroky zo zábezpeky.</Polozka>
        <Polozka>Zakázať prihlásenie trvalého pobytu alebo prijatie blízkej osoby do domácnosti.</Polozka>
      </Seznam>
      <P>
        Na takéto dojednania sa neprihliada, aj keď ich nájomca podpíše. Zvyšok dodatku tým však
        nepadá — platí ďalej.
      </P>

      <H2 id="chyby">Najčastejšie chyby</H2>
      <Seznam cislovany>
        <Polozka><strong>Ústna dohoda.</strong> „Dohodli sme sa po telefóne“ sa po roku dokazuje mizerne.</Polozka>
        <Polozka><strong>Dodatok bez dátumu účinnosti.</strong> Potom sa strany hádajú, odkedy platí nová suma.</Polozka>
        <Polozka><strong>Zmena opísaná len rozdielom.</strong> Namiesto „nájomné sa zvyšuje o 1 500 Kč“ napíš celé nové znenie článku.</Polozka>
        <Polozka><strong>Predĺženie podpísané po uplynutí doby.</strong> Ak nájomca medzitým býval ďalej a ty si ho nevyzval na vypratanie, nájom sa mohol po troch mesiacoch sám obnoviť (na rovnakú dobu, najviac na dva roky) a dodatok potom rieši niečo iné, než si myslíš.</Polozka>
        <Polozka><strong>Dodatok, ktorý mení článok, ktorý už zmenil iný dodatok.</strong> Odkazuj vždy na aktuálne znenie.</Polozka>
      </Seznam>
      <P>
        Pri zvýšení nájomného bez súhlasu nájomcu dodatok nevznikne a treba ísť zákonnou cestou —
        tú rozoberám v článku <OdkazClanek slug="zvyseni-najmu">Ako zvýšiť nájomné</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          V Housiu vedieš zmluvu pri konkrétnej nehnuteľnosti aj s platnosťou a rozpisom platieb. Keď
          dodatok zmení nájomné od určitého dátumu, zapíšeš novú výšku a mesačné platby sa podľa nej
          prepočítajú — staršie mesiace zostanú na pôvodnej sume, takže evidencia zodpovedá tomu,
          čo naozaj platilo.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5. 10. 2026" zdroje={META.zdroje} />
    </>
  )
}
