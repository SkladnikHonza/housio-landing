import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vydaje-z-pronajmu',
  nadpis: 'Frais réels d’une location en Tchéquie : que déduire et quels justificatifs garder',
  perex: 'Quand les frais réels battent l’abattement forfaitaire de 30 %, ce que vous pouvez exactement déduire du loyer, ce qu’il en est du fonds de travaux et de l’amélioration technique, combien de temps conserver les justificatifs et que faire si vous avez plusieurs appartements ou en êtes propriétaires à deux.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'kdy', nadpis: 'Quand les frais réels sont avantageux' },
    { id: 'seznam', nadpis: 'Ce que vous pouvez déduire' },
    { id: 'fond-oprav', nadpis: 'Fonds de travaux : une dépense dès le paiement' },
    { id: 'oprava', nadpis: 'Réparation ou amélioration technique' },
    { id: 'doklady', nadpis: 'Registres et durée de conservation des justificatifs' },
    { id: 'vice-bytu', nadpis: 'Plusieurs appartements, époux et copropriétaires' },
  ],
  faq: [
    {
      otazka: 'Puis-je appliquer le forfait à un appartement et les frais réels à un autre ?',
      odpoved: 'Non. Les revenus locatifs au sens du § 9 forment une seule base imposable partielle, et vous choisissez le mode de déduction des dépenses pour tous les biens loués ensemble. Vous pouvez en changer pour l’année suivante, mais pas rétroactivement dans une déclaration déjà déposée.',
    },
    {
      otazka: 'La contribution au fonds de travaux est-elle une dépense déductible ?',
      odpoved: 'Oui. Selon l’instruction GFŘ D-59, les versements du propriétaire d’un lot pour les dépenses de fonctionnement, c’est-à-dire au fonds de travaux et sur le compte de la copropriété, sont, pour celui qui ne tient pas de comptabilité, une dépense déductible au moment du paiement. La part utilisée pour une amélioration technique ne se déduit toutefois que par l’amortissement.',
    },
    {
      otazka: 'Où passe la limite entre réparation et amélioration technique ?',
      odpoved: 'Une réparation remet le bien dans son état d’origine. Une amélioration technique est une surélévation, une extension, une modification de construction, une reconstruction ou une modernisation. Si les dépenses correspondantes dépassent au total 80 000 CZK pour un même bien, elles ne passent pas immédiatement en dépense, mais augmentent le prix d’acquisition et s’amortissent.',
    },
    {
      otazka: 'Combien de temps dois-je conserver les factures de réparations ?',
      odpoved: 'Au moins jusqu’à la fin du délai d’établissement de l’impôt pour l’année concernée. Ce délai est de trois ans à compter de l’expiration du délai de dépôt de la déclaration et peut, dans certaines circonstances, être prolongé, jusqu’à dix ans au plus. Conservez les justificatifs de l’achat de l’appartement et des améliorations techniques pendant toute la durée de l’amortissement.',
    },
    {
      otazka: 'Nous louons avec ma femme un appartement de notre communauté de biens. Qui dépose la déclaration ?',
      odpoved: 'Selon le § 9, alinéa 2, de la loi relative aux impôts sur le revenu, les revenus locatifs issus de la communauté de biens des époux ne sont imposés que chez l’un des époux. Celui-ci déclare la totalité du revenu et toutes les dépenses. Vous choisissez vous-mêmes lequel ; l’autre époux ne déclare alors pas la location.',
    },
  ],
  zdroje: [
    '§ 9, § 12, § 26, alinéa 8, et § 33 de la loi n° 586/1992 Sb., relative aux impôts sur le revenu',
    'instruction GFŘ D-59, partie relative au § 9, alinéa 3',
    '§ 97, alinéa 5, et § 148 du code de procédure fiscale (loi n° 280/2009 Sb.)',
  ],
}

export default function VydajeZPronajmu() {
  return (
    <>
      <Perex>
        Le forfait est pratique : vous déduisez 30 % et vous ne justifiez rien. Mais si vous avez un emprunt, amortissez l’appartement
        ou avez changé la chaudière cette année, le forfait vous fait payer inutilement plus d’impôt. Cet article n’approfondit
        que les dépenses. Les bases, c’est-à-dire quand déposer la déclaration et comment fonctionne le § 9, se trouvent dans l’article
        sur l’<OdkazClanek slug="dane-z-pronajmu">imposition des revenus locatifs</OdkazClanek>.
      </Perex>

      <Shrnuti>
        <li>Les frais réels sont avantageux dès qu’ils dépassent 30 % des revenus. Avec un emprunt et des amortissements, c’est presque toujours le cas.</li>
        <li>La contribution au fonds de travaux est une dépense de l’année où vous la payez. Exception : la part consacrée à une amélioration technique.</li>
        <li>Les travaux de plus de 80 000 CZK qui valorisent l’appartement ne se déduisent pas immédiatement, ils s’amortissent.</li>
        <li>Conservez les justificatifs au moins trois ans après le délai de déclaration. Pour les amortissements, pendant toute la durée de l’amortissement.</li>
        <li>On ne peut pas combiner forfait et frais réels pour différents appartements. Vous choisissez une fois pour tous.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Quand les frais réels sont avantageux</H2>
      <P>
        Selon le <Zakon>§ 9, alinéa 4, de la loi relative aux impôts sur le revenu</Zakon>, vous pouvez, au lieu des dépenses justifiées, déduire 30 % des revenus
        locatifs, dans la limite de 600 000 CZK par an. La règle est donc simple : si vos frais réels (skutečné výdaje)
        de l’année dépassent 30 % des loyers, il vaut la peine de les déclarer.
      </P>
      <P>
        Le forfait comporte deux pièges dont on parle peu :
      </P>
      <Seznam>
        <Polozka>
          <strong>Il couvre absolument tout.</strong> Selon le <Zakon>§ 9, alinéa 5, de la même loi</Zakon>, il inclut
          toutes les dépenses liées à la location. On ne peut ajouter au forfait ni les intérêts ni une grosse réparation.
        </Polozka>
        <Polozka>
          <strong>Les amortissements des années au forfait sont perdus.</strong> Selon le <Zakon>§ 26, alinéa 8, de la même loi</Zakon>,
          lors d’une année au forfait, vous ne les tenez qu’en registre. Cette année d’amortissement est perdue et la durée d’amortissement
          n’est pas prolongée d’autant.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          <strong>Un deux-pièces avec kitchenette (2+kk) d’un prix d’acquisition de 2 000 000 CZK sans quote-part du terrain, loyer de 15 000 CZK par mois, soit 180 000 CZK par an.</strong>
        </p>
        <p>
          <strong>Forfait :</strong> dépenses 54 000 CZK, base imposable 126 000 CZK, impôt à 15 % = 18 900 CZK.
        </p>
        <p>
          <strong>Frais réels :</strong> amortissement (linéaire, 3,4 % à partir de la deuxième année) 68 000 + intérêts d’emprunt 40 000 + fonds de travaux
          18 000 + réparations 6 000 + assurance 3 000 + taxe foncière 1 200 = 136 200 CZK.
          Base imposable 43 800 CZK, impôt à 15 % = 6 570 CZK.
        </p>
        <p>
          La différence dépasse 12 000 CZK pour une seule année. Sans emprunt et sans amortissement, en revanche, les frais réels
          ne s’élèveraient qu’à 28 200 CZK et le forfait l’emporterait nettement.
        </p>
      </Ramecek>
      <P>
        Vous pouvez tester vos propres chiffres avec le <OdkazKalkulacka slug="dan-z-pronajmu">calculateur d’impôt
        sur les revenus locatifs</OdkazKalkulacka> et calculer l’amortissement avec le <OdkazKalkulacka slug="odpisy-nemovitosti">calculateur
        d’amortissement</OdkazKalkulacka>. Attention : le mode choisi ne peut plus être modifié rétroactivement dans une déclaration déposée.
      </P>

      <H2 id="seznam">Ce que vous pouvez déduire</H2>
      <P>
        En règle générale, est une dépense ce que vous avez engagé pour obtenir, assurer et conserver vos revenus
        locatifs. Pour un appartement ordinaire, il s’agit principalement de ceci :
      </P>
      <Tabulka
        hlavicka={['Dépense', 'Points d’attention']}
        radky={[
          ['Intérêts de l’emprunt ou du crédit pour l’appartement loué', 'Seulement les intérêts, pas le remboursement du capital. La banque vous envoie une attestation chaque année.'],
          ['Amortissement de l’appartement', 'Cinquième groupe d’amortissement, 30 ans. Le terrain ne s’amortit pas.'],
          ['Contributions au fonds de travaux et à la gestion de l’immeuble', 'Dépense au moment du paiement, sauf la part consacrée à une amélioration technique. Voir plus bas.'],
          ['Réparations et entretien que vous payez', 'Pas les menues réparations payées par le locataire.'],
          ['Assurance de l’appartement et responsabilité civile', 'Seulement l’assurance relative à l’appartement loué.'],
          ['Taxe foncière', 'Pour l’appartement loué, l’année du paiement.'],
          ['Rémunération du gestionnaire, commission d’agence, annonces', 'Si elles concernent la location, pas la vente de l’appartement.'],
          ['Frais du compte dédié à la location, déplacements à l’appartement, frais postaux', 'Vous devez pouvoir prouver le lien avec la location.'],
        ]}
      />
      <H3>Ce qui n’est pas une dépense</H3>
      <Seznam>
        <Polozka>
          <strong>Les services refacturés au locataire.</strong> Si vous encaissez des provisions pour l’eau, le chauffage ou
          le nettoyage et que vous les régularisez selon les coûts réels, ils ne sont, selon l’instruction GFŘ D-59, ni votre
          revenu ni votre dépense. Ne les mettez donc pas dans les dépenses, même si la copropriété vous les facture.
        </Polozka>
        <Polozka>
          <strong>Le remboursement du capital.</strong> L’argent consacré à l’achat de l’appartement se retrouve dans les dépenses via les amortissements.
        </Polozka>
        <Polozka>
          <strong>Les équipements et travaux pour votre usage personnel.</strong> Si vous habitez vous-même l’appartement une partie de l’année,
          les dépenses sont réduites au prorata.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Vous ne pouvez pas déduire deux fois les intérêts d’emprunt. La déduction des intérêts de la base imposable selon le{' '}
          <Zakon>§ 15 de la loi relative aux impôts sur le revenu</Zakon> est destinée au logement personnel, et si vous utilisez l’appartement pour la location, elle ne peut
          légalement s’appliquer qu’au prorata. Les intérêts correspondant à la période de location font partie des dépenses locatives, et seulement
          en frais réels. Avec le forfait, vous n’en tirez rien.
        </p>
      </Ramecek>

      <H2 id="fond-oprav">Fonds de travaux : une dépense dès le paiement</H2>
      <P>
        Autour du <OdkazHeslo slug="fond-oprav">fonds de travaux (fond oprav)</OdkazHeslo> circulent encore aujourd’hui beaucoup
        de conseils contradictoires. Autrefois, on affirmait effectivement que seule la réparation payée par la copropriété sur le fonds
        constituait une dépense. Aujourd’hui s’applique l’instruction de la Direction générale des finances (Generální finanční ředitelství) <strong>GFŘ D-59</strong>,
        plus précisément sa partie relative au <Zakon>§ 9, alinéa 3</Zakon> :
      </P>
      <Seznam>
        <Polozka>
          Les versements du propriétaire d’un lot pour les dépenses de fonctionnement, c’est-à-dire au fonds de travaux et sur le compte de la copropriété,
          sont, pour un contribuable sans comptabilité, <strong>une dépense déductible au moment du paiement</strong>.
          Le fonds de travaux payé en 2026 fait partie de la déclaration pour 2026.
        </Polozka>
        <Polozka>
          Si les versements, ou une partie d’entre eux, sont destinés à une <strong>amélioration technique</strong> des parties
          communes, par exemple une isolation thermique ou un nouvel ascenseur, ils ne deviennent une dépense qu’après son achèvement, et ce via les amortissements.
        </Polozka>
        <Polozka>
          Si l’argent que vous avez déjà déduit comme dépense de fonctionnement est finalement utilisé pour une amélioration
          technique, vous réduisez vos dépenses l’année où l’amélioration a été achevée. Le prix d’acquisition de l’appartement
          augmente de votre quote-part de cette amélioration.
        </Polozka>
      </Seznam>
      <P>
        En pratique, cela signifie suivre ce que la copropriété approuve. Si l’assemblée vote une isolation thermique
        financée par le fonds, c’est le signal que la règle de réduction des dépenses vous concerne. Le gestionnaire vous indique généralement
        quelle part de l’opération revient à votre lot.
      </P>
      <Ramecek druh="pozor">
        <p>
          L’appel de fonds de la copropriété mélange deux choses différentes : les contributions à la gestion de l’immeuble, qui sont vos frais
          de propriétaire, et les provisions pour charges, que vous refacturez au locataire. Seule la première partie
          fait partie des dépenses. Pourquoi le fonds de travaux n’a pas sa place dans les provisions du locataire, c’est expliqué dans l’article
          sur <OdkazClanek slug="co-nelze-uctovat-najemnikovi">ce que le bailleur ne peut pas facturer
          au locataire</OdkazClanek>.
        </p>
      </Ramecek>

      <H2 id="oprava">Réparation ou amélioration technique</H2>
      <P>
        C’est là que les déclarations comportent le plus souvent des erreurs. Une réparation se déduit entièrement l’année où
        vous l’avez payée. Une <OdkazHeslo slug="technicke-zhodnoceni">amélioration technique (technické zhodnocení)</OdkazHeslo> s’étale
        en amortissements sur des dizaines d’années.
      </P>
      <Tabulka
        hlavicka={['', 'Réparation', 'Amélioration technique']}
        radky={[
          ['Ce qui se passe', 'On élimine l’usure ou un dégât, le bien revient à son état d’origine.', 'Surélévation, extension, modification de construction, reconstruction ou modernisation.'],
          ['Exemple', 'Remplacement d’un lavabo fendu par un modèle équivalent, nouvel enduit, réparation de la couverture du toit.', 'Transformation de la salle de bains avec changement d’agencement, nouvelles canalisations, isolation thermique, climatisation.'],
          ['Fiscalement', 'Dépense de l’année du paiement.', 'Au-delà de 80 000 CZK, augmente le prix d’acquisition et s’amortit.'],
        ]}
      />
      <P>
        Le <Zakon>§ 33 de la loi relative aux impôts sur le revenu</Zakon> définit la <strong>reconstruction</strong> comme une intervention qui modifie la destination ou les caractéristiques techniques
        du bien, et la <strong>modernisation</strong> comme l’extension de l’équipement ou de
        l’utilisabilité. Le seuil de 80 000 CZK se calcule au total pour chaque bien, c’est-à-dire pour l’appartement.
        Si les dépenses d’amélioration ne dépassent pas 80 000 CZK, vous avez le choix : les déduire immédiatement comme
        dépense, ou les ajouter au prix d’acquisition et les amortir.
      </P>
      <Ramecek druh="priklad">
        <p>
          Entre deux locataires, vous remplacez la baignoire de la salle de bains par une baignoire de même taille, posez un nouveau carrelage à la place
          de l’ancien fissuré et repeignez. Au total 70 000 CZK. C’est une réparation, que vous déduisez entièrement cette année.
        </p>
        <p>
          Si vous remplaciez la baignoire par une douche, déplaciez le lavabo et installiez de nouvelles canalisations pour
          150 000 CZK, les caractéristiques techniques changeraient et il s’agirait d’une amélioration technique. Elle n’entrerait dans les dépenses
          que via les amortissements, répartis sur la durée d’amortissement restante de l’appartement.
        </p>
      </Ramecek>
      <P>
        Pour les travaux de construction, la limite est souvent discutable. Faites donc détailler les factures mixtes poste par poste,
        afin de pouvoir séparer ce qui relève de la réparation et de l’amélioration. Pour un gros chantier, vous pouvez demander au centre des impôts (finanční úřad)
        une <strong>appréciation contraignante</strong> (závazné posouzení) selon le <Zakon>§ 33a de la loi relative aux impôts sur le revenu</Zakon> sur la question de savoir s’il s’agit d’une amélioration
        technique. Vous obtenez ainsi une certitude avant d’envoyer la déclaration.
      </P>

      <H2 id="doklady">Registres et durée de conservation des justificatifs</H2>
      <P>
        Celui qui déclare ses frais réels doit, selon le <Zakon>§ 9, alinéa 6, de la loi relative aux impôts sur le revenu</Zakon>, tenir :
      </P>
      <Seznam>
        <Polozka>un relevé chronologique des revenus et des dépenses,</Polozka>
        <Polozka>un registre des biens qu’il amortit,</Polozka>
        <Polozka>un registre de la constitution et de l’utilisation de la provision pour réparations, s’il en constitue une,</Polozka>
        <Polozka>l’année où la location prend fin, un registre des créances et des dettes.</Polozka>
      </Seznam>
      <P>
        Rien de compliqué : un tableau clair suffit. Mais pour chaque dépense, vous avez besoin d’un
        justificatif montrant quoi, quand, combien et pour quel appartement.
      </P>
      <H3>Combien de temps conserver les justificatifs</H3>
      <P>
        Selon le <Zakon>§ 97, alinéa 5, du code de procédure fiscale</Zakon>, les relevés et justificatifs sont conservés jusqu’à l’expiration du délai
        d’établissement de l’impôt. Selon le <Zakon>§ 148 du code de procédure fiscale</Zakon>, celui-ci est de trois ans et commence
        à courir le jour où a expiré le délai de dépôt de la déclaration. Dans certaines circonstances, par exemple après une
        déclaration rectificative ou lors d’un contrôle fiscal, il est prolongé, mais jusqu’à dix ans au plus.
      </P>
      <Tabulka
        hlavicka={['Justificatif', 'Combien d’années le conserver']}
        radky={[
          ['Factures de réparations, assurance, taxe foncière, fonds de travaux', 'Au moins 3 ans après le délai de dépôt de la déclaration, de préférence plus.'],
          ['Attestation de la banque sur les intérêts', 'Comme les autres dépenses de l’année concernée.'],
          ['Contrat de vente, justificatifs du prix d’acquisition et des améliorations techniques', 'Pendant toute la durée de l’amortissement, puis jusqu’à la fin du délai pour la dernière année d’amortissement.'],
          ['Baux, relevés des loyers', 'Au moins 3 ans après le délai de dépôt de la déclaration.'],
        ]}
      />
      <P>
        Pour les amortissements, il s’agit en pratique de dizaines d’années, car l’appartement s’amortit sur 30 ans et vous devez
        pouvoir justifier le prix d’acquisition à tout moment pendant cette période. Des copies électroniques suffisent si elles sont lisibles
        et complètes.
      </P>

      <H2 id="vice-bytu">Plusieurs appartements, époux et copropriétaires</H2>
      <H3>Plusieurs appartements</H3>
      <P>
        Tous les revenus locatifs au sens du § 9 forment une seule base imposable partielle. C’est pourquoi <strong>on ne peut pas appliquer
        le forfait à un appartement et les frais réels à un autre</strong>. Vous choisissez une fois pour tout.
        Si un appartement est financé par un emprunt et l’autre est payé, c’est le total qui compte. Tenez néanmoins les dépenses par
        appartement. Le jour où vous en vendrez un ou vous demanderez s’il est rentable, vous en aurez besoin.
      </P>
      <H3>Époux en communauté de biens</H3>
      <P>
        Si l’appartement appartient à la communauté de biens des époux, les revenus locatifs sont imposés selon le{' '}
        <Zakon>§ 9, alinéa 2, de la loi relative aux impôts sur le revenu</Zakon> <strong>chez un seul des époux</strong>. Celui-ci déclare la totalité du revenu
        et toutes les dépenses. La location ne se partage pas par moitié entre les époux.
      </P>
      <H3>Copropriété par quotes-parts</H3>
      <P>
        Si vous possédez l’appartement par exemple avec un frère ou une sœur, ou avec un partenaire hors mariage, chacun impose sa
        part. Selon le <Zakon>§ 12, alinéa 2, de la loi relative aux impôts sur le revenu</Zakon> : si vous ne répartissez pas les revenus et les dépenses selon
        les quotes-parts de copropriété, vous ne pouvez déclarer que les dépenses justifiées, et donc pas le forfait.
        Le plus simple est de tout répartir selon les quotes-parts inscrites au titre de propriété (list vlastnictví).
      </P>
      <Ramecek druh="priklad">
        <p>
          Deux frères possèdent un appartement à parts égales. Loyer de 200 000 CZK par an, frais réels de 90 000 CZK. Chacun
          déclare 100 000 CZK de revenus et 45 000 CZK de dépenses. S’ils convenaient que l’aîné perçoit
          60 % du loyer tout en continuant à partager les dépenses par moitié, ils perdraient la possibilité du forfait.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Dans Housio, vous enregistrez les dépenses pour un appartement précis, avec facture et catégorie, et en fin d’année vous
          les téléchargez dans Excel avec les paiements reçus. C’est utile comme base pour la déclaration ou
          pour le comptable, surtout si vous avez plusieurs appartements.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 décembre 2026" zdroje={META.zdroje} />
    </>
  )
}
