import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'co-nelze-uctovat-najemnikovi',
  nadpis: 'Ce que le bailleur ne peut pas facturer au locataire en Tchéquie : fonds de travaux, gestion, assurance',
  perex: 'Le fonds de travaux, la rémunération du gestionnaire, l’assurance de l’immeuble et la taxe foncière ne sont pas des services et n’ont rien à faire dans les provisions du locataire. Pourquoi, comment répartir l’appel de fonds de la copropriété, comment intégrer légalement ces frais dans le loyer et ce que vous risquez si vous vous trompez.',
  tema: 'najemne',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'sluzby', nadpis: 'Services ou frais du propriétaire ?' },
    { id: 'zakaz', nadpis: 'Pourquoi on ne peut pas « l’ajouter aux provisions »' },
    { id: 'predpis', nadpis: 'Comment répartir l’appel de fonds de la copropriété' },
    { id: 'soud', nadpis: 'Ce que la Cour suprême a dit du fonds de travaux' },
    { id: 'najemne', nadpis: 'Comment l’intégrer légalement dans le loyer' },
    { id: 'hrozi', nadpis: 'Ce que vous risquez en le facturant comme un service' },
  ],
  faq: [
    {
      otazka: 'Le bailleur peut-il demander au locataire de payer le fonds de travaux ?',
      odpoved: 'Pas sous forme de provision pour charges. Le fonds de travaux est une contribution du propriétaire à la gestion de l’immeuble, pas un service lié à l’usage de l’appartement. Le bailleur peut en revanche tenir compte de ce coût dans le montant du loyer qu’il convient avec le locataire.',
    },
    {
      otazka: 'L’assurance de l’immeuble fait-elle partie du décompte des charges ?',
      odpoved: 'Non. L’assurance de l’immeuble relève de la gestion de l’immeuble, payée par le propriétaire. La loi sur les services ne la range pas parmi les services et elle n’a pas sa place dans le décompte adressé au locataire. Le bailleur peut seulement la répercuter dans le loyer.',
    },
    {
      otazka: 'Puis-je augmenter le loyer si la copropriété augmente le fonds de travaux ?',
      odpoved: 'Unilatéralement, seulement selon les règles d’augmentation du loyer : soit en vertu d’une clause d’indexation ou d’une autre clause du bail, soit par une proposition selon le § 2249 du Code civil, de 20 % au maximum sur trois ans et jusqu’au niveau du loyer comparable. Sinon, il faut un accord.',
    },
    {
      otazka: 'Le locataire peut-il réclamer le fonds de travaux qu’il a payé dans ses provisions ?',
      odpoved: 'Il peut tenter de le réclamer au titre de l’enrichissement sans cause. Le délai de prescription général est de trois ans à compter du moment où il l’a appris, et de dix ans au plus. Le tribunal examine toutefois ce que les parties ont réellement convenu, et pas seulement le nom donné au paiement.',
    },
    {
      otazka: 'Qui paie les contrôles techniques dans l’immeuble, le locataire ou le bailleur ?',
      odpoved: 'La loi sur les services précise expressément que les contrôles des équipements et des éléments de l’immeuble ne sont pas des coûts de services. Vous ne pouvez donc pas les mettre dans les provisions pour charges. Ce sont des frais du propriétaire, qui ne peuvent se retrouver dans la location qu’à travers le montant du loyer.',
    },
  ],
  zdroje: [
    '§ 2247, § 2249, § 2251 et § 2257 du Code civil (loi n° 89/2012 Sb.)',
    '§ 2 et § 3 de la loi n° 67/2013 Sb., relative aux services liés à l’usage des logements',
    '§ 10 du règlement du gouvernement n° 366/2013 Sb., relatif à la gestion de l’immeuble et du terrain',
    'arrêt de la Cour suprême du 6 novembre 2025, réf. 26 Cdo 331/2025',
    '§ 629, § 638 et § 2991 du Code civil',
  ],
}

export default function CoNelzeUctovatNajemnikovi() {
  return (
    <>
      <Perex>
        Chaque mois, la copropriété vous envoie un appel de fonds de quelques milliers de couronnes, et il est tentant de le refacturer
        en entier au locataire comme « charges ». Sauf qu’une partie de cet argent correspond à des frais supportés par le propriétaire, qui n’ont
        rien à faire dans les provisions du locataire. Cela ne veut pas dire que vous devez les payer de votre poche. Il faut simplement les
        mettre dans la bonne case.
      </Perex>

      <Shrnuti>
        <li>Le locataire ne paie que deux choses : le loyer et les provisions pour charges. Vous ne pouvez rien lui demander d’autre.</li>
        <li>Le fonds de travaux, la rémunération du gestionnaire, l’assurance de l’immeuble, la taxe foncière et les contrôles techniques ne sont pas des services.</li>
        <li>Vous pouvez légalement intégrer ces frais dans le montant du loyer, idéalement dès la conclusion du bail.</li>
        <li>En 2025, la Cour suprême a confirmé que le fonds de travaux n’est pas un service, mais qu’il peut faire partie du loyer (ou sous-loyer) convenu.</li>
        <li>Si vous le facturez comme un service, vous vous exposez à une demande de remboursement et à un décompte erroné.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="sluzby">Services ou frais du propriétaire ?</H2>
      <P>
        Les services liés à l’usage de l’appartement (služby spojené s užíváním bytu) sont énumérés au <Zakon>§ 3 de la loi n° 67/2013 Sb.</Zakon> Il s’agit
        notamment de :
      </P>
      <Seznam>
        <Polozka>la fourniture de chauffage et la production centralisée d’eau chaude,</Polozka>
        <Polozka>la fourniture d’eau et l’évacuation des eaux usées,</Polozka>
        <Polozka>le fonctionnement de l’ascenseur,</Polozka>
        <Polozka>l’éclairage et le nettoyage des parties communes de l’immeuble,</Polozka>
        <Polozka>l’enlèvement des eaux usées et la vidange des fosses,</Polozka>
        <Polozka>la réception des signaux de radio et de télévision,</Polozka>
        <Polozka>le fonctionnement et le ramonage des cheminées,</Polozka>
        <Polozka>l’enlèvement des ordures ménagères.</Polozka>
      </Seznam>
      <P>
        La liste n’est pas exhaustive : vous pouvez donc convenir d’autres services. Mais il doit s’agir d’un véritable
        service que le locataire consomme, et non d’un coût lié à la propriété de l’immeuble. La loi le dit
        expressément au <Zakon>§ 2, point d)</Zakon> : ne sont pas des coûts de services <strong>les contrôles
        des équipements et des éléments de l’immeuble, l’amortissement de l’immeuble et les autres postes similaires</strong>.
      </P>
      <Tabulka
        hlavicka={['Service, peut figurer dans les provisions', 'Frais du propriétaire, hors provisions']}
        radky={[
          ['Chauffage et eau chaude', 'Contribution au fonds de travaux (gestion de l’immeuble)'],
          ['Eau froide et assainissement', 'Rémunération du gestionnaire et du conseil syndical'],
          ['Ascenseur (fonctionnement)', 'Assurance de l’immeuble'],
          ['Nettoyage et éclairage des parties communes', 'Taxe foncière'],
          ['Enlèvement des ordures', 'Contrôles techniques, amortissement, réparations de l’immeuble'],
          ['Antenne collective, cheminée', 'Frais d’établissement et d’envoi du décompte'],
        ]}
      />
      <P>
        Le dernier poste de droite vient lui aussi de la loi : selon le <Zakon>§ 7, alinéa 4, de la loi n° 67/2013 Sb.</Zakon>, les
        frais d’établissement et d’envoi du décompte ne peuvent pas être inclus dans les coûts des services. Si vous payez une société pour
        le décompte, c’est votre dépense.
      </P>

      <H2 id="zakaz">Pourquoi on ne peut pas « l’ajouter aux provisions »</H2>
      <P>
        La disposition décisive est le <Zakon>§ 2251 du Code civil</Zakon>. Le locataire paie le loyer et, en même temps,
        les provisions ou les coûts des services que vous assurez. L’alinéa 2 ajoute que
        <strong> le bailleur ne peut pas exiger du locataire d’autres prestations</strong>, que ce soit sous forme de versement
        ou d’une autre manière.
      </P>
      <P>
        Le locataire ne peut donc vous verser que deux catégories d’argent :
      </P>
      <Seznam>
        <Polozka>
          <strong><OdkazHeslo slug="najemne">Le loyer</OdkazHeslo></strong>, dont vous convenez du montant.
          C’est votre argent : vous n’en faites aucun décompte et vous l’imposez.
        </Polozka>
        <Polozka>
          <strong><OdkazHeslo slug="zalohy-na-sluzby">Les provisions pour charges</OdkazHeslo></strong> (zálohy na služby), que vous
          régularisez une fois par an selon les coûts réels. Vous remboursez le trop-perçu et réclamez
          le reste dû.
        </Polozka>
      </Seznam>
      <P>
        Le fonds de travaux, la gestion de l’immeuble et l’assurance ne relèvent pas de la consommation du locataire, mais de l’entretien d’un bien
        qui vous appartient. Cela inclut votre obligation, selon le <Zakon>§ 2257 du Code civil</Zakon>, de maintenir l’appartement et l’immeuble en
        état d’être utilisés. Le locataire ne paie que l’entretien courant
        et les <OdkazClanek slug="drobne-opravy">menues réparations</OdkazClanek>.
      </P>
      <P>
        La taxe foncière (daň z nemovitých věcí) est payée par le propriétaire en vertu de la loi. La refacturer au locataire comme
        paiement séparé est impossible pour la même raison que le fonds de travaux.
      </P>

      <H2 id="predpis">Comment répartir l’appel de fonds de la copropriété</H2>
      <P>
        L’appel de fonds (předpis záloh) du syndicat des copropriétaires (SVJ) ou du gestionnaire contient en général les deux à la fois. Une partie correspond aux contributions
        à la <OdkazHeslo slug="svj">gestion de l’immeuble</OdkazHeslo> selon le <Zakon>§ 1180 du Code civil</Zakon>, une autre aux provisions
        pour services. Le <Zakon>règlement du gouvernement n° 366/2013 Sb.</Zakon> range d’ailleurs expressément l’assurance de l’immeuble
        parmi les contrats conclus dans le cadre de la gestion de l’immeuble.
      </P>
      <Ramecek druh="priklad">
        <p>
          <strong>Appel de fonds mensuel de la copropriété : 4 200 CZK.</strong>
        </p>
        <p>
          <strong>Frais du propriétaire :</strong> fonds de travaux 1 800 + rémunération du gestionnaire et du conseil 250
          + assurance de l’immeuble 150 = <strong>2 200 CZK</strong>. Ils restent à votre charge, soit 26 400 CZK par an.
        </p>
        <p>
          <strong>Services :</strong> chauffage 1 200 + eau 500 + ascenseur 100 + nettoyage 120 + éclairage
          et antenne 80 = <strong>2 000 CZK</strong>. Ce sont les provisions que vous demandez au locataire
          et que vous régularisez une fois par an.
        </p>
        <p>
          Si le locataire paie 15 000 CZK de loyer et 2 000 CZK de provisions, tout est propre. Le fonds de travaux
          et la gestion sont inclus dans le loyer selon votre propre calcul. Le bail indique clairement
          au locataire ce qu’il paie.
        </p>
      </Ramecek>
      <P>
        Si la copropriété modifie les provisions pour services, vous pouvez modifier celles du locataire. Selon le{' '}
        <Zakon>§ 4, alinéa 4, de la loi n° 67/2013 Sb.</Zakon>, c’est possible dans la mesure correspondant à la variation du prix du service
        ou pour d’autres motifs légitimes, au plus tôt à partir du mois suivant la remise d’une notification écrite et dûment
        motivée. Cette règle ne s’applique pas à une hausse du fonds de travaux, puisque ce n’est pas un
        service. L’article
        sur le <OdkazClanek slug="vyuctovani-sluzeb">décompte des charges</OdkazClanek> explique comment l’établir.
      </P>

      <H2 id="soud">Ce que la Cour suprême a dit du fonds de travaux</H2>
      <P>
        La Cour suprême (Nejvyšší soud) s’est penchée sur la question dans un arrêt du 6 novembre 2025,
        réf. <strong>26 Cdo 331/2025</strong>. L’affaire concernait la sous-location d’un appartement coopératif. Outre le sous-loyer,
        les sous-locataires payaient des provisions dans lesquelles étaient cachés le fonds de travaux et des versements à la coopérative pour le fonctionnement
        de l’immeuble. Ils ont ensuite réclamé ces sommes en justice, et les tribunaux de première et de deuxième instance leur ont donné raison au motif
        qu’il ne s’agissait pas de services.
      </P>
      <P>
        La Cour suprême a annulé ces jugements et renvoyé l’affaire pour un nouvel examen. Extraits de la motivation :
      </P>
      <Seznam>
        <Polozka>
          Les versements au fonds de travaux et pour le fonctionnement de l’immeuble <strong>ne sont pas des services</strong> au sens de la loi
          n° 67/2013 Sb., bien que la liste des services ne soit pas exhaustive.
        </Polozka>
        <Polozka>
          Si les parties en conviennent, ils peuvent faire <strong>partie du sous-loyer</strong>, et non
          des paiements pour services.
        </Polozka>
        <Polozka>
          Une dénomination incorrecte dans le contrat ne rend pas à elle seule la stipulation nulle. Ce qui compte,
          c’est la volonté réelle des parties, c’est-à-dire si les sous-locataires savaient qu’ils payaient le fonds de travaux.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          L’arrêt concerne la sous-location d’un appartement coopératif, où les parties disposent d’une plus grande liberté contractuelle. Pour une location
          ordinaire par le propriétaire, s’applique en outre l’interdiction d’autres paiements selon le § 2251 du Code civil. N’en retenez donc
          pas que « si c’est mal nommé, ce n’est pas grave ». Retenez plutôt que le fonds de travaux n’a pas sa place dans les services
          et que la voie sûre consiste à l’inclure expressément dans le loyer.
        </p>
      </Ramecek>

      <H2 id="najemne">Comment l’intégrer légalement dans le loyer</H2>
      <H3>Lors d’un nouveau bail</H3>
      <P>
        Pour un nouveau bail, le montant du loyer se négocie librement. Calculez les frais annuels du propriétaire, c’est-à-dire le fonds
        de travaux, la gestion, l’assurance, la taxe foncière et une réserve pour réparations, et intégrez-les dans le montant
        que vous demandez. L’article
        sur le <OdkazClanek slug="vyse-najemneho">montant du loyer</OdkazClanek> explique comment arriver à un chiffre raisonnable, et vous vérifierez la rentabilité
        avec le <OdkazKalkulacka slug="vynos-z-pronajmu">calculateur de rendement locatif</OdkazKalkulacka>.
      </P>
      <Ramecek druh="vzor">
        <p>
          « Le loyer s’élève à 15 000 CZK par mois. Le loyer comprend également les frais du bailleur liés à la gestion de l’immeuble,
          notamment la contribution au fonds de travaux, la rémunération du gestionnaire et l’assurance de l’immeuble. En plus du loyer, le
          locataire verse des provisions mensuelles pour services d’un montant de 2 000 CZK, que le bailleur régularise conformément à la
          loi n° 67/2013 Sb. »
        </p>
      </Ramecek>
      <P>
        Vous n’êtes pas obligé de détailler les composantes du loyer dans le bail. Si vous le faites, le locataire sait clairement ce qu’il paie,
        et vous évitez des discussions ultérieures. Mais ne mettez jamais le fonds de travaux dans le tableau des provisions pour services.
      </P>
      <H3>En cours de bail</H3>
      <P>
        Si la copropriété augmente le fonds de travaux pendant un bail en cours, vous ne pouvez pas simplement ajouter la différence
        aux provisions. Restent les voies d’augmentation du loyer :
      </P>
      <Seznam>
        <Polozka>
          <strong>Une clause dans le bail.</strong> Selon le <Zakon>§ 2248 du Code civil</Zakon>, vous pouvez convenir d’une
          augmentation annuelle du loyer, typiquement selon l’inflation. C’est pourquoi il vaut la peine d’en avoir une.
        </Polozka>
        <Polozka>
          <strong>Une proposition selon le § 2249 du Code civil.</strong> Si l’augmentation n’est ni convenue ni exclue,
          vous pouvez proposer par écrit une hausse jusqu’au niveau du loyer comparable dans la localité, mais de 20 % au maximum
          sur trois ans et au plus tôt 12 mois après la dernière augmentation.
        </Polozka>
        <Polozka>
          <strong>Après des travaux selon le § 2250 du Code civil.</strong> Si les travaux améliorent durablement l’appartement
          ou l’immeuble ou permettent d’économiser de l’énergie, vous pouvez convenir d’une hausse de 10 % au maximum par an des frais
          utilement engagés.
        </Polozka>
        <Polozka>
          <strong>Un accord.</strong> Expliquez au locataire ce qui a changé et rédigez
          <OdkazClanek slug="dodatek-ke-smlouve"> un avenant</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        La procédure détaillée, délais compris, se trouve dans l’article
        sur l’<OdkazClanek slug="zvyseni-najmu">augmentation du loyer</OdkazClanek>.
      </P>

      <H2 id="hrozi">Ce que vous risquez en le facturant comme un service</H2>
      <Seznam>
        <Polozka>
          <strong>Une demande de remboursement.</strong> Ce que le locataire a payé sans fondement juridique, il peut le réclamer
          au titre de l’enrichissement sans cause selon le <Zakon>§ 2991 du Code civil</Zakon>. Le délai de prescription est de trois ans
          à compter du moment où il l’a appris ou aurait dû l’apprendre, mais de dix ans au plus à compter de l’enrichissement.
          En cas d’enrichissement intentionnel, jusqu’à quinze ans (<Zakon>§ 629 et § 638 du Code civil</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Un décompte erroné.</strong> Le décompte des charges doit indiquer les coûts réels
          service par service. Le fonds de travaux n’a rien à y faire, et le locataire peut contester le décompte selon le § 8 de la loi n° 67/2013 Sb.
        </Polozka>
        <Polozka>
          <strong>La confusion fiscale.</strong> L’argent destiné au fonds de travaux est votre revenu locatif, et le fonds
          de travaux que vous versez à la copropriété est votre dépense. S’il figure parmi les provisions, on s’y perd facilement
          dans la déclaration. L’article
          sur les <OdkazClanek slug="vydaje-z-pronajmu">frais réels d’une location</OdkazClanek> explique comment déduire le fonds de travaux.
        </Polozka>
      </Seznam>
      <P>
        Si vous avez jusqu’ici facturé le fonds de travaux dans les provisions, corrigez-le à partir de la prochaine période de décompte. Convenez
        avec le locataire d’un avenant où le montant total ne change pas : le fonds de travaux passe simplement des provisions
        au loyer. Le locataire ne paie rien de plus et votre bail est en règle.
      </P>

      <Ramecek druh="housio">
        <p>
          Dans Housio, chaque paiement mensuel a un échéancier distinguant le loyer et les provisions. Le décompte annuel
          des charges ne prend ensuite en compte que les provisions et sort sous forme de document pour le locataire, avec une nouvelle
          provision recommandée pour l’année suivante.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 décembre 2026" zdroje={META.zdroje} />
    </>
  )
}
