import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'uzaverka-roku-pronajimatele',
  nadpis: 'Clôture d’année du bailleur en Tchéquie : décembre et janvier (checklist 2026/2027)',
  perex: 'Relevés des compteurs au 31 décembre, inflation et augmentation du loyer, taxe foncière, pièces pour la déclaration de revenus et régularisation des charges avant fin avril. Toutes les échéances du passage à la nouvelle année au même endroit.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 7,
  sekce: [
    { id: 'terminy', nadpis: 'Les échéances du premier semestre 2027' },
    { id: 'prosinec', nadpis: 'Avant le 31 décembre' },
    { id: 'leden', nadpis: 'En janvier' },
    { id: 'jaro', nadpis: 'De février à avril' },
    { id: 'plan', nadpis: 'Planifiez l’année 2027' },
  ],
  faq: [
    {
      otazka: 'Avant quelle date dois-je remettre au locataire la régularisation des charges pour 2026 ?',
      odpoved: 'Au plus tard quatre mois après la fin de la période de décompte. Si la période de décompte est l’année civile, c’est au plus tard le 30 avril 2027. Le trop-perçu ou le solde à payer est ensuite réglé dans les quatre mois suivant la remise de la régularisation.',
    },
    {
      otazka: 'Quand faut-il déposer la déclaration de revenus pour 2026 ?',
      odpoved: 'Sur papier avant le 1er avril 2027, par voie électronique avant le 3 mai 2027 (le 1er mai tombe un samedi férié, le 2 mai un dimanche) et avec un conseiller fiscal avant le 1er juillet 2027. Par précaution, vérifiez la date dans le calendrier fiscal de l’administration fiscale tchèque (Finanční správa).',
    },
    {
      otazka: 'Dois-je déposer chaque année une déclaration de taxe foncière ?',
      odpoved: 'Non, seulement si quelque chose a changé, typiquement après l’achat ou la vente d’un appartement. Pour l’année 2027, le délai est le 1er février 2027, car le 31 janvier tombe un dimanche. La taxe est exigible au plus tard le 31 mai 2027.',
    },
    {
      otazka: 'Quand puis-je augmenter le loyer de l’inflation de 2026 ?',
      odpoved: 'Selon la clause d’indexation de votre bail, dès que l’Office tchèque de statistique (ČSÚ) publie en janvier 2027 le taux d’inflation annuel moyen de 2026, et à partir de la date fixée par la clause. Sans clause, la procédure légale s’applique, avec une proposition au locataire et un plafond de 20 % sur trois ans.',
    },
  ],
  zdroje: [
    'loi n° 67/2013 Sb., § 7 et § 8',
    '§ 136 et § 33 de la loi n° 280/2009 Sb., code de procédure fiscale',
    'loi n° 338/1992 Sb., relative à la taxe foncière',
    '§ 2248 et § 2249 du Code civil',
  ],
}

export default function UzaverkaRokuPronajimatele() {
  return (
    <>
      <Perex>
        Le passage à la nouvelle année est la période la plus chargée pour un bailleur. En quatre mois
        se croisent les relevés, l’inflation, deux impôts et la régularisation des charges. Rien de
        tout cela n’est compliqué, il ne faut simplement rien laisser passer. Voici tout, dans l’ordre
        où cela arrive.
      </Perex>

      <Shrnuti>
        <li>31/12 : relevés des compteurs et bilan clôturé des recettes et dépenses de 2026.</li>
        <li>Janvier : inflation de 2026, notification de l’augmentation du loyer, déclaration de taxe foncière avant le 1/2.</li>
        <li>1/4 sur papier, 3/5 par voie électronique : déclaration de revenus pour 2026.</li>
        <li>30/4 : régularisation des charges de 2026 remise aux locataires.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="terminy">Les échéances du premier semestre 2027</H2>
      <Tabulka
        hlavicka={['Échéance', 'Quoi', 'Qui est concerné']}
        radky={[
          ['31 décembre 2026', 'relevés des compteurs d’eau et de chaleur', 'ceux qui régularisent les charges par année civile'],
          ['mi-janvier', 'le ČSÚ publie l’inflation moyenne de 2026', 'ceux qui ont une clause d’indexation'],
          ['1er février 2027', 'déclaration de taxe foncière', 'uniquement ceux qui ont acheté, vendu ou transformé un bien en 2026'],
          ['1er avril 2027', 'déclaration de revenus sur papier', 'les bailleurs au-dessus du seuil de déclaration'],
          ['30 avril 2027', 'remettre la régularisation des charges de 2026', 'ceux qui perçoivent des provisions pour charges'],
          ['3 mai 2027', 'déclaration de revenus par voie électronique', 'ceux qui déclarent via la boîte de données ou le portail'],
          ['31 mai 2027', 'échéance de la taxe foncière', 'tous les propriétaires'],
          ['1er juillet 2027', 'déclaration avec un conseiller fiscal', 'ceux qui passent par un conseiller fiscal ou un avocat'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Quand la fin d’un délai tombe un week-end ou un jour férié, elle est reportée au jour ouvré
          suivant. D’où, cette année, le 1er février au lieu du 31 janvier et le 3 mai au lieu du 1er mai.
          Par précaution, vérifiez les dates dans le calendrier fiscal de l’administration fiscale
          (Finanční správa).
        </p>
      </Ramecek>

      <H2 id="prosinec">Avant le 31 décembre</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Relevés des compteurs.</strong> Si vous régularisez les charges par année civile,
          relevez les compteurs d’eau et de chaleur au 31 décembre et photographiez-les avec la date.
          Une photo évite une dispute sur chaque mètre cube. Plus de détails dans l’entrée
          du glossaire <OdkazHeslo slug="odecet-meridel">relevé des compteurs</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Vérifiez les paiements de toute l’année.</strong> Chaque mois, pour chaque
          appartement : l’échéancier face à ce qui est arrivé. Un impayé de mars se récupère facilement
          en avril, beaucoup moins en janvier de l’année suivante.
        </Polozka>
        <Polozka>
          <strong>Rassemblez les justificatifs de dépenses.</strong> Factures de réparations, assurance,
          fonds de travaux, intérêts d’emprunt. Si vous déduisez les frais réels, pas de justificatif,
          pas de dépense. Tout ce qui compte est détaillé dans l’article
          sur les <OdkazClanek slug="vydaje-z-pronajmu">frais réels</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Menues réparations.</strong> Le plafond annuel se calcule par année civile. En janvier,
          il repart de zéro pour le locataire. Les plafonds applicables depuis 2026 sont dans l’article
          sur les <OdkazClanek slug="drobne-opravy">menues réparations</OdkazClanek>.
        </Polozka>
      </Seznam>

      <H2 id="leden">En janvier</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Inflation et augmentation du loyer.</strong> Si votre bail contient une
          <OdkazHeslo slug="inflacni-dolozka"> clause d’indexation sur l’inflation</OdkazHeslo>, attendez
          le taux d’inflation annuel moyen que le ČSÚ publie à la mi-janvier. Notifiez ensuite par écrit
          au locataire le nouveau montant et la date à partir de laquelle il s’applique, exactement selon
          la clause. Sans clause, la procédure légale s’applique. Je détaille les deux dans l’article
          <OdkazClanek slug="zvyseni-najmu"> sur l’augmentation du loyer</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Taxe foncière.</strong> Vous ne déposez la déclaration qu’en cas de changement, par
          exemple si vous avez acheté un appartement en 2026. Le délai est le 1er février 2027. Si rien
          n’a changé, vous ne déposez rien et payez simplement avant le 31 mai. Les communes peuvent
          modifier le coefficient local, donc le montant peut changer même si vous n’avez rien déposé.
          Plus de détails dans l’article sur la <OdkazClanek slug="dan-z-nemovitych-veci">taxe foncière</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Provisions pour charges pour 2027.</strong> Les prix de l’énergie changent en janvier.
          Si vous savez que les provisions ne suffiront pas, ajustez-les tout de suite, pas après la
          régularisation. Comment calculer et notifier la nouvelle provision est expliqué dans l’article
          sur les <OdkazClanek slug="zalohy-na-sluzby">provisions pour charges</OdkazClanek>.
        </Polozka>
      </Seznam>

      <H2 id="jaro">De février à avril</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Déclaration de revenus pour 2026.</strong> Choisissez entre le forfait de 30 % et les
          frais réels, additionnez les revenus appartement par appartement et déposez la déclaration
          avant le 1er avril, ou avant le 3 mai par voie électronique. La marche à suivre est dans
          l’article sur l’<OdkazClanek slug="dane-z-pronajmu">imposition des revenus locatifs</OdkazClanek>,
          ce qu’il faut remettre à votre comptable dans l’article
          sur les <OdkazClanek slug="podklady-pro-ucetni">pièces pour le comptable</OdkazClanek>, et vous pouvez
          faire le calcul avec le <OdkazKalkulacka slug="dan-z-pronajmu">calculateur d’impôt sur les revenus locatifs</OdkazKalkulacka>.
        </Polozka>
        <Polozka>
          <strong>Régularisation des charges avant le 30 avril.</strong> Coûts réels face aux provisions,
          répartis selon les compteurs. Le locataire a 30 jours pour contester, et le trop-perçu ou le
          solde à payer est réglé dans les quatre mois suivant la remise. Le
          <OdkazKalkulacka slug="vyuctovani-sluzeb"> calculateur de régularisation</OdkazKalkulacka> vous y aidera.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Le décompte de la copropriété (SVJ) n’arrive souvent qu’en mars ou en avril. N’attendez pas le
          dernier jour avec vos locataires. Le délai du 30 avril s’applique à vous, même si le gestionnaire
          de l’immeuble vous a envoyé les pièces en retard.
        </p>
      </Ramecek>

      <H2 id="plan">Planifiez l’année 2027</H2>
      <Seznam>
        <Polozka>
          <strong>Contrôles techniques :</strong> repérez ceux qui expirent en 2027 et réservez un
          technicien au moins deux mois à l’avance. Le récapitulatif est dans l’article
          sur les <OdkazClanek slug="povinne-revize">contrôles obligatoires</OdkazClanek>.
        </Polozka>
        <Polozka><strong>Fins de baux à durée déterminée :</strong> pour chacun, notez quand vous déciderez de la prolongation. Trois mois de silence après la fin signifient le renouvellement du bail.</Polozka>
        <Polozka><strong>Anniversaires des assurances :</strong> une assurance habitation ou responsabilité civile se modifie ou se résilie en général à sa date anniversaire. Ce qu’un bailleur doit assurer est expliqué dans l’article sur l’<OdkazClanek slug="pojisteni-pronajimaneho-bytu">assurance d’un appartement loué</OdkazClanek>.</Polozka>
        <Polozka><strong>Dépôts de garantie :</strong> vérifiez que pour chaque bail, le montant et la date de réception sont bien enregistrés.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio conserve pour chaque appartement les échéanciers, paiements, dépenses, contrôles,
          assurances et fins de baux. Au passage à la nouvelle année, vous n’avez donc rien à rassembler :
          le bilan annuel et les pièces pour le comptable se téléchargent en un seul export. Housio vous
          prévient par e-mail des baux qui arrivent à échéance et des loyers impayés.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 décembre 2026" zdroje={META.zdroje} />
    </>
  )
}
