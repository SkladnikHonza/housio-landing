import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'pojisteni-pronajimaneho-bytu',
  nadpis: 'Assurer un appartement loué en Tchéquie : bien, équipement et responsabilité civile',
  perex: 'Ce qu’assure la copropriété (SVJ) et ce que vous devez assurer vous-même, pourquoi signaler la location à l’assureur, comment fonctionne la responsabilité civile du propriétaire, ce que vous pouvez exiger du locataire, si l’on peut s’assurer contre les loyers impayés et comment résilier une police à temps.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'svj', nadpis: 'Ce qu’assure l’immeuble et ce que vous assurez' },
    { id: 'byt', nadpis: 'Assurance de l’appartement et de l’équipement' },
    { id: 'odpovednost', nadpis: 'La responsabilité civile du bailleur' },
    { id: 'najemnik', nadpis: 'L’assurance du locataire dans le bail' },
    { id: 'najemne', nadpis: 'Peut-on s’assurer contre les loyers impayés ?' },
    { id: 'vypoved', nadpis: 'Échéance, modification et résiliation de la police' },
    { id: 'dane', nadpis: 'Les primes d’assurance et les impôts' },
  ],
  faq: [
    {
      otazka: 'L’assurance de l’immeuble payée par la copropriété suffit-elle pour un appartement loué ?',
      odpoved: 'Généralement non. La police de la copropriété protège surtout l’immeuble et ses parties communes. Ce qui se trouve à l’intérieur de l’appartement, votre équipement et votre responsabilité pour les dommages causés aux voisins ne sont pas forcément couverts automatiquement. Vous connaîtrez l’étendue de la couverture grâce au contrat d’assurance de la copropriété, que vous pouvez demander au comité ou au gestionnaire.',
    },
    {
      otazka: 'Dois-je signaler à l’assureur que je loue l’appartement ?',
      odpoved: 'Si l’assureur vous a posé la question lors de la souscription, ou si le contrat le mentionne, oui. Le Code civil impose de signaler sans retard injustifié tout changement de circonstances qui aggrave le risque assuré. Si vous ne le faites pas, l’assureur peut résilier l’assurance ou réduire l’indemnisation.',
    },
    {
      otazka: 'Puis-je exiger du locataire qu’il ait une assurance responsabilité civile ?',
      odpoved: 'Vous pouvez l’inscrire dans le bail, et c’est une pratique courante. La loi ne règle pas expressément la question et la jurisprudence n’est pas établie, considérez donc cela comme un complément. Le locataire peut résilier sa police plus tard ou ne pas la payer ; demandez donc un justificatif non seulement à la signature, mais par exemple une fois par an.',
    },
    {
      otazka: 'Comment résilier l’assurance d’un appartement ?',
      odpoved: 'Le plus souvent pour la fin de la période d’assurance, typiquement à la date d’échéance annuelle. La résiliation doit parvenir à l’assureur au moins six semaines à l’avance, sinon l’assurance court encore une période supplémentaire. Il est aussi possible de résilier dans les deux mois suivant la conclusion du contrat avec un préavis de huit jours, et dans les trois mois suivant la déclaration d’un sinistre avec un préavis d’un mois.',
    },
    {
      otazka: 'L’assurance d’un appartement loué est-elle une charge déductible ?',
      odpoved: 'Oui, si vous déduisez les frais réels. Les primes d’assurance de l’appartement loué et de son équipement font partie des frais courants de la location. Avec le forfait, rien ne se déduit en plus, car les 30 % couvrent toutes les dépenses. Pour une police qui couvre aussi votre vie privée, faites-vous conseiller par un comptable.',
    },
  ],
  zdroje: [
    '§ 2790 à 2793 et § 2803 à 2807 du Code civil (aggravation du risque assuré, extinction de l’assurance)',
    '§ 2854 du Code civil (sous-assurance)',
    '§ 10, alinéa 1, du décret gouvernemental n° 366/2013 Sb., portant sur certaines questions liées à la gestion de l’immeuble et du terrain',
    '§ 9 de la loi n° 586/1992 Sb., relative aux impôts sur le revenu',
  ],
}

export default function PojisteniPronajimanehoBytu() {
  return (
    <>
      <Perex>
        Pour votre propre appartement, une police et un peu de chance suffisent. Dans un appartement loué, c’est quelqu’un d’autre qui habite,
        votre équipement est utilisé par un inconnu, et quand l’eau s’écoule de l’appartement chez les voisins, c’est à vous qu’on s’adresse.
        L’assurance ne se règle pas ici avec un seul contrat. Il faut savoir ce que couvre l’immeuble, ce que vous couvrez
        et ce que couvre le locataire, et où restent les trous entre les trois.
      </Perex>

      <Shrnuti>
        <li>La police de la copropriété protège surtout l’immeuble et les parties communes. L’intérieur de l’appartement, l’équipement et la responsabilité civile, c’est à vous de les régler.</li>
        <li>Dites à l’assureur que vous louez l’appartement. Sinon, vous risquez une résiliation ou une indemnisation réduite.</li>
        <li>L’assurance responsabilité civile du propriétaire couvre les dommages que l’appartement cause à autrui.</li>
        <li>Vous pouvez exiger du locataire une assurance responsabilité civile, mais vérifiez qu’il l’a vraiment.</li>
        <li>On résilie une police le plus souvent à l’échéance annuelle. La résiliation doit parvenir au moins six semaines à l’avance.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="svj">Ce qu’assure l’immeuble et ce que vous assurez</H2>
      <P>
        Dans un immeuble d’habitation, c’est la copropriété (SVJ) qui s’occupe de l’assurance de l’immeuble. Le décret sur la gestion des immeubles la mentionne expressément parmi
        les contrats que conclut la personne responsable de la gestion de l’immeuble (<Zakon>§ 10, al. 1, du décret n° 366/2013 Sb.</Zakon>).
        Vous la payez via vos contributions à la gestion de l’immeuble. Mais ce qu’elle couvre exactement dépend du contrat d’assurance
        concret, qui varie d’un immeuble à l’autre.
      </P>
      <Tabulka
        hlavicka={['Quoi', 'Assuré en général par', 'Remarque']}
        radky={[
          ['Toiture, façade, couloirs, ascenseur, réseaux communs', 'la copropriété (assurance de l’immeuble)', 'vous la payez via les contributions à la gestion'],
          ['Intérieur de l’appartement : sols, carrelages, portes intérieures, éléments intégrés', 'vous, par l’assurance du lot', 'dépend de la police de la copropriété, à vérifier'],
          ['Votre équipement : cuisine équipée, électroménager, meubles', 'vous, par l’assurance habitation ou de l’équipement', 'la police de la copropriété ne le couvre pas forcément'],
          ['Dommages que l’appartement cause aux voisins', 'vous, par l’assurance responsabilité civile du propriétaire', 'dégât des eaux, incendie, chute d’objet'],
          ['Affaires du locataire et sa responsabilité civile', 'le locataire', 'votre police ne les atteint pas'],
        ]}
      />
      <P>
        Demandez le contrat d’assurance de l’immeuble au comité ou au gestionnaire. Cherchez-y s’il assure l’ensemble de
        l’immeuble, lots compris, ou seulement les parties communes, pour quelle valeur et quelle est la franchise. C’est seulement
        alors que vous savez ce que vous devez assurer vous-même. Dans une maison individuelle ou pour un appartement hors copropriété, tout est à votre charge.
      </P>

      <H2 id="byt">Assurance de l’appartement et de l’équipement</H2>
      <P>
        L’assurance du lot couvre les éléments de construction de l’appartement : murs, sols, fenêtres, portes, réseaux
        dans l’appartement. L’assurance habitation ou de l’équipement couvre les biens mobiliers. Pour une location, il s’agit de ce que le bailleur
        laisse dans l’appartement : électroménager, meubles, cuisine. La limite exacte est fixée par les conditions
        d’assurance. Une cuisine équipée peut être tantôt un élément de construction, tantôt un équipement.
      </P>
      <H3>Dites que vous louez</H3>
      <P>
        Les assureurs posent la question de la location, car elle modifie le risque. Un appartement assuré comme résidence personnelle
        puis loué est précisément le cas où les circonstances indiquées dans le contrat ont changé. La loi
        impose de signaler un tel changement sans retard injustifié (<Zakon>§ 2790 du Code civil</Zakon>). Si vous
        ne le faites pas, l’assureur peut résilier l’assurance et, en cas de sinistre, réduire l’indemnisation{' '}
        (<Zakon>§ 2793 du Code civil</Zakon>).
      </P>
      <Ramecek druh="pozor">
        <p>
          Lisez aussi les conditions d’assurance sous l’autre angle : certaines assurances habitation partent du principe
          que c’est vous qui habitez l’appartement. Un appartement loué durablement peut alors ne pas remplir les conditions sur lesquelles
          le contrat a été bâti. Interrogez l’assureur par écrit et conservez sa réponse.
        </p>
      </Ramecek>
      <H3>Sous-assurance</H3>
      <P>
        La somme assurée doit correspondre à ce que coûterait la réparation de l’appartement ou le rachat de l’équipement.
        Si elle est inférieure, l’assureur réduit l’indemnisation dans la même proportion (<Zakon>§ 2854 du Code civil</Zakon>), sauf
        si le contrat en dispose autrement.
      </P>
      <Ramecek druh="priklad">
        <p>
          L’équipement de l’appartement vaut aujourd’hui 400 000 CZK, mais il est assuré pour 200 000 CZK, parce que c’est ainsi
          qu’il avait été fixé il y a dix ans. Un incendie cause un dommage de 100 000 CZK. L’assurance couvre
          la moitié de la valeur, l’assureur paie donc 50 000 CZK. Le reste est à votre charge, alors que le dommage
          était bien inférieur à la somme assurée.
        </p>
      </Ramecek>
      <P>
        Vérifiez donc la somme assurée à chaque échéance, après une rénovation et après un achat d’équipement
        important. Certains contrats prévoient une indexation automatique ou une clause selon laquelle la sous-assurance
        ne s’applique pas. Il vaut la peine de savoir si le vôtre en a une.
      </P>

      <H2 id="odpovednost">La responsabilité civile du bailleur</H2>
      <P>
        L’assurance responsabilité civile du propriétaire d’un bien immobilier couvre le dommage que votre appartement cause
        à autrui. Typiquement, une arrivée d’eau éclate et l’eau s’écoule à l’étage inférieur, le feu se propage de l’appartement
        chez les voisins ou un morceau de balcon tombe. En tant que propriétaire, vous répondez de l’état de l’appartement, même si vous
        n’y habitez pas.
      </P>
      <Seznam>
        <Polozka>
          <strong>Ce n’est pas la responsabilité civile vie privée.</strong> Celle-ci couvre ce que vous causez en tant que
          personne. Pour une location, il vous faut la responsabilité civile liée à la propriété de ce bien précis. Elle est souvent
          souscrite dans le cadre de l’assurance de l’appartement, mais pas automatiquement.
        </Polozka>
        <Polozka>
          <strong>Le plafond d’indemnisation.</strong> Le dégât des eaux de plusieurs appartements ou un dommage corporel atteint vite
          des millions. Un plafond bas est une fausse économie.
        </Polozka>
        <Polozka>
          <strong>Un dommage causé depuis l’appartement par le locataire</strong> relève en premier lieu de son assurance
          responsabilité civile. Que la vôtre intervienne aussi dépend de qui est responsable du dommage. C’est pourquoi il vaut la peine
          que les deux parties soient assurées.
        </Polozka>
      </Seznam>
      <P>
        En cas de sinistre, l’assureur veut souvent voir que les installations étaient en bon état. Les rapports de contrôle du gaz
        et de l’électricité sont alors utiles. Lesquels sont obligatoires, c’est expliqué dans l’article
        sur les <OdkazClanek slug="povinne-revize">contrôles techniques obligatoires</OdkazClanek>.
      </P>

      <H2 id="najemnik">L’assurance du locataire dans le bail</H2>
      <P>
        Le locataire assure ses propres affaires, c’est-à-dire son habitation, et sa responsabilité civile. Votre police n’atteint pas ses
        affaires, et sa police ne couvre pas votre équipement, sauf s’il a souscrit spécifiquement une assurance
        responsabilité pour les dommages aux biens loués. Mais seule une partie des assureurs la propose.
      </P>
      <H3>Pouvez-vous exiger une assurance du locataire ?</H3>
      <P>
        La loi ne règle pas cette obligation. Une clause du bail prévoyant que le locataire souscrit une assurance
        responsabilité civile et la justifie sur demande est courante en pratique. Les juristes de l’association de consommateurs dTest, par exemple, la
        jugent raisonnable, car l’assurance est aussi dans l’intérêt du locataire. La jurisprudence n’est pas
        établie sur ce point, et une clause qui impose au locataire une obligation manifestement disproportionnée
        n’est pas prise en compte (<Zakon>§ 2239 du Code civil</Zakon>). C’est pourquoi :
      </P>
      <Seznam>
        <Polozka>formulez-la de manière factuelle : assurance responsabilité civile avec un plafond raisonnable et justificatif sur demande,</Polozka>
        <Polozka>n’y attachez pas de sanctions sévères, sinon le litige porterait justement sur le caractère raisonnable,</Polozka>
        <Polozka>demandez un justificatif à la signature puis, par exemple, une fois par an, car la police peut être résiliée ou cesser d’être payée à tout moment,</Polozka>
        <Polozka>sachez que l’assurance ne couvre ni l’usure normale ni les dommages intentionnels.</Polozka>
      </Seznam>
      <P>
        L’assurance du locataire ne remplace pas le <OdkazClanek slug="jistota-kauce">dépôt de garantie</OdkazClanek>{' '}
        ni votre propre assurance. C’est une couche supplémentaire. Pour construire le bail dans son ensemble, consultez l’article
        sur le <OdkazClanek slug="najemni-smlouva">bail d’habitation</OdkazClanek>.
      </P>

      <H2 id="najemne">Peut-on s’assurer contre les loyers impayés ?</H2>
      <P>
        Sur le marché tchèque, vous trouverez une garantie complémentaire de perte de loyers. Mais d’après les conditions d’assurance
        publiquement accessibles, elle couvre la situation où l’appartement, après un sinistre assuré, par exemple un incendie ou un dégât des eaux,
        est inutilisable et vous perdez le loyer. Elle indemnise généralement pour un nombre limité de mois ou jusqu’à un plafond.
        D’après ces conditions, elle ne s’applique pas au locataire qui cesse tout simplement de payer.
      </P>
      <P>
        Nous n’avons pas trouvé d’assurance contre les mauvais payeurs couramment accessible aux petits bailleurs. Si quelqu’un
        vous en propose une, lisez les conditions : ce qui constitue un sinistre, au bout de combien de mois elle indemnise,
        quel est le délai de carence et ce que vous devez faire vous-même avant que l’assureur paie. Contre les impayés, ce qui vous protège
        le plus sûrement, c’est la <OdkazClanek slug="provereni-najemnika">vérification du locataire</OdkazClanek>,
        le dépôt de garantie et une réaction rapide. Que faire quand le locataire ne paie déjà plus, c’est expliqué dans l’article
        sur le <OdkazClanek slug="neplatici-najemnik">locataire qui ne paie pas</OdkazClanek>.
      </P>

      <H2 id="vypoved">Échéance, modification et résiliation de la police</H2>
      <P>
        Une police à durée indéterminée avec prime annuelle ne peut pas être résiliée à tout moment. La loi offre les possibilités suivantes :
      </P>
      <Tabulka
        hlavicka={['Quand', 'Comment', 'Quand l’assurance prend fin']}
        radky={[
          ['pour la fin de la période d’assurance (en général l’échéance annuelle)', 'résiliation remise au moins 6 semaines à l’avance', 'à la fin de la période ; si remise trop tard, à la fin de la suivante'],
          ['dans les 2 mois suivant la conclusion du contrat', 'résiliation', 'au bout de 8 jours'],
          ['dans les 3 mois suivant la déclaration d’un sinistre', 'résiliation', 'au bout d’1 mois'],
          ['à tout moment', 'accord avec l’assureur', 'selon l’accord'],
        ]}
      />
      <P>
        Cela découle des <Zakon>§ 2805 et 2807 du Code civil</Zakon>. Une police à durée déterminée avec reconduction
        automatique n’est pas reconduite si vous la refusez au moins six semaines avant son terme{' '}
        (<Zakon>§ 2803 du Code civil</Zakon>). Un contrat concret peut prévoir d’autres motifs, par exemple en cas de modification de la prime.
      </P>
      <Ramecek druh="pozor">
        <p>
          La nouvelle police doit prendre effet au plus tard le jour où l’ancienne prend fin. Un appartement sans assurance,
          même pendant une semaine, est un risque inutile. Notez la date de résiliation dans votre agenda deux mois avant l’échéance,
          pour avoir le temps de comparer les offres.
        </p>
      </Ramecek>
      <P>
        Si vous ne payez pas la prime, l’assureur vous envoie un rappel et vous laisse au moins un mois. Ensuite, l’assurance
        s’éteint (<Zakon>§ 2804 du Code civil</Zakon>). Ne vous en servez pas comme moyen de vous débarrasser d’une police :
        la prime due pour la période écoulée reste exigible et votre appartement peut se retrouver non assuré plus tôt que
        prévu. L’échéance concerne aussi la responsabilité civile et l’assurance habitation, et chaque police peut avoir la sienne.
      </P>

      <H2 id="dane">Les primes d’assurance et les impôts</H2>
      <P>
        Si, pour vos revenus locatifs, vous déduisez les
        <OdkazHeslo slug="skutecne-vydaje"> frais réels (skutečné výdaje)</OdkazHeslo>, les primes d’assurance de
        l’appartement loué, de son équipement et de la responsabilité civile liée à sa propriété sont une charge courante. Conservez
        le contrat d’assurance et la preuve de paiement. Avec le
        <OdkazHeslo slug="vydajovy-pausal"> forfait de 30 %</OdkazHeslo>, les primes ne se déduisent pas séparément,
        le forfait couvre toutes les dépenses.
      </P>
      <Seznam>
        <Polozka>
          <strong>Une police couvrant plusieurs choses à la fois</strong>, par exemple l’appartement loué et votre propre logement,
          ou aussi la responsabilité civile vie privée : seule la part liée à la location entre dans les dépenses.
          Faites déterminer cette part par un comptable.
        </Polozka>
        <Polozka>
          <strong>Indemnisation d’assurance :</strong> si l’assureur vous a indemnisé pour un dommage à l’appartement, envoyez
          à votre comptable, en plus de la facture de réparation, le justificatif de l’indemnisation, pour qu’il sache comment la traiter.
        </Polozka>
      </Seznam>
      <P>
        Pour en savoir plus sur les dépenses liées à la location, consultez les articles sur les <OdkazClanek slug="vydaje-z-pronajmu">frais
        réels</OdkazClanek> et sur l’<OdkazClanek slug="dane-z-pronajmu">impôt sur les revenus
        locatifs</OdkazClanek>, ainsi que l’entrée du glossaire <OdkazHeslo slug="pojisteni-nemovitosti">assurance du bien
        loué</OdkazHeslo>.
      </P>

      <Ramecek druh="housio">
        <p>
          Dans Housio, vous enregistrez les polices d’assurance pour chaque appartement : laquelle se rapporte à quel appartement, combien elle coûte
          par an et quand elle prend fin. Dans l’export vers Excel, l’assurance figure sur une feuille distincte, vous l’avez donc
          sous la main aussi pour votre comptable.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 décembre 2026" zdroje={META.zdroje} />
    </>
  )
}
