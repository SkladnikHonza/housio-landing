import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'jistota-kauce',
  nadpis: 'Jamčevina za najam stana u Češkoj: koliko smiješ uzeti, što odbiti i kada vratiti',
  perex: 'Jamčevina je najčešći izvor svađe na kraju najma. Koliko smije iznositi, kako se računaju kamate, što je uobičajeno trošenje i kako dokazati da je štetu prouzročio najmoprimac.',
  tema: 'smlouva',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kolik', nadpis: 'Koliko smije iznositi jamčevina' },
    { id: 'uroky', nadpis: 'Kamate na jamčevinu' },
    { id: 'zcoho', nadpis: 'Što smiješ odbiti' },
    { id: 'opotrebeni', nadpis: 'Uobičajeno trošenje ili šteta' },
    { id: 'vraceni', nadpis: 'Kada i kako vratiti jamčevinu' },
    { id: 'spor', nadpis: 'Kad se ne dogovorite' },
  ],
  faq: [
    {
      otazka: 'Koliko smije iznositi jamčevina za najam stana?',
      odpoved: 'Jamčevina zajedno s eventualnom ugovornom kaznom ne smije ukupno premašiti trostruku mjesečnu najamninu. U izračun se uzima najamnina bez predujmova za usluge.',
    },
    {
      otazka: 'Moram li na jamčevinu plaćati kamate?',
      odpoved: 'Da. Najmoprimac ima pravo na kamate na jamčevinu od trenutka kad ju je dao, i to najmanje u visini zakonske stope. Pravo nastaje na temelju zakona, čak i ako ugovor o njemu šuti.',
    },
    {
      otazka: 'Mogu li od jamčevine odbiti neplaćenu najamninu tijekom najma?',
      odpoved: 'Jamčevina služi kao osiguranje dugova i u pravilu se prebija pri završetku najma. Ako je iskoristiš ranije, u ugovoru ugovori i obvezu najmoprimca da jamčevinu nadoknadi — inače ostaješ bez osiguranja.',
    },
    {
      otazka: 'Do kada moram vratiti jamčevinu?',
      odpoved: 'Pri završetku najma, nakon prebijanja onoga što ti najmoprimac duguje. U praksi se isplati u ugovoru ugovoriti konkretan rok — obično do 30 dana od predaje stana ili do obračuna usluga, ako se čeka na zadnja očitanja.',
    },
    {
      otazka: 'Mogu li od jamčevine odbiti krečenje?',
      odpoved: 'Samo ako prelazi uobičajeno trošenje — primjerice nakon pušenja ili oštećenja zidova. Krečenje nakon nekoliko godina stanovanja uobičajeno je održavanje i ne može se paušalno odbijati.',
    },
  ],
  zdroje: ['§ 2254 Građanskog zakonika', 'Uredba Vlade br. 308/2015 Zb., u tekstu Uredbe br. 493/2025 Zb.'],
}

export default function JistotaKauce() {
  return (
    <>
      <Perex>
        Jamčevina (jistota) — u svakodnevnom govoru kaucija (kauce) — najčešći je izvor svađe na kraju
        najma. Zakon o njoj ima tek nekoliko pravila, ali jasnih: gornju granicu, kamate i obvezu da
        vratiš ono što ti ne pripada.
      </Perex>

      <Shrnuti>
        <li>Jamčevina i ugovorna kazna zajedno najviše trostruka mjesečna najamnina.</li>
        <li>Iz jamčevine pokrivaš dug za najamninu, za usluge i štetu iznad uobičajenog trošenja.</li>
        <li>Najmoprimac po zakonu ima pravo na kamate od trenutka davanja jamčevine.</li>
        <li>Bez zapisnika o primopredaji nećeš dokazati da je šteta nastala za vrijeme najmoprimca.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kolik">Koliko smije iznositi jamčevina</H2>
      <P>
        Prema <Zakon>§ 2254</Zakon> jamčevina zajedno s eventualnom ugovornom kaznom smije iznositi
        najviše<strong> trostruku mjesečnu najamninu</strong>. Računa se najamnina, a ne najamnina plus
        predujmovi za usluge — to je razlika koja se u praksi često brka.
      </P>
      <Tabulka
        hlavicka={['Najamnina', 'Predujmovi', 'Najviša jamčevina + kazna']}
        radky={[
          ['15.000 CZK', '3.500 CZK', '45.000 CZK'],
          ['20.000 CZK', '4.000 CZK', '60.000 CZK'],
          ['28.000 CZK', '5.000 CZK', '84.000 CZK'],
        ]}
      />
      <P>
        Mogućnost ugovaranja ugovorne kazne vratila se u zakon izmjenom koja je stupila na snagu
        1. srpnja 2020. — upravo s tom zajedničkom gornjom granicom. Ako dakle uzmeš jamčevinu u punom
        iznosu triju najamnina, za ugovornu kaznu više nema prostora.
      </P>

      <H2 id="uroky">Kamate na jamčevinu</H2>
      <P>
        Najmoprimac ima pravo na kamate na jamčevinu od trenutka kad ju je dao, najmanje u visini
        zakonske stope. Pravo nastaje na temelju zakona — ne mora biti u ugovoru i ne može se isključiti.
      </P>
      <Ramecek druh="pozor">
        <p>
          Na kamate se pri vraćanju često zaboravlja, a najmoprimci ih danas znaju izračunati. Isplati se
          držati jamčevinu na odvojenom računu i pri vraćanju poslati jednostavan izračun: iznos,
          razdoblje, stopa, kamata.
        </p>
      </Ramecek>

      <H2 id="zcoho">Što smiješ odbiti</H2>
      <Seznam>
        <Polozka><strong>dugovanu najamninu</strong> i dugovane predujmove za usluge,</Polozka>
        <Polozka><strong>dug iz obračuna</strong> usluga,</Polozka>
        <Polozka><strong>štetu na stanu i opremi</strong> iznad uobičajenog trošenja,</Polozka>
        <Polozka><strong>troškove odvoza stvari</strong> koje je najmoprimac ostavio u stanu,</Polozka>
        <Polozka><strong>ugovornu kaznu</strong>, ako je valjano ugovorena.</Polozka>
      </Seznam>
      <P>
        Svaki odbitak moraš moći dokazati — računom, fotografijom, očitanjem brojila. Obična tvrdnja
        „stan je bio uništen“ na sudu ne prolazi.
      </P>

      <H2 id="opotrebeni">Uobičajeno trošenje ili šteta</H2>
      <Tabulka
        hlavicka={['Uobičajeno trošenje (snosiš ti)', 'Šteta (snosi najmoprimac)']}
        radky={[
          ['Izblijedjela boja zidova nakon nekoliko godina', 'Mnoštvo rupa od tipli, zidovi požutjeli od dima'],
          ['Istrošen pod u prolaznom dijelu', 'Probijen ili izrezan pod, mrlje od vode'],
          ['Dotrajala brtva, slavina koja kapa', 'Odlomljena slavina, napuknut umivaonik'],
          ['Prirodno starenje kuhinjskih elemenata', 'Iščupana vratašca, progorena radna ploča'],
        ]}
      />
      <P>
        Uobičajeno održavanje i sitne popravke po zakonu snosi najmoprimac — što to točno jest, određuje
        Uredba Vlade br. 308/2015 Zb. Od 1. siječnja 2026. sitni popravak je onaj do 1.500 CZK, a godišnje
        najmoprimac plaća najviše 150 CZK po kvadratnom metru stana. Veliki popravci i zamjene na kraju
        vijeka trajanja tvoja su stvar.
      </P>
      <P>
        Bez <OdkazClanek slug="predavaci-protokol">zapisnika o primopredaji</OdkazClanek> s fotografijama
        nećeš dokazati u kakvom je stanju stan bio na početku — a onda ne možeš odbiti gotovo ništa.
      </P>

      <H2 id="vraceni">Kada i kako vratiti jamčevinu</H2>
      <Seznam cislovany>
        <Polozka><strong>Preuzmi stan uz zapisnik</strong> i upiši stanja brojila.</Polozka>
        <Polozka><strong>Izračunaj dugove</strong> — najamnina, predujmovi, dug iz obračuna, dokazana šteta.</Polozka>
        <Polozka><strong>Izračunaj kamate</strong> na jamčevinu za razdoblje u kojem si je držao.</Polozka>
        <Polozka><strong>Pošalji pisani obračun jamčevine</strong> — koliko je bilo, što je odbijeno i zašto, koliko se vraća.</Polozka>
        <Polozka><strong>Ostatak uplati na račun</strong> u roku koji imate u ugovoru.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Jamčevina 50.000 CZK. Najmoprimac duguje zadnji mjesec najamnine 20.000 CZK i dug iz obračuna
          3.400 CZK. Razbijeni umivaonik prema računu stajao je 4.200 CZK. Kamate za tri godine iznose
          prema izračunu 2.100 CZK.
        </p>
        <p>
          Vraćaš 50.000 − 20.000 − 3.400 − 4.200 + 2.100 = <strong>24.500 CZK</strong>,
          a uz to prilažeš račun i obračun.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Ako čekaš na zadnji obračun usluga, ne zadržavaj cijelu jamčevinu. Razumno je vratiti dio koji
          očito neće trebati, a ostatak obračunati nakon obračuna usluga — i imati takav postupak opisan
          u ugovoru.
        </p>
      </Ramecek>

      <H2 id="spor">Kad se ne dogovorite</H2>
      <P>
        Najmoprimac može zadržanu jamčevinu utjerivati kao svaku drugu tražbinu. Dokazni položaj u takvom
        sporu je jednostavan: pobjeđuje onaj tko ima papire. Zapisnik pri useljenju, zapisnik pri
        iseljenju, fotografije, računi i dostavljeni obračun jamčevine.
      </P>

      <Ramecek druh="housio">
        <p>
          U Housiu uz ugovor imaš upisan iznos jamčevine i datum kad si je primio, pa pri završetku
          najma ne pretražuješ stare e-mailove. Zajedno s pregledom stvarno primljenih uplata iz toga
          obračun jamčevine složiš za nekoliko minuta.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          Ne želiš to računati ručno? Upotrijebi <OdkazKalkulacka slug="urok-z-kauce">kalkulator kamata na jamčevinu</OdkazKalkulacka> —
          računa izravno u pregledniku, ništa se nikamo ne šalje.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. prosinca 2026." zdroje={META.zdroje} />
    </>
  )
}
