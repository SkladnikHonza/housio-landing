import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'spolecny-najem',
  nadpis: 'Colocation en bail commun en Tchéquie : plusieurs locataires, et l’un d’eux s’en va',
  perex: 'Trois étudiants sur un même bail, cela ressemble à une garantie — ils paient les uns pour les autres. Jusqu’à ce que l’un parte et que les deux autres refusent de payer pour lui. Ce que dit vraiment la loi et comment s’en prémunir à l’avance.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'co-to-je', nadpis: 'Ce que signifie le bail commun' },
    { id: 'dluh', nadpis: 'Qui vous doit quoi quand l’un ne paie pas' },
    { id: 'odchod', nadpis: 'L’un des locataires veut partir' },
    { id: 'vypoved', nadpis: 'Le congé en cas de bail commun' },
    { id: 'manzele', nadpis: 'Les époux, un cas particulier' },
    { id: 'smlouva', nadpis: 'Ce qu’il faut convenir à l’avance' },
  ],
  faq: [
    {
      otazka: 'Puis-je réclamer la totalité du loyer à un seul des colocataires ?',
      odpoved: 'Seulement si vous avez convenu d’un engagement solidaire dans le bail. La loi dit que les colocataires ont les mêmes droits et obligations et que les dispositions sur la société s’appliquent par analogie — on en déduit plutôt une obligation divisée. Sans clause expresse, vous ne pouvez donc réclamer à un locataire que sa part, pas le tout.',
    },
    {
      otazka: 'Comment l’un des colocataires peut-il quitter le bail ?',
      odpoved: 'Par un accord de toutes les parties, c’est-à-dire un avenant signé par vous et par tous les locataires. Il ne peut pas quitter seul le bail commun — le bail est unique et s’applique à tous. Un congé unilatéral met fin au bail tout entier, pas seulement à une partie.',
    },
    {
      otazka: 'Un nouveau colocataire peut-il se joindre au bail ?',
      odpoved: 'Oui. La loi le prévoit expressément : devient aussi colocataire la personne qui adhère au bail avec l’accord des parties. En pratique, cela signifie un avenant signé par vous et par tous les locataires actuels.',
    },
    {
      otazka: 'À qui rendre le dépôt de garantie quand les locataires partent les uns après les autres ?',
      odpoved: 'Vous avez reçu le dépôt de garantie une fois et vous le rendez une fois, à la fin du bail. À qui exactement, convenez-en dès le bail — sinon, à la fin, vous devrez trancher un litige entre des personnes avec lesquelles vous n’avez rien à voir. Le plus simple est de désigner un seul compte pour le remboursement.',
    },
    {
      otazka: 'Dois-je donner congé à tous les colocataires ?',
      odpoved: 'Oui. Le bail est unique, le congé doit donc être notifié à chacun d’eux. S’il n’est pas notifié à l’un d’eux, le congé n’est pas valable — et le délai de trois mois ne recommence à courir qu’après une notification en bonne et due forme à tous.',
    },
    {
      otazka: 'Le bail commun est-il plus avantageux qu’un seul locataire avec des sous-locataires ?',
      odpoved: 'Pour vous, en général oui : vous avez un lien contractuel avec chaque personne qui habite l’appartement, et chacune répond de ce qu’elle utilise. Avec un seul locataire et des sous-locataires, vous n’avez de lien qu’avec lui et vous réglez tout par son intermédiaire.',
    },
  ],
  zdroje: ['§ 2270 et § 2271 du Code civil', '§ 745 et § 2272 du Code civil'],
}

export default function SpolecnyNajem() {
  return (
    <>
      <Perex>
        Le bail commun (společný nájem) ressemble à une assurance — si l’un ne paie pas, les autres complètent. Sauf que
        cela ne découle pas automatiquement de la loi. Il faut le convenir, et la plupart des baux n’en disent rien.
      </Perex>

      <Shrnuti>
        <li>Le bail commun naît lorsque plusieurs personnes signent le bail.</li>
        <li>L’engagement solidaire ne découle pas de la loi — il doit figurer dans le bail.</li>
        <li>Un locataire ne peut partir que par accord, pas seul.</li>
        <li>Chacun doit recevoir le congé, sinon il n’est pas valable.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">Ce que signifie le bail commun</H2>
      <P>
        Selon le <Zakon>§ 2270</Zakon>, deviennent colocataires tous ceux qui concluent le bail
        avec le bailleur. Il en va de même pour celui qui adhère plus tard au bail avec l’accord des parties.
        Le <Zakon>§ 2271</Zakon> ajoute que les colocataires ont les mêmes droits
        et obligations et que les dispositions sur la société s’appliquent par analogie.
      </P>
      <P>
        L’essentiel est ce qui n’en <strong>découle pas</strong> : que chacun d’eux vous devrait la totalité
        du loyer. De l’application par analogie des règles sur la société, on déduit plutôt qu’ils contribuent
        à parts égales. Si trois étudiants paient 21 000 CZK et que l’un cesse de verser ses
        7 000 CZK, vous n’avez donc pas, sans autre clause, le droit d’exiger des deux autres qu’ils complètent.
      </P>
      <Ramecek druh="pozor">
        <p>
          C’est l’erreur la plus fréquente dans les appartements d’étudiants. Le bailleur pense avoir trois débiteurs
          pour la totalité, alors qu’en réalité il a trois débiteurs pour un tiers chacun. Une seule phrase
          dans le bail suffit pour y remédier — voir le dernier chapitre.
        </p>
      </Ramecek>

      <H2 id="dluh">Qui vous doit quoi quand l’un ne paie pas</H2>
      <Tabulka
        hlavicka={['', 'Sans clause dans le bail', 'Avec engagement solidaire']}
        radky={[
          ['À qui vous réclamez', 'à chacun sa part', 'à n’importe lequel la totalité de la dette'],
          ['Si l’un disparaît', 'vous lui réclamez sa part à lui', 'les autres complètent, vous ne cherchez pas qui'],
          ['Règlement entre locataires', 'ne vous concerne pas', 'ne vous concerne pas'],
          ['Dépôt de garantie', 'couvre la dette de tous ensemble', 'couvre la dette de tous ensemble'],
        ]}
      />
      <P>
        La différence pratique est énorme et se manifeste précisément au moment où l’un des locataires
        devient injoignable. La marche à suivre en cas de dette est décrite dans
        l’article <OdkazClanek slug="neplatici-najemnik">sur le locataire qui ne paie pas</OdkazClanek> —
        en cas de bail commun, vérifiez simplement deux fois à qui exactement vous envoyez la mise en demeure.
      </P>

      <H2 id="odchod">L’un des locataires veut partir</H2>
      <P>
        Presque toutes les colocations y sont confrontées. Et la loi n’a pas de réponse — le bail est unique
        et on ne peut pas s’en « désinscrire ».
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Un accord de toutes les parties.</strong> La seule voie propre. Un avenant dans lequel le locataire sortant
          quitte le bail et les autres le poursuivent, signé par vous et par tous.
          Ce que doit contenir l’avenant est détaillé dans l’<OdkazClanek slug="dodatek-ke-smlouve">article sur les avenants</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>L’adhésion d’un remplaçant.</strong> Le nouveau colocataire devient colocataire au sens du bail
          si tout le monde est d’accord. C’est le même avenant, avec une signature de plus. Attention : vous devez
          <OdkazClanek slug="provereni-najemnika"> vérifier</OdkazClanek> le nouveau locataire comme
          le premier — ce n’est pas une formalité.
        </Polozka>
        <Polozka>
          <strong>Vous ne signez rien.</strong> Le locataire sortant reste alors locataire à part entière :
          son obligation de payer continue de courir et il conserve le droit d’utiliser l’appartement. C’est généralement désagréable pour tout le monde
          et cela se termine le plus souvent par un congé pour l’ensemble du bail.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Trois locataires, un bail de deux ans. Au bout d’un an, l’un part en Erasmus et veut sortir du bail.
          La bonne méthode : un avenant par lequel il sort, un quatrième entre, et tous les quatre plus vous le
          signez. La mauvaise : le locataire sortant vous envoie un e-mail « à partir de septembre, je n’habite plus là ». Cela
          ne change rien — il est toujours locataire et ses obligations découlant du bail continuent de courir.
        </p>
      </Ramecek>

      <H2 id="vypoved">Le congé en cas de bail commun</H2>
      <P>
        Le bail est unique, le congé concerne donc tout le monde. Il en découle deux points sur lesquels
        des congés échouent devant le tribunal :
      </P>
      <Seznam>
        <Polozka>
          <strong>Vous devez le notifier à chacun.</strong> Il ne suffit pas de glisser une enveloppe dans la boîte aux lettres de l’appartement.
          Chaque colocataire doit recevoir le congé — et vous devez pouvoir le prouver.
          Si vous ne le notifiez pas à l’un d’eux, le congé ne produit aucun effet.
        </Polozka>
        <Polozka>
          <strong>La mise en demeure de remédier aussi, à chacun.</strong> Pour un congé pour manquement à une obligation,
          une mise en demeure écrite préalable est une condition. La même règle s’applique.
          Détails dans l’article <OdkazClanek slug="vypoved-z-najmu">sur le congé du bail</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Le préavis est ici aussi de trois mois et court à partir du premier jour du mois suivant la notification
        — la notification au <strong>dernier</strong> des locataires.
      </P>

      <H2 id="manzele">Les époux, un cas particulier</H2>
      <P>
        Pour les époux, le bail commun est réglé ailleurs. Si l’un des époux conclut un bail
        pendant le mariage, un droit au bail commun naît pour les deux selon le <Zakon>§ 745</Zakon> —
        même si un seul a signé le bail.
      </P>
      <P>
        Pour vous, cela signifie que l’autre époux est locataire, même si vous ne l’avez jamais vu : le congé
        comme les mises en demeure doivent être notifiés aux deux. Les époux peuvent convenir autrement, mais vous devez avoir la preuve
        d’un tel accord ; sinon, partez du principe qu’il y a deux locataires.
      </P>

      <H2 id="smlouva">Ce qu’il faut convenir à l’avance</H2>
      <P>
        Le bail commun est meilleur pour vous qu’un seul locataire avec des sous-locataires — vous avez un lien avec chaque personne
        qui habite l’appartement. Mais tout repose sur trois phrases dans le bail.
      </P>
      <Ramecek druh="vzor">
        <p>
          « Les locataires sont tenus conjointement et solidairement ; le bailleur est en droit d’exiger l’exécution
          de la totalité de la dette de n’importe lequel d’entre eux. Toute modification des personnes des locataires, y compris l’adhésion d’un nouveau
          locataire et le départ de l’un d’eux, n’est possible que par un avenant écrit signé par toutes
          les parties. À la fin du bail, le dépôt de garantie sera remboursé sur le compte n° …, quelle que soit
          la personne qui l’a versé. »
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>L’engagement solidaire</strong> est la plus importante. Sans elle, vous ne réclamez à chacun que
          sa part.
        </Polozka>
        <Polozka>
          <strong>Modification uniquement par avenant</strong> : cela vous donne le moyen de vérifier un nouveau colocataire
          avant qu’il ne devienne locataire.
        </Polozka>
        <Polozka>
          <strong>Un seul compte pour le remboursement du dépôt de garantie.</strong> Sinon, à la fin du bail, vous trancherez un litige
          qui ne vous regarde pas. Comment le dépôt de garantie est remboursé et ce qu’on peut en retenir, c’est expliqué dans
          l’article <OdkazClanek slug="jistota-kauce">sur le dépôt de garantie (jistota)</OdkazClanek> ; les intérêts qui s’y ajoutent
          à la fin du bail sont calculés par le <OdkazKalkulacka slug="urok-z-kauce">calculateur
          d’intérêts sur le dépôt de garantie</OdkazKalkulacka>.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Dans Housio, vous enregistrez sur un même bail tous les locataires et leurs coordonnées : lors d’une mise en demeure ou
          d’un congé, vous savez à qui notifier. Les paiements et le dépôt de garantie restent rattachés au bail, pas à une seule
          personne — et quand la composition de la colocation change, l’historique reste consultable.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 octobre 2026" zdroje={META.zdroje} />
    </>
  )
}
