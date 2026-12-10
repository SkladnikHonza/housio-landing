import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'co-nelze-uctovat-najemnikovi',
  nadpis: 'Što najmodavac u Češkoj ne smije naplatiti najmoprimcu: pričuva, upravitelj, osiguranje',
  perex: 'Pričuva, naknada upravitelju, osiguranje zgrade ni porez na nekretnine nisu usluge i ne idu u predujmove najmoprimca. Zašto je tako, kako podijeliti mjesečni obračun zajednice vlasnika, kako te troškove zakonito uključiti u najamninu i što ti prijeti ako to napraviš krivo.',
  tema: 'najemne',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'sluzby', nadpis: 'Što su usluge, a što troškovi vlasnika' },
    { id: 'zakaz', nadpis: 'Zašto se to ne može „dodati u predujmove”' },
    { id: 'predpis', nadpis: 'Kako podijeliti obračun zajednice vlasnika' },
    { id: 'soud', nadpis: 'Što je o pričuvi rekao Vrhovni sud' },
    { id: 'najemne', nadpis: 'Kako to zakonito uključiti u najamninu' },
    { id: 'hrozi', nadpis: 'Što ti prijeti ako to naplaćuješ kao uslugu' },
  ],
  faq: [
    {
      otazka: 'Smije li najmodavac od najmoprimca tražiti pričuvu?',
      odpoved: 'Kao predujam za usluge ne. Pričuva je doprinos vlasnika za upravljanje zgradom, a ne usluga povezana s korištenjem stana. Najmodavac ipak može taj svoj trošak uzeti u obzir u visini najamnine koju dogovori s najmoprimcem.',
    },
    {
      otazka: 'Ide li osiguranje zgrade u obračun usluga?',
      odpoved: 'Ne. Osiguranje zgrade dio je upravljanja zgradom, koje plaća vlasnik. Zakon o uslugama ne svrstava ga među usluge i ne ide u obračun najmoprimcu. Najmodavac ga može samo uključiti u najamninu.',
    },
    {
      otazka: 'Mogu li najmoprimcu povećati najamninu kad zajednica vlasnika podigne pričuvu?',
      odpoved: 'Jednostrano samo prema pravilima o povećanju najamnine. Ili prema inflacijskoj ili drugoj klauzuli u ugovoru, ili prijedlogom prema § 2249 Građanskog zakonika, najviše za 20 % u tri godine i do visine usporedive najamnine. Inače je moguć samo dogovor.',
    },
    {
      otazka: 'Može li najmoprimac tražiti natrag pričuvu koju je plaćao u predujmovima?',
      odpoved: 'Može to pokušati kao povrat stečenog bez osnove. Opći rok zastare je tri godine od trenutka kad je za to saznao, najdulje deset godina. Sud ipak ispituje što su strane stvarno dogovorile, a ne samo kako su plaćanje nazvale.',
    },
    {
      otazka: 'Tko plaća tehničke preglede u zgradi, najmoprimac ili najmodavac?',
      odpoved: 'Zakon o uslugama izričito kaže da pregledi uređaja i dijelova zgrade nisu trošak usluga. Ne možeš ih dakle staviti u predujmove za usluge. Pregledi su trošak vlasnika i u najam se mogu uključiti samo kroz visinu najamnine.',
    },
  ],
  zdroje: [
    '§ 2247, § 2249, § 2251 i § 2257 Građanskog zakonika (Zakon br. 89/2012 Zb.)',
    '§ 2 i § 3 Zakona br. 67/2013 Zb., o uslugama povezanima s korištenjem stanova',
    '§ 10 Uredbe vlade br. 366/2013 Zb., o upravljanju zgradom i zemljištem',
    'presuda Vrhovnog suda od 6. 11. 2025., posl. br. 26 Cdo 331/2025',
    '§ 629, § 638 i § 2991 Građanskog zakonika',
  ],
}

export default function CoNelzeUctovatNajemnikovi() {
  return (
    <>
      <Perex>
        Svaki mjesec ti od zajednice vlasnika (SVJ) stigne obračun od par tisuća i primamljivo ga je cijelog proslijediti najmoprimcu
        kao „usluge”. Samo što je dio tog novca trošak koji snosi vlasnik i ne ide u predujmove
        najmoprimca. To ne znači da ga moraš plaćati iz svog džepa. Samo ga treba imati u
        pravoj rubrici.
      </Perex>

      <Shrnuti>
        <li>Najmoprimac plaća samo dvije stvari: najamninu i predujmove za usluge. Ništa drugo od njega ne smiješ tražiti.</li>
        <li>Pričuva (fond oprav), naknada upravitelju, osiguranje zgrade, porez na nekretnine ni tehnički pregledi nisu usluge.</li>
        <li>Te troškove možeš zakonito uključiti u visinu najamnine. Najbolje odmah pri sklapanju ugovora.</li>
        <li>Vrhovni sud je 2025. potvrdio da pričuva nije usluga, ali može biti dio dogovorene (pod)najamnine.</li>
        <li>Ako je naplaćuješ kao uslugu, riskiraš spor o povratu i pogrešan obračun.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="sluzby">Što su usluge, a što troškovi vlasnika</H2>
      <P>
        Usluge povezane s korištenjem stana nabraja <Zakon>§ 3 Zakona br. 67/2013 Zb.</Zakon> To su
        prije svega:
      </P>
      <Seznam>
        <Polozka>isporuka toplinske energije i centralizirana opskrba toplom vodom,</Polozka>
        <Polozka>isporuka vode i odvodnja otpadnih voda,</Polozka>
        <Polozka>rad dizala,</Polozka>
        <Polozka>rasvjeta i čišćenje zajedničkih prostora u zgradi,</Polozka>
        <Polozka>odvoz otpadnih voda i čišćenje septičkih jama,</Polozka>
        <Polozka>omogućavanje prijema radijskog i televizijskog signala,</Polozka>
        <Polozka>rad i čišćenje dimnjaka,</Polozka>
        <Polozka>odvoz komunalnog otpada.</Polozka>
      </Seznam>
      <P>
        Popis je primjeran, pa možete dogovoriti i druge usluge. Ali to stvarno mora biti
        usluga koju najmoprimac troši, a ne trošak vlasništva zgrade. Zakon o tome
        u <Zakon>§ 2 t. d)</Zakon> izričito kaže da trošak usluga <strong>nisu pregledi
        uređaja i dijelova zgrade, amortizacija zgrade i druge slične stavke</strong>.
      </P>
      <Tabulka
        hlavicka={['Usluga, može u predujmove', 'Trošak vlasnika, ne ide u predujmove']}
        radky={[
          ['Grijanje i topla voda', 'Doprinos u pričuvu (za upravljanje zgradom)'],
          ['Hladna voda i odvodnja', 'Naknada upravitelju, naknade odboru zajednice vlasnika'],
          ['Dizalo (rad)', 'Osiguranje zgrade'],
          ['Čišćenje i rasvjeta zajedničkih prostora', 'Porez na nekretnine'],
          ['Odvoz otpada', 'Tehnički pregledi, amortizacija, popravci zgrade'],
          ['Zajednička antena, dimnjak', 'Troškovi izrade i dostave obračuna'],
        ]}
      />
      <P>
        Posljednja stavka desno također je iz zakona: prema <Zakon>§ 7 st. 4 Zakona br. 67/2013 Zb.</Zakon> troškovi
        izrade i dostave obračuna ne smiju se uključiti u troškove usluga. Ako za
        obračun plaćaš tvrtki, to je tvoj trošak.
      </P>

      <H2 id="zakaz">Zašto se to ne može „dodati u predujmove”</H2>
      <P>
        Odlučujući je <Zakon>§ 2251 Građanskog zakonika</Zakon>. Najmoprimac plaća najamninu i zajedno
        s njom predujmove ili troškove usluga koje osiguravaš. A stavak 2 dodaje da
        <strong> najmodavac od najmoprimca ne smije tražiti druga davanja</strong>, bilo u obliku uloga
        ili drukčije.
      </P>
      <P>
        Najmoprimac ti dakle može plaćati samo dvije kategorije novca:
      </P>
      <Seznam>
        <Polozka>
          <strong><OdkazHeslo slug="najemne">Najamninu (nájemné)</OdkazHeslo></strong>, čiju visinu dogovorite.
          To je tvoj novac, ništa od njega ne obračunavaš i plaćaš na njega porez.
        </Polozka>
        <Polozka>
          <strong><OdkazHeslo slug="zalohy-na-sluzby">Predujmove za usluge (zálohy na služby)</OdkazHeslo></strong>, koje
          jednom godišnje obračunaš prema stvarnim troškovima. Preplatu vraćaš, manjak
          naplaćuješ.
        </Polozka>
      </Seznam>
      <P>
        Pričuva, upravljanje zgradom i osiguranje nisu potrošnja najmoprimca, nego briga o imovini koju
        posjeduješ ti. Tu spada i tvoja obveza prema <Zakon>§ 2257 GZ</Zakon> održavati stan i zgradu u
        stanju prikladnom za korištenje. Najmoprimac plaća samo redovito održavanje
        i <OdkazClanek slug="drobne-opravy">sitne popravke</OdkazClanek>.
      </P>
      <P>
        Porez na nekretnine (daň z nemovitých věcí) po zakonu plaća vlasnik. Prefakturirati ga najmoprimcu kao posebno
        plaćanje ne može se iz istog razloga kao ni pričuvu.
      </P>

      <H2 id="predpis">Kako podijeliti obračun zajednice vlasnika</H2>
      <P>
        Mjesečni obračun predujmova (předpis) od zajednice ili upravitelja obično sadrži oboje odjednom. Dio su doprinosi
        za <OdkazHeslo slug="svj">upravljanje zgradom</OdkazHeslo> prema <Zakon>§ 1180 GZ</Zakon>, a dio predujmovi
        za usluge. <Zakon>Uredba vlade br. 366/2013 Zb.</Zakon> pritom među ugovore koji se sklapaju
        u okviru upravljanja zgradom izričito ubraja i osiguranje zgrade.
      </P>
      <Ramecek druh="priklad">
        <p>
          <strong>Mjesečni obračun zajednice vlasnika: 4.200 CZK.</strong>
        </p>
        <p>
          <strong>Troškovi vlasnika:</strong> pričuva 1.800 + naknada upravitelju i odboru 250
          + osiguranje zgrade 150 = <strong>2.200 CZK</strong>. Oni ostaju na tebi, godišnje 26.400 CZK.
        </p>
        <p>
          <strong>Usluge:</strong> grijanje 1.200 + voda 500 + dizalo 100 + čišćenje 120 + rasvjeta
          i antena 80 = <strong>2.000 CZK</strong>. To su predujmovi koje tražiš od najmoprimca
          i jednom godišnje mu ih obračunaš.
        </p>
        <p>
          Kad najmoprimac plaća 15.000 CZK najamnine i 2.000 CZK predujmova, sve je čisto. Pričuva
          i upravljanje skriveni su u najamnini onako kako ih sam izračunaš. Najmoprimac u ugovoru jasno
          vidi što plaća.
        </p>
      </Ramecek>
      <P>
        Kad zajednica vlasnika promijeni predujmove za usluge, možeš promijeniti predujmove najmoprimcu. Prema{' '}
        <Zakon>§ 4 st. 4 Zakona br. 67/2013 Zb.</Zakon> to ide u mjeri koja odgovara promjeni cijene usluge
        ili iz drugih opravdanih razloga, i to najranije od mjeseca nakon dostave pisane, uredno
        obrazložene obavijesti. Na povećanje pričuve to se pravilo ne odnosi, jer ona
        nije usluga. Kako sastaviti obračun, opisuje članak
        o <OdkazClanek slug="vyuctovani-sluzeb">obračunu usluga</OdkazClanek>.
      </P>

      <H2 id="soud">Što je o pričuvi rekao Vrhovni sud</H2>
      <P>
        Vrhovni sud (Nejvyšší soud) bavio se temom u presudi od 6. 11. 2025.,
        posl. br. <strong>26 Cdo 331/2025</strong>. Radilo se o podnajmu zadružnog stana. Podnajmoprimci su plaćali
        uz podnajamninu i predujmove u kojima su bili skriveni pričuva i plaćanja zadruzi za rad
        zgrade. Kasnije su ih tužbom tražili natrag, a sudovi prvog i drugog stupnja dali su im za pravo uz obrazloženje da
        se ne radi o uslugama.
      </P>
      <P>
        Vrhovni sud ukinuo je njihove presude i vratio predmet na ponovno odlučivanje. Iz obrazloženja:
      </P>
      <Seznam>
        <Polozka>
          Uplate u pričuvu i za rad zgrade <strong>nisu usluge</strong> u smislu Zakona
          br. 67/2013 Zb., iako je popis usluga primjeran.
        </Polozka>
        <Polozka>
          Ako to strane dogovore, mogu biti <strong>dio podnajamnine</strong>, a ne
          plaćanje za usluge.
        </Polozka>
        <Polozka>
          Pogrešan naziv u ugovoru sam po sebi ne znači da je odredba ništetna. Odlučuje
          stvarna volja strana, dakle jesu li podnajmoprimci znali da plaćaju pričuvu.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Presuda se odnosi na podnajam zadružnog stana, gdje strane imaju veću ugovornu slobodu. Kod običnog
          najma stana od vlasnika vrijedi uz to zabrana drugih plaćanja prema § 2251 GZ. Iz presude zato
          nemoj zaključiti da „ako se krivo nazove, ništa se ne događa”. Zaključi da pričuva ne ide u usluge
          i da je siguran put imati je izričito u najamnini.
        </p>
      </Ramecek>

      <H2 id="najemne">Kako to zakonito uključiti u najamninu</H2>
      <H3>Kod novog ugovora</H3>
      <P>
        Kod novog ugovora visina najamnine stvar je dogovora. Izračunaj godišnje troškove vlasnika, dakle pričuvu,
        upravljanje, osiguranje, porez na nekretnine i rezervu za popravke, i uključi ih u iznos
        koji želiš. Kako doći do razumnog broja, razlaže članak
        o <OdkazClanek slug="vyse-najemneho">visini najamnine</OdkazClanek>, a povrat provjeriš
        u <OdkazKalkulacka slug="vynos-z-pronajmu">kalkulatoru prinosa od najma</OdkazKalkulacka>.
      </P>
      <Ramecek druh="vzor">
        <p>
          „Najamnina iznosi 15.000 CZK mjesečno. Najamnina uključuje i troškove najmodavca za upravljanje zgradom,
          osobito doprinos u pričuvu, naknadu upravitelju i osiguranje zgrade. Uz najamninu najmoprimac
          plaća mjesečne predujmove za usluge u iznosu od 2.000 CZK, koje najmodavac obračunava prema
          Zakonu br. 67/2013 Zb.”
        </p>
      </Ramecek>
      <P>
        Rastavljati sastavnice najamnine u ugovoru ne moraš. Ako to napraviš, najmoprimac zna za što plaća
        i izbjegneš kasnija natezanja. Pričuvu ipak nikad ne stavljaj u tablicu predujmova za usluge.
      </P>
      <H3>Tijekom najma</H3>
      <P>
        Kad zajednica vlasnika podigne pričuvu tijekom ugovora koji traje, razliku ne možeš jednostavno dopisati u
        predujmove. Ostaju putovi za povećanje najamnine:
      </P>
      <Seznam>
        <Polozka>
          <strong>Klauzula u ugovoru.</strong> Prema <Zakon>§ 2248 GZ</Zakon> možete dogovoriti
          godišnje povećanje najamnine, obično za inflaciju. Zato se isplati imati je.
        </Polozka>
        <Polozka>
          <strong>Prijedlog prema § 2249 GZ.</strong> Ako povećanje niste ni dogovorili ni isključili,
          možeš pisano predložiti povećanje do visine usporedive najamnine u mjestu, ali najviše
          za 20 % u tri godine i najranije 12 mjeseci nakon posljednjeg povećanja.
        </Polozka>
        <Polozka>
          <strong>Nakon građevinskih radova prema § 2250 GZ.</strong> Kad radovi trajno poboljšavaju stan
          ili zgradu ili štede energiju, možete se dogovoriti o povećanju najviše za 10 % svrhovito
          utrošenih troškova godišnje.
        </Polozka>
        <Polozka>
          <strong>Dogovor.</strong> Objasni najmoprimcu što se promijenilo i sastavite
          <OdkazClanek slug="dodatek-ke-smlouve"> dodatak</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Detaljan postupak uključujući rokove naći ćeš u članku
        o <OdkazClanek slug="zvyseni-najmu">povećanju najamnine</OdkazClanek>.
      </P>

      <H2 id="hrozi">Što ti prijeti ako to naplaćuješ kao uslugu</H2>
      <Seznam>
        <Polozka>
          <strong>Zahtjev za povrat.</strong> Što je najmoprimac platio bez pravne osnove, može tražiti
          natrag kao stjecanje bez osnove prema <Zakon>§ 2991 GZ</Zakon>. Rok zastare je tri godine
          od trenutka kad je za to saznao ili morao saznati, ali najdulje deset godina od stjecanja.
          Kod namjernog stjecanja čak petnaest godina (<Zakon>§ 629 i § 638 GZ</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Pogrešan obračun.</strong> Obračun usluga mora sadržavati stvarne troškove po
          pojedinim uslugama. Pričuva u njemu nema što tražiti, a najmoprimac protiv obračuna može podnijeti prigovore prema § 8 Zakona br. 67/2013 Zb.
        </Polozka>
        <Polozka>
          <strong>Zbrka u porezima.</strong> Novac za pričuvu tvoj je prihod od najma, a pričuva
          koju platiš zajednici vlasnika tvoj je izdatak. Kad ih imaš među predujmovima, to se lako
          pobrka u prijavi. Kako se pričuva odbija, objašnjava članak
          o <OdkazClanek slug="vydaje-z-pronajmu">stvarnim izdacima kod najma</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Ako si pričuvu dosad naplaćivao u predujmovima, ispravi to od sljedećeg obračunskog razdoblja. Dogovori
        se s najmoprimcem o dodatku u kojem se ukupni iznos ne mijenja, samo se pričuva premješta iz predujmova
        u najamninu. Najmoprimac ništa ne doplaćuje, a ti imaš uredan ugovor.
      </P>

      <Ramecek druh="housio">
        <p>
          U Housiu svako mjesečno plaćanje ima zadani iznos s najamninom i predujmovima odvojeno. Godišnji obračun
          usluga tada računa samo s predujmovima i izlazi kao dokument za najmoprimca, uključujući preporučeni novi
          predujam za sljedeću godinu.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. prosinca 2026." zdroje={META.zdroje} />
    </>
  )
}
