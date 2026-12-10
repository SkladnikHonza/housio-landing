import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'prehled-v-pronajmech',
  nadpis: 'Kako zadržati pregled nad najmovima kad stanova u Češkoj ima sve više',
  perex: 'Za jedan stan dovoljna je glava, za tri više nije. Što treba imati pod kontrolom, gdje se pregled najčešće izgubi, koji minimalni sustav funkcionira i u Excelu i kada Excel prestaje biti dovoljan.',
  tema: 'provoz',
  datum: '2026-10-08',
  minut: 9,
  sekce: [
    { id: 'co-hlidat', nadpis: 'Četiri stvari koje moraš imati pod kontrolom' },
    { id: 'kde-se-ztrati', nadpis: 'Gdje se pregled najčešće izgubi' },
    { id: 'minimum', nadpis: 'Minimalni sustav koji funkcionira i u Excelu' },
    { id: 'kdy-nestaci', nadpis: 'Kada Excel prestaje biti dovoljan' },
    { id: 'housio', nadpis: 'Kako to rješava Housio' },
    { id: 'nedela', nadpis: 'Što Housio ne radi' },
  ],
  faq: [
    {
      otazka: 'Od koliko stanova se isplati aplikacija?',
      odpoved: 'Prijelomna točka obično je između trećeg i petog stana — tu pamćenje prestaje biti dovoljno i počinju greške u rokovima. Kod jednog stana aplikacija je više udobnost nego nužnost, kod deset je Excel rizik. Odlučuje međutim i to iznajmljuješ li sam ili s nekim.',
    },
    {
      otazka: 'Što se najčešće zaboravi?',
      odpoved: 'Kraj ugovora o najmu na određeno vrijeme i valjanost servisnog pregleda plina. Oboje ima posljedice od tri mjeseca do godinu dana i oboje se primijeti tek kad je kasno. Drugi najčešći je rok za dostavu obračuna usluga — za njegovo propuštanje nastaje pravo na kaznu od pedeset kruna za svaki dan.',
    },
    {
      otazka: 'Je li dovoljno voditi evidenciju u Excelu?',
      odpoved: 'Kod jednog do dva stana da, ako imaš jednu datoteku i jednu mapu za dokumente. Problem nastaje s više stanova, s više godina i prije svega u trenutku kad s tim radi više ljudi — tada počinje verzioniranje i nitko ne zna koja je datoteka važeća.',
    },
    {
      otazka: 'Je li Housio besplatan?',
      odpoved: 'Jedna nekretnina s jednim najmoprimcem je besplatna bez vremenskog ograničenja i bez kartice, uključujući ugovore, osiguranja i izdatke. Za više nekretnina postoje plaćeni planovi: Basic pokriva do 15 nekretnina, Pro do 25. Aktualne cijene su u cjeniku na webu.',
    },
    {
      otazka: 'Mogu li iz Housia izvući podatke ako odem?',
      odpoved: 'Da, cijeli portfelj i pojedinu nekretninu izvezeš u Excel — uplate, izdatke, ugovore, najmoprimce, osiguranja i servisne preglede, svako na vlastitom listu. Nikakav otkazni rok za podatke.',
    },
  ],
  zdroje: ['Vlastito iskustvo iz rada Housia i iz iznajmljivanja; pravni rokovi u tekstu upućuju na odgovarajuće članke vodiča.'],
}

export default function PrehledVPronajmech() {
  return (
    <>
      <Perex>
        Iznajmljivanje jednog stana je hobi. Tri stana su posao na pola radnog vremena, a deset je
        mala tvrtka. Prijelaz između tih stanja nitko ne najavi — primijeti se tek po tome što ti
        nešto promakne.
      </Perex>

      <Shrnuti>
        <li>Paziti treba na rokove, novac, dokumente i stanje stana.</li>
        <li>Najskuplji su zaboravljeni rokovi, a ne neplaćene najamnine.</li>
        <li>Minimalni sustav složit ćeš i u Excelu — ali mora biti jedan.</li>
        <li>Excel pada na više godina, više stanova i više ljudi.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-hlidat">Četiri stvari koje moraš imati pod kontrolom</H2>
      <P>
        Gdje god to vodio, uvijek je riječ o istome. Kad neki od četiri stupa nedostaje, to se
        uvijek pokaže u krivom trenutku.
      </P>
      <Tabulka
        hlavicka={['Što', 'Konkretno', 'Što se dogodi kad na to ne paziš']}
        radky={[
          ['Rokovi', 'kraj ugovora, servisni pregledi, osiguranje, obračun', 'propušteni rokovi, kazne, produljeni najam'],
          ['Novac', 'propisano, što je stiglo, izdaci s dokumentima', 'ne znaš zarađuje li stan, a porez plaćaš od više'],
          ['Dokumenti', 'ugovor, zapisnik, računi, izvješća o pregledima', 'u sporu i pri kontroli stojiš praznih ruku'],
          ['Stanje stana', 'fotografije pri primopredaji, stanja mjerila', 'ne možeš razlikovati trošenje od štete'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Najskuplja stavka u ovoj tablici nije novac, nego rokovi. Neplaćena najamnina može se
          utjerati; propušteni otkazni rok kod ugovora na određeno vrijeme znači da najam teče dalje,
          a ti čekaš još mjesecima.
        </p>
      </Ramecek>

      <H2 id="kde-se-ztrati">Gdje se pregled najčešće izgubi</H2>
      <Seznam>
        <Polozka>
          <strong>U glavi.</strong> Kod jednog stana funkcionira odlično. Greška dođe u trenutku kad
          stigne drugi — jer mozak pamti <em>jedan</em> datum kraja ugovora, a ne dva.
        </Polozka>
        <Polozka>
          <strong>U e-mailu.</strong> Ugovor je u privitku negdje iz 2023., zapisnik o primopredaji
          poslao je najmoprimac preko WhatsAppa, a račun za popravak leži među fotografijama. Ništa od toga se
          ne nađe kad ti treba unutar sat vremena.
        </Polozka>
        <Polozka>
          <strong>U verzijama Excela.</strong> Klasika imena <em>byty_2026_final_opraveno_v3.xlsx</em>.
          Dok s tim radiš sam i na jednom računalu, ide. Čim se uključi partner ili
          računovođa, nitko ne zna koja datoteka vrijedi.
        </Polozka>
        <Polozka>
          <strong>Između godina.</strong> Ovogodišnju tablicu imaš, prošlogodišnju negdje, pretprošlogodišnju nećeš naći.
          A upravo pri prodaji stana ili pri kontroli porezne uprave trebaš godine
          unatrag.
        </Polozka>
      </Seznam>

      <H2 id="minimum">Minimalni sustav koji funkcionira i u Excelu</H2>
      <P>
        Prije nego počneš rješavati alat, razjasni si sustav. Ovaj funkcionira i može se složiti za sat vremena
        u bilo čemu:
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Jedno mjesto, a ne pet.</strong> Jedna datoteka i jedna mapa za dokumente, podijeljena
          po nekretninama. Ne po godinama, ne po vrstama — po stanovima. Pitanja koja ti stižu
          uvijek su o konkretnom stanu.
        </Polozka>
        <Polozka>
          <strong>Najamnina i predujmovi odvojeno.</strong> Ne jedan iznos. Predujmovi za usluge nisu
          tvoj prihod, samo ih prikupljaš i na kraju godine
          <OdkazClanek slug="vyuctovani-sluzeb"> obračunavaš</OdkazClanek>. Spojeni se ne mogu
          obračunati ni ispravno oporezovati.
        </Polozka>
        <Polozka>
          <strong>Uz svaki izdatak dokument.</strong> Fotografija računa odmah, a ne navečer. Bez dokumenta
          izdatak nećeš porezno priznati niti ćeš ga pri kontroli obraniti.
        </Polozka>
        <Polozka>
          <strong>Popis rokova s datumom, a ne s osjećajem.</strong> Kraj svakog ugovora, valjanost
          svakog <OdkazClanek slug="povinne-revize">servisnog pregleda</OdkazClanek> i osiguranja. A podsjetnik
          postavi tri mjeseca unaprijed — kod otkaza je rok tri mjeseca i kraće upozorenje
          ne vrijedi ništa.
        </Polozka>
        <Polozka>
          <strong>Fotografije pri svakoj primopredaji.</strong> Pri useljenju i pri vraćanju, sa stanjima
          mjerila. To je najjeftinije osiguranje koje u najmu imaš i odlučuje u sporu
          o <OdkazClanek slug="jistota-kauce">jamčevini</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Ako to imaš, dalje si od većine najmodavaca — bez obzira na to u čemu to vodiš.
      </P>

      <H2 id="kdy-nestaci">Kada Excel prestaje biti dovoljan</H2>
      <P>
        Excel je dobar početak i lagao bi ti svatko tko tvrdi suprotno. Prestaje biti dovoljan u konkretnim
        trenucima, a ne „općenito“:
      </P>
      <Tabulka
        hlavicka={['Situacija', 'Zašto Excel to ne izdrži']}
        radky={[
          ['Više od pet stanova', 'tablica prestaje biti pregledna i u njoj se dulje traži nego upisuje'],
          ['S tim radi više ljudi', 'verzioniranje datoteka; nitko ne zna što je važeće'],
          ['Želiš dokumente uz zapise', 'Excel ne drži datoteke, ostaju u mapi pokraj'],
          ['Trebaš paziti na rokove', 'tablica te sama ni na što ne podsjeća'],
          ['Želiš izdati potvrdu ili račun', 'piše se ručno i kod svakog se može pogriješiti'],
          ['Prošle godine', 'ili imaš deset datoteka ili jednu nepreglednu'],
        ]}
      />
      <P>
        Ako nisi ni u jednom retku, ostani kod Excela. Ozbiljno. Mijenjati alat bez razloga
        samo je dodatni posao.
      </P>

      <H2 id="housio">Kako to rješava Housio</H2>
      <P>
        Housio je aplikacija koju gradimo oko tog problema — evo što od ta četiri
        stupa pokriva i kako.
      </P>
      <Seznam>
        <Polozka>
          <strong>Sve uz stan, a ne uz vrstu zapisa.</strong> Svaka nekretnina ima karticu
          s karticama: najmoprimci, ugovori, uplate, izdaci, energija, osiguranja, servisni pregledi, dokumenti.
          Na pitanje „koliko me prošle godine stajao onaj stan u Michálkovicama“ odgovara se s jednog mjesta.
        </Polozka>
        <Polozka>
          <strong>Rokovi su vidljivi sami od sebe.</strong> Ugovori koji istječu i istekli ili nadolazeći
          servisni pregledi svijetle u pregledu, a da na njih ne moraš kliknuti.
        </Polozka>
        <Polozka>
          <strong>Najamnina i predujmovi odvojeno od početka.</strong> Propisani iznos proizlazi iz ugovora,
          a naspram njega upisuje se ono što je stvarno stiglo. Razlika se vidi na prvi pogled.
        </Polozka>
        <Polozka>
          <strong>Dokumenti se ispisuju iz podataka koje već imaš.</strong> Potvrda o plaćenoj najamnini,
          račun, godišnji obračun usluga, potvrda o primitku
          i povratu <OdkazClanek slug="jistota-kauce">jamčevine</OdkazClanek> s raspisom odbitaka
          i kamata. Ništa se ne prepisuje, pa dokument ne može govoriti nešto drugo od
          evidencije.
        </Polozka>
        <Polozka>
          <strong>Izvoz u Excel bilo kada.</strong> Cijeli portfelj ili jedna nekretnina,
          po listovima. Za računovođu, za suvlasnika ili jednostavno zato što želiš imati svoje podatke.
        </Polozka>
        <Polozka>
          <strong>Pristup za vlasnika i za tim.</strong> Vlasnik stana koji ti ga je povjerio
          može sam vidjeti popunjenost i rezultat — a da ne vidi tvoje ostale stanove.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Najčešći scenarij zbog kojeg ljudi otvaraju Housio nije „želim modernu
          aplikaciju“. Nego ovaj: u ožujku sjede nad poreznom prijavom, prihode imaju u banci, izdatke
          u tri mape i dio računa među fotografijama u mobitelu — i obećaju si da sljedeće godine
          neće ovako.
        </p>
      </Ramecek>

      <H2 id="nedela">Što Housio ne radi</H2>
      <P>
        To je dio koji većina tekstova o proizvodima izostavi, a upravo odlučuje ima li
        alat za tebe smisla.
      </P>
      <Seznam>
        <Polozka>
          <strong>Ne uparuje uplate iz banke.</strong> Povezivanje s bankom nemamo, uplate se upisuju.
          Dok ga stvarno ne budemo imali, nećemo ga ni obećavati.
        </Polozka>
        <Polozka>
          <strong>Ne nudi predloške ugovora.</strong> Predložak koji nije prošao odvjetnika na sudu je više
          rizik nego pomoć. Housio ugovore evidentira i radi s njihovim brojkama, ali odvjetnika ne zamjenjuje.
        </Polozka>
        <Polozka>
          <strong>Ne upravlja rezervacijama.</strong> Kod kratkoročnog najma evidentira boravke i može
          učitati popunjenost iz kalendara Airbnb ili Booking.com, ali rezervacijski sustav nije.
        </Polozka>
        <Polozka>
          <strong>Ne donosi odluke umjesto tebe.</strong> Je li popravak
          <OdkazHeslo slug="technicke-zhodnoceni"> tehničko poboljšanje</OdkazHeslo>, treba li
          dati otkaz i koju kamatnu stopu primijeniti kod jamčevine — to ostaje na tebi i na tvom
          savjetniku. Housio daje podlogu.
        </Polozka>
        <Polozka>
          <strong>Nije računovodstveni program.</strong> S PDV-om ne radi i dvojno knjigovodstvo ne vodi.
          Ako iznajmljuješ poslovne prostore kao obveznik PDV-a, trebaš nešto drugo.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Jedna nekretnina u Housiu je besplatna zauvijek i bez kartice — dovoljno da otkriješ
          odgovara li ti, prije nego u nj prepišeš cijeli portfelj. A ako ne, sve
          izvezeš u Excel i odeš.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="8. listopada 2026." zdroje={META.zdroje} />
    </>
  )
}
