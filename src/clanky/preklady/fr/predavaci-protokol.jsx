import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'predavaci-protokol',
  nadpis: 'État des lieux en Tchéquie : que noter pour ne jamais en avoir besoin',
  perex: 'Un document facultatif qui tranche les litiges sur le dépôt de garantie. Que noter, comment photographier, pourquoi les relevés de compteurs comptent plus que l’état des murs et à quoi ressemble l’état des lieux de sortie.',
  tema: 'smlouva',
  datum: '2026-10-01',
  minut: 7,
  sekce: [
    { id: 'proc', nadpis: 'Pourquoi le faire alors qu’il n’est pas obligatoire' },
    { id: 'co', nadpis: 'Ce que doit contenir l’état des lieux' },
    { id: 'meridla', nadpis: 'Les compteurs : la ligne la plus importante' },
    { id: 'fotky', nadpis: 'Comment photographier pour que cela serve' },
    { id: 'konec', nadpis: 'L’état des lieux de sortie' },
    { id: 'chyby', nadpis: 'Ce qu’il faut éviter' },
  ],
  faq: [
    {
      otazka: 'L’état des lieux est-il obligatoire ?',
      odpoved: 'Non, la loi ne l’exige pas. Mais en pratique, il tranche les litiges sur le dépôt de garantie et sur la régularisation des charges — sans lui, vous ne pouvez pas prouver dans quel état était l’appartement au départ ni quels étaient les relevés des compteurs.',
    },
    {
      otazka: 'Et si le locataire refuse de signer l’état des lieux ?',
      odpoved: 'Sans signature, l’état des lieux a moins de poids, mais pas aucun — faites des photos datées et invitez un témoin. Un refus de signer est en soi un signal que vous n’êtes pas obligé de conclure ce bail.',
    },
    {
      otazka: 'L’état des lieux doit-il faire partie du bail ?',
      odpoved: 'Pas nécessairement, mais c’est pratique. En annexe du bail, on sait clairement à quoi il se rapporte, et le locataire le signe en même temps que le bail.',
    },
    {
      otazka: 'Combien de temps conserver l’état des lieux et les photos ?',
      odpoved: 'Au minimum jusqu’au règlement du dépôt de garantie et de la régularisation des charges après la fin du bail, et de préférence plus longtemps. Des litiges pour dommages peuvent survenir avec du recul, et un archivage numérique ne coûte rien.',
    },
  ],
  zdroje: ['pratique selon les § 2235 et suivants du Code civil'],
}

export default function PredavaciProtokol() {
  return (
    <>
      <Perex>
        L’état des lieux (předávací protokol) est un document facultatif qui tranche la plupart des
        litiges sur le dépôt de garantie. Quand vous l’avez, vous n’en avez presque jamais besoin —
        parce qu’il n’y a rien à discuter. Quand vous ne l’avez pas, c’est vous qui payez.
      </Perex>

      <Shrnuti>
        <li>Sans état des lieux, vous ne prouverez pas que le dommage date du locataire, et vous ne pourrez rien retenir sur le dépôt de garantie.</li>
        <li>Les relevés de compteurs comptent plus que la description des murs — sans eux, la première régularisation n’est qu’une estimation.</li>
        <li>Photographiez avec la date, vue d’ensemble et détail, et joignez les photos à l’état des lieux.</li>
        <li>Faites le même état des lieux à la restitution de l’appartement.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="proc">Pourquoi le faire alors qu’il n’est pas obligatoire</H2>
      <P>
        À la fin du bail, deux questions se posent : combien d’eau et de chauffage le locataire a
        consommé et ce qu’il a abîmé dans l’appartement. L’état des lieux du premier jour répond aux
        deux. Sans lui, c’est parole contre parole — et comme la charge de la preuve pèse sur celui
        qui veut retenir quelque chose sur le dépôt de garantie, c’est vous qui perdez.
      </P>
      <P>
        C’est un quart d’heure de travail lors de la remise de l’appartement. Ce n’est pas une
        formalité pour juristes, c’est le document sur lequel on calcule l’argent.
      </P>

      <H2 id="co">Ce que doit contenir l’état des lieux</H2>
      <Seznam>
        <Polozka><strong>La date et l’heure de la remise</strong> et les personnes présentes.</Polozka>
        <Polozka><strong>La désignation de l’appartement</strong> et du bail auquel l’état des lieux se rapporte.</Polozka>
        <Polozka><strong>Les relevés de tous les compteurs</strong>, numéros de série compris.</Polozka>
        <Polozka><strong>Le nombre de clés remises</strong> : appartement, immeuble, boîte aux lettres, cave et éventuels badges.</Polozka>
        <Polozka><strong>L’inventaire des équipements</strong> — appareils avec leur modèle, meubles, luminaires.</Polozka>
        <Polozka><strong>L’état des pièces</strong>, de façon brève et concrète, défauts existants compris.</Polozka>
        <Polozka><strong>L’état de propreté</strong> — date de la dernière peinture, état des sols.</Polozka>
        <Polozka><strong>Les signatures des deux parties</strong> et une mention indiquant que les photos sont annexées.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Les défauts existants ont aussi leur place dans l’état des lieux. En notant « carreau fêlé
          dans la salle de bains », vous vous protégez vous-même comme le locataire — et à la fin du
          bail, vous ne vous le disputerez pas.
        </p>
      </Ramecek>

      <H2 id="meridla">Les compteurs : la ligne la plus importante</H2>
      <Tabulka
        hlavicka={['Compteur', 'Que noter', 'Pourquoi']}
        radky={[
          ['Eau froide', 'relevé en m³ + numéro de série', 'répartition de l’eau et de l’assainissement'],
          ['Eau chaude', 'relevé en m³ + numéro de série', 'l’eau chaude est répartie séparément'],
          ['Électricité', 'relevé + numéro du compteur + code EAN', 'transfert du point de livraison'],
          ['Gaz', 'relevé + numéro du compteur + code EIC', 'transfert du point de livraison'],
          ['Chauffage / répartiteurs', 'relevé des répartiteurs', 'répartition proportionnelle des frais de chauffage'],
        ]}
      />
      <P>
        Si le point de livraison est au nom du locataire, faites le transfert auprès du fournisseur le
        jour même de la remise — sinon, vous recevrez une facture pour une énergie consommée par
        quelqu’un d’autre.
      </P>

      <H2 id="fotky">Comment photographier pour que cela serve</H2>
      <Seznam>
        <Polozka><strong>Chaque pièce depuis un angle</strong>, pour avoir une vue d’ensemble.</Polozka>
        <Polozka><strong>Un gros plan de chaque défaut noté</strong> — et une photo avec du recul, pour qu’on voie où il se trouve.</Polozka>
        <Polozka><strong>Les affichages des compteurs</strong>, de façon à lire les chiffres et le numéro de série.</Polozka>
        <Polozka><strong>Les appareils, plaques signalétiques comprises.</strong></Polozka>
        <Polozka><strong>Ni filtre ni retouche</strong> — les originaux avec leur date de prise de vue.</Polozka>
      </Seznam>
      <P>
        Rangez les photos là où vous les retrouverez encore dans trois ans. Un téléphone se perd,
        un e-mail s’efface.
      </P>

      <H2 id="konec">L’état des lieux de sortie</H2>
      <P>
        Même démarche, mais dans l’autre sens. Reprenez l’appartement en personne et par écrit,
        notez les relevés des compteurs et l’état de l’appartement, récupérez toutes les clés et
        indiquez ce qui doit être réparé ou refacturé.
      </P>
      <Seznam cislovany>
        <Polozka>Parcourez l’appartement en suivant l’état des lieux d’entrée, point par point.</Polozka>
        <Polozka>Photographiez les mêmes endroits qu’au départ.</Polozka>
        <Polozka>Notez les relevés finaux des compteurs et communiquez-les aux fournisseurs.</Polozka>
        <Polozka>Listez ce qui dépasse l’usure normale et faites-le signer au locataire.</Polozka>
        <Polozka>Indiquez dans l’état des lieux quand et comment vous réglerez le <OdkazClanek slug="jistota-kauce">dépôt de garantie</OdkazClanek>.</Polozka>
      </Seznam>

      <H2 id="chyby">Ce qu’il faut éviter</H2>
      <Seznam>
        <Polozka><strong>Les formules générales.</strong> « L’appartement est en bon état » ne prouve rien.</Polozka>
        <Polozka><strong>L’absence de numéros de série des compteurs.</strong> Sans eux, impossible de savoir si un compteur a été remplacé.</Polozka>
        <Polozka><strong>Un état des lieux non signé.</strong> Un papier sans signature n’a que la moitié de son poids devant un tribunal.</Polozka>
        <Polozka><strong>Des photos sans date.</strong> On peut toujours objecter qu’elles ont été prises plus tard.</Polozka>
        <Polozka><strong>Un seul exemplaire.</strong> Vous le signez tous les deux, vous en repartez chacun avec un.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Dans Housio, vous téléversez l’état des lieux et les photos dans le bien concerné, si bien
          que vous ne les cherchez pas dans un e-mail d’il y a deux ans. Les relevés de compteurs sont
          saisis comme des relevés à partir desquels est ensuite calculée la <OdkazClanek slug="vyuctovani-sluzeb">régularisation des charges</OdkazClanek> — et
          tout sort dans un seul export le jour où il faut justifier quelque chose.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1er octobre 2026" zdroje={META.zdroje} />
    </>
  )
}
