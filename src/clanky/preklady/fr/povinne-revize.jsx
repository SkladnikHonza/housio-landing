import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'povinne-revize',
  nadpis: 'Contrôles obligatoires d’un logement loué en Tchéquie : électricité, gaz, cheminée',
  perex: 'Quels contrôles doivent avoir lieu, à quelle fréquence, qui les paie et ce qui se passe quand le document manque et qu’un sinistre survient. Avec les intervalles et ce qu’il faut mettre dans le bail.',
  tema: 'provoz',
  datum: '2026-10-05',
  upraveno: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co', nadpis: 'Ce qui est contrôlé dans un appartement' },
    { id: 'lhuty', nadpis: 'Les intervalles à connaître' },
    { id: 'kdo', nadpis: 'Qui organise le contrôle et qui le paie' },
    { id: 'smlouva', nadpis: 'Que mettre dans le bail au sujet des contrôles' },
    { id: 'skoda', nadpis: 'Ce qui se passe si le document manque et qu’un sinistre survient' },
    { id: 'evidence', nadpis: 'Comment s’organiser pour que rien n’expire' },
  ],
  faq: [
    {
      otazka: 'Un appartement loué doit-il faire l’objet d’un contrôle de l’installation électrique ?',
      odpoved: 'Le contrôle périodique de l’installation électrique se fait en règle générale tous les cinq ans pour un appartement. La responsabilité incombe au propriétaire ; pour les réseaux communs de l’immeuble, c’est la copropriété qui s’en charge, pour l’installation dans l’appartement, le propriétaire du lot.',
    },
    {
      otazka: 'À quelle fréquence le gaz est-il contrôlé ?',
      odpoved: 'Pour l’installation intérieure de gaz et les appareils à gaz, on fait une vérification une fois par an et une révision technique (revize) tous les trois ans. Cela vaut aussi pour l’appartement que vous louez.',
    },
    {
      otazka: 'Le locataire peut-il payer le contrôle ?',
      odpoved: 'Le coût du contrôle d’un équipement faisant partie de l’appartement est en règle générale à la charge du propriétaire — ce n’est ni une menue réparation ni de l’entretien courant. Prévoir dans le bail un transfert de ce coût au locataire n’est possible que dans les limites de la loi, et pour les contrôles, c’est souvent contestable.',
    },
    {
      otazka: 'Et si le locataire refuse de me laisser entrer pour le contrôle ?',
      odpoved: 'Le locataire doit permettre la visite de l’appartement et l’accès aux équipements si le bailleur l’en avertit à l’avance dans un délai raisonnable. Des refus répétés constituent un manquement aux obligations du locataire.',
    },
    {
      otazka: 'Combien de temps conserver les rapports de contrôle ?',
      odpoved: 'Au minimum jusqu’au contrôle suivant, mais en pratique plus longtemps — en cas de sinistre, on peut devoir justifier plusieurs années en arrière. Un archivage numérique ne coûte rien, et le papier se perd.',
    },
  ],
  zdroje: ['décrets gouvernementaux n° 190/2022 Sb. et n° 191/2022 Sb.', 'décret gouvernemental n° 34/2016 Sb.'],
}

export default function PovinneRevize() {
  return (
    <>
      <Perex>
        Les contrôles techniques obligatoires (revize) sont une obligation discrète. Personne ne s’en
        soucie tant que rien n’arrive — et le jour où une prise grille ou qu’il y a une fuite de gaz,
        le rapport de contrôle est le premier document que l’assureur comme les pompiers veulent voir.
        Ce guide explique ce qui est contrôlé, à quelle fréquence et qui paie.
      </Perex>

      <Shrnuti>
        <li>L’installation électrique en règle générale tous les cinq ans ; le gaz, une vérification chaque année et une révision tous les trois ans.</li>
        <li>La responsabilité incombe au propriétaire, même si c’est le locataire qui utilise l’équipement.</li>
        <li>Le locataire doit permettre l’accès si vous l’en avertissez à l’avance dans un délai raisonnable.</li>
        <li>Sans rapport de contrôle, il est difficile de prouver après un sinistre que l’équipement était en ordre.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">Ce qui est contrôlé dans un appartement</H2>
      <P>
        La notion de <OdkazHeslo slug="revize">contrôle (revize)</OdkazHeslo> recouvre plusieurs
        vérifications distinctes, qui ont chacune leurs propres règles et délais. Pour un appartement
        ordinaire, il s’agit surtout de :
      </P>
      <Seznam>
        <Polozka><strong>L’installation électrique</strong> — réseau dans l’appartement, prises, disjoncteurs, éventuellement cuisinière électrique ou chauffe-eau.</Polozka>
        <Polozka><strong>Les équipements au gaz</strong> — installation intérieure de gaz et appareils : chaudière, chauffe-eau instantané, cuisinière à gaz.</Polozka>
        <Polozka><strong>Le conduit de fumée</strong> — cheminée ou conduit de raccordement de chaque appareil qui évacue des gaz de combustion.</Polozka>
        <Polozka><strong>Le paratonnerre</strong> et <strong>l’ascenseur</strong> — ceux-là relèvent de l’immeuble, donc de la copropriété.</Polozka>
      </Seznam>
      <P>
        C’est d’ailleurs la frontière entre « appartement » et « immeuble » qui sème le plus de confusion
        en pratique. Les réseaux et équipements communs de l’immeuble sont du ressort de la
        <OdkazHeslo slug="svj"> copropriété (společenství vlastníků)</OdkazHeslo> ; ce qui se trouve à
        l’intérieur de l’appartement relève du propriétaire du lot — c’est-à-dire de vous.
      </P>

      <H2 id="lhuty">Les intervalles à connaître</H2>
      <Tabulka
        hlavicka={['Équipement', 'Fréquence', 'Qui s’en charge en général']}
        radky={[
          ['Installation électrique de l’appartement', 'contrôle tous les 5 ans', 'propriétaire du lot'],
          ['Appareils et installation au gaz', 'vérification 1× par an, révision 1× tous les 3 ans', 'propriétaire du lot'],
          ['Conduit de fumée', 'contrôle en général 1× par an', 'propriétaire du lot'],
          ['Paratonnerre', 'selon le type de bâtiment, habituellement 2 à 4 ans', 'copropriété'],
          ['Ascenseur', 'régulièrement selon la norme', 'copropriété'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Les délais varient selon le type d’équipement, le combustible et l’âge du bâtiment, et la
          réglementation a changé ces dernières années. Les chiffres du tableau sont ceux habituels
          pour un appartement ordinaire — pour un équipement donné, ce qui fait foi, c’est le technicien
          habilité et la réglementation qui s’y applique, pas ce tableau.
        </p>
      </Ramecek>

      <H2 id="kdo">Qui organise le contrôle et qui le paie</H2>
      <P>
        La responsabilité de l’état des équipements incombe au propriétaire, même si quelqu’un d’autre
        les utilise au quotidien. Le locataire a l’obligation de signaler un défaut et de permettre sa
        réparation ; il n’a pas à trouver lui-même un technicien de contrôle.
      </P>
      <P>
        Le coût d’un contrôle n’est ni une menue réparation ni de l’entretien courant — ceux-là sont à
        la charge du locataire selon le décret gouvernemental n° 308/2015 Sb. (depuis le 1er janvier 2026,
        avec des plafonds de 1 500 CZK par réparation et de 150 CZK par m² et par an). Le contrôle va
        au-delà, c’est donc le propriétaire qui le paie. L’exception concerne en général un équipement
        que le locataire a lui-même installé dans l’appartement.
      </P>
      <Ramecek druh="priklad">
        <p>
          La chaudière à gaz de l’appartement est à vous : c’est vous qui payez la vérification annuelle
          et la révision triennale. Le locataire a apporté son propre barbecue à gaz pour le balcon —
          celui-là le regarde, et votre responsabilité ne s’étend pas à lui.
        </p>
      </Ramecek>

      <H2 id="smlouva">Que mettre dans le bail au sujet des contrôles</H2>
      <P>
        Pas besoin d’un paragraphe d’une demi-page. Trois phrases suffisent pour éviter les discussions :
      </P>
      <Ramecek druh="vzor">
        <p>
          « Le bailleur fait réaliser à ses frais les contrôles et vérifications périodiques des
          équipements techniques faisant partie de l’appartement. Le locataire s’engage à permettre
          l’accès à l’appartement aux fins d’un contrôle, d’une vérification ou d’un relevé, s’il en est
          informé au moins cinq jours à l’avance. Le locataire est tenu de signaler au bailleur sans
          retard injustifié tout défaut d’un équipement technique de l’appartement. »
        </p>
      </Ramecek>
      <P>
        C’est d’ailleurs l’accès à l’appartement qui fait le plus souvent échouer un contrôle. La loi
        oblige le locataire à permettre la visite et l’accès aux équipements si vous l’en avertissez à
        l’avance dans un délai raisonnable — mais un délai précis dans le bail vous épargne une dispute
        sur ce qui est raisonnable.
      </P>

      <H2 id="skoda">Ce qui se passe si le document manque et qu’un sinistre survient</H2>
      <Seznam>
        <Polozka>
          <strong>L’assureur</strong> peut réduire ou refuser l’indemnisation s’il est prouvé que le
          sinistre est lié à une obligation négligée. Il voudra voir le rapport de contrôle.
        </Polozka>
        <Polozka>
          <strong>La responsabilité des dommages</strong> causés à la santé ou aux biens de tiers revient
          au propriétaire de l’équipement. En cas d’incendie ou d’intoxication au monoxyde de carbone,
          cela peut coûter très cher.
        </Polozka>
        <Polozka>
          <strong>La preuve</strong>, sans rapport de contrôle, est quasiment impossible à apporter.
          Un contrôle valide montre au contraire que vous avez rempli votre obligation.
        </Polozka>
      </Seznam>
      <P>
        L’assurance d’un appartement loué a en plus ses propres pièges — j’en parle dans l’entrée
        du glossaire <OdkazHeslo slug="pojisteni-nemovitosti">assurance d’un bien loué</OdkazHeslo>.
      </P>

      <H2 id="evidence">Comment s’organiser pour que rien n’expire</H2>
      <P>
        Les contrôles ont une propriété désagréable : ils ne se rappellent à vous qu’une fois expirés.
        Pour un appartement, on peut encore s’en souvenir de tête ; pour cinq, plus du tout.
      </P>
      <Seznam cislovany>
        <Polozka>Pour chaque équipement, notez la date du dernier contrôle et l’intervalle.</Polozka>
        <Polozka>Calculez la date du prochain et programmez un rappel au moins deux mois à l’avance — les techniciens sont souvent très demandés.</Polozka>
        <Polozka>Enregistrez le rapport de contrôle sous forme numérique avec le bien concerné, pas dans un e-mail.</Polozka>
        <Polozka>Au changement de locataire, vérifiez qu’aucun contrôle n’expirera pendant le nouveau bail.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio propose pour chaque bien un onglet Contrôles : type, date de réalisation, date de fin
          de validité et intervalle. Ce qui arrive à échéance est signalé à l’avance, et ce qui a déjà
          expiré s’affiche en rouge. Vous téléversez le rapport de contrôle au même endroit, si bien
          qu’en cas de sinistre, vous ne le cherchez pas dans de vieux e-mails.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 décembre 2026" zdroje={META.zdroje} />
    </>
  )
}
