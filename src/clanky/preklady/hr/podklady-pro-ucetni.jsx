import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'podklady-pro-ucetni',
  nadpis: 'Dokumentacija za knjigovotkinju: kako predati najmove u Češkoj za godinu bez kaosa',
  perex: 'Prihodi po stanovima i mjesecima, najamnina odvojeno od predujmova, izdaci s dokazima, amortizacija, kamate na hipoteku i suvlasnički udjeli. Što knjigovotkinji treba za prijavu prihoda od najma, kako to staviti u jednu tablicu i do kada to poslati.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-potrebuje', nadpis: 'Što knjigovotkinja treba znati' },
    { id: 'prijmy', nadpis: 'Prihodi: najamnina posebno, predujmovi posebno' },
    { id: 'vydaje', nadpis: 'Izdaci, amortizacija i kamate' },
    { id: 'vlastnici', nadpis: 'Suvlasnici i bračni drugovi' },
    { id: 'tabulka', nadpis: 'Kako složiti tablicu' },
    { id: 'chyby', nadpis: 'Najčešće pogreške' },
    { id: 'terminy', nadpis: 'Rokovi i e-mail knjigovotkinji' },
  ],
  faq: [
    {
      otazka: 'Idu li predujmovi za usluge u prihode od najma?',
      odpoved: 'U pravilu ne. Prema tumačenju Porezne uprave (uputa GFŘ D-59) predujmovi koje najmodavac samo prosljeđuje dobavljačima i nakon godine obračuna sa stvarnim troškovima ne uključuju se u prihode, a troškovi tih usluga nisu izdatak. Drukčije je kod paušala za usluge bez obračuna ili kod usluga koje pružaš sam.',
    },
    {
      otazka: 'Do kada moram dati knjigovotkinji dokumentaciju ako prijavu podnosi porezni savjetnik?',
      odpoved: 'Zakonski rok kod savjetnika je šest mjeseci nakon kraja godine, za 2026. dakle do 1. srpnja 2027. Prijavu ipak mora stvarno podnijeti savjetnik kojeg si ovlastio. Rok za dokumentaciju dogovori s njim, obično želi imati sve najkasnije u svibnju.',
    },
    {
      otazka: 'Mora li punomoć za savjetnika biti u poreznom uredu do 1. travnja?',
      odpoved: 'Od 2021. više ne. Produljeni rok vrijedi kad prijavu ne podneseš u osnovnom roku, a zatim je podnese savjetnik kojeg si ovlastio. Punomoć ipak potpiši na vrijeme i ne ostavljaj to za zadnji trenutak, savjetnik s njom mora računati.',
    },
    {
      otazka: 'Kako se oporezuje najam stana koji je u bračnoj stečevini?',
      odpoved: 'Prihodi od najma iz bračne stečevine prema § 9 st. 2 Zakona o porezu na dohodak oporezuju se samo kod jednog od bračnih drugova. Bračni drugovi odaberu tko će to biti, a on navodi cijele prihode i izdatke. Kod suvlasništva u dijelovima prihodi i izdaci dijele se prema udjelima.',
    },
    {
      otazka: 'Je li dovoljno poslati knjigovotkinji bankovne izvatke?',
      odpoved: 'Kao dokaz da, kao dokumentacija ne. Iz izvatka ne vidi koja uplata pripada kojem stanu, koliko je od nje najamnina, a koliko predujmovi i nije li to vraćena jamčevina. Knjigovotkinja to tada slaže sama, a ti joj to plaćaš.',
    },
  ],
  zdroje: [
    '§ 9 i § 12 Zakona br. 586/1992 Zb., o porezima na dohodak',
    '§ 136 Zakona br. 280/2009 Zb., Zakon o poreznom postupku (daňový řád)',
    'uputa GFŘ D-59 (tumačenje predujmova za usluge kod najma)',
  ],
}

export default function PodkladyProUcetni() {
  return (
    <>
      <Perex>
        Knjigovotkinja će ti prijavu prihoda od najma napraviti za sat vremena ili za tri. Razlika nije u tome koliko je spretna,
        nego u tome što joj pošalješ. Kutija računa i izvadak s računa znače da će tražiti, pitati
        i to ti naplatiti. Tablica po stanovima i mjesecima s priloženim dokazima znači da će samo provjeriti
        i ispuniti.
      </Perex>

      <Shrnuti>
        <li>Prihode daj po stanovima i mjesecima i odvoji najamninu od predujmova za usluge.</li>
        <li>Izdatke s dokazima, nabavnu cijenu stana zbog amortizacije i potvrdu banke o kamatama.</li>
        <li>Napiši tko je vlasnik i u kojem udjelu. Kod bračnih drugova, tko će od njih oporezivati najam.</li>
        <li>Sa savjetnikom imaš za prijavu za 2026. vremena do 1. 7. 2027., ali dokumentaciju želi ranije.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-potrebuje">Što knjigovotkinja treba znati</H2>
      <P>
        Prihodi od najma stana su <OdkazHeslo slug="prijem-podle-paragrafu-9">prihodi prema § 9 (příjmy podle § 9)</OdkazHeslo> Zakona
        o porezima na dohodak. Knjigovotkinja iz njih treba izračunati djelomičnu poreznu osnovicu i za to mora znati
        odgovore na nekoliko pitanja. Što ih više dobije odmah, to će manje pitati:
      </P>
      <Seznam cislovany>
        <Polozka><strong>Koje stanove</strong> si u godini iznajmljivao, od kada i do kada. I prazne mjesece.</Polozka>
        <Polozka><strong>Koliko ti je stvarno stiglo</strong> na najamnini, po stanovima i po mjesecima.</Polozka>
        <Polozka><strong>Kako rješavaš usluge:</strong> predujmovi s godišnjim obračunom, paušal ili najmoprimac sam plaća energiju.</Polozka>
        <Polozka><strong>Koje izdatke</strong> imaš i čime ih dokazuješ.</Polozka>
        <Polozka><strong>Kada i za koliko</strong> si stan nabavio i amortizira li se. Kod novog stana kupoprodajni ugovor.</Polozka>
        <Polozka><strong>Kamate na hipoteku</strong> za kupnju stana, s potvrdom banke.</Polozka>
        <Polozka><strong>Tko je vlasnik</strong> i imaš li suvlasnika.</Polozka>
        <Polozka><strong>Što se promijenilo</strong> u odnosu na prošlu godinu: novi stan, prodaja, rekonstrukcija, novi najmoprimac.</Polozka>
      </Seznam>
      <P>
        Iz toga će knjigovotkinja odlučiti i o tome isplate li ti se ove godine više
        <OdkazHeslo slug="vydajovy-pausal"> paušalni izdaci (výdajový paušál)</OdkazHeslo> od 30 %
        ili <OdkazHeslo slug="skutecne-vydaje">stvarni izdaci (skutečné výdaje)</OdkazHeslo>. Bez brojki to ne zna ni ona.
      </P>

      <H2 id="prijmy">Prihodi: najamnina posebno, predujmovi posebno</H2>
      <P>
        Oporezuje se ono što ti je u godini stvarno stiglo, a ne ono što ti je najmoprimac dugovao. Najamnina plaćena
        u siječnju 2027. za prosinac 2026. ide u prihode 2027. Knjigovotkinja zato treba vidjeti
        kada je uplata stvarno stigla, a ne samo zadani iznos.
      </P>
      <H3>Predujmovi za usluge</H3>
      <P>
        Ovdje nastaje najviše nejasnoća. Porezna uprava (Finanční správa) u svom tumačenju (uputa GFŘ D-59) kaže da
        <OdkazHeslo slug="zalohy-na-sluzby"> predujmove za usluge (zálohy na služby)</OdkazHeslo>, koje naplaćuješ, iz njih plaćaš
        dobavljačima i nakon godine ih obračunaš sa stvarnim troškovima, ne uključuješ u prihode.
        Troškovi tih usluga tada nisu ni tvoj izdatak. Oboje ide izvan prijave.
      </P>
      <Seznam>
        <Polozka>
          <strong>Predujmovi s godišnjim obračunom:</strong> ne idu u prihode, ali knjigovotkinja želi vidjeti
          da ih imaš odvojene od najamnine. Preplata koju najmoprimcu vraćaš i manjak koji
          doplaćuje odnose se na usluge, a ne na najamninu.
        </Polozka>
        <Polozka>
          <strong>Paušal za usluge bez obračuna:</strong> više se ne radi o predujmovima. Obično se uzima kao
          dio prihoda, a troškovi usluga kao izdatak. Kako točno to kod tebe napraviti, odlučit će knjigovotkinja.
        </Polozka>
        <Polozka>
          <strong>Usluge koje pružaš sam</strong> (primjerice čišćenje ili internet po cijeni koju
          određuješ ti): prema istoj uputi predujmovi za njih tvoj su prihod.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Kad u tablici imaš samo „stiglo 18.500 CZK”, knjigovotkinja ne zna koliko je od toga najamnina. Pošalji
          raspodjelu: najamnina 13.000 CZK, predujmovi 5.500 CZK. Raspodjela proizlazi iz zadanog iznosa u ugovoru ili
          iz <OdkazHeslo slug="evidencni-list">evidencijskog lista (evidenční list)</OdkazHeslo>.
        </p>
      </Ramecek>
      <H3>Što ne ide u prihode</H3>
      <Seznam>
        <Polozka><strong>Jamčevina.</strong> To je povratna <OdkazHeslo slug="jistota">jamčevina (jistota)</OdkazHeslo>. Prihodom postaje tek dio koji opravdano zadržiš, primjerice za dugovanu najamninu.</Polozka>
        <Polozka><strong>Vraćene preplate</strong> od zajednice vlasnika (SVJ) ili dobavljača koje pripadaju najmoprimcu.</Polozka>
        <Polozka><strong>Otplata duga iz prošle godine</strong> ide u prihode, ali u godinu u kojoj je stigla. Napiši to uz nju da knjigovotkinja ne rješava zašto su ti u siječnju stigle dvije uplate.</Polozka>
      </Seznam>

      <H2 id="vydaje">Izdaci, amortizacija i kamate</H2>
      <P>
        Ako odbijaš stvarne izdatke, izdatak bez dokaza nemaš. Za svaki knjigovotkinja treba datum,
        iznos, kojem stanu pripada i što je to bilo. Tipično:
      </P>
      <Seznam>
        <Polozka>popravci i održavanje s računom ili blagajničkim računom,</Polozka>
        <Polozka>osiguranje stana i odgovornosti iz vlasništva,</Polozka>
        <Polozka>porez na nekretnine,</Polozka>
        <Polozka>plaćanja zajednici vlasnika i naknada upravitelju (koja su od plaćanja zajednici vlasnika izdatak, procijenit će knjigovotkinja),</Polozka>
        <Polozka>tehnički pregledi, oglašavanje, naknade za vođenje računa za najam,</Polozka>
        <Polozka>oprema stana (perilica rublja, hladnjak) s računom.</Polozka>
      </Seznam>
      <P>
        Veliki građevinski radovi poseban su slučaj. Ono što je
        <OdkazHeslo slug="technicke-zhodnoceni"> tehničko poboljšanje (technické zhodnocení)</OdkazHeslo> ne ide u izdatke
        odjednom, nego povećava nabavnu cijenu i amortizira se. Gdje je granica između popravka i poboljšanja,
        neka procijeni knjigovotkinja. Pošalji joj zato cijeli račun, a ne samo zbroj.
      </P>
      <H3>Amortizacija</H3>
      <P>
        <OdkazHeslo slug="odpis">Amortizacija (odpis)</OdkazHeslo> obično je najveći izdatak, a paušal je ne uzima u obzir.
        Knjigovotkinja treba nabavnu cijenu stana: kupoprodajni ugovor, troškove povezane sa stjecanjem i dokaze
        o kasnijem tehničkom poboljšanju. Sljedećih godina samo informaciju da se ništa nije promijenilo
        i prošlogodišnju preostalu vrijednost. Ako iznajmljuješ prvu godinu, napiši od kada. Ako si stan imao
        prije nego što si ga počeo iznajmljivati, upozori je na to, nabavna cijena tada se određuje drukčije.
        Procjenu napraviš u <OdkazKalkulacka slug="odpisy-nemovitosti">kalkulatoru amortizacije</OdkazKalkulacka>.
      </P>
      <H3>Kamate na hipoteku</H3>
      <P>
        Izdatak su samo kamate na kredit za kupnju iznajmljenog stana, a ne otplata glavnice. Banka
        izdaje potvrdu o plaćenim kamatama za kalendarsku godinu, obično početkom godine
        i često samo u internetskom bankarstvu. Preuzmi je i priloži. Kad je jedna hipoteka financirala
        dva stana ili i vlastito stanovanje, napiši to, kamate se tada moraju podijeliti.
      </P>

      <H2 id="vlastnici">Suvlasnici i bračni drugovi</H2>
      <P>
        Tko je vlasnik, mijenja tko oporezuje i koliko. Napiši to knjigovotkinji odmah u prvoj rečenici, a ne tek
        kad pita.
      </P>
      <Tabulka
        hlavicka={['Situacija', 'Tko oporezuje', 'Što knjigovotkinja treba']}
        radky={[
          ['Stan u bračnoj stečevini', 'samo jedan od bračnih drugova, cijele prihode i izdatke', 'tko će to od vas biti'],
          ['Suvlasništvo u dijelovima (primjerice braća i sestre)', 'svatko svoj udio', 'veličinu udjela i dijele li se prihodi i izdaci prema njima'],
          ['Stan posjeduješ sam', 'ti', 'ništa dodatno'],
        ]}
      />
      <P>
        Kod bračnih drugova to kaže <Zakon>§ 9 st. 2 Zakona o porezu na dohodak</Zakon>: prihodi od najma iz bračne stečevine oporezuju se
        samo kod jednog od njih. Kod suvlasnika vrijedi <Zakon>§ 12 st. 2 Zakona o porezu na dohodak</Zakon>: ako prihode
        i izdatke ne podijele prema suvlasničkim udjelima, mogu odbiti samo dokazane izdatke, a ne
        paušal. Kad dakle brat naplaćuje cijelu najamninu, a ti plaćaš popravke, reci to knjigovotkinji unaprijed.
      </P>

      <H2 id="tabulka">Kako složiti tablicu</H2>
      <P>
        Najbolje funkcionira jedna radna knjiga s tri lista. Ne mora biti lijepa, mora biti potpuna.
      </P>
      <H3>List 1: prihodi</H3>
      <Tabulka
        hlavicka={['Stan', 'Mjesec', 'Dan uplate', 'Najamnina', 'Predujmovi za usluge', 'Napomena']}
        radky={[
          ['2+kk Brno', 'siječanj 2026.', '3. 1.', '13.000', '5.500', ''],
          ['2+kk Brno', 'veljača 2026.', '4. 2.', '13.000', '5.500', ''],
          ['2+kk Brno', 'siječanj 2026.', '8. 1.', '13.000', '5.500', 'doplata za prosinac 2025., ide u prihode 2026.'],
          ['1+kk Prag', 'ožujak 2026.', '5. 3.', '11.500', '3.000', 'prvi mjesec najma'],
        ]}
      />
      <H3>List 2: izdaci</H3>
      <Tabulka
        hlavicka={['Stan', 'Datum', 'Dobavljač', 'Što', 'Kategorija', 'Iznos', 'Dokaz']}
        radky={[
          ['2+kk Brno', '14. 3. 2026.', 'vodoinstalater', 'zamjena slavine', 'popravak', '2.800', 'F2026-031.pdf'],
          ['2+kk Brno', '20. 5. 2026.', 'porezni ured', 'porez na nekretnine', 'porez', '1.940', 'izvadak'],
          ['1+kk Prag', '1. 6. 2026.', 'osiguravatelj', 'osiguranje stana', 'osiguranje', '3.200', 'polica.pdf'],
        ]}
      />
      <H3>List 3: jednom u životu</H3>
      <P>
        Nabavna cijena i datum stavljanja u uporabu svakog stana, preostala vrijednost iz prošle godine, hipoteka i udjeli
        vlasnika. Ovaj se list rijetko mijenja, ali ga knjigovotkinja svaki put treba vidjeti.
      </P>
      <Ramecek druh="priklad">
        <p>
          Dokaze nazovi tako da se mogu naći prema tablici: <em>2026-03-14 Brno vodoinstalater 2800.pdf</em>.
          Knjigovotkinja tada ne mora otvarati dvadeset datoteka s nazivom <em>scan0001.pdf</em> da bi našla jedan račun.
        </p>
      </Ramecek>

      <H2 id="chyby">Najčešće pogreške</H2>
      <Seznam cislovany>
        <Polozka><strong>Najamnina i predujmovi u jednom broju.</strong> Knjigovotkinja tada ili procjenjuje ili oporezuje i predujmove.</Polozka>
        <Polozka><strong>Zadani iznos umjesto stvarnih uplata.</strong> Najmoprimac koji tri mjeseca nije plaćao nije ti donio najamninu i ona se ne oporezuje.</Polozka>
        <Polozka><strong>Jamčevina u prihodima.</strong> Primljena jamčevina nije prihod, a vraćena nije izdatak.</Polozka>
        <Polozka><strong>Cijela rata hipoteke kao izdatak.</strong> Izdatak je samo kamata.</Polozka>
        <Polozka><strong>Privatne kupnje među izdacima.</strong> Hladnjak za vlastitu kuhinju ne ide u izdatke samo zato što je na istom računu.</Polozka>
        <Polozka><strong>Promjene koje nedostaju.</strong> Prodani stan, novi najmoprimac ili rekonstrukcija za koje knjigovotkinja sazna tek u lipnju.</Polozka>
        <Polozka><strong>Dokumentacija u zadnji trenutak.</strong> Savjetnik ima rok do srpnja, ali termin određuje sam i u lipnju više ne prima nove klijente.</Polozka>
      </Seznam>

      <H2 id="terminy">Rokovi i e-mail knjigovotkinji</H2>
      <P>
        Prijava za 2026. podnosi se do 1. 4. 2027. na papiru i do 3. 5. 2027. elektronički. Kad je
        podnosi porezni savjetnik, rok se prema <Zakon>§ 136 st. 2 Zakona o poreznom postupku</Zakon> produljuje na
        šest mjeseci nakon kraja godine, dakle do 1. 7. 2027.
      </P>
      <Seznam>
        <Polozka>
          <strong>Mora je podnijeti savjetnik.</strong> Produljeni rok vrijedi samo za prijavu koju
          podnese savjetnik kojeg si ovlastio. Pod savjetnikom se ovdje misli na poreznog savjetnika ili odvjetnika. Knjigovotkinja bez tog ovlaštenja ti ga neće osigurati.
          Tko ti prijavu samo pripremi, a podneseš je sam, ima rok 1. 4., odnosno 3. 5. elektronički.
        </Polozka>
        <Polozka>
          <strong>Punomoć više ne mora biti u uredu do 1. travnja.</strong> To je pravilo vrijedilo do
          2020. Danas je dovoljno da prijavu ne podneseš u osnovnom roku i da je podnese savjetnik. Punomoć ipak
          potpiši u proljeće da savjetnik s tobom računa.
        </Polozka>
        <Polozka>
          <strong>Dokumentaciju šalji prije lipnja.</strong> Razuman rok je ožujak do travnja.
          Na obračun usluga od zajednice vlasnika ne čekaj. Predujmovi koje najmoprimcima obračunavaš ionako ne ulaze u prijavu.
        </Polozka>
      </Seznam>
      <P>
        Rokove za svaki slučaj provjeri u poreznom kalendaru Porezne uprave. Što kada stiže na prijelazu
        godine, nalazi se u članku o <OdkazClanek slug="uzaverka-roku-pronajimatele">zaključenju godine
        najmodavca</OdkazClanek>, izračun paušala u odnosu na stvarne izdatke u članku
        o <OdkazClanek slug="dane-z-pronajmu">porezima na najam</OdkazClanek> i u
        <OdkazKalkulacka slug="dan-z-pronajmu"> kalkulatoru poreza na najam</OdkazKalkulacka>.
        Koje izdatke možeš odbiti, razlaže članak
        o <OdkazClanek slug="vydaje-z-pronajmu">stvarnim izdacima</OdkazClanek>, a kako odrediti
        predujmove za sljedeću godinu članak o <OdkazClanek slug="zalohy-na-sluzby">predujmovima za usluge</OdkazClanek>.
      </P>
      <Ramecek druh="vzor">
        <p>
          <strong>Predmet:</strong> Dokumentacija za prijavu 2026. – najam stanova
        </p>
        <p>
          Dobar dan, šaljem dokumentaciju o prihodima od najma za 2026. U privitku je tablica s tri
          lista (prihodi po stanovima i mjesecima, izdaci s poveznicom na dokaze, nabavne cijene i hipoteka),
          mapa s dokazima i potvrda banke o kamatama.
        </p>
        <p>
          Iznajmljujem dva stana: 2+kk Brno cijelu godinu, 1+kk Prag od 1. 3. 2026. (kupljen u veljači, kupoprodajni
          ugovor u privitku). Kod oba naplaćujem predujmove za usluge i obračunavam ih, u tablici su
          odvojeni od najamnine. Stan u Brnu imamo supruga i ja u bračnoj stečevini, oporezivat ću ga ja.
          Drugih promjena u odnosu na prošlu godinu nema.
        </p>
        <p>
          Molim usporedbu paušala i stvarnih izdataka. Punomoć šaljem potpisanu. Ako bi
          nešto nedostajalo, javite. Hvala.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Housio za svaki stan vodi mjesečna plaćanja sa zadanim iznosom u kojem su najamnina i predujmovi odvojeni,
          te izdatke s računom, dobavljačem i kategorijom. Izvoz u Excel stavlja plaćanja, izdatke, ugovore,
          najmoprimce i osiguranja u zasebne listove, za cijeli portfelj ili za jedan stan.
          Tablicu za knjigovotkinju tako ne moraš slagati ručno.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. prosinca 2026." zdroje={META.zdroje} />
    </>
  )
}
