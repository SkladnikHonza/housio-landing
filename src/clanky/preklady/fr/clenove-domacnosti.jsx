import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'clenove-domacnosti',
  nadpis: 'Qui peut habiter un appartement loué en Tchéquie : membres du foyer, colocataires, visiteurs',
  perex: 'Le locataire a emménagé seul et aujourd’hui, ils sont cinq dans l’appartement. Ce qu’en dit la loi, quand vous pouvez vous réserver un droit d’accord, où passe la limite entre visiteur et membre du foyer et quel rapport avec le décompte des charges.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'pravo', nadpis: 'Le locataire a le droit d’accueillir qui il veut' },
    { id: 'souhlas', nadpis: 'Quand vous pouvez vous réserver un droit d’accord' },
    { id: 'pocet', nadpis: 'Combien de personnes, c’est encore raisonnable' },
    { id: 'navsteva', nadpis: 'Visiteur, colocataire ou sous-locataire' },
    { id: 'zalohy', nadpis: 'Pourquoi ce n’est pas une simple formalité : provisions et usure' },
    { id: 'smlouva', nadpis: 'Ce qu’il faut convenir dans le bail' },
  ],
  faq: [
    {
      otazka: 'Le locataire peut-il s’installer avec sa compagne sans me demander ?',
      odpoved: 'Oui. La loi donne au locataire le droit d’accueillir qui il veut dans son foyer, et pour un proche, vous ne pouvez pas vous réserver de droit d’accord. Il doit toutefois vous signaler sans retard injustifié que le nombre de personnes dans l’appartement a augmenté — s’il ne le fait pas dans les deux mois, il est présumé avoir gravement manqué à son obligation.',
    },
    {
      otazka: 'Puis-je interdire dans le bail que quelqu’un d’autre habite l’appartement ?',
      odpoved: 'L’interdire totalement, non. Vous pouvez en revanche vous réserver dans le bail un droit d’accord pour l’accueil d’un nouveau membre du foyer — sauf pour les proches et dans les cas dignes d’une attention particulière. L’accord pour l’accueil d’une personne qui n’est pas un proche doit être écrit.',
    },
    {
      otazka: 'Combien de personnes peuvent habiter l’appartement ?',
      odpoved: 'La loi ne donne pas de chiffre. Vous êtes en droit d’exiger que le nombre de personnes corresponde à la taille de l’appartement et que tous puissent y vivre dans des conditions de confort et d’hygiène habituelles. Quatre adultes dans un studio ne remplissent pas cette condition, deux adultes et deux enfants dans un trois-pièces avec cuisine (3+1), si.',
    },
    {
      otazka: 'Un colocataire est-il un sous-locataire ?',
      odpoved: 'Cela dépend s’il paie le locataire pour se loger. S’il paie, il s’agit d’une sous-location d’une partie de l’appartement — le locataire peut la mettre en place sans votre accord s’il habite lui-même durablement l’appartement. S’il ne paie pas et se contente d’y habiter, c’est un membre du foyer. Pour vous, la différence tient surtout à ce que vous pouvez demander comme justificatifs.',
    },
    {
      otazka: 'Le locataire doit-il me signaler qu’une personne est partie ?',
      odpoved: 'Oui, il doit signaler la diminution du nombre de membres du foyer sans retard injustifié, tout comme l’augmentation. En pratique, on l’oublie plus souvent — et c’est dans l’intérêt du locataire, car les provisions pour l’eau et les déchets se calculent par personne.',
    },
    {
      otazka: 'Que se passe-t-il si le locataire décède ?',
      odpoved: 'Le bail est transféré au membre du foyer qui vivait dans l’appartement au jour du décès et n’a pas de logement à lui. Pour les proches parents, automatiquement ; pour les autres, seulement avec votre accord. Un bail ainsi transféré prend fin au plus tard au bout de deux ans — sauf si la personne avait au moins soixante-dix ans au jour du transfert.',
    },
  ],
  zdroje: ['§ 2272 et § 2273 du Code civil', '§ 2279 du Code civil', '§ 22, alinéa 1, du Code civil'],
}

export default function CleneDomacnosti() {
  return (
    <>
      <Perex>
        Vous avez loué l’appartement à une seule personne et, un an plus tard, cinq personnes y habitent. Est-ce une violation du bail ou
        tant pis pour vous ? La réponse est l’un ou l’autre, selon qui sont ces personnes et si le locataire vous en a
        parlé.
      </Perex>

      <Shrnuti>
        <li>Le locataire a le droit d’accueillir qui il veut dans son foyer — et doit vous le signaler.</li>
        <li>Vous pouvez vous réserver un droit d’accord, mais jamais pour les proches.</li>
        <li>Vous pouvez limiter le nombre de personnes à ce qui est raisonnable pour la taille de l’appartement, pas arbitrairement.</li>
        <li>Ne pas le signaler dans les deux mois est un manquement grave à une obligation.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="pravo">Le locataire a le droit d’accueillir qui il veut</H2>
      <P>
        Le <Zakon>§ 2272</Zakon> commence par une phrase qui surprend presque tous les bailleurs :
        « Le locataire a le droit d’accueillir qui il veut dans son foyer. » Il n’a pas loué l’appartement que pour lui-même,
        il l’a loué pour y vivre — et avec qui il vit, c’est son affaire.
      </P>
      <P>
        Mais la loi y ajoute une obligation : le locataire doit vous signaler l’augmentation du nombre de personnes vivant dans l’appartement
        <strong> sans retard injustifié</strong>. S’il ne le fait pas dans les deux mois suivant le changement,
        il est présumé avoir gravement manqué à son obligation — et c’est déjà un motif de congé.
      </P>
      <Ramecek druh="pozor">
        <p>
          Notez bien ce qui constitue un manquement et ce qui n’en est pas un. Le manquement, ce n’est pas que quelqu’un ait emménagé.
          Le manquement, c’est que personne ne vous l’ait dit. Quand vous rédigez une mise en demeure, ne reprochez donc pas au locataire
          la présence de sa compagne — reprochez-lui de ne pas avoir rempli son obligation de signalement.
        </p>
      </Ramecek>

      <H2 id="souhlas">Quand vous pouvez vous réserver un droit d’accord</H2>
      <P>
        Le deuxième alinéa du § 2272 vous donne un outil : dans le bail, vous pouvez vous réserver un droit d’accord pour l’accueil
        d’un nouveau membre dans le foyer du locataire. Mais il a deux limites fermes.
      </P>
      <Seznam>
        <Polozka>
          <strong>Cela ne vaut pas pour un proche (osoba blízká).</strong> Partenaire, parent, frère ou sœur, enfant, petit-enfant —
          pour eux, vous ne pouvez pas exiger d’accord, même si le bail le prévoyait. Le cercle des proches
          est défini par le <Zakon>§ 22</Zakon> : parent en ligne directe, frère ou sœur, époux ou partenaire,
          ainsi que les personnes qui vivent durablement ensemble.
        </Polozka>
        <Polozka>
          <strong>Cela ne vaut pas dans les cas dignes d’une attention particulière.</strong> La loi ne les énumère pas.
          En pratique, il s’agit de situations comme l’accueil d’une personne dépendante ou l’accueil temporaire d’une personne
          en détresse.
        </Polozka>
      </Seznam>
      <P>
        Pour toute autre personne — camarade d’études, ami, collègue de travail — vous pouvez exiger un accord. Et il doit
        être donné <strong>par écrit</strong>. Un accord par téléphone ou tacite n’a, pour une personne qui n’est pas un proche,
        aucune valeur juridique.
      </P>

      <H2 id="pocet">Combien de personnes, c’est encore raisonnable</H2>
      <P>
        Le troisième alinéa est celui qui donne lieu à des litiges. Vous êtes en droit d’exiger que l’appartement ne soit occupé que par
        un nombre de personnes <strong>raisonnable au regard de sa taille</strong>, qui n’empêche pas
        tous de vivre dans des conditions de confort et d’hygiène habituelles.
      </P>
      <P>
        La loi ne donne aucun chiffre et n’en donnera pas — on apprécie au cas par cas. Ce qui découle concrètement
        de cette formulation :
      </P>
      <Tabulka
        hlavicka={['Situation', 'Issue la plus probable']}
        radky={[
          ['2 adultes + 2 enfants dans un trois-pièces avec cuisine (3+1)', 'aucun problème'],
          ['4 adultes sans lien de parenté dans un deux-pièces avec cuisine (2+1)', 'discutable, selon la surface et l’agencement'],
          ['3 adultes dans un studio', 'probablement déraisonnable'],
          ['Bail stipulant « 1 personne au maximum » pour un 3+1', 'nul — la limitation n’est pas raisonnable au regard de la taille de l’appartement'],
        ]}
      />
      <P>
        La dernière ligne est importante. Une clause qui limite le nombre de personnes bien en dessous de la capacité de l’appartement
        ne sera pas reconnue par le tribunal — elle contourne en effet le droit du locataire d’accueillir qui il veut dans son foyer.
      </P>

      <H2 id="navsteva">Visiteur, colocataire ou sous-locataire</H2>
      <P>
        Trois situations différentes, trois règles différentes. Si vous les confondez, votre mise en demeure sera mal rédigée.
      </P>
      <Tabulka
        hlavicka={['', 'Visiteur', 'Membre du foyer', 'Sous-locataire']}
        radky={[
          ['Durée', 'de quelques jours à quelques semaines', 'durablement', 'durablement'],
          ['Paie pour se loger', 'non', 'non', 'oui, au locataire'],
          ['Votre accord', 'jamais', 'peut être réservé (pas pour les proches)', 'non pour une partie de l’appartement, oui pour la totalité'],
          ['Signaler le nombre de personnes', 'non', 'oui', 'oui'],
        ]}
      />
      <P>
        La limite entre une longue visite et un membre du foyer ne figure pas dans la loi ; en pratique, on regarde
        si la personne y <strong>habite</strong> — elle y a ses affaires, son courrier, elle y dort
        régulièrement. Les détails sur la sous-location font l’objet
        d’un <OdkazClanek slug="podnajem">article dédié à la sous-location</OdkazClanek>.
      </P>

      <H2 id="zalohy">Pourquoi ce n’est pas une simple formalité : provisions et usure</H2>
      <P>
        L’obligation de signalement n’est pas de la bureaucratie pour le plaisir. De l’argent en dépend.
      </P>
      <Seznam>
        <Polozka>
          <strong>L’eau, l’assainissement et les déchets se répartissent par personne.</strong> Quand le nombre d’occupants
          double discrètement, les provisions calculées pour une personne ne suffisent plus et, en fin
          d’année, il en résulte un solde dû, plus difficile à recouvrer qu’une provision plus élevée.
          La marche à suivre est détaillée dans l’<OdkazClanek slug="vyuctovani-sluzeb">article sur le décompte des charges</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>L’usure augmente plus vite que le nombre d’occupants.</strong> Ce qui, pour deux personnes, relève de
          l’<OdkazHeslo slug="bezne-opotrebeni">usure normale (běžné opotřebení)</OdkazHeslo>, devient souvent pour cinq un dégât
          que l’on peut retenir sur le dépôt de garantie.
        </Polozka>
        <Polozka>
          <strong>En cas de sinistre, vous devez savoir avec qui traiter.</strong> Et pour le contrôle du gaz, vous devez
          accéder à l’appartement — c’est plus difficile à organiser avec quelqu’un qui n’a jamais entendu parler de vous.
        </Polozka>
      </Seznam>

      <H2 id="smlouva">Ce qu’il faut convenir dans le bail</H2>
      <P>
        Une seule chose a du sens : vous réserver un droit d’accord là où la loi le permet, fixer un nombre raisonnable
        d’occupants et rappeler l’obligation de signalement. Vous n’en tirerez pas davantage.
      </P>
      <Ramecek druh="vzor">
        <p>
          « L’appartement est destiné à l’habitation de trois personnes au maximum. Le locataire est tenu de signaler par écrit au bailleur,
          sans retard injustifié, toute modification du nombre de personnes vivant dans l’appartement, y compris une diminution.
          L’accueil d’un nouveau membre du foyer du locataire qui n’est pas un proche du locataire
          requiert l’accord écrit préalable du bailleur. »
        </p>
      </Ramecek>
      <Ramecek druh="priklad">
        <p>
          Le locataire vit seul dans un deux-pièces avec kitchenette (2+kk). En mai, sa compagne emménage avec lui, en juillet la sœur
          de celle-ci. Pour sa compagne, le locataire vous a écrit le lendemain — rien à redire, c’est une proche
          et le signalement a été fait à temps. Pour la sœur, il n’a rien dit. En août, vous le découvrez lors d’un contrôle. La sœur n’est pas
          une proche du locataire : si vous vous êtes réservé un droit d’accord dans le bail, elle n’aurait pas dû être accueillie —
          et le signalement n’est jamais arrivé. La mise en demeure vise les deux points.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Dans Housio, vous enregistrez pour chaque appartement les différents locataires et le nombre d’occupants. Quand ce nombre change, vous avez
          la trace de combien de personnes habitent l’appartement et depuis quand — c’est exactement l’information dont vous avez besoin
          pour le décompte de l’eau comme pour un litige sur les provisions.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 octobre 2026" zdroje={META.zdroje} />
    </>
  )
}
