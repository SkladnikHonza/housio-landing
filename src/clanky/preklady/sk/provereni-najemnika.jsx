import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'provereni-najemnika',
  nadpis: 'Ako preveriť nájomcu v Česku pred podpisom — a čo si pritom nesmieš dovoliť',
  perex: 'Čo si môžeš overiť zadarmo, čo smieš chcieť doložiť, prečo nesmieš kopírovať občiansky preukaz bez súhlasu a ako vyzerá slušné preverenie, ktoré neodradí tých dobrých.',
  tema: 'smlouva',
  datum: '2026-10-05',
  upraveno: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'proc', nadpis: 'Prečo to robiť, aj keď sa ti človek zdá v poriadku' },
    { id: 'zdarma', nadpis: 'Čo si overíš zadarmo za desať minút' },
    { id: 'doklady', nadpis: 'Čo smieš chcieť doložiť' },
    { id: 'obcanka', nadpis: 'Občiansky preukaz: pozrieť áno, kopírovať bez súhlasu nie' },
    { id: 'gdpr', nadpis: 'Čo s údajmi tých, ktorých nevyberieš' },
    { id: 'signaly', nadpis: 'Varovné signály z obhliadky' },
    { id: 'postup', nadpis: 'Postup, ktorý neodradí slušných záujemcov' },
  ],
  faq: [
    {
      otazka: 'Môžem od záujemcu chcieť potvrdenie o príjme?',
      odpoved: 'Áno, doloženie príjmu je legitímna požiadavka — potrebuješ vedieť, či na nájomné dosiahne. Nemôžeš ho však vymáhať od človeka, s ktorým už zmluvu máš, a potvrdenie si nesmieš nechávať dlhšie, ako je potrebné.',
    },
    {
      otazka: 'Smiem si okopírovať občiansky preukaz?',
      odpoved: 'Len s preukázateľným súhlasom držiteľa. Český zákon o občianskych preukazoch kopírovanie bez súhlasu zakazuje. Výnimku majú napríklad realitní sprostredkovatelia podľa predpisov proti praniu špinavých peňazí — bežný prenajímateľ ju nemá.',
    },
    {
      otazka: 'Kde zistím, či záujemca nie je v exekúcii?',
      odpoved: 'Insolvenčný register (insolvenční rejstřík) je verejný a zadarmo. Centrálna evidencia exekúcií (Centrální evidence exekucí) je platená a dopyt na konkrétnu osobu stojí jednotky korún. Oboje ti však ukáže len to, čo už je v systéme.',
    },
    {
      otazka: 'Môžem odmietnuť záujemcu bez udania dôvodu?',
      odpoved: 'Vybrať si nájomcu môžeš. Nesmieš však niekoho odmietnuť z dôvodu, ktorý zakazuje antidiskriminačný zákon — teda pre rasu, etnický pôvod, pohlavie, vek, zdravotné postihnutie, náboženstvo alebo sexuálnu orientáciu.',
    },
    {
      otazka: 'Oplatí sa vyžadovať ručiteľa?',
      odpoved: 'Pri mladých záujemcoch bez histórie príjmov to býva rozumnejšie než vyššia zábezpeka, ktorú zákon aj tak obmedzuje na trojnásobok nájomného. Ručiteľské vyhlásenie musí byť písomné a ručiteľ musí vedieť, na čo sa zaväzuje.',
    },
  ],
  zdroje: ['zákon č. 328/1999 Sb., o občianskych preukazoch (český)', 'nariadenie GDPR', 'zákon č. 198/2009 Sb., antidiskriminačný zákon (český)'],
}

export default function ProvereniNajemnika() {
  return (
    <>
      <Perex>
        Najlacnejší spôsob, ako sa vyhnúť <OdkazClanek slug="neplatici-najemnik">neplatiacemu
        nájomcovi</OdkazClanek>, je nepodpísať s ním zmluvu. Preverenie pritom nie je detektívna
        práca — väčšinu si overíš zadarmo za desať minút. Len treba vedieť, kde je hranica,
        za ktorou sa z opatrného prenajímateľa stáva ten, kto porušuje právo.
      </Perex>

      <Shrnuti>
        <li>Insolvenčný register je verejný a zadarmo, evidencia exekúcií stojí pár korún.</li>
        <li>Doloženie príjmu chcieť smieš, kopírovať občiansky preukaz bez súhlasu nie.</li>
        <li>Údaje neúspešných záujemcov zmaž, hneď ako je byt prenajatý.</li>
        <li>Vybrať si môžeš, diskriminovať nie.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="proc">Prečo to robiť, aj keď sa ti človek zdá v poriadku</H2>
      <P>
        Od prvej nezaplatenej platby po vypratanie uplynú aj s novým príkazom na vypratanie (rozkaz k vyklizení) mesiace. Celý ten čas platíš fond opráv,
        energie a hypotéku, zatiaľ čo v byte býva niekto, kto ti neposiela nič. Desať minút nad
        registrami je proti tomu lacná poistka.
      </P>
      <P>
        Druhá vec je, že preverenie chráni aj tú druhú stranu. Keď záujemca vopred vie, že nájomné
        s energiami utiahne len tak-tak, ušetrí si sťahovanie a ty výpadok.
      </P>

      <H2 id="zdarma">Čo si overíš zadarmo za desať minút</H2>
      <Tabulka
        hlavicka={['Kde', 'Čo sa dozvieš', 'Koľko to stojí']}
        radky={[
          ['Insolvenčný register (justice.cz)', 'Prebiehajúce alebo skončené insolvenčné konanie', 'zadarmo'],
          ['Centrálna evidencia exekúcií (Centrální evidence exekucí)', 'Vedené exekúcie na danú osobu', 'jednotky korún za dopyt'],
          ['Kataster nehnuteľností (katastr nemovitostí)', 'Či záujemca vlastní nehnuteľnosť, ktorú uvádza', 'zadarmo (nahliadanie)'],
          ['Obchodný register (obchodní rejstřík)', 'Pri podnikateľovi firmu, funkcie a účtovné závierky', 'zadarmo'],
          ['Vyhľadávač', 'Verejne dostupné informácie, ktoré o sebe sám zverejnil', 'zadarmo'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Čistý register neznamená, že je všetko v poriadku — ukáže len to, čo sa už stihlo dostať
          do systému. Dlh u prenajímateľa spred roka v žiadnej evidencii nie je.
        </p>
      </Ramecek>

      <H2 id="doklady">Čo smieš chcieť doložiť</H2>
      <Seznam>
        <Polozka><strong>Potvrdenie o príjme</strong> od zamestnávateľa alebo daňové priznanie pri podnikateľovi. Legitímna požiadavka — potrebuješ vedieť, či na nájomné dosiahne.</Polozka>
        <Polozka><strong>Výpis z účtu</strong> s prichádzajúcou mzdou. Záujemca na ňom môže začierniť všetko ostatné; teba zaujíma len pravidelný príjem.</Polozka>
        <Polozka><strong>Referenciu od predchádzajúceho prenajímateľa</strong> — kontakt a súhlas s tým, že sa ho opýtaš.</Polozka>
        <Polozka><strong>Ručiteľa</strong> pri záujemcoch bez histórie príjmov, typicky študentoch.</Polozka>
      </Seznam>
      <P>
        Praktické pravidlo pre pomer príjmu a nájomného: celkové mesačné náklady na bývanie vrátane
        <OdkazHeslo slug="zalohy-na-sluzby"> záloh na služby</OdkazHeslo> by nemali presiahnuť
        zhruba tretinu až štyridsať percent čistého príjmu domácnosti. Nie je to zákonné pravidlo,
        len skúsenosť — nad touto hranicou stačí jedna nečakaná vlna výdavkov a nájomné ide bokom.
      </P>

      <H2 id="obcanka">Občiansky preukaz: pozrieť áno, kopírovať bez súhlasu nie</H2>
      <P>
        Do zmluvy potrebuješ meno, dátum narodenia a adresu. Tieto údaje si môžeš z dokladu odpísať
        a totožnosť si overiť pohľadom. <strong>Urobiť kópiu alebo fotografiu občianskeho preukazu
        však smieš len s preukázateľným súhlasom držiteľa</strong> — český zákon o občianskych preukazoch
        to inak zakazuje.
      </P>
      <P>
        Výnimku majú subjekty, na ktoré sa vzťahujú predpisy proti praniu špinavých peňazí, teda napríklad realitní
        sprostredkovatelia. Prenajímateľ, ktorý prenajíma vlastný byt, medzi ne nepatrí.
      </P>
      <Ramecek druh="pozor">
        <p>
          Súhlas „zaškrtnutím v e-maile“ nie je preukázateľný súhlas. A aj keby si ho mal, stále
          platí, že kópiu smieš uchovávať len dovtedy, kým ju na niečo potrebuješ — čo po
          podpise zmluvy spravidla neplatí.
        </p>
      </Ramecek>

      <H2 id="gdpr">Čo s údajmi tých, ktorých nevyberieš</H2>
      <P>
        Hneď ako zbieraš mená, telefóny, príjmy a referencie, spracúvaš osobné údaje a si ich
        prevádzkovateľom. Pri vybranom nájomcovi máš právny základ v zmluve. Pri neúspešných záujemcoch však
        žiadny dôvod držať ich papiere ďalej nemáš.
      </P>
      <Seznam>
        <Polozka>Po prenajatí bytu <strong>zmaž</strong> životopisy, potvrdenia o príjme a fotky dokladov neúspešných záujemcov.</Polozka>
        <Polozka>Nechaj si nanajvýš meno a kontakt, a to len ak ti záujemca povedal, že ho môžeš osloviť nabudúce.</Polozka>
        <Polozka>Nezdieľaj údaje záujemcov s nikým ďalším — ani v realitnej skupine na sociálnej sieti.</Polozka>
      </Seznam>
      <P>
        Podrobnejšie to rozoberám v článku <OdkazClanek slug="gdpr-pronajimatel">GDPR pre prenajímateľov</OdkazClanek>.
      </P>

      <H2 id="signaly">Varovné signály z obhliadky</H2>
      <Seznam>
        <Polozka><strong>Zhon.</strong> „Potrebujem sa nasťahovať zajtra a platím v hotovosti na pol roka dopredu“ je klasika, ktorá končí zle.</Polozka>
        <Polozka><strong>Odmietnutie akéhokoľvek dokladu</strong> bez vysvetlenia. Doložiť príjem nie je urážka.</Polozka>
        <Polozka><strong>Nezrovnalosti v príbehu</strong> — iné zamestnanie v e-maile a iné na obhliadke.</Polozka>
        <Polozka><strong>Vyhýbavá odpoveď na to, koľko ľudí bude v byte bývať.</strong> Počet osôb ovplyvňuje zálohy aj opotrebenie.</Polozka>
        <Polozka><strong>Tlak na zmluvu bez odovzdávacieho protokolu</strong> alebo na „papier až potom“.</Polozka>
      </Seznam>
      <P>
        Žiadny z nich sám osebe neznamená problém. Dva a viac dohromady už stoja za spozornenie.
      </P>

      <H2 id="postup">Postup, ktorý neodradí slušných záujemcov</H2>
      <Seznam cislovany>
        <Polozka><strong>V inzeráte napíš, čo budeš chcieť.</strong> Kto s tým má problém, nepríde — a ušetrí čas obom.</Polozka>
        <Polozka><strong>Na obhliadke sa pýtaj na praktické veci</strong>: kto bude v byte bývať, odkedy, na ako dlho, kde pracuje.</Polozka>
        <Polozka><strong>Po obhliadke preveri registre</strong> pri záujemcovi, s ktorým chceš pokračovať. Nie pri všetkých — nemáš na to dôvod.</Polozka>
        <Polozka><strong>Vyžiadaj si doklady až vo chvíli, keď si rozhodnutý.</strong> Nezbieraj dokumenty od desiatich ľudí.</Polozka>
        <Polozka><strong>Urob <OdkazClanek slug="predavaci-protokol">odovzdávací protokol</OdkazClanek></strong> a zmluvu podľa <OdkazClanek slug="najemni-smlouva">kontrolného zoznamu</OdkazClanek>.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Vybrať si nájomcu môžeš slobodne. Nesmieš však niekoho odmietnuť pre rasu, etnický
          pôvod, pohlavie, vek, zdravotné postihnutie, náboženstvo alebo sexuálnu orientáciu —
          to zakazuje antidiskriminačný zákon.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Hneď ako nájomca podpíše, máš v Housiu na jednom mieste jeho kontakt, zmluvu, zábezpeku
          aj predpis platieb — a od prvého mesiaca vidíš, či platí načas. Práve tá pravidelná
          kontrola, nie preverenie pred podpisom, odhalí problém najskôr.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
