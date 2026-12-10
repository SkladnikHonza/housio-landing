import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'garance-najemneho',
  nadpis: 'Loyer garanti par l’État en Tchéquie : faut-il louer via le point de contact logement ?',
  perex: 'Depuis 2026, la loi sur l’aide au logement est en vigueur et, avec elle, le logement avec garantie : un prestataire agréé se porte garant du loyer, des charges et des dommages si vous louez à un ménage en situation d’urgence de logement. Comment cela fonctionne vraiment, ce que couvre la garantie, ses pièges et comment commencer.',
  tema: 'najemne',
  datum: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'co-to-je', nadpis: 'Qu’est-ce que le logement avec garantie' },
    { id: 'kdo-ruci', nadpis: 'Qui est garant : pas le point de contact, mais le prestataire' },
    { id: 'rozsah', nadpis: 'Ce que couvre la garantie et à hauteur de combien' },
    { id: 'podminky', nadpis: 'Conditions : plafond de loyer et durée des contrats' },
    { id: 'postup', nadpis: 'La procédure étape par étape' },
    { id: 'plusy-minusy', nadpis: 'Avantages et inconvénients pour un petit bailleur' },
  ],
  faq: [
    {
      otazka: 'Est-ce directement l’État qui garantit mon loyer ?',
      odpoved: 'Pas directement. C’est le prestataire agréé avec lequel vous concluez un contrat de coopération qui se porte garant. Il peut s’agir d’une commune, d’un prestataire de services sociaux ou d’une agence immobilière ou société de gestion agréée par la région. L’État finance les prestataires au moyen de contributions versées par la région.',
    },
    {
      otazka: 'Combien la garantie couvre-t-elle ?',
      odpoved: 'La loi fixe un minimum : au total, au moins le double du loyer maximal admissible en vigueur à la signature du contrat de coopération. Vous pouvez convenir de davantage avec le prestataire. La garantie ne couvre que la partie de la dette qui n’est pas couverte par le dépôt de garantie ou une assurance.',
    },
    {
      otazka: 'Puis-je demander un loyer au prix du marché ?',
      odpoved: 'Seulement jusqu’au loyer maximal admissible. Celui-ci est calculé par le ministère du Développement régional à partir des prix proposés ou de la carte des loyers au moins une fois par an, et publié sur son site. Pendant la première année du bail, vous ne pouvez pas augmenter le loyer, et pendant toute la durée du contrat de coopération, il ne peut pas dépasser le plafond.',
    },
    {
      otazka: 'Pour combien de temps est-ce que je m’engage ?',
      odpoved: 'Pour le logement avec garantie, le contrat de coopération est conclu pour au moins deux ans ou pour une durée indéterminée, et le bail pour une durée déterminée d’au moins un an. Pour le logement en sous-location, vous louez l’appartement au prestataire pour une durée déterminée d’au moins deux ans.',
    },
    {
      otazka: 'Que se passe-t-il si le locataire ne paie pas et que je ne le signale pas au prestataire ?',
      odpoved: 'Le contrat de coopération doit vous obliger à signaler tout retard de paiement et toute réclamation au plus tard dans les 15 jours. Si vous ne le faites pas à temps, la garantie est réduite du montant en retard. Surveiller les paiements est donc une condition, pas une simple recommandation.',
    },
    {
      otazka: 'Où savoir qui propose le logement avec garantie dans mon district ?',
      odpoved: 'Au point de contact logement, présent depuis septembre 2026 dans la mairie de chaque commune à compétence élargie, et à Prague dans les mairies d’arrondissement. Les agréments des prestataires sont délivrés par l’office régional, qui dispose donc aussi de l’information.',
    },
  ],
  zdroje: [
    'loi n° 175/2025 Sb., relative à l’aide au logement, notamment le § 9 et les § 41 à § 53',
    'loi n° 129/2026 Sb., modifiant la loi relative à l’aide au logement (en vigueur depuis le 1er septembre 2026)',
    'ministère du Développement régional (MMR) : guide pas à pas « Bydlení s garancí » ; page « Zákon o podpoře bydlení » sur mmr.gov.cz',
    '§ 2295 du Code civil',
  ],
}

export default function GaranceNajemneho() {
  return (
    <>
      <Perex>
        « L’État vous garantit le loyer. » C’est ainsi qu’on parle de la loi sur l’aide au logement depuis son
        premier projet. La réalité est un peu plus compliquée. La garantie existe, mais ce n’est pas une administration qui la donne,
        et vous ne l’obtenez pas pour n’importe quel locataire. Voici comment fonctionne le logement avec garantie depuis 2026,
        ce que vous y gagnez et quand cela vaut la peine.
      </Perex>

      <Shrnuti>
        <li>La loi sur l’aide au logement n° 175/2025 Sb. est en vigueur depuis le 1er janvier 2026, sa grande réforme n° 129/2026 Sb. depuis le 1er septembre 2026.</li>
        <li>La garantie n’est pas donnée par le point de contact, mais par un prestataire agréé : commune, service social ou agence immobilière ou société de gestion.</li>
        <li>La garantie couvre le loyer, les charges, les dommages et l’indemnité pour un appartement non libéré, au total au moins le double du loyer maximal admissible.</li>
        <li>En contrepartie, vous acceptez un loyer plus bas (plafond), un engagement plus long et l’obligation de signaler les dettes dans les 15 jours.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">Qu’est-ce que le logement avec garantie</H2>
      <P>
        La loi sur l’aide au logement (zákon o podpoře bydlení) introduit plusieurs « mesures de soutien au logement » pour les ménages
        en situation d’urgence de logement (bytová nouze). Deux d’entre elles, que le ministère du Développement régional (Ministerstvo pro místní rozvoj, MMR) appelle
        globalement <strong>logement avec garantie</strong> (bydlení s garancí), reposent sur des appartements privés :
      </P>
      <Tabulka
        hlavicka={['', 'Logement avec garantie', 'Logement en sous-location']}
        radky={[
          ['À qui vous louez', 'directement au ménage inscrit au registre', 'au prestataire, qui sous-loue l’appartement au ménage'],
          ['Vos contrats', 'contrat de coopération avec le prestataire + bail avec le ménage', 'bail avec le prestataire'],
          ['Qui vous paie le loyer', 'le locataire directement, ou via le prestataire (selon accord)', 'le prestataire'],
          ['Durée minimale', 'coopération 2 ans, bail à durée déterminée d’au moins 1 an', 'bail au prestataire à durée déterminée d’au moins 2 ans'],
          ['Votre sécurité', 'garantie du prestataire', 'le locataire est le prestataire, pas le ménage'],
        ]}
      />
      <P>
        Le locataire n’est pas n’importe qui. C’est un ménage dont le besoin d’une mesure de soutien au logement est inscrit
        au registre. Depuis septembre 2026, l’inscription est décidée par l’Office du travail (Úřad práce ČR), après un
        accompagnement au point de contact logement. Le ménage bénéficie en outre souvent d’une assistance
        au logement : un travailleur social qui l’aide sur la durée à conserver son logement.
      </P>

      <H2 id="kdo-ruci">Qui est garant : pas le point de contact, mais le prestataire</H2>
      <P>
        C’est là que se produisent le plus de confusions. Le <strong>point de contact logement</strong> (kontaktní místo pro bydlení) est la mairie
        d’une commune à compétence élargie (depuis le 1er septembre 2026, de toutes ces communes, à Prague 22 mairies d’arrondissement). Il conseille
        toute personne qui a un problème de logement et coordonne les mesures de soutien. Mais il ne gère pas lui-même
        d’appartements et ne vous garantit pas le loyer.
      </P>
      <P>
        Le garant, c’est le <strong>prestataire</strong> (poskytovatel), c’est-à-dire une personne agréée par l’office régional. Selon
        la loi, il peut s’agir d’un prestataire de services sociaux enregistré, d’une agence immobilière ou d’une société de gestion
        justifiant d’au moins trois ans d’expérience dans le secteur, d’une commune, d’un arrondissement ou d’une région. Les agréments de plus grande
        portée (à partir de 11 appartements) sont réservés aux communes, aux régions et aux prestataires expérimentés.
      </P>
      <P>
        Le prestataire reçoit pour cela de la région des <strong>contributions</strong> sur fonds publics, avec lesquelles il
        couvre aussi les impayés et les dommages. La « garantie de l’État » est donc une garantie du prestataire, financée
        par l’État. Conséquence pratique pour vous : la garantie n’est solide que dans la mesure où le prestataire
        avec lequel vous signez l’est.
      </P>
      <Ramecek druh="pozor">
        <p>
          En tant que bailleur privé, vous ne pouvez pas vous inscrire seul dans le système. C’est le prestataire qui inscrit l’appartement au registre
          des logements, avec votre accord écrit. Sans prestataire dans votre district, pas de
          garantie.
        </p>
      </Ramecek>

      <H2 id="rozsah">Ce que couvre la garantie et à hauteur de combien</H2>
      <P>
        Le contrat de coopération oblige le prestataire à vous rembourser les dettes de la personne aidée
        (<Zakon>§ 42 de la loi sur l’aide au logement</Zakon>) :
      </P>
      <Seznam>
        <Polozka><strong>le loyer,</strong></Polozka>
        <Polozka><strong>les coûts des services</strong> (provisions, solde dû du décompte),</Polozka>
        <Polozka>
          <strong>l’indemnité selon le § 2295 du Code civil</strong>, c’est-à-dire un montant égal au loyer
          pour la période pendant laquelle le locataire n’a pas restitué l’appartement après la fin du bail,
        </Polozka>
        <Polozka><strong>les dommages causés à l’appartement ou à son équipement.</strong></Polozka>
      </Seznam>
      <H3>Montant de la garantie</H3>
      <P>
        La loi ne fixe qu’un minimum : au total, <strong>au moins le double du loyer maximal
        admissible</strong> en vigueur au jour de la conclusion du contrat de coopération. Vous pouvez convenir de davantage avec le prestataire,
        selon ses conditions. La garantie ne s’applique en outre qu’à la partie de la dette
        qui n’est pas couverte par le <OdkazClanek slug="jistota-kauce">dépôt de garantie</OdkazClanek> ou une assurance.
        Le prestataire garantit aussi les dettes nées pendant la durée du contrat, même après la fin de celui-ci.
      </P>
      <Ramecek druh="priklad">
        <p>
          Appartement de 50 m² dans un district où le loyer maximal admissible s’élève à 260 CZK/m² (chiffre purement
          illustratif, le chiffre réel est publié par le MMR). Le plafond de loyer est de 13 000 CZK. Le minimum légal de la
          garantie est de 26 000 CZK. Le locataire cesse de payer, la dette sur trois mois atteint 39 000 CZK et vous avez
          un dépôt de garantie de 26 000 CZK. Le dépôt est imputé en premier, les 13 000 CZK restants sont payés par le prestataire.
        </p>
      </Ramecek>
      <H3>Attention aux 15 jours</H3>
      <P>
        Si le locataire vous paie directement, le contrat de coopération doit vous obliger à signaler
        au prestataire chaque retard de paiement et chaque réclamation <strong>au plus tard dans les 15
        jours</strong> (<Zakon>§ 43</Zakon>). Si vous ne le faites pas à temps, la garantie est réduite du montant
        en retard. Vous devez aussi signaler dans les 15 jours toute modification du loyer. Celui qui ne contrôle
        les paiements qu’une fois par trimestre perdra une partie de la garantie.
      </P>

      <H2 id="podminky">Conditions : plafond de loyer et durée des contrats</H2>
      <H3>Le loyer maximal admissible</H3>
      <P>
        À la signature du contrat, le loyer ne peut pas dépasser le <strong>loyer maximal admissible</strong> (nejvyšší přípustné nájemné)
        (<Zakon>§ 9</Zakon>). Il se calcule en multipliant la surface de plancher de l’appartement par la valeur de loyer
        que le ministère du Développement régional fixe au moins une fois par an à partir des prix proposés
        ou de la carte des loyers du ministère des Finances. Les valeurs sont établies par circonscription de commune
        à compétence élargie et par catégorie de taille d’appartement ; Prague a une valeur unique. Elles sont publiées par
        le MMR sur son site.
      </P>
      <P>
        Le plafond doit se rapprocher du loyer usuel local. Pour un appartement supérieur à la moyenne du marché, vous
        obtiendrez toutefois moins que sur le marché libre. Comparez avec ce qu’indique
        l’article sur le <OdkazClanek slug="vyse-najemneho">montant du loyer</OdkazClanek>.
      </P>
      <H3>Augmentation du loyer</H3>
      <Seznam>
        <Polozka>pendant la <strong>première année du bail</strong>, vous ne pouvez pas augmenter le loyer,</Polozka>
        <Polozka>pendant toute la durée du contrat de coopération, le loyer ne peut pas dépasser le loyer maximal admissible,</Polozka>
        <Polozka>
          pour le reste, les règles ordinaires d’<OdkazClanek slug="zvyseni-najmu">augmentation du loyer</OdkazClanek> prévues
          par le Code civil s’appliquent.
        </Polozka>
      </Seznam>
      <H3>Appartement et durée des contrats</H3>
      <Seznam>
        <Polozka>l’appartement doit respecter des normes fonctionnelles de base et passer un contrôle sur place,</Polozka>
        <Polozka>vous ne devez avoir aucune dette de fonds de travaux ou de charges envers la copropriété ou le gestionnaire de l’immeuble,</Polozka>
        <Polozka>l’emplacement de l’appartement ne doit pas aggraver l’exclusion sociale dans le quartier,</Polozka>
        <Polozka>
          contrat de coopération d’au moins 2 ans ou à durée indéterminée, bail
          à <OdkazHeslo slug="doba-urcita">durée déterminée</OdkazHeslo> d’au moins 1 an,
        </Polozka>
        <Polozka>pour le logement en sous-location, bail au prestataire à durée déterminée d’au moins 2 ans.</Polozka>
      </Seznam>

      <H2 id="postup">La procédure étape par étape</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Renseignez-vous sur les prestataires du logement avec garantie dans votre district.</strong> Demandez au
          point de contact logement de la mairie de la commune à compétence élargie ou à l’office
          régional, qui délivre les agréments.
        </Polozka>
        <Polozka>
          <strong>Négociez les conditions.</strong> Logement avec garantie ou logement en sous-location ? Quel montant
          de garantie, qui s’occupe des réparations, le locataire vous paie-t-il directement ou via le prestataire ? Tout
          cela doit être réglé par le contrat de coopération.
        </Polozka>
        <Polozka>
          <strong>Inscription de l’appartement au registre.</strong> Elle est déposée par le prestataire avec votre accord écrit,
          des photos et les données de l’appartement. Vous justifiez de l’absence de dettes envers la copropriété. Suit un contrôle des documents et de l’appartement
          sur place. L’appartement n’a pas besoin d’être vide à ce moment-là.
        </Polozka>
        <Polozka>
          <strong>Choix du ménage.</strong> Le prestataire vous propose gratuitement un locataire
          inscrit au registre, en coopération avec le point de contact et l’assistance.
        </Polozka>
        <Polozka>
          <strong>Signature des contrats.</strong> Contrat de coopération avec le prestataire et bail
          avec le ménage, ou, pour le logement en sous-location, bail avec le prestataire. Vérifiez aussi
          les mentions habituelles d’un <OdkazClanek slug="najemni-smlouva">bail</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Le bail suit son cours.</strong> Vous surveillez les paiements et signalez dans les 15 jours les retards et les réclamations.
          Le prestataire vous informe dans les 15 jours des problèmes dont il a connaissance par ailleurs, et du traitement
          des réclamations dans les 5 jours ouvrables.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Le système est nouveau. Les prestataires demandent leur agrément depuis janvier 2026, et le ministère lui-même prévoyait
          que les premiers ménages emménageraient au plus tôt en septembre 2026. Dans de nombreux districts, le
          prestataire ne fait donc que commencer, ou n’existe pas encore. Faites confirmer par écrit les conditions concrètes, qui
          varient d’un prestataire à l’autre au-delà de la loi.
        </p>
      </Ramecek>

      <H2 id="plusy-minusy">Avantages et inconvénients pour un petit bailleur</H2>
      <Tabulka
        hlavicka={['Ce que vous gagnez', 'Ce que vous donnez en échange']}
        radky={[
          ['une garantie pour le loyer, les charges, les dommages et l’appartement non libéré', 'un loyer plafonné, sans augmentation la première année'],
          ['le prestataire vous trouve gratuitement un locataire', 'vous ne choisissez pas tout à fait librement le locataire : c’est un ménage en situation d’urgence de logement'],
          ['une assistance qui règle les problèmes du ménage avant qu’ils ne deviennent des dettes', 'un engagement d’au moins 1 à 2 ans'],
          ['en sous-location, vous ne traitez qu’avec le prestataire', 'l’obligation de signaler retards et réclamations dans les 15 jours, sinon la garantie diminue'],
          ['une location stable sans chercher de nouveaux locataires', 'la garantie est plafonnée et peut ne pas suffire en cas de gros dommage'],
        ]}
      />
      <H3>Quand cela a du sens</H3>
      <Seznam>
        <Polozka>l’appartement est plutôt moyen et le loyer du marché ne s’écarte guère du plafond,</Polozka>
        <Polozka>il reste vide ou les locataires s’y succèdent souvent,</Polozka>
        <Polozka>vous voulez une location stable pendant des années et travailler avec un travailleur social ne vous dérange pas,</Polozka>
        <Polozka>un prestataire en qui vous avez confiance est actif dans le district.</Polozka>
      </Seznam>
      <H3>Quand plutôt pas</H3>
      <Seznam>
        <Polozka>un appartement haut de gamme dont le loyer serait fortement réduit par le plafond,</Polozka>
        <Polozka>un appartement dont vous aurez besoin pour vous-même ou pour le vendre d’ici deux ans,</Polozka>
        <Polozka>vous n’avez pas le temps de surveiller les paiements et de signaler les dettes à temps.</Polozka>
      </Seznam>
      <P>
        Quoi que vous décidiez, la base reste la même : <OdkazClanek slug="provereni-najemnika">vérifier
        le locataire</OdkazClanek>, avoir un dépôt de garantie raisonnable et savoir
        quoi faire quand <OdkazClanek slug="neplatici-najemnik">le locataire ne paie pas</OdkazClanek>.
        La garantie réduit le risque, mais ne gère pas l’appartement à votre place.
      </P>

      <Ramecek druh="housio">
        <p>
          Le délai de 15 jours pour signaler une dette, c’est précisément là que la garantie se perd. Pour chaque bail, Housio
          tient l’échéancier des paiements et l’historique de la dette mois par mois, et dans les formules payantes, il vous avertit par e-mail quand le loyer n’arrive pas. Vous avez ainsi les chiffres sous la main pour le signalement au prestataire.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 décembre 2026" zdroje={META.zdroje} />
    </>
  )
}
