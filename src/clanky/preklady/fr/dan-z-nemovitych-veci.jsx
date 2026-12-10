import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dan-z-nemovitych-veci',
  nadpis: 'Taxe foncière sur un appartement loué en Tchéquie : déclaration, délais et montant',
  perex: 'Vous ne déposez de déclaration qu’après un changement, en 2027 au plus tard le 1er février. Vous devez payer avant le 31 mai, et une taxe plus élevée en deux versements. Comment se calcule la taxe sur un appartement, pourquoi vous la payez presque deux fois plus cher depuis 2024 et pourquoi vous ne pouvez pas la mettre dans le décompte du locataire.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kdo', nadpis: 'Qui paie la taxe et selon quelle situation' },
    { id: 'priznani', nadpis: 'Quand déposer la déclaration, et quand non' },
    { id: 'terminy', nadpis: 'Les échéances en 2027' },
    { id: 'vypocet', nadpis: 'Comment se calcule la taxe sur un appartement' },
    { id: 'zmeny', nadpis: 'Ce qui a changé depuis 2024 et à quoi s’attendre en 2027' },
    { id: 'najemnik', nadpis: 'La taxe et le locataire' },
    { id: 'vydaj', nadpis: 'La taxe comme dépense dans la déclaration d’impôt sur le revenu' },
  ],
  faq: [
    {
      otazka: 'Dois-je déposer chaque année une déclaration de taxe foncière ?',
      odpoved: 'Non. Vous ne déposez de déclaration que lorsque les éléments déterminants pour la taxe changent, typiquement quand vous achetez ou vendez un appartement, ou que vous le recevez par donation ou succession. Si seuls le taux, le coefficient communal ou le coefficient d’inflation changent, aucune déclaration n’est déposée et l’administration recalcule la taxe elle-même.',
    },
    {
      otazka: 'Jusqu’à quand déposer la déclaration de taxe foncière pour 2027 ?',
      odpoved: 'Le délai légal est le 31 janvier. En 2027, le 31 janvier tombe un dimanche : selon le § 33, alinéa 4, du code de procédure fiscale, le délai est reporté au jour ouvrable suivant, soit le lundi 1er février 2027.',
    },
    {
      otazka: 'Quand la taxe foncière pour 2027 est-elle exigible ?',
      odpoved: 'Si la taxe annuelle ne dépasse pas 5 000 CZK, vous la payez en une fois avant le 31 mai 2027. Une taxe plus élevée est payable en deux versements égaux, avant le 31 mai et avant le 30 novembre 2027, mais vous pouvez aussi la payer entièrement en mai.',
    },
    {
      otazka: 'Puis-je refacturer la taxe foncière au locataire ?',
      odpoved: 'Pas comme un service. La taxe n’est pas un service lié à l’usage de l’appartement, elle n’a sa place ni dans les provisions ni dans le décompte, et le contribuable est toujours le propriétaire. Vous pouvez seulement la répercuter dans le montant du loyer. Mais c’est alors du loyer, que vous imposez et dont l’augmentation obéit à ses propres règles.',
    },
    {
      otazka: 'La taxe foncière est-elle une dépense fiscalement déductible pour une location ?',
      odpoved: 'Oui, si vous déclarez vos frais réels pour les revenus locatifs. Vous incluez la taxe payée pour l’appartement loué dans vos dépenses. Si vous utilisez l’abattement forfaitaire de 30 %, la taxe est déjà comprise dans le forfait et vous ne la déduisez pas séparément.',
    },
    {
      otazka: 'J’ai vendu l’appartement en cours d’année. Qui paie la taxe pour cette année ?',
      odpoved: 'Vous. La taxe est établie selon la situation au 1er janvier : celui qui était propriétaire à cette date paie la taxe pour toute l’année. L’acheteur ne paie qu’à partir de l’année suivante et dépose une déclaration avant le 31 janvier.',
    },
  ],
  zdroje: [
    'loi n° 338/1992 Sb., relative à la taxe foncière, § 8, § 10, § 11, § 11f, § 12, § 13a, § 13b et § 15',
    '§ 33, alinéa 4, de la loi n° 280/2009 Sb., code de procédure fiscale',
    'loi n° 349/2023 Sb. (paquet de consolidation budgétaire)',
    'ministère des Finances : coefficient d’inflation pour 2027 (juillet 2026)',
  ],
}

export default function DanZNemovitychVeci() {
  return (
    <>
      <Perex>
        La taxe foncière est le plus petit impôt que vous payez en tant que bailleur, et c’est peut-être justement
        pour cela qu’on l’oublie. La déclaration ne se dépose qu’une fois, puis plus rien pendant des années, et quand
        arrive un nouvel appartement ou une vente, plus personne ne se souvient de la marche à suivre. Depuis 2024, en outre,
        la taxe n’est plus négligeable. Pour un appartement dans une grande ville, cela représente aujourd’hui facilement de quelques centaines à quelques
        milliers de couronnes par an et par appartement.
      </Perex>

      <Shrnuti>
        <li>Elle est payée par le propriétaire selon la situation au 1er janvier, même s’il loue l’appartement.</li>
        <li>Déclaration seulement après un changement : achat, vente, donation, succession. Pour 2027, au plus tard le 1er février 2027.</li>
        <li>Échéance le 31 mai 2027 ; une taxe supérieure à 5 000 CZK se paie en deux versements (31 mai et 30 novembre).</li>
        <li>Le coefficient d’inflation reste à 1,0 pour 2027. Mais les communes modifient le montant par des coefficients locaux.</li>
        <li>Vous ne pouvez pas la facturer au locataire comme un service. Avec les frais réels, vous la déduisez de l’impôt sur le revenu.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Qui paie la taxe et selon quelle situation</H2>
      <P>
        Le contribuable de la taxe sur les constructions et les lots est le <strong>propriétaire</strong> (<Zakon>§ 8 de la loi
        n° 338/1992 Sb.</Zakon>). Le fait que vous louiez l’appartement n’y change rien. C’est vous qui intéressez le centre des impôts (finanční úřad),
        pas le locataire.
      </P>
      <P>
        La taxe est établie <strong>selon la situation au 1er janvier</strong> de l’année concernée (<Zakon>§ 13b</Zakon>).
        Il en découle deux choses qui surprennent souvent les bailleurs :
      </P>
      <Seznam>
        <Polozka>
          Si vous vendez l’appartement en mars, c’est vous qui payez la taxe <strong>pour toute l’année</strong>. L’acheteur ne commence
          à payer qu’à partir de l’année suivante. C’est parfois compensé dans le contrat de vente, mais pas en vertu de la loi.
        </Polozka>
        <Polozka>
          Si vous achetez un appartement en cours d’année, vous ne payez pas la taxe pour cette année. Vous déposez la déclaration avant la fin
          de janvier de l’année suivante.
        </Polozka>
      </Seznam>
      <P>
        C’est le cadastre qui détermine qui est propriétaire. Lors d’un achat, c’est donc l’inscription{' '}
        <OdkazHeslo slug="vklad-do-katastru">au cadastre (vklad do katastru)</OdkazHeslo> qui compte, pas la signature du contrat
        de vente. Pour plus de détails, voir l’entrée <OdkazHeslo slug="dan-z-nemovitych-veci">taxe foncière
        (daň z nemovitých věcí)</OdkazHeslo> de l’encyclopédie.
      </P>

      <H2 id="priznani">Quand déposer la déclaration, et quand non</H2>
      <P>
        La déclaration ne se dépose <strong>que lorsque quelque chose change</strong>. Une fois déposée,
        la taxe est établie les années suivantes au montant de la dernière taxe connue, et vous n’avez rien à faire d’autre que
        payer (<Zakon>§ 13a</Zakon>).
      </P>
      <Tabulka
        hlavicka={['Situation', 'Déposer une déclaration ?']}
        radky={[
          ['Vous avez acheté un appartement (inscription au cadastre en 2026)', 'oui, au plus tard le 1er février 2027'],
          ['Vous avez vendu un appartement et il vous reste d’autres biens dans la région', 'oui, si la taxe change — vérifiez auprès de votre centre des impôts'],
          ['Vous avez reçu un appartement par donation ou succession', 'oui, avant le 31 janvier de l’année suivant l’acquisition'],
          ['La commune a modifié le coefficient local', 'non, l’administration recalcule la taxe elle-même'],
          ['Le taux légal ou le coefficient d’inflation a changé', 'non'],
          ['Rien n’a changé', 'non'],
        ]}
      />
      <P>
        Si seul un élément change dans le ressort du même centre des impôts, vous déposez une{' '}
        <strong>déclaration partielle</strong> portant uniquement sur la partie modifiée, sans tout reprendre. Vous déposez la déclaration
        sur formulaire papier, ou par voie électronique via le portail Moje daně.
      </P>
      <Ramecek druh="pozor">
        <p>
          <strong>Achat à cheval sur deux années.</strong> Si vous avez déposé la demande d’inscription en décembre, mais que
          le cadastre ne l’a inscrite qu’en janvier, un délai particulier s’applique : vous déposez la déclaration avant la fin du troisième
          mois suivant le mois de l’inscription (<Zakon>§ 13a, alinéa 11</Zakon>). Vérifiez les conditions
          exactes auprès de votre centre des impôts.
        </p>
      </Ramecek>
      <P>
        En cas de copropriété indivise, il suffit qu’un des copropriétaires dépose la déclaration. Mais si l’un d’eux ne dépose
        la déclaration que pour sa quote-part, chaque copropriétaire doit la déposer séparément.
      </P>

      <H2 id="terminy">Les échéances en 2027</H2>
      <Tabulka
        hlavicka={['Date', 'Quoi', 'Pourquoi ce jour-là']}
        radky={[
          ['1er février 2027', 'déclaration pour 2027', 'le 31 janvier légal est un dimanche, le délai est reporté au lundi'],
          ['31 mai 2027', 'taxe jusqu’à 5 000 CZK en totalité, première moitié d’une taxe plus élevée', '§ 15 de la loi relative à la taxe foncière'],
          ['30 novembre 2027', 'seconde moitié d’une taxe supérieure à 5 000 CZK', '§ 15 de la loi relative à la taxe foncière'],
        ]}
      />
      <P>
        Le report du délai découle du <Zakon>§ 33, alinéa 4, du code de procédure fiscale</Zakon> : lorsque le dernier jour du délai
        tombe un samedi, un dimanche ou un jour férié, le dernier jour est le jour ouvrable
        suivant. Une taxe supérieure à 5 000 CZK peut aussi être payée en totalité avant le 31 mai.
      </P>
      <P>
        Vous êtes tenu de payer à temps même si vous ne recevez aucun avis du centre des impôts. Les autres échéances du tournant de l’année, des relevés de compteurs à la déclaration d’impôt
        sur le revenu, se trouvent dans l’article{' '}
        <OdkazClanek slug="uzaverka-roku-pronajimatele">la clôture de l’année du bailleur</OdkazClanek>.
      </P>

      <H2 id="vypocet">Comment se calcule la taxe sur un appartement</H2>
      <P>
        Pour un appartement en pleine propriété (la loi parle de lot, jednotka), la taxe repose sur cinq chiffres :
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>La surface de plancher ajustée</strong> : la surface de plancher de l’appartement multipliée par 1,22 si
          une quote-part du terrain appartient à l’appartement, sinon par 1,20 (<Zakon>§ 10, alinéa 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Le taux</strong> : pour les appartements, 3,50 CZK par m² (<Zakon>§ 11, alinéa 1</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Le coefficient selon la taille de la commune</strong> : de 1,0 dans une commune de moins de 1 000 habitants, en passant par
          3,5 dans les villes de plus de 50 000 habitants et les villes statutaires, jusqu’à 4,5 à Prague. La commune peut
          le relever d’une catégorie par arrêté, Prague jusqu’à 5,0 (<Zakon>§ 11, alinéas 4 et 5</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Le coefficient local</strong> : la commune peut le fixer entre 0,5 et 5,0. Si elle ne le
          fixe pas, il est de 1,0 (<Zakon>§ 12</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Le coefficient d’inflation</strong> : pour 2027, il est de 1,0 (<Zakon>§ 11f</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Un deux-pièces avec kitchenette de 55 m² de surface de plancher, avec quote-part du terrain. La surface ajustée est de
          55 × 1,22 = 67,1 m². La base est de 67,1 × 3,50 CZK = 234,85 CZK, puis elle est multipliée par les coefficients.
        </p>
      </Ramecek>
      <Tabulka
        hlavicka={['Où se trouve l’appartement', 'Coefficients', 'Taxe annuelle (environ)']}
        radky={[
          ['Commune de 8 000 habitants, sans coefficient local', '1,6 × 1,0', '376 CZK'],
          ['Ville statutaire, sans coefficient local', '3,5 × 1,0', '822 CZK'],
          ['Prague, sans coefficient local', '4,5 × 1,0', '1 057 CZK'],
          ['Prague, coefficient local 2,0', '4,5 × 2,0', '2 114 CZK'],
        ]}
      />
      <P>
        Ce sont des communes types. Pour connaître le coefficient applicable dans la vôtre, consultez l’arrêté
        de la commune (vous le trouverez dans le Recueil des actes juridiques des collectivités territoriales sur
        sbirkapp.gov.cz) ou demandez au centre des impôts. Si vous avez plusieurs appartements, chacun est calculé
        séparément et les taxes s’additionnent.
      </P>

      <H2 id="zmeny">Ce qui a changé depuis 2024 et à quoi s’attendre en 2027</H2>
      <H3>Le paquet de consolidation : presque le double</H3>
      <P>
        La loi n° 349/2023 Sb., connue comme le paquet de consolidation budgétaire, a relevé à partir de 2024 les taux de la taxe
        foncière en moyenne d’un facteur 1,8. Pour les appartements, le taux est passé de 2 CZK à 3,50 CZK par m².
        Le même appartement à Prague, qui coûtait auparavant 600 CZK par an, coûte donc aujourd’hui, à coefficients égaux,
        plus de 1 050 CZK. Les recettes de la taxe ont à peu près doublé entre 2023 et 2024.
      </P>
      <H3>Le coefficient d’inflation : 1,0 pour l’instant</H3>
      <P>
        Le paquet a aussi introduit un coefficient d’inflation, censé relever automatiquement la taxe selon la hausse des prix.
        Il se calcule à partir de l’indice des prix à la consommation de mai par rapport à mai 2023, est arrondi
        à une décimale vers le bas et ne peut pas baisser. Pour 2024, il était de 1,0 en vertu de la loi,
        et en juillet 2026 le ministère des Finances a annoncé qu’<strong>il reste à 1,0 pour 2027
        aussi</strong>. La taxe n’augmente donc pas du fait de l’inflation en 2027. Mais dès que l’inflation cumulée depuis
        mai 2023 atteindra 10 %, le coefficient passera à 1,1 et la taxe augmentera d’un dixième d’un coup.
      </P>
      <H3>Les communes : c’est là que ça bouge cette année</H3>
      <P>
        Aujourd’hui, c’est la commune qui pèse le plus sur la taxe finale. Les arrêtés fixant les coefficients locaux pour 2027
        ont été adoptés par les communes au cours de 2026 : pour l’an prochain, tout est donc déjà connu. Certaines communes
        augmentent la taxe, d’autres la baissent.
        Říčany, par exemple, abaisse le coefficient pour les appartements de 5,0 à 0,8, en expliquant corriger une erreur de l’arrêté
        pour 2026. Vous n’avez pas à déclarer un changement de coefficient local, l’administration recalcule la taxe elle-même.
        Vérifiez-la néanmoins quand vous recevrez l’information de paiement. Ceux qui louent dans une commune qui a relevé
        le coefficient le verront sur leur rendement.
      </P>

      <H2 id="najemnik">La taxe et le locataire</H2>
      <P>
        Question fréquente : puis-je inscrire la taxe dans le décompte des charges du locataire ? <strong>Non.</strong>{' '}
        Les provisions et le décompte ne concernent que les services liés à l’usage de l’appartement selon la loi n° 67/2013
        Sb., c’est-à-dire le chauffage, l’eau, l’ascenseur, le nettoyage, les ordures et autres. La taxe foncière n’en fait
        pas partie : c’est une obligation du propriétaire. Il en va de même pour le fonds de travaux de la copropriété ou l’assurance de l’appartement.
      </P>
      <P>
        Ce que vous pouvez faire, c’est <strong>intégrer la taxe dans le loyer</strong>. Quand vous fixez le{' '}
        <OdkazClanek slug="vyse-najemneho">montant du loyer</OdkazClanek>, la taxe est l’un des coûts
        que le loyer doit couvrir. Gardez toutefois deux choses à l’esprit :
      </P>
      <Seznam>
        <Polozka>
          C’est alors tout simplement du loyer. Les{' '}
          <OdkazClanek slug="zvyseni-najmu">règles d’augmentation</OdkazClanek> s’y appliquent, et vous ne pouvez pas l’augmenter
          en cours de bail au seul motif que la commune a relevé le coefficient.
        </Polozka>
        <Polozka>
          Quand le locataire « paie la taxe », c’est votre revenu locatif et vous devez l’imposer en totalité.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          La commune a relevé le coefficient local et la taxe sur votre appartement est passée de 800 à 2 400 CZK par an.
          Cela fait 133 CZK de plus par mois. Vous ne pouvez pas le répercuter sur un bail en cours, sauf si une clause d’indexation
          ou la procédure légale d’augmentation du loyer le permet. Lors d’un nouveau bail ou d’une prolongation,
          vous pouvez en revanche l’intégrer dans le loyer.
        </p>
      </Ramecek>

      <H2 id="vydaj">La taxe comme dépense dans la déclaration d’impôt sur le revenu</H2>
      <P>
        La taxe foncière sur un appartement loué est une dépense engagée pour obtenir le revenu locatif. Son effet
        dans la déclaration d’impôt sur le revenu dépend du type de dépenses que vous déclarez :
      </P>
      <Seznam>
        <Polozka>
          <strong>Frais réels :</strong> vous incluez la taxe payée dans vos dépenses, avec
          les réparations, l’assurance, les intérêts d’emprunt ou les{' '}
          <OdkazHeslo slug="odpis">amortissements</OdkazHeslo>. Conservez le justificatif de paiement.
          Voir <OdkazHeslo slug="skutecne-vydaje">frais réels (skutečné výdaje)</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Abattement forfaitaire de 30 % :</strong> la taxe est déjà « cachée » dans le forfait et vous ne la déduisez pas
          séparément. Voir <OdkazHeslo slug="vydajovy-pausal">abattement forfaitaire (výdajový paušál)</OdkazHeslo>.
        </Polozka>
      </Seznam>
      <P>
        Pour un seul appartement, la taxe foncière est un détail dans la déclaration. Mais avec plusieurs appartements et des frais
        réels, ce serait dommage de la perdre. Tout ce qui peut être déduit et comment choisir entre
        le forfait et les frais réels, c’est dans l’article{' '}
        <OdkazClanek slug="dane-z-pronajmu">l’imposition des revenus locatifs</OdkazClanek>. Pour une comparaison rapide,
        utilisez le <OdkazKalkulacka slug="dan-z-pronajmu">calculateur d’impôt sur les revenus locatifs</OdkazKalkulacka>.
      </P>

      <Ramecek druh="housio">
        <p>
          Dans Housio, vous enregistrez la taxe foncière payée pour l’appartement comme une dépense, avec catégorie
          et justificatif. En fin d’année, vous la retrouvez avec les autres dépenses dans l’export Excel, qui
          sert de base à la déclaration d’impôt sur le revenu.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 décembre 2026" zdroje={META.zdroje} />
    </>
  )
}
