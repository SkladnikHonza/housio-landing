import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'neplatici-najemnik',
  nadpis: 'Najmoprimac ne plaća u Češkoj: korak po korak od prve opomene do ovrhe',
  perex: 'Što učiniti već prvi tjedan, kada početi rješavati otkaz, kako se računa dug za tri mjeseca i što izbjegavati da od oštećenog ne postaneš onaj koji krši zakon.',
  tema: 'problemy',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'tyden', nadpis: 'Prvi tjedan: opomena, a ne šutnja' },
    { id: 'mesic', nadpis: 'Drugi mjesec: pisani poziv i plan otplate' },
    { id: 'tri', nadpis: 'Tri mjeseca duga: otkaz' },
    { id: 'jistota', nadpis: 'Kada posegnuti za jamčevinom' },
    { id: 'soud', nadpis: 'Tužba, platni nalog i ovrha' },
    { id: 'vyklizeni', nadpis: 'Novi nalog za iseljenje (od 2026.)' },
    { id: 'nesmis', nadpis: 'Što nikad ne smiješ raditi' },
    { id: 'prevence', nadpis: 'Kako to spriječiti kod sljedećeg najmoprimca' },
  ],
  faq: [
    {
      otazka: 'Od koliko mjeseci duga mogu dati otkaz bez otkaznog roka?',
      odpoved: 'Neplaćanje najamnine i troškova usluga za razdoblje od najmanje tri mjeseca zakon izričito označava kao osobito tešku povredu obveza. Dug ne mora biti za tri uzastopna mjeseca — odlučuje njegov ukupni iznos koji odgovara trima uplatama.',
    },
    {
      otazka: 'Moram li prije otkaza poslati poziv?',
      odpoved: 'Kod otkaza bez otkaznog roka da — najmoprimca moraš pozvati da otkloni protupravno stanje, dakle da plati dug. Bez dokazanog poziva sud će otkaz u pravilu poništiti.',
    },
    {
      otazka: 'Mogu li dug prebiti s jamčevinom još tijekom najma?',
      odpoved: 'Jamčevina (jistota) prvenstveno osigurava dugove pri prestanku najma. Ako je želiš upotrijebiti ranije, u ugovoru moraš imati ugovoreno i to da je najmoprimac nadopuni — inače ostaješ bez osiguranja do kraja najma.',
    },
    {
      otazka: 'Isplati li se dug naplaćivati sudski?',
      odpoved: 'Kod duga od nekoliko desetaka tisuća kruna uglavnom da — sudsku pristojbu i troškove pravnog zastupanja u slučaju uspjeha snosi dužnik. Problem nije presuda, nego naplativost: kod dužnika bez imovine završit ćeš s pravomoćnom presudom i bez novca.',
    },
    {
      otazka: 'Mogu li najmoprimca iseliti sam kad mu je najam prestao?',
      odpoved: 'Ne. I nakon prestanka najma iseljenje je stvar suda i ovršitelja. Samovoljno iseljenje, promjena brava ili isključivanje energije protupravni su i izlažu te naknadi štete.',
    },
    {
      otazka: 'Koliko brzo mogu najmoprimca izbaciti iz stana kad je najam prestao, a on ne odlazi?',
      odpoved: 'Od 1. 1. 2026. sud može izdati nalog za iseljenje (rozkaz k vyklizení) bez ročišta. Najmanje 14 dana prije podnošenja prijedloga moraš najmoprimcu poslati pisani poziv na iseljenje. Najmoprimac nakon dostave naloga ima 15 dana da se iseli ili podnese prigovor. Ako prigovor ne podnese, nalog vrijedi kao presuda i ide izravno u ovrhu. Ako ga podnese, nalog pada i sud predmet raspravlja uobičajeno.',
    },
  ],
  zdroje: ['§ 2288, § 2291 Građanskog zakonika', 'Zakon br. 99/1963 Zb., Zakon o parničnom postupku (občanský soudní řád), u verziji na snazi od 1. 1. 2026. (nalog za iseljenje)'],
}

export default function NeplaticiNajemnik() {
  return (
    <>
      <Perex>
        Neplaćena najamnina ne rješava se sama i svaki mjesec čekanja stoji novca. Dobra vijest je da je
        postupak prilično jednostavan — samo se mora poštovati redoslijed koraka, inače ti otkaz padne
        pred sudom i počinješ ispočetka.
      </Perex>

      <Shrnuti>
        <li>Javi se već prvi tjedan, a ne nakon mjesec dana. Većina dugova nastaje iz nereda, a ne iz zle namjere.</li>
        <li>Sve pisano i s dokazom o dostavi — bez toga pred sudom nemaš što priložiti.</li>
        <li>Dug u visini triju mjesečnih uplata osobito je teška povreda, ali poziv na otklanjanje mora doći prije.</li>
        <li>Samovoljno iseljenje ili isključivanje energije od tebe će napraviti onoga tko krši zakon.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="tyden">Prvi tjedan: opomena, a ne šutnja</H2>
      <P>
        Uplata nije stigla ni tri dana nakon dospijeća? Napiši poruku. Ne prijetnju, samo rečenicu: uplata za listopad
        nije stigla, šaljem broj računa i poziv na broj (variabilní symbol). Većina prvih izostanaka je zaboravljeni
        trajni nalog ili promijenjeni posao — i riješi se jednom porukom.
      </P>
      <Ramecek druh="pozor">
        <p>
          Blag početak ne znači neformalan. I ta opomena ide u e-mail ili SMS, a ne samo
          u telefonski razgovor. Kasnije trebaš moći dokazati da si na dug upozoravao više puta.
        </p>
      </Ramecek>

      <H2 id="mesic">Drugi mjesec: pisani poziv i plan otplate</H2>
      <P>
        Kad se dug prelije u drugi mjesec, pooštri oblik. Pošalji preporučeno ili putem podatkovnog sandučića (datová schránka)
        poziv na plaćanje koji sadrži:
      </P>
      <Seznam>
        <Polozka>raščlambu duga po mjesecima i stavkama (najamnina, predujmovi),</Polozka>
        <Polozka>ukupan iznos i broj računa,</Polozka>
        <Polozka>rok za plaćanje — razumnih 10 do 15 dana,</Polozka>
        <Polozka>upozorenje da ćeš u slučaju neplaćanja pristupiti okončanju najma i naplati.</Polozka>
      </Seznam>
      <P>
        Ako najmoprimac komunicira i ima realan plan, plan otplate (splátkový kalendář) se isplati — pisano,
        s točnim rokovima i s odredbom da u slučaju nepoštivanja cijeli dug dospijeva odjednom.
        Sud i ovrha troše vrijeme koje nemaš.
      </P>

      <H2 id="tri">Tri mjeseca duga: otkaz</H2>
      <Tabulka
        hlavicka={['Situacija', 'Što možeš', 'Što mora prethoditi']}
        radky={[
          ['Dug 1–2 mjeseca', 'poziv, plan otplate', 'ništa'],
          ['Dug 3 mjeseca i više', 'otkaz bez otkaznog roka', 'dokazivi poziv na otklanjanje povrede'],
          ['Ponovljena kašnjenja s uplatama', 'otkaz s tromjesečnim rokom zbog grube povrede', 'dokumentirane opomene'],
        ]}
      />
      <P>
        Dug koji odgovara trima mjesečnim uplatama najamnine i usluga zakon izričito označava kao
        osobito tešku povredu obveza. Ipak najprije mora doći poziv da najmoprimac
        otkloni protupravno stanje. Što otkaz mora sadržavati — prije svega onu pouku bez koje je
        ništav — objašnjavam
        u članku <OdkazClanek slug="vypoved-z-najmu">o otkazu najma</OdkazClanek>.
      </P>

      <H2 id="jistota">Kada posegnuti za jamčevinom</H2>
      <P>
        Jamčevina (jistota) se u pravilu prebija pri prestanku najma. Upotrijebiti je ranije moguće je samo ako to
        imaš ugovoreno u ugovoru uključujući obvezu najmoprimca da jamčevinu nadopuni. Inače osiguranje
        potrošiš usred problema i do kraja najma više nemaš ništa.
      </P>
      <P>
        Kako se jamčevina obračunava i što iz nje smiješ odbiti, naći ćeš
        u članku <OdkazClanek slug="jistota-kauce">o jamčevini</OdkazClanek>.
      </P>

      <H2 id="soud">Tužba, platni nalog i ovrha</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Predtužbeni poziv.</strong> Šalje se najmanje 7 dana prije podnošenja tužbe. Bez njega
          riskiraš da ti sud ne dosudi naknadu troškova postupka.
        </Polozka>
        <Polozka>
          <strong>Tužba za isplatu.</strong> Kod jasnog duga dokazanog ugovorom i izvodima sud
          često izda platni nalog (platební rozkaz) bez ročišta.
        </Polozka>
        <Polozka>
          <strong>Prijedlog za iseljenje</strong>, ako se najmoprimac nakon prestanka najma nije iselio.
          Od 2026. za to postoji brži nalog za iseljenje — vidi sljedeći odjeljak.
        </Polozka>
        <Polozka>
          <strong>Ovrha</strong> nakon pravomoćnosti — ustege od plaće, račun, pokretnine,
          eventualno iseljenje iz stana.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Novac se i dalje naplaćuje jednako sporo — od prve neplaćene uplate do stvarnog plaćanja
          često prođu mjeseci. Zato se isplati reagirati odmah i ne dopustiti da dug naraste do iznosa
          koji najmoprimac nikad neće otplatiti.
        </p>
      </Ramecek>

      <H2 id="vyklizeni">Novi nalog za iseljenje (od 2026.)</H2>
      <P>
        Prije je iseljenje najmoprimca nakon prestanka najma lako moglo trajati godinu dana. Od 1. 1. 2026. sud može
        izdati <strong>nalog za iseljenje (rozkaz k vyklizení)</strong> — bez ročišta i bez dugog izvođenja dokaza, slično kao
        platni nalog kod duga. Vrijedi samo za situaciju kad je najam <strong>već valjano prestao</strong>{' '}
        (otkazom, sporazumom ili istekom vremena), a najmoprimac ipak ostaje.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Pisani poziv na iseljenje</strong> najmanje 14 dana prije podnošenja prijedloga. Pošalji ga
          na adresu za dostavu ili posljednju poznatu adresu, preporučeno ili putem podatkovnog sandučića.
        </Polozka>
        <Polozka>
          <strong>Prijedlog općinskom sudu (okresní soud)</strong> prema mjestu stana. Priloži ugovor o najmu, dokaz
          o prestanku najma (otkaz s povratnicom, sporazum), poziv na iseljenje i izvadak iz katastra.
        </Polozka>
        <Polozka>
          <strong>15 dana za najmoprimca.</strong> Nalog mu se dostavlja osobno i u roku od 15 dana
          mora se iseliti ili podnijeti prigovor.
        </Polozka>
        <Polozka>
          <strong>Bez prigovora</strong> nalog postaje pravomoćan i ovršna je isprava — ovršitelj
          može isprazniti stan. <strong>S prigovorom</strong> nalog se ukida i sud predmet raspravlja u redovnom
          postupku.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Sud neće izdati nalog kad je prestanak najma sporan — obično kad je najmoprimac pred sudom osporio
          opravdanost otkaza. Zato je otkaz toliko važan: bez pogrešaka u sadržaju i s dokazanom
          dostavom. Kako to napraviti, piše u članku <OdkazClanek slug="vypoved-z-najmu">o otkazu najma</OdkazClanek>.
        </p>
      </Ramecek>

      <H2 id="nesmis">Što nikad ne smiješ raditi</H2>
      <Seznam>
        <Polozka><strong>Promijeniti bravu</strong> ili na drugi način spriječiti najmoprimcu ulazak.</Polozka>
        <Polozka><strong>Isključiti vodu, grijanje ili struju.</strong></Polozka>
        <Polozka><strong>Iznijeti stvari</strong> ili ih zadržati kao „zalog”.</Polozka>
        <Polozka><strong>Ući u stan bez suglasnosti</strong> osim u slučaju havarije.</Polozka>
        <Polozka><strong>Objaviti dug</strong> susjedima ili poslodavcu.</Polozka>
      </Seznam>
      <P>
        Svaki od tih koraka od tebe će napraviti onoga tko krši zakon — a dužnik koji je trebao izgubiti
        odjednom ima pravo na naknadu štete.
      </P>

      <H2 id="prevence">Kako to spriječiti kod sljedećeg najmoprimca</H2>
      <Seznam>
        <Polozka><strong>Jamčevina u punom iznosu</strong> koji zakon dopušta.</Polozka>
        <Polozka><strong>Dospijeće na početku mjeseca</strong>, a ne na kraju — dobivaš mjesec prednosti.</Polozka>
        <Polozka><strong>Poziv na broj za svaki stan</strong>, da bude jasno tko je platio.</Polozka>
        <Polozka><strong>Provjera uplate isti dan svakog mjeseca</strong> — a ne jednom u tri mjeseca.</Polozka>
        <Polozka><strong>Dokazi o primanjima</strong> prije potpisa i provjera u insolvencijskom registru (insolvenční rejstřík), koji je javan i besplatan.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio za svaki mjesec pokazuje razliku između rasporeda plaćanja i onoga što je stvarno stiglo, pa
          neplaćeni mjesec vidiš odmah, a ne tek kad tražiš po banci. Kad dođe do poziva ili tužbe,
          dug raščlanjen mjesec po mjesec izvučeš jednim izvozom.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. prosinca 2026." zdroje={META.zdroje} />
    </>
  )
}
