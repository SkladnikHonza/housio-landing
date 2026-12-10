import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'rozkaz-k-vyklizeni',
  nadpis: 'Ordonnance d’évacuation en Tchéquie : faire partir un ex-locataire en semaines, pas en un an',
  perex: 'Depuis 2026, le tribunal peut ordonner l’évacuation d’un appartement sans audience. Quand c’est possible, quelle mise en demeure envoyer 14 jours avant, que joindre à la requête et ce qui se passe si le locataire forme opposition.',
  tema: 'problemy',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-to-je', nadpis: 'Qu’est-ce que l’ordonnance d’évacuation' },
    { id: 'kdy', nadpis: 'Quand vous pouvez l’utiliser et quand non' },
    { id: 'vyzva', nadpis: 'Étape 1 : la mise en demeure de libérer les lieux' },
    { id: 'navrh', nadpis: 'Étape 2 : la requête au tribunal' },
    { id: 'lhuta', nadpis: 'Étape 3 : 15 jours pour le locataire' },
    { id: 'odpor', nadpis: 'Si le locataire forme opposition' },
    { id: 'chyby', nadpis: 'Les erreurs qui font tout échouer' },
  ],
  faq: [
    {
      otazka: 'Depuis quand l’ordonnance d’évacuation existe-t-elle ?',
      odpoved: 'Depuis le 1er janvier 2026, date à laquelle une réforme l’a introduite dans le Code de procédure civile. Le tribunal la rend sans audience, uniquement sur la base des documents que vous joignez à la requête.',
    },
    {
      otazka: 'Combien de jours à l’avance dois-je envoyer la mise en demeure de libérer les lieux ?',
      odpoved: 'Vous devez envoyer une mise en demeure écrite au locataire au moins 14 jours avant de saisir le tribunal, à l’adresse de notification ou à la dernière adresse connue. Sans elle, le tribunal ne rendra pas l’ordonnance.',
    },
    {
      otazka: 'Que se passe-t-il si le locataire forme opposition ?',
      odpoved: 'L’opposition annule l’ordonnance dans son intégralité et le tribunal examine l’affaire de façon ordinaire, avec une audience. Le locataire n’a pas à motiver son opposition. La procédure s’allonge, mais le tribunal dispose d’un délai de six mois à compter de son ouverture pour statuer.',
    },
    {
      otazka: 'Puis-je utiliser l’ordonnance d’évacuation si le locataire a contesté le congé en justice ?',
      odpoved: 'Non. Tant qu’une procédure de contrôle du bien-fondé du congé est en cours, le tribunal ne rend pas l’ordonnance, car la fin du bail est contestée. Vous devez attendre le résultat ou intenter une action ordinaire en évacuation.',
    },
    {
      otazka: 'L’ordonnance permet-elle aussi de récupérer les loyers impayés ?',
      odpoved: 'Non, l’ordonnance ne règle que l’évacuation de l’appartement. Les loyers impayés et l’indemnité pour occupation sans titre se réclament séparément, typiquement par une action en paiement avec injonction de payer (platební rozkaz).',
    },
  ],
  zdroje: [
    'loi n° 99/1963 Sb., Code de procédure civile, dans sa version en vigueur depuis le 1er janvier 2026',
    '§ 2286 et suivants du Code civil',
  ],
}

export default function RozkazKVyklizeni() {
  return (
    <>
      <Perex>
        Le bail a pris fin, le préavis est écoulé et le locataire est toujours là. Avant, vous attendaient
        une action en justice, une audience, un appel et un an d’attente, pendant lequel vous payiez le crédit et le fonds de travaux
        d’un appartement auquel vous n’aviez pas accès. Depuis janvier 2026, il existe un raccourci : l’ordonnance d’évacuation (rozkaz k vyklizení).
      </Perex>

      <Shrnuti>
        <li>Le tribunal rend l’ordonnance d’évacuation sans audience lorsque le bail a pris fin de façon prouvable.</li>
        <li>Au moins 14 jours avant la requête, vous devez envoyer au locataire une mise en demeure écrite de libérer les lieux.</li>
        <li>Le locataire a 15 jours à compter de la notification : partir ou former opposition.</li>
        <li>Sans opposition, l’ordonnance devient un titre exécutoire. Avec opposition, on passe à une audience ordinaire.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">Qu’est-ce que l’ordonnance d’évacuation</H2>
      <P>
        C’est l’équivalent de l’injonction de payer, sauf qu’au lieu d’argent, elle ordonne de quitter l’appartement. Le tribunal la rend uniquement
        sur la base des documents que vous joignez, sans audience et sans administration de preuves. L’ordonnance est
        notifiée au locataire en main propre et lui laisse le choix : partir dans les 15 jours, ou
        former opposition dans le même délai.
      </P>
      <Tabulka
        hlavicka={['', 'Action ordinaire en évacuation', 'Ordonnance d’évacuation']}
        radky={[
          ['Audience au tribunal', 'oui, souvent plusieurs', 'non'],
          ['Preuves', 'témoins, documents, auditions', 'seulement les documents joints'],
          ['Délai typique jusqu’à une décision définitive', 'de plusieurs mois à un an', 'quelques semaines, en l’absence d’opposition'],
          ['Ce qui doit précéder', 'une mise en demeure, à cause des frais de procédure', 'une mise en demeure écrite au moins 14 jours avant'],
        ]}
      />

      <H2 id="kdy">Quand vous pouvez l’utiliser et quand non</H2>
      <P>L’ordonnance ne vaut que lorsque <strong>le bail a déjà valablement pris fin</strong> et que l’ancien locataire reste malgré tout :</P>
      <Seznam>
        <Polozka>la durée pour laquelle le bail avait été conclu est écoulée et vous avez demandé au locataire de partir,</Polozka>
        <Polozka>le préavis qui a suivi votre congé est écoulé,</Polozka>
        <Polozka>le délai a expiré après un congé sans préavis pour manquement grave, par exemple trois mois d’impayés,</Polozka>
        <Polozka>le bail a pris fin d’un commun accord et le locataire n’a pas respecté la date de départ.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Le tribunal <strong>ne rend pas</strong> l’ordonnance lorsque la fin du bail est contestée. Typiquement, quand le locataire
          a contesté en justice le bien-fondé du congé, ou quand les documents ne montrent pas clairement que le bail a
          réellement pris fin. Tout repose donc sur un congé irréprochable. J’en détaille les mentions obligatoires dans l’article
          sur le <OdkazClanek slug="vypoved-z-najmu">congé du bail</OdkazClanek>.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Attention aux baux à durée déterminée. Si la durée expire et que le locataire continue d’habiter les lieux pendant trois mois
          sans que vous lui ayez demandé de partir, le bail se renouvelle automatiquement. Vous n’avez alors aucun bail terminé
          et vous n’obtiendrez pas d’ordonnance.
        </p>
      </Ramecek>

      <H2 id="vyzva">Étape 1 : la mise en demeure de libérer les lieux</H2>
      <P>
        Au moins <strong>14 jours avant de déposer la requête</strong>, envoyez à l’ancien locataire une mise en demeure
        écrite de libérer l’appartement. Sans elle, le tribunal ne rendra pas l’ordonnance.
      </P>
      <Seznam>
        <Polozka>Envoyez-la à l’<strong>adresse de notification</strong> que le locataire vous a communiquée, ou à la dernière adresse connue.</Polozka>
        <Polozka>En recommandé avec accusé de réception ou par boîte de données (datová schránka). Il vous faut une preuve d’envoi et la date.</Polozka>
        <Polozka>Indiquez l’appartement, le motif et la date de fin du bail, la date limite pour libérer les lieux et rendre les clés.</Polozka>
        <Polozka>Ajoutez qu’à défaut, vous déposerez une requête en ordonnance d’évacuation.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          <em>« Le bail de l’appartement n° 12 situé Dlouhá 8, Ostrava, a pris fin le 31 janvier 2027 à l’expiration
          du préavis. Je vous mets en demeure de libérer l’appartement et de me remettre les clés au plus tard le
          15 février 2027. À défaut, je déposerai auprès du tribunal une requête en ordonnance d’évacuation. »</em>
        </p>
      </Ramecek>

      <H2 id="navrh">Étape 2 : la requête au tribunal</H2>
      <P>
        Vous déposez la requête auprès du <strong>tribunal de district (okresní soud) du lieu de l’appartement</strong>. Comme le tribunal statue
        uniquement sur pièces, rien ne doit manquer :
      </P>
      <Seznam cislovany>
        <Polozka><strong>Le bail</strong>, avenants compris.</Polozka>
        <Polozka><strong>La preuve de la fin du bail :</strong> le congé avec l’accusé de réception, l’accord de résiliation, ou le bail à durée déterminée avec la demande de départ.</Polozka>
        <Polozka><strong>La mise en demeure de libérer les lieux</strong> avec la preuve qu’elle est partie au moins 14 jours avant la requête.</Polozka>
        <Polozka><strong>Un extrait du cadastre (výpis z katastru nemovitostí)</strong> prouvant que vous êtes propriétaire.</Polozka>
      </Seznam>
      <P>
        Le tribunal peut rendre l’ordonnance même si vous ne la demandez pas expressément dans votre action en évacuation, dès lors que
        les documents suffisent. Il vaut quand même mieux l’écrire dans la requête.
      </P>

      <H2 id="lhuta">Étape 3 : 15 jours pour le locataire</H2>
      <P>
        L’ordonnance est notifiée en main propre. À compter de la notification, l’ancien locataire a 15 jours pour libérer
        l’appartement ou former opposition.
      </P>
      <Seznam>
        <Polozka>
          <strong>Il part :</strong> reprenez l’appartement avec un état des lieux et des photos. Vous trouverez un modèle
          dans l’article sur l’<OdkazClanek slug="predavaci-protokol">état des lieux (předávací protokol)</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Il ne réagit pas :</strong> l’ordonnance devient définitive et constitue un titre exécutoire. Vous déposez une demande
          d’exécution par évacuation et c’est un huissier de justice (soudní exekutor) qui libère l’appartement.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Même avec une ordonnance définitive en main, n’évacuez pas vous-même. Changer les serrures ou sortir les affaires, c’est
          se faire justice soi-même, ce qui est interdit. L’évacuation est effectuée par l’huissier.
        </p>
      </Ramecek>

      <H2 id="odpor">Si le locataire forme opposition</H2>
      <P>
        L’opposition n’a pas à être motivée et elle fait tomber l’ordonnance dans son intégralité. Le tribunal examine alors l’affaire de manière
        ordinaire, avec une audience. Mais la réforme a accéléré cela aussi : la décision sur le fond doit
        intervenir dans les six mois suivant l’ouverture de la procédure, et un report à la demande des parties n’est possible qu’une seule fois.
      </P>
      <P>
        Vous n’avez rien perdu. Les documents joints serviront aussi dans la procédure ordinaire. D’où l’intérêt
        de préparer soigneusement la requête dès le départ.
      </P>

      <H2 id="chyby">Les erreurs qui font tout échouer</H2>
      <Seznam>
        <Polozka>la mise en demeure est partie moins de 14 jours avant la requête, ou vous ne pouvez pas prouver quand elle est partie,</Polozka>
        <Polozka>le congé ne mentionne pas le droit du locataire de former des objections, si bien que le bail n’a pas pris fin,</Polozka>
        <Polozka>pour un bail à durée déterminée, la demande de départ manque et le bail s’est renouvelé,</Polozka>
        <Polozka>il manque l’extrait du cadastre ou un avenant qui modifiait les parties au contrat,</Polozka>
        <Polozka>le locataire a déjà contesté le congé en justice.</Polozka>
      </Seznam>
      <P>
        L’ordonnance ne règle pas les loyers impayés. La marche à suivre face à une dette, dès la première relance, est expliquée dans l’article
        sur le <OdkazClanek slug="neplatici-najemnik">locataire qui ne paie pas</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          Pour la requête, il vous faut le bail, le congé et un récapitulatif de la dette réunis. Dans Housio, vous avez pour chaque
          appartement le bail, les documents et les paiements mois par mois : vous ne cherchez donc pas les pièces pour le tribunal
          dans vos e-mails, vous les téléchargez au même endroit.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 décembre 2026" zdroje={META.zdroje} />
    </>
  )
}
