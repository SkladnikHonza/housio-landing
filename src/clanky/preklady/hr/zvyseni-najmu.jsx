import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zvyseni-najmu',
  nadpis: 'Kako povećati najamninu u Češkoj 2026.: inflacijska klauzula i zakonski postupak',
  perex: 'Kada je dovoljna obavijest, kada trebaš suglasnost najmoprimca, zašto postoji gornja granica od dvadeset posto za tri godine i koliko cijelo povećanje traje. Uključujući predložak prijedloga i pet grešaka koje povećanje obaraju.',
  tema: 'najemne',
  datum: '2026-10-01',
  minut: 9,
  sekce: [
    { id: 'kdy', nadpis: 'Kada uopće mogu povećati najamninu' },
    { id: 'dolozka', nadpis: 'Inflacijska klauzula: kako je napisati i kako po njoj računati' },
    { id: 'postup', nadpis: 'Postupak prema § 2249 korak po korak' },
    { id: 'strop', nadpis: 'Granica od 20 % za tri godine i pravilo jednom godišnje' },
    { id: 'soud', nadpis: 'Kad se najmoprimac ne slaže ili šuti' },
    { id: 'zalohy', nadpis: 'Predujmovi za usluge mijenjaju se sasvim drukčije' },
    { id: 'chyby', nadpis: 'Pet grešaka zbog kojih povećanje ne vrijedi' },
  ],
  faq: [
    {
      otazka: 'Mogu li povećati najamninu kod ugovora na određeno vrijeme?',
      odpoved: 'Da. Postupak prema § 2249 i inflacijska klauzula funkcioniraju jednako kod najma na određeno i na neodređeno vrijeme. Razlika je samo u tome što se kod kratkog ugovora na godinu dana uglavnom isplati pričekati i novu visinu ugovoriti odmah u sljedećem ugovoru.',
    },
    {
      otazka: 'Mora li se najmoprimac složiti s povećanjem?',
      odpoved: 'Jednostrano mu najamninu ne možeš povisiti. Ali kad na pisani prijedlog u roku od dva mjeseca ne odgovori suglasnošću, imaš još tri mjeseca da predložiš sudu da sam odredi visinu najamnine. Sud tada najamninu određuje do visine uobičajene u mjestu.',
    },
    {
      otazka: 'Koliko često mogu povećavati najamninu?',
      odpoved: 'Prijedlog podnesen prije isteka godine od posljednjeg povećanja ne uzima se u obzir. U praksi dakle jednom u dvanaest mjeseci — i uvijek samo do granice od dvadeset posto za posljednje tri godine ukupno.',
    },
    {
      otazka: 'Što ako najmoprimac na prijedlog uopće ne reagira?',
      odpoved: 'Šutnja se smatra neslaganjem, a ne suglasnošću. Nakon isteka dva mjeseca teče ti tromjesečni rok za podnošenje prijedloga sudu. Ako ga pustiš da istekne, moraš početi ispočetka novim prijedlogom.',
    },
    {
      otazka: 'Vrijedi li granica od 20 % i kod inflacijske klauzule?',
      odpoved: 'Ne. Granica je vezana uz zakonski postupak. Ako u ugovoru imate ugovoreno kako se najamnina mijenja, postupa se prema ugovoru, a § 2249 se ne primjenjuje. Zato je dobro napisana klauzula za najmodavca povoljnija.',
    },
  ],
  zdroje: ['§ 2249 i § 2250 Građanskog zakonika', 'Uredba Vlade br. 453/2013 Zb.'],
}

export default function ZvyseniNajmu() {
  return (
    <>
      <Perex>
        Najamnina se ne povećava tako da najmoprimcu napišeš viši iznos u sljedeći obračun. Ovisi
        o jednoj jedinoj stvari — imaš li u ugovoru inflacijsku klauzulu. Ako je nemaš, vrijedi točan postupak
        iz Građanskog zakonika (občanský zákoník), koji ima svoje rokove, gornju granicu i posljedice ako ga prekršiš.
      </Perex>

      <Shrnuti>
        <li>Inflacijska klauzula u ugovoru ima prednost pred zakonom i nema granicu od dvadeset posto.</li>
        <li>Bez klauzule trebaš pisani prijedlog, dva mjeseca za očitovanje i strpljenje — nova najamnina vrijedi najranije od trećeg mjeseca.</li>
        <li>Povećanje zajedno s povećanjima u posljednje tri godine ne smije premašiti 20 %.</li>
        <li>Novi prijedlog možeš podnijeti najranije godinu dana nakon prethodnog.</li>
        <li>Predujmovi za usluge nisu povezani s najamninom i mijenjaju se zasebno.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Kada uopće mogu povećati najamninu</H2>
      <P>
        Sve ovisi o tome što imaš u ugovoru. Postoje tri mogućnosti i svaka vodi drugamo.
      </P>
      <Tabulka
        hlavicka={['Što je u ugovoru', 'Što vrijedi', 'Koliko to traje']}
        radky={[
          ['Inflacijska klauzula', 'Postupa se prema njoj, zakonski postupak se ne primjenjuje', 'Obavijest i gotovo'],
          ['Ništa o povećanju', 'Vrijedi § 2249 — prijedlog, rokovi, granica 20 %', 'Najmanje 3 mjeseca'],
          ['Povećanje je isključeno', 'Jednostrano nećeš povećati, samo dogovorom', 'Prema dogovoru'],
        ]}
      />
      <P>
        Pazi na jednu stvar koju mnogi najmodavci previde: odredba o povećanju ne mora
        nositi naslov „inflacijska klauzula“. Dovoljna je bilo kakva rečenica o tome kako se najamnina s vremenom mijenja —
        i već se postupa prema njoj.
      </P>

      <H2 id="dolozka">Inflacijska klauzula: kako je napisati i kako po njoj računati</H2>
      <P>
        Inflacijska klauzula (inflační doložka) najčišći je put. Najmoprimac unaprijed zna što ga čeka, ti ne moraš ništa
        pregovarati i za tebe ne vrijedi granica od dvadeset posto. Dobro napisana klauzula uvijek imenuje
        četiri stvari.
      </P>
      <Seznam>
        <Polozka><strong>Prema čemu</strong> se povećava — najčešće prema indeksu potrošačkih cijena koji objavljuje Češki statistički zavod (Český statistický úřad, ČSÚ).</Polozka>
        <Polozka><strong>Za koje razdoblje</strong> se uzima indeks — tipično stopa inflacije za prethodnu kalendarsku godinu.</Polozka>
        <Polozka><strong>Od kada</strong> novi iznos vrijedi — od siječnja ili od godišnjice ugovora.</Polozka>
        <Polozka><strong>Kako se to najmoprimcu priopćuje</strong> — pisanim putem, s navedenim izračunom.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          „Najamnina se svake godine s 1. siječnjem povećava za stopu inflacije izraženu porastom prosječnog
          indeksa potrošačkih cijena za prethodnu kalendarsku godinu, koju objavljuje Češki statistički
          zavod. Najmodavac novu visinu najamnine priopćuje najmoprimcu pisanim putem najkasnije do 31. siječnja,
          uključujući izračun. Ako do priopćenja ne dođe, najamnina ostaje nepromijenjena.“
        </p>
      </Ramecek>
      <Ramecek druh="priklad">
        <p>
          Najamnina 20.000 CZK, inflacija za prethodnu godinu 3,1 % (broj je samo ilustrativan, stvarni
          objavljuje ČSÚ). Nova najamnina je 20.000 × 1,031 = <strong>20.620 CZK</strong>.
        </p>
        <p>
          Predujmovi za usluge time se ne mijenjaju — oni se ravnaju prema stvarnoj potrošnji, a ne prema inflaciji.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Klauzula koja kaže samo „najamnina će se svake godine povećati za inflaciju“ u praksi je često izvor
          spora: nije jasno o kojoj je inflaciji riječ, za koje razdoblje ni od kada nova najamnina vrijedi.
          Kad dođe do spora, nejasna odredba tumači se prije u korist najmoprimca kao slabije strane.
        </p>
      </Ramecek>

      <H2 id="postup">Postupak prema § 2249 korak po korak</H2>
      <P>
        Nemaš klauzulu? Zakon ti ne dopušta da najamninu povećaš jednostrano, ali ti daje put kako
        doći do više najamnine i bez suglasnosti najmoprimca. Samo to traje i ima pravila.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Saznaj usporedivu najamninu.</strong> Predložiti možeš najviše onaj iznos koji je
          u mjestu i vremenu uobičajen za usporedive stanove. Kriterij usporedivosti opisuje Uredba
          Vlade br. 453/2013 Zb. — u praksi je dovoljno ispisati tri aktualne ponude na istoj lokaciji,
          iste veličine i stanja i priložiti ih prijedlogu.
        </Polozka>
        <Polozka>
          <strong>Napiši pisani prijedlog.</strong> Iz njega mora biti vidljiva <em>konkretna visina</em> nove
          najamnine i mora dokazivati ispunjenje uvjeta. Prijedlog koji visinu ne sadrži ili uvjete
          ne dokazuje ne uzima se u obzir — dakle uopće ne pokreće nikakav rok.
        </Polozka>
        <Polozka>
          <strong>Dostavi ga dokazivo.</strong> Preporučeno, podatkovnim pretincem (datová schránka) ili uz potpis.
          Od dostave teku svi rokovi, pa trebaš znati kada je točno stigao.
        </Polozka>
        <Polozka>
          <strong>Pričekaj dva mjeseca.</strong> Toliko najmoprimac ima za pisano očitovanje. Ako se slaže,
          nova najamnina vrijedi počevši od trećeg kalendarskog mjeseca nakon primitka prijedloga.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Prijedlog stigne najmoprimcu 10. veljače. Rok za očitovanje teče do 10. travnja.
          Ako se slaže, nova najamnina vrijedi <strong>od 1. svibnja</strong> — dakle od trećeg
          kalendarskog mjeseca nakon primitka prijedloga. Od prijedloga do prve više uplate prođe gotovo četvrt godine.
        </p>
      </Ramecek>

      <H2 id="strop">Granica od 20 % za tri godine i pravilo jednom godišnje</H2>
      <P>
        Dva ograničenja koja se najčešće previde:
      </P>
      <Seznam>
        <Polozka>
          <strong>Predloženo povećanje zajedno s povećanjima u posljednje tri godine ne smije premašiti 20 %.</strong>{' '}
          Smisao je spriječiti da se najmoprimca namami niskom najamninom, a zatim mu ona naglo naraste.
        </Polozka>
        <Polozka>
          <strong>Prijedlog podnesen prije isteka godine od posljednjeg povećanja ne uzima se u obzir.</strong>{' '}
          Povećavati dakle možeš najviše jednom u dvanaest mjeseci.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Najamnina je 20.000 CZK. Prije dvije godine povisio si je s 18.000 CZK. Granicu od 20 % za svaki slučaj računaj
          od najamnine prije tog povišenja: 18.000 × 1,2 = 21.600 CZK. Ove godine dakle možeš predložiti
          najviše <strong>21.600 CZK</strong> — i to samo ako toliko donose usporedivi stanovi u okolici.
        </p>
        <p>
          Za godinu dana to staro povećanje prestaje se računati u trogodišnje razdoblje i prostor se ponovno otvara.
        </p>
      </Ramecek>

      <H2 id="soud">Kad se najmoprimac ne slaže ili šuti</H2>
      <P>
        Šutnja nije suglasnost. Ako ti najmoprimac u roku od dva mjeseca pisanim putem ne priopći da se slaže, imaš
        <strong> još tri mjeseca</strong> da predložiš sudu da odredi visinu najamnine.
        Sud je određuje do visine uobičajene u mjestu, a njegova odluka djeluje unatrag.
      </P>
      <P>
        Tromjesečni rok je prekluzivan. Ako ga pustiš da istekne, cijeli postupak počinje ispočetka od novog
        prijedloga — a u međuvremenu teče i ono pravilo jednom godišnje.
      </P>
      <Ramecek druh="pozor">
        <p>
          Najamninu nikad ne povećavaj tako da jednostavno pošalješ viši obračun. Najmoprimac će ti s pravom i dalje plaćati
          izvorni iznos, a razliku od njega nećeš utjerati. Još je gore što iz toga nastaje privid
          duga na temelju kojeg bi mogao ništetno otkazati najam.
        </p>
      </Ramecek>

      <H2 id="zalohy">Predujmovi za usluge mijenjaju se sasvim drukčije</H2>
      <P>
        Predujmovi za vodu, grijanje ili struju nisu povezani s povećanjem najamnine. Njih možeš mijenjati
        zasebno kad se promijeni cijena usluge, potrošnja ili broj osoba u stanu — tipično nakon
        obračuna koji pokaže da dosadašnji predujam nije bio dovoljan. Promjenu je dovoljno pisanim putem priopćiti
        i obrazložiti, najčešće upravo pozivom na posljednji obračun.
      </P>
      <P>
        Detaljno to objašnjavam u članku <OdkazClanek slug="vyuctovani-sluzeb">Obračun usluga</OdkazClanek>,
        gdje spadaju i rokovi te kazna za kašnjenje. Praktično je novu visinu predujmova upisati
        u <OdkazClanek slug="evidencni-list">evidencijski list</OdkazClanek>, koji se može mijenjati
        bez dodatka ugovoru.
      </P>

      <H2 id="chyby">Pet grešaka zbog kojih povećanje ne vrijedi</H2>
      <Seznam cislovany>
        <Polozka><strong>Prijedlog bez konkretnog iznosa.</strong> „Povećavam za inflaciju“ nije dovoljno, mora biti broj.</Polozka>
        <Polozka><strong>Nedokazana usporediva najamnina.</strong> Bez podloga se prijedlog ne uzima u obzir.</Polozka>
        <Polozka><strong>Povećanje iznad granice.</strong> Dvadeset posto računa se za tri godine unatrag, a ne za jednu.</Polozka>
        <Polozka><strong>Dva prijedloga kratko jedan za drugim.</strong> Prije isteka godine od prethodnog povećanja prijedlog se ne uzima u obzir.</Polozka>
        <Polozka><strong>Nedokazana dostava.</strong> E-mail bez potvrde na sudu ne prolazi i rokovi ti ne teku.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio uz svaku nekretninu čuva povijest najamnine prema ugovorima. Kad upišeš novu visinu
          od konkretnog datuma, mjesečne uplate prema njoj se preračunaju same — stariji mjeseci ostaju
          na izvornom iznosu, a novi se računaju od novog. Ne moraš ništa prepisivati unatrag niti
          pamtiti od kada što vrijedi. S istog mjesta zatim izvučeš i podlogu za obračun
          ili za računovođu.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1. listopada 2026." zdroje={META.zdroje} />
    </>
  )
}
