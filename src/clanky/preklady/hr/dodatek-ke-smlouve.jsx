import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dodatek-ke-smlouve',
  nadpis: 'Dodatak ugovoru o najmu u Češkoj: kada ti treba i što u njega ide',
  perex: 'Što se može promijeniti obaviješću, što samo dodatkom, a što ne ide ni uz potpis obiju strana. S predloškom i popisom promjena kod kojih se na dodatak najčešće zaboravlja.',
  tema: 'smlouva',
  datum: '2026-10-05',
  minut: 7,
  sekce: [
    { id: 'kdy', nadpis: 'Kada ti dodatak treba, a kada ne' },
    { id: 'co-patri', nadpis: 'Što ide u dodatak' },
    { id: 'vzor', nadpis: 'Kako dodatak izgleda' },
    { id: 'nejde', nadpis: 'Što dodatkom ne promijeniš ni uz potpis' },
    { id: 'chyby', nadpis: 'Najčešće pogreške' },
  ],
  faq: [
    {
      otazka: 'Mora li dodatak biti u pisanom obliku?',
      odpoved: 'Da. Ugovor o najmu stana mora biti u pisanom obliku, a isti oblik treba imati i njegova izmjena. Usmeni dogovor o višoj najamnini na sudu se vrlo teško dokazuje.',
    },
    {
      otazka: 'Treba li mi dodatak za promjenu predujmova za usluge?',
      odpoved: 'Ako se ugovor poziva na evidencijski list i omogućuje promjenu predujmova pisanom obaviješću, dodatak ti ne treba. Bez te rečenice treba.',
    },
    {
      otazka: 'Kako produljiti najam na određeno vrijeme?',
      odpoved: 'Dodatkom s novim datumom završetka, potpisanim prije isteka izvornog razdoblja. Ako razdoblje istekne, a najmoprimac i dalje stanuje tri mjeseca bez tvog poziva na iseljenje, najam se obnavlja sam — na isto razdoblje, najviše na dvije godine.',
    },
    {
      otazka: 'Mogu li dodatkom povisiti najamninu?',
      odpoved: 'Sporazumom obiju strana da, i to je najbrži put. Ako najmoprimac ne pristane, dodatak ne nastaje i ostaje zakonski postupak s prijedlogom, rokom od dva mjeseca i gornjom granicom od dvadeset posto za tri godine.',
    },
    {
      otazka: 'Koliko dodataka ugovor može imati?',
      odpoved: 'Koliko je potrebno, ali nakon trećeg isplati se razmisliti o novom ugovoru. Numerirani dodaci koji jedan drugoga prepisuju čest su izvor spora o tome što zapravo vrijedi.',
    },
  ],
  zdroje: ['§ 2235 i dalje Građanskog zakonika', '§ 564 Građanskog zakonika'],
}

export default function DodatekKeSmlouve() {
  return (
    <>
      <Perex>
        Dodatak (dodatek ke smlouvě) najjednostavniji je način da promijeniš potpisani ugovor — i
        ujedno stvar na koju se najčešće zaboravlja. Pola sporova između najmodavca i najmoprimca
        temelji se na tome da su se strane oko nečega dogovorile usmeno, a nakon godinu dana svaka
        to pamti drukčije.
      </Perex>

      <Shrnuti>
        <li>Dodatak mora biti u pisanom obliku i potpisan od obiju strana.</li>
        <li>Predujmovi za usluge mogu se mijenjati bez dodatka ako ugovor to predviđa evidencijskim listom.</li>
        <li>Najamninu dodatkom povisuješ samo sporazumno; bez pristanka vrijedi zakonski postupak.</li>
        <li>Nakon trećeg dodatka čišće je sastaviti novi ugovor.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Kada ti dodatak treba, a kada ne</H2>
      <Tabulka
        hlavicka={['Promjena', 'Je li dovoljna obavijest?', 'Treba li dodatak?']}
        radky={[
          ['Iznos predujmova za usluge', 'da, ako ugovor to predviđa', 'inače da'],
          ['Iznos najamnine sporazumom', 'ne', 'da'],
          ['Produljenje određenog vremena', 'ne', 'da'],
          ['Promjena broja osoba u stanu', 'obavještava najmoprimac', 'ne'],
          ['Promjena broja računa najmodavca', 'da, pisana obavijest', 'ne'],
          ['Pristupanje još jednog najmoprimca', 'ne', 'da'],
          ['Promjena iznosa jamčevine', 'ne', 'da'],
        ]}
      />
      <P>
        Najviše posla uštedi prvi redak. Kad ugovor sadrži rečenicu da se iznos predujmova utvrđuje
        <OdkazHeslo slug="evidencni-list"> evidencijskim listom</OdkazHeslo> i da ga najmodavac može
        promijeniti pisanom obaviješću s obrazloženjem, ne moraš nakon svakog obračuna loviti potpis.
      </P>

      <H2 id="co-patri">Što ide u dodatak</H2>
      <Seznam>
        <Polozka><strong>Oznaka izvornog ugovora</strong> — datum sklapanja i ugovorne strane, da bude jasno što se mijenja.</Polozka>
        <Polozka><strong>Redni broj dodatka.</strong></Polozka>
        <Polozka><strong>Točno određen članak koji se mijenja</strong> i njegov novi tekst u cijelosti — ne samo „mijenja se iznos“.</Polozka>
        <Polozka><strong>Datum stupanja na snagu</strong> promjene.</Polozka>
        <Polozka><strong>Rečenica da ostale odredbe ostaju nepromijenjene.</strong></Polozka>
        <Polozka><strong>Potpisi obiju strana</strong> i datum potpisa.</Polozka>
      </Seznam>

      <H2 id="vzor">Kako dodatak izgleda</H2>
      <Ramecek druh="vzor">
        <p><strong>Dodatak br. 1 ugovoru o najmu od 14. ožujka 2025.</strong></p>
        <p>
          Ugovorne strane: [najmodavac] i [najmoprimac], sklopile su dana 14. ožujka 2025. ugovor
          o najmu stana br. 4, Opavská 3, Krnov. Dogovorile su sljedeću izmjenu:
        </p>
        <p>
          Članak III. stavak 1. ugovora zamjenjuje se sljedećim tekstom: „Najamnina iznosi 21.500 CZK
          mjesečno i dospijeva uvijek do 15. dana odgovarajućeg kalendarskog mjeseca na račun
          najmodavca br. 123456789/0800.“
        </p>
        <p>
          Ova izmjena stupa na snagu 1. siječnja 2027. Ostale odredbe ugovora ostaju nepromijenjene.
          Dodatak je sastavljen u dva istovjetna primjerka, a svaka strana dobiva po jedan.
        </p>
      </Ramecek>

      <H2 id="nejde">Što dodatkom ne promijeniš ni uz potpis</H2>
      <P>
        Dodatak je i dalje samo ugovor, pa ne može zaobići ono što zakon kod najma stana zabranjuje:
      </P>
      <Seznam>
        <Polozka>Skratiti zakonski <OdkazHeslo slug="vypovedni-doba">otkazni rok</OdkazHeslo> ili dodati razloge za otkaz izvan okvira zakona.</Polozka>
        <Polozka>Povisiti <OdkazHeslo slug="jistota">jamčevinu</OdkazHeslo> zajedno s ugovornom kaznom iznad trostruke mjesečne najamnine.</Polozka>
        <Polozka>Isključiti pravo najmoprimca na kamate na jamčevinu.</Polozka>
        <Polozka>Zabraniti prijavu prebivališta ili primanje bliske osobe u kućanstvo.</Polozka>
      </Seznam>
      <P>
        Takve se odredbe ne uzimaju u obzir, čak i ako ih najmoprimac potpiše. Ostatak dodatka time
        ipak ne pada — i dalje vrijedi.
      </P>

      <H2 id="chyby">Najčešće pogreške</H2>
      <Seznam cislovany>
        <Polozka><strong>Usmeni dogovor.</strong> „Dogovorili smo se telefonom“ nakon godinu dana jadno se dokazuje.</Polozka>
        <Polozka><strong>Dodatak bez datuma stupanja na snagu.</strong> Onda se strane spore od kada vrijedi novi iznos.</Polozka>
        <Polozka><strong>Promjena opisana samo razlikom.</strong> Umjesto „najamnina se povisuje za 1.500 CZK“ napiši cijeli novi tekst članka.</Polozka>
        <Polozka><strong>Produljenje potpisano nakon isteka razdoblja.</strong> Ako je najmoprimac u međuvremenu nastavio stanovati, a ti ga nisi pozvao da se iseli, najam se mogao nakon tri mjeseca sam obnoviti (na isto razdoblje, najviše na dvije godine), a dodatak tada rješava nešto drugo nego što misliš.</Polozka>
        <Polozka><strong>Dodatak koji mijenja članak koji je već promijenio drugi dodatak.</strong> Uvijek se pozivaj na važeći tekst.</Polozka>
      </Seznam>
      <P>
        Kod povišenja najamnine bez pristanka najmoprimca dodatak ne nastaje i treba ići zakonskim putem —
        njega razlažem u članku <OdkazClanek slug="zvyseni-najmu">Kako povisiti najamninu</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          U Housiu vodiš ugovor uz konkretnu nekretninu, zajedno s rokom važenja i rasporedom plaćanja.
          Kad dodatak promijeni najamninu od određenog datuma, upišeš novi iznos i mjesečne uplate se
          prema njemu preračunaju — stariji mjeseci ostaju na izvornom iznosu, tako da evidencija
          odgovara onome što je doista vrijedilo.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5. listopada 2026." zdroje={META.zdroje} />
    </>
  )
}
