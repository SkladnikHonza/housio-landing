import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zalohy-na-sluzby',
  nadpis: 'Predujmovi za usluge u Češkoj 2027.: kako ih postaviti i kada promijeniti',
  perex: 'Regulirana komponenta struje i plina od siječnja 2027. blago poskupljuje, a obračun za 2026. pokazat će jesu li predujmovi bili dovoljni. Kada smiješ promijeniti predujmove bez potpisa najmoprimca, kako izračunati novi predujam i kako promjenu priopćiti da vrijedi.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'energie', nadpis: 'Što rade cijene energije u 2027.' },
    { id: 'kdo-plati', nadpis: 'Struja i plin: na najmoprimcu ili preko tebe' },
    { id: 'zakon', nadpis: 'Kada smiješ promijeniti predujmove' },
    { id: 'vypocet', nadpis: 'Kako izračunati novi predujam' },
    { id: 'oznameni', nadpis: 'Obavijest i evidencijski list' },
    { id: 'komunikace', nadpis: 'Kako to reći najmoprimcu' },
  ],
  faq: [
    {
      otazka: 'Mogu li povećati predujmove za usluge bez suglasnosti najmoprimca?',
      odpoved: 'Da. Prema § 4 st. 4 Zakona br. 67/2013 Zb. pružatelj usluga može promijeniti mjesečni predujam u mjeri koja odgovara promjeni cijene usluge ili iz drugih opravdanih razloga, primjerice pri promjeni opsega usluge. Promjenu moraš najmoprimcu pisanim putem priopćiti i propisno obrazložiti.',
    },
    {
      otazka: 'Od kada vrijedi nova visina predujma?',
      odpoved: 'Najranije od prvog dana mjeseca koji slijedi nakon dostave pisane obavijesti. Kad najmoprimac dobije obavijest 20. siječnja, novi predujam može vrijediti najranije od 1. veljače. Unatrag predujam nije moguće povećati.',
    },
    {
      otazka: 'Što ako promjenu predujmova ne obrazložim?',
      odpoved: 'Tada do povećanja ne dolazi, zakon to kaže izričito. Najmoprimac i dalje plaća izvorni predujam. Obrazloženje zato napiši konkretno: za koliko je dobavljač poskupio ili što je pokazao obračun, najbolje s brojkama.',
    },
    {
      otazka: 'Moram li mijenjati predujmove zbog poskupljenja regulirane komponente energije od siječnja 2027.?',
      odpoved: 'Ne moraš. Regulirana komponenta struje raste u prosjeku za 2,8 %, a kod plina za 3,6 %, ali ukupnu cijenu određuje i cjenik dobavljača. Kad su predujmovi za 2026. jedva bili dovoljni, razumno ih je prilagoditi. Kad je ispala preplata, često je dovoljno ostaviti ih kakvi jesu.',
    },
    {
      otazka: 'Mogu li predujmove i smanjiti?',
      odpoved: 'Da, i kad obračun pokaže veliku preplatu, to je fer prema najmoprimcu. Predujmovi trebaju odgovarati očekivanim troškovima, a ne biti prisilna štednja. Smanjenje priopći jednako kao povećanje, pisanim putem i s razlogom.',
    },
  ],
  zdroje: [
    'Zakon br. 67/2013 Zb., § 3, § 4, § 7, § 8 i § 12',
    'Energetski regulatorni ured (Energetický regulační úřad), cjenovne odluke za 2027. (priopćenje za medije iz prosinca 2026.)',
  ],
}

export default function ZalohyNaSluzby() {
  return (
    <>
      <Perex>
        Predujmovi za usluge (zálohy na služby) najmanje su zabavan dio najma. Nitko ih ne rješava dok u proljeće
        ne stigne obračun s nedoplatom koju najmoprimac nema iz čega platiti. Prijelaz godine pritom je
        idealan trenutak da ih se posloži: energija ima nove cijene, u rukama imaš brojke za cijelu godinu,
        a zakon ti dopušta prilagoditi predujmove i bez potpisa najmoprimca. Samo to moraš napraviti ispravno.
      </Perex>

      <Shrnuti>
        <li>Regulirana komponenta struje od siječnja 2027. raste u prosjeku za 2,8 %, kod plina za 3,6 %. Naknada za POZE ostaje nula.</li>
        <li>Predujmove možeš promijeniti jednostrano, ali samo uz pisanu i obrazloženu obavijest.</li>
        <li>Novi predujam vrijedi najranije od prvog dana mjeseca nakon dostave obavijesti. Unatrag nikad.</li>
        <li>Novi predujam računaj po pojedinim uslugama iz stvarnih troškova i poznatog poskupljenja.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="energie">Što rade cijene energije u 2027.</H2>
      <P>
        Cijena struje i plina ima dva dijela. <strong>Reguliranu komponentu</strong> (distribucija,
        sistemske usluge i ostale naknade) određuje Energetski regulatorni ured (Energetický regulační úřad, ERÚ) i svatko je plaća
        jednako prema distribucijskom području i tarifi. <strong>Tržišna komponenta</strong> (sama
        električna energija, plin kao roba) ovisi o cjeniku ili ugovoru s dobavljačem.
      </P>
      <Tabulka
        hlavicka={['', 'Što se događa od 1. 1. 2027.']}
        radky={[
          ['Struja, regulirana komponenta za kućanstva', 'u prosjeku +2,8 % na godišnjoj razini'],
          ['Plin, regulirana komponenta za kućanstva', 'u prosjeku +3,6 % na godišnjoj razini'],
          ['Naknada za POZE (obnovljivi izvori)', 'ostaje nula, potporu i dalje plaća država iz proračuna'],
          ['Tržišna komponenta', 'prema dobavljaču; kod fiksne cijene bez promjene do njezina isteka'],
        ]}
      />
      <P>
        Za većinu stanova iz toga proizlazi blago poskupljenje, nikakav skok. Samo što je regulirana komponenta tek
        dio računa. Kad najmoprimcu ili tebi 2027. istječe fiksna cijena, ukupna se cijena može
        pomaknuti više od nekoliko posto u oba smjera. Isto tako toplina iz toplane te vodne usluge i odvodnja
        imaju vlastite cjenike, koji se mijenjaju prema dobavljaču i općini. Zato nema smisla povećavati
        sve predujmove paušalno za „inflaciju“. Pogledaj što konkretno u svom stanu plaćaš i kome.
      </P>

      <H2 id="kdo-plati">Struja i plin: na najmoprimcu ili preko tebe</H2>
      <P>
        Odlučuje na koga glasi <OdkazHeslo slug="odberne-misto">obračunsko mjerno mjesto</OdkazHeslo> (odběrné místo).
      </P>
      <H3>Mjerno mjesto prepisano na najmoprimca</H3>
      <P>
        Najmoprimac ima vlastiti ugovor s dobavljačem, njemu izravno plaća predujmove i dobavljač mu ih sam
        prilagođava. Ti s time nemaš ništa. Struja ni plin tada ne spadaju u tvoje predujmove ni u
        obračun. To je najjednostavnija varijanta i kod dugoročnog najma je preporučujemo.
        Samo pri primopredaji stana upiši stanja mjerila u{' '}
        <OdkazClanek slug="predavaci-protokol">zapisnik o primopredaji</OdkazClanek>.
      </P>
      <H3>Ugovor s dobavljačem ostaje na tebi</H3>
      <P>
        Dobavljaču predujmove plaćaš ti, a od najmoprimca ih naplaćuješ. Struju Zakon br. 67/2013 Zb.
        u popisu usluga u <Zakon>§ 3</Zakon> izričito ne navodi, ali je popis samo primjeran
        („osobito“). Kad struju ili plin prefakturiraš, navedi ih u ugovoru kao uslugu sa
        zasebnim predujmom i na kraju godine ih obračunaj jednako kao vodu ili toplinu. Najmoprimcu
        prefakturiraj stvarne troškove prema računima, bez ikakve marže.
      </P>
      <Ramecek druh="pozor">
        <p>
          Kad energiju imaš na sebi, a dobavljač ti od siječnja povisi predujmove, to se na
          najmoprimca ne prenosi samo od sebe. Moraš mu novi predujam priopćiti postupkom opisanim niže. Inače razliku cijelu godinu
          plaćaš ti i izravnaš je tek u obračunu, dakle najranije u proljeće 2028.
        </p>
      </Ramecek>

      <H2 id="zakon">Kada smiješ promijeniti predujmove</H2>
      <P>
        Pravila su u <Zakon>§ 4 Zakona br. 67/2013 Zb.</Zakon> Visinu predujmova s najmoprimcem
        najprije ugovorite u ugovoru. Ako se ne dogovorite, određuješ ih kao mjesečni udio
        očekivanih godišnjih troškova prema protekloj godini, posljednjem obračunskom razdoblju
        ili prema očekivanim cijenama tekuće godine.
      </P>
      <P>
        Tijekom godine zatim smiješ mjesečni predujam promijeniti:
      </P>
      <Seznam>
        <Polozka>
          <strong>u mjeri koja odgovara promjeni cijene usluge</strong>, primjerice kad toplana ili
          vodovod poskupe ili kad ti zajednica vlasnika (SVJ) povisi predujmove za toplinu,
        </Polozka>
        <Polozka>
          <strong>iz drugih opravdanih razloga</strong>, zakon kao primjer navodi promjenu opsega
          ili kvalitete usluge.
        </Polozka>
      </Seznam>
      <P>
        Čest razlog u praksi je promjena broja osoba u stanu, prema kojem se neke usluge
        raspodjeljuju. Najmoprimac ti je prema <Zakon>§ 12</Zakon> mora priopćiti pisanim putem i bez nepotrebnog
        odgađanja. Isto vrijedi za veću potrošnju koju je pokazao obračun. Zakon je
        izričito ne navodi, zato je u obavijesti uvijek potkrijepi brojkama.
      </P>
      <P>
        Dvije rečenice iz <Zakon>§ 4 st. 4</Zakon> ključne su za praksu: promijenjeni predujam može se
        zahtijevati <strong>najranije od prvog dana mjeseca koji slijedi nakon dostave pisane
        obavijesti</strong>. A kad promjena u obavijesti nije propisno obrazložena, <strong>do povećanja
        ne dolazi</strong>.
      </P>
      <P>
        Iz toga proizlaze tri praktična pravila. Obavijest mora biti <strong>pisana</strong>, mora
        biti <strong>dostavljena</strong> (odlučuje dan kad ju je najmoprimac dobio, a ne kad si je
        poslao) i mora imati <strong>konkretan razlog</strong>. Suglasnost najmoprimca ne trebaš.
        Povećati predujam samo da budeš siguran ili ga iskoristiti kao skriveno povećanje najamnine
        međutim nije moguće. Najamnina ima <OdkazClanek slug="zvyseni-najmu">vlastita pravila</OdkazClanek>.
      </P>

      <H2 id="vypocet">Kako izračunati novi predujam</H2>
      <P>
        Najbolja podloga je svjež <OdkazClanek slug="vyuctovani-sluzeb">obračun
        usluga</OdkazClanek> (vyúčtování služeb) za 2026. Kad je obračunsko razdoblje kalendarska godina, moraš ga
        najmoprimcu dostaviti do 30. travnja 2027.
        Postupak:
      </P>
      <Seznam cislovany>
        <Polozka>Uzmi stvarne troškove za godinu <strong>po pojedinim uslugama</strong>, a ne jednim iznosom.</Polozka>
        <Polozka>Podijeli ih s dvanaest ili s brojem mjeseci koliko je najmoprimac stanovao u stanu.</Polozka>
        <Polozka>Dodaj poskupljenje za koje već znaš: novi cjenik, novi predujmovi od zajednice vlasnika, istek fiksne cijene.</Polozka>
        <Polozka>Razumno zaokruži prema gore, primjerice na pedesetice.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Stan 2+1 u gradu, toplina i voda idu preko zajednice vlasnika, struju je najmoprimac prepisao na sebe.
          Predujmovi dosad 2.500 CZK mjesečno (toplina 1.400, voda 700, dizalo i čišćenje 250, otpad 150), dakle 30.000 CZK godišnje. Obračun za 2026. pokazao je
          troškove od 32.800 CZK i nedoplatu od 2.800 CZK. Zajednica vlasnika od siječnja 2027. povisuje predujmove za toplinu za 5 %.
        </p>
      </Ramecek>
      <Tabulka
        hlavicka={['Usluga', 'Troškovi 2026.', 'Mjesečno', 'Novi predujam 2027.']}
        radky={[
          ['Grijanje i topla voda', '18.400 CZK', '1.533 CZK', '1.650 CZK (+5 % i zaokruživanje)'],
          ['Hladna voda i odvodnja', '9.600 CZK', '800 CZK', '800 CZK'],
          ['Dizalo, čišćenje, rasvjeta', '3.000 CZK', '250 CZK', '250 CZK'],
          ['Odvoz otpada', '1.800 CZK', '150 CZK', '150 CZK'],
          ['Ukupno', '32.800 CZK', '2.733 CZK', '2.850 CZK'],
        ]}
      />
      <P>
        Razlika od 350 CZK mjesečno izgleda neugodno, ali najmoprimac je u boljem položaju nego s još jednom
        nedoplatom od tri tisuće u proljeće. Grubi rezultat izračunat će ti i{' '}
        <OdkazKalkulacka slug="vyuctovani-sluzeb">kalkulator obračuna usluga</OdkazKalkulacka>,
        koji iz obračuna odmah predlaže novi predujam. Rezervu za poskupljenje dodaj sam.
      </P>

      <H2 id="oznameni">Obavijest i evidencijski list</H2>
      <P>
        Kako promjenu tehnički provesti, ovisi o tvom ugovoru. Kad ugovor kaže da je visina predujmova
        navedena u <OdkazHeslo slug="evidencni-list">evidencijskom listu</OdkazHeslo> (evidenční list) i da je smiješ
        promijeniti pisanom obaviješću, pošalješ najmoprimcu novi evidencijski list s popratnim dopisom.
        Kako list treba izgledati i koja rečenica u ugovoru odlučuje, piše u članku
        o <OdkazClanek slug="evidencni-list">evidencijskom listu</OdkazClanek>.
      </P>
      <P>U obavijesti ne smije nedostajati:</P>
      <Seznam>
        <Polozka>oznaka stana i ugovora o najmu,</Polozka>
        <Polozka>dosadašnja i nova visina predujmova, raspisana po uslugama,</Polozka>
        <Polozka>datum od kojeg novi predujam vrijedi (prvi dan mjeseca nakon dostave ili kasnije),</Polozka>
        <Polozka>razlog promjene s brojkama, primjerice „obračun za 2026. i povećanje predujmova za toplinu od zajednice vlasnika za 5 % od 1. 1. 2027.“,</Polozka>
        <Polozka>nova ukupna mjesečna uplata, kako bi najmoprimac znao koliko slati.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          „Na temelju obračuna usluga za 2026., koji ste primili 15. 3. 2027., i povećanja
          predujmova za toplinu koje nam je od 1. 1. 2027. propisala zajednica vlasnika, prilagođavam prema § 4 st. 4
          Zakona br. 67/2013 Zb. mjesečne predujmove za usluge kako slijedi: grijanje i topla voda 1.650 CZK
          (dosad 1.400 CZK), hladna voda i odvodnja 800 CZK (dosad 700 CZK), ostale usluge bez
          promjene. Nova visina vrijedi od 1. 4. 2027. Ukupna mjesečna uplata uključujući najamninu iznosi
          od tog datuma … CZK.“
        </p>
      </Ramecek>
      <P>
        Pazi na dostavu. Najsigurnije je predati obavijest osobno uz potpis, poslati je
        preporučeno ili e-mailom, ako ugovor e-mail kao način dostave izričito dopušta.
        Kad najmoprimac obavijest ne dobije, novi predujam ne vrijedi.
      </P>

      <H2 id="komunikace">Kako to reći najmoprimcu</H2>
      <P>
        Zakon suglasnost najmoprimca ne zahtijeva, ali dobar odnos da. Nekoliko stvari koje funkcioniraju:
      </P>
      <Seznam>
        <Polozka>
          <strong>Pošalji promjenu zajedno s obračunom.</strong> Najmoprimac vidi brojke i shvaća zašto se
          predujam mijenja. Bez obračuna to djeluje kao samovolja.
        </Polozka>
        <Polozka>
          <strong>Pokaži da je to u njegovu interesu.</strong> Predujmovi nisu tvoj prihod, sve se na
          kraju godine obračuna. Viši predujam samo rasporedi nedoplatu po mjesecima.
        </Polozka>
        <Polozka>
          <strong>Daj mu vremena.</strong> Čak i ako bi novi predujam mogao vrijediti od sljedećeg mjeseca,
          pomaknuti ga za mjesec ništa ne košta, a najmoprimac stigne promijeniti trajni nalog.
        </Polozka>
        <Polozka>
          <strong>Smanjuj kad je to na mjestu.</strong> Nakon velike preplate smanji predujmove. Najmoprimac
          će to pamtiti kad budeš sljedeći put povećavao.
        </Polozka>
        <Polozka>
          <strong>Ponudi dokumentaciju.</strong> Najmoprimac ima pravo u roku od 30 dana od dostave obračuna
          zatražiti dokaze o troškovima i načinu određivanja predujmova, a ti mu moraš udovoljiti u roku od 30 dana
          (<Zakon>§ 8</Zakon>). Kad mu račune pokažeš sam, većina pitanja otpada.
        </Polozka>
      </Seznam>
      <P>
        Kad se najmoprimac brani ili i dalje šalje stari iznos, nemoj odmah od toga raditi spor.
        Provjeri je li obavijest bila dostavljena i obrazložena. Ako jest, razlika je dugovani predujam
        i rješavaš ga kao bilo koju drugu nedoplatu. Najkasnije se izravna u obračunu.
      </P>

      <Ramecek druh="housio">
        <p>
          U Housiu kod svakog najma imaš raspored uplata s najamninom i predujmovima zasebno. Novi predujam postaviš u ugovoru, a već upisani mjeseci ostaju na izvornom iznosu. Godišnji obračun
          usluga iz Housia odmah ti pokaže i preporučeni novi predujam. Obavijest najmoprimcu ipak
          šalješ sam, Housio najmoprimcima ništa ne šalje.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. prosinca 2026." zdroje={META.zdroje} />
    </>
  )
}
