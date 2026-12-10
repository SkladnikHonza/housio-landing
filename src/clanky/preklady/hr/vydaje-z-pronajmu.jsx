import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vydaje-z-pronajmu',
  nadpis: 'Stvarni izdaci kod najma u Češkoj: što odbiti i koje dokaze sačuvati',
  perex: 'Kada stvarni izdaci pobjeđuju paušal od 30 %, što točno smiješ odbiti od najamnine, kako je s pričuvom i tehničkim poboljšanjem, koliko dugo čuvati dokaze i što ako imaš više stanova ili ih posjedujete udvoje.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'kdy', nadpis: 'Kada se stvarni izdaci isplate' },
    { id: 'seznam', nadpis: 'Što možeš odbiti' },
    { id: 'fond-oprav', nadpis: 'Pričuva: izdatak već pri plaćanju' },
    { id: 'oprava', nadpis: 'Popravak ili tehničko poboljšanje' },
    { id: 'doklady', nadpis: 'Evidencija i koliko dugo čuvati dokaze' },
    { id: 'vice-bytu', nadpis: 'Više stanova, bračni drugovi i suvlasnici' },
  ],
  faq: [
    {
      otazka: 'Mogu li kod jednog stana koristiti paušal, a kod drugog stvarne izdatke?',
      odpoved: 'Ne. Prihodi od najma prema § 9 čine jednu djelomičnu poreznu osnovicu, a način odbijanja izdataka biraš za sve iznajmljene nekretnine zajedno. Za sljedeću godinu ga možeš promijeniti, ali retroaktivno u podnesenoj prijavi ne.',
    },
    {
      otazka: 'Je li doprinos u pričuvu porezni izdatak?',
      odpoved: 'Da. Prema uputi GFŘ D-59 plaćanja vlasnika jedinice za operativne izdatke, dakle u pričuvu i na račun zajednice, kod onoga tko ne vodi knjigovodstvo porezni su izdatak u trenutku plaćanja. Dio upotrijebljen za tehničko poboljšanje ipak se odbija tek kroz amortizaciju.',
    },
    {
      otazka: 'Gdje je granica između popravka i tehničkog poboljšanja?',
      odpoved: 'Popravak vraća stvar u prvobitno stanje. Tehničko poboljšanje je nadogradnja, dogradnja, građevinska preinaka, rekonstrukcija ili modernizacija. Ako izdaci za njega kod jedne imovine ukupno prijeđu 80.000 CZK, ne idu odmah u izdatke, nego povećavaju nabavnu cijenu i amortiziraju se.',
    },
    {
      otazka: 'Koliko dugo moram čuvati račune za popravke?',
      odpoved: 'Najmanje do isteka roka za utvrđivanje poreza za danu godinu. On iznosi tri godine od isteka roka za podnošenje prijave i u određenim okolnostima se produljuje, najdulje na deset godina. Dokaze o kupnji stana i o tehničkom poboljšanju čuvaj tijekom cijelog razdoblja amortizacije.',
    },
    {
      otazka: 'Iznajmljujemo stan sa suprugom u bračnoj stečevini. Tko podnosi prijavu?',
      odpoved: 'Prihodi od najma iz bračne stečevine prema § 9 st. 2 Zakona o porezu na dohodak oporezuju se samo kod jednog od bračnih drugova. On navodi cijeli prihod i sve izdatke. Tko će od vas to biti, odredite sami, a drugi bračni drug tada najam ne prijavljuje.',
    },
  ],
  zdroje: [
    '§ 9, § 12, § 26 st. 8 i § 33 Zakona br. 586/1992 Zb., o porezima na dohodak',
    'uputa GFŘ D-59, dio uz § 9 st. 3',
    '§ 97 st. 5 i § 148 Zakona o poreznom postupku (daňový řád, Zakon br. 280/2009 Zb.)',
  ],
}

export default function VydajeZPronajmu() {
  return (
    <>
      <Perex>
        Paušal je udoban: odbiješ 30 % i ništa ne dokazuješ. Samo što tko ima hipoteku, amortizira stan
        ili je ove godine mijenjao kotao, s paušalom plaća nepotrebno viši porez. Ovaj članak ide u dubinu
        samo kod izdataka. Osnove, dakle kada podnijeti prijavu i kako funkcionira § 9, naći ćeš u članku
        o <OdkazClanek slug="dane-z-pronajmu">porezima na najam</OdkazClanek>.
      </Perex>

      <Shrnuti>
        <li>Stvarni izdaci isplate se čim su viši od 30 % prihoda. S hipotekom i amortizacijom to je gotovo uvijek.</li>
        <li>Doprinos u pričuvu (fond oprav) izdatak je u godini u kojoj ga platiš. Iznimka je dio koji ide na tehničko poboljšanje.</li>
        <li>Preinake iznad 80.000 CZK koje povećavaju vrijednost stana ne odbijaju se odmah, nego se amortiziraju.</li>
        <li>Dokaze čuvaj barem tri godine nakon roka za prijavu. Za amortizaciju tijekom cijelog razdoblja amortizacije.</li>
        <li>Paušal i stvarne izdatke ne možeš kombinirati kod različitih stanova. Biraš jednom za sve.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Kada se stvarni izdaci isplate</H2>
      <P>
        Prema <Zakon>§ 9 st. 4 Zakona o porezu na dohodak</Zakon> umjesto dokazanih izdataka možeš odbiti 30 % prihoda
        od najma, najviše 600.000 CZK godišnje. Pravilo je dakle jednostavno: kad su tvoji stvarni
        izdaci za godinu viši od 30 % najamnine, isplati ih se odbiti.
      </P>
      <P>
        Paušal ima dvije kvake o kojima se malo govori:
      </P>
      <Seznam>
        <Polozka>
          <strong>Pokriva baš sve.</strong> Prema <Zakon>§ 9 st. 5 Zakona o porezu na dohodak</Zakon> u njemu su
          uključeni svi izdaci povezani s najmom. Uz paušal ne možeš dodati kamate ni veliki popravak.
        </Polozka>
        <Polozka>
          <strong>Amortizacija u paušalnim godinama propada.</strong> Prema <Zakon>§ 26 st. 8 Zakona o porezu na dohodak</Zakon> u
          godini s paušalom vodiš je samo evidencijski. Ta godina amortizacije ti se gubi, a amortizacija se za nju
          ne produljuje.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          <strong>Dvosobni stan (2+kk) s nabavnom cijenom od 2.000.000 CZK bez udjela u zemljištu, najamnina 15.000 CZK mjesečno, dakle 180.000 CZK godišnje.</strong>
        </p>
        <p>
          <strong>Paušal:</strong> izdaci 54.000 CZK, porezna osnovica 126.000 CZK, porez 15 % = 18.900 CZK.
        </p>
        <p>
          <strong>Stvarni izdaci:</strong> amortizacija (linearna, 3,4 % u drugoj i sljedećim godinama) 68.000 + kamate na hipoteku 40.000 + pričuva
          18.000 + popravci 6.000 + osiguranje 3.000 + porez na nekretnine 1.200 = 136.200 CZK.
          Porezna osnovica 43.800 CZK, porez 15 % = 6.570 CZK.
        </p>
        <p>
          Razlika je preko 12.000 CZK za jednu jedinu godinu. Bez hipoteke i bez amortizacije stvarni izdaci
          ipak bi iznosili samo 28.200 CZK i paušal bi jasno pobijedio.
        </p>
      </Ramecek>
      <P>
        Svoje brojke možeš provjeriti u <OdkazKalkulacka slug="dan-z-pronajmu">kalkulatoru poreza
        na najam</OdkazKalkulacka>, a amortizaciju izračunati u <OdkazKalkulacka slug="odpisy-nemovitosti">kalkulatoru
        amortizacije</OdkazKalkulacka>. Pazi da odabrani način u podnesenoj prijavi više ne možeš retroaktivno mijenjati.
      </P>

      <H2 id="seznam">Što možeš odbiti</H2>
      <P>
        Općenito vrijedi da je izdatak ono što si utrošio za ostvarivanje, osiguranje i održavanje prihoda
        od najma. Kod običnog stana radi se prije svega o ovome:
      </P>
      <Tabulka
        hlavicka={['Izdatak', 'Na što pripaziti']}
        radky={[
          ['Kamate na hipoteku ili kredit za iznajmljeni stan', 'Samo kamate, ne otplate glavnice. Potvrdu ti svake godine pošalje banka.'],
          ['Amortizacija stana', 'Peta amortizacijska skupina, 30 godina. Zemljište se ne amortizira.'],
          ['Doprinosi u pričuvu i za upravljanje zgradom', 'Izdatak pri plaćanju, osim dijela za tehničko poboljšanje. Više niže.'],
          ['Popravci i održavanje koje plaćaš ti', 'Ne sitni popravci koje plaća najmoprimac.'],
          ['Osiguranje stana i odgovornosti', 'Samo osiguranje koje se odnosi na iznajmljeni stan.'],
          ['Porez na nekretnine', 'Za iznajmljeni stan, u godini plaćanja.'],
          ['Naknada upravitelju, provizija agenciji, oglašavanje', 'Ako se odnose na najam, a ne na prodaju stana.'],
          ['Naknade za račun za najam, putovanja do stana, poštarina', 'Moraš znati dokazati povezanost s najmom.'],
        ]}
      />
      <H3>Što nije izdatak</H3>
      <Seznam>
        <Polozka>
          <strong>Usluge prefakturirane najmoprimcu.</strong> Kad naplaćuješ predujmove za vodu, grijanje ili
          čišćenje i obračunaš ih prema stvarnim troškovima, prema uputi GFŘ D-59 nisu ni tvoj
          prihod ni izdatak. Ne stavljaj ih dakle u izdatke, čak i kad ih zajednica vlasnika (SVJ) naplaćuje tebi.
        </Polozka>
        <Polozka>
          <strong>Otplate glavnice.</strong> Novac za kupnju stana odražava se u izdacima kroz amortizaciju.
        </Polozka>
        <Polozka>
          <strong>Oprema i preinake za vlastite potrebe.</strong> Kad u stanu dio godine stanuješ sam,
          izdaci se razmjerno smanjuju.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Kamate na hipoteku ne možeš odbiti dvaput. Odbitak kamata od porezne osnovice prema{' '}
          <Zakon>§ 15 Zakona o porezu na dohodak</Zakon> namijenjen je vlastitom stanovanju, a kad stan koristiš za najam, može se
          prema zakonu odbiti samo razmjerno. Kamate za vrijeme najma idu u izdatke od najma, i to samo
          kod stvarnih izdataka. S paušalom od njih nemaš ništa.
        </p>
      </Ramecek>

      <H2 id="fond-oprav">Pričuva: izdatak već pri plaćanju</H2>
      <P>
        Oko <OdkazHeslo slug="fond-oprav">pričuve (fond oprav)</OdkazHeslo> i danas kruži mnogo
        proturječnih savjeta. Prije se stvarno tvrdilo da je izdatak tek popravak koji iz pričuve plati
        zajednica. Danas vrijedi uputa Generalne financijske direkcije (Generální finanční ředitelství) <strong>GFŘ D-59</strong>,
        konkretno njezin dio uz <Zakon>§ 9 st. 3</Zakon>:
      </P>
      <Seznam>
        <Polozka>
          Plaćanja vlasnika jedinice za operativne izdatke, dakle u pričuvu i na račun zajednice,
          kod poreznog obveznika bez knjigovodstva <strong>porezni su izdatak u trenutku plaćanja</strong>.
          Pričuva plaćena 2026. ide u prijavu za 2026.
        </Polozka>
        <Polozka>
          Ako su plaćanja ili njihov dio namijenjeni za <strong>tehničko poboljšanje</strong> zajedničkih
          dijelova, primjerice za toplinsku izolaciju ili novo dizalo, izdatak su tek nakon njegova dovršetka, i to kroz amortizaciju.
        </Polozka>
        <Polozka>
          Kad se novac koji si već odbio kao operativni izdatak na kraju upotrijebi za tehničko
          poboljšanje, smanjuješ izdatke u godini u kojoj je poboljšanje dovršeno. Za tvoj udio u njemu
          povećava se nabavna cijena stana.
        </Polozka>
      </Seznam>
      <P>
        U praksi to znači pratiti što zajednica odobri. Kad skupština izglasa toplinsku izolaciju
        financiranu iz pričuve, to je signal da te se odnosi točka o smanjenju izdataka. Upravitelj ti obično
        kaže koliki udio u radovima otpada na tvoju jedinicu.
      </P>
      <Ramecek druh="pozor">
        <p>
          Mjesečni obračun zajednice vlasnika miješa dvije različite stvari: doprinose za upravljanje zgradom, koji su tvoj trošak
          kao vlasnika, i predujmove za usluge, koje prefakturiraš najmoprimcu. U izdatke ide samo prvi
          dio. Zašto pričuva ne ide u predujmove najmoprimca, razlažem u članku
          o <OdkazClanek slug="co-nelze-uctovat-najemnikovi">tome što najmodavac ne smije naplatiti
          najmoprimcu</OdkazClanek>.
        </p>
      </Ramecek>

      <H2 id="oprava">Popravak ili tehničko poboljšanje</H2>
      <P>
        Ovo je mjesto gdje se u prijavama najčešće griješi. Popravak odbijaš cijeli u godini u kojoj
        si ga platio. <OdkazHeslo slug="technicke-zhodnoceni">Tehničko poboljšanje (technické zhodnocení)</OdkazHeslo> se
        raspoređuje u amortizaciju na desetke godina.
      </P>
      <Tabulka
        hlavicka={['', 'Popravak', 'Tehničko poboljšanje']}
        radky={[
          ['Što se događa', 'Uklanja se trošenje ili oštećenje, stvar se vraća u prvobitno stanje.', 'Nadogradnja, dogradnja, građevinska preinaka, rekonstrukcija ili modernizacija.'],
          ['Primjer', 'Zamjena napuklog umivaonika sličnim, nova žbuka, popravak krovnog pokrova.', 'Preuređenje kupaonice s promjenom rasporeda, novi razvodi, toplinska izolacija, klima-uređaj.'],
          ['Porezno', 'Izdatak u godini plaćanja.', 'Iznad 80.000 CZK povećava nabavnu cijenu i amortizira se.'],
        ]}
      />
      <P>
        <Zakon>§ 33 Zakona o porezu na dohodak</Zakon> definira <strong>rekonstrukciju</strong> kao zahvat koji mijenja namjenu ili tehničke
        parametre imovine, a <strong>modernizaciju</strong> kao proširenje opremljenosti ili
        uporabivosti. Granica od 80.000 CZK računa se ukupno za pojedinu imovinu, dakle za stan.
        Ako izdaci za poboljšanje ne prijeđu 80.000 CZK, možeš birati: odbiti ih odmah kao
        izdatak ili ih pribrojiti nabavnoj cijeni i amortizirati.
      </P>
      <Ramecek druh="priklad">
        <p>
          Između najmoprimaca zamijeniš u kupaonici kadu jednako velikom, staviš nove pločice umjesto
          napuklih i obojiš. Ukupno 70.000 CZK. To je popravak i odbijaš ga ove godine cijelog.
        </p>
        <p>
          Da si kadu zamijenio tuš-kabinom, premjestio umivaonik i proveo nove razvode za
          150.000 CZK, mijenjaju se tehnički parametri i radi se o tehničkom poboljšanju. U izdatke ulazi
          samo kroz amortizaciju, raspoređenu na ostatak razdoblja amortizacije stana.
        </p>
      </Ramecek>
      <P>
        Granica je kod građevinskih radova često sporna. Mješovite račune zato daj raspisati po stavkama
        da se može odvojiti što je popravak, a što poboljšanje. Kod velikih radova možeš porezni ured zamoliti
        za <strong>obvezujuće mišljenje (závazné posouzení)</strong> prema <Zakon>§ 33a Zakona o porezu na dohodak</Zakon> o tome radi li se o tehničkom
        poboljšanju. Tako dobiješ sigurnost prije nego što pošalješ prijavu.
      </P>

      <H2 id="doklady">Evidencija i koliko dugo čuvati dokaze</H2>
      <P>
        Tko odbija stvarne izdatke, prema <Zakon>§ 9 st. 6 Zakona o porezu na dohodak</Zakon> mora voditi:
      </P>
      <Seznam>
        <Polozka>zapise o prihodima i izdacima kronološkim redom,</Polozka>
        <Polozka>evidenciju imovine koju amortizira,</Polozka>
        <Polozka>evidenciju stvaranja i korištenja rezerve za popravke, ako je stvara,</Polozka>
        <Polozka>u godini u kojoj najam prestane, evidenciju potraživanja i dugova.</Polozka>
      </Seznam>
      <P>
        To ne mora biti ništa složeno, dovoljna je pregledna tablica. Za svaki izdatak ipak trebaš
        dokaz iz kojeg se vidi što, kada, za koliko i za koji stan.
      </P>
      <H3>Koliko dugo čuvati dokaze</H3>
      <P>
        Prema <Zakon>§ 97 st. 5 Zakona o poreznom postupku</Zakon> zapisi i dokazi čuvaju se do isteka roka
        za utvrđivanje poreza. On prema <Zakon>§ 148 Zakona o poreznom postupku</Zakon> iznosi tri godine i počinje
        teći danom kad je istekao rok za podnošenje prijave. U određenim okolnostima, primjerice nakon
        naknadne prijave ili kod porezne kontrole, produljuje se, ali najdulje na deset godina.
      </P>
      <Tabulka
        hlavicka={['Dokaz', 'Koliko godina čuvati']}
        radky={[
          ['Računi za popravke, osiguranje, porez na nekretnine, pričuvu', 'Barem 3 godine nakon roka za podnošenje prijave, radije dulje.'],
          ['Potvrda banke o kamatama', 'Isto kao i ostali izdaci te godine.'],
          ['Kupoprodajni ugovor, dokazi o nabavnoj cijeni i tehničkom poboljšanju', 'Tijekom cijelog razdoblja amortizacije i zatim još do kraja roka za posljednju godinu amortizacije.'],
          ['Ugovori o najmu, izvaci s najamninom', 'Barem 3 godine nakon roka za podnošenje prijave.'],
        ]}
      />
      <P>
        Kod amortizacije praktično se radi o desetljećima, jer se stan amortizira 30 godina, a nabavnu cijenu moraš
        znati dokazati bilo kada tijekom tog razdoblja. Elektroničke kopije su dovoljne ako su čitljive
        i potpune.
      </P>

      <H2 id="vice-bytu">Više stanova, bračni drugovi i suvlasnici</H2>
      <H3>Više stanova</H3>
      <P>
        Svi prihodi od najma prema § 9 čine jednu djelomičnu poreznu osnovicu. Zato <strong>ne možeš kod jednog
        stana koristiti paušal, a kod drugog stvarne izdatke</strong>. Biraš jednom za sve.
        Ako jedan stan ima hipoteku, a drugi je otplaćen, odlučuje zbroj. Izdatke pritom vodi po
        stanovima. Kad budeš jedan prodavao ili rješavao isplati li se, trebat će ti to.
      </P>
      <H3>Bračni drugovi u bračnoj stečevini</H3>
      <P>
        Ako stan pripada bračnoj stečevini (společné jmění manželů), prihodi od najma prema{' '}
        <Zakon>§ 9 st. 2 Zakona o porezu na dohodak</Zakon> oporezuju se <strong>samo kod jednog od bračnih drugova</strong>. On navodi cijeli prihod
        i sve izdatke. Najam se među bračnim drugovima ne dijeli napola.
      </P>
      <H3>Suvlasništvo u dijelovima</H3>
      <P>
        Kad stan posjeduješ primjerice s bratom ili sestrom ili s partnerom izvan braka, svatko oporezuje svoj
        dio. Prema <Zakon>§ 12 st. 2 Zakona o porezu na dohodak</Zakon> vrijedi: ako prihode i izdatke ne podijelite prema
        suvlasničkim udjelima, možete odbiti izdatke samo u dokazanom iznosu, dakle ne paušalom.
        Najjednostavnije je sve dijeliti prema udjelima na vlasničkom listu (list vlastnictví).
      </P>
      <Ramecek druh="priklad">
        <p>
          Braća posjeduju stan napola. Najamnina 200.000 CZK godišnje, stvarni izdaci 90.000 CZK. Svaki
          prijavljuje 100.000 CZK prihoda i 45.000 CZK izdataka. Kad bi se dogovorili da stariji uzima
          60 % najamnine, a izdatke i dalje dijele napola, gube mogućnost paušala.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          U Housiu upisuješ izdatke uz konkretan stan s računom i kategorijom, a na kraju godine ih
          preuzmeš u Excel zajedno s primljenim plaćanjima. To dobro dođe kao podloga za prijavu ili
          za knjigovođu, osobito kad imaš više stanova.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. prosinca 2026." zdroje={META.zdroje} />
    </>
  )
}
