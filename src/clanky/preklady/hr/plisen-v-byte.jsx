import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'plisen-v-byte',
  nadpis: 'Plijesan u iznajmljenom stanu u Češkoj: tko je kriv i kako to riješiti',
  perex: 'Plijesan je jedan od najčešćih sporova između najmodavca i najmoprimca. Jednom je kriva zgrada, drugi put način stanovanja. Kako prepoznati o kojem se slučaju radi, što kaže zakon, kako plijesan dokumentirati i kako izbjeći spor oko jamčevine.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'pricina', nadpis: 'Odakle dolazi plijesan' },
    { id: 'kdo', nadpis: 'Tko za nju odgovara' },
    { id: 'oznameni', nadpis: 'Najmoprimac mora prijaviti plijesan' },
    { id: 'dokumentace', nadpis: 'Kako dokumentirati plijesan' },
    { id: 'sleva', nadpis: 'Sniženje najamnine i popravak na tvoj račun' },
    { id: 'kauce', nadpis: 'Plijesan i spor oko jamčevine' },
    { id: 'prevence', nadpis: 'Prevencija i što napisati u ugovor' },
  ],
  faq: [
    {
      otazka: 'Tko plaća uklanjanje plijesni u unajmljenom stanu?',
      odpoved: 'Ovisi o uzroku. Kad je plijesan nastala zbog nedostatka stana ili zgrade, primjerice prokišnjavanja, prozora koji ne brtve ili toplinskog mosta, uklanja je najmodavac. Kad je nastala lošim korištenjem, tipično premalo prozračivanim i premalo grijanim stanom, posljedice snosi najmoprimac.',
    },
    {
      otazka: 'Može li najmoprimac zbog plijesni tražiti sniženje najamnine?',
      odpoved: 'Da, ako se radi o bitnom nedostatku koji mora otkloniti najmodavac, najmoprimac ga je na vrijeme prijavio, a najmodavac ga nije otklonio bez nepotrebnog odgađanja i uredno. Kad najmoprimac nedostatak nije prijavio bez nepotrebnog odgađanja, gubi pravo na naknadu troškova.',
    },
    {
      otazka: 'Mogu li zbog plijesni odbiti novac od jamčevine?',
      odpoved: 'Samo kad za plijesan odgovara najmoprimac i time je nastala šteta iznad uobičajenog trošenja. To moraš znati dokazati, najbolje primopredajnim zapisnikom s fotografijama s useljenja i iseljenja. Plijesan zbog nedostatka zgrade ne može se odbiti od jamčevine.',
    },
    {
      otazka: 'Što ako je za plijesan kriv nedostatak u zajedničkim dijelovima zgrade?',
      odpoved: 'Prema najmoprimcu ga rješavaš ti, jer mu ti odgovaraš za stanje stana. Popravak krova, fasade ili vertikala ipak moraš izboriti kod zajednice vlasnika ili upravitelja zgrade. Upozori ih pisano i priloži fotografije.',
    },
    {
      otazka: 'Je li dovoljno plijesan samo premazati bojom protiv plijesni?',
      odpoved: 'Kao prva pomoć da, kao rješenje ne. Kad uzrok traje, plijesan se vraća. Najprije utvrdi odakle dolazi vlaga, a tek zatim popravljaj i boji. Kod plijesni koja se ponavlja isplati se dati je procijeniti stručnjaku.',
    },
  ],
  zdroje: [
    '§ 2208, § 2219, § 2254, § 2257, § 2264, § 2265, § 2267 i § 2293 Građanskog zakonika (Zakon br. 89/2012 Zb.)',
    'letak pučkog pravobranitelja „Plijesan u stanu i drugi (građevinski) nedostaci” (Plíseň v bytě a jiné (stavební) závady)',
  ],
}

export default function PlisenVByte() {
  return (
    <>
      <Perex>
        Najmoprimac pošalje fotografiju crnog kuta u spavaćoj sobi i pita kada ćeš to doći popraviti. Ti
        pomisliš da bi bilo dovoljno više prozračivati. Tko je u pravu? Nekad on, nekad ti, a često pomalo obojica.
        Plijesan nije pitanje mišljenja, nego uzroka. A njega treba utvrditi prije nego što se počnete svađati
        oko novca.
      </Perex>

      <Shrnuti>
        <li>Plijesan zbog nedostatka stana ili zgrade (prokišnjavanje, prozori koji ne brtve, toplinski most) ide na tebe.</li>
        <li>Plijesan zbog lošeg korištenja (premalo prozračivanja i grijanja, sušenje rublja) ide na najmoprimca.</li>
        <li>Najmoprimac mora nedostatak prijaviti bez nepotrebnog odgađanja, inače gubi naknadu troškova i eventualno i sniženje.</li>
        <li>Bez fotografija i primopredajnog zapisnika izgubit ćeš svaki spor oko jamčevine.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="pricina">Odakle dolazi plijesan</H2>
      <P>
        Plijesni treba vlaga. Ona u stan dolazi na dva načina: izvana, zbog stanja
        zgrade, ili iznutra, zbog toga kako se u stanu živi. Pučki pravobranitelj (veřejný ochránce práv) to u svom
        letku sažima jednako: uzrok su i građevinski nedostaci i nepravilno korištenje stana.
      </P>
      <Tabulka
        hlavicka={['Nedostatak stana ili zgrade', 'Način korištenja']}
        radky={[
          ['prokišnjavanje kroz krov, balkon ili od susjeda', 'premalo prozračivanja, osobito zimi'],
          ['propusnost oko prozora, cijevi koje propuštaju', 'nedovoljno grijanje, isključeno grijanje u dijelu stana'],
          ['toplinski mostovi, loša izolacija zgrade', 'sušenje rublja u stanu bez prozračivanja'],
          ['vlažni zidovi, oštećena izolacija temelja', 'namještaj tik uz hladni vanjski zid'],
          ['ventilacija kupaonice koja ne radi', 'kuhanje i tuširanje bez ventilacije'],
        ]}
      />
      <P>
        Nekoliko smjernica koje pomažu procijeniti uzrok još prije stručnjaka:
      </P>
      <Seznam>
        <Polozka>
          <strong>Gdje je plijesan.</strong> Kut vanjskog zida, špalete prozora ili mjesto ispod stropa
          na zadnjem katu upućuju prije na toplinski most ili prokišnjavanje. Plijesan iza ormara ili
          na mjestima gdje se suši rublje upućuje prije na korištenje.
        </Polozka>
        <Polozka>
          <strong>Je li u stanu bila i ranije.</strong> Kad se pojavljuje kod svakog najmoprimca na
          istom mjestu, problem je najvjerojatnije u zgradi.
        </Polozka>
        <Polozka>
          <strong>Je li se nešto promijenilo u stanu.</strong> Novi PVC prozori bez prozračivanja ili
          zabrtvljene ventilacijske rešetke mogu od nekad suhog stana napraviti vlažan.
        </Polozka>
        <Polozka>
          <strong>Kako se u stanu živi.</strong> Četvero ljudi u garsonijeri (1+kk) sa sušilom u dnevnoj sobi stvori
          više vlage nego jedna osoba koja dolazi samo spavati.
        </Polozka>
      </Seznam>

      <H2 id="kdo">Tko za nju odgovara</H2>
      <P>
        Osnova je u <Zakon>§ 2257</Zakon> Građanskog zakonika. Najmodavac tijekom
        najma održava stan i zgradu u stanju prikladnom za korištenje. Najmoprimac obavlja i plaća samo redovito
        održavanje i sitne popravke povezane s korištenjem stana.
      </P>
      <H3>Plijesan zbog nedostatka stana ili zgrade</H3>
      <P>
        Kad plijesan uzrokuje prokišnjavanje, toplinski most ili prozor koji ne brtvi, radi se o nedostatku koji moraš
        otkloniti ti, i to u primjerenom roku nakon što ti ga je najmoprimac prijavio (<Zakon>§ 2265 st. 1</Zakon>).
        Ako je uzrok u zajedničkim dijelovima zgrade, primjerice u krovu ili fasadi, prema
        najmoprimcu za njega i dalje odgovaraš ti. Popravak ipak moraš izboriti kod{' '}
        <OdkazHeslo slug="svj">zajednice vlasnika (SVJ)</OdkazHeslo> ili upravitelja zgrade.
      </P>
      <H3>Plijesan zbog lošeg korištenja</H3>
      <P>
        Najmoprimac mora stan koristiti uredno u skladu s ugovorom (<Zakon>§ 2255</Zakon>). Kad je plijesan
        nastala zato što stan nije prozračivao i grijao, radi se o oštećenju za koje odgovara on. Mora ga
        otkloniti sam. Ako to ne učini, otklonit ćeš ga ti na njegov trošak (<Zakon>§ 2267</Zakon>).
      </P>
      <Ramecek druh="pozor">
        <p>
          Mnogo je slučajeva napola. Stan ima slabije mjesto kod prozora, a najmoprimac uz to premalo prozračuje. Plijesan
          bez jednog ili drugog ne bi nastala. Ovdje se više isplati dogovor nego spor: ti popraviš
          slabo mjesto, najmoprimac prilagodi prozračivanje, a troškove bojenja podijelite.
        </p>
      </Ramecek>

      <H2 id="oznameni">Najmoprimac mora prijaviti plijesan</H2>
      <P>
        Obvezu prijaviti nedostatak najmoprimac ima izravno po zakonu (<Zakon>§ 2264 st. 1</Zakon>):
      </P>
      <Seznam>
        <Polozka>
          nedostatak koji treba otkloniti bez odgode, primjerice prokišnjavanje, prijavljuje <strong>odmah</strong>,
        </Polozka>
        <Polozka>
          drugi nedostatak koji priječi uobičajeno stanovanje prijavljuje <strong>bez nepotrebnog odgađanja</strong>.
        </Polozka>
      </Seznam>
      <P>
        Kod prokišnjavanja uz to mora napraviti ono što se razumno može očekivati da ne nastane daljnja šteta. Primjerice
        staviti kantu ispod stropa s kojeg kaplje i nazvati te. Troškove za to mu nadoknađuješ ako nedostatak
        nije prouzročio sam (<Zakon>§ 2264 st. 2</Zakon>).
      </P>
      <P>
        Što ako najmoprimac šuti? Ako nedostatak nije prijavio bez nepotrebnog odgađanja nakon što ga je uz dužnu
        pažnju mogao utvrditi, nema pravo na naknadu troškova. A kad ga zatim otkloni sam, nema pravo
        ni na sniženje najamnine (<Zakon>§ 2265 st. 3</Zakon>). Plijesan koja se godinu dana tiho
        širila po zidu tako barem djelomično ide na njega, iako je njezin uzrok bio nedostatak zgrade.
      </P>

      <H2 id="dokumentace">Kako dokumentirati plijesan</H2>
      <P>
        Spor oko plijesni odlučuje se prema tome tko ima bolju dokumentaciju. Čim saznaš za plijesan:
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Dogovori pregled.</strong> Kad ga najaviš unaprijed u primjerenom roku, najmoprimac
          ti ga mora omogućiti u nužnom opsegu, kao i pristup radi popravka
          (<Zakon>§ 2219 st. 1</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Fotografiraj s datumom.</strong> Cijelu prostoriju, da se vidi gdje je plijesan,
          i detalj s nečim za mjerilo. Fotografiraj i okolinu: sušilo, namještaj uz zid, stanje prozora, ventilacijske
          rešetke.
        </Polozka>
        <Polozka>
          <strong>Izmjeri vlagu.</strong> Običan sobni higrometar sam po sebi ništa ne dokazuje,
          ali ponovljeno mjerenje u isto vrijeme daje sliku o tome kako se u stanu živi.
        </Polozka>
        <Polozka>
          <strong>Zapiši što ste rekli.</strong> Kratak e-mail nakon pregleda: što si vidio,
          što ćeš napraviti ti, što treba napraviti najmoprimac i do kada. Pisani trag vrijedi više od najboljeg sjećanja.
        </Polozka>
        <Polozka>
          <strong>Kod plijesni koja se ponavlja pozovi stručnjaka.</strong> Građevinsko-tehnički pregled ili
          termovizijska snimka pokazat će toplinske mostove i prokišnjavanje. Košta, ali u sporu ima
          veću težinu od tvoje fotografije i tvrdnje najmoprimca.
        </Polozka>
      </Seznam>
      <P>
        Najvrjedniji dokument ipak nastaje prije nego što ikakve plijesni ima. To
        je <OdkazClanek slug="predavaci-protokol">primopredajni zapisnik</OdkazClanek> s fotografijama
        s useljenja. Kad u njemu imaš čiste kutove i suhe špalete, imaš dokaz u kakvom je stanju najmoprimac stan preuzeo.
      </P>

      <H2 id="sleva">Sniženje najamnine i popravak na tvoj račun</H2>
      <P>
        Kad se radi o nedostatku koji moraš otkloniti ti, a ne otkloniš ga bez nepotrebnog odgađanja
        i uredno, najmoprimac ga može otkloniti sam i tražiti naknadu opravdanih troškova, odnosno
        sniženje najamnine. To ne vrijedi ako nedostatak nije bitan (<Zakon>§ 2265 st. 2</Zakon>).
        Opći postupak kod prijavljenih nedostataka nalazi se u članku
        o <OdkazClanek slug="zavady-a-opravy">kvarovima i popravcima</OdkazClanek>.
      </P>
      <Seznam>
        <Polozka>
          <strong>Prijeboj.</strong> Najmoprimac ono što od tebe traži može prebiti s najamninom,
          najviše do iznosa jedne mjesečne najamnine (<Zakon>§ 2208 st. 2</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Šest mjeseci.</strong> Potraživanje najmoprimac mora istaknuti u roku od šest mjeseci od trenutka
          kad je nedostatak utvrdio ili ga je mogao utvrditi. Ako to ne stigne, a ti prigovoriš zakašnjelom isticanju,
          sud mu ga neće priznati (<Zakon>§ 2208 st. 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Visina sniženja.</strong> Zakon za stanove ne određuje fiksni postotak. Ovisi o tome koliko
          nedostatak ograničava stanovanje: jedno je plijesan u kutu kupaonice, a drugo spavaća soba u kojoj se ne može boraviti.
        </Polozka>
        <Polozka>
          <strong>Krajnji slučaj.</strong> Kad nedostatak ne otkloniš ni u naknadnom roku, a radi se
          o grubom kršenju tvojih obveza, najmoprimac može otkazati najam bez otkaznog roka
          (<Zakon>§ 2266</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Najamnina je 16.000 CZK. U siječnju najmoprimac prijavi plijesan u spavaćoj sobi ispod krova jer
          prokišnjava. Na popravak krova čekaš tri mjeseca na zajednicu vlasnika, a spavaća soba se u međuvremenu gotovo ne može
          koristiti. Razuman dogovor je primjerice sniženje od 2.000 CZK mjesečno do popravka, dakle 6.000 CZK.
          Dogovoriti se i imati to u e-mailu izaći će jeftinije nego čekati hoće li najmoprimac
          sam početi odbijati od najamnine.
        </p>
      </Ramecek>

      <H2 id="kauce">Plijesan i spor oko jamčevine</H2>
      <P>
        Pri prestanku najma vraćaš <OdkazHeslo slug="jistota">jamčevinu (jistota)</OdkazHeslo> i prebijaš
        s njom ono što ti najmoprimac iz najma duguje (<Zakon>§ 2254 st. 2</Zakon>). Najmoprimac ti mora stan
        vratiti u stanju u kojem ga je preuzeo, osim uobičajenog trošenja i nedostataka koje si morao
        otkloniti ti (<Zakon>§ 2293 st. 1</Zakon>).
      </P>
      <P>
        Iz toga proizlaze dva pravila:
      </P>
      <Seznam>
        <Polozka>
          <strong>Plijesan zbog nedostatka zgrade ne odbijaš od jamčevine.</strong> To je nedostatak koji moraš otkloniti
          ti, a zakon ga izričito izuzima.
        </Polozka>
        <Polozka>
          <strong>Plijesan zbog zanemarenog prozračivanja možeš odbiti,</strong> ali samo ako znaš dokazati
          tri stvari: da je pri useljenju nije bilo, da je nastala korištenjem i koliko je stajalo njezino uklanjanje.
          Dakle zapisnik s fotografijama, zapis s pregleda i račun.
        </Polozka>
      </Seznam>
      <P>
        Izblijedjela boja nakon godina stanovanja je <OdkazHeslo slug="bezne-opotrebeni">uobičajeno trošenje (běžné opotřebení)</OdkazHeslo>.
        Plijesan koju najmoprimac godinama nije rješavao ni prijavio više nije. Detaljno o tome što i kako odbijati od jamčevine
        pišemo u članku o <OdkazClanek slug="jistota-kauce">jamčevini</OdkazClanek>.
      </P>

      <H2 id="prevence">Prevencija i što napisati u ugovor</H2>
      <H3>Što možeš napraviti ti</H3>
      <Seznam>
        <Polozka>Daj provjeriti i popraviti poznata slaba mjesta prije nego što se useli sljedeći najmoprimac.</Polozka>
        <Polozka>Pazi na ventilaciju kupaonice i kuhinje. Ispravan ventilator jeftiniji je od novog bojenja.</Polozka>
        <Polozka>Kod novih prozora računaj s tim da će stan trebati više prozračivati i reci to najmoprimcu.</Polozka>
        <Polozka>Pri predaji stana pokaži najmoprimcu gdje su rizični kutovi i daj mu jednostavne upute za prozračivanje i grijanje.</Polozka>
      </Seznam>
      <H3>Što staviti u ugovor</H3>
      <Seznam>
        <Polozka>
          <strong>Kako koristiti stan.</strong> Redovito prozračivanje, grijanje svih prostorija u sezoni grijanja,
          ne sušiti rublje bez prozračivanja. To je konkretizacija urednog korištenja, a ne nova dodatna obveza.
        </Polozka>
        <Polozka>
          <strong>Kako i kamo prijavljivati nedostatke.</strong> Primjerice e-mailom s fotografijom. Zakonska obveza prijaviti
          nedostatak vrijedi i bez toga, ali dogovoreni kanal pomaže u sporu dokazati kada se o nedostatku govorilo.
        </Polozka>
        <Polozka>
          <strong>Pristup radi kontrole.</strong> Koliko unaprijed najavljuješ pregled. Zakonsko
          pravilo „u primjerenom roku” time precizirate.
        </Polozka>
      </Seznam>
      <P>
        Ugovorom ipak ne prenosiš na najmoprimca odgovornost za nedostatke zgrade. Odredbe koje
        skraćuju prava najmoprimca stana ne uzimaju se u obzir (<Zakon>§ 2235 st. 1</Zakon>). Rečenica „za
        plijesan uvijek odgovara najmoprimac” tako ti na sudu neće pomoći. Što još ide u ugovor, naći ćeš
        u članku o <OdkazClanek slug="najemni-smlouva">ugovoru o najmu</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          U Housiu uz nekretninu spremaš dokumente i bilješke, pa primopredajni zapisnik, fotografije
          s pregleda i stručno mišljenje imaš na jednom mjestu. Račune za uklanjanje plijesni upisuješ u izdatke
          uz konkretan stan, a pri prestanku najma u Housiu pripremiš obračun jamčevine.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. prosinca 2026." zdroje={META.zdroje} />
    </>
  )
}
