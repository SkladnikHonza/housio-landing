import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'povinne-revize',
  nadpis: 'Povinné revízie v prenajímanom byte v Česku: elektrina, plyn a komín',
  perex: 'Ktoré kontroly musia prebehnúť, ako často, kto ich platí a čo sa stane, keď papier chýba a dôjde ku škode. S intervalmi aj s tým, čo dať do zmluvy.',
  tema: 'provoz',
  datum: '2026-10-05',
  upraveno: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co', nadpis: 'Čo sa v byte vlastne reviduje' },
    { id: 'lhuty', nadpis: 'Intervaly, ktoré potrebuješ poznať' },
    { id: 'kdo', nadpis: 'Kto revíziu zabezpečuje a kto ju platí' },
    { id: 'smlouva', nadpis: 'Čo o revíziách napísať do zmluvy' },
    { id: 'skoda', nadpis: 'Čo sa stane, keď papier chýba a vznikne škoda' },
    { id: 'evidence', nadpis: 'Ako si to strážiť, aby nič nepropadlo' },
  ],
  faq: [
    {
      otazka: 'Musí mať prenajímaný byt revíziu elektroinštalácie?',
      odpoved: 'Pravidelná revízia elektroinštalácie sa pri bytoch robí spravidla raz za päť rokov. Zodpovednosť nesie vlastník; pri spoločných rozvodoch v dome ju zabezpečuje spoločenstvo vlastníkov, pri rozvodoch v byte vlastník jednotky.',
    },
    {
      otazka: 'Ako často sa kontroluje plyn?',
      odpoved: 'Pri odbernom plynovom zariadení a plynových spotrebičoch sa robí kontrola raz ročne a prevádzková revízia raz za tri roky. Platí to aj pre byt, ktorý prenajímaš.',
    },
    {
      otazka: 'Môže revíziu platiť nájomca?',
      odpoved: 'Náklad na revíziu zariadenia, ktoré je súčasťou bytu, nesie spravidla vlastník — nie je to drobná oprava ani bežná údržba. Dohodnúť v zmluve prenesenie nákladu na nájomcu možno len v medziach zákona a pri revíziách to býva sporné.',
    },
    {
      otazka: 'Čo ak ma nájomca do bytu kvôli revízii nepustí?',
      odpoved: 'Nájomca musí umožniť prehliadku bytu aj prístup k zariadeniam, ak ho na to prenajímateľ vopred upozorní v primeranom čase. Opakované odmietnutie je porušením povinností nájomcu.',
    },
    {
      otazka: 'Ako dlho revízne správy uschovávať?',
      odpoved: 'Minimálne do ďalšej revízie, prakticky však dlhšie — pri škode sa dokladá aj niekoľko rokov spätne. Digitálny archív nič nestojí a papier sa stratí.',
    },
  ],
  zdroje: ['nariadenie vlády č. 190/2022 Sb. a č. 191/2022 Sb.', 'nariadenie vlády č. 34/2016 Sb.'],
}

export default function PovinneRevize() {
  return (
    <>
      <Perex>
        Revízie sú tichá povinnosť. Nikto o ne nestojí, kým sa nič nestane — a vo chvíli, keď
        vyhorí zásuvka alebo unikne plyn, je revízna správa prvý papier, ktorý poisťovňa aj hasiči
        chcú vidieť. Tento návod hovorí, čo sa reviduje, ako často a kto to platí.
      </Perex>

      <Shrnuti>
        <li>Elektroinštalácia spravidla raz za päť rokov, plyn každoročne kontrola a revízia raz za tri roky.</li>
        <li>Zodpovednosť nesie vlastník, aj keď zariadenie užíva nájomca.</li>
        <li>Nájomca musí umožniť prístup, ak ho vopred upozorníš v primeranom čase.</li>
        <li>Bez revíznej správy sa po škode ťažko preukazuje, že zariadenie bolo v poriadku.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">Čo sa v byte vlastne reviduje</H2>
      <P>
        Pod pojem <OdkazHeslo slug="revize">revízia</OdkazHeslo> (revize) spadá niekoľko rôznych kontrol,
        ktoré majú vlastné predpisy aj lehoty. Pri bežnom byte ide hlavne o toto:
      </P>
      <Seznam>
        <Polozka><strong>Elektroinštalácia</strong> — rozvody v byte, zásuvky, ističe, prípadne elektrický sporák alebo bojler.</Polozka>
        <Polozka><strong>Plynové zariadenie</strong> — odberný rozvod plynu a spotrebiče: kotol, prietokový ohrievač (karma), plynový sporák.</Polozka>
        <Polozka><strong>Dymovod</strong> (spalinová cesta) — komín alebo dymovod pri každom spotrebiči, ktorý niekam odvádza spaliny.</Polozka>
        <Polozka><strong>Bleskozvod</strong> a <strong>výťah</strong> — tie sú už vecou domu, teda spoločenstva vlastníkov.</Polozka>
      </Seznam>
      <P>
        Hranica medzi „bytom“ a „domom“ je pritom to, čo v praxi robí najviac zmätku. Spoločné rozvody
        a zariadenia domu stráži <OdkazHeslo slug="svj">spoločenstvo vlastníkov</OdkazHeslo> (SVJ), čo je
        vnútri bytu, je na vlastníkovi jednotky — teda na tebe.
      </P>

      <H2 id="lhuty">Intervaly, ktoré potrebuješ poznať</H2>
      <Tabulka
        hlavicka={['Zariadenie', 'Ako často', 'Kto to spravidla rieši']}
        radky={[
          ['Elektroinštalácia v byte', 'revízia raz za 5 rokov', 'vlastník jednotky'],
          ['Plynové spotrebiče a rozvod', 'kontrola 1× ročne, revízia 1× za 3 roky', 'vlastník jednotky'],
          ['Dymovod', 'kontrola spravidla 1× ročne', 'vlastník jednotky'],
          ['Bleskozvod', 'podľa typu objektu, obvykle 2 až 4 roky', 'spoločenstvo vlastníkov'],
          ['Výťah', 'pravidelne podľa normy', 'spoločenstvo vlastníkov'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Lehoty sa líšia podľa typu zariadenia, paliva aj veku objektu a predpisy sa v posledných rokoch
          menili. Čísla v tabuľke sú obvyklé pre bežný byt — pri konkrétnom zariadení je autoritou
          revízny technik a predpis, ktorý sa naň vzťahuje, nie táto tabuľka.
        </p>
      </Ramecek>

      <H2 id="kdo">Kto revíziu zabezpečuje a kto ju platí</H2>
      <P>
        Zodpovednosť za stav zariadenia nesie vlastník, aj keď ho denne používa niekto iný. Nájomca
        má povinnosť oznámiť závadu a umožniť jej odstránenie; nemá povinnosť zháňať revízneho
        technika.
      </P>
      <P>
        Náklad na revíziu nie je drobná oprava ani bežná údržba — tie hradí nájomca podľa nariadenia
        vlády č. 308/2015 Sb. (od 1. 1. 2026 s limitmi 1 500 Kč za opravu a 150 Kč za m² ročne). Revízia je nad ich rámec, takže ju platí vlastník. Výnimkou býva
        zariadenie, ktoré si do bytu zaobstaral sám nájomca.
      </P>
      <Ramecek druh="priklad">
        <p>
          Plynový kotol v byte je tvoj: ročnú kontrolu aj trojročnú revíziu platíš ty. Nájomca si
          do bytu priniesol vlastný plynový gril na balkón — ten je jeho vec a tvoja zodpovednosť
          naň nedosahuje.
        </p>
      </Ramecek>

      <H2 id="smlouva">Čo o revíziách napísať do zmluvy</H2>
      <P>
        Nemusí to byť odsek na pol strany. Stačia tri vety, ktoré predídu dohadovaniu:
      </P>
      <Ramecek druh="vzor">
        <p>
          „Prenajímateľ zabezpečuje na svoje náklady pravidelné revízie a kontroly technických zariadení,
          ktoré sú súčasťou bytu. Nájomca sa zaväzuje umožniť prístup do bytu na účel vykonania
          revízie, kontroly alebo odpočtu, ak mu to bude oznámené aspoň päť dní vopred. Nájomca je
          povinný bez zbytočného odkladu oznámiť prenajímateľovi závadu na technickom zariadení bytu.“
        </p>
      </Ramecek>
      <P>
        Prístup do bytu je pritom to, kvôli čomu revízia najčastejšie nevyjde. Zákon nájomcovi ukladá
        umožniť prehliadku aj prístup k zariadeniam, ak ho na to vopred upozorníš v primeranom čase —
        ale konkrétna lehota v zmluve ti ušetrí hádku o tom, čo je primerané.
      </P>

      <H2 id="skoda">Čo sa stane, keď papier chýba a vznikne škoda</H2>
      <Seznam>
        <Polozka>
          <strong>Poisťovňa</strong> môže plnenie krátiť alebo odmietnuť, ak sa preukáže, že škoda
          súvisí so zanedbanou povinnosťou. Revíznu správu bude chcieť vidieť.
        </Polozka>
        <Polozka>
          <strong>Zodpovednosť za škodu</strong> na zdraví alebo majetku tretích osôb ide na vlastníka
          zariadenia. Pri požiari alebo otrave oxidom uhoľnatým to môže byť veľmi drahé.
        </Polozka>
        <Polozka>
          <strong>Dokazovanie</strong> bez revíznej správy je takmer beznádejné. Platná revízia naopak
          ukazuje, že si povinnosť splnil.
        </Polozka>
      </Seznam>
      <P>
        Poistka na prenajímaný byt má navyše vlastné úskalia — o tých píšem
        v hesle <OdkazHeslo slug="pojisteni-nemovitosti">poistenie prenajímanej nehnuteľnosti</OdkazHeslo>.
      </P>

      <H2 id="evidence">Ako si to strážiť, aby nič nepropadlo</H2>
      <P>
        Revízie majú jednu nepríjemnú vlastnosť: pripomenú sa samy až tým, že prepadli. Pri jednom
        byte sa to ešte ustráži v hlave, pri piatich už nie.
      </P>
      <Seznam cislovany>
        <Polozka>Pri každom zariadení si zapíš dátum poslednej revízie a interval.</Polozka>
        <Polozka>Spočítaj dátum ďalšej a nastav si pripomienku aspoň dva mesiace vopred — technici bývajú objednaní.</Polozka>
        <Polozka>Revíznu správu si ulož digitálne k tej konkrétnej nehnuteľnosti, nie do e-mailu.</Polozka>
        <Polozka>Pri výmene nájomcu skontroluj, či niektorá revízia neprepadne počas nového nájmu.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio má pri každej nehnuteľnosti záložku Revízie: typ, dátum vykonania, platnosť do a interval.
          Čo sa blíži ku koncu, upozorní s predstihom, a čo už prepadlo, svieti načerveno. Revíznu správu
          si nahráš na to isté miesto, takže sa pri škode nehľadá v starých e-mailoch.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. 12. 2026" zdroje={META.zdroje} />
    </>
  )
}
