import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'gdpr-pronajimatel',
  nadpis: 'GDPR pre prenajímateľa v Česku: čo smieš o nájomcovi vedieť a ako dlho',
  perex: 'Prenajímateľ je prevádzkovateľ osobných údajov, aj keď má jeden byt. Čo smieš zbierať, na akom základe, ako dlho to držať a čo urobiť, keď nájomca požiada o výmaz.',
  tema: 'provoz',
  datum: '2026-10-05',
  minut: 8,
  sekce: [
    { id: 'spravce', nadpis: 'Áno, aj ty si prevádzkovateľ osobných údajov' },
    { id: 'zaklad', nadpis: 'Na akom základe údaje spracúvaš' },
    { id: 'co', nadpis: 'Čo smieš zbierať a čo už je priveľa' },
    { id: 'jak-dlouho', nadpis: 'Ako dlho čo uchovávať' },
    { id: 'prava', nadpis: 'Práva nájomcu a čo s nimi' },
    { id: 'prakticky', nadpis: 'Čo urobiť prakticky' },
  ],
  faq: [
    {
      otazka: 'Platí GDPR aj pre prenajímateľa s jedným bytom?',
      odpoved: 'Áno. Výnimka pre čisto osobnú činnosť sa na prenájom nevzťahuje — je to ekonomická činnosť. Rozsah povinností je však úmerný tomu, koľko údajov spracúvaš; pri jednom byte ide o pár strán, nie o systém riadenia.',
    },
    {
      otazka: 'Potrebujem od nájomcu súhlas so spracúvaním údajov?',
      odpoved: 'Spravidla nie. Údaje potrebné na zmluvu spracúvaš na základe plnenia zmluvy, daňové doklady kvôli zákonnej povinnosti. Súhlas potrebuješ len na to, čo je nad rámec toho — typicky na kópiu občianskeho preukazu alebo marketing.',
    },
    {
      otazka: 'Musím mať sprostredkovateľskú zmluvu so softvérom, v ktorom vediem nájomcov?',
      odpoved: 'Ak pre teba poskytovateľ spracúva osobné údaje, áno. Seriózny poskytovateľ ti ju poskytne na požiadanie — pri Housiu je na stiahnutie na webe.',
    },
    {
      otazka: 'Čo ak nájomca požiada o výmaz svojich údajov?',
      odpoved: 'Právo na výmaz nie je absolútne. Kým trvá zmluva alebo bežia lehoty pre daňové doklady a prípadné nároky, údaje zmazať nemusíš — musíš však odpovedať a vysvetliť prečo.',
    },
    {
      otazka: 'Môžem fotiť byt s vecami nájomcu a dať to do inzerátu?',
      odpoved: 'Fotky bytu s osobnými vecami, fotografiami alebo dokumentmi nájomcu do inzerátu nepatria. Dohodni sa na fotení vopred a foť prázdny alebo uprataný byt bez osobných vecí.',
    },
  ],
  zdroje: ['nariadenie (EÚ) 2016/679 (GDPR)', 'český zákon č. 110/2019 Sb. o spracúvaní osobných údajov'],
}

export default function GdprPronajimatel() {
  return (
    <>
      <Perex>
        Len čo si zapíšeš meno, rodné číslo a telefón nájomcu, spracúvaš osobné údaje a si
        ich prevádzkovateľom (správce). Neznamená to papierovanie na týždeň — pri jednom byte ide
        o pár rozhodnutí, ktoré urobíš raz a potom sa ich držíš.
      </Perex>

      <Shrnuti>
        <li>Prenájom je ekonomická činnosť, takže výnimka pre osobné použitie neplatí.</li>
        <li>Na údaje do zmluvy súhlas nepotrebuješ — stačí plnenie zmluvy a zákonná povinnosť.</li>
        <li>Kópiu občianskeho preukazu bez súhlasu nie, a väčšinou ju ani nepotrebuješ.</li>
        <li>Údaje neúspešných záujemcov zmaž, len čo je byt prenajatý.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="spravce">Áno, aj ty si prevádzkovateľ osobných údajov</H2>
      <P>
        GDPR sa nevzťahuje na činnosť čisto osobnej povahy — ale prenájom bytu je ekonomická činnosť,
        takže sa tejto výnimky nedovoláš. Prevádzkovateľom je ten, kto určuje účel a prostriedky
        spracúvania. Pri nájme si to ty: rozhoduješ, čo o nájomcovi vieš a prečo.
      </P>
      <P>
        Rozsah povinností je však úmerný tomu, čo spracúvaš. Prenajímateľ jedného bytu nepotrebuje
        zodpovednú osobu ani záznamy o spracovateľských činnostiach v podobe, akú vedie banka.
        Potrebuje vedieť, <strong>čo</strong> má, <strong>prečo</strong> to má a <strong>ako dlho</strong> to bude mať.
      </P>

      <H2 id="zaklad">Na akom základe údaje spracúvaš</H2>
      <Tabulka
        hlavicka={['Čo', 'Právny základ', 'Treba súhlas?']}
        radky={[
          ['Meno, dátum narodenia, adresa v zmluve', 'plnenie zmluvy', 'nie'],
          ['Číslo účtu a história platieb', 'plnenie zmluvy', 'nie'],
          ['Daňové doklady a potvrdenia o platbe', 'zákonná povinnosť', 'nie'],
          ['Doloženie príjmu pred podpisom', 'opatrenia pred uzavretím zmluvy', 'nie'],
          ['Kópia občianskeho preukazu', 'súhlas (zákon ju inak zakazuje)', 'áno'],
          ['Zasielanie ponúk a noviniek', 'súhlas', 'áno'],
        ]}
      />
      <P>
        Keďže väčšinu údajov spracúvaš na základe zmluvy a zákona, <strong>súhlas od
        nájomcu vôbec nežiadaj</strong>. Vyzeralo by to ústretovo, ale v skutočnosti by si si
        tým skomplikoval život — súhlas sa dá kedykoľvek odvolať a ty by si potom nemohol viesť ani
        zmluvu, ktorú máš podpísanú.
      </P>

      <H2 id="co">Čo smieš zbierať a čo už je priveľa</H2>
      <H3>Potrebuješ</H3>
      <Seznam>
        <Polozka>Meno a priezvisko, dátum narodenia, adresu trvalého pobytu — do zmluvy.</Polozka>
        <Polozka>Telefón a e-mail — na komunikáciu a doručovanie.</Polozka>
        <Polozka>Číslo účtu — na párovanie platieb a vracanie <OdkazHeslo slug="jistota">zábezpeky</OdkazHeslo>.</Polozka>
        <Polozka>Počet osôb v byte — kvôli zálohám a <OdkazHeslo slug="rozuctovani">rozúčtovaniu</OdkazHeslo>.</Polozka>
      </Seznam>
      <H3>Nepotrebuješ</H3>
      <Seznam>
        <Polozka>Rodné číslo, ak ho nevyžaduje konkrétny predpis. Do nájomnej zmluvy sa nehodí.</Polozka>
        <Polozka>Kópiu občianskeho preukazu, zdravotnú dokumentáciu alebo výpis z registra trestov.</Polozka>
        <Polozka>Údaje o zdravotnom stave, náboženstve alebo politických názoroch — to sú osobitné kategórie údajov s prísnejším režimom.</Polozka>
        <Polozka>Fotky z bytu s osobnými vecami nájomcu.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Kamera mieriaca do spoločných priestorov alebo k dverám bytu je samostatná kapitola. Ak
          sníma priestor, kde sa pohybujú ľudia, ide o spracúvanie osobných údajov so všetkým,
          čo k tomu patrí — vrátane informačnej tabule a posúdenia, či je to vôbec primerané.
        </p>
      </Ramecek>

      <H2 id="jak-dlouho">Ako dlho čo uchovávať</H2>
      <Tabulka
        hlavicka={['Dokument', 'Ako dlho', 'Prečo']}
        radky={[
          ['Nájomná zmluva a dodatky', 'počas nájmu a potom počas premlčacích lehôt', 'možné nároky z nájmu'],
          ['Vyúčtovanie a doklady k nemu', 'niekoľko rokov po vysporiadaní', 'reklamácie a spory'],
          ['Daňové doklady', 'podľa daňových predpisov, pri DPH 10 rokov', 'zákonná povinnosť'],
          ['Odovzdávací protokol a fotky', 'do vysporiadania zábezpeky, radšej dlhšie', 'dokazovanie škody'],
          ['Podklady neúspešných záujemcov', 'zmazať po prenajatí bytu', 'žiadny ďalší dôvod ich držať'],
        ]}
      />
      <P>
        Posledný riadok je ten, na ktorý sa najčastejšie zabúda. Priečinok s desiatimi životopismi a
        potvrdeniami o príjme z vlaňajšieho inzerátu je zbytočné riziko.
      </P>

      <H2 id="prava">Práva nájomcu a čo s nimi</H2>
      <Seznam>
        <Polozka><strong>Prístup k údajom</strong> — na požiadanie mu povieš, čo o ňom vedieš a prečo.</Polozka>
        <Polozka><strong>Oprava</strong> nesprávneho údaja.</Polozka>
        <Polozka><strong>Výmaz</strong> — ale len tam, kde na uchovanie nemáš iný dôvod. Kým trvá zmluva alebo bežia lehoty pre daňové doklady, mazať nemusíš.</Polozka>
        <Polozka><strong>Námietka</strong> proti spracúvaniu založenému na oprávnenom záujme.</Polozka>
      </Seznam>
      <P>
        Na žiadosť treba odpovedať, a to bez zbytočného odkladu, najneskôr do mesiaca.
        Odpoveďou môže byť aj vysvetlenie, prečo výmaz teraz nejde — mlčanie však nie.
      </P>

      <H2 id="prakticky">Čo urobiť prakticky</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Napíš si jednostranové poučenie</strong> a daj ho ako prílohu zmluvy: kto je
          prevádzkovateľ, aké údaje, prečo, ako dlho, komu ich odovzdávaš a aké má nájomca práva.
        </Polozka>
        <Polozka>
          <strong>Prejdi, čo vlastne máš.</strong> E-mail, telefón, šuplík, cloud. Čo nemá dôvod,
          zmaž.
        </Polozka>
        <Polozka>
          <strong>Zisti, komu údaje odovzdávaš.</strong> Správca domu, účtovník, softvér — s každým,
          kto pre teba údaje spracúva, by si mal mať <OdkazHeslo slug="svj">sprostredkovateľskú
          zmluvu</OdkazHeslo> (zpracovatelská smlouva).
        </Polozka>
        <Polozka>
          <strong>Nepoužívaj na zmluvy verejné úložisko bez hesla</strong> a neposielaj skeny
          dokladov cez neoverené kanály.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio má sprostredkovateľskú zmluvu na stiahnutie a na stránke o bezpečnosti vymenovaných
          všetkých sprostredkovateľov aj to, čo kde beží. Keď nájomca požiada o prehľad svojich údajov,
          vytiahneš ho exportom nehnuteľnosti; keď má byť účet zmazaný, ide to aj bez prihlásenia
          cez verejnú žiadosť.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5. 10. 2026" zdroje={META.zdroje} />
    </>
  )
}
