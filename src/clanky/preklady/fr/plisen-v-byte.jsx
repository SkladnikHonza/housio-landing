import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'plisen-v-byte',
  nadpis: 'Moisissure dans un appartement loué en Tchéquie : qui est responsable et que faire',
  perex: 'La moisissure est l’un des litiges les plus fréquents entre bailleur et locataire. Parfois la faute en revient à l’immeuble, parfois à la manière d’habiter. Comment savoir de quel cas il s’agit, ce que dit la loi, comment documenter la moisissure et éviter un litige sur le dépôt de garantie.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'pricina', nadpis: 'D’où vient la moisissure' },
    { id: 'kdo', nadpis: 'Qui en est responsable' },
    { id: 'oznameni', nadpis: 'Le locataire doit signaler la moisissure' },
    { id: 'dokumentace', nadpis: 'Comment documenter la moisissure' },
    { id: 'sleva', nadpis: 'Réduction de loyer et réparation à vos frais' },
    { id: 'kauce', nadpis: 'Moisissure et litige sur le dépôt de garantie' },
    { id: 'prevence', nadpis: 'Prévention et que mettre dans le bail' },
  ],
  faq: [
    {
      otazka: 'Qui paie l’élimination de la moisissure dans un appartement loué ?',
      odpoved: 'Cela dépend de la cause. Si la moisissure est due à un défaut de l’appartement ou de l’immeuble, par exemple des infiltrations, des fenêtres non étanches ou un pont thermique, c’est le bailleur qui l’élimine. Si elle est due à un mauvais usage, typiquement un appartement peu aéré et peu chauffé, c’est le locataire qui en supporte les conséquences.',
    },
    {
      otazka: 'Le locataire peut-il demander une réduction de loyer à cause de la moisissure ?',
      odpoved: 'Oui, s’il s’agit d’un défaut substantiel auquel le bailleur doit remédier, que le locataire l’a signalé à temps et que le bailleur n’y a pas remédié correctement et sans retard injustifié. Si le locataire n’a pas signalé le défaut sans retard injustifié, il perd le droit au remboursement des frais.',
    },
    {
      otazka: 'Puis-je retenir de l’argent sur le dépôt de garantie à cause de la moisissure ?',
      odpoved: 'Seulement si le locataire est responsable de la moisissure et qu’il en résulte un dommage allant au-delà de l’usure normale. Vous devez pouvoir le prouver, idéalement par un état des lieux avec photos à l’entrée et à la sortie. La moisissure due à un défaut de l’immeuble ne peut pas être retenue sur le dépôt de garantie.',
    },
    {
      otazka: 'Et si la moisissure est due à un défaut des parties communes de l’immeuble ?',
      odpoved: 'Vis-à-vis du locataire, c’est à vous de la traiter, car c’est vous qui répondez de l’état de l’appartement. Mais la réparation du toit, de la façade ou des colonnes montantes, vous devez l’obtenir de la copropriété ou du gestionnaire de l’immeuble. Prévenez-les par écrit et joignez des photos.',
    },
    {
      otazka: 'Suffit-il de repeindre la moisissure avec une peinture anti-moisissure ?',
      odpoved: 'Comme premier secours, oui ; comme solution, non. Si la cause persiste, la moisissure reviendra. Déterminez d’abord d’où vient l’humidité, et seulement ensuite réparez et repeignez. En cas de moisissure récurrente, il vaut la peine de la faire examiner par un spécialiste.',
    },
  ],
  zdroje: [
    '§ 2208, § 2219, § 2254, § 2257, § 2264, § 2265, § 2267 et § 2293 du Code civil (loi n° 89/2012 Sb.)',
    'dépliant du Défenseur public des droits « Plíseň v bytě a jiné (stavební) závady » (Moisissure dans l’appartement et autres défauts (de construction))',
  ],
}

export default function PlisenVByte() {
  return (
    <>
      <Perex>
        Le locataire envoie la photo d’un coin noirci dans la chambre et demande quand vous viendrez réparer. Vous vous dites
        qu’il suffirait d’aérer davantage. Qui a raison ? Parfois lui, parfois vous, et souvent un peu les deux.
        La moisissure n’est pas une question d’opinion, mais de cause. Et il faut l’identifier avant de commencer à se disputer
        pour de l’argent.
      </Perex>

      <Shrnuti>
        <li>La moisissure due à un défaut de l’appartement ou de l’immeuble (infiltrations, fenêtres non étanches, pont thermique) est pour vous.</li>
        <li>La moisissure due à un mauvais usage (peu d’aération et de chauffage, linge séché à l’intérieur) est pour le locataire.</li>
        <li>Le locataire doit signaler le défaut sans retard injustifié, sinon il perd le droit au remboursement des frais, voire à une réduction de loyer.</li>
        <li>Sans photos ni état des lieux, vous perdrez tout litige sur le dépôt de garantie.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="pricina">D’où vient la moisissure</H2>
      <P>
        La moisissure a besoin d’humidité. Celle-ci pénètre dans l’appartement par deux voies : de l’extérieur, à cause de l’état
        de l’immeuble, ou de l’intérieur, à cause de la façon dont on vit dans l’appartement. Le Défenseur public des droits (veřejný ochránce práv) le résume de la même façon dans
        son dépliant : les causes sont aussi bien des défauts de construction qu’un usage inadapté de l’appartement.
      </P>
      <Tabulka
        hlavicka={['Défaut de l’appartement ou de l’immeuble', 'Manière d’utiliser l’appartement']}
        radky={[
          ['infiltrations par le toit, le balcon ou depuis le voisin', 'peu d’aération, surtout en hiver'],
          ['défauts d’étanchéité autour des fenêtres, canalisations qui fuient', 'chauffage insuffisant, chauffage coupé dans une partie de l’appartement'],
          ['ponts thermiques, mauvaise isolation de l’immeuble', 'linge séché dans l’appartement sans aération'],
          ['murs humides, isolation des fondations endommagée', 'meubles collés contre un mur extérieur froid'],
          ['ventilation de la salle de bains hors service', 'cuisine et douches sans ventilation'],
        ]}
      />
      <P>
        Quelques repères pour estimer la cause avant même l’avis d’un spécialiste :
      </P>
      <Seznam>
        <Polozka>
          <strong>Où se trouve la moisissure.</strong> Un angle de mur extérieur, l’embrasure des fenêtres ou un endroit sous le plafond
          au dernier étage indiquent plutôt un pont thermique ou des infiltrations. Une moisissure derrière une armoire ou
          aux endroits où sèche le linge indique plutôt l’usage.
        </Polozka>
        <Polozka>
          <strong>Si elle était déjà là auparavant.</strong> Si elle apparaît chez chaque locataire au
          même endroit, le problème vient très probablement de l’immeuble.
        </Polozka>
        <Polozka>
          <strong>Si quelque chose a changé dans l’appartement.</strong> De nouvelles fenêtres en PVC sans aération ou
          des grilles d’aération bouchées peuvent rendre humide un appartement jusque-là sec.
        </Polozka>
        <Polozka>
          <strong>Comment on y vit.</strong> Quatre personnes dans un studio avec un séchoir dans le séjour produisent
          plus d’humidité qu’une personne qui ne vient que pour dormir.
        </Polozka>
      </Seznam>

      <H2 id="kdo">Qui en est responsable</H2>
      <P>
        La base se trouve au <Zakon>§ 2257</Zakon> du Code civil. Pendant la durée du bail, le bailleur maintient
        l’appartement et l’immeuble en état d’être utilisés. Le locataire n’effectue et ne paie que l’entretien
        courant et les menues réparations liées à l’usage de l’appartement.
      </P>
      <H3>Moisissure due à un défaut de l’appartement ou de l’immeuble</H3>
      <P>
        Si la moisissure est causée par des infiltrations, un pont thermique ou une fenêtre non étanche, il s’agit d’un défaut auquel vous devez
        remédier, dans un délai raisonnable après que le locataire vous l’a signalé (<Zakon>§ 2265, alinéa 1</Zakon>).
        Si la cause se trouve dans les parties communes de l’immeuble, par exemple le toit ou la façade, vous en restez responsable vis-à-vis
        du locataire. Mais vous devez obtenir la réparation auprès du{' '}
        <OdkazHeslo slug="svj">syndicat des copropriétaires</OdkazHeslo> (SVJ) ou du gestionnaire de l’immeuble.
      </P>
      <H3>Moisissure due à un mauvais usage</H3>
      <P>
        Le locataire doit utiliser l’appartement correctement, conformément au bail (<Zakon>§ 2255</Zakon>). Si la moisissure
        est apparue parce qu’il n’a ni aéré ni chauffé, il s’agit d’un dégât dont il est responsable. Il doit y
        remédier lui-même. S’il ne le fait pas, vous y remédiez à ses frais (<Zakon>§ 2267</Zakon>).
      </P>
      <Ramecek druh="pozor">
        <p>
          Beaucoup de cas sont mixtes. L’appartement a un point faible près de la fenêtre et le locataire aère peu. Sans l’un
          ou l’autre, la moisissure ne serait pas apparue. Ici, mieux vaut un accord qu’un litige : vous réparez
          le point faible, le locataire adapte son aération et vous partagez les frais de peinture.
        </p>
      </Ramecek>

      <H2 id="oznameni">Le locataire doit signaler la moisissure</H2>
      <P>
        L’obligation de signaler un défaut découle directement de la loi (<Zakon>§ 2264, alinéa 1</Zakon>) :
      </P>
      <Seznam>
        <Polozka>
          un défaut auquel il faut remédier sans délai, par exemple des infiltrations, il le signale <strong>immédiatement</strong>,
        </Polozka>
        <Polozka>
          un autre défaut qui empêche d’habiter normalement, il le signale <strong>sans retard injustifié</strong>.
        </Polozka>
      </Seznam>
      <P>
        En cas d’infiltrations, il doit en outre faire ce qu’on peut raisonnablement attendre pour éviter un dommage supplémentaire. Par exemple
        placer un seau sous le plafond qui goutte et vous appeler. Vous lui remboursez ces frais, sauf s’il a
        lui-même causé le défaut (<Zakon>§ 2264, alinéa 2</Zakon>).
      </P>
      <P>
        Et si le locataire ne dit rien ? S’il n’a pas signalé le défaut sans retard injustifié après avoir pu le découvrir
        en faisant preuve de diligence, il n’a pas droit au remboursement des frais. Et s’il y remédie ensuite lui-même, il n’a pas droit
        non plus à une réduction de loyer (<Zakon>§ 2265, alinéa 3</Zakon>). Une moisissure qui s’est étendue en silence pendant un an
        sur le mur est donc au moins en partie de sa responsabilité, même si sa cause était un défaut de l’immeuble.
      </P>

      <H2 id="dokumentace">Comment documenter la moisissure</H2>
      <P>
        Un litige sur la moisissure se gagne avec de meilleures preuves. Dès que vous apprenez qu’il y a de la moisissure :
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Convenez d’une visite.</strong> Si vous l’annoncez à l’avance dans un délai raisonnable, le locataire
          doit vous la permettre dans la mesure nécessaire, de même que l’accès pour une réparation
          (<Zakon>§ 2219, alinéa 1</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Prenez des photos datées.</strong> La pièce dans son ensemble, pour montrer où se trouve la moisissure,
          et un détail avec un objet servant d’échelle. Photographiez aussi les alentours : séchoir, meubles contre le mur, état des fenêtres, grilles
          d’aération.
        </Polozka>
        <Polozka>
          <strong>Mesurez l’humidité.</strong> Un simple hygromètre d’intérieur ne prouve rien à lui seul,
          mais des mesures répétées à la même heure donnent une idée de la façon dont on vit dans l’appartement.
        </Polozka>
        <Polozka>
          <strong>Notez ce que vous vous êtes dit.</strong> Un court e-mail après la visite : ce que vous avez vu,
          ce que vous allez faire, ce que doit faire le locataire et pour quand. Une trace écrite vaut plus que le meilleur souvenir.
        </Polozka>
        <Polozka>
          <strong>En cas de moisissure récurrente, faites appel à un spécialiste.</strong> Un diagnostic technique du bâtiment ou
          une image thermographique montrera les ponts thermiques et les infiltrations. Cela coûte de l’argent, mais en cas de litige, cela pèse
          plus lourd que votre photo comme que les affirmations du locataire.
        </Polozka>
      </Seznam>
      <P>
        Le document le plus précieux naît toutefois avant qu’il y ait la moindre moisissure. C’est
        l’<OdkazClanek slug="predavaci-protokol">état des lieux</OdkazClanek> (předávací protokol) avec photos
        à l’entrée. S’il montre des angles propres et des embrasures sèches, vous avez la preuve de l’état dans lequel le locataire a reçu l’appartement.
      </P>

      <H2 id="sleva">Réduction de loyer et réparation à vos frais</H2>
      <P>
        S’il s’agit d’un défaut auquel vous devez remédier et que vous n’y remédiez pas correctement et sans retard
        injustifié, le locataire peut y remédier lui-même et demander le remboursement des frais justifiés, ou
        une réduction de loyer. Ce n’est pas le cas si le défaut n’est pas substantiel (<Zakon>§ 2265, alinéa 2</Zakon>).
        La procédure générale pour les défauts signalés est décrite dans l’article
        sur les <OdkazClanek slug="zavady-a-opravy">défauts et réparations</OdkazClanek>.
      </P>
      <Seznam>
        <Polozka>
          <strong>Compensation.</strong> Le locataire peut compenser ce qu’il vous réclame avec le loyer,
          jusqu’à concurrence d’un mois de loyer au maximum (<Zakon>§ 2208, alinéa 2</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Six mois.</strong> Le locataire doit faire valoir sa créance dans les six mois suivant le moment
          où il a découvert ou aurait pu découvrir le défaut. S’il ne le fait pas à temps et que vous objectez ce retard,
          le tribunal ne la lui accordera pas (<Zakon>§ 2208, alinéa 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Montant de la réduction.</strong> Pour les logements, la loi ne fixe aucun pourcentage. Tout dépend de la
          gêne causée : une moisissure dans un coin de la salle de bains n’est pas une chambre inhabitable.
        </Polozka>
        <Polozka>
          <strong>Cas extrême.</strong> Si vous ne remédiez pas au défaut même dans un délai supplémentaire et qu’il s’agit
          d’un manquement grave à vos obligations, le locataire peut résilier le bail sans préavis
          (<Zakon>§ 2266</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Le loyer est de 16 000 CZK. En janvier, le locataire signale de la moisissure dans la chambre sous le toit, à cause
          d’infiltrations. Vous attendez trois mois que la copropriété répare le toit, et entre-temps la chambre est presque
          inutilisable. Un accord raisonnable serait par exemple une réduction de 2 000 CZK par mois jusqu’à la réparation, soit 6 000 CZK.
          Se mettre d’accord et l’avoir dans un e-mail revient moins cher que d’attendre que le locataire
          commence à retenir lui-même des sommes sur le loyer.
        </p>
      </Ramecek>

      <H2 id="kauce">Moisissure et litige sur le dépôt de garantie</H2>
      <P>
        À la fin du bail, vous restituez le <OdkazHeslo slug="jistota">dépôt de garantie</OdkazHeslo> (jistota) et vous y imputez
        ce que le locataire vous doit au titre du bail (<Zakon>§ 2254, alinéa 2</Zakon>). Le locataire doit vous
        rendre l’appartement dans l’état où il l’a reçu, à l’exception de l’usure normale et des défauts auxquels vous deviez
        remédier (<Zakon>§ 2293, alinéa 1</Zakon>).
      </P>
      <P>
        Il en découle deux règles :
      </P>
      <Seznam>
        <Polozka>
          <strong>La moisissure due à un défaut de l’immeuble ne peut pas être retenue sur le dépôt.</strong> C’est un défaut auquel vous deviez
          remédier, et la loi l’exclut expressément.
        </Polozka>
        <Polozka>
          <strong>La moisissure due à une aération négligée peut être retenue,</strong> mais seulement si vous pouvez prouver
          trois choses : qu’elle n’existait pas à l’entrée dans les lieux, qu’elle est due à l’usage et combien a coûté son élimination.
          Autrement dit : l’état des lieux avec photos, le compte rendu de la visite et la facture.
        </Polozka>
      </Seznam>
      <P>
        Une peinture défraîchie après des années d’occupation relève de l’<OdkazHeslo slug="bezne-opotrebeni">usure normale</OdkazHeslo>.
        Une moisissure que le locataire a laissée pendant des années sans la traiter ni la signaler, non. Nous expliquons en détail ce qui peut être retenu
        sur le dépôt et comment dans l’article sur le <OdkazClanek slug="jistota-kauce">dépôt de garantie</OdkazClanek>.
      </P>

      <H2 id="prevence">Prévention et que mettre dans le bail</H2>
      <H3>Ce que vous pouvez faire</H3>
      <Seznam>
        <Polozka>Faites contrôler et réparer les points faibles connus avant l’arrivée du prochain locataire.</Polozka>
        <Polozka>Surveillez la ventilation de la salle de bains et de la cuisine. Un ventilateur qui fonctionne coûte moins cher qu’une nouvelle peinture.</Polozka>
        <Polozka>Avec de nouvelles fenêtres, sachez que l’appartement devra être davantage aéré, et dites-le au locataire.</Polozka>
        <Polozka>À la remise de l’appartement, montrez au locataire les coins à risque et donnez-lui des consignes simples d’aération et de chauffage.</Polozka>
      </Seznam>
      <H3>Que mettre dans le bail</H3>
      <Seznam>
        <Polozka>
          <strong>Comment utiliser l’appartement.</strong> Aération régulière, chauffage de toutes les pièces pendant la saison de chauffe,
          pas de linge séché sans aération. C’est une précision de l’usage correct, pas une obligation supplémentaire.
        </Polozka>
        <Polozka>
          <strong>Comment et où signaler les défauts.</strong> Par exemple par e-mail avec photo. L’obligation légale de signaler
          un défaut s’applique même sans cela, mais un canal convenu aide à prouver, en cas de litige, quand le défaut a été évoqué.
        </Polozka>
        <Polozka>
          <strong>L’accès pour contrôle.</strong> Combien de temps à l’avance vous annoncez une visite. Vous précisez ainsi la règle
          légale du « délai raisonnable ».
        </Polozka>
      </Seznam>
      <P>
        Le bail ne vous permet toutefois pas de transférer au locataire la responsabilité des défauts de l’immeuble. Les stipulations qui
        restreignent les droits du locataire d’un logement sont réputées non écrites (<Zakon>§ 2235, alinéa 1</Zakon>). La phrase « le
        locataire est toujours responsable de la moisissure » ne vous aidera donc pas devant le tribunal. Ce qui doit encore figurer dans le bail, vous le trouverez
        dans l’article sur le <OdkazClanek slug="najemni-smlouva">bail</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          Dans Housio, vous conservez pour chaque bien des documents et des notes : l’état des lieux, les photos
          de la visite et l’expertise sont au même endroit. Vous enregistrez les factures d’élimination de la moisissure dans les dépenses
          de l’appartement concerné et, à la fin du bail, vous préparez dans Housio le décompte du dépôt de garantie.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 décembre 2026" zdroje={META.zdroje} />
    </>
  )
}
