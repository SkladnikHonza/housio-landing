import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vyse-najemneho',
  nadpis: 'Fixer le loyer en Tchéquie : ni appartement vide, ni rendement trop bas',
  perex: 'Où savoir ce qui se pratique dans le quartier, comment passer des prix affichés aux prix réels, ce qu’un mois de vacance coûte au rendement et pourquoi le loyer le plus élevé n’est pas forcément le plus rentable.',
  tema: 'najemne',
  datum: '2026-10-05',
  minut: 8,
  sekce: [
    { id: 'zdroje', nadpis: 'Où savoir ce qui se pratique dans le quartier' },
    { id: 'srovnani', nadpis: 'Comment comparer de façon pertinente' },
    { id: 'vynos', nadpis: 'Calculez le rendement, pas seulement le loyer' },
    { id: 'prazdno', nadpis: 'Un mois de vacance coûte plus cher que vous ne le pensez' },
    { id: 'rozhodnuti', nadpis: 'Alors, combien demander' },
  ],
  faq: [
    {
      otazka: 'Où trouver le loyer habituel dans mon quartier ?',
      odpoved: 'Ce qui se rapproche le plus de la réalité, ce sont les annonces actuelles d’appartements comparables dans le même quartier, idéalement complétées par le prix auquel des appartements se sont réellement loués. Les cartes publiques des prix donnent un cadre approximatif, mais ne tiennent compte ni de l’état de l’appartement ni de l’étage.',
    },
    {
      otazka: 'Dois-je inclure les provisions pour charges dans le loyer ?',
      odpoved: 'Non. Le loyer et les provisions figurent séparément dans le bail, et dans l’annonce aussi, il vaut mieux indiquer les deux à part. Le candidat raisonne de toute façon sur le montant total, mais vous avez besoin de postes séparés pour la régularisation comme pour les impôts.',
    },
    {
      otazka: 'Qu’est-ce que le rendement brut et le rendement net ?',
      odpoved: 'Le rendement brut, c’est le loyer annuel divisé par le prix du bien. Le rendement net tient aussi compte des coûts — fonds de travaux, assurance, impôt, réparations et mois sans locataire. C’est justement cette différence qui décide si l’investissement est rentable.',
    },
    {
      otazka: 'Est-il rentable de demander un loyer plus bas à un locataire fiable ?',
      odpoved: 'Souvent, oui. Un mois de vacance emporte environ huit pour cent du rendement annuel, et un changement de locataire y ajoute le ménage, les annonces et du temps. Un locataire stable quelques pour cent moins cher est souvent plus avantageux que le montant le plus élevé possible.',
    },
    {
      otazka: 'Puis-je augmenter le loyer au bout d’un an ?',
      odpoved: 'Par la voie légale, au plus tôt un an après la dernière augmentation et de 20 % au maximum sur les trois dernières années. Avec une clause d’indexation sur l’inflation dans le bail, c’est ce qu’elle prévoit qui s’applique.',
    },
  ],
  zdroje: ['§ 2249 du Code civil', 'décret gouvernemental n° 453/2013 Sb.'],
}

export default function VyseNajemneho() {
  return (
    <>
      <Perex>
        Un loyer trop bas se voit tout de suite, un loyer trop élevé seulement après deux mois
        d’appartement vide. Ce guide explique comment arriver à un chiffre qui tient la route — et
        comment voir qu’un montant plus élevé ne vaut pas le coup, même si quelqu’un le propose.
      </Perex>

      <Shrnuti>
        <li>Comparez avec des locations réellement conclues, pas seulement avec les prix affichés.</li>
        <li>Séparez le loyer et les provisions pour charges dès l’annonce.</li>
        <li>Calculez le rendement net après coûts, pas seulement le loyer.</li>
        <li>Un mois de vacance avale environ huit pour cent du rendement annuel.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="zdroje">Où savoir ce qui se pratique dans le quartier</H2>
      <Seznam>
        <Polozka>
          <strong>Les annonces actuelles d’appartements comparables</strong> dans le même quartier.
          C’est la source la plus précise, mais attention : ce sont des prix demandés, pas des prix conclus.
        </Polozka>
        <Polozka>
          <strong>Les annonces qui ont disparu.</strong> Si vous suivez un appartement et qu’il a
          disparu au bout d’une semaine, le prix était bien fixé. S’il reste en ligne un mois en
          baissant peu à peu, vous voyez le plafond du marché.
        </Polozka>
        <Polozka>
          <strong>Les cartes publiques des loyers.</strong> Elles donnent un cadre approximatif pour
          le secteur, mais ne tiennent compte ni de l’étage, ni de l’état de l’appartement, ni de la vue.
        </Polozka>
        <Polozka>
          <strong>Le gestionnaire de l’immeuble ou les voisins</strong> qui louent eux aussi. C’est le
          moyen le plus rapide de connaître les montants réellement payés dans un immeuble donné.
        </Polozka>
      </Seznam>
      <P>
        Si vous <OdkazClanek slug="zvyseni-najmu">augmentez le loyer par la voie légale</OdkazClanek>,
        vous devez en plus justifier le <OdkazHeslo slug="srovnatelne-najemne">loyer comparable (srovnatelné nájemné)</OdkazHeslo>.
        Trois annonces imprimées d’appartements comparables constituent en pratique une base suffisante.
      </P>

      <H2 id="srovnani">Comment comparer de façon pertinente</H2>
      <P>
        Deux appartements 2+kk dans la même rue peuvent avoir un loyer qui diffère d’un cinquième.
        Pour comparer, gardez ces critères ensemble :
      </P>
      <Tabulka
        hlavicka={['Quoi comparer', 'Pourquoi c’est important']}
        radky={[
          ['Agencement et surface', 'Le prix au mètre baisse avec la taille — un studio rapporte le plus au mètre'],
          ['Étage et ascenseur', 'Un quatrième étage sans ascenseur peut faire baisser le loyer de dix pour cent'],
          ['État et équipement', 'Un appartement meublé et rénové est une autre catégorie qu’un appartement nu'],
          ['Performance énergétique', 'Des provisions élevées font baisser le loyer, car le candidat raisonne sur le montant total'],
          ['Stationnement et cave', 'En centre-ville, la place de parking est souvent un poste à part'],
          ['Accessibilité', 'Cinq minutes du métro ou d’un arrêt comptent plus pour une location que pour une vente'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Le candidat ne décide pas en fonction du loyer, mais du <strong>montant total mensuel</strong>.
          Un appartement à 18 000 CZK de loyer avec 5 500 CZK de provisions est pour lui plus cher
          qu’un appartement à 20 000 CZK avec 3 000 CZK de provisions. C’est pourquoi il est logique de
          fixer des provisions réalistes, et non élevées « par précaution ».
        </p>
      </Ramecek>

      <H2 id="vynos">Calculez le rendement, pas seulement le loyer</H2>
      <P>
        Le rendement brut est simple : loyer annuel divisé par le prix du bien. Le rendement net est
        celui sur lequel on peut fonder une décision.
      </P>
      <Ramecek druh="priklad">
        <p>
          Appartement à 4 100 000 CZK, loyer de 20 000 CZK par mois, soit 240 000 CZK par an.
          <strong> Rendement brut 5,9 %.</strong>
        </p>
        <p>
          Coûts annuels : fonds de travaux et gestion 24 000, assurance 4 000, taxe foncière 1 500,
          réparations et entretien 15 000 en moyenne, un mois sans locataire 20 000. Total 64 500 CZK.
        </p>
        <p>
          Revenu net 175 500 CZK, <strong>rendement net 4,3 %</strong> — et ce avant impôt.
        </p>
      </Ramecek>
      <P>
        L’amortissement, les intérêts et les autres postes qui réduisent la base imposable, vous les
        calculerez dans le <OdkazClanek slug="dane-z-pronajmu">calcul de l’impôt sur les revenus locatifs</OdkazClanek>.
      </P>

      <H2 id="prazdno">Un mois de vacance coûte plus cher que vous ne le pensez</H2>
      <P>
        Un appartement vide, ce n’est pas seulement un loyer manquant. C’est aussi le ménage, les
        photos, les annonces, les visites et le temps passé à choisir — et les charges de l’immeuble
        continuent de courir.
      </P>
      <Tabulka
        hlavicka={['Loyer', 'Coût d’un mois de vacance', 'Part du loyer annuel']}
        radky={[
          ['15 000 CZK', '15 000 CZK + charges de l’immeuble', 'plus de 8 %'],
          ['20 000 CZK', '20 000 CZK + charges de l’immeuble', 'plus de 8 %'],
          ['28 000 CZK', '28 000 CZK + charges de l’immeuble', 'plus de 8 %'],
        ]}
      />
      <P>
        Huit pour cent, c’est à peu près ce que vous gagneriez en augmentant le loyer de 1 600 CZK
        par mois pour un appartement à vingt mille. Autrement dit : si, à cause d’un prix plus élevé,
        l’appartement reste vide un mois de plus, toute l’augmentation s’efface pour l’année.
      </P>

      <H2 id="rozhodnuti">Alors, combien demander</H2>
      <Seznam cislovany>
        <Polozka><strong>Trouvez cinq appartements comparables</strong> et classez-les selon le montant total mensuel.</Polozka>
        <Polozka><strong>Placez votre appartement</strong> parmi eux selon son état, son étage et son accessibilité — honnêtement, pas selon ce que vous y avez investi.</Polozka>
        <Polozka><strong>Fixez le prix autour de la médiane</strong> si vous voulez louer vite, ou dans le tiers supérieur si vous avez le temps d’attendre.</Polozka>
        <Polozka><strong>Laissez passer deux semaines.</strong> Si aucune visite ne se présente, le prix est hors marché — et baisser après deux semaines coûte moins cher qu’attendre deux mois.</Polozka>
        <Polozka><strong>Mettez dans le bail une <OdkazHeslo slug="inflacni-dolozka">clause d’indexation sur l’inflation</OdkazHeslo></strong>, pour que le prix suive le marché sans négociation.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio affiche pour chaque bien un récapitulatif annuel des revenus et des coûts, si bien
          que vous n’avez pas à reconstituer le rendement net à partir de relevés. Si vous y saisissez
          aussi les dépenses et les mois de vacance, vous disposez au bout d’un an d’une base pour
          décider mieux qu’au feeling.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5 octobre 2026" zdroje={META.zdroje} />
    </>
  )
}
