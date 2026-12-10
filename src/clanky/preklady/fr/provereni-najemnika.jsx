import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'provereni-najemnika',
  nadpis: 'Vérifier un locataire en Tchéquie avant de signer — et ce que vous n’avez pas le droit de faire',
  perex: 'Ce que vous pouvez vérifier gratuitement, ce que vous pouvez demander comme justificatifs, pourquoi vous ne devez pas copier une carte d’identité sans accord et à quoi ressemble une vérification correcte qui ne fait pas fuir les bons candidats.',
  tema: 'smlouva',
  datum: '2026-10-05',
  upraveno: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'proc', nadpis: 'Pourquoi le faire, même si la personne vous semble sérieuse' },
    { id: 'zdarma', nadpis: 'Ce que vous vérifiez gratuitement en dix minutes' },
    { id: 'doklady', nadpis: 'Ce que vous pouvez demander comme justificatifs' },
    { id: 'obcanka', nadpis: 'Carte d’identité : la regarder oui, la copier sans accord non' },
    { id: 'gdpr', nadpis: 'Que faire des données des candidats non retenus' },
    { id: 'signaly', nadpis: 'Les signaux d’alerte lors de la visite' },
    { id: 'postup', nadpis: 'Une méthode qui ne fait pas fuir les candidats sérieux' },
  ],
  faq: [
    {
      otazka: 'Puis-je demander un justificatif de revenus au candidat ?',
      odpoved: 'Oui, justifier ses revenus est une demande légitime — vous devez savoir s’il peut payer le loyer. Vous ne pouvez toutefois pas l’exiger d’une personne avec qui vous avez déjà signé un bail, et vous ne devez pas conserver le justificatif plus longtemps que nécessaire.',
    },
    {
      otazka: 'Ai-je le droit de photocopier une carte d’identité ?',
      odpoved: 'Uniquement avec l’accord prouvable de son titulaire. La loi sur les cartes d’identité interdit la copie sans accord. Les intermédiaires immobiliers, par exemple, bénéficient d’une exception au titre des règles contre le blanchiment d’argent — un bailleur ordinaire, non.',
    },
    {
      otazka: 'Où savoir si un candidat fait l’objet d’une saisie (exekuce) ?',
      odpoved: 'Le registre des insolvabilités est public et gratuit. Le registre central des saisies est payant, et une recherche sur une personne coûte quelques couronnes. Mais les deux ne vous montrent que ce qui est déjà dans le système.',
    },
    {
      otazka: 'Puis-je refuser un candidat sans donner de raison ?',
      odpoved: 'Vous pouvez choisir votre locataire. Vous ne devez cependant pas refuser quelqu’un pour un motif interdit par la loi anti-discrimination — c’est-à-dire en raison de la race, de l’origine ethnique, du sexe, de l’âge, d’un handicap, de la religion ou de l’orientation sexuelle.',
    },
    {
      otazka: 'Vaut-il la peine d’exiger un garant ?',
      odpoved: 'Pour les jeunes candidats sans historique de revenus, c’est souvent plus raisonnable qu’un dépôt de garantie plus élevé, que la loi plafonne de toute façon à trois mois de loyer. L’engagement de caution doit être écrit et le garant doit savoir à quoi il s’engage.',
    },
  ],
  zdroje: ['loi n° 328/1999 Sb., sur les cartes d’identité', 'règlement général sur la protection des données (RGPD)', 'loi n° 198/2009 Sb., loi anti-discrimination'],
}

export default function ProvereniNajemnika() {
  return (
    <>
      <Perex>
        Le moyen le moins cher d’éviter un <OdkazClanek slug="neplatici-najemnik">locataire
        qui ne paie pas</OdkazClanek>, c’est de ne pas signer de bail avec lui. Vérifier un candidat
        n’a rien d’un travail de détective — l’essentiel se vérifie gratuitement en dix minutes. Il
        faut simplement savoir où se trouve la limite au-delà de laquelle le bailleur prudent devient
        celui qui enfreint la loi.
      </Perex>

      <Shrnuti>
        <li>Le registre des insolvabilités est public et gratuit, le registre des saisies coûte quelques couronnes.</li>
        <li>Demander un justificatif de revenus, oui ; copier une carte d’identité sans accord, non.</li>
        <li>Effacez les données des candidats non retenus dès que l’appartement est loué.</li>
        <li>Vous pouvez choisir, pas discriminer.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="proc">Pourquoi le faire, même si la personne vous semble sérieuse</H2>
      <P>
        Entre le premier impayé et l’évacuation du logement, il s’écoule des mois, même avec la nouvelle ordonnance d’évacuation (rozkaz k vyklizení). Pendant tout ce temps, vous payez le fonds de travaux,
        l’énergie et le crédit, alors que l’appartement est occupé par quelqu’un qui ne vous verse rien. Dix minutes
        passées sur les registres, c’est une assurance bon marché en comparaison.
      </P>
      <P>
        Autre point : la vérification protège aussi l’autre partie. Si le candidat sait d’avance qu’il
        aura du mal à payer le loyer et les charges d’énergie, il s’épargne un déménagement et vous une perte de revenus.
      </P>

      <H2 id="zdarma">Ce que vous vérifiez gratuitement en dix minutes</H2>
      <Tabulka
        hlavicka={['Où', 'Ce que vous apprenez', 'Combien ça coûte']}
        radky={[
          ['Registre des insolvabilités (insolvenční rejstřík, justice.cz)', 'Une procédure d’insolvabilité en cours ou terminée', 'gratuit'],
          ['Registre central des saisies (Centrální evidence exekucí)', 'Les saisies en cours contre la personne', 'quelques couronnes par recherche'],
          ['Cadastre (katastr nemovitostí)', 'Si le candidat possède bien le bien immobilier qu’il mentionne', 'gratuit (consultation)'],
          ['Registre du commerce (obchodní rejstřík)', 'Pour un entrepreneur : sa société, ses fonctions et ses comptes annuels', 'gratuit'],
          ['Moteur de recherche', 'Les informations publiques qu’il a lui-même publiées', 'gratuit'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Un registre vierge ne signifie pas que tout va bien — il ne montre que ce qui a déjà eu le
          temps d’entrer dans le système. Une dette envers un bailleur de l’an dernier ne figure dans aucun registre.
        </p>
      </Ramecek>

      <H2 id="doklady">Ce que vous pouvez demander comme justificatifs</H2>
      <Seznam>
        <Polozka><strong>Une attestation de revenus</strong> de l’employeur, ou la déclaration d’impôts pour un entrepreneur. Une demande légitime — vous devez savoir s’il peut payer le loyer.</Polozka>
        <Polozka><strong>Un relevé de compte</strong> montrant le salaire reçu. Le candidat peut noircir tout le reste ; seul le revenu régulier vous intéresse.</Polozka>
        <Polozka><strong>Une référence du bailleur précédent</strong> — ses coordonnées et l’accord pour que vous le contactiez.</Polozka>
        <Polozka><strong>Un garant</strong> pour les candidats sans historique de revenus, typiquement les étudiants.</Polozka>
      </Seznam>
      <P>
        Règle pratique pour le rapport revenus/loyer : le coût mensuel total du logement, y compris
        les <OdkazHeslo slug="zalohy-na-sluzby"> provisions pour charges (zálohy na služby)</OdkazHeslo>, ne devrait pas dépasser
        environ un tiers à quarante pour cent du revenu net du ménage. Ce n’est pas une règle légale,
        juste l’expérience — au-delà, une seule vague de dépenses imprévues suffit pour que le loyer passe au second plan.
      </P>

      <H2 id="obcanka">Carte d’identité : la regarder oui, la copier sans accord non</H2>
      <P>
        Pour le bail, vous avez besoin du nom, de la date de naissance et de l’adresse. Vous pouvez
        recopier ces données depuis le document et vérifier l’identité visuellement. <strong>En revanche, vous ne pouvez
        faire une copie ou une photo de la carte d’identité qu’avec l’accord prouvable de son titulaire</strong> — sinon, la loi sur les cartes d’identité
        l’interdit.
      </P>
      <P>
        L’exception vaut pour les entités soumises aux règles contre le blanchiment d’argent, par exemple les intermédiaires
        immobiliers. Un bailleur qui loue son propre appartement n’en fait pas partie.
      </P>
      <Ramecek druh="pozor">
        <p>
          Un accord « en cochant une case dans un e-mail » n’est pas un accord prouvable. Et même si vous
          l’aviez, vous ne pouvez conserver la copie que tant qu’elle vous sert à quelque chose — ce qui,
          après la signature du bail, n’est en général plus le cas.
        </p>
      </Ramecek>

      <H2 id="gdpr">Que faire des données des candidats non retenus</H2>
      <P>
        Dès que vous collectez des noms, des numéros de téléphone, des revenus et des références, vous traitez des données personnelles et vous
        en êtes le responsable du traitement. Pour le locataire retenu, la base légale est le bail. Pour les candidats non retenus, en revanche,
        vous n’avez aucune raison de garder leurs papiers.
      </P>
      <Seznam>
        <Polozka>Une fois l’appartement loué, <strong>effacez</strong> les CV, justificatifs de revenus et photos de pièces d’identité des candidats non retenus.</Polozka>
        <Polozka>Gardez tout au plus le nom et le contact, et seulement si le candidat vous a dit que vous pouviez le recontacter la prochaine fois.</Polozka>
        <Polozka>Ne partagez les données des candidats avec personne — pas même dans un groupe immobilier sur un réseau social.</Polozka>
      </Seznam>
      <P>
        J’entre dans le détail dans l’article <OdkazClanek slug="gdpr-pronajimatel">Le RGPD pour les bailleurs</OdkazClanek>.
      </P>

      <H2 id="signaly">Les signaux d’alerte lors de la visite</H2>
      <Seznam>
        <Polozka><strong>La précipitation.</strong> « Je dois emménager demain et je paie six mois d’avance en espèces » est un classique qui finit mal.</Polozka>
        <Polozka><strong>Le refus de tout justificatif</strong> sans explication. Justifier ses revenus n’est pas une insulte.</Polozka>
        <Polozka><strong>Des incohérences dans le récit</strong> — un emploi dans l’e-mail, un autre lors de la visite.</Polozka>
        <Polozka><strong>Une réponse évasive sur le nombre de personnes qui vivront dans l’appartement.</strong> Le nombre d’occupants influe sur les provisions comme sur l’usure.</Polozka>
        <Polozka><strong>L’insistance pour un bail sans état des lieux</strong> ou pour « faire les papiers plus tard ».</Polozka>
      </Seznam>
      <P>
        Aucun de ces signaux, pris isolément, ne signifie un problème. Deux ou plus ensemble méritent votre attention.
      </P>

      <H2 id="postup">Une méthode qui ne fait pas fuir les candidats sérieux</H2>
      <Seznam cislovany>
        <Polozka><strong>Indiquez dans l’annonce ce que vous demanderez.</strong> Ceux que cela dérange ne viendront pas — et tout le monde gagne du temps.</Polozka>
        <Polozka><strong>Lors de la visite, posez des questions pratiques</strong> : qui vivra dans l’appartement, à partir de quand, pour combien de temps, où il travaille.</Polozka>
        <Polozka><strong>Après la visite, consultez les registres</strong> pour le candidat avec qui vous voulez avancer. Pas pour tous — vous n’avez aucune raison de le faire.</Polozka>
        <Polozka><strong>Ne demandez les justificatifs qu’une fois votre décision prise.</strong> Ne collectez pas les documents de dix personnes.</Polozka>
        <Polozka><strong>Faites un <OdkazClanek slug="predavaci-protokol">état des lieux (předávací protokol)</OdkazClanek></strong> et rédigez le bail à l’aide de la <OdkazClanek slug="najemni-smlouva">liste de contrôle</OdkazClanek>.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Vous êtes libre de choisir votre locataire. Vous ne devez cependant refuser personne en raison de sa race, de son origine
          ethnique, de son sexe, de son âge, d’un handicap, de sa religion ou de son orientation sexuelle —
          c’est interdit par la loi anti-discrimination.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Dès que le locataire a signé, vous avez dans Housio au même endroit ses coordonnées, le bail, le dépôt de garantie
          et l’échéancier des paiements — et dès le premier mois, vous voyez s’il paie à temps. C’est justement ce contrôle
          régulier, et non la vérification avant signature, qui révèle un problème le plus tôt.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 décembre 2026" zdroje={META.zdroje} />
    </>
  )
}
