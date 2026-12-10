import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dane-z-pronajmu',
  nadpis: 'Impôt sur la location d’un appartement en Tchéquie : forfait de 30 % ou frais réels ?',
  perex: 'Calculé sur un appartement concret — quand le forfait est avantageux, quand l’amortissement et les intérêts du prêt immobilier l’emportent, quels sont les délais de déclaration et quoi conserver toute l’année.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 11,
  sekce: [
    { id: 'kdy', nadpis: 'Quand vous devez déclarer, et avant quelle date' },
    { id: 'paragraf', nadpis: 'Location selon le § 9, pas activité commerciale' },
    { id: 'pausal', nadpis: 'Forfait de 30 % plafonné à 600 000 CZK' },
    { id: 'skutecne', nadpis: 'Frais réels : tout ce que vous pouvez déduire' },
    { id: 'odpisy', nadpis: 'L’amortissement — le poste que le forfait ne rattrapera jamais' },
    { id: 'srovnani', nadpis: 'Comparaison sur un même appartement' },
    { id: 'omyly', nadpis: 'Quatre erreurs qui coûtent de l’argent' },
    { id: 'doklady', nadpis: 'Ce qu’il faut conserver toute l’année' },
  ],
  faq: [
    {
      otazka: 'Paie-t-on des cotisations sociales et d’assurance maladie sur les loyers ?',
      odpoved: 'Non. Les revenus locatifs selon le § 9 n’entrent pas dans l’assiette des cotisations sociales ni de l’assurance maladie. C’est justement pour cela qu’il n’est généralement pas intéressant d’exercer la location en tant qu’activité commerciale (živnost) — là, des cotisations seraient dues.',
    },
    {
      otazka: 'Puis-je alterner chaque année entre le forfait et les frais réels ?',
      odpoved: 'Vous choisissez la méthode pour toute la période d’imposition et ne pouvez pas en changer en cours d’année. Vous pouvez passer de l’une à l’autre d’une année sur l’autre, mais ce changement a des conséquences fiscales — typiquement un ajustement de la base imposable. Calculez-le à l’avance, idéalement avec un conseiller fiscal.',
    },
    {
      otazka: 'Sur combien d’années amortit-on un appartement ?',
      odpoved: 'Un appartement et un immeuble d’habitation relèvent du cinquième groupe d’amortissement, soit 30 ans. En amortissement linéaire, la première année correspond à un pourcentage plus faible du prix d’acquisition, les années suivantes à un montant fixe.',
    },
    {
      otazka: 'Le loyer que le locataire n’a pas payé est-il imposable ?',
      odpoved: 'Pour une personne physique ayant des revenus selon le § 9, on impose ce que vous avez réellement encaissé dans l’année. Un loyer exigible mais impayé n’est pas imposé. Si le locataire le règle plus tard, vous l’imposez l’année où le paiement arrive.',
    },
    {
      otazka: 'Ai-je besoin d’une autorisation d’activité commerciale pour louer un appartement ?',
      odpoved: 'Pour une location classique de longue durée, non. Mais dès que vous ajoutez au logement des services comme le ménage, le changement du linge ou un accueil — typiquement pour une location de courte durée via des plateformes — il s’agit d’un service d’hébergement, qui exige une autorisation d’activité commerciale (živnostenské oprávnění).',
    },
  ],
  zdroje: ['§ 9 et § 38g de la loi sur l’impôt sur le revenu', 'informations de l’Administration financière tchèque (Finanční správa)'],
}

export default function DaneZPronajmu() {
  return (
    <>
      <Perex>
        Les revenus tirés de la location d’un appartement sont imposés selon le <Zakon>§ 9 de la loi sur l’impôt sur le revenu</Zakon>. La décision
        qui vous coûte le plus d’argent est unique : appliquer le forfait de 30 % ou déduire les frais réels.
        Pour un appartement financé par un prêt immobilier, l’écart peut facilement atteindre des dizaines de milliers de couronnes par an.
      </Perex>

      <Shrnuti>
        <li>Les revenus locatifs selon le § 9 ne sont soumis ni aux cotisations sociales ni à l’assurance maladie.</li>
        <li>Le forfait est de 30 % des revenus, au maximum 600 000 CZK — il est donc pleinement utilisé jusqu’à 2 millions de revenus par an.</li>
        <li>Les frais réels l’emportent presque toujours si vous avez un prêt immobilier ou si vous amortissez.</li>
        <li>On impose ce que vous avez réellement encaissé, pas ce que vous avez facturé.</li>
        <li>Le délai est de trois mois après la fin de l’année, quatre par voie électronique, six avec un conseiller fiscal.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Quand vous devez déclarer, et avant quelle date</H2>
      <P>
        Deux seuils permettent de le savoir :
      </P>
      <Seznam>
        <Polozka>
          <strong>Vous êtes salarié</strong> et percevez en plus des revenus locatifs supérieurs à <strong>20 000 CZK</strong> par
          an ? Vous déposez une déclaration, et votre employeur ne fera pas votre régularisation annuelle.
        </Polozka>
        <Polozka>
          <strong>Vous n’êtes pas salarié</strong> ? C’est le revenu annuel total qui compte — la déclaration est obligatoire
          dès qu’il dépasse <strong>50 000 CZK</strong>.
        </Polozka>
      </Seznam>
      <Tabulka
        hlavicka={['Mode de dépôt', 'Délai', 'Pour qui']}
        radky={[
          ['Sur papier', '3 mois après la fin de l’année (en général le 1er avril)', 'Ceux qui n’ont pas de boîte de données (datová schránka)'],
          ['Par voie électronique', '4 mois (en général début mai)', 'Via la boîte de données ou le portail'],
          ['Par un conseiller fiscal', '6 mois (en général le 1er juillet)', 'La procuration doit être déposée à temps'],
        ]}
      />
      <P>
        Si le délai tombe un week-end ou un jour férié, il est reporté au jour ouvré suivant — c’est pourquoi
        l’échéance électronique tombe parfois le 2 mai, parfois le 4 mai.
      </P>

      <H2 id="paragraf">Location selon le § 9, pas activité commerciale</H2>
      <P>
        La location classique de longue durée d’un appartement constitue un revenu locatif selon le § 9. Ce n’est pas une activité d’entreprise, vous n’avez pas besoin
        d’autorisation d’activité commerciale et vous ne payez pas de cotisations dessus. La limite se déplace dès que
        vous ajoutez des services au logement — ménage, changement du linge, accueil, séjours courts de clients. Il s’agit alors
        d’un service d’hébergement selon le § 7, avec tout ce que cela implique, comme je l’explique
        dans l’article <OdkazClanek slug="kratkodoby-pronajem">sur la location de courte durée</OdkazClanek>.
      </P>

      <H2 id="pausal">Forfait de 30 % plafonné à 600 000 CZK</H2>
      <P>
        Vous déduisez 30 % de vos revenus, mais au maximum 600 000 CZK par an. Le plafond est pleinement utilisé à partir
        de 2 millions de couronnes de revenus annuels ; au-delà, le forfait n’augmente plus. Vous n’avez rien à justifier
        ni de reçus à conserver, vous tenez seulement un registre des revenus.
      </P>
      <P>
        Le forfait a du sens pour un appartement sans prêt immobilier, hérité ou remboursé depuis longtemps, et dans lequel
        vous n’avez fait aucune réparation l’an dernier. Mais dès que vous avez un amortissement ou des intérêts, il est généralement perdant.
      </P>

      <H2 id="skutecne">Frais réels : tout ce que vous pouvez déduire</H2>
      <Seznam>
        <Polozka><strong>L’amortissement</strong> de l’appartement — le poste le plus important, voir plus bas.</Polozka>
        <Polozka><strong>Les intérêts du prêt immobilier</strong> ayant servi à acheter l’appartement loué (pas le capital, seulement les intérêts).</Polozka>
        <Polozka><strong>Les réparations et l’entretien</strong> — peinture, réparation de la chaudière, remplacement d’un robinet.</Polozka>
        <Polozka><strong>L’assurance</strong> du bien et de la responsabilité civile.</Polozka>
        <Polozka><strong>La taxe foncière (daň z nemovitých věcí)</strong> sur l’appartement loué.</Polozka>
        <Polozka><strong>Les contributions au fonds de réparation (fond oprav)</strong> dans la mesure où elles couvrent des frais de réparation et de gestion.</Polozka>
        <Polozka><strong>La rémunération du gestionnaire</strong>, la commission d’agence pour la mise en location, les annonces.</Polozka>
        <Polozka><strong>Les frais bancaires</strong> du compte dédié à la location, l’affranchissement, les déplacements jusqu’à l’appartement.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Une amélioration technique (technické zhodnocení) n’est pas une réparation.</strong> Une nouvelle cuisine équipée, une isolation thermique ou
          la transformation de la salle de bains ne se déduisent pas en une seule fois — elles augmentent le prix d’acquisition et s’amortissent.
          Le seuil est de 80 000 CZK par période d’imposition et par bien.
        </p>
      </Ramecek>
      <P>
        L’analyse détaillée de chaque poste et des justificatifs se trouve dans l’article
        sur les <OdkazClanek slug="vydaje-z-pronajmu">frais réels de location</OdkazClanek>.
      </P>

      <H2 id="odpisy">L’amortissement — le poste que le forfait ne rattrapera jamais</H2>
      <P>
        Un appartement relève du cinquième groupe d’amortissement, il s’amortit donc sur 30 ans. Le prix d’entrée est le prix
        d’acquisition de l’appartement ; la valeur du terrain ne s’amortit pas, donc pour une maison individuelle, il faut ventiler le prix.
      </P>
      <Ramecek druh="priklad">
        <p>
          Un appartement acheté 2 400 000 CZK. En amortissement linéaire, la dotation annuelle des années suivantes est
          d’environ <strong>80 000 CZK</strong>. Votre base imposable diminue d’autant chaque année, sans que vous
          ayez rien à payer — l’argent, vous l’avez dépensé à l’achat.
        </p>
      </Ramecek>
      <P>
        Si vous avez acquis l’appartement bien avant de commencer à le louer, des règles particulières s’appliquent
        pour déterminer le prix d’entrée. C’est typiquement une question pour un comptable — l’écart d’amortissement peut être
        considérable, et un prix d’entrée mal déterminé vous suit pendant trente ans.
      </P>

      <H2 id="srovnani">Comparaison sur un même appartement</H2>
      <Ramecek druh="priklad">
        <p>
          <strong>Loyer de 20 000 CZK par mois, soit 240 000 CZK par an.</strong>
        </p>
        <p>
          <strong>Forfait :</strong> frais de 72 000 CZK, base imposable de 168 000 CZK, impôt à 15 % =
          <strong> 25 200 CZK</strong>.
        </p>
        <p>
          <strong>Frais réels :</strong> amortissement 80 000 + intérêts du prêt 48 000 + réparations 25 000
          + assurance 4 000 + taxe foncière 1 500 = 158 500 CZK. Base imposable de 81 500 CZK,
          impôt à 15 % = <strong>12 225 CZK</strong>.
        </p>
        <p>
          Écart de <strong>12 975 CZK par an</strong>, soit près de sept mois de loyer sur dix ans.
        </p>
      </Ramecek>
      <P>
        Le taux d’imposition est de 15 % pour la part de la base imposable jusqu’à 36 fois le salaire moyen, et de 23 % au-delà
        de ce seuil. Avec un seul appartement loué, vous n’atteignez généralement pas le taux supérieur, sauf si vous avez
        en plus un salaire élevé.
      </P>

      <H2 id="omyly">Quatre erreurs qui coûtent de l’argent</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Les provisions pour charges (zálohy na služby) ne sont pas votre revenu</strong>, si vous vous contentez de les encaisser, de payer
          les fournisseurs avec et de les régulariser en fin d’année. Le revenu, c’est le loyer.
        </Polozka>
        <Polozka>
          <strong>Le dépôt de garantie (jistota) n’est pas un revenu</strong> — c’est une avance remboursable. Il ne devient un revenu qu’au moment
          où vous en retenez une partie à bon droit.
        </Polozka>
        <Polozka>
          <strong>Le loyer impayé n’est pas imposé.</strong> On impose ce que vous avez réellement encaissé dans l’année.
        </Polozka>
        <Polozka>
          <strong>Forfait ne veut pas dire absence de registre.</strong> Vous devez quand même pouvoir justifier le montant de vos revenus —
          typiquement par un relevé de compte.
        </Polozka>
      </Seznam>

      <H2 id="doklady">Ce qu’il faut conserver toute l’année</H2>
      <Seznam>
        <Polozka>le récapitulatif des paiements reçus, par mois et par appartement,</Polozka>
        <Polozka>les factures de réparation et d’entretien avec la date et le fournisseur,</Polozka>
        <Polozka>la régularisation annuelle des charges et le décompte de la copropriété (SVJ),</Polozka>
        <Polozka>l’attestation de la banque sur les intérêts payés,</Polozka>
        <Polozka>les contrats d’assurance et la preuve du paiement de la taxe foncière,</Polozka>
        <Polozka>l’acte d’achat et les justificatifs des améliorations techniques, pour l’amortissement.</Polozka>
      </Seznam>
      <P>
        Les justificatifs se conservent longtemps — pour les paiements liés à la TVA, c’est dix ans à compter de la fin
        de la période d’imposition au cours de laquelle le paiement a eu lieu. En pratique, cela veut dire : ne rien jeter.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio peut télécharger un classeur unique avec tout ce que vous avez sur le bien depuis le début — paiements
          reçus par mois, dépenses avec fournisseurs et catégories, contrats, assurances et contrôles techniques.
          Votre comptable reçoit ainsi les pièces pour la déclaration en un clic, au lieu de les reconstituer à partir d’e-mails
          et de relevés bancaires. Et comme c’est ce qui est réellement arrivé qui est enregistré, les chiffres correspondent à
          ce qui doit être imposé.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          Pas envie de calculer à la main ? Utilisez le <OdkazKalkulacka slug="dan-z-pronajmu">calculateur d’impôt sur les revenus locatifs</OdkazKalkulacka> —
          il calcule directement dans le navigateur, rien n’est envoyé nulle part.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1er octobre 2026" zdroje={META.zdroje} />
    </>
  )
}
