import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'trvaly-pobyt-najemnika',
  nadpis: 'Domicile permanent du locataire en Tchéquie : droit, vérification et radiation',
  perex: 'Le locataire peut déclarer son domicile permanent même sans votre accord : son bail lui suffit. Ce que cela signifie pour vous, comment savoir qui est déclaré à l’adresse et comment faire radier le domicile permanent d’un ancien locataire qui a déménagé sans changer d’adresse.',
  tema: 'kdo-bydli',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-znamena', nadpis: 'Ce que signifie le domicile permanent, et ce qu’il ne signifie pas' },
    { id: 'prihlaseni', nadpis: 'La déclaration : le bail suffit' },
    { id: 'kdo-je-hlasen', nadpis: 'Comment savoir qui est déclaré à l’adresse' },
    { id: 'zruseni', nadpis: 'Radiation du domicile permanent après la fin du bail' },
    { id: 'posta-exekutor', nadpis: 'Courrier et huissier à l’adresse de l’ancien locataire' },
    { id: 'smlouva', nadpis: 'Ce qu’il faut prévoir dans le bail' },
  ],
  faq: [
    {
      otazka: 'Le locataire peut-il déclarer son domicile permanent sans l’accord du bailleur ?',
      odpoved: 'Oui. Au bureau de déclaration, il lui suffit de présenter un justificatif du droit d’utiliser l’appartement, typiquement le bail. Votre accord n’est nécessaire que pour une personne qui n’a pas un tel justificatif, par exemple le partenaire du locataire qui ne figure pas sur le bail.',
    },
    {
      otazka: 'Le domicile permanent donne-t-il au locataire le droit d’habiter l’appartement ?',
      odpoved: 'Non. La loi sur le registre de la population dit expressément que la déclaration du domicile permanent ne confère aucun droit sur le bien ni envers son propriétaire. Le droit d’habiter l’appartement découle du bail, pas d’une mention au registre de la population.',
    },
    {
      otazka: 'Comment savoir qui a son domicile permanent dans mon appartement ?',
      odpoved: 'Par une demande écrite au bureau de déclaration, c’est-à-dire à la mairie compétente pour l’adresse de l’immeuble. Le bureau communique au propriétaire du bien le nom et la date de naissance des citoyens tchèques déclarés à l’adresse. La taxe est de 30 CZK pour la première page de l’extrait et de 10 CZK pour chaque page suivante. Le registre rattache toutefois le domicile à l’immeuble, pas à un appartement précis.',
    },
    {
      otazka: 'Combien coûte la radiation du domicile permanent d’un ancien locataire ?',
      odpoved: 'La taxe administrative est de 100 CZK par personne mentionnée dans la demande. Vous déposez la demande au bureau de déclaration et vous devez prouver que le bail a pris fin et que la personne n’utilise effectivement plus l’appartement.',
    },
    {
      otazka: 'Un huissier peut-il saisir mes biens dans l’appartement où le débiteur a son domicile permanent ?',
      odpoved: 'L’huissier peut inventorier les biens meubles là où le débiteur séjourne. S’il inventorie vos biens, vous avez 30 jours à compter du moment où vous avez appris l’inventaire pour demander que le bien soit rayé de l’inventaire. Vous prouvez la propriété par exemple par un contrat d’achat ou une facture.',
    },
    {
      otazka: 'Puis-je interdire dans le bail au locataire de déclarer son domicile permanent ?',
      odpoved: 'Pas efficacement. Le bureau de déclaration n’a besoin que d’un justificatif du droit d’utiliser l’appartement, et le bail en est un. Il est plus judicieux de convenir que le locataire déclarera sans délai un autre domicile après la fin du bail.',
    },
  ],
  zdroje: [
    '§ 10 et § 12 de la loi n° 133/2000 Sb., relative au registre de la population',
    'loi n° 634/2004 Sb., relative aux taxes administratives (taxe pour la radiation de la mention du lieu de domicile permanent)',
    'Portail de l’administration publique : communication de données à la demande du propriétaire du bien ; radiation de la mention du lieu de domicile permanent sur demande',
    '§ 68 de la loi n° 120/2001 Sb., code de l’exécution forcée',
  ],
}

export default function TrvalyPobytNajemnika() {
  return (
    <>
      <Perex>
        Le locataire a déménagé il y a un an, mais des enveloppes de sa banque continuent d’arriver à l’adresse de l’appartement,
        et un jour un huissier a sonné. Le domicile permanent est l’une des notions les plus mal comprises de la location :
        les bailleurs le craignent plus que nécessaire, et pourtant ils oublient de s’en occuper après la fin du bail.
        Ce que signifie vraiment le domicile permanent, qui peut l’avoir et comment s’en débarrasser.
      </Perex>

      <Shrnuti>
        <li>Le domicile permanent (trvalý pobyt) est une donnée administrative. Il ne donne au locataire aucun droit de rester dans l’appartement.</li>
        <li>Pour le déclarer, le bail lui suffit ; il n’a pas besoin de votre accord.</li>
        <li>Sur demande écrite, le bureau de déclaration vous indique qui est déclaré à l’adresse. Mais le registre est tenu par immeuble, pas par appartement.</li>
        <li>Après la fin du bail, vous pouvez demander la radiation du domicile permanent. La taxe est de 100 CZK par personne.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-znamena">Ce que signifie le domicile permanent, et ce qu’il ne signifie pas</H2>
      <P>
        Le domicile permanent est l’adresse qu’un citoyen fait figurer à son nom dans le registre de la population (evidence obyvatel). Les administrations y
        envoient leurs courriers, et elle détermine par exemple l’administration territorialement compétente ou le bureau de vote. Chacun ne peut
        avoir qu’un seul lieu de domicile permanent, dans un bâtiment doté d’un numéro descriptif ou d’enregistrement,
        destiné à l’habitation, à l’hébergement ou aux loisirs.
      </P>
      <P>
        Pour le bailleur, une phrase de la loi est essentielle. Le <Zakon>§ 10, alinéa 2</Zakon>, de la loi
        sur le registre de la population dit que la déclaration du domicile permanent <strong>ne confère aucun droit
        sur le bien ni envers son propriétaire</strong>.
      </P>
      <Tabulka
        hlavicka={['Le domicile permanent du locataire…', 'Oui ou non']}
        radky={[
          ['lui donne le droit d’habiter l’appartement après la fin du bail', 'non, seul le bail en décide'],
          ['vous empêche de vendre ou de relouer l’appartement', 'non'],
          ['signifie que vous répondez de ses dettes', 'non'],
          ['attire à l’adresse son courrier, les plis officiels et éventuellement un huissier', 'oui'],
          ['disparaît de lui-même quand le locataire déménage', 'non, tant qu’il n’en déclare pas un autre ou que vous ne le faites pas radier'],
        ]}
      />
      <P>
        La crainte qu’un locataire ayant son domicile permanent « ne puisse pas être expulsé » est donc infondée. Si le bail
        prend fin et que le locataire ne part pas, vous procédez comme avec n’importe qui d’autre, par exemple
        par une <OdkazClanek slug="rozkaz-k-vyklizeni">ordonnance d’évacuation</OdkazClanek>. Le domicile permanent
        n’y change rien.
      </P>

      <H2 id="prihlaseni">La déclaration : le bail suffit</H2>
      <P>
        Celui qui déclare son domicile permanent au bureau de déclaration (ohlašovna) doit prouver qu’il a un droit sur l’appartement.
        Selon le <Zakon>§ 10, alinéa 6</Zakon>, il y a trois possibilités :
      </P>
      <Seznam>
        <Polozka><strong>il est propriétaire</strong>, ce que l’administration peut vérifier au cadastre,</Polozka>
        <Polozka>
          <strong>il a un justificatif du droit d’utiliser l’appartement</strong> ; pour un locataire, c’est
          un <OdkazHeslo slug="najemni-smlouva">bail</OdkazHeslo> valable,
        </Polozka>
        <Polozka>
          <strong>il a l’accord de la personne habilitée</strong>, soit avec une signature légalisée, soit
          confirmé directement sur le formulaire de déclaration devant l’agent.
        </Polozka>
      </Seznam>
      <P>
        Le locataire figurant sur le bail se déclare donc lui-même, sans avoir à vous demander. Votre accord n’est pas nécessaire.
        Il en va autrement pour les personnes qui ne figurent pas sur le bail, par exemple la compagne ou l’enfant majeur du
        locataire. Elles ont besoin de l’accord de la « personne habilitée », et à cette fin le locataire lui-même en est une,
        puisqu’il utilise légitimement l’appartement.
      </P>
      <Ramecek druh="pozor">
        <p>
          C’est pourquoi il peut arriver qu’une personne dont vous ignorez l’existence soit déclarée à l’adresse de votre appartement. La loi
          oblige certes le bureau de déclaration à informer le propriétaire du bien, dans les 15 jours, de tout changement du nombre de personnes
          déclarées avec l’accord de la personne habilitée. Mais le registre rattache le domicile à l’immeuble, pas à l’appartement,
          et celui qui ne possède qu’un lot dans un immeuble collectif n’est en pratique souvent pas informé de la déclaration.
        </p>
      </Ramecek>
      <P>
        Qui peut habiter l’appartement avec le locataire et quand il doit vous en informer, c’est l’objet de
        l’article <OdkazClanek slug="clenove-domacnosti">Qui peut habiter l’appartement</OdkazClanek>.
        L’obligation d’information prévue par le Code civil s’applique que la personne
        ait ou non déclaré son domicile permanent.
      </P>

      <H2 id="kdo-je-hlasen">Comment savoir qui est déclaré à l’adresse</H2>
      <P>
        Le propriétaire du bien peut demander par écrit au bureau de déclaration qui est déclaré à l’adresse du bien
        comme domicile permanent (<Zakon>§ 10, alinéa 8</Zakon>). Le bureau de déclaration est la mairie compétente pour
        l’adresse de l’immeuble, et dans les grandes villes la mairie d’arrondissement ou de quartier.
      </P>
      <Seznam>
        <Polozka><strong>Forme :</strong> demande écrite libre indiquant le nom, la date de naissance et l’adresse du demandeur ainsi que le bureau de déclaration visé.</Polozka>
        <Polozka><strong>Dépôt :</strong> en personne, par la poste, par boîte de données (datová schránka) ou par e-mail avec signature électronique reconnue.</Polozka>
        <Polozka><strong>Preuve de propriété :</strong> inutile si l’administration la vérifie gratuitement au cadastre.</Polozka>
        <Polozka><strong>Ce que vous obtenez :</strong> le prénom, le nom et la date de naissance de chaque citoyen tchèque déclaré.</Polozka>
        <Polozka><strong>Taxe :</strong> 30 CZK pour la première page de l’extrait, 10 CZK pour chaque page entamée suivante.</Polozka>
        <Polozka><strong>Remise :</strong> l’extrait envoyé par la poste est remis en mains propres.</Polozka>
      </Seznam>
      <H3>Le piège : le registre connaît l’immeuble, pas l’appartement</H3>
      <P>
        Aujourd’hui, le domicile permanent est enregistré à l’adresse de l’immeuble, et non à un lot d’habitation précis. Pour une maison
        individuelle, c’est simple. Mais pour un appartement dans un immeuble collectif, l’extrait montre toutes les personnes déclarées dans l’immeuble, et selon
        le médiateur (ombudsman), qui a signalé ce problème en janvier 2026, en pratique seul le représentant du{' '}
        <OdkazHeslo slug="svj">syndicat des copropriétaires</OdkazHeslo> peut demander l’extrait pour un immeuble collectif. Le propriétaire d’un lot n’accède
        donc souvent pas lui-même à ces données.
      </P>
      <P>
        Le ministère des Finances et le ministère du Développement régional préparent l’introduction d’une unité d’enregistrement
        distincte « appartement » dans le registre des adresses, qui permettrait d’enregistrer le domicile à un appartement
        précis. Fin 2026, elle n’est toutefois pas en service et aucune date n’est connue. D’ici là, la meilleure
        solution est de s’entendre avec le conseil syndical, ou de demander directement au bureau de déclaration comment il procède pour votre immeuble.
      </P>
      <Ramecek druh="pozor">
        <p>
          L’extrait ne contient que les <strong>citoyens tchèques</strong>. Le bureau de déclaration ne sait pas si des étrangers
          sont déclarés à l’adresse. Pour cela, adressez-vous au département de la politique d’asile et de migration du ministère
          de l’Intérieur.
        </p>
      </Ramecek>

      <H2 id="zruseni">Radiation du domicile permanent après la fin du bail</H2>
      <P>
        On ne « résilie » pas un domicile permanent. Il prend fin lorsque la personne en déclare un autre. Si
        l’ancien locataire ne le fait pas, il peut rester déclaré chez vous pendant des années. Vous pouvez alors déposer une demande de
        radiation de la mention du lieu de domicile permanent selon le <Zakon>§ 12 de la loi sur le registre de la population</Zakon>.
      </P>
      <H3>Les deux conditions doivent être remplies en même temps</H3>
      <Seznam cislovany>
        <Polozka><strong>Le droit d’usage a pris fin</strong>, c’est-à-dire que le bail est terminé (expiration du terme, congé, accord).</Polozka>
        <Polozka><strong>La personne n’utilise effectivement plus l’appartement</strong> : elle n’y habite pas et n’y a pas d’affaires.</Polozka>
      </Seznam>
      <P>
        La demande peut être déposée par le propriétaire de l’appartement ou de l’immeuble. Les deux conditions, c’est <strong>à vous de les prouver</strong> ;
        le bureau de déclaration ne les vérifie pas lui-même. Il statue dans le cadre d’une procédure administrative à laquelle l’ancien locataire
        est partie.
      </P>
      <H3>Que joindre</H3>
      <Seznam>
        <Polozka>
          une preuve de la fin du bail : un bail à durée déterminée arrivé à expiration, un
          <OdkazClanek slug="vypoved-z-najmu"> congé</OdkazClanek> notifié, ou un accord de fin de bail,
        </Polozka>
        <Polozka>
          une preuve qu’il n’utilise plus l’appartement : l’<OdkazClanek slug="predavaci-protokol">état des
          lieux</OdkazClanek> signé avec restitution des clés, un nouveau bail avec quelqu’un d’autre, ou encore
          des déclarations sur l’honneur des voisins ou du nouveau locataire,
        </Polozka>
        <Polozka>une preuve de propriété, si l’administration ne peut pas la vérifier gratuitement au cadastre,</Polozka>
        <Polozka>la taxe administrative de <strong>100 CZK par personne</strong> mentionnée dans la demande.</Polozka>
      </Seznam>
      <P>
        Si le bureau de déclaration fait droit à la demande, il transfère le domicile permanent de la personne à l’adresse du siège du bureau
        avec la mention « adresse de l’administration ». La personne y retire alors ses courriers officiels. La demande peut être déposée à tout moment,
        sans délai.
      </P>
      <Ramecek druh="priklad">
        <p>
          Le bail a pris fin le 31 mai, le locataire et sa compagne ont rendu les clés et signé l’état
          des lieux. En septembre, vous découvrez qu’ils sont toujours déclarés à l’adresse. Vous déposez une seule demande pour les deux
          personnes, en joignant le bail à durée déterminée jusqu’au 31 mai, l’état des lieux et le nouveau
          bail à partir de juin. Vous payez 200 CZK de taxe.
        </p>
      </Ramecek>

      <H2 id="posta-exekutor">Courrier et huissier à l’adresse de l’ancien locataire</H2>
      <P>
        Tant que vous n’avez pas fait radier le domicile permanent, l’adresse de votre appartement est, pour les administrations, les banques et les créanciers, l’adresse
        de cette personne. Concrètement :
      </P>
      <Seznam>
        <Polozka>
          <strong>Des enveloppes dans la boîte aux lettres.</strong> N’ouvrez pas et ne jetez pas le courrier d’autrui. Renvoyez-le
          avec la mention « destinataire a déménagé » ou « destinataire inconnu ».
        </Polozka>
        <Polozka>
          <strong>L’huissier.</strong> Il peut inventorier les biens meubles là où le débiteur séjourne, et le domicile
          permanent est pour lui la première piste. Il ne vous prendra pas l’appartement, mais il peut inventorier les meubles et appareils qui
          vous appartiennent.
        </Polozka>
        <Polozka>
          <strong>Défense :</strong> si l’huissier inventorie vos biens, vous lui adressez une demande pour
          que le bien soit rayé de l’inventaire dans les <strong>30 jours</strong> à compter du jour où vous avez appris l’inventaire
          (<Zakon>§ 68 du code de l’exécution forcée</Zakon>). Vous prouvez la propriété par des factures, un contrat d’achat
          ou la liste des équipements dans l’état des lieux. Si l’huissier refuse, il reste l’action en distraction
          devant le tribunal.
        </Polozka>
      </Seznam>
      <P>
        La meilleure défense est toutefois rapide : faire radier le domicile permanent dès la fin du bail et conserver
        les justificatifs de ce qui vous appartient dans l’appartement.
      </P>

      <H2 id="smlouva">Ce qu’il faut prévoir dans le bail</H2>
      <P>
        Interdire au locataire de déclarer son domicile permanent n’a pas de sens. Le bureau de déclaration n’a besoin que
        du bail, et une interdiction dans le bail ne le concerne pas. Il est utile en revanche de régler ce qui se passe à la fin
        du bail et d’avoir les justificatifs pour une éventuelle demande de radiation.
      </P>
      <Ramecek druh="vzor">
        <p>
          « Le locataire est tenu d’informer par écrit le bailleur de toute personne qui déclare son domicile permanent à l’adresse
          de l’appartement. Au plus tard dans les 30 jours suivant la fin du bail, le locataire est tenu de
          faire modifier le lieu de domicile permanent le concernant et concernant toutes les personnes qui se sont déclarées à l’adresse de l’appartement
          avec son accord. À défaut, il rembourse au bailleur les taxes administratives liées
          à la demande de radiation de la mention du lieu de domicile permanent. »
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>Inventaire des équipements.</strong> Dans l’état des lieux d’entrée,
          listez les équipements qui vous appartiennent. Cela sert aussi face à un huissier.
        </Polozka>
        <Polozka>
          <strong>Contact après la fin du bail.</strong> Demandez au locataire sortant sa nouvelle
          adresse ou au moins son e-mail. Cela facilite le décompte des charges et la restitution
          du <OdkazHeslo slug="jistota"> dépôt de garantie</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Accord de fin de bail.</strong> Si le bail prend fin d’un commun accord, indiquez-y la date
          de remise de l’appartement et précisez expressément qu’à cette date le locataire a cessé d’utiliser l’appartement. Le bureau de déclaration
          a alors les deux conditions sur un seul document.
        </Polozka>
      </Seznam>
      <P>
        Réfléchissez bien avant de prévoir une pénalité contractuelle pour défaut de changement d’adresse : le bail avec un locataire est un contrat de consommation,
        et une pénalité disproportionnée ne tiendra pas. Le remboursement des taxes effectivement payées est plus sûr.
      </P>

      <Ramecek druh="housio">
        <p>
          Dans Housio, vous avez pour chaque locataire ses coordonnées et son adresse permanente, et les anciens locataires ne sont pas supprimés
          après la fin du bail. Si, un an plus tard, vous devez faire radier un domicile permanent ou répondre à une lettre d’huissier,
          vous retrouvez pour l’appartement l’historique des locataires, les baux et les documents nécessaires à la demande.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 décembre 2026" zdroje={META.zdroje} />
    </>
  )
}
