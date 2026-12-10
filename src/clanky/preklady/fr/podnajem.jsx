import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'podnajem',
  nadpis: 'Sous-location en Tchéquie : différence avec le bail et accord du bailleur',
  perex: 'Quand le locataire peut sous-louer l’appartement sans votre autorisation, quand il ne le peut pas, ce que vous risquez en cas de sous-location sans accord et comment le prévoir dans le bail.',
  tema: 'kdo-bydli',
  datum: '2026-10-05',
  minut: 7,
  sekce: [
    { id: 'rozdil', nadpis: 'Bail et sous-location, ce n’est pas la même chose' },
    { id: 'souhlas', nadpis: 'Quand votre accord est nécessaire' },
    { id: 'bez-souhlasu', nadpis: 'Que faire si le locataire a sous-loué sans autorisation' },
    { id: 'rizika', nadpis: 'Ce que la sous-location change en pratique' },
    { id: 'smlouva', nadpis: 'Que mettre dans le bail' },
  ],
  faq: [
    {
      otazka: 'Le locataire peut-il sous-louer une partie de l’appartement sans mon accord ?',
      odpoved: 'Oui, s’il habite lui-même durablement dans l’appartement. La loi le lui permet — il lui suffit de vous notifier l’augmentation du nombre d’occupants. Il ne peut pas sous-louer l’appartement entier, ou un appartement où il n’habite pas lui-même, sans votre accord écrit.',
    },
    {
      otazka: 'Puis-je interdire complètement la sous-location dans le bail ?',
      odpoved: 'Le droit de sous-louer une partie de l’appartement où le locataire habite lui-même lui est donné par la loi et ne peut pas être exclu par contrat. Vous pouvez en revanche convenir d’un nombre maximal raisonnable d’occupants et d’une obligation de notifier tout changement.',
    },
    {
      otazka: 'Ai-je une relation directe avec le sous-locataire ?',
      odpoved: 'Non. Votre contrat est avec le locataire ; le sous-locataire est son cocontractant à lui. C’est le locataire qui vous paie le loyer, et c’est aussi lui qui répond des dommages dans l’appartement — même s’ils ont été causés par le sous-locataire.',
    },
    {
      otazka: 'Que devient la sous-location quand le bail prend fin ?',
      odpoved: 'Elle prend fin automatiquement avec lui. La sous-location découle du bail et ne peut pas lui survivre. Le sous-locataire occupe alors l’appartement sans titre juridique.',
    },
    {
      otazka: 'L’hébergement de courte durée via une plateforme est-il une sous-location ?',
      odpoved: 'En règle générale, non — il s’agit d’un service d’hébergement, pas d’une sous-location. Pour le locataire, cela implique une activité professionnelle déclarée (živnost), la taxe de séjour et un registre des hôtes, et c’est souvent exclu dans le bail.',
    },
  ],
  zdroje: ['§ 2274 à § 2278 du Code civil'],
}

export default function Podnajem() {
  return (
    <>
      <Perex>
        La sous-location (podnájem) est désagréable pour le bailleur surtout parce qu’il n’en est
        souvent pas informé. Or la loi distingue deux situations tout à fait différentes : le locataire
        qui habite l’appartement et loue une chambre, et le locataire qui a déménagé et continue de
        louer l’appartement à quelqu’un d’autre.
      </Perex>

      <Shrnuti>
        <li>Le locataire peut sous-louer une partie de l’appartement où il habite lui-même, même sans votre accord.</li>
        <li>L’appartement entier, ou un appartement où il n’habite pas, uniquement avec votre accord écrit.</li>
        <li>Le sous-locataire n’a pas de relation directe avec vous — vous réglez tout avec le locataire.</li>
        <li>Une sous-location sans l’accord requis est un manquement grave aux obligations du locataire.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="rozdil">Bail et sous-location, ce n’est pas la même chose</H2>
      <Tabulka
        hlavicka={['', 'Bail', 'Sous-location']}
        radky={[
          ['Qui cède l’appartement', 'le propriétaire', 'le locataire'],
          ['Qui paie le loyer à qui', 'le locataire au propriétaire', 'le sous-locataire au locataire'],
          ['Relation avec le propriétaire', 'directe', 'aucune'],
          ['Protection légale', 'forte (bail d’habitation)', 'plus faible, dérivée du bail'],
          ['Fin', 'par congé ou à l’expiration de la durée', 'automatiquement à la fin du bail'],
        ]}
      />
      <P>
        La ligne la plus importante est la dernière. La sous-location ne peut pas survivre au bail
        dont elle découle. Si vous <OdkazClanek slug="vypoved-z-najmu">donnez congé au locataire</OdkazClanek>, la sous-location prend fin elle aussi —
        et le sous-locataire, qui n’était au courant de rien, se retrouve dans l’appartement sans titre juridique.
      </P>

      <H2 id="souhlas">Quand votre accord est nécessaire</H2>
      <P>
        Selon le <Zakon>§ 2274</Zakon>, le locataire peut sous-louer <strong>une partie de l’appartement</strong> à
        un tiers même sans l’accord du bailleur, s’il habite lui-même durablement dans l’appartement.
        Il s’agit typiquement d’un colocataire dans la deuxième chambre.
      </P>
      <P>
        S’il veut sous-louer <strong>l’appartement entier</strong>, ou s’il n’y habite pas lui-même,
        il a besoin de votre accord — et celui-ci doit être écrit. Sans lui, il manque à ses obligations.
      </P>
      <Ramecek druh="pozor">
        <p>
          Même pour la sous-location d’une partie de l’appartement, le locataire doit vous notifier
          sans retard injustifié l’augmentation du nombre d’occupants. Cela a un effet concret sur les
          <OdkazHeslo slug="zalohy-na-sluzby"> provisions pour charges</OdkazHeslo>, car l’eau et les
          déchets sont répartis selon le nombre de personnes.
        </p>
      </Ramecek>

      <H2 id="bez-souhlasu">Que faire si le locataire a sous-loué sans autorisation</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Vérifiez la situation.</strong> Le locataire habite-t-il toujours l’appartement ?
          Si oui et qu’il s’agit d’une chambre, il n’a pas besoin d’accord et vous ne réglez que la
          notification du nombre d’occupants.
        </Polozka>
        <Polozka>
          <strong>Envoyez une mise en demeure écrite</strong> de régulariser la situation dans un délai
          raisonnable. Sans elle, vous ne pouvez pas aller plus loin et vous perdriez devant le tribunal.
        </Polozka>
        <Polozka>
          <strong>Si le locataire ne régularise pas</strong>, la sous-location sans accord constitue un
          manquement grave à ses obligations — donc un motif de congé avec un préavis de trois mois.
        </Polozka>
        <Polozka>
          <strong>Ne traitez pas le sous-locataire comme un locataire.</strong> N’acceptez pas de
          paiements de sa part et ne vous entendez pas avec lui sur l’usage de l’appartement ; cela
          pourrait donner l’impression que vous avez approuvé la sous-location.
        </Polozka>
      </Seznam>

      <H2 id="rizika">Ce que la sous-location change en pratique</H2>
      <Seznam>
        <Polozka><strong>Plus de monde, plus de consommation.</strong> Des provisions calculées pour une personne ne collent pas pour trois, et en fin d’année, cela donne un solde à payer.</Polozka>
        <Polozka><strong>Une usure plus forte.</strong> Ce qui est une usure normale pour deux personnes devient souvent un dommage pour cinq.</Polozka>
        <Polozka><strong>Moins de visibilité sur qui occupe l’appartement.</strong> En cas de sinistre ou de contrôle technique, vous ne savez pas à qui vous adresser.</Polozka>
        <Polozka><strong>Le dépôt de garantie couvre la dette du locataire, pas celle du sous-locataire.</strong> Ce dernier ne vous doit juridiquement rien — il doit au locataire.</Polozka>
      </Seznam>

      <H2 id="smlouva">Que mettre dans le bail</H2>
      <P>
        Interdire la sous-location d’une partie de l’appartement où habite le locataire n’est pas
        possible. On peut en revanche délimiter raisonnablement ce que les parties attendent l’une
        de l’autre :
      </P>
      <Ramecek druh="vzor">
        <p>
          « L’appartement est destiné à l’habitation de trois personnes au maximum. Le locataire est
          tenu de notifier par écrit au bailleur, sans retard injustifié, tout changement du nombre de
          personnes vivant dans l’appartement. La sous-location de l’appartement entier requiert
          l’accord écrit préalable du bailleur. La fourniture de services d’hébergement dans
          l’appartement, y compris l’hébergement de courte durée par l’intermédiaire de plateformes
          internet, n’est pas admise. »
        </p>
      </Ramecek>
      <P>
        La dernière phrase est aujourd’hui plus importante que celle sur la sous-location.
        L’hébergement de courte durée est un
        <OdkazHeslo slug="ubytovaci-sluzba"> service d’hébergement</OdkazHeslo>, pas une sous-location,
        et ses effets sur l’immeuble comme sur les voisins sont tout autres — je les détaille dans
        l’article sur la <OdkazClanek slug="kratkodoby-pronajem">location de courte durée</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          Dans Housio, vous suivez pour chaque appartement le nombre d’occupants et chacun des
          locataires, partenaires et enfants compris. Quand ce nombre change, cela se répercute sur
          les provisions et sur la répartition de l’eau — et vous pouvez prouver depuis quand combien
          de personnes habitent l’appartement.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5 octobre 2026" zdroje={META.zdroje} />
    </>
  )
}
