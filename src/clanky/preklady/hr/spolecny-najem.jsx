import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'spolecny-najem',
  nadpis: 'Zajednički najam u Češkoj: više ljudi na ugovoru i jedan od njih odlazi',
  perex: 'Tri studenta na jednom ugovoru izgledaju kao sigurnost — plaćaju jedni za druge. Dok jedan ne ode, a preostala dvojica ne kažu da za njega neće plaćati. Što zakon zaista kaže i kako to riješiti unaprijed.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'co-to-je', nadpis: 'Što znači zajednički najam' },
    { id: 'dluh', nadpis: 'Tko ti duguje kad jedan ne plati' },
    { id: 'odchod', nadpis: 'Jedan od najmoprimaca želi otići' },
    { id: 'vypoved', nadpis: 'Otkaz kod zajedničkog najma' },
    { id: 'manzele', nadpis: 'Bračni drugovi su poseban slučaj' },
    { id: 'smlouva', nadpis: 'Što ugovoriti unaprijed' },
  ],
  faq: [
    {
      otazka: 'Mogu li cijelu najamninu naplatiti od jednog od zajedničkih najmoprimaca?',
      odpoved: 'Samo ako ste solidarnu obvezu ugovorili u ugovoru. Zakon kaže da zajednički najmoprimci imaju jednaka prava i obveze te da se na odgovarajući način primjenjuju odredbe o ortaštvu (společnost) — iz toga se izvodi prije podijeljena obveza. Bez izričite odredbe od jednog najmoprimca dakle naplatiš njegov udio, a ne cijeli iznos.',
    },
    {
      otazka: 'Kako jedan od zajedničkih najmoprimaca istupa iz ugovora?',
      odpoved: 'Sporazumom svih strana, dakle dodatkom koji potpišeš ti i svi najmoprimci. Sam od sebe iz zajedničkog najma ne može istupiti — najam je jedan i odnosi se na sve. Jednostrani otkaz okončava cijeli najam, a ne samo njegov dio.',
    },
    {
      otazka: 'Može li novi cimer pristupiti ugovoru?',
      odpoved: 'Da. Zakon s tim izričito računa: zajedničkim najmoprimcem postaje i osoba koja uz suglasnost strana pristupi ugovoru. U praksi to znači dodatak koji potpisuješ ti i svi postojeći najmoprimci.',
    },
    {
      otazka: 'Kome vraćam jamčevinu kad najmoprimci odlaze postupno?',
      odpoved: 'Jamčevinu si primio jednom i vraćaš je jednom, na kraju najma. Kome točno, ugovori već u ugovoru — inače ćeš na kraju rješavati spor između ljudi s kojima nemaš ništa zajedničko. Najjednostavnije je odrediti jedan račun za povrat.',
    },
    {
      otazka: 'Moram li dati otkaz svim zajedničkim najmoprimcima?',
      odpoved: 'Da. Najam je jedan, pa otkaz mora biti dostavljen svakome od njih. Ako jednome ne bude dostavljen, otkaz ne vrijedi — a tromjesečni rok računa se ponovno tek nakon uredne dostave svima.',
    },
    {
      otazka: 'Je li zajednički najam povoljniji od jednog najmoprimca i podnajmoprimaca?',
      odpoved: 'Za tebe u pravilu da: imaš ugovorni odnos sa svakim tko živi u stanu i svaki od njih odgovara za ono što koristi. Kod jednog najmoprimca s podnajmoprimcima imaš odnos samo s njim i sve rješavaš preko njega.',
    },
  ],
  zdroje: ['§ 2270 i § 2271 Građanskog zakonika', '§ 745 i § 2272 Građanskog zakonika'],
}

export default function SpolecnyNajem() {
  return (
    <>
      <Perex>
        Zajednički najam (společný nájem) izgleda kao osiguranje — kad jedan ne plati, doplate ostali. Samo što to
        iz zakona samo po sebi ne proizlazi. Moraš to ugovoriti, a većina ugovora to ne rješava.
      </Perex>

      <Shrnuti>
        <li>Zajednički najam nastaje kad ugovor potpiše više osoba.</li>
        <li>Solidarna obveza ne proizlazi iz zakona — mora biti u ugovoru.</li>
        <li>Jedan najmoprimac može otići samo sporazumno, a ne sam.</li>
        <li>Otkaz mora dobiti svaki od njih, inače ne vrijedi.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">Što znači zajednički najam</H2>
      <P>
        Prema <Zakon>§ 2270</Zakon> zajedničkim najmoprimcima postaju svi koji sklope ugovor o najmu
        s najmodavcem. Isto vrijedi za onoga tko ugovoru kasnije uz suglasnost strana
        pristupi. <Zakon>§ 2271</Zakon> tome dodaje da zajednički najmoprimci imaju jednaka prava
        i obveze te da se na odgovarajući način primjenjuju odredbe o ortaštvu (společnost).
      </P>
      <P>
        Bitno je što iz toga <strong>ne proizlazi</strong>: da bi ti svaki od njih dugovao cijelu
        najamninu. Iz odgovarajuće primjene pravila o ortaštvu prije se izvodi da sudjeluju
        jednakim dijelovima. Kad dakle tri studenta plaćaju 21.000 CZK, a jedan prestane slati svojih
        7.000 CZK, bez daljnjega nemaš pravo tražiti od preostale dvojice da to doplate.
      </P>
      <Ramecek druh="pozor">
        <p>
          Ovo je najčešća zabluda kod studentskih stanova. Najmodavac misli da ima tri dužnika
          za cijeli iznos, a zapravo ima tri dužnika za trećinu. Ispraviti se to može jednom
          rečenicom u ugovoru — vidi posljednje poglavlje.
        </p>
      </Ramecek>

      <H2 id="dluh">Tko ti duguje kad jedan ne plati</H2>
      <Tabulka
        hlavicka={['', 'Bez odredbe u ugovoru', 'Sa solidarnom obvezom']}
        radky={[
          ['Od koga naplaćuješ', 'od svakoga njegov udio', 'od bilo koga cijeli dugovani iznos'],
          ['Kad jedan nestane', 'njegov udio naplaćuješ od njega', 'doplate ostali, ti ne rješavaš tko'],
          ['Obračun među najmoprimcima', 'ne tiče te se', 'ne tiče te se'],
          ['Jamčevina', 'pokriva dug svih zajedno', 'pokriva dug svih zajedno'],
        ]}
      />
      <P>
        Praktična razlika je golema i pokazuje se točno u trenutku kad jedan od najmoprimaca
        postane nedostupan. Postupak kod duga opisuje
        članak <OdkazClanek slug="neplatici-najemnik">o najmoprimcu koji ne plaća</OdkazClanek> —
        kod zajedničkog najma samo dvaput provjeri kome točno šalješ poziv.
      </P>

      <H2 id="odchod">Jedan od najmoprimaca želi otići</H2>
      <P>
        To kod dijeljenog stanovanja rješava gotovo svatko. A zakon na to nema odgovor — najam je jedan
        i iz njega se ne možeš „odjaviti”.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Sporazum svih strana.</strong> Jedini čist put. Dodatak u kojem najmoprimac koji odlazi
          istupa iz ugovora, a ostali nastavljaju najam, potpisan od tebe i svih njih.
          Što dodatak treba sadržavati, objašnjava <OdkazClanek slug="dodatek-ke-smlouve">članak o dodacima</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Pristupanje zamjene.</strong> Novi cimer postaje zajednički najmoprimac
          ako se svi dogovore. To je isti dodatak, samo s jednim potpisom više. Pazi da
          novog najmoprimca trebaš <OdkazClanek slug="provereni-najemnika">provjeriti</OdkazClanek> jednako
          kao i prvoga — to nije formalnost.
        </Polozka>
        <Polozka>
          <strong>Ništa ne potpišeš.</strong> Tada najmoprimac koji odlazi ostaje najmoprimac u svemu:
          i dalje ima obvezu plaćati i i dalje ima pravo koristiti stan. To je obično neugodno za sve
          i najčešće završi otkazom cijelog najma.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Tri najmoprimca, ugovor na dvije godine. Nakon godinu dana jedan odlazi na Erasmus i želi izaći iz ugovora.
          Ispravno: dodatak u kojem on istupa, ulazi četvrti, i sva četvorica plus ti ga
          potpisujete. Pogrešno: onaj koji odlazi pošalje ti e-mail „od rujna više ne živim tamo”. Time se
          ne događa ništa — i dalje je najmoprimac i i dalje ima obveze iz ugovora.
        </p>
      </Ramecek>

      <H2 id="vypoved">Otkaz kod zajedničkog najma</H2>
      <P>
        Najam je jedan, pa se otkaz odnosi na sve. Iz toga proizlaze dvije stvari na kojima otkazi
        padaju pred sudom:
      </P>
      <Seznam>
        <Polozka>
          <strong>Dostaviti moraš svakome.</strong> Nije dovoljno ubaciti jednu omotnicu u sandučić stana.
          Svaki zajednički najmoprimac mora dobiti otkaz — i ti to moraš moći dokazati.
          Ako ne dostaviš jednome, otkaz uopće ne proizvodi učinke.
        </Polozka>
        <Polozka>
          <strong>Poziv na otklanjanje povrede također svakome.</strong> Kod otkaza zbog povrede obveze
          prethodni pisani poziv je uvjet. Za njega vrijedi isto.
          Detalji u članku <OdkazClanek slug="vypoved-z-najmu">o otkazu najma</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Otkazni rok i ovdje je tri mjeseca i teče od prvog dana mjeseca koji slijedi nakon dostave
        — nakon dostave <strong>posljednjem</strong> od najmoprimaca.
      </P>

      <H2 id="manzele">Bračni drugovi su poseban slučaj</H2>
      <P>
        Kod bračnih drugova zajednički najam uređen je drugdje. Ako ugovor o najmu sklopi jedan od bračnih drugova za
        trajanja braka, prema <Zakon>§ 745</Zakon> nastaje zajedničko pravo najma za oboje —
        čak i ako je na ugovoru potpisan samo jedan.
      </P>
      <P>
        Za tebe to znači da je drugi bračni drug najmoprimac, iako ga nikad nisi vidio: otkaz
        i pozive moraš dostaviti obojici. Bračni drugovi mogu ugovoriti drukčije, ali takav sporazum moraš imati
        dokumentiran, inače računaj s tim da su najmoprimci dvoje.
      </P>

      <H2 id="smlouva">Što ugovoriti unaprijed</H2>
      <P>
        Zajednički najam za tebe je bolji od jednog najmoprimca s podnajmoprimcima — imaš odnos sa svakim
        tko živi u stanu. Ali stoji i pada s tri rečenice u ugovoru.
      </P>
      <Ramecek druh="vzor">
        <p>
          „Najmoprimci se obvezuju solidarno; najmodavac je ovlašten zahtijevati ispunjenje
          cijelog duga od bilo kojeg od njih. Promjena u osobama najmoprimaca, uključujući pristupanje novog
          najmoprimca i istupanje nekoga od njih, moguća je samo pisanim dodatkom koji potpisuju sve
          ugovorne strane. Jamčevina će nakon prestanka najma biti vraćena na račun br. … bez obzira na to
          tko ju je položio.”
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>Solidarna obveza</strong> je najvažnija. Bez nje od svakoga naplaćuješ samo
          njegov udio.
        </Polozka>
        <Polozka>
          <strong>Promjena samo dodatkom</strong> daje ti polugu da novog cimera možeš provjeriti
          prije nego što postane najmoprimac.
        </Polozka>
        <Polozka>
          <strong>Jedan račun za povrat jamčevine.</strong> Inače ćeš na kraju najma rješavati spor
          koji te se ništa ne tiče. Kako se jamčevina vraća i što se iz nje smije odbiti, objašnjava
          članak <OdkazClanek slug="jistota-kauce">o jamčevini (jistota)</OdkazClanek>; kamatu koja joj
          se na kraju najma pribroji izračunat će <OdkazKalkulacka slug="urok-z-kauce">kalkulator
          kamate na jamčevinu</OdkazKalkulacka>.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          U Housiu uz jedan ugovor vodiš sve najmoprimce i njihove kontakte, pa kod poziva ili
          otkaza znaš kome sve treba dostaviti. Uplate i jamčevina ostaju uz ugovor, a ne uz jednu
          osobu — i kad se sastav cimera promijeni, povijest ostaje dostupna.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7. listopada 2026." zdroje={META.zdroje} />
    </>
  )
}
