import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vyuctovani-sluzeb',
  nadpis: 'Décompte des charges en Tchéquie : délais, justificatifs et pénalité de 50 CZK par jour',
  perex: 'Quand le décompte doit être remis, ce qu’il doit contenir, combien de temps le locataire a pour contester et ce qu’il vous en coûte si vous êtes en retard. Selon la loi n° 67/2013 Sb., avec un exemple chiffré.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 9,
  sekce: [
    { id: 'co', nadpis: 'Ce qui fait l’objet du décompte et ce qui n’en fait pas partie' },
    { id: 'lhuty', nadpis: 'Les quatre délais à connaître' },
    { id: 'jak', nadpis: 'Établir le décompte étape par étape' },
    { id: 'obsah', nadpis: 'Ce que doit contenir le décompte' },
    { id: 'namitky', nadpis: 'Contestations et consultation des justificatifs' },
    { id: 'pokuta', nadpis: 'Une pénalité de 50 CZK par jour' },
    { id: 'zalohy', nadpis: 'Modifier les provisions pour l’année suivante' },
  ],
  faq: [
    {
      otazka: 'Que se passe-t-il si je ne parviens pas à faire le décompte dans les quatre mois ?',
      odpoved: 'L’obligation ne disparaît pas — vous devez faire le décompte même en retard. Mais le locataire a droit à une pénalité de 50 CZK par jour de retard entamé, sauf si vous avez convenu d’un autre montant dans le bail. Il peut la compenser avec le solde qu’il vous doit.',
    },
    {
      otazka: 'Dois-je montrer au locataire les factures des fournisseurs ?',
      odpoved: 'Oui, s’il le demande par écrit dans les 30 jours suivant la remise du décompte. Vous devez justifier le coût de chaque service, le mode de répartition et la fixation des provisions, et permettre d’en faire des copies. Vous avez 30 jours pour répondre à la demande.',
    },
    {
      otazka: 'Que faire si le locataire ne paie pas le solde dû ?',
      odpoved: 'Le solde est exigible dans le délai fixé dans le décompte, au plus tard quatre mois après sa remise. Ensuite, c’est une dette comme une autre — vous pouvez la compenser avec le dépôt de garantie et la recouvrer. Une dette sur les charges est en outre prise en compte pour apprécier si le locataire manque gravement à ses obligations.',
    },
    {
      otazka: 'Puis-je augmenter les provisions sans l’accord du locataire ?',
      odpoved: 'Oui, en cas de changement du prix d’un service, de la consommation ou du nombre d’occupants. Vous devez notifier la modification par écrit et la motiver — typiquement par le dernier décompte. Aucun avenant n’est nécessaire si le bail permet de fixer les provisions.',
    },
    {
      otazka: 'Peut-on convenir d’un forfait au lieu d’un décompte ?',
      odpoved: 'La loi admet un paiement forfaitaire pour les services, mais uniquement par accord écrit et avec des restrictions — notamment pour le chauffage et l’eau chaude, qui doivent en règle générale être répartis selon les compteurs. Avant d’opter pour un forfait, faites vérifier les conditions ; un forfait mal convenu ne vous dispense pas de l’obligation de faire le décompte.',
    },
  ],
  zdroje: ['loi n° 67/2013 Sb., § 6 à § 13'],
}

export default function VyuctovaniSluzeb() {
  return (
    <>
      <Perex>
        Le décompte des charges (vyúčtování služeb) obéit à des délais fixes, et leur non-respect expose à une pénalité pour chaque jour de retard.
        Les règles figurent dans la <Zakon>loi n° 67/2013 Sb.</Zakon> Les litiges sur le décompte sont parmi
        les plus fréquents entre bailleur et locataire — et presque toujours, c’est parce que
        les justificatifs manquent ou qu’un délai n’a pas été tenu.
      </Perex>

      <Shrnuti>
        <li>Vous devez remettre le décompte dans les 4 mois suivant la fin de la période de décompte.</li>
        <li>Le locataire a 30 jours pour contester et pour demander les justificatifs ; vous avez 30 jours pour répondre à l’un comme à l’autre.</li>
        <li>Le trop-perçu comme le solde dû se règlent dans les 4 mois suivant la remise du décompte.</li>
        <li>Le retard ouvre droit à 50 CZK par jour entamé.</li>
        <li>Le loyer ne fait pas l’objet d’un décompte — seules les provisions pour charges.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">Ce qui fait l’objet du décompte et ce qui n’en fait pas partie</H2>
      <P>
        Par services, on entend les prestations liées à l’usage de l’appartement — fourniture de chauffage et d’eau chaude, eau
        froide, évacuation des eaux usées, éclairage et nettoyage des parties communes, enlèvement des déchets, fonctionnement
        de l’ascenseur, cheminées, et éventuellement d’autres dont vous convenez.
      </P>
      <Tabulka
        hlavicka={['Fait l’objet du décompte', 'Ne fait pas l’objet du décompte']}
        radky={[
          ['Provisions pour le chauffage et l’eau chaude', 'Le loyer — c’est un montant fixe'],
          ['Provisions pour l’eau froide et l’assainissement', 'Le dépôt de garantie (jistota) — il est restitué séparément'],
          ['Nettoyage, ascenseur, éclairage des parties communes', 'L’énergie souscrite directement au nom du locataire'],
          ['Enlèvement des déchets', 'Le fonds de travaux, s’il s’agit de votre charge de propriétaire'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Ce qui n’est pas convenu comme service dans le bail ne peut pas être facturé au locataire, même dans le décompte.
          C’est pourquoi la liste des services doit figurer directement dans le <OdkazClanek slug="najemni-smlouva">bail</OdkazClanek>,
          et non seulement dans le décompte.
        </p>
      </Ramecek>

      <H2 id="lhuty">Les quatre délais à connaître</H2>
      <Tabulka
        hlavicka={['Délai', 'Ce qui doit être fait', 'Point de départ']}
        radky={[
          ['4 mois', 'remettre le décompte au locataire', 'la fin de la période de décompte'],
          ['30 jours', 'le locataire peut demander les justificatifs et contester', 'la remise du décompte'],
          ['30 jours', 'vous devez fournir les justificatifs et traiter les contestations', 'la réception de la demande ou des contestations'],
          ['4 mois', 'régler le trop-perçu ou le solde dû', 'la remise du décompte'],
        ]}
      />
      <P>
        Si la période de décompte est l’année civile, cela signifie que le décompte de 2026 doit parvenir
        au locataire au plus tard <strong>fin avril 2027</strong> et que l’argent doit être réglé
        au plus tard fin août 2027.
      </P>
      <Ramecek druh="pozor">
        <p>
          Le délai court à partir de la <strong>remise</strong>, pas de l’envoi. Envoyez le décompte de façon à pouvoir
          prouver la remise — en recommandé, par boîte de données (datová schránka) ou contre signature. Si le locataire
          affirme n’avoir rien reçu, la charge de la preuve pèse sur celui qui devait remettre le document.
        </p>
      </Ramecek>

      <H2 id="jak">Établir le décompte étape par étape</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Rassemblez les factures</strong> des fournisseurs pour toute la période et le décompte de la copropriété
          (společenství vlastníků) ou de la coopérative, si l’appartement se trouve dans un tel immeuble.
        </Polozka>
        <Polozka>
          <strong>Répartissez les coûts.</strong> Ce qui est mesuré se répartit selon les compteurs. Ce qui ne l’est pas,
          selon la clé convenue — le plus souvent le nombre d’occupants ou la surface. Pour le chauffage et l’eau chaude
          produite collectivement, la loi a ses propres règles sur la proportion entre part fixe et part liée à la consommation.
        </Polozka>
        <Polozka>
          <strong>Déduisez les provisions payées</strong> pour la période. Attention : celles que le locataire a
          <em> réellement payées</em>, pas celles qu’il aurait dû payer.
        </Polozka>
        <Polozka>
          <strong>Chiffrez le trop-perçu ou le solde dû</strong> et indiquez quand et comment il sera réglé.
        </Polozka>
        <Polozka>
          <strong>Remettez-le de façon prouvable</strong> et notez la date de remise — c’est d’elle que partent
          tous les délais suivants.
        </Polozka>
      </Seznam>

      <H2 id="obsah">Ce que doit contenir le décompte</H2>
      <Seznam>
        <Polozka>l’identification de l’appartement, du locataire et de la période de décompte,</Polozka>
        <Polozka>pour chaque service, le montant réel du coût et son mode de répartition,</Polozka>
        <Polozka>la consommation relevée sur les compteurs là où la répartition se fait selon eux,</Polozka>
        <Polozka>le total des provisions payées par le locataire pour la période,</Polozka>
        <Polozka>le trop-perçu ou le solde dû qui en résulte,</Polozka>
        <Polozka>la date et le mode de règlement.</Polozka>
      </Seznam>
      <P>
        Un montant global « charges 55 600 CZK » n’est pas un décompte. On doit voir combien a coûté le chauffage,
        combien l’eau et selon quoi cela a été réparti.
      </P>

      <Ramecek druh="priklad">
        <p>
          Provisions de 4 000 CZK par mois, soit 48 000 CZK par an. Coûts réels de 55 600 CZK :
          chauffage 31 000, eau froide 9 800, eau chaude 8 300, parties communes et déchets 6 500.
        </p>
        <p>
          Le solde dû est de <strong>7 600 CZK</strong>. Vous remettez le décompte le 20 avril, le règlement doit donc intervenir
          au plus tard le 20 août. C’est aussi le signal qu’il faut relever la provision à environ
          <strong> 4 650 CZK</strong>, pour que cela ne se reproduise pas l’année suivante.
        </p>
      </Ramecek>

      <H2 id="namitky">Contestations et consultation des justificatifs</H2>
      <P>
        Dans les 30 jours suivant la remise du décompte, le locataire peut vous demander par écrit de justifier les coûts
        de chaque service, leur mode de répartition, le mode de fixation des provisions et l’établissement
        du décompte — et de lui permettre de faire des copies des justificatifs. Vous devez satisfaire cette demande
        dans les 30 jours suivant sa réception.
      </P>
      <P>
        Le locataire présente également ses contestations sur la méthode et le contenu du décompte dans les 30 jours suivant la remise
        du décompte, ou suivant la communication des justificatifs. <strong>S’il ne conteste pas dans ce délai, il est réputé
        accepter le décompte.</strong> Vous devez traiter les contestations présentées à temps dans les 30 jours.
      </P>

      <H2 id="pokuta">Une pénalité de 50 CZK par jour</H2>
      <P>
        Si vous ne remplissez pas une obligation légale — typiquement, vous ne remettez pas le décompte à temps ou ne fournissez pas
        les justificatifs — l’autre partie a droit à une pénalité de <strong>50 CZK par jour de retard
        entamé</strong>, sauf si vous avez convenu d’un autre montant dans le bail.
      </P>
      <Ramecek druh="priklad">
        <p>
          Le décompte devait être remis le 30 avril, vous l’avez envoyé le 31 juillet. Cela fait 92 jours
          de retard, soit <strong>4 600 CZK</strong>. Le locataire peut les compenser avec le solde dû de
          7 600 CZK — il ne vous paiera donc que 3 000 CZK.
        </p>
      </Ramecek>
      <P>
        La pénalité joue dans les deux sens : le locataire la paie tout autant s’il ne signale pas un changement du nombre d’occupants
        ou ne fournit pas ce qu’il doit.
      </P>

      <H2 id="zalohy">Modifier les provisions pour l’année suivante</H2>
      <P>
        Le décompte est le meilleur moment pour ajuster les provisions à la réalité. Vous pouvez modifier les provisions en cas de changement du prix
        d’un service, de la consommation ou du nombre d’occupants. Notifiez la modification par écrit et motivez-la — une référence
        au dernier décompte suffit. Inscrivez le nouveau montant
        dans la <OdkazClanek slug="evidencni-list">fiche de loyer (evidenční list)</OdkazClanek>, si le bail y
        renvoie ; vous n’avez alors pas besoin d’avenant. Comment calculer la nouvelle provision, c’est expliqué dans l’article
        sur les <OdkazClanek slug="zalohy-na-sluzby">provisions pour charges</OdkazClanek>.
      </P>
      <P>
        Le loyer est une autre affaire et se modifie selon sa propre procédure — voir
        l’article <OdkazClanek slug="zvyseni-najmu">sur l’augmentation du loyer</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio enregistre pour chaque appartement les provisions et les paiements réellement reçus mois par mois : les éléments
          du décompte se constituent au fil de l’eau, au lieu d’un après-midi d’avril. L’écart entre l’échéancier
          et ce qui a été payé apparaît pour chaque mois, et si la provision est durablement insuffisante, vous le remarquez
          avant la fin de l’année.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          Vous ne voulez pas calculer à la main ? Utilisez le <OdkazKalkulacka slug="vyuctovani-sluzeb">calculateur de décompte des charges</OdkazKalkulacka> —
          il calcule directement dans votre navigateur, rien n’est envoyé nulle part.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1er octobre 2026" zdroje={META.zdroje} />
    </>
  )
}
