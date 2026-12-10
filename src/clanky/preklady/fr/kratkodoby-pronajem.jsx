import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'kratkodoby-pronajem',
  nadpis: 'Location de courte durée et Airbnb en Tchéquie : toutes vos obligations',
  perex: 'Pourquoi la location de courte durée est imposée autrement qu’un bail classique, ce qu’implique la taxe de séjour, quand vous devenez une personne identifiée à la TVA et quel registre vous devez tenir.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 10,
  sekce: [
    { id: 'rozdil', nadpis: 'Bail ou service d’hébergement' },
    { id: 'zivnost', nadpis: 'L’autorisation d’activité professionnelle' },
    { id: 'dane', nadpis: 'Impôts et cotisations' },
    { id: 'dph', nadpis: 'TVA et personne identifiée' },
    { id: 'poplatek', nadpis: 'La taxe de séjour' },
    { id: 'evidence', nadpis: 'Registre des hôtes et étrangers' },
    { id: 'dum', nadpis: 'La copropriété et les voisins' },
    { id: 'vyplati', nadpis: 'Est-ce plus rentable qu’une location longue durée ?' },
  ],
  faq: [
    {
      otazka: 'Puis-je imposer mes revenus Airbnb selon le § 9, comme un bail ?',
      odpoved: 'En règle générale, non. Dès que vous fournissez avec l’hébergement des services comme le ménage, le changement du linge ou la remise des clés aux hôtes, il s’agit d’un service d’hébergement au sens du § 7, donc d’un revenu d’activité indépendante, avec tout ce que cela implique.',
    },
    {
      otazka: 'À combien s’élève la taxe de séjour ?',
      odpoved: 'Le taux maximal est de 50 CZK par personne et par jour de séjour entamé, hors jour d’arrivée. Le taux précis est fixé par la commune par arrêté, il peut donc varier d’une ville à l’autre — et la taxe n’est pas votre revenu, vous ne faites que la percevoir et la reverser.',
    },
    {
      otazka: 'Dois-je être assujetti à la TVA ?',
      odpoved: 'Vous ne devenez assujetti qu’après avoir dépassé le seuil de chiffre d’affaires. En revanche, vous devenez personne identifiée (identifikovaná osoba) pratiquement tout de suite, dès que vous recevez un service de l’étranger — par exemple la commission d’Airbnb ou de Booking.com. Vous déposez alors une déclaration de TVA sur les services reçus, sans être assujetti.',
    },
    {
      otazka: 'Dois-je déclarer les hôtes à la police des étrangers ?',
      odpoved: 'L’hébergeur tient un registre des hôtes (domovní kniha) et déclare les étrangers à la police des étrangers dans le délai prescrit. Les plateformes ne le font pas à votre place.',
    },
    {
      otazka: 'La copropriété peut-elle m’interdire la location de courte durée ?',
      odpoved: 'Elle ne peut pas l’interdire en tant que telle, mais elle peut adopter des règles d’usage des parties communes et réclamer le remboursement des coûts supplémentaires. Les litiges sur la location de courte durée dans les immeubles d’habitation sont fréquents — consultez les statuts avant de vous lancer.',
    },
  ],
  zdroje: ['§ 7 de la loi relative aux impôts sur le revenu', 'loi n° 565/1990 Sb., relative aux taxes locales', 'loi n° 326/1999 Sb., relative au séjour des étrangers'],
}

export default function KratkodobyPronajem() {
  return (
    <>
      <Perex>
        La location de courte durée ressemble à une location, mais sur le plan juridique comme fiscal,
        c’est autre chose — un service d’hébergement (ubytovací služba). La différence se voit au
        registre des activités professionnelles, dans la déclaration de revenus, pour la TVA et dans ce
        que vous devez déclarer à la commune et à la police.
      </Perex>

      <Shrnuti>
        <li>L’hébergement de courte durée est imposé selon le § 7 comme activité indépendante, pas selon le § 9 comme un bail.</li>
        <li>Il donne lieu à des cotisations sociales et d’assurance maladie, contrairement à un bail classique.</li>
        <li>Vous percevez la taxe de séjour auprès des hôtes et la reversez à la commune — le taux maximal est de 50 CZK par personne et par nuit.</li>
        <li>La commission d’une plateforme étrangère fait de vous une personne identifiée à la TVA.</li>
        <li>Vous tenez un registre des hôtes et déclarez les étrangers à la police des étrangers.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="rozdil">Bail ou service d’hébergement</H2>
      <P>
        Ce qui compte, c’est la finalité et ce que vous fournissez autour du logement. Un bail répond
        à un besoin de logement — la personne y habite. Un service d’hébergement est un hébergement
        temporaire avec des services.
      </P>
      <Tabulka
        hlavicka={['', 'Bail d’habitation', 'Service d’hébergement']}
        radky={[
          ['Finalité', 'habiter', 'hébergement temporaire'],
          ['Durée', 'des mois et des années', 'des jours et des semaines'],
          ['Services', 'uniquement énergie et fonctionnement de l’immeuble', 'ménage, linge, remise des clés, accueil'],
          ['Imposé selon', '§ 9', '§ 7'],
          ['Cotisations', 'aucune', 'sociales et maladie'],
          ['Activité professionnelle', 'pas nécessaire', 'nécessaire'],
        ]}
      />

      <H2 id="zivnost">L’autorisation d’activité professionnelle</H2>
      <P>
        Pour fournir des services d’hébergement, vous avez besoin d’une autorisation d’activité
        professionnelle (živnostenské oprávnění). Elle se déclare auprès de l’office des activités
        professionnelles (živnostenský úřad) ; c’est une activité libre (volná živnost), vous n’avez donc
        pas besoin de qualification professionnelle — mais vous devez l’avoir avant d’accueillir vos
        premiers hôtes.
      </P>

      <H2 id="dane">Impôts et cotisations</H2>
      <P>
        Le revenu d’un service d’hébergement est un revenu d’activité indépendante au sens du <Zakon>§ 7</Zakon>.
        Cela signifie :
      </P>
      <Seznam>
        <Polozka>un impôt sur le revenu calculé sur le bénéfice, avec la possibilité de frais forfaitaires selon le type d’activité,</Polozka>
        <Polozka><strong>des cotisations sociales et d’assurance maladie</strong>, qui ne sont pas dues pour un bail selon le § 9,</Polozka>
        <Polozka>des déclarations récapitulatives pour l’administration de la sécurité sociale et la caisse d’assurance maladie,</Polozka>
        <Polozka>dans certains cas, la possibilité d’un impôt forfaitaire (paušální daň), si vous remplissez les conditions.</Polozka>
      </Seznam>
      <P>
        Ce sont justement les cotisations qui rapprochent le rendement de la location de courte durée
        de celui d’une location longue durée, davantage qu’on ne le pense. Je compare les régimes
        fiscaux d’un bail classique dans l’article <OdkazClanek slug="dane-z-pronajmu">sur l’impôt sur les revenus locatifs</OdkazClanek>.
      </P>

      <H2 id="dph">TVA et personne identifiée</H2>
      <P>
        Vous ne devenez assujetti à la TVA qu’après avoir dépassé le seuil de chiffre d’affaires. Mais
        vous deviendrez bien plus tôt une
        <strong> personne identifiée</strong> (identifikovaná osoba) — il suffit de recevoir un service
        d’un assujetti établi dans un autre État. La commission d’Airbnb ou de Booking.com est
        exactement ce type de service.
      </P>
      <Ramecek druh="pozor">
        <p>
          Une personne identifiée n’est pas un assujetti : elle ne reverse pas de TVA sur son propre
          hébergement et n’a pas droit à déduction. Elle doit toutefois s’enregistrer, et déclarer et
          payer la taxe sur les services étrangers reçus. C’est ce que l’on oublie le plus souvent, et
          l’impôt est alors redressé rétroactivement.
        </p>
      </Ramecek>
      <P>
        En outre, dans le cadre des règles européennes, les plateformes communiquent les données des
        hébergeurs à l’administration fiscale. Partez du principe que vos revenus issus d’une plateforme
        sont visibles.
      </P>

      <H2 id="poplatek">La taxe de séjour</H2>
      <P>
        La taxe de séjour (poplatek z pobytu) est payée par l’hôte ; vous ne faites que la percevoir et
        la reverser à la commune. Le taux maximal est de
        <strong> 50 CZK par personne et par jour de séjour entamé</strong>, hors jour d’arrivée ; le
        montant précis est fixé par la commune par arrêté et peut être plus bas.
      </P>
      <Seznam>
        <Polozka>vous tenez un registre conforme à l’arrêté municipal,</Polozka>
        <Polozka>vous reversez la taxe dans les délais fixés par l’arrêté,</Polozka>
        <Polozka>la taxe <strong>n’est pas votre revenu</strong> — elle n’a pas sa place dans la déclaration de revenus.</Polozka>
      </Seznam>
      <P>
        Certaines catégories d’hôtes sont exonérées de la taxe. Vérifiez-le dans l’arrêté de votre
        commune : les taux comme les exonérations varient d’une ville à l’autre.
      </P>

      <H2 id="evidence">Registre des hôtes et étrangers</H2>
      <Seznam>
        <Polozka><strong>Registre des hôtes (domovní kniha)</strong> — nom, date de naissance, pièce d’identité, durée du séjour, adresse.</Polozka>
        <Polozka><strong>Déclaration des étrangers</strong> à la police des étrangers dans le délai prescrit à compter de l’arrivée.</Polozka>
        <Polozka><strong>Conservation des registres</strong> pendant la durée prévue par la réglementation.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          La plateforme ne déclare rien à votre place. Les contrôles des locations de courte durée
          portent justement souvent sur le registre des hôtes et sur la taxe de séjour, parce que cela se
          vérifie facilement en le comparant au calendrier d’occupation public.
        </p>
      </Ramecek>

      <H2 id="dum">La copropriété et les voisins</H2>
      <P>
        La location de courte durée sollicite davantage les parties communes de l’immeuble qu’une
        occupation ordinaire. La copropriété (společenství vlastníků) ne peut pas vous l’interdire en
        tant que telle, mais elle peut adopter des règles d’usage des parties communes et réclamer le
        remboursement des coûts supplémentaires — et les voisins peuvent se défendre contre des nuisances
        excédant ce qui est raisonnable compte tenu des circonstances.
      </P>
      <P>
        Conseil pratique : lisez les statuts et le règlement de l’immeuble avant d’acheter une serrure à code.
      </P>

      <H2 id="vyplati">Est-ce plus rentable qu’une location longue durée ?</H2>
      <Ramecek druh="priklad">
        <p>
          Un appartement dans le centre d’une capitale régionale. <strong>En longue durée</strong>,
          20 000 CZK par mois, soit 240 000 CZK par an, avec un minimum de travail et sans cotisations.
        </p>
        <p>
          <strong>En courte durée</strong>, avec un taux d’occupation de 60 % et 1 800 CZK la nuit, on
          arrive à environ 394 000 CZK brut. Déduisez la commission de la plateforme, le ménage entre
          les hôtes, le linge, les consommables, l’usure plus forte, les cotisations et votre temps — et
          l’écart se réduit généralement à quelques dizaines de milliers, pas au double.
        </p>
      </Ramecek>
      <P>
        La location de courte durée a du sens dans un quartier attractif où le taux d’occupation est
        vraiment élevé, et pour quelqu’un qui la considère comme une activité à plein temps. Comme moyen
        de « gagner un peu plus » avec un appartement, elle est souvent désavantageuse.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio permet de basculer un bien en mode location de courte durée et de suivre chaque séjour
          — arrivée, départ, nombre d’hôtes, prix par nuit, ménage et taxe locale. Vous voyez ainsi le
          chiffre d’affaires et le taux d’occupation, et vous les téléchargez en un seul export le jour
          où il faut justifier les chiffres.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1er octobre 2026" zdroje={META.zdroje} />
    </>
  )
}
