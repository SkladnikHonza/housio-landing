import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zvyseni-najmu',
  nadpis: 'Augmenter le loyer en Tchéquie en 2026 : clause d’indexation et procédure légale',
  perex: 'Quand une simple notification suffit, quand il vous faut l’accord du locataire, pourquoi il existe un plafond de vingt pour cent sur trois ans et combien de temps prend toute l’augmentation. Avec un modèle de proposition et cinq erreurs qui font tomber l’augmentation.',
  tema: 'najemne',
  datum: '2026-10-01',
  minut: 9,
  sekce: [
    { id: 'kdy', nadpis: 'Quand pouvez-vous augmenter le loyer' },
    { id: 'dolozka', nadpis: 'Clause d’indexation : comment la rédiger et comment calculer' },
    { id: 'postup', nadpis: 'La procédure du § 2249 étape par étape' },
    { id: 'strop', nadpis: 'Plafond de 20 % sur trois ans et règle d’une fois par an' },
    { id: 'soud', nadpis: 'Quand le locataire refuse ou ne répond pas' },
    { id: 'zalohy', nadpis: 'Les provisions pour charges se modifient tout autrement' },
    { id: 'chyby', nadpis: 'Cinq erreurs qui rendent l’augmentation invalide' },
  ],
  faq: [
    {
      otazka: 'Puis-je augmenter le loyer d’un bail à durée déterminée ?',
      odpoved: 'Oui. La procédure du § 2249 comme la clause d’indexation fonctionnent de la même manière pour un bail à durée déterminée ou indéterminée. La seule différence, c’est que pour un bail court d’un an, il vaut généralement mieux attendre et convenir du nouveau montant directement dans le bail suivant.',
    },
    {
      otazka: 'Le locataire doit-il accepter l’augmentation ?',
      odpoved: 'Vous ne pouvez pas augmenter son loyer unilatéralement. Mais s’il ne répond pas favorablement à votre proposition écrite dans les deux mois, vous disposez de trois mois supplémentaires pour demander au tribunal de fixer lui-même le montant du loyer. Le tribunal fixe alors le loyer jusqu’au niveau habituel dans la localité.',
    },
    {
      otazka: 'À quelle fréquence puis-je augmenter le loyer ?',
      odpoved: 'Une proposition faite moins d’un an après la dernière augmentation n’est pas prise en compte. En pratique, c’est donc une fois tous les douze mois — et toujours dans la limite d’un plafond de vingt pour cent cumulé sur les trois dernières années.',
    },
    {
      otazka: 'Que se passe-t-il si le locataire ne réagit pas du tout à la proposition ?',
      odpoved: 'Le silence vaut refus, pas accord. À l’expiration des deux mois, un délai de trois mois court pour saisir le tribunal. Si vous le laissez expirer, vous devez recommencer avec une nouvelle proposition.',
    },
    {
      otazka: 'Le plafond de 20 % s’applique-t-il aussi avec une clause d’indexation ?',
      odpoved: 'Non. Le plafond est lié à la procédure légale. Si vous avez convenu dans le bail de la manière dont le loyer évolue, on suit le bail et le § 2249 ne s’applique pas. C’est pourquoi une clause bien rédigée est plus avantageuse pour le bailleur.',
    },
  ],
  zdroje: ['§ 2249 et § 2250 du Code civil', 'décret gouvernemental n° 453/2013 Sb.'],
}

export default function ZvyseniNajmu() {
  return (
    <>
      <Perex>
        On n’augmente pas le loyer en inscrivant simplement un montant plus élevé sur le prochain avis d’échéance. Tout dépend
        d’une seule chose — avez-vous une clause d’indexation (inflační doložka) dans le bail ? Si ce n’est pas le cas, c’est une procédure précise
        du Code civil qui s’applique, avec ses délais, son plafond et ses conséquences si vous ne la respectez pas.
      </Perex>

      <Shrnuti>
        <li>Une clause d’indexation dans le bail prime sur la loi et n’est pas soumise au plafond de vingt pour cent.</li>
        <li>Sans clause, il vous faut une proposition écrite, deux mois pour la réponse et de la patience — le nouveau loyer s’applique au plus tôt à partir du troisième mois.</li>
        <li>L’augmentation, ajoutée aux augmentations des trois dernières années, ne doit pas dépasser 20 %.</li>
        <li>Vous ne pouvez faire une nouvelle proposition qu’un an au plus tôt après la précédente.</li>
        <li>Les provisions pour charges n’ont rien à voir avec le loyer et se modifient séparément.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Quand pouvez-vous augmenter le loyer</H2>
      <P>
        Tout dépend de ce que prévoit votre bail. Il y a trois cas de figure, et chacun mène ailleurs.
      </P>
      <Tabulka
        hlavicka={['Ce que prévoit le bail', 'Ce qui s’applique', 'Combien de temps cela prend']}
        radky={[
          ['Clause d’indexation', 'On suit la clause, la procédure légale ne s’applique pas', 'Une notification et c’est fait'],
          ['Rien sur les augmentations', 'Le § 2249 s’applique — proposition, délais, plafond de 20 %', 'Au moins 3 mois'],
          ['Augmentation exclue', 'Pas d’augmentation unilatérale, seulement d’un commun accord', 'Selon l’accord'],
        ]}
      />
      <P>
        Attention à un point que beaucoup de bailleurs négligent : la clause d’augmentation n’a pas besoin
        d’être intitulée « clause d’indexation ». N’importe quelle phrase indiquant comment le loyer évolue dans le temps suffit —
        et c’est elle que l’on suit.
      </P>

      <H2 id="dolozka">Clause d’indexation : comment la rédiger et comment calculer</H2>
      <P>
        La clause d’indexation est la voie la plus nette. Le locataire sait à l’avance à quoi s’attendre, vous n’avez rien
        à négocier et le plafond de vingt pour cent ne s’applique pas. Une clause bien rédigée précise toujours
        quatre éléments.
      </P>
      <Seznam>
        <Polozka><strong>Sur quelle base</strong> le loyer augmente — le plus souvent l’indice des prix à la consommation publié par l’Office tchèque de statistique (Český statistický úřad, ČSÚ).</Polozka>
        <Polozka><strong>Sur quelle période</strong> l’indice est pris en compte — typiquement le taux d’inflation de l’année civile précédente.</Polozka>
        <Polozka><strong>À partir de quand</strong> le nouveau montant s’applique — à partir de janvier, ou de la date anniversaire du bail.</Polozka>
        <Polozka><strong>Comment le locataire en est informé</strong> — par écrit, avec le calcul.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          « Le loyer est augmenté chaque année au 1er janvier du taux d’inflation exprimé par la hausse de l’indice moyen
          des prix à la consommation de l’année civile précédente, publié par l’Office tchèque de
          statistique. Le bailleur communique par écrit au locataire le nouveau montant du loyer au plus tard le 31 janvier,
          calcul à l’appui. À défaut de communication, le loyer reste inchangé. »
        </p>
      </Ramecek>
      <Ramecek druh="priklad">
        <p>
          Loyer de 20 000 CZK, inflation de l’année précédente de 3,1 % (chiffre purement illustratif, le chiffre réel
          est publié par le ČSÚ). Le nouveau loyer est de 20 000 × 1,031 = <strong>20 620 CZK</strong>.
        </p>
        <p>
          Les provisions pour charges ne changent pas pour autant — elles dépendent de la consommation réelle, pas de l’inflation.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Une clause qui dit seulement « le loyer augmente chaque année de l’inflation » est souvent source
          de litige en pratique : on ne sait pas de quelle inflation il s’agit, sur quelle période ni à partir de quand le nouveau loyer s’applique.
          En cas de litige, une clause ambiguë s’interprète plutôt en faveur du locataire, en tant que partie faible.
        </p>
      </Ramecek>

      <H2 id="postup">La procédure du § 2249 étape par étape</H2>
      <P>
        Vous n’avez pas de clause ? La loi ne vous permet pas d’augmenter le loyer unilatéralement, mais elle vous offre une voie pour
        parvenir à un loyer plus élevé même sans l’accord du locataire. Simplement, cela prend du temps et obéit à des règles.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Renseignez-vous sur les loyers comparables.</strong> Vous pouvez proposer au maximum le montant
          habituel dans la localité et à ce moment pour des appartements comparables. Les critères de comparabilité sont décrits par le décret
          gouvernemental n° 453/2013 Sb. — en pratique, il suffit d’imprimer trois offres actuelles de même localisation,
          taille et état, et de les joindre à la proposition.
        </Polozka>
        <Polozka>
          <strong>Rédigez une proposition écrite.</strong> Elle doit indiquer clairement le <em>montant concret</em> du nouveau
          loyer et justifier que les conditions sont remplies. Une proposition qui n’indique pas le montant ou ne justifie pas
          les conditions n’est pas prise en compte — elle ne fait donc courir aucun délai.
        </Polozka>
        <Polozka>
          <strong>Remettez-la de façon prouvable.</strong> Par lettre recommandée, par boîte de données (datová schránka) ou contre signature.
          Tous les délais courent à partir de la remise, vous devez donc savoir exactement quand elle est arrivée.
        </Polozka>
        <Polozka>
          <strong>Attendez deux mois.</strong> C’est le délai dont dispose le locataire pour répondre par écrit. S’il accepte,
          le nouveau loyer s’applique à partir du troisième mois civil suivant la réception de la proposition.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          La proposition parvient au locataire le 10 février. Le délai de réponse court jusqu’au 10 avril.
          S’il accepte, le nouveau loyer s’applique <strong>à partir du 1er mai</strong> — soit à partir du troisième
          mois civil suivant la réception de la proposition. Entre la proposition et le premier paiement plus élevé, il s’écoule près d’un trimestre.
        </p>
      </Ramecek>

      <H2 id="strop">Plafond de 20 % sur trois ans et règle d’une fois par an</H2>
      <P>
        Deux limites qui sont le plus souvent négligées :
      </P>
      <Seznam>
        <Polozka>
          <strong>L’augmentation proposée, ajoutée aux augmentations des trois dernières années, ne doit pas dépasser 20 %.</strong>{' '}
          Le but est d’éviter qu’un locataire soit attiré par un loyer bas qui grimperait ensuite brutalement.
        </Polozka>
        <Polozka>
          <strong>Une proposition faite moins d’un an après la dernière augmentation n’est pas prise en compte.</strong>{' '}
          Vous pouvez donc augmenter le loyer au maximum une fois tous les douze mois.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Le loyer est de 20 000 CZK. Il y a deux ans, vous l’avez fait passer de 18 000 CZK. Par prudence, calculez le plafond
          de 20 % à partir du loyer d’avant cette hausse : 18 000 × 1,2 = 21 600 CZK. Cette année, vous pouvez donc proposer
          au maximum <strong>21 600 CZK</strong> — et seulement si les appartements comparables du quartier atteignent ce niveau.
        </p>
        <p>
          Dans un an, cette ancienne augmentation sortira de la fenêtre de trois ans et la marge se rouvrira.
        </p>
      </Ramecek>

      <H2 id="soud">Quand le locataire refuse ou ne répond pas</H2>
      <P>
        Le silence ne vaut pas accord. Si le locataire ne vous communique pas son accord par écrit dans les deux mois, vous avez
        <strong> trois mois supplémentaires</strong> pour demander au tribunal de fixer le montant du loyer.
        Le tribunal le fixe jusqu’au niveau habituel dans la localité, et sa décision a un effet rétroactif.
      </P>
      <P>
        Le délai de trois mois est un délai de forclusion. Si vous le laissez expirer, toute la procédure recommence à partir d’une nouvelle
        proposition — et entre-temps, la règle annuelle continue aussi de courir.
      </P>
      <Ramecek druh="pozor">
        <p>
          N’augmentez jamais le loyer en envoyant simplement un avis d’échéance plus élevé. Le locataire continuera à bon droit de vous payer
          le montant initial, et vous ne pourrez pas recouvrer la différence. Pire encore, cela crée l’apparence
          d’une dette, sur la base de laquelle vous pourriez donner un congé nul.
        </p>
      </Ramecek>

      <H2 id="zalohy">Les provisions pour charges se modifient tout autrement</H2>
      <P>
        Les provisions pour l’eau, le chauffage ou l’électricité n’ont rien à voir avec l’augmentation du loyer. Vous pouvez les modifier
        séparément lorsque le prix du service, la consommation ou le nombre de personnes dans l’appartement change — typiquement après
        une régularisation qui montre que la provision actuelle ne suffisait pas. Il suffit de notifier la modification par écrit
        et de la justifier, le plus souvent justement en renvoyant à la dernière régularisation.
      </P>
      <P>
        Je détaille cela dans l’article <OdkazClanek slug="vyuctovani-sluzeb">Régularisation des charges</OdkazClanek>,
        qui traite aussi des délais et de la pénalité de retard. En pratique, il est commode d’inscrire le nouveau montant des provisions
        dans la <OdkazClanek slug="evidencni-list">fiche de loyer (evidenční list)</OdkazClanek>, qui peut être modifiée
        sans avenant au bail.
      </P>

      <H2 id="chyby">Cinq erreurs qui rendent l’augmentation invalide</H2>
      <Seznam cislovany>
        <Polozka><strong>Une proposition sans montant concret.</strong> « J’augmente de l’inflation » ne suffit pas, il faut un chiffre.</Polozka>
        <Polozka><strong>Des loyers comparables non justifiés.</strong> Sans justificatifs, la proposition n’est pas prise en compte.</Polozka>
        <Polozka><strong>Une augmentation au-delà du plafond.</strong> Les vingt pour cent se calculent sur les trois années précédentes, pas sur une seule.</Polozka>
        <Polozka><strong>Deux propositions rapprochées.</strong> Moins d’un an après l’augmentation précédente, la proposition n’est pas prise en compte.</Polozka>
        <Polozka><strong>Une remise non prouvée.</strong> Un e-mail sans confirmation ne tient pas devant le tribunal, et les délais ne courent pas.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio conserve pour chaque bien l’historique du loyer selon les baux. Quand vous saisissez un nouveau montant
          à partir d’une date précise, les paiements mensuels sont recalculés automatiquement — les mois antérieurs restent
          au montant initial et les nouveaux sont calculés sur le nouveau. Vous n’avez rien à corriger rétroactivement ni à
          retenir ce qui s’applique depuis quand. Depuis le même endroit, vous extrayez aussi les éléments pour la régularisation
          ou pour le comptable.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1er octobre 2026" zdroje={META.zdroje} />
    </>
  )
}
