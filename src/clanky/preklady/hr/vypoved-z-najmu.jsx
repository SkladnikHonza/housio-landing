import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vypoved-z-najmu',
  nadpis: 'Otkaz najma stana u Češkoj: razlozi, rokovi i što u njemu ne smije nedostajati',
  perex: 'Kada je dovoljan otkazni rok od tri mjeseca, kada se najam može prekinuti odmah i zašto je većina otkaza nevaljana zbog jedne rečenice koja nedostaje. S postupkom i predloškom.',
  tema: 'problemy',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 10,
  sekce: [
    { id: 'kdo', nadpis: 'Tko može otkazati i pod kojim uvjetima' },
    { id: 'duvody', nadpis: 'Razlozi za otkaz s rokom od tri mjeseca' },
    { id: 'okamzita', nadpis: 'Otkaz bez otkaznog roka' },
    { id: 'nalezitosti', nadpis: 'Što otkaz mora sadržavati' },
    { id: 'namitky', nadpis: 'Prigovori najmoprimca i sud' },
    { id: 'vyklizeni', nadpis: 'Što ako se najmoprimac ne iseli' },
    { id: 'chyby', nadpis: 'Najčešće pogreške' },
  ],
  faq: [
    {
      otazka: 'Mogu li otkazati najam na određeno vrijeme?',
      odpoved: 'Samo iz zakonskih razloga, jednako kao kod najma na neodređeno vrijeme. Razlog „trebam stan za sebe ili rođaka“ ipak se ne odnosi na određeno vrijeme — on je rezerviran za najam na neodređeno vrijeme.',
    },
    {
      otazka: 'Moram li najmoprimca prije otkaza na nešto upozoriti?',
      odpoved: 'Kod povrede obveza da. Prije otkaza bez otkaznog roka moraš pozvati najmoprimca da otkloni nedopušteno ponašanje ili protupravno stanje. Bez poziva sud će otkaz u pravilu poništiti.',
    },
    {
      otazka: 'Od kada teče otkazni rok?',
      odpoved: 'Tromjesečni otkazni rok teče od prvog dana kalendarskog mjeseca koji slijedi nakon mjeseca u kojem je otkaz stigao drugoj strani. Otkaz dostavljen 20. svibnja dakle znači završetak najma 31. kolovoza.',
    },
    {
      otazka: 'Što ako najmoprimac ne preuzme otkaz?',
      odpoved: 'Odlučuje prispijeće, a ne preuzimanje. Pošiljka dostavljena na adresu stana u pravilu se smatra prispjelom, čak i ako je primatelj ne podigne. Zato je važno slati na točnu adresu i dokazati dostavu.',
    },
    {
      otazka: 'Mogu li najmoprimcu promijeniti bravu ili isključiti vodu?',
      odpoved: 'Ne. To je samopomoć koju zakon ne dopušta, i time dolaziš u ulogu onoga tko krši pravo — uključujući naknadu štete. Iseljenje rješava sud, a zatim ovršitelj.',
    },
  ],
  zdroje: ['§ 2286 do § 2296 Građanskog zakonika'],
}

export default function VypovedZNajmu() {
  return (
    <>
      <Perex>
        Otkaz najma stana (výpověď z nájmu) jedna je od rijetkih stvari kod kojih formalna pogreška košta
        tri mjeseca vremena. Zakon štiti najmoprimca kao slabiju stranu i daje mu pravo da otkaz preispita
        sud — zato su razlozi i obvezni sadržaj točno propisani.
      </Perex>

      <Shrnuti>
        <li>Najmoprimac može otkazati najam na neodređeno vrijeme bez razloga, a tebi uvijek treba zakonski razlog.</li>
        <li>Otkaz mora biti u pisanom obliku, sadržavati razlog i pouku o pravu na prigovor — inače je nevaljan.</li>
        <li>Otkazni rok iznosi tri mjeseca i teče od prvog dana sljedećeg mjeseca.</li>
        <li>Kod duga od najmanje tri mjeseca može se otkazati bez otkaznog roka, ali tek nakon poziva na otklanjanje.</li>
        <li>Najmoprimac ima dva mjeseca da predloži sudu preispitivanje.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Tko može otkazati i pod kojim uvjetima</H2>
      <Tabulka
        hlavicka={['', 'Najmoprimac', 'Najmodavac']}
        radky={[
          ['Neodređeno vrijeme', 'bez razloga, 3 mjeseca', 'samo iz zakonskog razloga, 3 mjeseca'],
          ['Određeno vrijeme', 'pri bitnoj promjeni okolnosti', 'samo iz zakonskog razloga'],
          ['Osobito teška povreda', '—', 'bez otkaznog roka, nakon poziva na otklanjanje'],
        ]}
      />
      <P>
        Otkaz uvijek mora stići drugoj strani u pisanom obliku. Vrijedi načelo prispijeća: odlučuje
        trenutak kad je pošiljka dospjela u sferu primatelja, a ne kad ju je podigao.
      </P>

      <H2 id="duvody">Razlozi za otkaz s rokom od tri mjeseca</H2>
      <P>
        Prema <Zakon>§ 2288</Zakon> možeš otkazati najam ako:
      </P>
      <Seznam>
        <Polozka><strong>je najmoprimac teško povrijedio svoju obvezu</strong> — obično dug za najamninu ili usluge, neprijavljeni podnajam, oštećivanje stana;</Polozka>
        <Polozka><strong>je osuđen za namjerno kazneno djelo</strong> počinjeno protiv najmodavca, člana njegova kućanstva, osobe koja stanuje u zgradi ili protiv tuđe imovine u zgradi;</Polozka>
        <Polozka><strong>stan treba isprazniti</strong> jer je iz razloga javnog interesa potrebno s njim postupiti tako da se više ne može koristiti;</Polozka>
        <Polozka><strong>postoji drugi jednako ozbiljan razlog</strong> za otkaz najma.</Polozka>
      </Seznam>
      <P>
        Kod najma <strong>na neodređeno vrijeme</strong> možeš uz to otkazati kad stan trebaš za sebe
        ili za svog bračnog druga koji se razveo, ili za rođaka u ravnoj liniji ili brata ili sestru.
        Pazi na to da stan tada moraš doista upotrijebiti u navedenu svrhu — inače najmoprimcu nastaje
        pravo na naknadu.
      </P>

      <H2 id="okamzita">Otkaz bez otkaznog roka</H2>
      <P>
        Prema <Zakon>§ 2291</Zakon> možeš otkazati najam bez otkaznog roka kad najmoprimac krši svoje
        obveze <strong>na osobito težak način</strong>. Zakon sam navodi:
      </P>
      <Seznam>
        <Polozka>neplaćanje najamnine i troškova usluga za razdoblje od <strong>najmanje tri mjeseca</strong>,</Polozka>
        <Polozka>oštećivanje stana ili zgrade na težak ili nepopravljiv način,</Polozka>
        <Polozka>uzrokovanje drugih teških šteta ili smetnji najmodavcu ili osobama koje stanuju u zgradi,</Polozka>
        <Polozka>neovlašteno korištenje stana na drugi način ili u drugu svrhu od ugovorene.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Najprije poziv, tek onda otkaz.</strong> Prije otkaza bez otkaznog roka moraš pozvati
          najmoprimca da otkloni nedopušteno ponašanje ili protupravno stanje. Bez dokazivog poziva sud
          će otkaz u pravilu poništiti, čak i ako dug doista postoji.
        </p>
      </Ramecek>
      <P>
        Dug za tri mjeseca ne mora biti uzastopan — odlučuje ukupni dug koji odgovara trima mjesečnim
        uplatama. Praktičan postupak s najmoprimcem koji ne plaća opisujem
        u članku <OdkazClanek slug="neplatici-najemnik">o najmoprimcu koji ne plaća</OdkazClanek>.
      </P>

      <H2 id="nalezitosti">Što otkaz mora sadržavati</H2>
      <Seznam cislovany>
        <Polozka><strong>Pisani oblik</strong> i oznaku obiju strana i stana.</Polozka>
        <Polozka><strong>Konkretan razlog za otkaz</strong> opisan činjenično — ne samo pozivanje na paragraf. „Dug za najamninu za razdoblje od lipnja do kolovoza 2026. u iznosu od 60.000 CZK“ činjenični je opis, a „teška povreda obveza“ nije.</Polozka>
        <Polozka><strong>Pouku o pravu na prigovor</strong> i na prijedlog sudu da preispita opravdanost otkaza. <strong>Bez pouke otkaz je nevaljan</strong> — to je najčešći razlog zašto otkazi padaju.</Polozka>
        <Polozka><strong>Potpis</strong> i dokazivu dostavu.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          „Pouka: Imate pravo uložiti prigovor protiv ovog otkaza i predložiti sudu da preispita
          njegovu opravdanost, i to u roku od dva mjeseca od dana kada Vam je otkaz dostavljen.“
        </p>
      </Ramecek>

      <H2 id="namitky">Prigovori najmoprimca i sud</H2>
      <P>
        Najmoprimac ima pravo u roku od dva mjeseca od dostave otkaza predložiti sudu da preispita je li
        otkaz opravdan. Do odluke suda najam i dalje teče prema otkaznom roku — otkaz se dakle ne
        obustavlja, ali ako sud odluči u korist najmoprimca, najam traje dalje.
      </P>
      <P>
        U praksi to znači da se ne isplati računati s datumom iseljenja prije nego što taj dvomjesečni
        rok istekne.
      </P>

      <H2 id="vyklizeni">Što ako se najmoprimac ne iseli</H2>
      <Seznam cislovany>
        <Polozka><strong>Pisani poziv na iseljenje</strong> s rokom i upozorenjem na naknadu štete za korištenje stana bez pravne osnove. Pošalji ga najmanje 14 dana prije podnošenja prijedloga sudu.</Polozka>
        <Polozka><strong>Prijedlog za iseljenje</strong> općinskom (okresní) sudu prema mjestu stana. Od 1. siječnja 2026. sud može izdati nalog za iseljenje bez ročišta — najmoprimac tada ima 15 dana za iseljenje ili prigovor. Postupak razlažem u članku <OdkazClanek slug="neplatici-najemnik">o najmoprimcu koji ne plaća</OdkazClanek>.</Polozka>
        <Polozka><strong>Ovrha iseljenjem</strong>, koju provodi sudski ovršitelj (soudní exekutor) nakon pravomoćnog naloga ili presude.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Promjena brave, isključivanje vode ili iznošenje stvari nedopuštena je samopomoć. Time dolaziš
          u položaj onoga tko krši pravo — a dugu najmoprimca dodaješ vlastitu odgovornost za štetu.
        </p>
      </Ramecek>

      <H2 id="chyby">Najčešće pogreške</H2>
      <Seznam>
        <Polozka>nedostaje pouka o pravu na prigovor,</Polozka>
        <Polozka>općenito formuliran razlog bez opisa činjenica,</Polozka>
        <Polozka>otkaz bez prethodnog poziva na otklanjanje,</Polozka>
        <Polozka>razlog za otkaz koji je u ugovoru, ali ga zakon ne poznaje,</Polozka>
        <Polozka>nedokazana dostava — e-mail bez potvrde na sudu ne prolazi,</Polozka>
        <Polozka>računanje otkaznog roka od dana dostave umjesto od prvog dana sljedećeg mjeseca.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio za svaki ugovor drži raspored plaćanja i stvarno primljene uplate po mjesecima. Kad dođe
          do otkaza, dug imaš dokazan mjesec po mjesec umjesto natezanja oko izvoda — a nadzorna ploča
          upozorit će te na neplaćene mjesece prije nego što postanu tri.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. prosinca 2026." zdroje={META.zdroje} />
    </>
  )
}
