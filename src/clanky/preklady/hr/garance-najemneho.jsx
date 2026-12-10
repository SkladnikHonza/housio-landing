import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'garance-najemneho',
  nadpis: 'Državno jamstvo najamnine u Češkoj: isplati li se iznajmiti preko kontaktnog mjesta?',
  perex: 'Od 2026. vrijedi zakon o potpori stanovanju, a s njim i stanovanje s jamstvom: ovlašteni pružatelj jamči ti za najamninu, usluge i štete kad iznajmiš kućanstvu u stambenoj nuždi. Kako to stvarno funkcionira, koliko jamstvo pokriva, koje ima zamke i kako početi.',
  tema: 'najemne',
  datum: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'co-to-je', nadpis: 'Što je stanovanje s jamstvom' },
    { id: 'kdo-ruci', nadpis: 'Tko ti jamči: ne kontaktno mjesto, nego pružatelj' },
    { id: 'rozsah', nadpis: 'Što jamstvo pokriva i koliko' },
    { id: 'podminky', nadpis: 'Uvjeti: gornja granica najamnine i trajanje ugovora' },
    { id: 'postup', nadpis: 'Postupak korak po korak' },
    { id: 'plusy-minusy', nadpis: 'Prednosti i nedostaci za malog najmodavca' },
  ],
  faq: [
    {
      otazka: 'Jamči li mi za najamninu izravno država?',
      odpoved: 'Ne izravno. Jamči ti ovlašteni pružatelj s kojim sklopiš ugovor o suradnji. To može biti općina, pružatelj socijalnih usluga ili agencija za nekretnine odnosno upravljanje s ovlaštenjem od kraja. Država pružatelja financira doprinosima preko kraja.',
    },
    {
      otazka: 'Koliko pokriva jamstvo?',
      odpoved: 'Zakon određuje minimum: ukupno najmanje dvostruki iznos najviše dopuštene najamnine koja vrijedi u trenutku potpisa ugovora o suradnji. Više možete dogovoriti s pružateljem. Jamstvo pokriva samo onaj dio duga koji ne pokrije jamčevina ili osiguranje.',
    },
    {
      otazka: 'Mogu li za stan tražiti tržišnu najamninu?',
      odpoved: 'Samo do najviše dopuštene najamnine. Nju Ministarstvo za regionalni razvoj izračunava iz oglašenih cijena ili iz cjenovne karte najamnina barem jednom godišnje i objavljuje je na svojim stranicama. U prvoj godini najma najamninu ne smiješ povećati, a tijekom ugovora o suradnji ne smije porasti iznad gornje granice.',
    },
    {
      otazka: 'Na koliko dugo se obvezujem?',
      odpoved: 'Kod stanovanja s jamstvom ugovor o suradnji sklapa se najmanje na dvije godine ili na neodređeno vrijeme, a ugovor o najmu na određeno vrijeme najmanje na godinu dana. Kod podnajamnog stanovanja iznajmljuješ stan pružatelju na određeno vrijeme najmanje na dvije godine.',
    },
    {
      otazka: 'Što ako najmoprimac ne plati, a ja to ne prijavim pružatelju?',
      odpoved: 'Ugovor o suradnji mora te obvezivati da kašnjenje s plaćanjem i pritužbe prijaviš najkasnije u roku od 15 dana. Ako to ne stigneš, jamstvo se smanjuje za iznos s kojim je najmoprimac kasnio. Praćenje plaćanja zato je uvjet, a ne preporuka.',
    },
    {
      otazka: 'Gdje mogu saznati tko u mom okrugu pruža stanovanje s jamstvom?',
      odpoved: 'Na kontaktnom mjestu za stanovanje, koje je od rujna 2026. na općinskom uredu svake općine s proširenim djelokrugom, a u Pragu na uredima gradskih četvrti. Ovlaštenja pružateljima izdaje krajski ured, pa informaciju ima i kraj.',
    },
  ],
  zdroje: [
    'Zakon br. 175/2025 Zb., o potpori stanovanju, osobito § 9 i § 41 do § 53',
    'Zakon br. 129/2026 Zb., novela Zakona o potpori stanovanju (na snazi od 1. 9. 2026.)',
    'Ministarstvo za regionalni razvoj (MMR): vodič korak po korak Stanovanje s jamstvom (Krokovník Bydlení s garancí); stranica Zakon o potpori stanovanju na mmr.gov.cz',
    '§ 2295 Građanskog zakonika',
  ],
}

export default function GaranceNajemneho() {
  return (
    <>
      <Perex>
        „Država će ti jamčiti najamninu.” Tako se o zakonu o potpori stanovanju pisalo od trenutka kad je nastao
        njegov prvi prijedlog. Istina je nešto složenija. Jamstvo postoji, ali ga ne daje ured
        i ne dobiješ ga za svakog najmoprimca. Evo kako stanovanje s jamstvom funkcionira od 2026.,
        što od njega imaš i kada se isplati.
      </Perex>

      <Shrnuti>
        <li>Zakon o potpori stanovanju br. 175/2025 Zb. vrijedi od 1. 1. 2026., a velika novela br. 129/2026 Zb. od 1. 9. 2026.</li>
        <li>Jamstvo ne daje kontaktno mjesto, nego ovlašteni pružatelj: općina, socijalna služba ili agencija za nekretnine odnosno upravljanje.</li>
        <li>Jamstvo pokriva najamninu, usluge, štete i naknadu za neispražnjeni stan, ukupno najmanje dvostruki iznos najviše dopuštene najamnine.</li>
        <li>Plaćaš to nižom najamninom (gornja granica), duljom obvezom i dužnošću prijaviti dugove u roku od 15 dana.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">Što je stanovanje s jamstvom</H2>
      <P>
        Zakon o potpori stanovanju (zákon o podpoře bydlení) uvodi nekoliko „stambenih mjera potpore” za kućanstva
        u stambenoj nuždi. Dvije od njih, koje Ministarstvo za regionalni razvoj (Ministerstvo pro místní rozvoj, MMR) zajednički
        naziva <strong>stanovanje s jamstvom (bydlení s garancí)</strong>, računaju s privatnim stanovima:
      </P>
      <Tabulka
        hlavicka={['', 'Stanovanje s jamstvom', 'Podnajamno stanovanje']}
        radky={[
          ['Kome iznajmljuješ', 'izravno kućanstvu iz evidencije', 'pružatelju, koji stan daje u podnajam kućanstvu'],
          ['Tvoji ugovori', 'ugovor o suradnji s pružateljem + ugovor o najmu s kućanstvom', 'ugovor o najmu s pružateljem'],
          ['Tko ti plaća najamninu', 'najmoprimac izravno ili preko pružatelja (prema dogovoru)', 'pružatelj'],
          ['Minimalno trajanje', 'suradnja 2 godine, najam na određeno vrijeme barem 1 godinu', 'najam pružatelju na određeno vrijeme barem 2 godine'],
          ['Sigurnost za tebe', 'jamstvo pružatelja', 'najmoprimac je pružatelj, a ne kućanstvo'],
        ]}
      />
      <P>
        Najmoprimac nije bilo tko. Radi se o kućanstvu koje u evidenciji ima upisanu potrebu za stambenom
        mjerom potpore. Od rujna 2026. o upisu odlučuje Zavod za zapošljavanje (Úřad práce ČR), a prethodi mu
        savjetovanje na kontaktnom mjestu za stanovanje. Uz kućanstvo uz to često ide i pomoć
        u stanovanju: socijalni radnik koji s njim dugoročno radi na tome da stanovanje zadrži.
      </P>

      <H2 id="kdo-ruci">Tko ti jamči: ne kontaktno mjesto, nego pružatelj</H2>
      <P>
        Ovdje se najviše toga brka. <strong>Kontaktno mjesto za stanovanje (kontaktní místo pro bydlení)</strong> je općinski ured
        općine s proširenim djelokrugom (obec s rozšířenou působností; od 1. 9. 2026. svih, a u Pragu 22 ureda gradskih četvrti). Savjetuje
        svakoga tko ima problem sa stanovanjem i koordinira mjere potpore. Ali stanove samo
        ne vodi i najamninu ti ne jamči.
      </P>
      <P>
        Jamči ti <strong>pružatelj (poskytovatel)</strong>, dakle osoba s ovlaštenjem krajskog ureda. Prema
        zakonu to može biti registrirani pružatelj socijalnih usluga, agencija za nekretnine ili upravljanje
        s barem trogodišnjim iskustvom u struci, općina, gradska četvrt ili kraj. Ovlaštenja većeg
        opsega (od 11 stanova) imaju općine i krajevi te iskusni pružatelji.
      </P>
      <P>
        Pružatelj za to od kraja dobiva <strong>doprinose</strong> iz državnog novca i iz njih
        pokriva i izostala plaćanja i štete. „Državno jamstvo” je dakle jamstvo pružatelja, koje država
        financira. Za tebe iz toga proizlazi praktična stvar: jamstvo je čvrsto samo onoliko koliko i pružatelj
        s kojim potpisuješ.
      </P>
      <Ramecek druh="pozor">
        <p>
          Sam se kao privatni najmodavac u sustav ne možeš prijaviti. Stan u evidenciju stanova
          upisuje pružatelj, uz tvoju pisanu suglasnost. Bez pružatelja u tvom okrugu nema
          jamstva.
        </p>
      </Ramecek>

      <H2 id="rozsah">Što jamstvo pokriva i koliko</H2>
      <P>
        Ugovor o suradnji obvezuje pružatelja da ti podmiri dugove podržane osobe
        (<Zakon>§ 42 Zakona o potpori stanovanju</Zakon>):
      </P>
      <Seznam>
        <Polozka><strong>najamninu,</strong></Polozka>
        <Polozka><strong>troškove usluga</strong> (predujmove, manjak iz obračuna),</Polozka>
        <Polozka>
          <strong>naknadu prema § 2295 Građanskog zakonika</strong>, dakle iznos u visini najamnine
          za vrijeme u kojem najmoprimac nakon prestanka najma nije predao stan,
        </Polozka>
        <Polozka><strong>štetu na stanu ili njegovoj opremi.</strong></Polozka>
      </Seznam>
      <H3>Visina jamstva</H3>
      <P>
        Zakon određuje samo minimum: ukupno <strong>najmanje dvostruki iznos najviše dopuštene
        najamnine</strong> koja vrijedi na dan sklapanja ugovora o suradnji. Više s pružateljem
        možeš dogovoriti, ovisi o njegovim uvjetima. Jamstvo se uz to odnosi samo na onaj dio duga
        koji ne pokrije <OdkazClanek slug="jistota-kauce">jamčevina</OdkazClanek> ili osiguranje.
        Pružatelj jamči i za dugove nastale tijekom trajanja ugovora kad je on već prestao.
      </P>
      <Ramecek druh="priklad">
        <p>
          Stan od 50 m² u okrugu gdje najviša dopuštena najamnina iznosi 260 CZK/m² (broj je samo
          ilustrativan, stvarni objavljuje MMR). Gornja granica najamnine je 13.000 CZK. Zakonski minimum
          jamstva je 26.000 CZK. Najmoprimac prestane plaćati, dug za tri mjeseca je 39.000 CZK, a imaš
          jamčevinu od 26.000 CZK. Najprije se uračuna jamčevina, a preostalih 13.000 CZK podmiri pružatelj.
        </p>
      </Ramecek>
      <H3>Pazi na 15 dana</H3>
      <P>
        Kad najmoprimac plaća izravno tebi, ugovor o suradnji mora te obvezivati da pružatelju prijaviš
        svako kašnjenje s plaćanjem i svaku pritužbu <strong>najkasnije u roku od 15
        dana</strong> (<Zakon>§ 43</Zakon>). Ako to ne stigneš, jamstvo se smanjuje za iznos s kojim
        je najmoprimac kasnio. U roku od 15 dana moraš prijaviti i promjenu visine najamnine. Tko plaćanja
        provjerava jednom u tri mjeseca, izgubit će dio jamstva.
      </P>

      <H2 id="podminky">Uvjeti: gornja granica najamnine i trajanje ugovora</H2>
      <H3>Najviša dopuštena najamnina</H3>
      <P>
        Najamnina pri potpisu ugovora ne smije prijeći <strong>najvišu dopuštenu najamninu</strong>{' '}
        (<Zakon>§ 9</Zakon>). Izračunava se kao podna površina stana puta podatak o visini najamnine
        koji Ministarstvo za regionalni razvoj određuje barem jednom godišnje iz oglašenih cijena najma
        ili iz cjenovne karte najamnina Ministarstva financija. Podaci su za pojedina područja općina
        s proširenim djelokrugom i kategorije veličine stanova, a Prag ima jedan podatak. Objavljuje ih
        MMR na svojim stranicama.
      </P>
      <P>
        Gornja granica trebala bi biti blizu lokalno uobičajene najamnine. Kod stana koji je na tržištu iznadprosječan ipak
        dobiješ manje nego što bi dobio slobodno. Usporedi to s onim što pokazuje
        članak o <OdkazClanek slug="vyse-najemneho">visini najamnine</OdkazClanek>.
      </P>
      <H3>Povećanje najamnine</H3>
      <Seznam>
        <Polozka>u <strong>prvoj godini najma</strong> najamninu ne smiješ povećati,</Polozka>
        <Polozka>tijekom cijelog ugovora o suradnji najamnina ne smije porasti iznad najviše dopuštene najamnine,</Polozka>
        <Polozka>
          inače vrijede uobičajena pravila <OdkazClanek slug="zvyseni-najmu">povećanja najamnine</OdkazClanek> prema
          Građanskom zakoniku.
        </Polozka>
      </Seznam>
      <H3>Stan i trajanje ugovora</H3>
      <Seznam>
        <Polozka>stan mora ispunjavati osnovne funkcionalne standarde i proći provjeru na licu mjesta,</Polozka>
        <Polozka>ne smiješ imati dugove za pričuvu i usluge prema zajednici vlasnika (SVJ) ili upravitelju zgrade,</Polozka>
        <Polozka>smještaj stana ne smije produbljivati socijalnu isključenost na tom području,</Polozka>
        <Polozka>
          ugovor o suradnji najmanje na 2 godine ili na neodređeno vrijeme, najam
          na <OdkazHeslo slug="doba-urcita">određeno vrijeme (doba určitá)</OdkazHeslo> najmanje na 1 godinu,
        </Polozka>
        <Polozka>kod podnajamnog stanovanja najam pružatelju na određeno vrijeme najmanje na 2 godine.</Polozka>
      </Seznam>

      <H2 id="postup">Postupak korak po korak</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Saznaj tko u tvom okrugu pruža stanovanje s jamstvom.</strong> Pitaj na
          kontaktnom mjestu za stanovanje na uredu općine s proširenim djelokrugom ili na krajskom
          uredu, koji izdaje ovlaštenja.
        </Polozka>
        <Polozka>
          <strong>Dogovori uvjete.</strong> Stanovanje s jamstvom ili podnajamno stanovanje? Kolika visina
          jamstva, tko osigurava popravke, plaća li najmoprimac izravno tebi ili preko pružatelja? Sve
          to treba urediti ugovor o suradnji.
        </Polozka>
        <Polozka>
          <strong>Upis stana u evidenciju.</strong> Podnosi ga pružatelj uz tvoju pisanu suglasnost,
          fotografije i podatke o stanu. Dokazuješ da nemaš dugova prema zajednici vlasnika. Slijedi provjera dokumentacije i stana
          na licu mjesta. Stan u tom trenutku ne mora biti prazan.
        </Polozka>
        <Polozka>
          <strong>Odabir kućanstva.</strong> Pružatelj ti besplatno posreduje najmoprimca
          iz evidencije, u suradnji s kontaktnim mjestom i pomoći u stanovanju.
        </Polozka>
        <Polozka>
          <strong>Potpisivanje ugovora.</strong> Ugovor o suradnji s pružateljem i ugovor o najmu
          s kućanstvom, ili kod podnajamnog stanovanja ugovor o najmu s pružateljem. Prođi
          i uobičajene sastojke <OdkazClanek slug="najemni-smlouva">ugovora o najmu</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Najam teče.</strong> Pratiš plaćanja i u roku od 15 dana prijavljuješ kašnjenja i pritužbe.
          Pružatelj te u roku od 15 dana obavještava o problemima za koje sazna na drugi način, a o rješavanju
          pritužbi u roku od 5 radnih dana.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Sustav je nov. Pružatelji traže ovlaštenja od siječnja 2026., a ministarstvo je samo računalo
          s tim da će se prva kućanstva useliti u stanove najranije u rujnu 2026. U nizu okruga zato
          pružatelj tek počinje ili ga još nema. Konkretne uvjete, koji se mimo zakona
          razlikuju od pružatelja do pružatelja, traži da ti potvrde pisano.
        </p>
      </Ramecek>

      <H2 id="plusy-minusy">Prednosti i nedostaci za malog najmodavca</H2>
      <Tabulka
        hlavicka={['Što dobivaš', 'Što daješ zauzvrat']}
        radky={[
          ['jamstvo za najamninu, usluge, štete i neispražnjeni stan', 'najamnina najviše do gornje granice, prva godina bez povećanja'],
          ['najmoprimca ti besplatno nađe pružatelj', 'najmoprimca ne biraš posve slobodno, radi se o kućanstvu u stambenoj nuždi'],
          ['pomoć koja s kućanstvom rješava probleme prije nego što prerastu u dug', 'obveza barem na 1 do 2 godine'],
          ['kod podnajamnog stanovanja pregovaraš samo s pružateljem', 'obveza prijaviti kašnjenja i pritužbe u roku od 15 dana, inače se jamstvo smanjuje'],
          ['stabilan najam bez traženja novih najmoprimaca', 'jamstvo ima gornju granicu, kod velike štete možda neće biti dovoljno'],
        ]}
      />
      <H3>Kada to ima smisla</H3>
      <Seznam>
        <Polozka>stan je više prosječan i tržišna najamnina ne razlikuje se mnogo od gornje granice,</Polozka>
        <Polozka>stoji prazan ili se u njemu često izmjenjuju najmoprimci,</Polozka>
        <Polozka>želiš stabilan najam na godine i ne smeta ti suradnja sa socijalnim radnikom,</Polozka>
        <Polozka>u okrugu djeluje pružatelj kojem vjeruješ.</Polozka>
      </Seznam>
      <H3>Kada radije ne</H3>
      <Seznam>
        <Polozka>stan iznad standarda, kod kojeg gornja granica znatno obara najamninu,</Polozka>
        <Polozka>stan koji ćeš u roku od dvije godine trebati za sebe ili za prodaju,</Polozka>
        <Polozka>nemaš kapaciteta pratiti plaćanja i na vrijeme prijavljivati dugove.</Polozka>
      </Seznam>
      <P>
        Kako god odlučio, temelj ostaje isti: <OdkazClanek slug="provereni-najemnika">provjeriti
        najmoprimca</OdkazClanek>, imati razumnu jamčevinu i znati
        što napraviti kad <OdkazClanek slug="neplatici-najemnik">najmoprimac ne plaća</OdkazClanek>.
        Jamstvo smanjuje rizik, ali ne preuzima umjesto tebe upravljanje stanom.
      </P>

      <Ramecek druh="housio">
        <p>
          Rok od 15 dana za prijavu duga upravo je mjesto gdje se jamstvo gubi. Housio ti
          za svaki najam vodi raspored plaćanja i povijest duga mjesec po mjesec, a u plaćenim paketima te e-mailom upozori kad najamnina ne stigne. Za prijavu pružatelju tada imaš brojke pri ruci.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. prosinca 2026." zdroje={META.zdroje} />
    </>
  )
}
