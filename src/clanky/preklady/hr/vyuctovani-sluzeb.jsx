import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vyuctovani-sluzeb',
  nadpis: 'Obračun usluga u Češkoj: rokovi, podloge i kazna od 50 CZK po danu',
  perex: 'Do kada obračun mora biti dostavljen, što u njemu mora pisati, koliko dugo najmoprimac ima za prigovore i koliko te stoji kašnjenje. Prema Zakonu br. 67/2013 Zb., s izračunatim primjerom.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 9,
  sekce: [
    { id: 'co', nadpis: 'Što se obračunava, a što ne' },
    { id: 'lhuty', nadpis: 'Četiri roka koja moraš znati' },
    { id: 'jak', nadpis: 'Kako sastaviti obračun korak po korak' },
    { id: 'obsah', nadpis: 'Što obračun mora sadržavati' },
    { id: 'namitky', nadpis: 'Prigovori i uvid u podloge' },
    { id: 'pokuta', nadpis: 'Kazna od 50 CZK za svaki dan' },
    { id: 'zalohy', nadpis: 'Promjena predujmova za sljedeću godinu' },
  ],
  faq: [
    {
      otazka: 'Što ako obračun ne stignem napraviti u četiri mjeseca?',
      odpoved: 'Obveza time ne prestaje — obračun moraš napraviti i sa zakašnjenjem. Najmoprimac ipak stječe pravo na kaznu od 50 CZK za svaki započeti dan kašnjenja, ako u ugovoru niste dogovorili drugi iznos. Može je prebiti s nedoplatom.',
    },
    {
      otazka: 'Moram li najmoprimcu pokazivati račune dobavljača?',
      odpoved: 'Da, ako to pisano zatraži u roku od 30 dana od dostave obračuna. Moraš dokazati troškove pojedinih usluga, način raspodjele i utvrđivanje predujmova te omogućiti izradu kopija. Za zahtjev imaš 30 dana.',
    },
    {
      otazka: 'Što ako najmoprimac ne plati nedoplatu?',
      odpoved: 'Nedoplata dospijeva u roku dogovorenom u obračunu, najkasnije u roku od četiri mjeseca od njegove dostave. Nakon toga to je dug kao i svaki drugi — možeš ga prebiti s jamčevinom (jistota) i naplatiti. Dug za usluge uz to se uzima u obzir pri ocjeni krši li najmoprimac obveze na osobito težak način.',
    },
    {
      otazka: 'Mogu li povisiti predujmove bez suglasnosti najmoprimca?',
      odpoved: 'Da, pri promjeni cijene usluge, potrošnje ili broja osoba. Promjenu moraš pisano najaviti i obrazložiti — obično posljednjim obračunom. Dodatak ugovoru nije potreban ako ugovor dopušta utvrđivanje predujmova.',
    },
    {
      otazka: 'Može li se dogovoriti paušalno plaćanje umjesto obračuna?',
      odpoved: 'Zakon dopušta paušalno plaćanje usluga, ali samo pisanim sporazumom i uz ograničenja — osobito kod grijanja i tople vode, koji se u pravilu moraju raspodijeliti prema mjernim uređajima. Prije nego što pristaneš na paušal, daj provjeriti uvjete; pogrešno ugovoren paušal neće te osloboditi obveze obračuna.',
    },
  ],
  zdroje: ['Zakon br. 67/2013 Zb., § 6 do § 13'],
}

export default function VyuctovaniSluzeb() {
  return (
    <>
      <Perex>
        Obračun usluga (vyúčtování služeb) ima fiksne rokove, a za njihovo propuštanje prijeti kazna za svaki dan kašnjenja.
        Pravila ćeš naći u <Zakon>Zakonu br. 67/2013 Zb.</Zakon> Sporovi oko obračuna među
        najčešćima su koji nastaju između najmodavca i najmoprimca — i gotovo uvijek se radi o tome
        da nedostaju podloge ili da je propušten rok.
      </Perex>

      <Shrnuti>
        <li>Obračun moraš dostaviti u roku od 4 mjeseca od kraja obračunskog razdoblja.</li>
        <li>Najmoprimac ima 30 dana za prigovore i za zahtjev za podlogama; ti za oboje imaš 30 dana.</li>
        <li>Preplata i nedoplata podmiruju se u roku od 4 mjeseca od dostave obračuna.</li>
        <li>Za kašnjenje nastaje pravo na 50 CZK za svaki započeti dan.</li>
        <li>Najamnina se ne obračunava — samo predujmovi za usluge.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">Što se obračunava, a što ne</H2>
      <P>
        Uslugama se smatraju davanja povezana s korištenjem stana — isporuka grijanja i tople vode, hladna
        voda, odvodnja otpadnih voda, rasvjeta i čišćenje zajedničkih prostorija, odvoz otpada, rad
        dizala, dimnjaci te eventualno druge oko kojih se dogovorite.
      </P>
      <Tabulka
        hlavicka={['Obračunava se', 'Ne obračunava se']}
        radky={[
          ['Predujmovi za grijanje i toplu vodu', 'Najamnina — to je fiksni iznos'],
          ['Predujmovi za hladnu vodu i odvodnju', 'Jamčevina (jistota, kauce) — ona se vraća zasebno'],
          ['Čišćenje, dizalo, rasvjeta zajedničkih prostorija', 'Energija ugovorena izravno na najmoprimca'],
          ['Odvoz otpada', 'Pričuva (fond oprav), ako se radi o tvom trošku kao vlasnika'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Ono što u ugovoru nije ugovoreno kao usluga ne možeš najmoprimcu naplatiti ni u obračunu.
          Zato popis usluga ide izravno u <OdkazClanek slug="najemni-smlouva">ugovor o najmu</OdkazClanek>,
          a ne tek u obračun.
        </p>
      </Ramecek>

      <H2 id="lhuty">Četiri roka koja moraš znati</H2>
      <Tabulka
        hlavicka={['Rok', 'Što se mora stići', 'Od čega teče']}
        radky={[
          ['4 mjeseca', 'dostaviti obračun najmoprimcu', 'od kraja obračunskog razdoblja'],
          ['30 dana', 'najmoprimac može zatražiti podloge i podnijeti prigovore', 'od dostave obračuna'],
          ['30 dana', 'ti moraš predočiti podloge i riješiti prigovore', 'od dostave zahtjeva ili prigovora'],
          ['4 mjeseca', 'podmiriti preplatu ili nedoplatu', 'od dostave obračuna'],
        ]}
      />
      <P>
        Kad je obračunsko razdoblje kalendarska godina, to znači: obračun za 2026. mora biti
        kod najmoprimca najkasnije <strong>do kraja travnja 2027.</strong>, a novac se podmiruje
        najkasnije do kraja kolovoza 2027.
      </P>
      <Ramecek druh="pozor">
        <p>
          Rok se računa od <strong>dostave</strong>, a ne od slanja. Pošalji obračun tako da
          dostavu možeš dokazati — preporučeno, putem podatkovnog sandučića (datová schránka) ili uz potpis. Kad najmoprimac
          tvrdi da ništa nije dobio, teret dokazivanja snosi onaj tko je trebao dostaviti.
        </p>
      </Ramecek>

      <H2 id="jak">Kako sastaviti obračun korak po korak</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Skupi račune</strong> dobavljača za cijelo razdoblje i obračun zajednice
          vlasnika (společenství vlastníků) ili zadruge (družstvo), ako je stan u takvoj zgradi.
        </Polozka>
        <Polozka>
          <strong>Raspodijeli troškove.</strong> Što se mjeri, raspodijeli prema mjernim uređajima. Što se ne mjeri,
          prema dogovorenom ključu — najčešće prema broju osoba ili podnoj površini. Za grijanje i zajednički
          pripremljenu toplu vodu zakon ima vlastita pravila za omjer osnovnog i potrošnog dijela.
        </Polozka>
        <Polozka>
          <strong>Oduzmi plaćene predujmove</strong> za to razdoblje. Pazi: one koje je najmoprimac
          <em> stvarno platio</em>, a ne one koje je trebao platiti.
        </Polozka>
        <Polozka>
          <strong>Iskaži preplatu ili nedoplatu</strong> i napiši do kada i kako će se podmiriti.
        </Polozka>
        <Polozka>
          <strong>Dostavi ga dokazivo</strong> i zabilježi datum dostave — od njega teku
          svi daljnji rokovi.
        </Polozka>
      </Seznam>

      <H2 id="obsah">Što obračun mora sadržavati</H2>
      <Seznam>
        <Polozka>oznaku stana, najmoprimca i obračunskog razdoblja,</Polozka>
        <Polozka>za svaku uslugu stvarni iznos troška i način njegove raspodjele,</Polozka>
        <Polozka>potrošnju prema mjernim uređajima ondje gdje se prema njima raspodjeljuje,</Polozka>
        <Polozka>zbroj predujmova koje je najmoprimac platio za razdoblje,</Polozka>
        <Polozka>konačnu preplatu ili nedoplatu,</Polozka>
        <Polozka>rok i način podmirenja.</Polozka>
      </Seznam>
      <P>
        Jedan zbirni iznos „usluge 55.600 CZK” nije obračun. Mora se vidjeti koliko je stajalo grijanje,
        koliko voda i prema čemu se to raspodijelilo.
      </P>

      <Ramecek druh="priklad">
        <p>
          Predujmovi 4.000 CZK mjesečno, dakle 48.000 CZK godišnje. Stvarni troškovi 55.600 CZK:
          grijanje 31.000, hladna voda 9.800, topla voda 8.300, zajedničke prostorije i otpad 6.500.
        </p>
        <p>
          Nedoplata iznosi <strong>7.600 CZK</strong>. Obračun dostaviš 20. travnja, podmirenje je dakle
          najkasnije 20. kolovoza. Ujedno je to signal da predujam podigneš otprilike na
          <strong> 4.650 CZK</strong>, da se sljedeće godine ne ponovi.
        </p>
      </Ramecek>

      <H2 id="namitky">Prigovori i uvid u podloge</H2>
      <P>
        U roku od 30 dana od dostave obračuna najmoprimac te može pisano zamoliti da dokažeš troškove
        pojedinih usluga, način njihove raspodjele, način utvrđivanja predujmova i provedbu
        obračuna — i da mu omogućiš izradu kopija podloga. Tom zahtjevu moraš udovoljiti
        u roku od 30 dana od njegove dostave.
      </P>
      <P>
        Prigovore na način i sadržaj obračuna najmoprimac također podnosi u roku od 30 dana od dostave
        obračuna, odnosno od predočenja podloga. <strong>Ako ih u tom roku ne podnese, smatra se da
        je suglasan s obračunom.</strong> Pravodobno podnesene prigovore moraš riješiti u roku od 30 dana.
      </P>

      <H2 id="pokuta">Kazna od 50 CZK za svaki dan</H2>
      <P>
        Kad ne ispuniš zakonsku obvezu — obično ne dostaviš obračun na vrijeme ili ne predočiš
        podloge — druga strana stječe pravo na kaznu od <strong>50 CZK za svaki započeti dan
        kašnjenja</strong>, osim ako ste u ugovoru dogovorili drugi iznos.
      </P>
      <Ramecek druh="priklad">
        <p>
          Obračun je trebao biti dostavljen 30. travnja, a poslao si ga 31. srpnja. To su 92 dana
          kašnjenja, dakle <strong>4.600 CZK</strong>. Najmoprimac ih može prebiti s nedoplatom
          od 7.600 CZK — platit će ti dakle samo 3.000 CZK.
        </p>
      </Ramecek>
      <P>
        Kazna djeluje u oba smjera: jednako je plaća i najmoprimac kad ne prijavi promjenu broja osoba
        ili ne predoči ono što treba.
      </P>

      <H2 id="zalohy">Promjena predujmova za sljedeću godinu</H2>
      <P>
        Obračun je najbolji trenutak da predujmove uskladiš sa stvarnošću. Predujmove možeš promijeniti pri promjeni cijene
        usluge, potrošnje ili broja osoba u stanu. Promjenu pisano najavi i obrazloži — dovoljno je pozvati se
        na posljednji obračun. Novi iznos upiši
        u <OdkazClanek slug="evidencni-list">evidencijski list</OdkazClanek>, ako se ugovor na njega
        poziva; tada ne trebaš dodatak. Kako izračunati novi predujam, piše u članku
        o <OdkazClanek slug="zalohy-na-sluzby">predujmovima za usluge</OdkazClanek>.
      </P>
      <P>
        Najamnina je druga stvar i mijenja se vlastitim postupkom — vidi
        članak <OdkazClanek slug="zvyseni-najmu">o povišenju najamnine</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio uz svaki stan vodi predujmove i stvarno primljene uplate po mjesecima, pa podloga
          za obračun nastaje usput umjesto jednog travanjskog poslijepodneva. Razliku između rasporeda plaćanja
          i plaćenog vidiš za svaki mjesec, a kad predujam dugoročno nije dovoljan, primijetit ćeš to
          prije nego na kraju godine.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          Ne želiš to računati ručno? Upotrijebi <OdkazKalkulacka slug="vyuctovani-sluzeb">kalkulator obračuna usluga</OdkazKalkulacka> —
          računa izravno u pregledniku, ništa se nikamo ne šalje.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1. listopada 2026." zdroje={META.zdroje} />
    </>
  )
}
