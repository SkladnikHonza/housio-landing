import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'hypoteka-na-investicni-byt',
  nadpis: 'Crédit immobilier pour un appartement locatif en Tchéquie : ce qui change depuis avril 2026',
  perex: 'La Banque nationale tchèque a recommandé aux banques des limites plus strictes pour les crédits immobiliers d’investissement — LTV 70 % et DTI 7. Ce que cela signifie pour un troisième appartement, ce qui compte comme crédit d’investissement et pourquoi, fiscalement, les intérêts ne sont pas la même chose que la mensualité.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'limity', nadpis: 'Quelles limites s’appliquent aujourd’hui' },
    { id: 'investicni', nadpis: 'Qu’est-ce qu’un crédit immobilier d’investissement' },
    { id: 'doporuceni', nadpis: 'Une recommandation n’est pas une interdiction' },
    { id: 'prijem', nadpis: 'La banque compte-t-elle le loyer comme un revenu' },
    { id: 'dane', nadpis: 'Les intérêts oui, la mensualité non' },
    { id: 'rizika', nadpis: 'Ce qu’il faut craindre avec l’effet de levier' },
  ],
  faq: [
    {
      otazka: 'Quelles limites s’appliquent aujourd’hui de manière contraignante aux crédits immobiliers ?',
      odpoved: 'Seul le plafond de LTV est contraignant : 80 % de la valeur du bien hypothéqué, et 90 % pour les emprunteurs de moins de 36 ans qui financent leur propre logement. Selon la décision du conseil de la Banque nationale tchèque, les indicateurs DTI et DSTI restent désactivés, c’est-à-dire sans plafond contraignant.',
    },
    {
      otazka: 'Qu’a exactement recommandé la Banque nationale tchèque pour les crédits d’investissement ?',
      odpoved: 'Dans son communiqué de presse du 27 novembre 2025, elle a recommandé aux prêteurs d’appliquer à partir du 1er avril 2026 aux crédits immobiliers d’investissement un niveau plus prudent de LTV 70 % et de DTI 7. C’est une recommandation, pas un décret contraignant — mais en pratique, les banques s’y conforment.',
    },
    {
      otazka: 'Quand un crédit immobilier est-il considéré comme d’investissement par la Banque nationale tchèque ?',
      odpoved: 'Selon la définition de ce même communiqué, il s’agit d’un crédit accordé pour l’acquisition d’un troisième bien résidentiel ou plus, ou pour l’acquisition d’un bien résidentiel destiné à la location. Ce n’est donc pas seulement votre intention qui compte, mais aussi le nombre de biens que vous possédez déjà.',
    },
    {
      otazka: 'Puis-je déduire les intérêts du crédit de mes revenus locatifs ?',
      odpoved: 'Si vous déclarez vos frais réels, oui — les intérêts d’un crédit contracté pour acheter le bien loué sont une dépense fiscalement déductible. Le remboursement du capital n’est pas une dépense, il réduit seulement la dette. Avec l’abattement forfaitaire (výdajový paušál), vous ne pouvez rien déduire de plus : le forfait couvre tout.',
    },
    {
      otazka: 'La banque tiendra-t-elle compte du loyer que l’appartement me rapportera ?',
      odpoved: 'En général en partie — les banques ne retiennent typiquement qu’une fraction du loyer attendu, et souvent seulement sur présentation d’un bail signé. Ne comptez pas sur le revenu total d’un appartement non loué ; pour un premier appartement d’investissement, partez du principe que vous devez assumer le crédit avec vos autres revenus.',
    },
    {
      otazka: 'Dois-je emprunter si j’ai la somme totale pour acheter l’appartement ?',
      odpoved: 'C’est une question de comparaison entre le taux d’intérêt et le rendement, pas une réponse universelle. Si le taux est inférieur au rendement net de l’appartement, l’effet de levier augmente le rendement de vos fonds propres. S’il est supérieur, il le réduit. Et tout effet de levier amplifie aussi les pertes.',
    },
  ],
  zdroje: [
    'Banque nationale tchèque (ČNB), communiqué de presse du 27 novembre 2025 (recommandation sur les crédits immobiliers d’investissement)',
    'Banque nationale tchèque (ČNB), fixation des plafonds des indicateurs de crédit LTV, DTI et DSTI',
    '§ 24 de la loi sur l’impôt sur le revenu',
  ],
}

export default function HypotekaNaInvesticniByt() {
  return (
    <>
      <Perex>
        Depuis avril 2026, les banques calculent de façon plus stricte pour les crédits immobiliers d’investissement. Ce n’est ni une loi ni un décret,
        c’est une recommandation de la Banque nationale tchèque (Česká národní banka, ČNB) — mais en pratique, c’est sur cette base que les crédits sont accordés.
      </Perex>

      <Shrnuti>
        <li>Seule la LTV de 80 % est contraignante (90 % pour les moins de 36 ans achetant leur propre logement).</li>
        <li>Les indicateurs DTI et DSTI restent désactivés, sans plafond contraignant.</li>
        <li>Pour les crédits d’investissement, la ČNB recommande une LTV de 70 % et un DTI de 7 depuis le 1er avril 2026.</li>
        <li>D’investissement = troisième appartement ou plus, ou appartement destiné à la location.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="limity">Quelles limites s’appliquent aujourd’hui</H2>
      <Tabulka
        hlavicka={['Indicateur', 'Ce qu’il mesure', 'Plafond contraignant']}
        radky={[
          ['LTV', 'crédit ÷ valeur du bien hypothéqué', '80 %, 90 % pour les moins de 36 ans achetant leur propre logement'],
          ['DTI', 'dette totale ÷ revenu net annuel', 'désactivé — sans plafond contraignant'],
          ['DSTI', 'mensualités ÷ revenu net mensuel', 'désactivé — sans plafond contraignant'],
        ]}
      />
      <P>
        Le fait que les indicateurs DTI et DSTI n’aient pas de plafond contraignant ne signifie pas que la banque ne les calcule pas. Elle les calcule,
        mais selon ses propres règles. La désactivation signifie simplement que la ČNB ne l’y oblige pas.
      </P>

      <H2 id="investicni">Qu’est-ce qu’un crédit immobilier d’investissement</H2>
      <P>
        La définition de la recommandation de la ČNB est précise et mérite d’être lue, car elle ne concerne pas seulement ceux
        qui se disent « investisseurs ». Un crédit immobilier d’investissement est un crédit accordé :
      </P>
      <Seznam>
        <Polozka><strong>pour l’acquisition d’un troisième bien résidentiel ou plus</strong>, ou</Polozka>
        <Polozka><strong>pour l’acquisition d’un bien résidentiel destiné à la location.</strong></Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          C’est la première condition qui surprend. Vous avez l’appartement où vous vivez, la maison de campagne héritée de votre grand-mère
          et vous achetez un petit appartement pour votre fille qui part étudier ? C’est un troisième bien résidentiel — et la banque,
          conformément à la recommandation, appliquera la limite plus stricte, même s’il ne s’agit pas du tout d’un investissement.
        </p>
      </Ramecek>
      <P>
        La différence en pratique : pour un crédit ordinaire, vous apportez 20 % du prix, pour un crédit d’investissement 30 %. Pour un appartement à
        4 500 000 CZK, cela fait 900 000 CZK contre 1 350 000 CZK — soit 450 000 CZK de fonds propres en plus.
      </P>

      <H2 id="doporuceni">Une recommandation n’est pas une interdiction</H2>
      <P>
        Dans ce même communiqué du 27 novembre 2025, la ČNB a laissé les coussins de fonds propres inchangés et a publié les limites
        pour les crédits d’investissement sous forme de <strong>recommandation</strong>, et non de plafond contraignant.
        Elle a elle-même fait remarquer qu’un caractère juridiquement contraignant serait essentiel pour l’égalité des conditions sur le marché —
        autrement dit, qu’elle le préférerait.
      </P>
      <P>
        Pour vous, la conséquence est pratique : <strong>les banques diffèrent</strong>. Chacune met en œuvre la recommandation
        à sa manière et certaines peuvent être plus souples. Il est donc utile d’en interroger plusieurs,
        et de poser une question précise : « Considérez-vous ce crédit comme un crédit d’investissement au sens de la recommandation de la ČNB ? »
      </P>

      <H2 id="prijem">La banque compte-t-elle le loyer comme un revenu</H2>
      <P>
        En partie, et avec prudence. En règle générale, la banque ne retient qu’une fraction du loyer attendu —
        elle garde le reste comme réserve pour la vacance et les frais. Et elle veut souvent voir un bail
        signé, pas une estimation tirée des annonces.
      </P>
      <P>
        Pour un premier appartement d’investissement, partez donc du principe que vous devez assumer le crédit avec vos autres
        revenus. Ce n’est qu’au suivant que l’historique des loyers du premier appartement vous aidera — et là, il est utile d’avoir
        des revenus justifiés, pas seulement déclarés.
      </P>
      <Ramecek druh="priklad">
        <p>
          Un appartement à 4 500 000 CZK, loué 18 000 CZK par mois. La banque retient 70 % du loyer, soit
          12 600 CZK. La mensualité d’un crédit de 3 150 000 CZK (LTV 70 %) sur 25 ans à 4,5 % est d’environ
          17 500 CZK. La différence de 4 900 CZK par mois doit être couverte par vos propres revenus — et c’est la situation
          où l’appartement est loué.
        </p>
      </Ramecek>

      <H2 id="dane">Les intérêts oui, la mensualité non</H2>
      <P>
        C’est l’erreur la plus fréquente dans la déclaration de revenus locatifs. La mensualité du crédit comporte deux parties,
        et fiscalement, elles se comportent de façon totalement différente.
      </P>
      <Tabulka
        hlavicka={['Partie de la mensualité', 'Fiscalement', 'Pourquoi']}
        radky={[
          ['Intérêts', 'dépense déductible', 'c’est le prix de l’argent emprunté'],
          ['Capital', 'pas une dépense', 'vous remboursez seulement la dette, le bien vous reste'],
          ['Frais de gestion du crédit', 'dépense déductible', 'liés à l’obtention du revenu'],
          ['Assurance du bien', 'dépense déductible', 'liée au bien loué'],
        ]}
      />
      <P>
        Vous ne pouvez déduire les intérêts qu’avec les <OdkazHeslo slug="skutecne-vydaje">frais réels (skutečné výdaje)</OdkazHeslo>.
        Avec l’<OdkazHeslo slug="vydajovy-pausal">abattement forfaitaire (výdajový paušál)</OdkazHeslo>, tout est
        compris dans le forfait et vous ne déduisez rien de plus — ce qui, pour un appartement acheté à crédit, signifie généralement
        que le forfait n’est pas intéressant. Les deux options sont comparées dans
        l’article <OdkazClanek slug="dane-z-pronajmu">sur l’imposition des revenus locatifs</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Ne confondez pas avec la déduction des intérêts d’un crédit pour <strong>son propre logement</strong>{' '}
          selon le <Zakon>§ 15</Zakon>, que l’on déduit de la base imposable au titre de sa résidence.
          Pour un appartement que vous louez, c’est autre chose : les intérêts sont une dépense engagée pour obtenir le revenu
          selon le <Zakon>§ 24</Zakon>.
        </p>
      </Ramecek>

      <H2 id="rizika">Ce qu’il faut craindre avec l’effet de levier</H2>
      <P>
        Le crédit amplifie le résultat dans les deux sens. Voici ce qui se passe quand quelque chose tourne mal :
      </P>
      <Seznam>
        <Polozka>
          <strong>L’appartement vide.</strong> Le loyer ne tombe plus, la mensualité si. Trois mois sans locataire
          dans un appartement où la mensualité dépasse le loyer, c’est de l’argent à prendre ailleurs.
        </Polozka>
        <Polozka>
          <strong>La fin de la période de taux fixe.</strong> Le taux change, la mensualité aussi. Un appartement rentable à 2,5 %
          perd de l’argent à 5,5 % — et jusqu’à la fin de la période fixe, vous n’y pouvez rien.
        </Polozka>
        <Polozka>
          <strong>Le locataire qui ne paie pas.</strong> Le recouvrement prend des mois et la mensualité court pendant tout ce temps.
          La marche à suivre est décrite dans l’<OdkazClanek slug="neplatici-najemnik">article sur le locataire qui ne paie pas</OdkazClanek>,
          mais même la procédure la plus rapide ne vous rend pas l’argent tout de suite.
        </Polozka>
        <Polozka>
          <strong>La baisse des prix.</strong> Avec une LTV de 70 %, une baisse de 30 % suffit pour que la dette égale la valeur du bien.
          La banque le verra lors d’un refinancement.
        </Polozka>
      </Seznam>
      <P>
        Rien de tout cela n’est une raison de ne pas emprunter. C’est une raison d’avoir une réserve — et pour un appartement
        acheté à crédit, on considère comme raisonnable au moins six mois de mensualités de côté, plus une réserve pour les travaux.
      </P>

      <Ramecek druh="housio">
        <p>
          Dans Housio, vous suivez pour chaque appartement les revenus et les dépenses, y compris les intérêts et l’assurance : en fin d’année,
          vous avez ainsi réunies les pièces pour les frais réels et vous n’avez pas à les reconstituer à partir des relevés. Le récapitulatif
          annuel vous montre aussi combien de mois l’appartement a été occupé.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 octobre 2026" zdroje={META.zdroje} />
    </>
  )
}
