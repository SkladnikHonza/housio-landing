import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'prehled-v-pronajmech',
  nadpis: 'Gérer plusieurs locations en Tchéquie : garder la vue d’ensemble quand les appartements s’ajoutent',
  perex: 'Pour un appartement, la mémoire suffit ; pour trois, plus du tout. Ce qu’il faut garder sous contrôle, où l’on perd le plus souvent le fil, quel système minimal fonctionne même dans Excel et quand Excel ne suffit plus.',
  tema: 'provoz',
  datum: '2026-10-08',
  minut: 9,
  sekce: [
    { id: 'co-hlidat', nadpis: 'Quatre choses à garder sous contrôle' },
    { id: 'kde-se-ztrati', nadpis: 'Où l’on perd le plus souvent le fil' },
    { id: 'minimum', nadpis: 'Un système minimal qui fonctionne même dans Excel' },
    { id: 'kdy-nestaci', nadpis: 'Quand Excel ne suffit plus' },
    { id: 'housio', nadpis: 'Comment Housio s’en charge' },
    { id: 'nedela', nadpis: 'Ce que Housio ne fait pas' },
  ],
  faq: [
    {
      otazka: 'À partir de combien d’appartements une application vaut-elle la peine ?',
      odpoved: 'Le point de bascule se situe généralement entre le troisième et le cinquième appartement — c’est là que la mémoire ne suffit plus et que les erreurs de délais commencent. Pour un appartement, une application relève plutôt du confort que de la nécessité ; pour dix, Excel est un risque. Mais cela dépend aussi de si vous louez seul ou avec quelqu’un.',
    },
    {
      otazka: 'Qu’oublie-t-on le plus souvent ?',
      odpoved: 'La fin d’un bail à durée déterminée et la validité du contrôle du gaz. Les deux ont des conséquences qui s’étendent sur trois mois à un an, et dans les deux cas, on s’en rend compte quand il est trop tard. Vient ensuite le délai de remise de la régularisation des charges (vyúčtování služeb) — son dépassement ouvre droit à une pénalité de cinquante couronnes par jour.',
    },
    {
      otazka: 'Suffit-il de tenir ses comptes dans Excel ?',
      odpoved: 'Pour un ou deux appartements, oui, si vous avez un seul fichier et un seul dossier pour les justificatifs. Le problème apparaît avec plusieurs appartements, plusieurs années et surtout dès que plusieurs personnes y travaillent — les versions se multiplient et personne ne sait quel fichier fait foi.',
    },
    {
      otazka: 'Housio est-il gratuit ?',
      odpoved: 'Un bien avec un locataire est gratuit, sans limite de durée et sans carte bancaire, baux, assurances et dépenses compris. Pour davantage de biens, il existe des formules payantes : Basic couvre jusqu’à 15 biens, Pro jusqu’à 25. Les tarifs actuels sont dans la grille tarifaire sur le site.',
    },
    {
      otazka: 'Pourrai-je récupérer mes données si je quitte Housio ?',
      odpoved: 'Oui, vous exportez tout le portefeuille ou un bien individuel vers Excel — paiements, dépenses, baux, locataires, assurances et contrôles techniques, chacun dans sa propre feuille. Aucun préavis pour récupérer vos données.',
    },
  ],
  zdroje: ['Expérience propre de l’exploitation de Housio et de la location ; les délais légaux mentionnés dans le texte renvoient aux articles correspondants du guide.'],
}

export default function PrehledVPronajmech() {
  return (
    <>
      <Perex>
        Louer un appartement, c’est un passe-temps. Trois appartements, c’est un travail à temps partiel, et dix, une
        petite entreprise. Personne n’annonce le passage d’un stade à l’autre — on s’en aperçoit seulement quand
        quelque chose vous échappe.
      </Perex>

      <Shrnuti>
        <li>Il faut surveiller les délais, l’argent, les justificatifs et l’état de l’appartement.</li>
        <li>Ce qui coûte le plus cher, ce sont les délais oubliés, pas les loyers impayés.</li>
        <li>Un système minimal est possible même dans Excel — mais il doit être unique.</li>
        <li>Excel cède face à plusieurs années, plusieurs appartements et plusieurs personnes.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-hlidat">Quatre choses à garder sous contrôle</H2>
      <P>
        Quel que soit l’outil, il s’agit toujours de la même chose. Quand l’un des quatre piliers manque, on s’en aperçoit
        toujours au mauvais moment.
      </P>
      <Tabulka
        hlavicka={['Quoi', 'Concrètement', 'Ce qui arrive si vous ne surveillez pas']}
        radky={[
          ['Délais', 'fin du bail, contrôles techniques, assurance, régularisation des charges', 'délais dépassés, pénalités, bail reconduit'],
          ['Argent', 'loyer exigible, ce qui est arrivé, dépenses avec justificatifs', 'vous ne savez pas si l’appartement est rentable, et vous payez trop d’impôt'],
          ['Justificatifs', 'bail, état des lieux, factures, rapports de contrôle', 'en cas de litige comme de contrôle, vous vous retrouvez les mains vides'],
          ['État de l’appartement', 'photos à la remise, relevés des compteurs', 'vous ne pouvez pas distinguer l’usure d’un dégât'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Le poste le plus coûteux de ce tableau n’est pas l’argent, ce sont les délais. Un loyer impayé peut être
          recouvré ; un délai de notification manqué pour un bail à durée déterminée signifie que le bail continue
          et que vous attendez encore des mois.
        </p>
      </Ramecek>

      <H2 id="kde-se-ztrati">Où l’on perd le plus souvent le fil</H2>
      <Seznam>
        <Polozka>
          <strong>Dans la tête.</strong> Pour un appartement, cela fonctionne très bien. L’erreur arrive au moment où
          un deuxième s’ajoute — parce que le cerveau retient <em>une</em> date de fin de bail, pas deux.
        </Polozka>
        <Polozka>
          <strong>Dans les e-mails.</strong> Le bail est en pièce jointe quelque part en 2023, l’état des lieux
          a été envoyé par le locataire via WhatsApp et la facture de réparation traîne dans les photos. Rien de tout cela ne se
          retrouve quand vous en avez besoin dans l’heure.
        </Polozka>
        <Polozka>
          <strong>Dans les versions d’Excel.</strong> Le classique nommé <em>apparts_2026_final_corrige_v3.xlsx</em>.
          Tant que vous travaillez seul et sur un seul ordinateur, ça passe. Dès qu’un associé ou
          un comptable s’en mêle, personne ne sait quel fichier fait foi.
        </Polozka>
        <Polozka>
          <strong>D’une année à l’autre.</strong> Le tableau de cette année, vous l’avez ; celui de l’an dernier, quelque part ; celui d’avant, introuvable.
          Or c’est précisément lors de la vente d’un appartement ou d’un contrôle fiscal que vous avez besoin de remonter plusieurs années
          en arrière.
        </Polozka>
      </Seznam>

      <H2 id="minimum">Un système minimal qui fonctionne même dans Excel</H2>
      <P>
        Avant de choisir un outil, clarifiez votre système. Celui-ci fonctionne et se met en place en une heure
        avec n’importe quoi :
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Un seul endroit, pas cinq.</strong> Un fichier et un dossier pour les justificatifs, classé
          par bien. Pas par année, pas par type — par appartement. Les questions que l’on vous pose portent
          toujours sur un appartement précis.
        </Polozka>
        <Polozka>
          <strong>Loyer et provisions séparés.</strong> Pas un montant unique. Les provisions pour charges ne sont pas
          votre revenu, vous ne faites que les encaisser et, en fin d’année, procéder à leur
          <OdkazClanek slug="vyuctovani-sluzeb"> régularisation</OdkazClanek>. Fusionnées, elles ne peuvent être
          ni régularisées ni correctement imposées.
        </Polozka>
        <Polozka>
          <strong>Un justificatif pour chaque dépense.</strong> La photo de la facture tout de suite, pas le soir. Sans justificatif,
          vous ne pouvez pas déduire la dépense fiscalement ni la défendre lors d’un contrôle.
        </Polozka>
        <Polozka>
          <strong>Une liste de délais avec des dates, pas des impressions.</strong> La fin de chaque bail, la validité
          de chaque <OdkazClanek slug="povinne-revize">contrôle technique</OdkazClanek> et de chaque assurance. Et réglez le rappel
          trois mois à l’avance — pour le congé, le délai est de trois mois, et une alerte plus tardive ne sert
          à rien.
        </Polozka>
        <Polozka>
          <strong>Des photos à chaque remise.</strong> À l’entrée comme à la sortie, avec les relevés
          des compteurs. C’est l’assurance la moins chère que vous ayez dans la location, et elle est décisive en cas de litige
          sur le <OdkazClanek slug="jistota-kauce">dépôt de garantie</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Si vous avez cela, vous êtes plus avancé que la plupart des bailleurs — quel que soit l’outil que vous utilisez.
      </P>

      <H2 id="kdy-nestaci">Quand Excel ne suffit plus</H2>
      <P>
        Excel est un bon point de départ, et quiconque affirme le contraire vous ment. Il cesse de suffire à des moments
        précis, pas « en général » :
      </P>
      <Tabulka
        hlavicka={['Situation', 'Pourquoi Excel ne tient pas']}
        radky={[
          ['Plus de cinq appartements', 'le tableau devient illisible et on y cherche plus longtemps qu’on n’y saisit'],
          ['Plusieurs personnes y travaillent', 'versions multiples des fichiers ; personne ne sait ce qui fait foi'],
          ['Vous voulez les justificatifs avec les données', 'Excel ne stocke pas les fichiers, ils restent dans un dossier à côté'],
          ['Vous devez surveiller des délais', 'le tableau ne vous rappelle rien de lui-même'],
          ['Vous voulez émettre une attestation ou une facture', 'elle se rédige à la main et chaque fois, une erreur est possible'],
          ['Années antérieures', 'soit vous avez dix fichiers, soit un seul illisible'],
        ]}
      />
      <P>
        Si vous ne vous reconnaissez dans aucune ligne, restez sur Excel. Sérieusement. Changer d’outil sans raison, c’est
        juste du travail en plus.
      </P>

      <H2 id="housio">Comment Housio s’en charge</H2>
      <P>
        Housio est l’application que nous construisons autour de ce problème — voici ce qu’elle couvre de ces quatre
        piliers, et comment.
      </P>
      <Seznam>
        <Polozka>
          <strong>Tout est rattaché à l’appartement, pas au type de donnée.</strong> Chaque bien a une fiche
          avec des onglets : locataires, baux, paiements, dépenses, énergies, assurances, contrôles techniques, documents.
          À la question « combien m’a coûté l’an dernier l’appartement de Michálkovice ? », on répond depuis un seul endroit.
        </Polozka>
        <Polozka>
          <strong>Les délais sont visibles d’eux-mêmes.</strong> Les baux qui arrivent à échéance et les contrôles techniques expirés ou
          imminents s’affichent dans la vue d’ensemble, sans que vous ayez à cliquer dessus.
        </Polozka>
        <Polozka>
          <strong>Loyer et provisions séparés dès le départ.</strong> Le montant exigible découle du bail,
          et on enregistre en regard ce qui est réellement arrivé. L’écart se voit au premier coup d’œil.
        </Polozka>
        <Polozka>
          <strong>Les documents s’impriment à partir des données que vous avez déjà.</strong> Quittance de loyer,
          facture, régularisation annuelle des charges, reçu de versement
          et de restitution du <OdkazClanek slug="jistota-kauce">dépôt de garantie</OdkazClanek> avec le détail des retenues
          et des intérêts. Rien n’est ressaisi, donc un document ne peut pas dire autre chose que
          vos données.
        </Polozka>
        <Polozka>
          <strong>Export vers Excel à tout moment.</strong> Tout le portefeuille ou un seul bien,
          par feuilles. Pour le comptable, pour un copropriétaire ou simplement parce que vous voulez avoir vos données.
        </Polozka>
        <Polozka>
          <strong>Accès pour le propriétaire et pour l’équipe.</strong> Le propriétaire d’un appartement qui vous l’a confié
          peut consulter lui-même l’occupation et le résultat — sans voir vos autres appartements.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Le scénario le plus fréquent qui pousse les gens à créer un compte Housio n’est pas « je veux une application
          moderne ». C’est celui-ci : en mars, ils sont devant leur déclaration d’impôts, avec les revenus sur le compte bancaire, les dépenses
          dans trois dossiers et une partie des factures en photos sur le téléphone — et ils se promettent que l’année prochaine,
          plus jamais ça.
        </p>
      </Ramecek>

      <H2 id="nedela">Ce que Housio ne fait pas</H2>
      <P>
        C’est la partie que la plupart des textes produits passent sous silence, alors qu’elle détermine si
        l’outil a du sens pour vous.
      </P>
      <Seznam>
        <Polozka>
          <strong>Il ne rapproche pas les paiements bancaires.</strong> Nous n’avons pas de connexion bancaire, les paiements se saisissent.
          Tant que nous ne l’aurons pas réellement, nous ne la promettrons pas.
        </Polozka>
        <Polozka>
          <strong>Il ne propose pas de modèles de bail.</strong> Un modèle qui n’a pas été vérifié par un avocat est devant le tribunal plutôt
          un risque qu’une aide. Housio enregistre les baux et travaille avec leurs chiffres, il ne remplace pas un juriste.
        </Polozka>
        <Polozka>
          <strong>Il ne gère pas les réservations.</strong> Pour la location de courte durée, il enregistre les séjours et peut
          importer l’occupation depuis le calendrier Airbnb ou Booking.com, mais ce n’est pas un système de réservation.
        </Polozka>
        <Polozka>
          <strong>Il ne prend pas les décisions à votre place.</strong> Savoir si une réparation est une
          <OdkazHeslo slug="technicke-zhodnoceni"> amélioration technique (technické zhodnocení)</OdkazHeslo>, s’il faut
          donner congé et quel taux d’intérêt appliquer au dépôt de garantie — cela reste votre affaire et celle de votre
          conseiller. Housio fournit les éléments.
        </Polozka>
        <Polozka>
          <strong>Ce n’est pas un logiciel de comptabilité.</strong> Il ne gère pas la TVA ni la comptabilité en partie double.
          Si vous louez des locaux non résidentiels en tant qu’assujetti à la TVA, il vous faut autre chose.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Un bien est gratuit pour toujours dans Housio, sans carte bancaire — assez pour savoir
          si cela vous convient avant d’y transférer tout votre portefeuille. Et sinon, vous exportez tout
          vers Excel et vous partez.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="8 octobre 2026" zdroje={META.zdroje} />
    </>
  )
}
