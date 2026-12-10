import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'rozkaz-k-vyklizeni',
  nadpis: 'Nalog za iseljenje u Češkoj: bivši najmoprimac van iz stana za tjedne, ne za godinu',
  perex: 'Od 2026. sud može naložiti iseljenje iz stana bez ročišta. Kada je to moguće, kakav poziv poslati 14 dana unaprijed, što priložiti prijedlogu i što se događa kad najmoprimac podnese prigovor.',
  tema: 'problemy',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-to-je', nadpis: 'Što je nalog za iseljenje' },
    { id: 'kdy', nadpis: 'Kada ga možeš upotrijebiti, a kada ne' },
    { id: 'vyzva', nadpis: 'Korak 1: poziv na iseljenje' },
    { id: 'navrh', nadpis: 'Korak 2: prijedlog sudu' },
    { id: 'lhuta', nadpis: 'Korak 3: 15 dana za najmoprimca' },
    { id: 'odpor', nadpis: 'Kad najmoprimac podnese prigovor' },
    { id: 'chyby', nadpis: 'Pogreške zbog kojih neće uspjeti' },
  ],
  faq: [
    {
      otazka: 'Od kada vrijedi nalog za iseljenje?',
      odpoved: 'Od 1. siječnja 2026., kada ga je u Zakon o parničnom postupku uvela novela. Sud ga izdaje bez ročišta, samo na temelju isprava koje priložiš prijedlogu.',
    },
    {
      otazka: 'Koliko dana unaprijed moram poslati poziv na iseljenje?',
      odpoved: 'Pisani poziv moraš najmoprimcu poslati najmanje 14 dana prije podnošenja prijedloga sudu, na adresu za dostavu ili posljednju poznatu adresu. Bez njega sud neće izdati nalog.',
    },
    {
      otazka: 'Što ako najmoprimac podnese prigovor?',
      odpoved: 'Prigovorom se nalog u cijelosti ukida i sud predmet raspravlja uobičajeno, s usmenim ročištem. Najmoprimac prigovor ne mora ničim obrazložiti. Postupak se time produljuje, ali sud ima rok od šest mjeseci od pokretanja za odluku.',
    },
    {
      otazka: 'Mogu li upotrijebiti nalog za iseljenje ako je najmoprimac pred sudom osporio otkaz?',
      odpoved: 'Ne. Dok traje postupak preispitivanja opravdanosti otkaza, sud neće izdati nalog jer je prestanak najma sporan. Moraš pričekati ishod ili podnijeti uobičajenu tužbu za iseljenje.',
    },
    {
      otazka: 'Mogu li nalogom naplatiti i dugovanu najamninu?',
      odpoved: 'Ne, nalog rješava samo iseljenje iz stana. Dugovanu najamninu i naknadu za korištenje stana bez pravne osnove naplaćuješ zasebno, obično tužbom za isplatu s platnim nalogom (platební rozkaz).',
    },
  ],
  zdroje: [
    'Zakon br. 99/1963 Zb., Zakon o parničnom postupku (občanský soudní řád), u verziji na snazi od 1. 1. 2026.',
    '§ 2286 i dalje Građanskog zakonika',
  ],
}

export default function RozkazKVyklizeni() {
  return (
    <>
      <Perex>
        Najam je prestao, otkazni rok je istekao, a najmoprimac i dalje živi u stanu. Prije te je čekala tužba,
        ročište, žalba i godina čekanja, tijekom koje si plaćao kredit i pričuvu (fond oprav) za stan
        u koji nisi mogao ući. Od siječnja 2026. postoji prečac: nalog za iseljenje (rozkaz k vyklizení).
      </Perex>

      <Shrnuti>
        <li>Nalog za iseljenje sud izdaje bez ročišta kad je najam dokazivo prestao.</li>
        <li>Najmanje 14 dana prije prijedloga moraš najmoprimcu poslati pisani poziv na iseljenje.</li>
        <li>Najmoprimac ima 15 dana od dostave: iseliti se ili podnijeti prigovor.</li>
        <li>Bez prigovora nalog postaje ovršna isprava. S prigovorom ide se na uobičajeno ročište.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">Što je nalog za iseljenje</H2>
      <P>
        To je inačica platnog naloga, samo što umjesto novca nalaže napuštanje stana. Sud ga izdaje samo
        na temelju isprava koje priložiš, bez usmenog ročišta i bez izvođenja dokaza. Nalog se
        dostavlja najmoprimcu osobno i daje mu izbor: u roku od 15 dana iseliti se ili
        u istom roku podnijeti prigovor (odpor).
      </P>
      <Tabulka
        hlavicka={['', 'Uobičajena tužba za iseljenje', 'Nalog za iseljenje']}
        radky={[
          ['Ročište pred sudom', 'da, često više njih', 'ne'],
          ['Izvođenje dokaza', 'svjedoci, isprave, saslušanja', 'samo priložene isprave'],
          ['Uobičajeno vrijeme do pravomoćne odluke', 'mjeseci do godinu dana', 'tjedni, ako ne stigne prigovor'],
          ['Što mora prethoditi', 'poziv zbog troškova postupka', 'pisani poziv najmanje 14 dana unaprijed'],
        ]}
      />

      <H2 id="kdy">Kada ga možeš upotrijebiti, a kada ne</H2>
      <P>Nalog je samo za situaciju kad je <strong>najam već valjano prestao</strong>, a bivši najmoprimac ipak ostaje:</P>
      <Seznam>
        <Polozka>isteklo je razdoblje na koje je ugovor sklopljen, a ti si najmoprimca pozvao da ode,</Polozka>
        <Polozka>istekao je otkazni rok nakon tvog otkaza,</Polozka>
        <Polozka>istekao je rok nakon otkaza bez otkaznog roka zbog teške povrede, primjerice duga za tri mjeseca,</Polozka>
        <Polozka>najam je prestao sporazumno, a najmoprimac se nije iselio u dogovorenom roku.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Sud nalog <strong>neće izdati</strong> kad je prestanak najma sporan. Obično kad je najmoprimac
          pred sudom osporio opravdanost otkaza ili kad iz isprava nije jasno da je najam doista
          prestao. Zato sve ovisi o besprijekornom otkazu. Što mora sadržavati, objašnjavam u članku
          o <OdkazClanek slug="vypoved-z-najmu">otkazu najma</OdkazClanek>.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Oprez kod ugovora na određeno vrijeme. Kad razdoblje istekne, a najmoprimac nastavi živjeti u stanu tri mjeseca,
          a da ga nisi pozvao da ode, najam se sam obnavlja. Tada nemaš nikakav prestali najam
          i nalog nećeš dobiti.
        </p>
      </Ramecek>

      <H2 id="vyzva">Korak 1: poziv na iseljenje</H2>
      <P>
        Najmanje <strong>14 dana prije podnošenja prijedloga</strong> pošalji bivšem najmoprimcu pisani
        poziv da isprazni stan. Bez njega sud neće izdati nalog.
      </P>
      <Seznam>
        <Polozka>Pošalji ga na <strong>adresu za dostavu</strong> koju ti je najmoprimac priopćio ili na posljednju poznatu adresu.</Polozka>
        <Polozka>Preporučeno s povratnicom ili putem podatkovnog sandučića (datová schránka). Trebaš dokaz o slanju i datum.</Polozka>
        <Polozka>Navedi stan, razlog i datum prestanka najma, rok za iseljenje i predaju ključeva.</Polozka>
        <Polozka>Dodaj upozorenje da ćeš u suprotnom podnijeti prijedlog za izdavanje naloga za iseljenje.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          <em>„Najam stana br. 12 u zgradi Dlouhá 8, Ostrava, prestao je dana 31. 1. 2027. istekom
          otkaznog roka. Pozivam Vas da stan ispraznite i predate mi ključeve najkasnije do
          15. 2. 2027. Ako to ne učinite, podnijet ću sudu prijedlog za izdavanje naloga za iseljenje.”</em>
        </p>
      </Ramecek>

      <H2 id="navrh">Korak 2: prijedlog sudu</H2>
      <P>
        Prijedlog podnosiš <strong>općinskom sudu (okresní soud) prema mjestu stana</strong>. Budući da sud odlučuje
        samo na temelju isprava, ništa ne smije nedostajati:
      </P>
      <Seznam cislovany>
        <Polozka><strong>Ugovor o najmu</strong> uključujući dodatke.</Polozka>
        <Polozka><strong>Dokaz o prestanku najma:</strong> otkaz s povratnicom, sporazum o prestanku ili ugovor na određeno vrijeme s pozivom da ode.</Polozka>
        <Polozka><strong>Poziv na iseljenje</strong> s dokazom da je poslan najmanje 14 dana prije prijedloga.</Polozka>
        <Polozka><strong>Izvadak iz katastra nekretnina (katastr nemovitostí)</strong> koji dokazuje da si vlasnik.</Polozka>
      </Seznam>
      <P>
        Sud može izdati nalog i kad ga u tužbi za iseljenje izričito ne tražiš, ako
        isprave dostaju. Ipak se isplati to napisati u prijedlogu.
      </P>

      <H2 id="lhuta">Korak 3: 15 dana za najmoprimca</H2>
      <P>
        Nalog se dostavlja osobno. Od dostave bivši najmoprimac ima 15 dana da stan
        isprazni ili podnese prigovor.
      </P>
      <Seznam>
        <Polozka>
          <strong>Iseli se:</strong> preuzmi stan uz zapisnik o primopredaji i fotografije. Predložak
          naći ćeš u članku o <OdkazClanek slug="predavaci-protokol">zapisniku o primopredaji</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Ne reagira:</strong> nalog postaje pravomoćan i ovršna je isprava. Podnosiš prijedlog
          za ovrhu iseljenjem i stan isprazni sudski ovršitelj (soudní exekutor).
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Ni s pravomoćnim nalogom u ruci ne prazni stan sam. Promjena brava ili iznošenje stvari
          nedopuštena je samopomoć. Iseljenje provodi ovršitelj.
        </p>
      </Ramecek>

      <H2 id="odpor">Kad najmoprimac podnese prigovor</H2>
      <P>
        Prigovor ne mora biti obrazložen i nalog time u cijelosti pada. Sud zatim predmet raspravlja na uobičajen
        način s usmenim ročištem. Novela je ipak ubrzala i to: odluka o meritumu treba
        stići u roku od šest mjeseci od pokretanja postupka, a odgoda na zahtjev stranaka moguća je samo jednom.
      </P>
      <P>
        Nisi ništa izgubio. Isprave koje si priložio poslužit će i u redovnom postupku. Zato se
        isplati pažljivo pripremiti prijedlog od početka.
      </P>

      <H2 id="chyby">Pogreške zbog kojih neće uspjeti</H2>
      <Seznam>
        <Polozka>poziv je poslan kasnije od 14 dana prije prijedloga ili se ne može dokazati kada je poslan,</Polozka>
        <Polozka>otkaz ne sadrži pouku o pravu na podnošenje prigovora, pa najam zato nije prestao,</Polozka>
        <Polozka>kod najma na određeno vrijeme nedostaje poziv da ode i najam se obnovio,</Polozka>
        <Polozka>nedostaje izvadak iz katastra ili dodatak kojim su se mijenjale ugovorne strane,</Polozka>
        <Polozka>najmoprimac je već pred sudom osporio otkaz.</Polozka>
      </Seznam>
      <P>
        Dugovanu najamninu nalog ne rješava. Kako postupati s dugom od prve opomene, pročitaj u članku
        o <OdkazClanek slug="neplatici-najemnik">najmoprimcu koji ne plaća</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          Za prijedlog trebaš ugovor, otkaz i pregled duga na jednom mjestu. U Housiu uz svaki
          stan imaš ugovor, dokumente i uplate mjesec po mjesec, pa podloge za sud ne tražiš
          po e-mailovima, nego ih preuzmeš na jednom mjestu.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. prosinca 2026." zdroje={META.zdroje} />
    </>
  )
}
