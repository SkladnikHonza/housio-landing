import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'gdpr-pronajimatel',
  nadpis: 'RGPD pour les bailleurs en Tchéquie : que savoir du locataire, et combien de temps',
  perex: 'Le bailleur est responsable du traitement des données personnelles, même avec un seul appartement. Ce que vous pouvez collecter, sur quelle base, combien de temps le conserver et que faire quand le locataire demande l’effacement.',
  tema: 'provoz',
  datum: '2026-10-05',
  minut: 8,
  sekce: [
    { id: 'spravce', nadpis: 'Oui, vous aussi êtes responsable du traitement' },
    { id: 'zaklad', nadpis: 'Sur quelle base vous traitez les données' },
    { id: 'co', nadpis: 'Ce que vous pouvez collecter, et ce qui est de trop' },
    { id: 'jak-dlouho', nadpis: 'Combien de temps conserver quoi' },
    { id: 'prava', nadpis: 'Les droits du locataire et comment y répondre' },
    { id: 'prakticky', nadpis: 'Ce qu’il faut faire concrètement' },
  ],
  faq: [
    {
      otazka: 'Le RGPD s’applique-t-il aussi à un bailleur qui n’a qu’un appartement ?',
      odpoved: 'Oui. L’exception pour les activités strictement personnelles ne couvre pas la location — c’est une activité économique. L’étendue des obligations est toutefois proportionnée à la quantité de données que vous traitez ; pour un appartement, il s’agit de quelques pages, pas d’un système de gestion.',
    },
    {
      otazka: 'Ai-je besoin du consentement du locataire au traitement de ses données ?',
      odpoved: 'En règle générale, non. Vous traitez les données nécessaires au bail sur la base de l’exécution du contrat, et les pièces fiscales en raison d’une obligation légale. Le consentement n’est nécessaire que pour ce qui va au-delà — typiquement une copie de la carte d’identité ou le marketing.',
    },
    {
      otazka: 'Dois-je avoir un contrat de sous-traitance avec le logiciel dans lequel je gère mes locataires ?',
      odpoved: 'Si le fournisseur traite des données personnelles pour votre compte, oui. Un fournisseur sérieux vous le fournit sur demande — chez Housio, il est téléchargeable sur le site.',
    },
    {
      otazka: 'Et si le locataire demande l’effacement de ses données ?',
      odpoved: 'Le droit à l’effacement n’est pas absolu. Tant que le bail est en cours ou que courent les délais de conservation des pièces fiscales et d’éventuelles réclamations, vous n’êtes pas obligé d’effacer les données — mais vous devez répondre et expliquer pourquoi.',
    },
    {
      otazka: 'Puis-je photographier l’appartement avec les affaires du locataire et l’utiliser dans une annonce ?',
      odpoved: 'Les photos de l’appartement montrant les affaires personnelles, les photos ou les documents du locataire n’ont pas leur place dans une annonce. Convenez de la séance photo à l’avance et photographiez un appartement vide ou rangé, sans affaires personnelles.',
    },
  ],
  zdroje: ['règlement (UE) 2016/679 (RGPD)', 'loi n° 110/2019 Sb., sur le traitement des données personnelles'],
}

export default function GdprPronajimatel() {
  return (
    <>
      <Perex>
        Dès que vous notez le nom, le numéro d’identification personnel (rodné číslo) et le téléphone
        du locataire, vous traitez des données personnelles et vous en êtes le responsable. Cela ne
        signifie pas une semaine de paperasse — pour un appartement, il s’agit de quelques décisions
        à prendre une fois, puis à respecter.
      </Perex>

      <Shrnuti>
        <li>La location est une activité économique, l’exception pour usage personnel ne s’applique donc pas.</li>
        <li>Pour les données du bail, pas besoin de consentement — l’exécution du contrat et l’obligation légale suffisent.</li>
        <li>Pas de copie de la carte d’identité sans consentement, et la plupart du temps, vous n’en avez même pas besoin.</li>
        <li>Effacez les données des candidats non retenus dès que l’appartement est loué.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="spravce">Oui, vous aussi êtes responsable du traitement</H2>
      <P>
        Le RGPD ne s’applique pas aux activités strictement personnelles — mais la location d’un
        appartement est une activité économique, vous ne pouvez donc pas invoquer cette exception.
        Le responsable du traitement (správce) est celui qui détermine les finalités et les moyens du
        traitement. Pour un bail, c’est vous : vous décidez ce que vous savez du locataire et pourquoi.
      </P>
      <P>
        L’étendue des obligations est toutefois proportionnée à ce que vous traitez. Le bailleur d’un
        seul appartement n’a besoin ni d’un délégué à la protection des données ni d’un registre des
        activités de traitement comme celui que tient une banque. Il doit savoir
        <strong> ce qu’</strong>il détient, <strong>pourquoi</strong> il le détient et <strong>combien de temps</strong> il le gardera.
      </P>

      <H2 id="zaklad">Sur quelle base vous traitez les données</H2>
      <Tabulka
        hlavicka={['Quoi', 'Base juridique', 'Consentement nécessaire ?']}
        radky={[
          ['Nom, date de naissance, adresse dans le bail', 'exécution du contrat', 'non'],
          ['Numéro de compte et historique des paiements', 'exécution du contrat', 'non'],
          ['Pièces fiscales et reçus de paiement', 'obligation légale', 'non'],
          ['Justificatif de revenus avant signature', 'mesures précontractuelles', 'non'],
          ['Copie de la carte d’identité', 'consentement (sinon interdite par la loi)', 'oui'],
          ['Envoi d’offres et de nouveautés', 'consentement', 'oui'],
        ]}
      />
      <P>
        Comme vous traitez la plupart des données sur la base du contrat et de la loi, <strong>ne
        demandez pas du tout de consentement au locataire</strong>. Cela paraîtrait aimable, mais
        en réalité vous vous compliqueriez la vie — un consentement peut être retiré à tout moment,
        et vous ne pourriez alors même plus gérer le bail que vous avez signé.
      </P>

      <H2 id="co">Ce que vous pouvez collecter, et ce qui est de trop</H2>
      <H3>Ce dont vous avez besoin</H3>
      <Seznam>
        <Polozka>Nom et prénom, date de naissance, adresse de résidence permanente — pour le bail.</Polozka>
        <Polozka>Téléphone et e-mail — pour communiquer et remettre les documents.</Polozka>
        <Polozka>Numéro de compte — pour rapprocher les paiements et restituer le <OdkazHeslo slug="jistota">dépôt de garantie</OdkazHeslo>.</Polozka>
        <Polozka>Nombre d’occupants — pour les provisions et la <OdkazHeslo slug="rozuctovani">répartition des charges</OdkazHeslo>.</Polozka>
      </Seznam>
      <H3>Ce dont vous n’avez pas besoin</H3>
      <Seznam>
        <Polozka>Le numéro d’identification personnel (rodné číslo), sauf si une réglementation précise l’exige. Il n’a pas sa place dans un bail.</Polozka>
        <Polozka>Une copie de la carte d’identité, un dossier médical ou un extrait de casier judiciaire.</Polozka>
        <Polozka>Des données sur la santé, la religion ou les opinions politiques — ce sont des catégories particulières de données soumises à un régime plus strict.</Polozka>
        <Polozka>Des photos de l’appartement montrant les affaires personnelles du locataire.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Une caméra filmant les parties communes ou la porte de l’appartement est un chapitre à part.
          Si elle filme un espace où des personnes circulent, il s’agit d’un traitement de données
          personnelles à part entière — avec panneau d’information et appréciation de la question de
          savoir si c’est seulement proportionné.
        </p>
      </Ramecek>

      <H2 id="jak-dlouho">Combien de temps conserver quoi</H2>
      <Tabulka
        hlavicka={['Document', 'Durée', 'Pourquoi']}
        radky={[
          ['Bail et avenants', 'pendant le bail, puis pendant les délais de prescription', 'éventuelles réclamations liées au bail'],
          ['Régularisation des charges et justificatifs', 'plusieurs années après le règlement', 'contestations et litiges'],
          ['Pièces fiscales', 'selon la réglementation fiscale, 10 ans pour la TVA', 'obligation légale'],
          ['État des lieux et photos', 'jusqu’au règlement du dépôt, de préférence plus', 'preuve des dommages'],
          ['Dossiers des candidats non retenus', 'effacer une fois l’appartement loué', 'aucune autre raison de les garder'],
        ]}
      />
      <P>
        La dernière ligne est celle qu’on oublie le plus souvent. Un dossier contenant dix CV et
        justificatifs de revenus issus de l’annonce de l’an dernier est un risque inutile.
      </P>

      <H2 id="prava">Les droits du locataire et comment y répondre</H2>
      <Seznam>
        <Polozka><strong>Accès aux données</strong> — sur demande, vous lui dites ce que vous détenez sur lui et pourquoi.</Polozka>
        <Polozka><strong>Rectification</strong> d’une donnée inexacte.</Polozka>
        <Polozka><strong>Effacement</strong> — mais seulement si vous n’avez pas d’autre raison de conserver les données. Tant que le bail est en cours ou que courent les délais des pièces fiscales, vous n’êtes pas obligé d’effacer.</Polozka>
        <Polozka><strong>Opposition</strong> à un traitement fondé sur l’intérêt légitime.</Polozka>
      </Seznam>
      <P>
        Il faut répondre à la demande sans retard injustifié, et au plus tard dans un délai d’un mois.
        La réponse peut aussi être l’explication des raisons pour lesquelles l’effacement n’est pas
        possible pour l’instant — mais le silence, non.
      </P>

      <H2 id="prakticky">Ce qu’il faut faire concrètement</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Rédigez une notice d’information d’une page</strong> et joignez-la au bail : qui est
          le responsable du traitement, quelles données, pourquoi, pour combien de temps, à qui vous les
          transmettez et quels sont les droits du locataire.
        </Polozka>
        <Polozka>
          <strong>Faites le point sur ce que vous détenez réellement.</strong> E-mail, téléphone,
          tiroir, cloud. Ce qui n’a pas de raison d’être, effacez-le.
        </Polozka>
        <Polozka>
          <strong>Identifiez à qui vous transmettez les données.</strong> Gestionnaire de l’immeuble,
          comptable, logiciel — avec chaque personne qui traite des données pour votre compte, vous
          devriez avoir un <OdkazHeslo slug="svj">contrat de sous-traitance</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>N’utilisez pas de stockage public sans mot de passe pour vos baux</strong> et
          n’envoyez pas de scans de pièces d’identité par des canaux non vérifiés.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio propose son contrat de sous-traitance en téléchargement et, sur la page consacrée à
          la sécurité, liste tous ses sous-traitants et ce qui tourne où. Quand un locataire demande
          un récapitulatif de ses données, vous l’obtenez par l’export du bien ; quand un compte doit
          être supprimé, c’est possible même sans connexion, via une demande publique.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5 octobre 2026" zdroje={META.zdroje} />
    </>
  )
}
