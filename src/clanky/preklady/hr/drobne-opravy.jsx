import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'drobne-opravy',
  nadpis: 'Sitni popravci u najmu u Češkoj od 2026.: novi limiti i što plaća najmoprimac',
  perex: 'Od siječnja 2026. najmoprimac plaća sitne popravke do 1.500 CZK i godišnje najviše 150 CZK po četvornom metru stana. Što se smatra sitnim popravkom, kako pratiti godišnji limit i kada plaćaš ti.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'zmena', nadpis: 'Što se promijenilo od 1. 1. 2026.' },
    { id: 'udrzba', nadpis: 'Redovito održavanje: uvijek najmoprimac' },
    { id: 'vycet', nadpis: 'Sitni popravci prema popisu' },
    { id: 'castka', nadpis: 'Sitni popravci prema iznosu' },
    { id: 'strop', nadpis: 'Godišnji limit i kako ga računati' },
    { id: 'smlouva', nadpis: 'Što s tim u ugovoru' },
    { id: 'pronajimatel', nadpis: 'Što ostaje na tebi' },
  ],
  faq: [
    {
      otazka: 'Koliki je od 2026. limit za sitni popravak?',
      odpoved: 'Popravak koji uredba izričito ne navodi sitan je kad trošak za njega ne prelazi 1.500 CZK. Do 2025. to je bilo 1.000 CZK. Povezani popravci iste stvari koji vremenski slijede jedan za drugim zbrajaju se.',
    },
    {
      otazka: 'Koliki je godišnji limit sitnih popravaka po stanu?',
      odpoved: 'Najviše 150 CZK po četvornom metru podne površine po kalendarskoj godini, prije 100 CZK. Kod stana od 60 m² to je 9.000 CZK godišnje. Ono što je iznad limita više nije sitni popravak i plaća ga najmodavac.',
    },
    {
      otazka: 'Plaća li najmoprimac i dolazak majstora?',
      odpoved: 'Da. Troškovi prijevoza ne uračunavaju se u limit i najmoprimac ih plaća dodatno. Od 2026. uredba to izričito kaže i za godišnji limit.',
    },
    {
      otazka: 'Vrijede li novi limiti i za ugovore sklopljene prije 2026.?',
      odpoved: 'Ako se ugovor poziva na uredbu vlade, novi limiti vrijede automatski. Ako je u njemu upisan fiksni iznos, primjerice „sitni popravci do 1.000 CZK”, sporno je vrijedi li i dalje taj iznos. Novela nema prijelazne odredbe, pa se isplati to razjasniti dodatkom.',
    },
    {
      otazka: 'Tko plaća popravak radijatora ili cijevi grijanja?',
      odpoved: 'Najmodavac. Uredba popravke radijatora i razvoda centralnog grijanja izričito izuzima iz sitnih popravaka, pa ih najmoprimac ne plaća bez obzira na iznos.',
    },
  ],
  zdroje: [
    '§ 2257 Građanskog zakonika',
    'Uredba vlade br. 308/2015 Zb., u verziji Uredbe br. 493/2025 Zb. (na snazi od 1. 1. 2026.)',
  ],
}

export default function DrobneOpravy() {
  return (
    <>
      <Perex>
        Slavina kaplje, utičnica ne radi, pukla je kvaka. Tko će to platiti? Kod najma stana to ne rješava
        dogovor uz kavu, nego uredba vlade — a ona se od 1. siječnja 2026. prvi put nakon deset godina
        promijenila. Limiti su porasli za polovicu, a tko u ugovoru ima upisane stare iznose, trebao bi obratiti pozornost.
      </Perex>

      <Shrnuti>
        <li>Sitni popravak (drobná oprava) od 2026. je svaki popravak do 1.500 CZK te uz to navedeni popravci bez obzira na cijenu.</li>
        <li>Godišnje najmoprimac plaća sitne popravke najviše do 150 CZK po m² stana. Ono što je iznad, plaćaš ti.</li>
        <li>Dolazak majstora najmoprimac plaća dodatno i ne uračunava se u limit.</li>
        <li>U ugovoru se pozivaj na uredbu u važećoj verziji, a ne na fiksni iznos.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="zmena">Što se promijenilo od 1. 1. 2026.</H2>
      <Tabulka
        hlavicka={['', 'Do kraja 2025.', 'Od 1. 1. 2026.']}
        radky={[
          ['Limit jednog popravka', '1.000 CZK', '1.500 CZK'],
          ['Godišnji limit po stanu', '100 CZK/m²', '150 CZK/m²'],
          ['Stan 50 m² — godišnji limit', '5.000 CZK', '7.500 CZK'],
          ['Dolazak majstora', 'najmoprimac, izvan limita', 'najmoprimac, izvan limita (sada izričito i za godišnji limit)'],
        ]}
      />
      <P>
        Novela ima broj 493/2025 Zb. i mijenja izvornu Uredbu br. 308/2015 Zb. Popis sitnih popravaka
        ostao je isti. Promijenili su se samo iznosi i nekoliko formulacija. Prijelaznih odredbi novela nema,
        pa novi limiti vrijede od siječnja za sve popravke.
      </P>

      <H2 id="udrzba">Redovito održavanje: uvijek najmoprimac</H2>
      <P>
        Prije nego što dođeš do popravaka, zapamti da redovito održavanje (běžná údržba) najmoprimac plaća uvijek i bez limita.
        Tu spadaju bojenje zidova, popravak žbuke, tapeciranje, čišćenje podova i obloga, čišćenje
        začepljenih odvoda do vertikalnih vodova, provjera detektora dima uključujući zamjenu baterije
        ili redovito čišćenje štednjaka, nape ili kotla.
      </P>
      <Ramecek druh="priklad">
        <p>
          Najmoprimac se iseljava nakon četiri godine i zidovi su prljavi. Bojenje je redovito održavanje,
          ali prljava boja nakon godina ujedno je <OdkazHeslo slug="bezne-opotrebeni">uobičajeno
          trošenje (běžné opotřebení)</OdkazHeslo>, koje ne možeš odbiti od jamčevine (kauce). Odbiti se može tek oštećenje iznad
          uobičajene uporabe: rupe od desetaka tiplova, šaranje, plijesan zbog zanemarenog prozračivanja.
        </p>
      </Ramecek>

      <H2 id="vycet">Sitni popravci prema popisu</H2>
      <P>
        Ove popravke najmoprimac plaća <strong>bez obzira na to koliko stoje</strong>. Moraju ipak
        stati u godišnji limit. Popis je u § 4 uredbe, ukratko:
      </P>
      <Seznam>
        <Polozka><strong>Podovi:</strong> popravci gornjih slojeva i podnih obloga, zamjena pragova i letvica.</Polozka>
        <Polozka><strong>Vrata i prozori:</strong> pojedini dijelovi, okovi, kvake, brave uključujući elektroničko otvaranje, rolete i žaluzine unutar stana.</Polozka>
        <Polozka><strong>Elektrika:</strong> prekidači, utičnice, osigurači, zvona, interfoni, podatkovne i TV utičnice, žarulje i izvori svjetla.</Polozka>
        <Polozka><strong>Voda i plin:</strong> zaporni ventili i armature (osim glavnog ventila stana), sifoni, separatori masti.</Polozka>
        <Polozka><strong>Mjerni uređaji:</strong> popravci i ovjera stanskih vodomjera i mjerila topline, detektora dima i termostata.</Polozka>
        <Polozka><strong>Kuhinja i kupaonica:</strong> slavine, tuševi, bojleri, umivaonici, kade, sudoperi, vodokotlići, štednjaci, pećnice, nape, kuhinjski element i ugradbeni ormari.</Polozka>
        <Polozka><strong>Grijanje u stanu:</strong> peći, etažni kotlovi, dimovodi, regulacijske armature i termostati etažnog grijanja.</Polozka>
        <Polozka><strong>Sitni dijelovi</strong> svih stvari iz posljednje dvije točke.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Radijatori i razvodi centralnog grijanja nisu sitni popravak</strong>, čak ni kad
          stoje par stotina kruna. Uvijek ih plaća najmodavac, odnosno zajednica vlasnika (SVJ).
        </p>
      </Ramecek>

      <H2 id="castka">Sitni popravci prema iznosu</H2>
      <P>
        Sve što nije na popisu sitni je popravak onda kad trošak ne prelazi 1.500 CZK.
        Pazi na dva pravila:
      </P>
      <Seznam>
        <Polozka>
          <strong>Povezani popravci se zbrajaju.</strong> Kad se ista stvar popravlja više puta zaredom
          i popravci su međusobno povezani, odlučuje njihov zbroj. Ne može se dakle popravak od 2.400 CZK
          podijeliti na dva računa po 1.200 CZK.
        </Polozka>
        <Polozka>
          <strong>Prijevoz se ne računa.</strong> Popravak od 1.400 CZK plus 500 CZK za izlazak na teren i dalje je
          sitni popravak. Izlazak na teren najmoprimac plaća dodatno.
        </Polozka>
      </Seznam>
      <H3>Primjer</H3>
      <Ramecek druh="priklad">
        <p>
          Perilica posuđa u stanu od 55 m² prestane pumpati vodu. Perilice posuđa nema na popisu iz § 4, pa odlučuje iznos.
          Zamjena pumpe stoji 1.300 CZK, a izlazak na teren 450 CZK. To je sitni popravak i najmoprimac plaća
          1.750 CZK. Da je popravak stajao 1.900 CZK, cijeli ga plaćaš ti. Ne dijeli se na 1.500 CZK za
          najmoprimca i ostatak za tebe.
        </p>
      </Ramecek>

      <H2 id="strop">Godišnji limit i kako ga računati</H2>
      <P>
        Zbroj svih sitnih popravaka za kalendarsku godinu ne smije prijeći 150 CZK po četvornom metru
        podne površine. Ono što je iznad limita više nije sitni popravak i plaća ga najmodavac.
      </P>
      <Zakon>
        U podnu površinu računa se stan i prostori koje koristi samo najmoprimac, primjerice podrum.
        Podrumi koji nisu prostorija te balkoni, lođe i terase računaju se samo s polovicom površine.
      </Zakon>
      <Tabulka
        hlavicka={['Stan', 'Površina koja se računa', 'Godišnji limit 2026.']}
        radky={[
          ['garsonijera (1+kk), 30 m²', '30 m²', '4.500 CZK'],
          ['dvosobni (2+1), 55 m² + balkon 6 m²', '58 m²', '8.700 CZK'],
          ['trosobni (3+1), 75 m² + podrum 4 m² (nije prostorija)', '77 m²', '11.550 CZK'],
        ]}
      />
      <P>
        U praksi se limit rijetko prijeđe. Ali kad najmoprimac prijavi treći popravak u godini, isplati
        se imati pri ruci koliko je ove godine već platio. Inače završiš u sporu u kojem nijedan nema brojke.
      </P>

      <H2 id="smlouva">Što s tim u ugovoru</H2>
      <Seznam>
        <Polozka>
          <strong>Pozivaj se na uredbu „u važećoj verziji”.</strong> Limiti se tada sami pomiču
          sa svakom novelom i ugovor ne moraš mijenjati.
        </Polozka>
        <Polozka>
          <strong>Fiksni iznos u starom ugovoru je rizik.</strong> Kad imaš napisano „sitni popravci
          do 1.000 CZK”, sporno je ne vrijedi li i dalje taj iznos. Novela to ne rješava. Sigurniji je
          <OdkazClanek slug="dodatek-ke-smlouve"> dodatak</OdkazClanek> s pozivom na uredbu.
        </Polozka>
        <Polozka>
          <strong>Na najmoprimca ne prenosiš više nego što zakon dopušta.</strong> Odredba da najmoprimac
          plaća sve popravke do 5.000 CZK je na njegovu štetu i ne primjenjuje se.
        </Polozka>
        <Polozka>
          <strong>Dogovori kako se popravci prijavljuju.</strong> Najmoprimac ima obvezu prijaviti nedostatak bez
          nepotrebnog odgađanja. Ugovor može reći kamo i kako, primjerice e-mailom s fotografijom.
        </Polozka>
      </Seznam>
      <P>
        Potpun popis onoga što ide u ugovor nalazi se u članku
        o <OdkazClanek slug="najemni-smlouva">ugovoru o najmu</OdkazClanek>.
      </P>

      <H2 id="pronajimatel">Što ostaje na tebi</H2>
      <Seznam>
        <Polozka>popravci iznad 1.500 CZK koji nisu na popisu,</Polozka>
        <Polozka>sve iznad godišnjeg limita,</Polozka>
        <Polozka>radijatori i razvodi centralnog grijanja,</Polozka>
        <Polozka>zamjene stvari na kraju vijeka trajanja, primjerice starog bojlera ili hladnjaka,</Polozka>
        <Polozka>
          <OdkazClanek slug="povinne-revize">obvezni tehnički pregledi</OdkazClanek> plina, elektroinstalacija
          i dimnjaka.
        </Polozka>
      </Seznam>
      <P>
        Popravci koje plaćaš ti kod najma su porezno priznat izdatak ako primjenjuješ stvarne
        izdatke. Zato čuvaj račune. Više u članku
        o <OdkazClanek slug="dane-z-pronajmu">porezima na najam</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          U Housiu uz svaki stan bilježiš izdatke, uključujući popravke s računom. Na kraju godine vidiš
          što je išlo na tebe, a što na najmoprimca, a podloge za poreznu prijavu dobiješ jednim izvozom.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. prosinca 2026." zdroje={META.zdroje} />
    </>
  )
}
