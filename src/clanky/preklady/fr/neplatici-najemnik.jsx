import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'neplatici-najemnik',
  nadpis: 'Locataire qui ne paie pas en Tchéquie : de la première relance à l’exécution forcée',
  perex: 'Que faire dès la première semaine, quand envisager le congé, comment se calcule une dette de trois mois et ce qu’il faut éviter pour ne pas passer du statut de victime à celui de personne qui enfreint la loi.',
  tema: 'problemy',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'tyden', nadpis: 'La première semaine : une relance, pas le silence' },
    { id: 'mesic', nadpis: 'Le deuxième mois : mise en demeure écrite et échéancier' },
    { id: 'tri', nadpis: 'Trois mois de dette : le congé' },
    { id: 'jistota', nadpis: 'Quand puiser dans le dépôt de garantie' },
    { id: 'soud', nadpis: 'Action en justice, injonction de payer et exécution forcée' },
    { id: 'vyklizeni', nadpis: 'La nouvelle ordonnance d’évacuation (depuis 2026)' },
    { id: 'nesmis', nadpis: 'Ce que vous ne devez jamais faire' },
    { id: 'prevence', nadpis: 'Comment l’éviter avec le prochain locataire' },
  ],
  faq: [
    {
      otazka: 'À partir de combien de mois de dette puis-je donner congé sans préavis ?',
      odpoved: 'La loi qualifie expressément de manquement particulièrement grave le non-paiement du loyer et des charges pendant au moins trois mois. La dette n’a pas besoin de porter sur trois mois consécutifs — c’est son montant total, équivalant à trois paiements, qui compte.',
    },
    {
      otazka: 'Dois-je envoyer une mise en demeure avant le congé ?',
      odpoved: 'Pour un congé sans préavis, oui — vous devez mettre le locataire en demeure de remédier à la situation illicite, c’est-à-dire de payer la dette. Sans mise en demeure prouvée, le tribunal annule généralement le congé.',
    },
    {
      otazka: 'Puis-je imputer la dette sur le dépôt de garantie pendant le bail ?',
      odpoved: 'Le dépôt de garantie sert avant tout à couvrir les dettes à la fin du bail. Si vous voulez l’utiliser plus tôt, le bail doit aussi prévoir que le locataire le reconstitue — sinon, vous restez sans garantie jusqu’à la fin du bail.',
    },
    {
      otazka: 'Vaut-il la peine de recouvrer la dette en justice ?',
      odpoved: 'Pour une dette de plusieurs dizaines de milliers de couronnes, en général oui — les frais de justice et les frais d’avocat sont, en cas de succès, à la charge du débiteur. Le problème n’est pas le jugement, mais son exécution : face à un débiteur insolvable, vous vous retrouvez avec un jugement définitif et sans argent.',
    },
    {
      otazka: 'Puis-je expulser moi-même le locataire quand son bail a pris fin ?',
      odpoved: 'Non. Même après la fin du bail, l’expulsion relève du tribunal et de l’huissier. Une évacuation par vos propres moyens, un changement de serrures ou une coupure d’énergie sont illicites et vous exposent à des dommages et intérêts.',
    },
    {
      otazka: 'En combien de temps puis-je faire partir un locataire dont le bail a pris fin et qui ne part pas ?',
      odpoved: 'Depuis le 1er janvier 2026, le tribunal peut rendre une ordonnance d’évacuation sans audience. Au moins 14 jours avant de déposer la requête, vous devez envoyer au locataire une mise en demeure écrite de libérer les lieux. Après la notification de l’ordonnance, le locataire a 15 jours pour partir ou former opposition. S’il ne forme pas opposition, l’ordonnance vaut jugement et passe directement à l’exécution forcée. S’il en forme une, l’ordonnance tombe et le tribunal examine l’affaire de façon ordinaire.',
    },
  ],
  zdroje: ['§ 2288 et § 2291 du Code civil', 'loi n° 99/1963 Sb., Code de procédure civile, dans sa version en vigueur depuis le 1er janvier 2026 (ordonnance d’évacuation)'],
}

export default function NeplaticiNajemnik() {
  return (
    <>
      <Perex>
        Un loyer impayé ne se règle pas tout seul, et chaque mois d’attente coûte de l’argent. La bonne nouvelle, c’est que
        la marche à suivre est assez simple — il faut juste respecter l’ordre des étapes, sinon votre congé tombe
        devant le tribunal et vous repartez de zéro.
      </Perex>

      <Shrnuti>
        <li>Réagissez dès la première semaine, pas au bout d’un mois. La plupart des dettes naissent du désordre, pas de la mauvaise foi.</li>
        <li>Tout par écrit, avec preuve de remise — sans cela, vous n’aurez rien à présenter au tribunal.</li>
        <li>Une dette équivalant à trois paiements mensuels est un manquement particulièrement grave, mais la mise en demeure de remédier doit venir avant.</li>
        <li>Expulser par vos propres moyens ou couper l’énergie fait de vous celui qui enfreint la loi.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="tyden">La première semaine : une relance, pas le silence</H2>
      <P>
        Le paiement n’est pas arrivé trois jours après l’échéance ? Écrivez. Pas une menace, juste une phrase : le paiement d’octobre
        n’est pas arrivé, voici le numéro de compte et le symbole variable (variabilní symbol). La plupart des premiers retards sont un ordre permanent
        oublié ou un changement d’emploi — et se règlent en un seul message.
      </P>
      <Ramecek druh="pozor">
        <p>
          Un début en douceur ne veut pas dire informel. Même cette relance doit passer par e-mail ou SMS, pas seulement
          par téléphone. Vous aurez besoin de prouver plus tard que vous avez signalé la dette à plusieurs reprises.
        </p>
      </Ramecek>

      <H2 id="mesic">Le deuxième mois : mise en demeure écrite et échéancier</H2>
      <P>
        Quand la dette déborde sur le deuxième mois, durcissez la forme. Envoyez en recommandé ou par boîte de données (datová schránka)
        une mise en demeure de payer qui comporte :
      </P>
      <Seznam>
        <Polozka>le détail de la dette par mois et par poste (loyer, provisions),</Polozka>
        <Polozka>le montant total et le numéro de compte,</Polozka>
        <Polozka>un délai de paiement — 10 à 15 jours, c’est raisonnable,</Polozka>
        <Polozka>l’avertissement qu’à défaut de paiement, vous mettrez fin au bail et engagerez le recouvrement.</Polozka>
      </Seznam>
      <P>
        Si le locataire communique et a un plan réaliste, un échéancier vaut la peine — par écrit,
        avec des dates précises et une clause prévoyant qu’en cas de non-respect, toute la dette devient exigible immédiatement.
        Le tribunal comme l’exécution forcée prennent du temps, que vous n’avez pas.
      </P>

      <H2 id="tri">Trois mois de dette : le congé</H2>
      <Tabulka
        hlavicka={['Situation', 'Ce que vous pouvez faire', 'Ce qui doit précéder']}
        radky={[
          ['Dette de 1 à 2 mois', 'mise en demeure, échéancier', 'rien'],
          ['Dette de 3 mois ou plus', 'congé sans préavis', 'une mise en demeure de remédier, prouvable'],
          ['Retards de paiement répétés', 'congé avec préavis de trois mois pour manquement grave', 'des relances prouvées'],
        ]}
      />
      <P>
        La loi qualifie expressément de manquement particulièrement grave une dette équivalant à trois mois de loyer et de charges.
        Même dans ce cas, il faut d’abord une mise en demeure pour que le locataire remédie à la situation illicite.
        Les mentions obligatoires du congé — surtout l’information sans laquelle il est
        nul — sont détaillées
        dans l’article <OdkazClanek slug="vypoved-z-najmu">sur le congé du bail</OdkazClanek>.
      </P>

      <H2 id="jistota">Quand puiser dans le dépôt de garantie</H2>
      <P>
        Le dépôt de garantie (jistota) s’impute en règle générale à la fin du bail. On ne peut l’utiliser plus tôt que si
        le bail le prévoit, y compris l’obligation pour le locataire de le reconstituer. Sinon, vous épuisez votre garantie
        au milieu du problème et il ne vous reste plus rien jusqu’à la fin du bail.
      </P>
      <P>
        Comment le dépôt de garantie fait l’objet d’un décompte et ce que vous pouvez en retenir, vous le trouverez
        dans l’article <OdkazClanek slug="jistota-kauce">sur le dépôt de garantie</OdkazClanek>.
      </P>

      <H2 id="soud">Action en justice, injonction de payer et exécution forcée</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>La mise en demeure avant action.</strong> Elle s’envoie au moins 7 jours avant le dépôt de l’action. Sans elle,
          vous risquez que le tribunal ne vous accorde pas le remboursement des frais de procédure.
        </Polozka>
        <Polozka>
          <strong>L’action en paiement.</strong> Pour une dette claire, prouvée par le bail et les relevés, le tribunal
          rend souvent une injonction de payer (platební rozkaz) sans audience.
        </Polozka>
        <Polozka>
          <strong>La requête en évacuation</strong>, si le locataire n’est pas parti après la fin du bail.
          Depuis 2026, il existe pour cela une ordonnance d’évacuation plus rapide — voir la section suivante.
        </Polozka>
        <Polozka>
          <strong>L’exécution forcée (exekuce)</strong> une fois la décision définitive — saisie sur salaire, sur compte, sur biens meubles,
          ou évacuation de l’appartement.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Le recouvrement de l’argent reste tout aussi lent — entre le premier impayé et le paiement effectif,
          il s’écoule souvent des mois. C’est pourquoi il vaut la peine de réagir tout de suite et de ne pas laisser la dette grossir jusqu’à un montant
          que le locataire ne remboursera jamais.
        </p>
      </Ramecek>

      <H2 id="vyklizeni">La nouvelle ordonnance d’évacuation (depuis 2026)</H2>
      <P>
        Auparavant, faire partir un locataire après la fin du bail pouvait facilement prendre un an. Depuis le 1er janvier 2026, le tribunal peut
        rendre une <strong>ordonnance d’évacuation (rozkaz k vyklizení)</strong> — sans audience et sans longue administration de preuves, comme
        l’injonction de payer pour une dette. Elle ne vaut que lorsque le bail <strong>a déjà valablement pris fin</strong>{' '}
        (par congé, par accord ou à l’expiration de sa durée) et que le locataire reste malgré tout.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Une mise en demeure écrite de libérer les lieux</strong> au moins 14 jours avant le dépôt de la requête. Envoyez-la
          à l’adresse de notification ou à la dernière adresse connue, en recommandé ou par boîte de données.
        </Polozka>
        <Polozka>
          <strong>La requête au tribunal de district (okresní soud)</strong> du lieu de l’appartement. Joignez le bail, la preuve
          de la fin du bail (congé avec accusé de réception, accord), la mise en demeure de libérer les lieux et un extrait du cadastre.
        </Polozka>
        <Polozka>
          <strong>15 jours pour le locataire.</strong> L’ordonnance lui est notifiée en main propre, et il doit dans les 15 jours
          partir ou former opposition.
        </Polozka>
        <Polozka>
          <strong>Sans opposition</strong>, l’ordonnance devient définitive et constitue un titre exécutoire — l’huissier
          peut évacuer l’appartement. <strong>Avec opposition</strong>, l’ordonnance est annulée et le tribunal examine l’affaire selon la procédure
          ordinaire.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Le tribunal ne rend pas l’ordonnance lorsque la fin du bail est contestée — typiquement quand le locataire a contesté en justice
          le bien-fondé du congé. C’est pourquoi le congé compte autant : sans erreur dans les mentions obligatoires et avec une remise
          prouvée. La méthode est expliquée dans l’article <OdkazClanek slug="vypoved-z-najmu">sur le congé du bail</OdkazClanek>.
        </p>
      </Ramecek>

      <H2 id="nesmis">Ce que vous ne devez jamais faire</H2>
      <Seznam>
        <Polozka><strong>Changer la serrure</strong> ou empêcher autrement le locataire d’entrer.</Polozka>
        <Polozka><strong>Couper l’eau, le chauffage ou l’électricité.</strong></Polozka>
        <Polozka><strong>Sortir ses affaires</strong> ou les retenir « en gage ».</Polozka>
        <Polozka><strong>Entrer dans l’appartement sans son accord</strong>, hors sinistre.</Polozka>
        <Polozka><strong>Révéler la dette</strong> aux voisins ou à l’employeur.</Polozka>
      </Seznam>
      <P>
        Chacune de ces actions fait de vous celui qui enfreint la loi — et le débiteur, qui aurait dû perdre,
        a soudain droit à des dommages et intérêts.
      </P>

      <H2 id="prevence">Comment l’éviter avec le prochain locataire</H2>
      <Seznam>
        <Polozka><strong>Un dépôt de garantie au montant maximal</strong> autorisé par la loi.</Polozka>
        <Polozka><strong>Une échéance en début de mois</strong>, pas en fin de mois — vous gagnez un mois d’avance.</Polozka>
        <Polozka><strong>Un symbole variable par appartement</strong>, pour savoir clairement qui a payé.</Polozka>
        <Polozka><strong>Un contrôle des paiements le même jour chaque mois</strong> — pas une fois par trimestre.</Polozka>
        <Polozka><strong>Des justificatifs de revenus</strong> avant la signature et une vérification dans le registre des insolvabilités (insolvenční rejstřík), public et gratuit.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio affiche pour chaque mois l’écart entre l’échéancier et ce qui est réellement arrivé : un mois impayé
          se voit tout de suite, pas en fouillant dans vos relevés bancaires. Quand vient le moment de la mise en demeure ou de l’action en justice,
          vous sortez la dette détaillée mois par mois en un seul export.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 décembre 2026" zdroje={META.zdroje} />
    </>
  )
}
