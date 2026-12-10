import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'jistota-kauce',
  nadpis: 'Dépôt de garantie en Tchéquie : montant maximal, retenues et restitution',
  perex: 'Le dépôt de garantie est la première source de dispute en fin de bail. Combien il peut atteindre, comment calculer les intérêts, ce qu’est l’usure normale et comment prouver que le dommage est imputable au locataire.',
  tema: 'smlouva',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kolik', nadpis: 'Combien peut atteindre le dépôt de garantie' },
    { id: 'uroky', nadpis: 'Les intérêts sur le dépôt de garantie' },
    { id: 'zcoho', nadpis: 'Ce que vous pouvez retenir' },
    { id: 'opotrebeni', nadpis: 'Usure normale ou dommage' },
    { id: 'vraceni', nadpis: 'Quand et comment restituer le dépôt' },
    { id: 'spor', nadpis: 'En cas de désaccord' },
  ],
  faq: [
    {
      otazka: 'Quel peut être le montant du dépôt de garantie pour un appartement ?',
      odpoved: 'Le dépôt de garantie, avec une éventuelle pénalité contractuelle, ne peut pas dépasser au total trois mois de loyer. Le calcul se fait sur le loyer hors provisions pour charges.',
    },
    {
      otazka: 'Dois-je verser des intérêts sur le dépôt de garantie ?',
      odpoved: 'Oui. Le locataire a droit à des intérêts sur le dépôt de garantie à compter de son versement, au moins au taux légal. Ce droit découle de la loi, même si le bail n’en dit rien.',
    },
    {
      otazka: 'Puis-je retenir sur le dépôt un loyer impayé en cours de bail ?',
      odpoved: 'Le dépôt de garantie sert à garantir les dettes et s’impute en règle générale à la fin du bail. Si vous l’utilisez plus tôt, prévoyez aussi dans le bail l’obligation pour le locataire de le reconstituer — sinon, vous vous retrouvez sans garantie.',
    },
    {
      otazka: 'Dans quel délai dois-je restituer le dépôt de garantie ?',
      odpoved: 'À la fin du bail, après imputation de ce que le locataire vous doit. En pratique, il vaut la peine de convenir d’un délai précis dans le bail — typiquement 30 jours à compter de la remise de l’appartement, ou jusqu’à la régularisation des charges si l’on attend les derniers relevés.',
    },
    {
      otazka: 'Puis-je retenir les frais de peinture sur le dépôt de garantie ?',
      odpoved: 'Seulement si cela dépasse l’usure normale — par exemple à cause du tabac ou si les murs ont été endommagés. Repeindre après plusieurs années d’occupation relève de l’entretien courant et ne peut pas être retenu forfaitairement.',
    },
  ],
  zdroje: ['§ 2254 du Code civil', 'décret gouvernemental n° 308/2015 Sb., modifié par le décret n° 493/2025 Sb.'],
}

export default function JistotaKauce() {
  return (
    <>
      <Perex>
        Le dépôt de garantie (jistota, couramment appelé kauce) est la première source de dispute en
        fin de bail. La loi ne prévoit que quelques règles à son sujet, mais elles sont claires :
        un plafond, des intérêts et l’obligation de rendre ce qui ne vous revient pas.
      </Perex>

      <Shrnuti>
        <li>Dépôt de garantie et pénalité contractuelle ensemble : trois mois de loyer au maximum.</li>
        <li>Sur le dépôt, vous couvrez les loyers et charges impayés et les dommages au-delà de l’usure normale.</li>
        <li>Le locataire a droit, de par la loi, à des intérêts à compter du versement du dépôt.</li>
        <li>Sans état des lieux, vous ne prouverez pas que le dommage date du locataire.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kolik">Combien peut atteindre le dépôt de garantie</H2>
      <P>
        Selon le <Zakon>§ 2254</Zakon>, le dépôt de garantie, avec une éventuelle pénalité
        contractuelle, ne peut pas dépasser
        <strong> trois fois le loyer mensuel</strong>. C’est le loyer qui compte, pas le loyer plus les
        provisions pour charges — une différence souvent confondue en pratique.
      </P>
      <Tabulka
        hlavicka={['Loyer', 'Provisions', 'Dépôt + pénalité maximum']}
        radky={[
          ['15 000 CZK', '3 500 CZK', '45 000 CZK'],
          ['20 000 CZK', '4 000 CZK', '60 000 CZK'],
          ['28 000 CZK', '5 000 CZK', '84 000 CZK'],
        ]}
      />
      <P>
        La possibilité de convenir d’une pénalité contractuelle (smluvní pokuta) est revenue dans la loi
        avec une réforme entrée en vigueur le 1er juillet 2020 — justement avec ce plafond commun. Si
        vous prenez un dépôt de garantie équivalant à trois loyers pleins, il ne vous reste donc plus
        de marge pour une pénalité contractuelle.
      </P>

      <H2 id="uroky">Les intérêts sur le dépôt de garantie</H2>
      <P>
        Le locataire a droit à des intérêts sur le dépôt de garantie à compter de son versement, au
        moins au taux légal. Ce droit découle de la loi — il n’a pas besoin de figurer dans le bail et
        ne peut pas être exclu.
      </P>
      <Ramecek druh="pozor">
        <p>
          On oublie souvent les intérêts au moment de la restitution, et les locataires savent
          aujourd’hui les calculer. Il est judicieux de garder le dépôt sur un compte séparé et, lors
          de la restitution, d’envoyer un calcul simple : montant, durée, taux, intérêts.
        </p>
      </Ramecek>

      <H2 id="zcoho">Ce que vous pouvez retenir</H2>
      <Seznam>
        <Polozka><strong>les loyers impayés</strong> et les provisions pour charges impayées,</Polozka>
        <Polozka><strong>le solde à payer de la régularisation</strong> des charges,</Polozka>
        <Polozka><strong>les dommages à l’appartement et aux équipements</strong> au-delà de l’usure normale,</Polozka>
        <Polozka><strong>les frais d’enlèvement des affaires</strong> que le locataire a laissées dans l’appartement,</Polozka>
        <Polozka><strong>la pénalité contractuelle</strong>, si elle a été valablement convenue.</Polozka>
      </Seznam>
      <P>
        Chaque retenue doit pouvoir être justifiée — par une facture, une photo, un relevé de compteur.
        La simple affirmation « l’appartement a été saccagé » ne tient pas devant un tribunal.
      </P>

      <H2 id="opotrebeni">Usure normale ou dommage</H2>
      <Tabulka
        hlavicka={['Usure normale (à votre charge)', 'Dommage (à la charge du locataire)']}
        radky={[
          ['Peinture défraîchie après plusieurs années', 'Trous de chevilles en grand nombre, murs jaunis par la fumée'],
          ['Sol usé dans un passage', 'Sol enfoncé ou entaillé, taches d’eau'],
          ['Joint fatigué, robinet qui goutte', 'Robinet arraché, lavabo fendu'],
          ['Vieillissement naturel de la cuisine', 'Portes arrachées, plan de travail brûlé'],
        ]}
      />
      <P>
        L’entretien courant et les menues réparations sont à la charge du locataire de par la loi — ce
        que cela recouvre exactement est défini par le décret gouvernemental n° 308/2015 Sb. Depuis le
        1er janvier 2026, une menue réparation est celle qui ne dépasse pas 1 500 CZK, et le locataire
        paie au maximum 150 CZK par mètre carré de l’appartement et par an. Les grosses réparations et
        les remplacements en fin de vie sont à votre charge.
      </P>
      <P>
        Sans <OdkazClanek slug="predavaci-protokol">état des lieux</OdkazClanek> avec photos, vous ne
        prouverez pas dans quel état était l’appartement au départ — et vous ne pourrez alors retenir
        presque rien.
      </P>

      <H2 id="vraceni">Quand et comment restituer le dépôt</H2>
      <Seznam cislovany>
        <Polozka><strong>Reprenez l’appartement avec un état des lieux</strong> et notez les relevés des compteurs.</Polozka>
        <Polozka><strong>Calculez les dettes</strong> — loyer, provisions, solde de la régularisation, dommages justifiés.</Polozka>
        <Polozka><strong>Calculez les intérêts</strong> sur le dépôt pour la période pendant laquelle vous l’avez détenu.</Polozka>
        <Polozka><strong>Envoyez un décompte écrit du dépôt</strong> — ce qu’il y avait, ce qui a été retenu et pourquoi, combien est restitué.</Polozka>
        <Polozka><strong>Virez le solde</strong> dans le délai prévu par votre bail.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Dépôt de garantie de 50 000 CZK. Le locataire doit le dernier mois de loyer, soit 20 000 CZK,
          et un solde de régularisation de 3 400 CZK. Le lavabo cassé a coûté 4 200 CZK selon la facture.
          Les intérêts sur trois ans s’élèvent, d’après le calcul, à 2 100 CZK.
        </p>
        <p>
          Vous restituez 50 000 − 20 000 − 3 400 − 4 200 + 2 100 = <strong>24 500 CZK</strong>,
          en y joignant la facture et la régularisation.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Si vous attendez la dernière régularisation des charges, ne gardez pas tout le dépôt. Il est
          raisonnable de restituer la part qui ne sera manifestement pas nécessaire et de solder le reste
          après la régularisation — et d’avoir décrit cette façon de faire dans le bail.
        </p>
      </Ramecek>

      <H2 id="spor">En cas de désaccord</H2>
      <P>
        Le locataire peut réclamer le dépôt retenu comme n’importe quelle autre créance. Dans un tel
        litige, la question de la preuve est simple : gagne celui qui a les papiers. État des lieux
        d’entrée, état des lieux de sortie, photos, factures et décompte du dépôt remis au locataire.
      </P>

      <Ramecek druh="housio">
        <p>
          Dans Housio, le montant du dépôt de garantie et la date à laquelle vous l’avez reçu sont
          enregistrés dans le bail, si bien qu’à la fin de la location, vous ne les cherchez pas dans
          de vieux e-mails. Avec l’historique des paiements réellement reçus, vous établissez le
          décompte du dépôt en quelques minutes.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          Pas envie de calculer à la main ? Utilisez le <OdkazKalkulacka slug="urok-z-kauce">calculateur d’intérêts sur le dépôt de garantie</OdkazKalkulacka> —
          il calcule directement dans le navigateur, rien n’est envoyé nulle part.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 décembre 2026" zdroje={META.zdroje} />
    </>
  )
}
