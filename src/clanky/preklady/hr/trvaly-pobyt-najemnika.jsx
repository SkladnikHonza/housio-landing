import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'trvaly-pobyt-najemnika',
  nadpis: 'Prebivalište najmoprimca u Češkoj: smije li ga imati, tko je prijavljen i kako ga ukinuti',
  perex: 'Najmoprimac može prijaviti prebivalište i bez tvoje suglasnosti, dovoljan mu je ugovor o najmu. Što to za tebe znači, kako saznati tko je prijavljen na adresi i kako ukinuti prebivalište bivšeg najmoprimca kad se odselio, a nije se prijavio drugdje.',
  tema: 'kdo-bydli',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-znamena', nadpis: 'Što prebivalište znači, a što ne' },
    { id: 'prihlaseni', nadpis: 'Prijava: ugovor o najmu je dovoljan' },
    { id: 'kdo-je-hlasen', nadpis: 'Kako saznati tko je prijavljen na adresi' },
    { id: 'zruseni', nadpis: 'Ukidanje prebivališta nakon prestanka najma' },
    { id: 'posta-exekutor', nadpis: 'Pošta i ovršitelj na adresi bivšeg najmoprimca' },
    { id: 'smlouva', nadpis: 'Što dogovoriti u ugovoru' },
  ],
  faq: [
    {
      otazka: 'Može li se najmoprimac prijaviti na prebivalište bez suglasnosti najmodavca?',
      odpoved: 'Da. Na prijavnom uredu dovoljno je da predoči dokaz o pravu korištenja stana, tipično ugovor o najmu. Tvoja suglasnost treba samo onome tko takav dokaz nema, primjerice partneru najmoprimca koji nije u ugovoru.',
    },
    {
      otazka: 'Daje li prebivalište najmoprimcu pravo stanovati u stanu?',
      odpoved: 'Ne. Zakon o evidenciji stanovništva izričito kaže da iz prijave prebivališta ne proizlaze nikakva prava na objekt ni prema njegovu vlasniku. Smije li stanovati u stanu, odlučuje ugovor o najmu, a ne podatak u evidenciji stanovništva.',
    },
    {
      otazka: 'Kako mogu saznati tko ima prebivalište u mom stanu?',
      odpoved: 'Pisanim zahtjevom prijavnom uredu, dakle općinskom uredu prema adresi zgrade. Prijavni ured vlasniku objekta priopćuje ime i datum rođenja čeških državljana prijavljenih na adresi. Pristojba je 30 CZK za prvu stranicu izvatka i 10 CZK za svaku sljedeću. Evidencija ipak vodi prebivalište uz zgradu, a ne uz konkretan stan.',
    },
    {
      otazka: 'Koliko stoji ukidanje prebivališta bivšeg najmoprimca?',
      odpoved: 'Upravna pristojba je 100 CZK za svaku osobu navedenu u prijedlogu. Prijedlog podnosiš prijavnom uredu i moraš dokazati da je najam prestao i da dotična osoba stan stvarno ne koristi.',
    },
    {
      otazka: 'Može li ovršitelj zaplijeniti moje stvari u stanu u kojem dužnik ima prebivalište?',
      odpoved: 'Ovršitelj može popisati pokretnine na mjestu gdje dužnik boravi. Kad popiše tvoje stvari, imaš 30 dana od trenutka kad si za popis saznao za prijedlog za izuzimanje stvari iz popisa. Vlasništvo dokazuješ primjerice kupoprodajnim ugovorom ili računom.',
    },
    {
      otazka: 'Mogu li najmoprimcu u ugovoru zabraniti prijavu prebivališta?',
      odpoved: 'Učinkovito ne. Prijavnom uredu za prijavu treba samo dokaz o pravu korištenja stana, a to je ugovor o najmu. Razumnije je dogovoriti da se najmoprimac nakon prestanka najma bez odgode prijavi drugdje.',
    },
  ],
  zdroje: [
    '§ 10 i § 12 Zakona br. 133/2000 Zb., o evidenciji stanovništva',
    'Zakon br. 634/2004 Zb., o upravnim pristojbama (pristojba za ukidanje podatka o mjestu prebivališta)',
    'Portal javne uprave (Portál veřejné správy): Priopćavanje podataka na zahtjev vlasnika objekta; Ukidanje podatka o mjestu prebivališta na prijedlog',
    '§ 68 Zakona br. 120/2001 Zb., Ovršni zakon (exekuční řád)',
  ],
}

export default function TrvalyPobytNajemnika() {
  return (
    <>
      <Perex>
        Najmoprimac se odselio prije godinu dana, ali na adresu stana i dalje mu stižu kuverte iz banke,
        a jednom je pozvonio i ovršitelj. Prebivalište je jedna od najviše neshvaćenih stvari u najmu:
        najmodavci ga se boje više nego što treba, a pritom ga nakon prestanka najma zaborave
        riješiti. Što prebivalište stvarno znači, tko ga smije imati i kako ga se riješiti.
      </Perex>

      <Shrnuti>
        <li>Prebivalište (trvalý pobyt) je evidencijski podatak. Najmoprimcu ne daje nikakvo pravo ostati u stanu.</li>
        <li>Za prijavu mu je dovoljan ugovor o najmu, tvoja suglasnost mu ne treba.</li>
        <li>Tko je prijavljen na adresi, na pisani zahtjev reći će ti prijavni ured. Evidencija se ipak vodi uz zgradu, a ne uz stan.</li>
        <li>Nakon prestanka najma možeš predložiti ukidanje prebivališta. Pristojba je 100 CZK po osobi.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-znamena">Što prebivalište znači, a što ne</H2>
      <P>
        Prebivalište je adresa koju građanin o sebi vodi u evidenciji stanovništva. Uredi na nju
        dostavljaju, prema njoj se određuje primjerice mjesno nadležni ured ili biračko mjesto. Svatko može
        imati samo jedno mjesto prebivališta, i to u zgradi s kućnim ili evidencijskim brojem
        koja je namijenjena stanovanju, smještaju ili rekreaciji.
      </P>
      <P>
        Za najmodavca je najvažnija jedna rečenica zakona. <Zakon>§ 10 st. 2</Zakon> Zakona
        o evidenciji stanovništva kaže da iz prijave prebivališta <strong>ne proizlaze nikakva prava
        na objekt ni prema njegovu vlasniku</strong>.
      </P>
      <Tabulka
        hlavicka={['Prebivalište najmoprimca…', 'Da ili ne']}
        radky={[
          ['daje mu pravo stanovati u stanu nakon prestanka najma', 'ne, to određuje samo ugovor o najmu'],
          ['priječi ti prodati stan ili ga ponovno iznajmiti', 'ne'],
          ['znači da jamčiš za njegove dugove', 'ne'],
          ['privlači na adresu njegovu poštu, službene kuverte i eventualno ovršitelja', 'da'],
          ['nestane samo kad se najmoprimac odseli', 'ne, dok se ne prijavi drugdje ili ga ti ne ukineš'],
        ]}
      />
      <P>
        Strah da najmoprimca s prebivalištem „neće biti moguće iseliti” dakle je suvišan. Kad najam
        prestane, a najmoprimac ne odlazi, rješavaš to isto kao kod bilo koga drugog, primjerice
        putem <OdkazClanek slug="rozkaz-k-vyklizeni">naloga za iseljenje</OdkazClanek>. Prebivalište
        na tome ništa ne mijenja.
      </P>

      <H2 id="prihlaseni">Prijava: ugovor o najmu je dovoljan</H2>
      <P>
        Tko na prijavnom uredu (ohlašovna) prijavljuje prebivalište, mora dokazati da ima pravo na stan.
        Mogućnosti su prema <Zakon>§ 10 st. 6</Zakon> tri:
      </P>
      <Seznam>
        <Polozka><strong>vlasnik je</strong>, što ured može provjeriti u katastru,</Polozka>
        <Polozka>
          <strong>ima dokaz o pravu korištenja stana</strong>, kod najmoprimca je to
          valjani <OdkazHeslo slug="najemni-smlouva">ugovor o najmu (nájemní smlouva)</OdkazHeslo>,
        </Polozka>
        <Polozka>
          <strong>ima suglasnost ovlaštene osobe</strong>, bilo sa službeno ovjerenim potpisom, bilo
          potvrđenu izravno na obrascu za prijavu pred službenikom.
        </Polozka>
      </Seznam>
      <P>
        Najmoprimac iz ugovora dakle se prijavljuje sam i ne mora te pitati. Tvoja suglasnost nije potrebna.
        Drukčije je kod ljudi koji nisu u ugovoru, primjerice partnerice ili odraslog djeteta
        najmoprimca. Njima treba suglasnost „ovlaštene osobe”, a to je u tu svrhu i sam najmoprimac,
        jer stan zakonito koristi.
      </P>
      <Ramecek druh="pozor">
        <p>
          Zbog toga se može dogoditi da je na adresi tvog stana prijavljen čovjek za kojeg ne znaš. Zakon
          doduše nalaže prijavnom uredu da vlasniku objekta u roku od 15 dana javi promjenu broja osoba
          prijavljenih uz suglasnost ovlaštene osobe. Evidencija ipak vodi prebivalište uz zgradu, a ne uz stan,
          i tko u stambenoj zgradi posjeduje samo jedinicu, za prijavu u praksi često ne sazna.
        </p>
      </Ramecek>
      <P>
        Tko sve smije stanovati u stanu s najmoprimcem i kada ti to mora javiti, razlaže
        članak <OdkazClanek slug="clenove-domacnosti">Tko sve smije stanovati u stanu</OdkazClanek>.
        Obveza obavještavanja prema Građanskom zakoniku vrijedi bez obzira na to je li ta osoba
        prijavila prebivalište.
      </P>

      <H2 id="kdo-je-hlasen">Kako saznati tko je prijavljen na adresi</H2>
      <P>
        Vlasnik objekta može prijavni ured pisano zamoliti da mu priopći tko je na adresi objekta
        prijavljen na prebivalište (<Zakon>§ 10 st. 8</Zakon>). Prijavni ured je općinski ured prema
        adresi zgrade, u većim gradovima ured gradske četvrti ili okruga.
      </P>
      <Seznam>
        <Polozka><strong>Oblik:</strong> slobodan pisani zahtjev s imenom, datumom rođenja i adresom podnositelja te oznakom prijavnog ureda.</Polozka>
        <Polozka><strong>Podnošenje:</strong> osobno, poštom, podatkovnim sandučićem (datová schránka) ili e-mailom s priznatim elektroničkim potpisom.</Polozka>
        <Polozka><strong>Dokaz vlasništva:</strong> nije potreban ako ga ured besplatno provjeri u katastru.</Polozka>
        <Polozka><strong>Što dobivaš:</strong> ime, prezime i datum rođenja svakog prijavljenog češkog državljanina.</Polozka>
        <Polozka><strong>Pristojba:</strong> 30 CZK za prvu stranicu izvatka, 10 CZK za svaku sljedeću započetu.</Polozka>
        <Polozka><strong>Dostava:</strong> izvadak koji se šalje poštom dostavlja se osobno primatelju.</Polozka>
      </Seznam>
      <H3>Kvaka: evidencija poznaje zgradu, a ne stan</H3>
      <P>
        Prebivalište se danas evidentira uz adresu zgrade, a ne uz konkretnu stambenu jedinicu. Kod obiteljske
        kuće to je jednostavno. Ali kod stana u stambenoj zgradi izvadak pokaže sve prijavljene u cijeloj zgradi, a prema
        pučkom pravobranitelju, koji je na problem upozorio u siječnju 2026., izvadak za stambenu zgradu u praksi smije
        tražiti samo predstavnik <OdkazHeslo slug="svj">zajednice vlasnika (SVJ)</OdkazHeslo>. Vlasnik jedinice do svojih
        podataka sam često ne dođe.
      </P>
      <P>
        Ministarstvo financija i Ministarstvo za regionalni razvoj pripremaju uvođenje zasebne
        evidencijske jedinice „stan” u registru adresa, zahvaljujući kojoj bi se prebivalište moglo evidentirati uz konkretan
        stan. Krajem 2026. ipak nije u funkciji i rok nije poznat. Do tada je najbolji
        put dogovor s odborom zajednice vlasnika, odnosno upit izravno na prijavnom uredu kako postupaju kod vaše zgrade.
      </P>
      <Ramecek druh="pozor">
        <p>
          Izvadak sadrži samo <strong>češke državljane</strong>. Jesu li na adresi prijavljeni stranci,
          prijavni ured ne zna. Za to se obraćaš Odjelu za azilnu i migracijsku politiku Ministarstva
          unutarnjih poslova (odbor azylové a migrační politiky MV).
        </p>
      </Ramecek>

      <H2 id="zruseni">Ukidanje prebivališta nakon prestanka najma</H2>
      <P>
        Prebivalište se „ne odjavljuje”. Prestaje tako da se osoba prijavi na drugu adresu. Kad to
        bivši najmoprimac ne napravi, ostaje prijavljen kod tebe slobodno i godinama. Tada možeš podnijeti prijedlog za
        ukidanje podatka o mjestu prebivališta prema <Zakon>§ 12 Zakona o evidenciji stanovništva</Zakon>.
      </P>
      <H3>Oba uvjeta moraju vrijediti istodobno</H3>
      <Seznam cislovany>
        <Polozka><strong>Pravo korištenja je prestalo</strong>, dakle najam je prestao (istekom roka, otkazom, sporazumom).</Polozka>
        <Polozka><strong>Dotična osoba stan stvarno ne koristi</strong>, ne stanuje ondje, nema ondje stvari.</Polozka>
      </Seznam>
      <P>
        Prijedlog može podnijeti vlasnik stana ili zgrade. Oba uvjeta moraš <strong>dokazati ti</strong>,
        prijavni ured ih sam ne utvrđuje. Odlučuje u upravnom postupku, a bivši najmoprimac je njegov
        sudionik.
      </P>
      <H3>Što priložiti</H3>
      <Seznam>
        <Polozka>
          dokaz o prestanku najma: ugovor na određeno vrijeme koji je istekao, dostavljeni
          <OdkazClanek slug="vypoved-z-najmu"> otkaz</OdkazClanek> ili sporazum o prestanku najma,
        </Polozka>
        <Polozka>
          dokaz da stan ne koristi: potpisani <OdkazClanek slug="predavaci-protokol">primopredajni
          zapisnik</OdkazClanek> s vraćenim ključevima, novi ugovor o najmu s nekim drugim, odnosno
          izjave susjeda ili novog najmoprimca pod punom odgovornošću,
        </Polozka>
        <Polozka>dokaz o vlasništvu, ako ga ured ne može besplatno provjeriti u katastru,</Polozka>
        <Polozka>upravnu pristojbu od <strong>100 CZK za svaku osobu</strong> navedenu u prijedlogu.</Polozka>
      </Seznam>
      <P>
        Kad prijavni ured prijedlog prihvati, premjesti osobi prebivalište na adresu sjedišta prijavnog ureda
        s oznakom „adresa ureda”. Službena pismena tada preuzima ondje. Prijedlog se može podnijeti bilo kada,
        roka za to nema.
      </P>
      <Ramecek druh="priklad">
        <p>
          Najam stana prestao je 31. svibnja, najmoprimac i partnerica predali su ključeve i potpisali primopredajni
          zapisnik. U rujnu utvrdiš da su oboje još uvijek prijavljeni na adresi. Podneseš jedan prijedlog za obje
          osobe, priložiš ugovor na određeno vrijeme do 31. 5., primopredajni zapisnik i novi ugovor o najmu
          od lipnja. Pristojbu platiš 200 CZK.
        </p>
      </Ramecek>

      <H2 id="posta-exekutor">Pošta i ovršitelj na adresi bivšeg najmoprimca</H2>
      <P>
        Dok prebivalište ne ukineš, adresa tvog stana za urede, banke i vjerovnike adresa je
        te osobe. Praktično to znači:
      </P>
      <Seznam>
        <Polozka>
          <strong>Kuverte u sandučiću.</strong> Tuđu poštu ne otvaraj i ne bacaj. Vrati je
          s napomenom „primatelj se odselio” ili „primatelj nepoznat”.
        </Polozka>
        <Polozka>
          <strong>Ovršitelj (exekutor).</strong> Pokretnine može popisati ondje gdje dužnik boravi, a prebivalište
          mu je prvi trag. Stan ti neće uzeti, ali namještaj i uređaje koji pripadaju tebi
          može popisati.
        </Polozka>
        <Polozka>
          <strong>Obrana:</strong> kad ovršitelj popiše tvoje stvari, podneseš mu prijedlog za
          izuzimanje stvari iz popisa u roku od <strong>30 dana</strong> od dana kad si za popis saznao
          (<Zakon>§ 68 Ovršnog zakona</Zakon>). Vlasništvo dokazuješ računima, kupoprodajnim ugovorom
          ili popisom opreme u primopredajnom zapisniku. Kad ovršitelj ne prihvati, ostaje izlučna
          tužba pred sudom.
        </Polozka>
      </Seznam>
      <P>
        Najbolja obrana pritom je brza: ukinuti prebivalište odmah nakon prestanka najma i čuvati
        dokaze o tome što u stanu pripada tebi.
      </P>

      <H2 id="smlouva">Što dogovoriti u ugovoru</H2>
      <P>
        Zabraniti najmoprimcu prijavu prebivališta nema smisla. Prijavnom uredu za nju treba samo
        ugovor o najmu, a zabrana u ugovoru ga ne zanima. Smisla ima urediti što se događa na kraju
        najma i imati dokumentaciju za eventualni prijedlog za ukidanje.
      </P>
      <Ramecek druh="vzor">
        <p>
          „Najmoprimac je dužan pisano obavijestiti najmodavca o svakoj osobi koja na adresi stana
          prijavi prebivalište. Najkasnije u roku od 30 dana od prestanka najma najmoprimac je dužan
          osigurati promjenu mjesta prebivališta za sebe i za sve osobe koje su na adresi stana prijavile prebivalište
          uz njegovu suglasnost. Ako to ne učini, nadoknadit će najmodavcu upravne pristojbe povezane
          s prijedlogom za ukidanje podatka o mjestu prebivališta.”
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>Popis opreme.</strong> U primopredajnom zapisniku na početku najma
          popiši opremu koja pripada tebi. To dobro dođe i protiv ovršitelja.
        </Polozka>
        <Polozka>
          <strong>Kontakt nakon prestanka najma.</strong> Traži od najmoprimca koji odlazi novu
          adresu ili barem e-mail. To olakšava obračun usluga i vraćanje
          <OdkazHeslo slug="jistota"> jamčevine (jistota)</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Sporazum o prestanku najma.</strong> Kad najam prestaje sporazumom, upiši u njega datum
          predaje stana i izričito da je najmoprimac na dan predaje prestao koristiti stan. Prijavni ured tada
          ima oba uvjeta na jednom papiru.
        </Polozka>
      </Seznam>
      <P>
        Ugovornu kaznu za neprijavljivanje drugdje razmotri oprezno: ugovor s najmoprimcem je potrošački,
        a nerazmjerna kazna neće proći. Naknada stvarno plaćenih pristojbi sigurnija je.
      </P>

      <Ramecek druh="housio">
        <p>
          U Housiu kod svakog najmoprimca imaš kontakte i adresu prebivališta, a bivši najmoprimci se nakon
          prestanka najma ne brišu. Kad za godinu dana rješavaš ukidanje prebivališta ili pismo ovršitelja,
          uz stan ćeš naći povijest najmoprimaca, ugovore i dokumente koje za prijedlog trebaš.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. prosinca 2026." zdroje={META.zdroje} />
    </>
  )
}
