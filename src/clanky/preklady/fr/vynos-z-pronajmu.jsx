import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vynos-z-pronajmu',
  nadpis: 'Rendement locatif en Tchéquie : comment le calculer sans se mentir',
  perex: 'Le rendement brut vous dit que l’appartement rapporte cinq pour cent. Une fois déduit ce que vous payez réellement, il en reste souvent la moitié. Comment calculer le rendement net, ce qui entre dans les coûts et pourquoi le rendement des fonds propres est un autre chiffre que le rendement du prix de l’appartement.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 9,
  sekce: [
    { id: 'hruby', nadpis: 'Le rendement brut, et pourquoi il ne suffit pas' },
    { id: 'cisty', nadpis: 'Le rendement net : ce qu’il faut déduire' },
    { id: 'kapital', nadpis: 'Le rendement des fonds propres' },
    { id: 'neobsazenost', nadpis: 'Comptez sur le fait que l’appartement sera parfois vide' },
    { id: 'zhodnoceni', nadpis: 'La plus-value n’est pas un rendement tant que vous n’avez pas vendu' },
    { id: 'srovnani', nadpis: 'À quoi comparer le rendement' },
  ],
  faq: [
    {
      otazka: 'Quel est un bon rendement pour un appartement ?',
      odpoved: 'Il n’existe pas de chiffre universel, et celui qui en avance un cherche à vendre. La comparaison pertinente se fait avec une alternative sans risque : si un compte d’épargne ou une obligation d’État vous rapporte à peu près autant que le rendement net de l’appartement, vous ne recevez rien de plus pour le risque et le travail. L’écart entre les deux, c’est ce que la location vous paie pour vos soucis.',
    },
    {
      otazka: 'Dois-je inclure la mensualité du prêt immobilier dans le rendement ?',
      odpoved: 'Pas dans le rendement net du prix du bien — celui-ci doit mesurer le bien, pas son mode de financement. Dans le rendement des fonds propres, oui, mais seulement la part d’intérêts ; le remboursement du capital n’est pas un coût, c’est seulement un transfert d’argent du compte vers le patrimoine.',
    },
    {
      otazka: 'L’amortissement fait-il partie des coûts ?',
      odpoved: 'Dans le calcul fiscal, oui ; dans le calcul de trésorerie, non. L’amortissement réduit l’impôt, mais aucun argent ne sort de votre compte. Pour juger si l’appartement est rentable, raisonnez surtout en argent réel ; ajoutez ensuite l’amortissement comme économie d’impôt.',
    },
    {
      otazka: 'Comment calculer le rendement si je suis en train d’acheter l’appartement ?',
      odpoved: 'Incluez dans le prix d’acquisition les frais annexes — droit d’inscription au cadastre, expertise, services juridiques, commission et surtout les frais de remise en état de l’appartement pour pouvoir le louer. Sans eux, le rendement ressort trop optimiste d’un point de pourcentage entier.',
    },
    {
      otazka: 'Est-il utile de calculer le rendement d’un appartement que je possède depuis des années ?',
      odpoved: 'Oui, mais pas à partir du prix d’achat d’origine. Calculez-le à partir de la valeur de marché actuelle : c’est le montant que vous détenez réellement dans l’appartement. Un appartement acheté il y a dix ans peut afficher un beau rendement par rapport au prix de l’époque et un rendement médiocre par rapport à celui d’aujourd’hui — et c’est ce deuxième chiffre qui décide s’il vaut la peine de le garder.',
    },
  ],
  zdroje: ['Calcul propre ; les taux et délais utilisés reposent sur la réglementation fiscale tchèque en vigueur à la date de mise à jour.'],
}

export default function VynosZPronajmu() {
  return (
    <>
      <Perex>
        « Cet appartement rapporte six pour cent. » Il s’agit presque toujours du rendement brut, c’est-à-dire du loyer annuel divisé
        par le prix. Les chiffres qui restent après l’impôt, l’assurance, le fonds de réparation et un mois de vacance
        sont tout autres.
      </Perex>

      <Shrnuti>
        <li>Rendement brut = loyer annuel ÷ prix d’acquisition, frais annexes compris.</li>
        <li>Le rendement net déduit tout ce qui sort de votre compte.</li>
        <li>La vacance locative n’est pas de la malchance, c’est une ligne du budget.</li>
        <li>La plus-value n’est pas un revenu tant que vous n’avez pas vendu.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="hruby">Le rendement brut, et pourquoi il ne suffit pas</H2>
      <P>
        Le rendement brut est le chiffre le plus simple que vous puissiez avoir sur un appartement :
      </P>
      <Ramecek druh="priklad">
        <p>
          Un appartement à 4 500 000 CZK, loyer de 18 000 CZK par mois hors charges.<br />
          Loyer annuel 216 000 CZK ÷ 4 500 000 CZK = <strong>4,8 % de rendement brut</strong>.
        </p>
      </Ramecek>
      <P>
        Deux choses gonflent le plus souvent ce chiffre. La première : on ne compte dans le prix que le prix
        d’achat, pas ce que l’achat a réellement coûté. La seconde : on inclut dans le loyer les provisions pour charges (zálohy na služby),
        qui ne sont pourtant pas votre revenu — vous ne faites que les encaisser et, en fin d’année, procéder à leur
        <OdkazClanek slug="vyuctovani-sluzeb"> régularisation</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Le prix d’acquisition comprend aussi les frais annexes : droit d’inscription au cadastre, expertise pour
          la banque, services juridiques, éventuelle commission et surtout ce que vous avez dû investir dans l’appartement avant
          de pouvoir le louer. Pour un appartement ancien, cela représente souvent des centaines de milliers de couronnes et fait varier le rendement d’un demi-point
          ou plus.
        </p>
      </Ramecek>

      <H2 id="cisty">Le rendement net : ce qu’il faut déduire</H2>
      <P>
        Le rendement net tient compte de ce qui sort réellement de votre compte. La liste n’est pas longue, mais presque personne
        ne l’a en entier :
      </P>
      <Tabulka
        hlavicka={['Poste', 'Montant annuel typique', 'Remarque']}
        radky={[
          ['Taxe foncière (daň z nemovitých věcí)', 'de quelques centaines à quelques milliers de CZK', 'payée par le propriétaire, taux relevés depuis 2024'],
          ['Assurance du bien', 'quelques milliers de CZK', 'charge fiscalement déductible'],
          ['Contribution au fonds de réparation', 'de quelques milliers à quelques dizaines de milliers de CZK', 'pour un lot en copropriété (SVJ), à la charge du propriétaire'],
          ['Réparations et entretien', 'difficile à estimer, prévoyez une réserve', 'le poste le plus sous-estimé'],
          ['Contrôles techniques', 'de quelques centaines à quelques milliers de CZK', 'gaz, électricité, cheminée'],
          ['Vacance locative', 'voir ci-dessous', 'comptez-la, même si elle n’a pas eu lieu cette année'],
          ['Impôt sur le revenu', '15 % de la base', 'après déduction des frais ou du forfait'],
        ]}
      />
      <P>
        Le rendement net se calcule alors ainsi : <strong>(loyer annuel − coûts annuels) ÷ prix d’acquisition</strong>.
        Dans l’exemple ci-dessus : 216 000 CZK de loyer, 38 000 CZK de coûts, 26 700 CZK d’impôt sur la différence —
        il reste 151 300 CZK, soit <strong>3,4 % de rendement net</strong>. Des 4,8 %, près d’un
        tiers a disparu.
      </P>
      <P>
        L’impôt exact que vous paierez dépend de si vous déduisez les frais réels ou le
        <OdkazHeslo slug="vydajovy-pausal"> forfait de frais (výdajový paušál)</OdkazHeslo>. Les deux variantes côte à côte sont
        calculées par le <OdkazKalkulacka slug="dan-z-pronajmu">calculateur d’impôt sur les revenus locatifs</OdkazKalkulacka>,
        et le contexte est expliqué dans l’<OdkazClanek slug="dane-z-pronajmu">article sur l’impôt sur les revenus locatifs</OdkazClanek>.
      </P>

      <H2 id="kapital">Le rendement des fonds propres</H2>
      <P>
        Deux questions différentes, deux chiffres différents :
      </P>
      <Seznam>
        <Polozka>
          <strong>Cet appartement est-il rentable ?</strong> → rendement sur l’ensemble du prix d’acquisition, quel que soit
          son mode de financement. Il mesure le bien.
        </Polozka>
        <Polozka>
          <strong>Ai-je intérêt à y placer mon argent ?</strong> → rendement des fonds propres,
          c’est-à-dire de ce que vous avez apporté vous-même dans l’appartement. Il mesure votre investissement.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Le même appartement à 4 500 000 CZK, prêt immobilier de 3 000 000 CZK, apport personnel de 1 500 000 CZK.
          Intérêts sur l’année : 135 000 CZK (4,5 %). Le revenu net après coûts et impôt était de 151 300 CZK ;
          après les intérêts, il reste 16 300 CZK.<br />
          Rendement des fonds propres : 16 300 ÷ 1 500 000 = <strong>1,1 %</strong>.<br />
          Mais dans le même temps, les locataires ont remboursé pour vous une partie du capital sur l’année — et celle-ci reste dans votre patrimoine.
        </p>
      </Ramecek>
      <P>
        C’est là l’effet de levier, qui joue dans les deux sens. Quand le taux d’intérêt est inférieur au rendement net
        du bien, le prêt augmente le rendement de vos fonds propres. Quand il est supérieur, il le réduit —
        et peut même le faire passer sous zéro. Les limites et conditions sont détaillées
        dans l’<OdkazClanek slug="hypoteka-na-investicni-byt">article sur le prêt immobilier pour un appartement d’investissement</OdkazClanek>.
      </P>

      <H2 id="neobsazenost">Comptez sur le fait que l’appartement sera parfois vide</H2>
      <P>
        Entre deux locataires, il y a presque toujours un trou : préavis, ménage, peinture, annonce,
        visites, signature. Un mois, c’est une estimation optimiste.
      </P>
      <P>
        Un mois de vacance par an signifie que vous encaissez 11 loyers au lieu de 12 — soit 8,3 % de revenu
        en moins. Dans l’exemple ci-dessus, le rendement net passe ainsi de 3,4 % à 3,1 %. Et c’est le cas où
        rien ne tourne mal.
      </P>
      <Ramecek druh="pozor">
        <p>
          Ne comptez pas la vacance comme « cette année, ça n’est pas arrivé, donc zéro ». Comptez-la en moyenne :
          si vos locataires changent tous les trois ans et que le changement prend un mois, cela fait un mois sur
          36 — soit environ 2,8 % par an, de façon permanente.
        </p>
      </Ramecek>

      <H2 id="zhodnoceni">La plus-value n’est pas un rendement tant que vous n’avez pas vendu</H2>
      <P>
        Un appartement acheté 3 000 000 CZK qui vaut aujourd’hui 4 500 000 CZK vous a fait gagner
        1 500 000 CZK. Sur le papier. Tant que vous ne vendez pas, ce n’est pas un revenu — vous ne pouvez pas en vivre ni
        payer avec la réfection du toit.
      </P>
      <P>
        De plus, tout ne vous revient pas. Si le produit de la vente n’est pas exonéré, vous l’imposez —
        et ce qui compte alors, c’est la date à laquelle vous avez acquis l’appartement.
        C’est expliqué dans l’<OdkazClanek slug="dan-pri-prodeji-bytu">article sur l’impôt lors de la vente d’un appartement</OdkazClanek>.
      </P>
      <P>
        Inclure la plus-value dans le rendement locatif revient donc à mélanger deux choses différentes. La location est
        un revenu régulier avec des coûts réguliers. La plus-value est un élément ponctuel et incertain,
        qui se concrétise une fois — ou pas.
      </P>

      <H2 id="srovnani">À quoi comparer le rendement</H2>
      <P>
        Un chiffre seul ne dit rien. Il ne prend son sens que comparé — et pas à un autre appartement, mais
        à l’alternative dont vous disposez.
      </P>
      <Seznam>
        <Polozka>
          <strong>Au taux sans risque.</strong> Un compte d’épargne ou une obligation d’État ne coûte rien
          et ne prend pas de temps. L’écart entre eux et le rendement net de l’appartement, c’est ce que la location vous paie
          pour le risque et le travail. Si l’écart est nul, vous travaillez gratuitement.
        </Polozka>
        <Polozka>
          <strong>À votre propre temps.</strong> La location n’est pas un revenu passif. Visites, régularisation des charges,
          contrôles techniques, réparations, parfois un litige. Si vous gérez vous-même, cela représente quelques dizaines d’heures par an —
          et elles ne sont pas comptées dans le rendement.
        </Polozka>
        <Polozka>
          <strong>À l’état de l’appartement.</strong> Un appartement qui aura besoin dans cinq ans d’une nouvelle salle de bains
          et de nouvelles fenêtres n’a pas le rendement qu’affiche le tableau. Il a un rendement diminué de cette rénovation — simplement pas encore
          payée.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Dans Housio, vous voyez pour chaque appartement les revenus et les dépenses de l’année côte à côte, ainsi que le taux d’occupation —
          c’est-à-dire exactement les chiffres à partir desquels se calcule le rendement net. Vous n’avez pas à les chercher dans vos relevés bancaires
          et votre dossier de factures, ni à estimer combien de mois l’appartement est resté vide.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 octobre 2026" zdroje={META.zdroje} />
    </>
  )
}
