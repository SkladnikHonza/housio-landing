import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'predavaci-protokol',
  nadpis: 'Zapisnik o primopredaji stana u Češkoj: što upisati da ti ne zatreba',
  perex: 'Neobvezan papir koji odlučuje sporove o jamčevini. Što upisati, kako fotografirati, zašto su stanja brojila važnija od opisa zidova i kako izgleda zapisnik pri vraćanju stana.',
  tema: 'smlouva',
  datum: '2026-10-01',
  minut: 7,
  sekce: [
    { id: 'proc', nadpis: 'Zašto ga raditi ako nije obvezan' },
    { id: 'co', nadpis: 'Što ide u zapisnik' },
    { id: 'meridla', nadpis: 'Brojila: najvažniji redak zapisnika' },
    { id: 'fotky', nadpis: 'Kako fotografirati da to nečemu služi' },
    { id: 'konec', nadpis: 'Zapisnik pri vraćanju stana' },
    { id: 'chyby', nadpis: 'Što izbjegavati' },
  ],
  faq: [
    {
      otazka: 'Je li zapisnik o primopredaji obvezan?',
      odpoved: 'Nije, zakon ga ne zahtijeva. U praksi ipak odlučuje sporove o jamčevini i obračunu — bez njega nećeš dokazati u kakvom je stanju stan bio na početku ni kakva su bila stanja brojila.',
    },
    {
      otazka: 'Što ako najmoprimac odbije potpisati zapisnik?',
      odpoved: 'Bez potpisa zapisnik ima manju težinu, ali ne nultu — napravi fotodokumentaciju s datumom i pozovi svjedoka. Odbijanje potpisa samo je po sebi znak da u taj najam ne moraš ići.',
    },
    {
      otazka: 'Mora li zapisnik biti dio ugovora?',
      odpoved: 'Ne mora, ali je praktično. Kao prilog ugovoru jasno je na što se odnosi, a najmoprimac ga potpisuje zajedno s ugovorom.',
    },
    {
      otazka: 'Koliko dugo čuvati zapisnik i fotografije?',
      odpoved: 'Najmanje do podmirenja jamčevine i obračuna nakon završetka najma, a bolje i dulje. Sporovi o šteti mogu se pojaviti i s odmakom, a digitalna arhiva ništa ne košta.',
    },
  ],
  zdroje: ['praksa prema § 2235 i dalje Građanskog zakonika'],
}

export default function PredavaciProtokol() {
  return (
    <>
      <Perex>
        Zapisnik o primopredaji (předávací protokol) neobvezan je papir koji će odlučiti većinu sporova
        o jamčevini. Kad ga imaš, gotovo ti nikad ne zatreba — jer se nema oko čega svađati. Kad ga
        nemaš, plaćaš.
      </Perex>

      <Shrnuti>
        <li>Bez zapisnika nećeš dokazati da je šteta nastala za vrijeme najmoprimca i ne možeš je odbiti od jamčevine.</li>
        <li>Stanja brojila važnija su od opisa zidova — bez njih je prvi obračun procjena.</li>
        <li>Fotografiraj s datumom, cjelinu i detalj, i priloži fotografije zapisniku.</li>
        <li>Isti zapisnik napravi i pri vraćanju stana.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="proc">Zašto ga raditi ako nije obvezan</H2>
      <P>
        Na kraju najma rješavaju se dva pitanja: koliko je vode i grijanja najmoprimac potrošio i što
        je u stanu razbio. Na oboje odgovara zapisnik od prvog dana. Bez njega stoji tvrdnja protiv
        tvrdnje — a budući da teret dokaza snosi onaj tko želi nešto odbiti od jamčevine (jistota),
        izgubit ćeš ti.
      </P>
      <P>
        To je petnaest minuta posla pri predaji stana. Nije to formalnost za pravnike, nego dokaz
        prema kojem se računa novac.
      </P>

      <H2 id="co">Što ide u zapisnik</H2>
      <Seznam>
        <Polozka><strong>Datum i vrijeme primopredaje</strong> i tko je bio prisutan.</Polozka>
        <Polozka><strong>Oznaka stana</strong> i ugovora na koji se zapisnik odnosi.</Polozka>
        <Polozka><strong>Stanja svih brojila</strong> uključujući serijske brojeve.</Polozka>
        <Polozka><strong>Broj predanih ključeva</strong> od stana, zgrade, poštanskog sandučića, podruma i eventualnih čipova.</Polozka>
        <Polozka><strong>Popis opreme</strong> — uređaji s tipom, namještaj, rasvjeta.</Polozka>
        <Polozka><strong>Stanje prostorija</strong> kratko i konkretno, uključujući već postojeće nedostatke.</Polozka>
        <Polozka><strong>Stanje čistoće</strong> — kada je stan zadnji put okrečen, stanje podova.</Polozka>
        <Polozka><strong>Potpisi obiju strana</strong> i napomena da fotografije čine prilog.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          I postojeći nedostaci idu u zapisnik. Kad upišeš „napuknuta pločica u kupaonici“, štitiš
          time sebe i najmoprimca — i na kraju najma nećete se oko nje natezati.
        </p>
      </Ramecek>

      <H2 id="meridla">Brojila: najvažniji redak zapisnika</H2>
      <Tabulka
        hlavicka={['Brojilo', 'Što upisati', 'Zašto']}
        radky={[
          ['Hladna voda', 'stanje u m³ + serijski broj', 'raspodjela troškova vode i odvodnje'],
          ['Topla voda', 'stanje u m³ + serijski broj', 'topla voda raspodjeljuje se zasebno'],
          ['Struja', 'stanje + broj brojila + EAN', 'prijenos obračunskog mjesta'],
          ['Plin', 'stanje + broj plinomjera + EIC', 'prijenos obračunskog mjesta'],
          ['Grijanje / razdjelnici', 'stanje na razdjelnicima', 'razmjerna raspodjela troškova grijanja'],
        ]}
      />
      <P>
        Kad obračunsko mjesto glasi izravno na najmoprimca, prijenos kod dobavljača riješi isti dan kad
        i primopredaju — inače će ti stići račun za energiju koju je potrošio netko drugi.
      </P>

      <H2 id="fotky">Kako fotografirati da to nečemu služi</H2>
      <Seznam>
        <Polozka><strong>Svaku prostoriju iz kuta</strong>, da se vidi cjelina.</Polozka>
        <Polozka><strong>Detalj svakog upisanog nedostatka</strong> — i jednu fotografiju s odmakom, da bude jasno gdje se nalazi.</Polozka>
        <Polozka><strong>Zaslone brojila</strong> tako da budu čitljivi i brojevi i serijski broj.</Polozka>
        <Polozka><strong>Uređaje zajedno s tipskim pločicama.</strong></Polozka>
        <Polozka><strong>Bez filtara i uređivanja</strong> — originali s datumom snimanja.</Polozka>
      </Seznam>
      <P>
        Fotografije spremi tamo gdje ćeš ih naći i za tri godine. Mobitel se izgubi, e-mail se obriše.
      </P>

      <H2 id="konec">Zapisnik pri vraćanju stana</H2>
      <P>
        Isti postupak, samo obrnuto. Stan preuzmi osobno i uz zapisnik, upiši stanja brojila i stanje
        stana, preuzmi sve ključeve i dopiši što treba popraviti ili naknadno obračunati.
      </P>
      <Seznam cislovany>
        <Polozka>Prođi stan prema zapisniku od useljenja, stavku po stavku.</Polozka>
        <Polozka>Fotografiraj ista mjesta kao na početku.</Polozka>
        <Polozka>Upiši konačna stanja brojila i prijavi ih dobavljačima.</Polozka>
        <Polozka>Popiši što prelazi uobičajeno trošenje i neka to najmoprimac potpiše.</Polozka>
        <Polozka>U zapisnik navedi kada i kako ćeš podmiriti <OdkazClanek slug="jistota-kauce">jamčevinu</OdkazClanek>.</Polozka>
      </Seznam>

      <H2 id="chyby">Što izbjegavati</H2>
      <Seznam>
        <Polozka><strong>Općenite formulacije.</strong> „Stan je u dobrom stanju“ ne dokazuje ništa.</Polozka>
        <Polozka><strong>Nedostajući serijski brojevi brojila.</strong> Bez njih se ne vidi da je brojilo zamijenjeno.</Polozka>
        <Polozka><strong>Zapisnik bez potpisa.</strong> Nepotpisan papir na sudu ima upola manju težinu.</Polozka>
        <Polozka><strong>Fotografije bez datuma.</strong> Uvijek se može prigovoriti da su nastale tek kasnije.</Polozka>
        <Polozka><strong>Jedan primjerak.</strong> Oboje ga potpišete, oboje ga odnesete.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Zapisnik i fotografije u Housiu učitaš uz tu konkretnu nekretninu, pa ih ne tražiš u e-mailu
          od prije dvije godine. Stanja brojila upisuju se kao očitanja iz kojih se zatim
          računa <OdkazClanek slug="vyuctovani-sluzeb">obračun</OdkazClanek> — i sve to izlazi
          u jednom izvozu kad treba nešto dokazati.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1. listopada 2026." zdroje={META.zdroje} />
    </>
  )
}
