import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'koupe-bytu-na-pronajem',
  nadpis: 'Acheter un appartement à louer en Tchéquie : ce qu’il faut regarder avant le prix',
  perex: 'Un appartement qui s’achète bien ne se loue pas forcément bien. En quoi un achat d’investissement diffère d’un achat pour soi, ce qu’il faut vérifier auprès de la copropriété (SVJ), quels frais annexes prévoir et où l’on perd le plus souvent de l’argent.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 10,
  sekce: [
    { id: 'jinak', nadpis: 'Pour le locataire, pas pour vous' },
    { id: 'naklady', nadpis: 'Ce que coûte réellement l’achat' },
    { id: 'svj', nadpis: 'Ce qu’il faut savoir sur l’immeuble et la copropriété' },
    { id: 'pravni', nadpis: 'Vérification juridique avant la signature' },
    { id: 'stav', nadpis: 'État technique et ce qui vaut la peine' },
    { id: 'vypocet', nadpis: 'Faites le calcul avant de signer' },
  ],
  faq: [
    {
      otazka: 'Quel type d’appartement se loue le mieux ?',
      odpoved: 'Les petits appartements proches des transports et des lieux de travail offrent généralement le meilleur rendement par couronne investie et le délai le plus court pour trouver un locataire. Les grands appartements se louent plus difficilement et plus lentement, car les familles qui peuvent se les offrir sont moins nombreuses — en revanche, les locataires y restent longtemps.',
    },
    {
      otazka: 'Combien prévoir pour les frais annexes de l’achat ?',
      odpoved: 'Vous ne payez plus de taxe sur l’acquisition, mais le reste demeure : droit administratif pour l’inscription au cadastre, expertise pour la banque, services juridiques et séquestre, éventuelle commission et surtout la remise en état de l’appartement pour pouvoir le louer. Pour un appartement ancien, cela représente souvent des dizaines à des centaines de milliers de couronnes.',
    },
    {
      otazka: 'Quel est le point le plus important à vérifier sur la copropriété ?',
      odpoved: 'L’état du fonds de réparation, les gros investissements prévus et les dettes des autres propriétaires. Un remplacement d’ascenseur ou une isolation thermique en préparation signifie soit une contribution ponctuelle, soit une hausse du paiement mensuel — et cela sort de votre rendement, pas de la poche du locataire.',
    },
    {
      otazka: 'Vaut-il la peine de rénover l’appartement avant de le louer ?',
      odpoved: 'Cela dépend si cela permet d’augmenter le loyer ou de raccourcir le délai pour trouver un locataire. Repeindre et réparer ce qui ne fonctionne pas est presque toujours rentable. Une cuisine de luxe dans un appartement en panneaux préfabriqués ne se rentabilise généralement pas par le loyer — le locataire ne paiera pas plus pour elle.',
    },
    {
      otazka: 'Dois-je acheter un appartement là où j’habite ?',
      odpoved: 'Si vous voulez gérer l’appartement vous-même, c’est un gros avantage — visites, sinistres et remises de clés sont une question de vingt minutes, pas d’une journée. Pour un appartement à l’autre bout du pays, prévoyez soit des déplacements, soit une société de gestion, et intégrez-la dans les coûts.',
    },
  ],
  zdroje: [
    '§ 1166 et suivants du Code civil (copropriété d’appartements)',
    'loi n° 256/2013 Sb., relative au cadastre des biens immobiliers',
    'loi n° 634/2004 Sb., relative aux droits administratifs',
  ],
}

export default function KoupeBytuNaPronajem() {
  return (
    <>
      <Perex>
        Pour un appartement destiné à vous-même, ce qui compte, c’est qu’il vous plaise. Pour un appartement à louer, ce qui compte,
        c’est qu’il plaise à quelqu’un que vous ne connaissez pas encore — et qu’il vous reste quelque chose une fois tous les coûts
        payés.
      </Perex>

      <Shrnuti>
        <li>C’est la demande locative qui décide, pas vos goûts.</li>
        <li>Les frais annexes de l’achat peuvent amputer le rendement d’un demi-point.</li>
        <li>Renseignez-vous sur le fonds de réparation et les investissements prévus par la copropriété avant de signer.</li>
        <li>Calculez le rendement net, pas le brut — et ce, avant le contrat de réservation.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="jinak">Pour le locataire, pas pour vous</H2>
      <P>
        L’erreur la plus fréquente lors d’un premier achat d’investissement, c’est d’acheter un appartement dans lequel on aimerait
        vivre. Le locataire a pourtant d’autres priorités — et surtout moins nombreuses, car il ne restera pas dans l’appartement
        vingt ans.
      </P>
      <Tabulka
        hlavicka={['Ce qui compte pour qui achète pour soi', 'Ce qui compte pour le locataire']}
        radky={[
          ['Orientation des fenêtres, vue', 'le prix et le trajet jusqu’au travail'],
          ['Voisins et calme pour des années', 'si l’appartement est libre tout de suite'],
          ['Ses propres goûts pour la cuisine', 'si la cuisine fonctionne'],
          ['Potentiel de plus-value', 'rien, cela ne l’intéresse pas'],
          ['Balcon en plus', 'parking en plus'],
        ]}
      />
      <Seznam>
        <Polozka>
          <strong>L’accessibilité compte le plus.</strong> Un arrêt à moins de dix minutes à pied raccourcit
          le délai pour trouver un locataire davantage qu’une salle de bains neuve.
        </Polozka>
        <Polozka>
          <strong>Les petits appartements se louent plus vite.</strong> Les gens qui cherchent un deux-pièces avec kitchenette (2+kk) sont
          bien plus nombreux que ceux qui cherchent un quatre-pièces avec cuisine (4+1). En revanche, dans un petit appartement, les locataires se succèdent
          plus souvent — et chaque changement, c’est un mois de vacance.
        </Polozka>
        <Polozka>
          <strong>Regardez qui habite dans le quartier.</strong> Quartier étudiant, familles, seniors —
          cela détermine la durée des baux à attendre et la fréquence à laquelle vous chercherez.
        </Polozka>
      </Seznam>

      <H2 id="naklady">Ce que coûte réellement l’achat</H2>
      <P>
        Le prix d’achat n’est pas le coût de l’achat. La bonne nouvelle, c’est que
        <strong> la taxe sur l’acquisition de biens immobiliers (daň z nabytí nemovitých věcí) n’existe plus</strong> — elle a été supprimée et l’acheteur
        ne paie rien à ce titre. Mais le reste demeure.
      </P>
      <Tabulka
        hlavicka={['Poste', 'Qui paie', 'Remarque']}
        radky={[
          ['Droit administratif pour l’inscription au cadastre', 'en général l’acheteur', 'selon le barème des droits administratifs'],
          ['Services juridiques et séquestre', 'souvent partagés', 'séquestre chez un avocat, un notaire ou une banque'],
          ['Expertise du bien pour la banque', 'l’acheteur', 'toujours en cas de prêt immobilier'],
          ['Commission de l’agence immobilière', 'selon le contrat', 'vérifiez qui la paie avant de signer la réservation'],
          ['Remise en état pour la location', 'l’acheteur', 'le poste le plus sous-estimé'],
          ['Équipement', 'l’acheteur', 'lave-linge, réfrigérateur, lits pour un appartement meublé'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Les deux derniers postes sont décisifs. Un appartement « prêt à emménager » l’est toujours d’après l’annonce
          — et après la remise des clés, vous découvrez qu’il faut repeindre, changer les robinets
          et acheter l’électroménager. Pour un appartement ancien, comptez plutôt en centaines de milliers de couronnes qu’en dizaines.
        </p>
      </Ramecek>

      <H2 id="svj">Ce qu’il faut savoir sur l’immeuble et la copropriété</H2>
      <P>
        Pour un lot dans un immeuble, vous n’achetez pas seulement l’appartement, mais aussi une quote-part des parties communes — et avec elle une part
        de ce qui attend l’immeuble. C’est l’aspect que les gens expédient quand ils achètent pour eux-mêmes et qui, dans un investissement,
        leur revient en boomerang.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>L’état du fonds de réparation.</strong> Combien il contient et combien est collecté chaque année. Un fonds vide
          dans un immeuble des années soixante signifie que quelqu’un devra payer — et ce quelqu’un, ce sera vous.
        </Polozka>
        <Polozka>
          <strong>Les investissements prévus.</strong> Les procès-verbaux des assemblées des deux ou trois dernières années.
          Remplacement d’ascenseur en préparation, toiture, isolation thermique, réseaux. Une hausse de la contribution au
          <OdkazHeslo slug="fond-oprav"> fonds de réparation (fond oprav)</OdkazHeslo> sort de votre rendement, vous ne pouvez pas
          la refacturer au locataire.
        </Polozka>
        <Polozka>
          <strong>Les dettes des propriétaires.</strong> Un immeuble où un tiers des propriétaires ne paie pas n’a pas de quoi financer les réparations,
          et les autres paient la différence. Interrogez directement le comité.
        </Polozka>
        <Polozka>
          <strong>Le prêt de la copropriété.</strong> Beaucoup d’immeubles ont contracté un prêt pour leur rénovation. La mensualité fait partie
          du paiement mensuel et courra encore des années.
        </Polozka>
        <Polozka>
          <strong>Les règles concernant la location.</strong> La <OdkazHeslo slug="svj">copropriété (SVJ)</OdkazHeslo> ne peut pas
          vous interdire de louer l’appartement, mais le règlement intérieur peut limiter l’hébergement de courte durée ou
          l’usage des parties communes. Lisez-le.
        </Polozka>
      </Seznam>

      <H2 id="pravni">Vérification juridique avant la signature</H2>
      <P>
        Téléchargez vous-même l’extrait du cadastre et lisez-le en entier — en particulier les parties C et D
        du titre de propriété (list vlastnictví).
      </P>
      <Tabulka
        hlavicka={['Ce qu’il faut chercher', 'Pourquoi']}
        radky={[
          ['Hypothèque (zástavní právo)', 'elle doit être radiée ou traitée via le séquestre'],
          ['Saisie, insolvabilité', 'la vente peut être nulle'],
          ['Servitude (věcné břemeno)', 'droit d’habitation viager d’un tiers dans l’appartement'],
          ['Droit de préemption', 'un copropriétaire peut être prioritaire'],
          ['Mention d’une procédure en cours', 'quelque chose se passe et n’est pas encore terminé'],
          ['Concordance de la surface et de l’agencement', 'ce qui figure dans l’annonce ne figure pas forcément au cadastre'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          N’envoyez le prix d’achat que sur un <strong>séquestre</strong> — chez un avocat, un notaire ou une banque.
          Jamais directement au vendeur avant l’inscription au cadastre. Les frais de séquestre représentent une fraction du prix
          de l’appartement et couvrent précisément la situation où quelque chose tourne mal entre la signature et l’inscription.
        </p>
      </Ramecek>

      <H2 id="stav">État technique et ce qui vaut la peine</H2>
      <P>
        Pour la location, la logique n’est pas la même que pour votre propre logement : un investissement doit se rentabiliser par le loyer
        ou par un délai plus court pour trouver un locataire. Sinon, c’est une dépense, pas un investissement.
      </P>
      <Tabulka
        hlavicka={['Intervention', 'Rentable ?']}
        radky={[
          ['Repeindre', 'presque toujours — l’appartement a une tout autre allure en photo comme lors de la visite'],
          ['Réparer ce qui ne fonctionne pas', 'toujours — sinon vous le réglerez plus cher lors du premier sinistre'],
          ['Remplacer l’électroménager ancien', 'généralement oui, surtout en économisant sur les réclamations'],
          ['Salle de bains neuve dans un appartement ancien', 'parfois — elle fait monter le loyer et élargit le cercle des candidats'],
          ['Cuisine de luxe dans un immeuble en panneaux préfabriqués', 'plutôt non — le locataire ne paiera pas plus pour elle'],
          ['Chauffage au sol, maison connectée', 'non — le locataire ne l’appréciera pas'],
        ]}
      />
      <P>
        N’oubliez pas les <OdkazClanek slug="povinne-revize">contrôles techniques obligatoires</OdkazClanek>. Pour un appartement
        équipé au gaz, il vous faut des rapports de contrôle valides avant même l’emménagement du locataire, et d’anciennes
        installations peuvent entraîner une dépense imprévue dès la première année.
      </P>

      <H2 id="vypocet">Faites le calcul avant de signer</H2>
      <P>
        Le contrat de réservation se signe vite et souvent sous pression. Un seul tableau établi avant vous
        épargnera des années d’explications sur les raisons pour lesquelles les chiffres ne collent pas.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Renseignez-vous sur le loyer réel</strong>, pas celui des annonces. Une annonce est une offre, pas
          une transaction conclue. Comment le déterminer est expliqué dans
          l’article <OdkazClanek slug="vyse-najemneho">sur le montant du loyer</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Additionnez le prix d’acquisition, tout compris</strong>, d’après le chapitre sur les coûts.
        </Polozka>
        <Polozka>
          <strong>Additionnez les coûts annuels</strong> : taxe foncière, assurance, fonds de réparation,
          contrôles techniques, réserve pour réparations, et ajoutez la vacance locative.
        </Polozka>
        <Polozka>
          <strong>Calculez le rendement net</strong> et comparez-le à ce que vous rapporterait un compte d’épargne.
          La méthode et les formules se trouvent dans l’article
          sur le <OdkazClanek slug="vynos-z-pronajmu">rendement locatif</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Calculez l’impôt.</strong> Frais réels contre forfait : le
          <OdkazKalkulacka slug="dan-z-pronajmu"> calculateur d’impôt sur les revenus locatifs</OdkazKalkulacka> s’en charge,
          et pour l’amortissement, le <OdkazKalkulacka slug="odpisy-nemovitosti">calculateur d’amortissement</OdkazKalkulacka>.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Un deux-pièces avec kitchenette (2+kk) à 4 200 000 CZK, loyer de 16 000 CZK. Sur la base du prix d’achat, le rendement brut est de 4,6 %.<br />
          En ajoutant 280 000 CZK de frais annexes et d’équipement, le prix d’acquisition atteint 4 480 000 CZK
          et le rendement brut tombe à 4,3 %. Après déduction de 36 000 CZK de coûts annuels, d’un mois de vacance
          tous les trois ans et de 22 608 CZK d’impôt, il reste 128 059 CZK.<br />
          Rendement net : <strong>2,9 %</strong> — cela peut toujours valoir la peine, mais c’est un autre chiffre
          que les 4,6 % avec lesquels vous vous étiez lancé.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Dès que vous avez acheté l’appartement, créez-le dans Housio avec le prix d’achat et le coût de la rénovation. Cela semble
          un détail, mais ce sont exactement les données dont vous aurez besoin pour l’amortissement
          et un jour lors de la vente — et dans cinq ans, vous ne les retrouverez plus nulle part.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 octobre 2026" zdroje={META.zdroje} />
    </>
  )
}
