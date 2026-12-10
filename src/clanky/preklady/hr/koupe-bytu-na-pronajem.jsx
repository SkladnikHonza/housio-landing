import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'koupe-bytu-na-pronajem',
  nadpis: 'Kupnja stana za najam u Češkoj: na što gledati prije cijene',
  perex: 'Stan koji se dobro kupuje ne mora se dobro iznajmljivati. Po čemu se investicijska kupnja razlikuje od kupnje za sebe, što saznati u zajednici vlasnika, koje sporedne troškove računati i gdje se najčešće gubi novac.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 10,
  sekce: [
    { id: 'jinak', nadpis: 'Za najmoprimca, a ne za sebe' },
    { id: 'naklady', nadpis: 'Koliko kupnja stvarno košta' },
    { id: 'svj', nadpis: 'Što saznati o zgradi i zajednici vlasnika' },
    { id: 'pravni', nadpis: 'Pravna provjera prije potpisa' },
    { id: 'stav', nadpis: 'Tehničko stanje i što se isplati' },
    { id: 'vypocet', nadpis: 'Izračunaj to prije nego potpišeš' },
  ],
  faq: [
    {
      otazka: 'Koji se stan najbolje iznajmljuje?',
      odpoved: 'Manji stanovi blizu prijevoza i posla obično imaju najviši prinos po kruni cijene i najkraće vrijeme traženja najmoprimca. Veliki stanovi iznajmljuju se teže i dulje, jer je obitelji koje si ih mogu priuštiti manje — zato se u njima najmoprimci zadržavaju dugo.',
    },
    {
      otazka: 'Koliko računati za sporedne troškove kupnje?',
      odpoved: 'Porez na stjecanje više ne plaćaš, ali ostalo ostaje: upravna pristojba za upis u katastar, procjena za banku, pravne usluge i escrow, eventualna provizija i prije svega dovođenje stana u stanje za iznajmljivanje. Kod starijeg stana to su često desetci do stotine tisuća.',
    },
    {
      otazka: 'Što je najvažnije saznati o zajednici vlasnika?',
      odpoved: 'Stanje pričuve, planirane velike investicije i dugove ostalih vlasnika. Planirana zamjena dizala ili toplinska izolacija znači ili jednokratnu uplatu ili povećanje mjesečne uplate — a to ide iz tvog prinosa, a ne iz najmoprimčeva.',
    },
    {
      otazka: 'Isplati li se stan prije najma obnoviti?',
      odpoved: 'Ovisi o tome hoće li se time povećati najamnina ili skratiti vrijeme traženja najmoprimca. Okrečiti i popraviti ono što ne radi isplati se gotovo uvijek. Luksuzna kuhinja u stanu u panelnoj zgradi u pravilu se kroz najamninu ne vrati — najmoprimac za nju neće platiti više.',
    },
    {
      otazka: 'Trebam li kupiti stan u mjestu gdje živim?',
      odpoved: 'Ako stanom želiš upravljati sam, to je velika prednost — razgledavanja, havarije i primopredaja pitanje su dvadeset minuta, a ne dana. Kod stana na drugom kraju zemlje računaj ili s putovanjem ili s tvrtkom za upravljanje, i to uključi u troškove.',
    },
  ],
  zdroje: [
    '§ 1166 i dalje Građanskog zakonika (etažno vlasništvo stanova)',
    'Zakon br. 256/2013 Zb., o katastru nekretnina',
    'Zakon br. 634/2004 Zb., o upravnim pristojbama',
  ],
}

export default function KoupeBytuNaPronajem() {
  return (
    <>
      <Perex>
        Kod stana za sebe odlučuje hoće li ti se u njemu sviđati. Kod stana za najam odlučuje
        hoće li se svidjeti nekome koga još ne poznaješ — i hoće li ti nakon svih troškova nešto
        ostati.
      </Perex>

      <Shrnuti>
        <li>Odlučuje potražnja za najmom, a ne tvoj ukus.</li>
        <li>Sporedni troškovi kupnje mogu odrezati pola postotnog boda od prinosa.</li>
        <li>Pričuvu i planirane investicije zajednice vlasnika saznaj prije potpisa.</li>
        <li>Izračunaj neto prinos, a ne bruto — i to prije ugovora o rezervaciji.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="jinak">Za najmoprimca, a ne za sebe</H2>
      <P>
        Najčešća greška kod prve investicijske kupnje je da čovjek kupuje stan u kojem bi i sam htio
        stanovati. Najmoprimac međutim ima druge prioritete — i prije svega ih ima manje, jer u stanu neće biti
        dvadeset godina.
      </P>
      <Tabulka
        hlavicka={['Što rješava kupac za sebe', 'Što rješava najmoprimac']}
        radky={[
          ['Orijentacija prozora, pogled', 'cijena i put do posla'],
          ['Susjedi i mir za godine', 'je li stan odmah slobodan'],
          ['Vlastiti ukus u kuhinji', 'radi li kuhinja'],
          ['Potencijal rasta vrijednosti', 'ništa, to ga ne zanima'],
          ['Balkon kao plus', 'parkiranje kao plus'],
        ]}
      />
      <Seznam>
        <Polozka>
          <strong>Dostupnost odlučuje najviše.</strong> Stanica do deset minuta pješice skraćuje
          vrijeme traženja najmoprimca više nego nova kupaonica.
        </Polozka>
        <Polozka>
          <strong>Manji stanovi iznajmljuju se brže.</strong> Ljudi koji traže 2+kk (dvosoban s kuhinjskim kutom)
          višestruko je više od onih koji traže 4+1. Zato se u malom stanu najmoprimci mijenjaju
          češće — a svaka zamjena je prazan mjesec.
        </Polozka>
        <Polozka>
          <strong>Gledaj tko živi u okolici.</strong> Studentska četvrt, obitelji, umirovljenici —
          iz toga proizlazi koliko duge najmove očekivati i koliko ćeš često tražiti.
        </Polozka>
      </Seznam>

      <H2 id="naklady">Koliko kupnja stvarno košta</H2>
      <P>
        Kupovna cijena nije cijena kupnje. Dobra vijest je da
        <strong> porez na stjecanje nekretnina više ne postoji</strong> — ukinut je i kupac
        na njega ne plaća ništa. Ostalo međutim ostaje.
      </P>
      <Tabulka
        hlavicka={['Stavka', 'Tko plaća', 'Napomena']}
        radky={[
          ['Upravna pristojba za upis u katastar', 'obično kupac', 'prema tarifi upravnih pristojbi'],
          ['Pravne usluge i escrow', 'često podijeljeno', 'odvjetnički, javnobilježnički ili bankovni escrow (úschova)'],
          ['Procjena nekretnine za banku', 'kupac', 'kod stambenog kredita uvijek'],
          ['Provizija agencije za nekretnine', 'prema ugovoru', 'provjeri tko je plaća prije nego potpišeš rezervaciju'],
          ['Dovođenje u stanje za iznajmljivanje', 'kupac', 'najpodcjenjenija stavka'],
          ['Oprema', 'kupac', 'perilica, hladnjak, kreveti kod namještenog stana'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Posljednje dvije stavke odlučuju. Stan koji je „odmah useljiv“, takav prema oglasu
          uvijek jest — a nakon preuzimanja otkriješ da ga treba okrečiti, zamijeniti slavine
          i kupiti uređaje. Kod starijeg stana računaj prije sa stotinama tisuća nego s desetcima.
        </p>
      </Ramecek>

      <H2 id="svj">Što saznati o zgradi i zajednici vlasnika</H2>
      <P>
        Kod jedinice u zgradi ne kupuješ samo stan, nego i udio u zajedničkim dijelovima — a s njim i udio
        u onome što zgradu čeka. To je dio koji ljudi pri kupnji za sebe odrade na brzinu, a kod investicije
        im se to vrati.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Stanje pričuve (fond oprav).</strong> Koliko u njoj ima i koliko se godišnje prikupi. Prazna pričuva
          kod zgrade iz šezdesetih znači da će netko morati platiti — a taj netko bit ćeš ti.
        </Polozka>
        <Polozka>
          <strong>Planirane investicije.</strong> Zapisnici sa skupština za posljednje dvije-tri godine.
          Planirana zamjena dizala, krov, toplinska izolacija, instalacije. Povećanje uplate u
          <OdkazHeslo slug="fond-oprav"> pričuvu</OdkazHeslo> ide iz tvog prinosa, najmoprimcu
          ga nećeš prefakturirati.
        </Polozka>
        <Polozka>
          <strong>Dugovi vlasnika.</strong> Zgrada u kojoj trećina vlasnika ne plaća nema za popravke
          i ostali to doplaćuju. Pitaj odbor izravno.
        </Polozka>
        <Polozka>
          <strong>Kredit zajednice vlasnika.</strong> Mnoge zgrade imaju kredit za obnovu. Rata je dio
          mjesečne uplate i teći će još godinama.
        </Polozka>
        <Polozka>
          <strong>Pravila za najam.</strong> <OdkazHeslo slug="svj">Zajednica vlasnika (SVJ)</OdkazHeslo> ti ne može
          zabraniti iznajmljivanje stana, ali kućni red može ograničavati kratkoročni smještaj ili
          korištenje zajedničkih prostora. Pročitaj ga.
        </Polozka>
      </Seznam>

      <H2 id="pravni">Pravna provjera prije potpisa</H2>
      <P>
        Izvadak iz katastra nekretnina (výpis z katastru nemovitostí) preuzmi sam i pročitaj ga cijelog — posebno list vlasništva,
        dijelove C i D.
      </P>
      <Tabulka
        hlavicka={['Što tražiti', 'Zašto']}
        radky={[
          ['Založno pravo', 'mora biti brisano ili riješeno kroz escrow'],
          ['Ovrha, stečaj', 'prodaja može biti ništetna'],
          ['Stvarna služnost', 'pravo doživotnog stanovanja nekoga stranog u stanu'],
          ['Pravo prvokupa', 'suvlasnik može imati prednost'],
          ['Zabilježba pokrenutog postupka', 'nešto se događa i još nije dovršeno'],
          ['Usklađenost površine i rasporeda', 'ono što je u oglasu ne mora biti u katastru'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Kupovnu cijenu šalji samo na <strong>escrow (úschova)</strong> — odvjetnički, javnobilježnički ili bankovni.
          Nikad izravno prodavatelju prije upisa u katastar. Naknada za escrow djelić je cijene
          stana i rješava upravo situaciju kad se između potpisa i upisa nešto pokvari.
        </p>
      </Ramecek>

      <H2 id="stav">Tehničko stanje i što se isplati</H2>
      <P>
        Kod najma vrijedi drukčija logika nego kod vlastitog stanovanja: investicija se mora vratiti kroz najamninu
        ili kroz kraće vrijeme traženja najmoprimca. Inače je to trošak, a ne investicija.
      </P>
      <Tabulka
        hlavicka={['Zahvat', 'Vrati li se?']}
        radky={[
          ['Okrečiti', 'gotovo uvijek — stan na fotografijama i pri razgledavanju izgleda drukčije'],
          ['Popraviti ono što ne radi', 'uvijek — inače ćeš to skuplje rješavati pri prvoj havariji'],
          ['Zamijeniti stare uređaje', 'obično da, prije svega kroz uštede na reklamacijama'],
          ['Nova kupaonica u starom stanu', 'ponekad — podigne najamninu i krug zainteresiranih'],
          ['Luksuzna kuhinja u panelnoj zgradi', 'prije ne — najmoprimac za nju neće platiti više'],
          ['Podno grijanje, pametna kuća', 'ne — najmoprimac to neće cijeniti'],
        ]}
      />
      <P>
        Ne zaboravi na <OdkazClanek slug="povinne-revize">obvezne servisne preglede</OdkazClanek>. Kod stana
        s plinom trebaš važeća izvješća o pregledu još prije useljenja najmoprimca, a stare
        instalacije mogu značiti neočekivan izdatak već u prvoj godini.
      </P>

      <H2 id="vypocet">Izračunaj to prije nego potpišeš</H2>
      <P>
        Ugovor o rezervaciji potpisuje se brzo i često pod pritiskom. Jedna tablica prije njega
        uštedjet će ti godine objašnjavanja zašto se računica ne slaže.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Saznaj stvarnu najamninu</strong>, a ne onu iz oglasa. Oglas je ponuda, a ne
          sklopljen posao. Kako se određuje, objašnjava
          članak <OdkazClanek slug="vyse-najemneho">o visini najamnine</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Zbroji nabavnu cijenu sa svime</strong> iz poglavlja o troškovima.
        </Polozka>
        <Polozka>
          <strong>Zbroji godišnje troškove</strong>: porez na nekretnine, osiguranje, pričuvu,
          servisne preglede, rezervu za popravke, i dodaj nepopunjenost.
        </Polozka>
        <Polozka>
          <strong>Izračunaj neto prinos</strong> i usporedi ga s onim što ti daje štedni račun.
          Postupak i formule su u članku
          o <OdkazClanek slug="vynos-z-pronajmu">prinosu od najma</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Izračunaj porez.</strong> Stvarne izdatke naspram paušala izračunat će
          <OdkazKalkulacka slug="dan-z-pronajmu"> kalkulator poreza na najam</OdkazKalkulacka>,
          amortizaciju <OdkazKalkulacka slug="odpisy-nemovitosti">kalkulator amortizacije</OdkazKalkulacka>.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Stan 2+kk za 4.200.000 CZK, najamnina 16.000 CZK. Iz kupovne cijene proizlazi bruto prinos 4,6 %.<br />
          Nakon dodavanja 280.000 CZK sporednih troškova i opreme nabavna cijena je 4.480.000 CZK,
          a bruto prinos pada na 4,3 %. Nakon odbitka 36.000 CZK godišnjih troškova, jednog praznog
          mjeseca u tri godine i poreza od 22.608 CZK ostaje 128.059 CZK.<br />
          Neto prinos <strong>2,9 %</strong> — i dalje se može isplatiti, ali to je drukčiji broj
          od 4,6 % s kojim si u to ušao.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Čim stan kupiš, upiši ga u Housio zajedno s kupovnom cijenom i cijenom obnove. Zvuči
          kao detalj, ali to su upravo podaci koje ćeš trebati za amortizaciju
          i jednom pri prodaji — a za pet godina ih više nigdje nećeš naći.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7. listopada 2026." zdroje={META.zdroje} />
    </>
  )
}
