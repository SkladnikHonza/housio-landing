import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dane-z-pronajmu',
  nadpis: 'Porez na najam stana u Češkoj: paušal 30 % ili stvarni izdaci?',
  perex: 'Izračunato na konkretnom stanu — kada se paušal isplati, kada pobjeđuju amortizacija i kamate na stambeni kredit, koji su rokovi za poreznu prijavu i što čuvati cijelu godinu.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 11,
  sekce: [
    { id: 'kdy', nadpis: 'Kada moraš podnijeti prijavu i do kada' },
    { id: 'paragraf', nadpis: 'Najam prema § 9, a ne obrt' },
    { id: 'pausal', nadpis: 'Paušal 30 % s gornjom granicom 600.000 CZK' },
    { id: 'skutecne', nadpis: 'Stvarni izdaci: što sve smiješ odbiti' },
    { id: 'odpisy', nadpis: 'Amortizacija — stavka koju paušal nikad ne dostigne' },
    { id: 'srovnani', nadpis: 'Usporedba na jednom stanu' },
    { id: 'omyly', nadpis: 'Četiri zablude koje koštaju novca' },
    { id: 'doklady', nadpis: 'Što čuvati cijelu godinu' },
  ],
  faq: [
    {
      otazka: 'Plaćaju li se na najamninu socijalno i zdravstveno osiguranje?',
      odpoved: 'Ne. Prihodi od najma prema § 9 ne ulaze u osnovice za socijalno ni zdravstveno osiguranje. Upravo se zato iznajmljivanje obično ne isplati voditi kao obrt — tamo bi se doprinosi plaćali.',
    },
    {
      otazka: 'Mogu li svake godine mijenjati paušal i stvarne izdatke?',
      odpoved: 'Način biraš za cijelo porezno razdoblje i unutar godine ga ne možeš mijenjati. Između godina prijeći možeš, ali prijelaz ima porezne posljedice — tipično usklađenje porezne osnovice. Izračunaj ga unaprijed, idealno s poreznim savjetnikom.',
    },
    {
      otazka: 'Koliko dugo se amortizira stan?',
      odpoved: 'Stan i stambena zgrada spadaju u petu amortizacijsku skupinu, dakle 30 godina. Kod ravnomjerne amortizacije u prvoj je godini riječ o nižem postotku nabavne vrijednosti, a u sljedećim godinama o stalnom iznosu.',
    },
    {
      otazka: 'Oporezuje li se najamnina koju najmoprimac nije platio?',
      odpoved: 'Kod fizičke osobe s prihodima prema § 9 oporezuje se ono što ti je u toj godini stvarno stiglo. Propisanu, a neplaćenu najamninu ne oporezuješ. Kad je najmoprimac doplati kasnije, oporezuješ je u godini u kojoj je uplata stigla.',
    },
    {
      otazka: 'Trebam li za najam stana obrtnicu?',
      odpoved: 'Za običan dugoročni najam ne. Čim uz stanovanje dodaješ usluge poput čišćenja, mijenjanja posteljine ili recepcije — tipično kod kratkoročnog najma preko platformi — riječ je o usluzi smještaja, koja zahtijeva obrtno ovlaštenje.',
    },
  ],
  zdroje: ['§ 9 i § 38g Zakona o porezima na dohodak', 'informacije Porezne uprave (Finanční správa)'],
}

export default function DaneZPronajmu() {
  return (
    <>
      <Perex>
        Prihod od najma stana oporezuje se prema <Zakon>§ 9 Zakona o porezima na dohodak</Zakon> (zákon
        o daních z příjmů). Odluka koja te stoji najviše novca samo je jedna: hoćeš li primijeniti paušal
        30 % ili stvarne izdatke. Kod stana sa stambenim kreditom razlika lako iznosi desetke tisuća godišnje.
      </Perex>

      <Shrnuti>
        <li>Na najam prema § 9 ne plaća se ni socijalno ni zdravstveno osiguranje.</li>
        <li>Paušal je 30 % prihoda, najviše 600.000 CZK — dakle potpuno iskorišten do prihoda od 2 milijuna godišnje.</li>
        <li>Stvarni izdaci gotovo uvijek pobjeđuju ako imaš stambeni kredit ili amortiziraš.</li>
        <li>Oporezuje se ono što ti je stvarno stiglo, a ne ono što si propisao.</li>
        <li>Rok je tri mjeseca nakon kraja godine, elektronički četiri, sa savjetnikom šest.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Kada moraš podnijeti prijavu i do kada</H2>
      <P>
        Dvije granice po kojima ćeš to prepoznati:
      </P>
      <Seznam>
        <Polozka>
          <strong>Zaposlen si</strong> i uz to imaš prihode od najma iznad <strong>20.000 CZK</strong>{' '}
          godišnje? Podnosiš poreznu prijavu (daňové přiznání), a poslodavac ti neće napraviti godišnji obračun.
        </Polozka>
        <Polozka>
          <strong>Nisi zaposlen</strong>? Odlučuje ukupni godišnji prihod — prijava se podnosi kad
          premaši <strong>50.000 CZK</strong>.
        </Polozka>
      </Seznam>
      <Tabulka
        hlavicka={['Kako podnosiš', 'Rok', 'Za koga']}
        radky={[
          ['Na papiru', '3 mjeseca nakon kraja godine (u pravilu 1. travnja)', 'Tko nema podatkovni pretinac (datová schránka)'],
          ['Elektronički', '4 mjeseca (u pravilu početak svibnja)', 'Podatkovnim pretincem ili preko portala'],
          ['Preko poreznog savjetnika', '6 mjeseci (u pravilu 1. srpnja)', 'Punomoć treba prijaviti na vrijeme'],
        ]}
      />
      <P>
        Kad rok padne na vikend ili praznik, pomiče se na najbliži radni dan — zato je elektronički
        rok ponekad 2., a ponekad 4. svibnja.
      </P>

      <H2 id="paragraf">Najam prema § 9, a ne obrt</H2>
      <P>
        Običan dugoročni najam stana prihod je od najma prema § 9. To nije poduzetništvo, ne trebaš
        obrtno ovlaštenje i ne plaćaš na to doprinose. Granica se pomiče u trenutku kad uz
        stanovanje dodaš usluge — čišćenje, mijenjanje posteljine, recepciju, kratke boravke gostiju. Tada je
        već riječ o usluzi smještaja prema § 7 sa svime što uz to ide, kako objašnjavam
        u članku <OdkazClanek slug="kratkodoby-pronajem">o kratkoročnom najmu</OdkazClanek>.
      </P>

      <H2 id="pausal">Paušal 30 % s gornjom granicom 600.000 CZK</H2>
      <P>
        Od prihoda odbiješ 30 %, ali najviše 600.000 CZK godišnje. Gornja granica u potpunosti se iskoristi
        kod prihoda od 2 milijuna kruna godišnje; iznad te granice paušal više ne raste. Ne moraš ništa
        dokazivati ni čuvati račune i vodiš samo evidenciju prihoda.
      </P>
      <P>
        Paušal ima smisla kod stana bez kredita koji si naslijedio ili davno otplatio i u kojem
        prošle godine ništa nisi popravljao. Čim ipak imaš amortizaciju ili kamate, obično gubi.
      </P>

      <H2 id="skutecne">Stvarni izdaci: što sve smiješ odbiti</H2>
      <Seznam>
        <Polozka><strong>Amortizacija</strong> stana — najveća stavka, vidi niže.</Polozka>
        <Polozka><strong>Kamate na stambeni kredit</strong> za kupnju stana koji iznajmljuješ (glavnica ne, samo kamate).</Polozka>
        <Polozka><strong>Popravci i održavanje</strong> — krečenje, popravak bojlera, zamjena slavine.</Polozka>
        <Polozka><strong>Osiguranje</strong> nekretnine i od odgovornosti.</Polozka>
        <Polozka><strong>Porez na nekretnine</strong> (daň z nemovitých věcí) za stan koji iznajmljuješ.</Polozka>
        <Polozka><strong>Uplate u pričuvu</strong> (fond oprav) u mjeri u kojoj je riječ o troškovima popravaka i upravljanja.</Polozka>
        <Polozka><strong>Naknada upravitelju</strong>, agencijska provizija za posredovanje najma, oglašavanje.</Polozka>
        <Polozka><strong>Bankovne naknade</strong> za račun koji vodiš za najam, poštarina, putni troškovi do stana.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Tehničko poboljšanje (technické zhodnocení) nije popravak.</strong> Nova kuhinja, toplinska izolacija ili
          preuređenje kupaonice ne stavljaju se u izdatke odjednom — povećavaju nabavnu vrijednost i amortiziraju se.
          Granica je 80.000 CZK po poreznom razdoblju na jednoj imovini.
        </p>
      </Ramecek>
      <P>
        Detaljna analiza pojedinih stavki i dokumenata nalazi se u članku
        o <OdkazClanek slug="vydaje-z-pronajmu">stvarnim izdacima od najma</OdkazClanek>.
      </P>

      <H2 id="odpisy">Amortizacija — stavka koju paušal nikad ne dostigne</H2>
      <P>
        Stan spada u petu amortizacijsku skupinu, dakle amortizira se 30 godina. Nabavna vrijednost je
        kupovna cijena stana; vrijednost zemljišta se ne amortizira, pa kod obiteljske kuće cijenu
        treba podijeliti.
      </P>
      <Ramecek druh="priklad">
        <p>
          Stan kupljen za 2.400.000 CZK. Kod ravnomjerne amortizacije godišnji otpis u sljedećim godinama
          iznosi otprilike <strong>80.000 CZK</strong>. Za toliko ti se svake godine smanjuje porezna osnovica, a da
          ništa ne platiš — novac si izdao pri kupnji.
        </p>
      </Ramecek>
      <P>
        Ako si stan kupio znatno prije nego što si ga počeo iznajmljivati, postoje posebna pravila
        za određivanje nabavne vrijednosti. To je upravo pitanje za računovođu — razlika u amortizaciji može biti
        znatna, a pogrešno određena nabavna vrijednost vuče se punih trideset godina.
      </P>

      <H2 id="srovnani">Usporedba na jednom stanu</H2>
      <Ramecek druh="priklad">
        <p>
          <strong>Najamnina 20.000 CZK mjesečno, dakle 240.000 CZK godišnje.</strong>
        </p>
        <p>
          <strong>Paušal:</strong> izdaci 72.000 CZK, porezna osnovica 168.000 CZK, porez 15 % =
          <strong> 25.200 CZK</strong>.
        </p>
        <p>
          <strong>Stvarni izdaci:</strong> amortizacija 80.000 + kamate na kredit 48.000 + popravci 25.000
          + osiguranje 4.000 + porez na nekretnine 1.500 = 158.500 CZK. Porezna osnovica 81.500 CZK,
          porez 15 % = <strong>12.225 CZK</strong>.
        </p>
        <p>
          Razlika <strong>12.975 CZK godišnje</strong>, dakle gotovo sedam mjesečnih najamnina kroz deset godina.
        </p>
      </Ramecek>
      <P>
        Porezna stopa je 15 % za dio porezne osnovice do 36-erostruke prosječne plaće i 23 % iznad te
        granice. Kod jednog stana koji iznajmljuješ obično nećeš doći do više stope, osim ako uz to
        nemaš visok prihod iz radnog odnosa.
      </P>

      <H2 id="omyly">Četiri zablude koje koštaju novca</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Predujmovi za usluge nisu tvoj prihod</strong> ako ih samo prikupljaš, iz njih plaćaš
          dobavljače i na kraju godine ih obračunaš. Prihod je najamnina.
        </Polozka>
        <Polozka>
          <strong>Jamčevina (jistota) nije prihod</strong> — to je povratni predujam. Prihodom postaje tek u trenutku
          kad iz nje nešto opravdano zadržiš.
        </Polozka>
        <Polozka>
          <strong>Neplaćenu najamninu ne oporezuješ.</strong> Oporezuje se ono što ti je u toj godini stvarno stiglo.
        </Polozka>
        <Polozka>
          <strong>Paušal ne znači nikakvu evidenciju.</strong> Visinu prihoda svejedno moraš moći dokazati —
          tipično izvodom s računa.
        </Polozka>
      </Seznam>

      <H2 id="doklady">Što čuvati cijelu godinu</H2>
      <Seznam>
        <Polozka>pregled primljenih uplata po mjesecima i po stanovima,</Polozka>
        <Polozka>račune za popravke i održavanje s datumom i dobavljačem,</Polozka>
        <Polozka>godišnji obračun usluga i obračun od zajednice vlasnika (SVJ),</Polozka>
        <Polozka>potvrdu banke o plaćenim kamatama,</Polozka>
        <Polozka>police osiguranja i potvrdu o plaćenom porezu na nekretnine,</Polozka>
        <Polozka>kupoprodajni ugovor i dokumente o tehničkom poboljšanju zbog amortizacije.</Polozka>
      </Seznam>
      <P>
        Dokumenti se čuvaju dugo — kod plaćanja povezanih s PDV-om riječ je o deset godina od kraja
        poreznog razdoblja u kojem je plaćanje izvršeno. U praksi to znači ništa ne brisati.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio može preuzeti jednu radnu knjigu sa svime što za nekretninu imaš kroz cijelo vrijeme — primljene
          uplate po mjesecima, izdatke s dobavljačima i kategorijama, ugovore, osiguranja i servisne preglede.
          Računovođa tako dobiva podlogu za prijavu jednim klikom umjesto slaganja iz e-mailova
          i bankovnih izvoda. A budući da se evidentira ono što je stvarno stiglo, brojke se slažu s onim
          što treba oporezovati.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          Ne želiš to računati ručno? Upotrijebi <OdkazKalkulacka slug="dan-z-pronajmu">kalkulator poreza na najam</OdkazKalkulacka> —
          računa izravno u pregledniku, ništa se nikamo ne šalje.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1. listopada 2026." zdroje={META.zdroje} />
    </>
  )
}
