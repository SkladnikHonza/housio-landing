import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vynos-z-pronajmu',
  nadpis: 'Prinos od najma stana u Češkoj: kako ga izračunati da ne laže',
  perex: 'Bruto prinos reći će ti da stan zarađuje pet posto. Nakon odbitka onoga što se stvarno plaća često ostane polovica. Kako računati neto prinos, što spada u troškove i zašto je prinos na kapital drukčiji broj od prinosa na cijenu stana.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 9,
  sekce: [
    { id: 'hruby', nadpis: 'Bruto prinos i zašto sam po sebi nije dovoljan' },
    { id: 'cisty', nadpis: 'Neto prinos: što se mora odbiti' },
    { id: 'kapital', nadpis: 'Prinos na vlastiti kapital' },
    { id: 'neobsazenost', nadpis: 'Računaj s time da će stan povremeno biti prazan' },
    { id: 'zhodnoceni', nadpis: 'Rast cijene nije prinos dok ne prodaš' },
    { id: 'srovnani', nadpis: 'S čime uspoređivati prinos' },
  ],
  faq: [
    {
      otazka: 'Koji je prinos kod stana dobar?',
      odpoved: 'Univerzalni broj ne postoji, a tko ga tvrdi, taj prodaje. Smislena usporedba je s nerizičnom alternativom: ako ti štedni račun ili državna obveznica donose slično kao neto prinos stana, za rizik i rad ne dobivaš ništa više. Razlika između njih je ono što ti najam plaća za brigu.',
    },
    {
      otazka: 'Trebam li u prinos uračunati ratu stambenog kredita?',
      odpoved: 'U neto prinos na cijenu nekretnine ne — on mjeri nekretninu, a ne način financiranja. U prinos na vlastiti kapital da, ali samo kamatni dio; otplata glavnice nije trošak, nego samo prijenos novca s računa u imovinu.',
    },
    {
      otazka: 'Spada li u troškove i amortizacija?',
      odpoved: 'U porezni izračun da, u novčani ne. Amortizacija smanjuje porez, ali s računa ti ne ode nikakav novac. Za procjenu isplati li se stan računaj prije svega s novcem; amortizaciju potom dodaj kao poreznu uštedu.',
    },
    {
      otazka: 'Kako računati prinos kad stan tek kupujem?',
      odpoved: 'U nabavnu cijenu uračunaj i sporedne troškove — pristojbu za upis u katastar, procjenu, pravne usluge, proviziju, a prije svega troškove dovođenja stana u stanje za iznajmljivanje. Bez njih prinos ispadne optimističniji za cijeli postotni bod.',
    },
    {
      otazka: 'Ima li smisla računati prinos kod stana koji posjedujem već godinama?',
      odpoved: 'Da, ali ne od izvorne kupovne cijene. Računaj od današnje tržišne vrijednosti: to je iznos koji u stanu stvarno držiš. Stan kupljen prije deset godina može pokazivati lijep prinos na tadašnju cijenu i ništa posebno na današnju — a upravo taj drugi broj odlučuje isplati li se ga držati dalje.',
    },
  ],
  zdroje: ['Vlastiti izračun; korištene stope i rokovi temelje se na češkim poreznim propisima važećim na datum ažuriranja.'],
}

export default function VynosZPronajmu() {
  return (
    <>
      <Perex>
        „Taj stan donosi šest posto.“ Gotovo je uvijek riječ o bruto prinosu, dakle godišnjoj najamnini
        podijeljenoj cijenom. Brojke koje od njega ostanu nakon poreza, osiguranja, pričuve i jednog praznog
        mjeseca izgledaju potpuno drukčije.
      </Perex>

      <Shrnuti>
        <li>Bruto prinos = godišnja najamnina ÷ nabavna cijena uključujući sporedne troškove.</li>
        <li>Neto prinos odbija sve što ti ode s računa.</li>
        <li>Nepopunjenost nije peh, nego stavka u proračunu.</li>
        <li>Rast cijene nije prihod dok ne prodaš.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="hruby">Bruto prinos i zašto sam po sebi nije dovoljan</H2>
      <P>
        Bruto prinos najjednostavniji je broj koji o stanu možeš imati:
      </P>
      <Ramecek druh="priklad">
        <p>
          Stan za 4.500.000 CZK, najamnina 18.000 CZK mjesečno bez usluga.<br />
          Godišnja najamnina 216.000 CZK ÷ 4.500.000 CZK = <strong>4,8 % bruto prinosa</strong>.
        </p>
      </Ramecek>
      <P>
        Dvije stvari zbog kojih se taj broj najčešće napuše. Prva: u cijenu se računa samo kupovna
        cijena, a ne ono što je kupnja doista stajala. Druga: u najamninu se uračunaju i predujmovi za usluge,
        koji međutim nisu tvoj prihod — samo ih prikupljaš i na kraju godine
        <OdkazClanek slug="vyuctovani-sluzeb"> obračunavaš</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          U nabavnu cijenu spadaju i sporedni troškovi: pristojba za upis u katastar, procjena za
          banku, pravne usluge, eventualna provizija i prije svega ono što si u stan morao uložiti prije nego što se
          mogao iznajmiti. Kod starijeg stana to su često stotine tisuća i pomaknu prinos za pola postotnog boda
          i više.
        </p>
      </Ramecek>

      <H2 id="cisty">Neto prinos: što se mora odbiti</H2>
      <P>
        Neto prinos računa s onim što ti s računa stvarno ode. Popis nije dug, ali gotovo ga nitko
        nema cijelog:
      </P>
      <Tabulka
        hlavicka={['Stavka', 'Tipično godišnje', 'Napomena']}
        radky={[
          ['Porez na nekretnine', 'stotine do nekoliko tisuća', 'plaća vlasnik, stope su od 2024. povećane'],
          ['Osiguranje nekretnine', 'nekoliko tisuća', 'porezno priznat izdatak'],
          ['Uplata u pričuvu', 'tisuće do desetci tisuća', 'kod jedinice u zajednici vlasnika (SVJ), snosi je vlasnik'],
          ['Popravci i održavanje', 'teško procijeniti, odvoji rezervu', 'najpodcjenjenija stavka'],
          ['Servisni pregledi', 'stotine do tisuće', 'plin, struja, dimnjak'],
          ['Nepopunjenost', 'vidi niže', 'računaj s njom, čak i ako je ove godine nije bilo'],
          ['Porez na dohodak', '15 % od osnovice', 'nakon odbitka izdataka ili paušala'],
        ]}
      />
      <P>
        Neto prinos onda izračunaš kao <strong>(godišnja najamnina − godišnji troškovi) ÷ nabavna cijena</strong>.
        Iz gornjeg primjera: 216.000 CZK najamnine, 38.000 CZK troškova, porez 26.700 CZK od razlike —
        ostaje 151.300 CZK, dakle <strong>3,4 % neto prinosa</strong>. Od 4,8 % nestala je gotovo
        trećina.
      </P>
      <P>
        Koliko ćeš točno poreza platiti, ovisi o tome primjenjuješ li stvarne izdatke ili
        <OdkazHeslo slug="vydajovy-pausal"> paušal izdataka</OdkazHeslo>. Obje varijante jednu uz drugu
        izračunava <OdkazKalkulacka slug="dan-z-pronajmu">kalkulator poreza na najam</OdkazKalkulacka>,
        a kontekst objašnjava <OdkazClanek slug="dane-z-pronajmu">članak o porezima na najam</OdkazClanek>.
      </P>

      <H2 id="kapital">Prinos na vlastiti kapital</H2>
      <P>
        Dva različita pitanja, dva različita broja:
      </P>
      <Seznam>
        <Polozka>
          <strong>Isplati li se taj stan?</strong> → prinos na cijelu nabavnu cijenu, bez obzira na to
          kako je financiran. Mjeri nekretninu.
        </Polozka>
        <Polozka>
          <strong>Isplati li mi se u njega uložiti svoj novac?</strong> → prinos na vlastiti kapital,
          dakle na ono što si u stan uložio iz svojega. Mjeri tvoju investiciju.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Isti stan za 4.500.000 CZK, stambeni kredit 3.000.000 CZK, vlastiti novac 1.500.000 CZK.
          Kamate za godinu 135.000 CZK (4,5 %). Neto prihod nakon troškova i poreza bio je 151.300 CZK,
          nakon kamata ostaje 16.300 CZK.<br />
          Prinos na vlastiti kapital: 16.300 ÷ 1.500.000 = <strong>1,1 %</strong>.<br />
          Istodobno su ti najmoprimci tijekom godine otplatili dio glavnice — a ona ti ostaje u imovini.
        </p>
      </Ramecek>
      <P>
        To je ono što financijska poluga radi u oba smjera. Kad je kamata niža od neto prinosa
        nekretnine, kredit podiže tvoj prinos na vlastiti novac. Kad je viša, snižava ga —
        i može ga spustiti i ispod nule. Ograničenja i uvjete
        objašnjava <OdkazClanek slug="hypoteka-na-investicni-byt">članak o stambenom kreditu za investicijski stan</OdkazClanek>.
      </P>

      <H2 id="neobsazenost">Računaj s time da će stan povremeno biti prazan</H2>
      <P>
        Između dvaju najmoprimaca gotovo uvijek postoji praznina: otkazni rok, čišćenje, krečenje, oglas,
        razgledavanja, potpisivanje. Mjesec dana optimistična je procjena.
      </P>
      <P>
        Jedan prazan mjesec godišnje znači da stigne 11 najamnina umjesto 12 — dakle 8,3 % niži
        prihod. Od neto prinosa 3,4 % to u gornjem primjeru napravi 3,1 %. A to je slučaj kad se
        ništa ne pokvari.
      </P>
      <Ramecek druh="pozor">
        <p>
          Nepopunjenost ne računaj kao „ove godine se nije dogodilo, dakle nula“. Računaj je kao prosjek:
          kad ti se najmoprimci mijenjaju nakon tri godine, a zamjena traje mjesec dana, to je jedan mjesec od
          36 — dakle oko 2,8 % godišnje trajno.
        </p>
      </Ramecek>

      <H2 id="zhodnoceni">Rast cijene nije prinos dok ne prodaš</H2>
      <P>
        Stan koji si kupio za 3.000.000 CZK, a danas vrijedi 4.500.000 CZK, zaradio ti je
        1.500.000 CZK. Na papiru. Dok ne prodaš, to nije prihod — od toga se ne može živjeti niti se
        time može platiti popravak krova.
      </P>
      <P>
        Osim toga, nije sve tvoje. Ako prihod od prodaje neće biti oslobođen, oporezuješ ga —
        a tu odlučuje kada si stan stekao.
        To objašnjava <OdkazClanek slug="dan-pri-prodeji-bytu">članak o porezu pri prodaji stana</OdkazClanek>.
      </P>
      <P>
        Uračunavati rast cijene u prinos od najma znači dakle miješati dvije različite stvari. Najam je
        redoviti prihod s redovitim troškovima. Rast cijene je jednokratna i nesigurna stavka
        koja se pokaže jednom — ili možda i ne.
      </P>

      <H2 id="srovnani">S čime uspoređivati prinos</H2>
      <P>
        Broj sam po sebi ništa ne govori. Smisao dobiva tek u usporedbi — i to ne s drugim stanom, nego
        s alternativom koju imaš.
      </P>
      <Seznam>
        <Polozka>
          <strong>S nerizičnom stopom.</strong> Štedni račun ili državna obveznica ništa ne koštaju
          i ništa ti ne oduzimaju. Razlika između njih i neto prinosa stana ono je što ti najam plaća
          za rizik i rad. Kad je razlika nula, radiš to besplatno.
        </Polozka>
        <Polozka>
          <strong>S vlastitim vremenom.</strong> Najam nije pasivan prihod. Razgledavanja, obračuni,
          servisni pregledi, popravci, povremeno spor. Kad to radiš sam, to je nekoliko desetaka sati godišnje —
          a oni u tom prinosu nisu uračunati.
        </Polozka>
        <Polozka>
          <strong>Sa stanjem stana.</strong> Stan kojemu će za pet godina trebati nova kupaonica
          i prozori nema prinos koji pokazuje tablica. Ima ga niži za tu obnovu — samo još
          neplaćenu.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          U Housiu kod svakog stana vidiš prihode i izdatke za godinu jedne uz druge, a uz to i popunjenost —
          dakle upravo one brojke iz kojih se neto prinos računa. Ne moraš ih tražiti u banci
          i u mapi s računima niti moraš procjenjivati koliko je mjeseci stan bio prazan.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7. listopada 2026." zdroje={META.zdroje} />
    </>
  )
}
