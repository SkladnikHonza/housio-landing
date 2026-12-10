import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dan-pri-prodeji-bytu',
  nadpis: 'Impôt sur la vente d’un appartement en Tchéquie : cinq ans, dix ans ou pas du tout',
  perex: 'En 2021, la durée de détention requise est passée de cinq à dix ans — mais uniquement pour les appartements acquis depuis. Pour les plus anciens, la règle des cinq ans s’applique toujours. Quand le produit de la vente est exonéré, que faire si vous ne remplissez pas la condition de durée et comment se calcule la base imposable.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 9,
  sekce: [
    { id: 'tri-cesty', nadpis: 'Trois voies vers l’exonération' },
    { id: 'casovy-test', nadpis: 'La durée de détention : cinq ou dix ans' },
    { id: 'bydliste', nadpis: 'Deux ans de résidence' },
    { id: 'bytova-potreba', nadpis: 'L’argent réinvesti dans votre propre logement' },
    { id: 'zaklad', nadpis: 'Si vous n’êtes pas exonéré : comment se calcule l’impôt' },
    { id: 'chyby', nadpis: 'Quatre erreurs qui coûtent des centaines de milliers de couronnes' },
  ],
  faq: [
    {
      otazka: 'La règle des cinq ans ou celle des dix ans s’applique-t-elle à mon appartement ?',
      odpoved: 'C’est la date d’acquisition du droit de propriété qui compte. Pour les biens acquis jusqu’au 31 décembre 2020, la durée initiale de cinq ans s’applique ; pour ceux acquis à partir du 1er janvier 2021, celle de dix ans. Cela découle de la disposition transitoire de la loi n° 386/2020 Sb.',
    },
    {
      otazka: 'À partir de quand la durée se calcule-t-elle — la signature du contrat ou le cadastre ?',
      odpoved: 'À partir de l’acquisition du droit de propriété, c’est-à-dire des effets juridiques de l’inscription au cadastre. Ceux-ci prennent effet au jour du dépôt de la demande d’inscription, et non au jour où le cadastre a statué. La date de signature du contrat de vente n’est pas déterminante en soi.',
    },
    {
      otazka: 'Dois-je déclarer la vente si elle est exonérée ?',
      odpoved: 'Un revenu exonéré ne figure pas dans la déclaration de revenus. Attention toutefois à l’obligation de notification pour les revenus exonérés de plus de 5 millions de couronnes — vous la remplissez par une notification distincte adressée à l’administration fiscale, et non par la déclaration.',
    },
    {
      otazka: 'L’impôt sur l’acquisition de biens immobiliers est-il encore dû ?',
      odpoved: 'Non. Il a été supprimé par la loi n° 386/2020 Sb., et les obligations pour lesquelles le délai de déclaration a expiré à partir du 31 mars 2020 ont aussi disparu. L’acheteur ne paie donc plus rien des quatre pour cent du prix.',
    },
    {
      otazka: 'Et si je vends l’appartement à perte ?',
      odpoved: 'La perte sur la vente d’un bien immobilier selon le § 10 ne peut pas être imputée sur d’autres catégories de revenus. Elle peut seulement être compensée avec un autre revenu de même nature la même année — c’est-à-dire avec le gain d’une autre vente.',
    },
    {
      otazka: 'La durée est-elle réduite si j’ai hérité de l’appartement ?',
      odpoved: 'En cas d’héritage d’un parent en ligne directe ou d’un époux, la durée est réduite de la période pendant laquelle le défunt a été propriétaire du bien de façon prouvable. Pour les autres défunts, elle n’est pas réduite.',
    },
  ],
  zdroje: [
    '§ 4, alinéa 1, lettres a) et b), de la loi sur l’impôt sur le revenu',
    'loi n° 386/2020 Sb. (suppression de l’impôt sur l’acquisition, dispositions transitoires)',
    '§ 10 et § 38v de la loi sur l’impôt sur le revenu',
  ],
}

export default function DanPriProdejiBytu() {
  return (
    <>
      <Perex>
        La plupart des ventes d’appartement sont exonérées d’impôt. Mais « la plupart » est une maigre consolation quand vous
        n’en faites justement pas partie — pour un appartement à cinq millions, il s’agit de centaines de milliers de couronnes.
      </Perex>

      <Shrnuti>
        <li>Acquis jusqu’à fin 2020 → durée de détention de 5 ans. Depuis 2021 → 10 ans.</li>
        <li>Deux ans de résidence dans l’appartement exonèrent, quelle que soit la durée de détention.</li>
        <li>Réinvestir l’argent dans votre propre logement exonère même si la durée n’est pas atteinte.</li>
        <li>L’impôt sur l’acquisition de biens immobiliers a été supprimé, l’acheteur ne paie rien.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="tri-cesty">Trois voies vers l’exonération</H2>
      <P>
        La loi prévoit trois motifs distincts pour lesquels vous n’avez pas à imposer le produit de la vente. Il suffit d’en remplir
        un seul.
      </P>
      <Tabulka
        hlavicka={['Voie', 'Condition', 'Où dans la loi']}
        radky={[
          ['Durée de détention', 'vous avez été propriétaire 5 ou 10 ans selon la date d’acquisition', '§ 4, al. 1, let. b)'],
          ['Résidence', 'vous avez résidé dans l’appartement les 2 dernières années avant la vente', '§ 4, al. 1, let. a)'],
          ['Besoin de logement', 'vous utilisez l’argent pour votre propre logement', '§ 4, al. 1, let. a) et b)'],
        ]}
      />
      <P>
        Pour un appartement d’investissement où vous n’avez jamais habité et dont vous voulez utiliser l’argent ailleurs, il ne reste
        qu’une seule voie — la durée de détention. C’est pourquoi on en parle le plus.
      </P>

      <H2 id="casovy-test">La durée de détention : cinq ou dix ans</H2>
      <P>
        Jusqu’en 2020, la durée de détention requise (časový test) était de cinq ans. La loi n° 386/2020 Sb. l’a portée à dix ans à partir du 1er janvier 2021.
        L’essentiel tient à sa disposition transitoire : pour un bien acquis
        <strong> avant</strong> l’entrée en vigueur de la modification, l’exonération s’applique selon la version antérieure.
      </P>
      <Ramecek druh="priklad">
        <p>
          Appartement acheté en septembre 2019 → la règle des cinq ans s’applique, la vente est exonérée depuis septembre 2024.<br />
          Appartement acheté en février 2021 → la règle des dix ans s’applique, la vente ne sera exonérée qu’à partir de février 2031.<br />
          Deux voisins, des appartements presque identiques, cinq ans d’écart.
        </p>
      </Ramecek>
      <P>
        La durée se calcule à partir de l’<strong>acquisition du droit de propriété</strong>, c’est-à-dire, pour un bien
        inscrit au cadastre, le jour où l’inscription a pris effet juridiquement — soit le jour du dépôt de la demande
        d’inscription. Pas le jour de la signature du contrat de vente, ni le jour où le cadastre a statué.
      </P>
      <Ramecek druh="pozor">
        <p>
          Le <Zakon>§ 4</Zakon> prévoit pour les deux durées une exception que l’on oublie : l’exonération ne
          s’applique pas aux biens qui sont ou ont été, pendant la période déterminante, inscrits à l’actif professionnel.
          Pour la règle des cinq ans, il s’agit de 2 ans après leur sortie de l’actif ; pour celle des dix ans, de 10 ans avant
          la vente. Si l’appartement faisait partie de votre actif professionnel en tant que travailleur indépendant (OSVČ), tenez-en compte à part.
        </p>
      </Ramecek>

      <H2 id="bydliste">Deux ans de résidence</H2>
      <P>
        La deuxième voie concerne votre propre logement : si vous avez eu votre <strong>résidence dans l’appartement pendant au moins 2 ans
        juste avant la vente</strong>, le revenu est exonéré, quelle que soit la durée pendant laquelle
        vous en êtes propriétaire.
      </P>
      <P>
        La résidence (bydliště) n’est pas la même chose que la résidence permanente déclarée auprès des autorités (trvalý pobyt). C’est le lieu où vous séjournez
        réellement avec l’intention d’y vivre — la résidence déclarée n’est qu’une preuve parmi d’autres. L’administration fiscale regarde
        aussi où arrive votre courrier, où sont vos contrats d’énergie et où vous avez réellement vécu.
      </P>
      <P>
        Pour un appartement d’investissement, cette voie n’entre généralement pas en ligne de compte. Je la mentionne parce qu’elle
        est utile quand vous devez décider lequel de deux appartements vendre.
      </P>

      <H2 id="bytova-potreba">L’argent réinvesti dans votre propre logement</H2>
      <P>
        La troisième voie est un frein de secours : même si vous ne remplissez pas la condition de durée, le revenu est exonéré si vous
        <strong> utilisez les fonds obtenus pour votre propre logement</strong>.
      </P>
      <Seznam>
        <Polozka>
          <strong>Il doit s’agir de votre propre besoin de logement</strong>, pas d’un appartement pour vos enfants ou vos parents,
          ni d’un nouvel appartement d’investissement.
        </Polozka>
        <Polozka>
          <strong>L’utilisation est soumise à des délais</strong> et doit être notifiée à l’administration fiscale.
          C’est le point où une consultation avec un conseiller fiscal vaut la peine avant de signer
          le contrat de vente — pas en mars, au moment de la déclaration.
        </Polozka>
        <Polozka>
          <strong>Le remboursement d’un crédit immobilier</strong> pour votre propre logement est considéré comme un besoin de logement.
          Le remboursement d’un crédit pour un appartement loué, non.
        </Polozka>
      </Seznam>

      <H2 id="zaklad">Si vous n’êtes pas exonéré : comment se calcule l’impôt</H2>
      <P>
        Le revenu non exonéré de la vente d’un bien immobilier fait partie des autres revenus
        selon le <Zakon>§ 10</Zakon>. La base imposable est la différence entre le revenu et les dépenses.
      </P>
      <Tabulka
        hlavicka={['Ce qui se déduit', 'Remarque']}
        radky={[
          ['Le prix d’achat de l’appartement', 'pour un bien hérité ou reçu en donation, la méthode est différente'],
          ['Les frais de réparation et d’entretien effectivement engagés', 'il faut avoir les justificatifs'],
          ['Les améliorations techniques', 'une rénovation qui a augmenté la valeur'],
          ['Les frais liés à la vente', 'commission, expertise, services juridiques'],
          ['Les amortissements, si vous avez amorti l’appartement', 'ce n’est pas un poste supplémentaire — au contraire, le prix d’acquisition est diminué des amortissements pratiqués'],
        ]}
      />
      <P>
        La dernière ligne est essentielle pour les appartements d’investissement. Si vous avez
        <OdkazHeslo slug="odpis"> amorti (odpis)</OdkazHeslo> l’appartement et réduit ainsi l’impôt sur les loyers, cela se répercute
        à la vente — vous ne déduisez que la valeur résiduelle, pas le prix d’acquisition total. L’économie d’impôt réalisée grâce aux amortissements
        est ainsi en partie reprise.
      </P>
      <P>
        Le résultat est imposé au taux correspondant à votre base imposable totale : 15 %, et 23 % au-delà du plafond légal.
        Une vente ponctuelle d’appartement peut d’ailleurs faire passer la base dans la tranche supérieure — c’est exactement la
        situation où il vaut la peine de consulter un conseiller à l’avance.
      </P>

      <H2 id="chyby">Quatre erreurs qui coûtent des centaines de milliers de couronnes</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Calculer la durée à partir de la signature du contrat.</strong> Elle se calcule à partir des effets juridiques de l’inscription.
          Quelques semaines décident si vous êtes dedans ou dehors.
        </Polozka>
        <Polozka>
          <strong>Ignorer la règle de la vente future.</strong> La loi prévoit aussi le cas où la vente
          n’a lieu qu’après l’expiration de la durée, mais où le <strong>contrat de vente future</strong> a été
          conclu plus tôt. L’exonération ne s’applique pas à un tel revenu. Repousser de deux mois la signature du contrat
          de réservation ne suffit donc pas forcément.
        </Polozka>
        <Polozka>
          <strong>Jeter les justificatifs de rénovation.</strong> Les factures d’une nouvelle salle de bains réduisent la base
          imposable. Sans elles, vous payez sur toute la différence. Conservez-les pendant toute la durée de détention.
        </Polozka>
        <Polozka>
          <strong>Oublier de notifier un revenu exonéré.</strong> Un revenu exonéré de plus de
          5 millions de couronnes doit être notifié à l’administration fiscale selon le <Zakon>§ 38v</Zakon>, même s’il n’est pas imposé.
          Un manquement expose à une amende.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Une bonne nouvelle pour finir : <strong>l’impôt sur l’acquisition de biens immobiliers n’existe plus.</strong>{' '}
          Il a été supprimé par la loi n° 386/2020 Sb., et l’acheteur ne paie donc plus rien des quatre pour cent du prix.
          Si quelqu’un vous le signale lors d’une vente, il travaille avec des informations dépassées.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Dans Housio, vous avez pour chaque appartement le prix d’acquisition, le coût de la rénovation et les factures de réparations jointes —
          c’est-à-dire exactement ce que vous déduisez du revenu lors de la vente. L’export vers Excel en fait
          un dossier pour votre conseiller fiscal en quelques secondes, au lieu d’une soirée passée sur des classeurs.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 octobre 2026" zdroje={META.zdroje} />
    </>
  )
}
