import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zalohy-na-sluzby',
  nadpis: 'Provisions pour charges en Tchéquie en 2027 : comment les fixer et quand les modifier',
  perex: 'La part régulée de l’électricité et du gaz augmente légèrement à partir de janvier 2027, et la régularisation de l’année 2026 montrera si les provisions ont suffi. Quand vous pouvez modifier les provisions sans la signature du locataire, comment calculer la nouvelle provision et comment notifier la modification pour qu’elle soit valable.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'energie', nadpis: 'L’évolution des prix de l’énergie en 2027' },
    { id: 'kdo-plati', nadpis: 'Électricité et gaz : au nom du locataire ou par votre intermédiaire' },
    { id: 'zakon', nadpis: 'Quand vous pouvez modifier les provisions' },
    { id: 'vypocet', nadpis: 'Comment calculer la nouvelle provision' },
    { id: 'oznameni', nadpis: 'La notification et la fiche de loyer' },
    { id: 'komunikace', nadpis: 'Comment le présenter au locataire' },
  ],
  faq: [
    {
      otazka: 'Puis-je augmenter les provisions pour charges sans l’accord du locataire ?',
      odpoved: 'Oui. Selon le § 4, alinéa 4, de la loi n° 67/2013 Sb., le fournisseur des services peut modifier la provision mensuelle dans une mesure correspondant à la variation du prix du service ou pour d’autres motifs légitimes, par exemple en cas de modification de l’étendue du service. Vous devez notifier la modification au locataire par écrit et la justifier dûment.',
    },
    {
      otazka: 'À partir de quand le nouveau montant de la provision s’applique-t-il ?',
      odpoved: 'Au plus tôt à partir du premier jour du mois suivant la remise de la notification écrite. Si le locataire reçoit la notification le 20 janvier, la nouvelle provision peut s’appliquer au plus tôt le 1er février. Il est impossible d’augmenter une provision rétroactivement.',
    },
    {
      otazka: 'Que se passe-t-il si je ne justifie pas la modification des provisions ?',
      odpoved: 'L’augmentation n’a alors pas lieu, la loi le dit expressément. Le locataire continue de payer la provision initiale. Rédigez donc une justification concrète : de combien le fournisseur a augmenté ses prix ou ce qu’a montré la régularisation, idéalement chiffres à l’appui.',
    },
    {
      otazka: 'Dois-je modifier les provisions en raison de la hausse de la part régulée de l’énergie à partir de janvier 2027 ?',
      odpoved: 'Vous n’y êtes pas obligé. La part régulée de l’électricité augmente en moyenne de 2,8 % et celle du gaz de 3,6 %, mais le prix total dépend aussi des tarifs du fournisseur. Si les provisions de 2026 ont tout juste suffi, il est raisonnable de les ajuster. S’il en est ressorti un trop-perçu, il suffit souvent de les laisser telles quelles.',
    },
    {
      otazka: 'Puis-je aussi baisser les provisions ?',
      odpoved: 'Oui, et quand la régularisation fait apparaître un trop-perçu important, c’est équitable envers le locataire. Les provisions doivent correspondre aux coûts prévisibles, elles ne doivent pas être une épargne forcée. Notifiez une baisse de la même façon qu’une hausse, par écrit et avec un motif.',
    },
  ],
  zdroje: [
    'loi n° 67/2013 Sb., § 3, § 4, § 7, § 8 et § 12',
    'Office tchèque de régulation de l’énergie (Energetický regulační úřad), décisions tarifaires pour 2027 (communiqué de presse de décembre 2026)',
  ],
}

export default function ZalohyNaSluzby() {
  return (
    <>
      <Perex>
        Les provisions pour charges (zálohy na služby) sont la partie la moins amusante de la location. Personne ne s’en soucie jusqu’à ce qu’au printemps
        arrive une régularisation avec un solde dû que le locataire n’a pas de quoi payer. Or le changement d’année est
        le moment idéal pour les remettre à plat : l’énergie a de nouveaux prix, vous avez en main les chiffres de toute l’année
        et la loi vous permet d’ajuster les provisions même sans la signature du locataire. Il faut seulement le faire correctement.
      </Perex>

      <Shrnuti>
        <li>La part régulée de l’électricité augmente à partir de janvier 2027 de 2,8 % en moyenne, celle du gaz de 3,6 %. La contribution aux énergies renouvelables (POZE) reste nulle.</li>
        <li>Vous pouvez modifier les provisions unilatéralement, mais uniquement par une notification écrite et motivée.</li>
        <li>La nouvelle provision s’applique au plus tôt le premier jour du mois suivant la remise de la notification. Jamais rétroactivement.</li>
        <li>Calculez la nouvelle provision service par service, à partir des coûts réels et des hausses connues.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="energie">L’évolution des prix de l’énergie en 2027</H2>
      <P>
        Le prix de l’électricité comme du gaz comporte deux parties. La <strong>part régulée</strong> (distribution,
        services système et autres redevances) est fixée par l’Office tchèque de régulation de l’énergie (Energetický regulační úřad), et chacun la paie
        de la même façon selon la zone de distribution et le tarif. La <strong>part commerciale</strong> (électricité
        proprement dite, gaz en tant que matière première) dépend des tarifs ou du contrat du fournisseur.
      </P>
      <Tabulka
        hlavicka={['', 'Ce qui change au 1er janvier 2027']}
        radky={[
          ['Électricité, part régulée pour les ménages', 'en moyenne +2,8 % sur un an'],
          ['Gaz, part régulée pour les ménages', 'en moyenne +3,6 % sur un an'],
          ['Contribution POZE (sources renouvelables)', 'reste nulle, le soutien continue d’être financé par le budget de l’État'],
          ['Part commerciale', 'selon le fournisseur ; avec un prix fixe, inchangée jusqu’à la fin de la période de fixation'],
        ]}
      />
      <P>
        Pour la plupart des appartements, il en découle une légère hausse, pas un bond. Mais la part régulée n’est qu’une
        partie de la facture. Si votre locataire ou vous-même arrivez en 2027 au terme d’une période de prix fixe, le prix total peut
        varier de plus de quelques pour cent, dans un sens comme dans l’autre. De même, le chauffage urbain ainsi que l’eau et l’assainissement
        ont leurs propres tarifs, qui varient selon le fournisseur et la commune. Il n’y a donc aucun sens à augmenter
        toutes les provisions uniformément de « l’inflation ». Regardez ce que vous payez concrètement pour votre appartement, et à qui.
      </P>

      <H2 id="kdo-plati">Électricité et gaz : au nom du locataire ou par votre intermédiaire</H2>
      <P>
        Ce qui compte, c’est au nom de qui est enregistré le <OdkazHeslo slug="odberne-misto">point de livraison (odběrné místo)</OdkazHeslo>.
      </P>
      <H3>Point de livraison transféré au nom du locataire</H3>
      <P>
        Le locataire a son propre contrat avec le fournisseur, lui paie directement les acomptes, et le fournisseur les ajuste
        lui-même. Vous n’avez rien à voir là-dedans. L’électricité et le gaz n’entrent alors ni dans vos provisions ni dans
        la régularisation. C’est la variante la plus simple et nous la recommandons pour une location de longue durée.
        Pensez simplement à noter les relevés des compteurs dans
        l’<OdkazClanek slug="predavaci-protokol">état des lieux</OdkazClanek> lors de la remise de l’appartement.
      </P>
      <H3>Le contrat avec le fournisseur reste à votre nom</H3>
      <P>
        C’est vous qui payez les acomptes au fournisseur et qui les encaissez auprès du locataire. La loi n° 67/2013 Sb.
        ne mentionne pas expressément l’électricité dans la liste des services du <Zakon>§ 3</Zakon>, mais cette liste n’est qu’indicative
        (« notamment »). Si vous refacturez l’électricité ou le gaz, mentionnez-les dans le bail comme un service avec une
        provision distincte et régularisez-les en fin d’année comme l’eau ou le chauffage. Refacturez au locataire
        les coûts réels selon les factures, sans aucune majoration.
      </P>
      <Ramecek druh="pozor">
        <p>
          Si les contrats d’énergie sont à votre nom et que le fournisseur augmente vos acomptes à partir de janvier, cela ne se répercute pas
          automatiquement sur le locataire. Vous devez lui notifier la nouvelle provision selon la procédure ci-dessous. Sinon, c’est vous qui payez
          la différence toute l’année et ne la récupérez qu’à la régularisation, donc au plus tôt au printemps 2028.
        </p>
      </Ramecek>

      <H2 id="zakon">Quand vous pouvez modifier les provisions</H2>
      <P>
        Les règles figurent au <Zakon>§ 4 de la loi n° 67/2013 Sb.</Zakon> Vous convenez d’abord du montant des provisions avec le locataire
        dans le bail. À défaut d’accord, vous les fixez comme la part mensuelle des
        coûts annuels prévisibles, d’après l’année écoulée, la dernière période de décompte
        ou les prix prévisibles de l’année en cours.
      </P>
      <P>
        En cours d’année, vous pouvez ensuite modifier la provision mensuelle :
      </P>
      <Seznam>
        <Polozka>
          <strong>dans une mesure correspondant à la variation du prix du service</strong>, par exemple quand le chauffage urbain ou
          la compagnie des eaux augmente ses prix ou quand la copropriété (SVJ) relève vos provisions pour le chauffage,
        </Polozka>
        <Polozka>
          <strong>pour d’autres motifs légitimes</strong> ; la loi cite en exemple la modification de l’étendue
          ou de la qualité du service.
        </Polozka>
      </Seznam>
      <P>
        Un motif fréquent en pratique est la modification du nombre de personnes dans l’appartement, en fonction duquel certains services
        sont répartis. Selon le <Zakon>§ 12</Zakon>, le locataire doit vous la notifier par écrit et sans retard
        injustifié. Il en va de même pour une consommation plus élevée révélée par la régularisation. La loi ne la mentionne pas
        expressément, c’est pourquoi vous devez toujours l’étayer par des chiffres dans la notification.
      </P>
      <P>
        Deux phrases du <Zakon>§ 4, alinéa 4</Zakon> sont essentielles en pratique : la provision modifiée ne peut être
        exigée <strong>qu’à partir du premier jour du mois suivant la remise de la notification
        écrite</strong>. Et si la modification n’est pas dûment justifiée dans la notification, <strong>l’augmentation
        n’a pas lieu</strong>.
      </P>
      <P>
        Il en découle trois règles pratiques. La notification doit être <strong>écrite</strong>, elle doit
        être <strong>remise</strong> (ce qui compte, c’est le jour où le locataire l’a reçue, pas celui où vous l’avez
        envoyée) et elle doit comporter un <strong>motif concret</strong>. Vous n’avez pas besoin de l’accord du locataire.
        En revanche, il n’est pas permis d’augmenter une provision juste pour être tranquille, ni de s’en servir comme d’une augmentation déguisée du loyer.
        Le loyer obéit à <OdkazClanek slug="zvyseni-najmu">ses propres règles</OdkazClanek>.
      </P>

      <H2 id="vypocet">Comment calculer la nouvelle provision</H2>
      <P>
        La meilleure base est une <OdkazClanek slug="vyuctovani-sluzeb">régularisation des
        charges</OdkazClanek> toute fraîche de l’année 2026. Si la période de décompte est l’année civile, vous devez la
        remettre au locataire au plus tard le 30 avril 2027.
        La marche à suivre :
      </P>
      <Seznam cislovany>
        <Polozka>Prenez les coûts réels de l’année <strong>service par service</strong>, pas en un seul montant.</Polozka>
        <Polozka>Divisez-les par douze, ou par le nombre de mois pendant lesquels le locataire a habité l’appartement.</Polozka>
        <Polozka>Ajoutez les hausses dont vous avez déjà connaissance : nouveaux tarifs, nouvelles provisions de la copropriété, fin d’un prix fixe.</Polozka>
        <Polozka>Arrondissez raisonnablement vers le haut, par exemple à la cinquantaine de couronnes.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Un trois-pièces avec cuisine (2+1) en ville, le chauffage et l’eau passent par la copropriété, l’électricité est au nom du locataire.
          Provisions jusqu’ici de 2 500 CZK par mois (chauffage 1 400, eau 700, ascenseur et ménage 250, déchets 150), soit 30 000 CZK par an. La régularisation de l’année 2026 a fait apparaître
          des coûts de 32 800 CZK et un solde dû de 2 800 CZK. À partir de janvier 2027, la copropriété augmente les provisions pour le chauffage de 5 %.
        </p>
      </Ramecek>
      <Tabulka
        hlavicka={['Service', 'Coûts 2026', 'Par mois', 'Nouvelle provision 2027']}
        radky={[
          ['Chauffage et eau chaude', '18 400 CZK', '1 533 CZK', '1 650 CZK (+5 % et arrondi)'],
          ['Eau froide et assainissement', '9 600 CZK', '800 CZK', '800 CZK'],
          ['Ascenseur, ménage, éclairage', '3 000 CZK', '250 CZK', '250 CZK'],
          ['Enlèvement des déchets', '1 800 CZK', '150 CZK', '150 CZK'],
          ['Total', '32 800 CZK', '2 733 CZK', '2 850 CZK'],
        ]}
      />
      <P>
        Une différence de 350 CZK par mois semble désagréable, mais le locataire s’en porte mieux qu’avec un nouveau
        solde dû de trois mille couronnes au printemps. Une estimation vous est aussi fournie par le{' '}
        <OdkazKalkulacka slug="vyuctovani-sluzeb">calculateur de régularisation des charges</OdkazKalkulacka>,
        qui propose directement une nouvelle provision à partir de la régularisation. Ajoutez-y vous-même une marge pour les hausses de prix.
      </P>

      <H2 id="oznameni">La notification et la fiche de loyer</H2>
      <P>
        La manière technique de procéder dépend de votre bail. Si le bail prévoit que le montant des provisions est
        indiqué dans la <OdkazHeslo slug="evidencni-list">fiche de loyer (evidenční list)</OdkazHeslo> et que vous pouvez le
        modifier par notification écrite, vous envoyez au locataire une nouvelle fiche de loyer avec une lettre d’accompagnement.
        L’aspect que doit avoir la fiche et la phrase du bail qui est décisive sont expliqués dans l’article
        sur la <OdkazClanek slug="evidencni-list">fiche de loyer</OdkazClanek>.
      </P>
      <P>La notification doit impérativement comporter :</P>
      <Seznam>
        <Polozka>la désignation de l’appartement et du bail,</Polozka>
        <Polozka>l’ancien et le nouveau montant des provisions, ventilés par service,</Polozka>
        <Polozka>la date à partir de laquelle la nouvelle provision s’applique (le premier jour du mois suivant la remise, ou plus tard),</Polozka>
        <Polozka>le motif de la modification, chiffres à l’appui, par exemple « régularisation de l’année 2026 et hausse de 5 % des provisions pour le chauffage par la copropriété au 1er janvier 2027 »,</Polozka>
        <Polozka>le nouveau paiement mensuel total, pour que le locataire sache combien verser.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          « Sur la base de la régularisation des charges de l’année 2026, que vous avez reçue le 15 mars 2027, et de la hausse
          des provisions pour le chauffage que nous a imposée la copropriété à partir du 1er janvier 2027, je modifie, conformément au § 4, alinéa 4,
          de la loi n° 67/2013 Sb., les provisions mensuelles pour charges comme suit : chauffage et eau chaude 1 650 CZK
          (jusqu’ici 1 400 CZK), eau froide et assainissement 800 CZK (jusqu’ici 700 CZK), autres services
          inchangés. Le nouveau montant s’applique à partir du 1er avril 2027. Le paiement mensuel total, loyer compris, s’élève
          à compter de cette date à … CZK. »
        </p>
      </Ramecek>
      <P>
        Veillez à la remise. Le plus sûr est de remettre la notification en main propre contre signature, de l’envoyer
        en recommandé ou par e-mail, si le bail admet expressément l’e-mail comme mode de remise.
        Si le locataire ne reçoit pas la notification, la nouvelle provision ne s’applique pas.
      </P>

      <H2 id="komunikace">Comment le présenter au locataire</H2>
      <P>
        La loi n’exige pas l’accord du locataire, mais une bonne relation, si. Quelques pratiques qui fonctionnent :
      </P>
      <Seznam>
        <Polozka>
          <strong>Envoyez la modification avec la régularisation.</strong> Le locataire voit les chiffres et comprend pourquoi
          la provision change. Sans la régularisation, cela paraît arbitraire.
        </Polozka>
        <Polozka>
          <strong>Montrez que c’est dans son intérêt.</strong> Les provisions ne sont pas votre revenu, tout est régularisé en
          fin d’année. Une provision plus élevée ne fait qu’étaler le solde dû sur les mois.
        </Polozka>
        <Polozka>
          <strong>Laissez-lui du temps.</strong> Même si la nouvelle provision pouvait s’appliquer dès le mois suivant,
          la décaler d’un mois ne coûte rien et le locataire a le temps de modifier son virement permanent.
        </Polozka>
        <Polozka>
          <strong>Baissez quand c’est justifié.</strong> Après un trop-perçu important, baissez les provisions. Le locataire
          s’en souviendra la prochaine fois que vous les augmenterez.
        </Polozka>
        <Polozka>
          <strong>Proposez les justificatifs.</strong> Le locataire a le droit, dans les 30 jours suivant la remise de la régularisation,
          de demander la justification des coûts et du mode de calcul des provisions, et vous devez y donner suite dans les 30 jours
          (<Zakon>§ 8</Zakon>). Si vous lui montrez vous-même les factures, la plupart des questions disparaissent.
        </Polozka>
      </Seznam>
      <P>
        Si le locataire conteste ou continue d’envoyer l’ancien montant, n’en faites pas tout de suite un litige.
        Vérifiez que la notification a bien été remise et motivée. Si c’est le cas, la différence est une provision due
        et vous la traitez comme n’importe quel autre arriéré. Au plus tard, elle sera soldée à la régularisation.
      </P>

      <Ramecek druh="housio">
        <p>
          Dans Housio, vous avez pour chaque location un échéancier des paiements avec le loyer et les provisions séparés. Vous définissez la nouvelle provision dans le bail, et les mois déjà enregistrés restent au montant initial. La régularisation annuelle
          des charges dans Housio vous indique directement aussi la nouvelle provision recommandée. La notification au locataire, en revanche,
          c’est vous qui l’envoyez : Housio n’envoie rien aux locataires.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 décembre 2026" zdroje={META.zdroje} />
    </>
  )
}
