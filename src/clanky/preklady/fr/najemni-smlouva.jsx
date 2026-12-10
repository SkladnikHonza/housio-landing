import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'najemni-smlouva',
  nadpis: 'Bail d’habitation en Tchéquie : ce qu’il doit contenir (et ce que la loi interdit)',
  perex: 'Les mentions obligatoires, le plafond du dépôt de garantie et de la pénalité contractuelle, les clauses qui ne produisent aucun effet, et ce qu’il vaut la peine d’ajouter au bail. Avec une structure qui vous permet de vérifier un bail en dix minutes.',
  tema: 'smlouva',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 10,
  sekce: [
    { id: 'povinne', nadpis: 'Ce que le bail doit contenir' },
    { id: 'navic', nadpis: 'Ce que la loi n’exige pas, mais que vous voulez' },
    { id: 'jistota', nadpis: 'Dépôt de garantie et pénalité contractuelle : un plafond commun' },
    { id: 'nesmi', nadpis: 'Les clauses qui ne produisent aucun effet' },
    { id: 'doba', nadpis: 'Durée déterminée, indéterminée et reconduction automatique' },
    { id: 'predani', nadpis: 'Remise de l’appartement et compteurs' },
    { id: 'kontrola', nadpis: 'Liste de contrôle avant la signature' },
  ],
  faq: [
    {
      otazka: 'Le bail doit-il être écrit ?',
      odpoved: 'Oui, pour la location d’un appartement, la loi exige la forme écrite. Si le bail n’est pas écrit mais que le locataire occupe l’appartement de bonne foi depuis au moins trois ans, le bailleur ne peut pas invoquer la nullité pour défaut de forme. En pratique, avec un accord oral, c’est toujours celui qui n’a rien pour prouver ses dires qui perd.',
    },
    {
      otazka: 'Puis-je interdire au locataire de déclarer sa résidence permanente dans l’appartement ?',
      odpoved: 'Non. La résidence permanente (trvalý pobyt) est une donnée administrative, et une interdiction dans le bail n’a aucun effet. Déclarer sa résidence permanente ne confère aucun droit sur l’appartement, et à la fin du bail, l’adresse est modifiée indépendamment de ce que prévoit le contrat.',
    },
    {
      otazka: 'Puis-je limiter le nombre de personnes dans l’appartement ?',
      odpoved: 'Oui, vous pouvez convenir d’un nombre de personnes raisonnable au regard de la taille de l’appartement. Vous ne pouvez en revanche pas interdire au locataire d’accueillir un proche — il doit vous informer sans retard injustifié de l’arrivée d’un nouveau membre du foyer.',
    },
    {
      otazka: 'Que se passe-t-il si le locataire signe quelque chose que la loi interdit ?',
      odpoved: 'Une telle clause n’est pas prise en compte — la signature n’y change rien. Le reste du bail reste toutefois valable, donc une phrase défectueuse ne fait pas tomber tout le contrat.',
    },
    {
      otazka: 'Puis-je convenir dans le bail que le locataire paie les menues réparations ?',
      odpoved: 'L’entretien courant et les menues réparations (drobné opravy) sont à la charge du locataire en vertu de la loi, même sans clause. Ce qu’est une menue réparation et l’entretien courant est défini par le décret gouvernemental n° 308/2015 Sb. Depuis le 1er janvier 2026, de nouvelles limites s’appliquent : 1 500 CZK au maximum par menue réparation et 150 CZK par m² d’appartement au maximum par an. Dans le bail, renvoyez au décret « dans sa version en vigueur », pas à un montant fixe — pour les anciens baux qui mentionnent 1 000 CZK, il est discutable que ce montant ne continue pas de s’appliquer.',
    },
  ],
  zdroje: ['§ 2235 et suivants du Code civil', 'décret gouvernemental n° 308/2015 Sb., modifié par le décret n° 493/2025 Sb.'],
}

export default function NajemniSmlouva() {
  return (
    <>
      <Perex>
        Un bail d’habitation n’a pas besoin d’être compliqué. Il doit cependant comporter quelques éléments sans lesquels l’accord
        est difficile à prouver — et il ne doit pas contenir de clauses que la loi ignore purement et simplement, même si
        le locataire les signe.
      </Perex>

      <Shrnuti>
        <li>Le bail doit être écrit et indiquer clairement qui, quoi, pour combien et pour combien de temps.</li>
        <li>Le dépôt de garantie et la pénalité contractuelle réunis ne doivent pas dépasser trois mois de loyer.</li>
        <li>L’interdiction de la résidence permanente, la renonciation aux droits du locataire et les motifs de congé au-delà de la loi sont sans effet.</li>
        <li>Un bail à durée déterminée est reconduit automatiquement après trois mois de silence.</li>
        <li>L’état des lieux (předávací protokol) n’est pas obligatoire, mais c’est l’assurance la moins chère que vous ayez.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="povinne">Ce que le bail doit contenir</H2>
      <P>
        La location d’un appartement est régie par les <Zakon>§ 2235 et suivants du Code civil</Zakon>, et le bail doit être
        écrit. Le minimum indispensable :
      </P>
      <Seznam>
        <Polozka>
          <strong>Les parties.</strong> Nom, date de naissance et adresse des deux parties. Pour un bailleur personne
          morale, la raison sociale, le numéro d’identification (IČO) et le siège. En cas de copropriétaires multiples, tous, ou celui qui a reçu procuration.
        </Polozka>
        <Polozka>
          <strong>L’objet de la location.</strong> La désignation précise de l’appartement — numéro du lot, adresse, étage,
          agencement, surface habitable et ce qui en fait partie (cave, place de parking, box de cave, équipement).
        </Polozka>
        <Polozka>
          <strong>Le loyer.</strong> Un montant concret, ou au moins la manière de le déterminer. Indiquez le loyer
          et les provisions pour charges séparément — vous en avez besoin pour la régularisation comme pour les impôts.
        </Polozka>
        <Polozka>
          <strong>Les services et les provisions.</strong> Quels services vous fournissez, quelles sont les provisions et comment elles seront
          régularisées. Ce qui ne figure pas dans le bail, vous ne pourrez pas le facturer au locataire plus tard.
        </Polozka>
        <Polozka>
          <strong>La durée du bail.</strong> À durée déterminée avec une date précise, ou à durée indéterminée.
          Si le bail ne le précise pas, il est à durée indéterminée.
        </Polozka>
        <Polozka>
          <strong>L’échéance et le mode de paiement.</strong> À quel jour, sur quel compte et avec quel symbole variable
          (variabilní symbol, référence de paiement tchèque). Sans symbole variable, avec plusieurs appartements, il est difficile de savoir qui a payé quoi.
        </Polozka>
      </Seznam>

      <H2 id="navic">Ce que la loi n’exige pas, mais que vous voulez</H2>
      <Tabulka
        hlavicka={['Clause', 'Pourquoi c’est utile']}
        radky={[
          ['Nombre de personnes dans l’appartement', 'Il détermine les provisions pour l’eau et les déchets et vous permet de savoir qui habite l’appartement'],
          ['Relevé des compteurs à la remise', 'Sans lui, la première régularisation se fait au jugé'],
          ['Règles pour les animaux de compagnie', 'Interdire un animal n’est pas possible, mais vous pouvez convenir de conditions et du nettoyage'],
          ['Accord pour la sous-location', 'Sans cela, le locataire peut sous-louer une partie de l’appartement à votre insu, s’il y habite lui-même'],
          ['Contact en cas d’urgence', 'Évite des dégâts quand une colonne montante cède un dimanche soir'],
          ['Renvoi à la fiche de loyer', 'Permet de modifier les provisions sans avenant au bail'],
        ]}
      />
      <P>
        La dernière ligne est plus importante qu’il n’y paraît. Sans une phrase indiquant que le montant des provisions est fixé par la
        fiche de loyer (evidenční list), vous devez faire un avenant pour chaque modification des provisions. Je détaille cela
        dans l’article <OdkazClanek slug="evidencni-list">sur la fiche de loyer</OdkazClanek>.
      </P>

      <H2 id="jistota">Dépôt de garantie et pénalité contractuelle : un plafond commun</H2>
      <P>
        La loi autorise le dépôt de garantie (jistota, couramment appelé kauce), mais en limite le montant. Selon le <Zakon>§ 2254</Zakon>, le
        dépôt de garantie <em>additionné à la pénalité contractuelle</em> ne peut pas dépasser trois mois de loyer.
        La possibilité de convenir d’une pénalité contractuelle (smluvní pokuta) a été réintroduite dans la loi par une réforme entrée en vigueur le 1er juillet 2020 —
        précisément avec ce plafond commun.
      </P>
      <Ramecek druh="priklad">
        <p>
          Loyer de 20 000 CZK. Le dépôt de garantie et la pénalité contractuelle réunis ne doivent pas dépasser
          <strong> 60 000 CZK</strong>. Si vous prenez un dépôt de 50 000 CZK, il reste
          une marge de 10 000 CZK pour les pénalités contractuelles.
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>Le dépôt de garantie vous sert à couvrir les arriérés de loyer et de charges, ainsi que les dégâts allant au-delà de l’usure normale.</Polozka>
        <Polozka>À la fin du bail, vous le restituez — diminué de ce que le locataire vous doit à bon droit.</Polozka>
        <Polozka>Le locataire a droit, en vertu de la loi, aux intérêts sur le dépôt de garantie à compter de son versement, même si le bail n’en dit rien.</Polozka>
      </Seznam>
      <P>
        Pour savoir ce que vous pouvez retenir et quand vous devez restituer le dépôt, consultez
        l’article <OdkazClanek slug="jistota-kauce">sur le dépôt de garantie</OdkazClanek>.
      </P>

      <H2 id="nesmi">Les clauses qui ne produisent aucun effet</H2>
      <P>
        Le locataire ne peut pas renoncer à l’avance aux droits que la loi lui accorde. Une telle clause est sans effet,
        quelle que soit la signature. En pratique, il s’agit le plus souvent de :
      </P>
      <Seznam>
        <Polozka><strong>L’interdiction de déclarer sa résidence permanente dans l’appartement.</strong></Polozka>
        <Polozka><strong>L’interdiction d’accueillir un proche dans le foyer.</strong> Vous pouvez convenir d’un nombre raisonnable de personnes, pas interdire les proches.</Polozka>
        <Polozka><strong>La renonciation au remboursement des frais</strong> que le locataire a engagés pour des réparations nécessaires que vous n’avez pas faites, même après mise en demeure.</Polozka>
        <Polozka><strong>Des motifs de congé au-delà de la loi</strong> ou un préavis plus court que ce que la loi permet.</Polozka>
        <Polozka><strong>Des pénalités contractuelles au-delà du plafond commun</strong> avec le dépôt de garantie.</Polozka>
        <Polozka><strong>L’obligation pour le locataire de payer toutes les réparations</strong>, y compris celles qui incombent au bailleur en vertu de la loi.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Une clause sans effet ne fait pas tomber tout le bail — le reste reste valable. Le problème ne survient qu’au moment
          où vous comptez sur cette clause. Typiquement quand vous donnez congé pour un motif qui figure
          bien dans le bail, mais que la loi ne connaît pas.
        </p>
      </Ramecek>

      <H2 id="doba">Durée déterminée, indéterminée et reconduction automatique</H2>
      <H3>Bail à durée déterminée</H3>
      <P>
        Il prend fin à l’expiration de la durée. Attention à la reconduction automatique : si le locataire continue d’occuper l’appartement
        au moins trois mois après la date à laquelle le bail devait prendre fin et que vous ne l’invitez pas par écrit à quitter les lieux,
        le bail est reconduit pour la même durée — mais au maximum pour deux ans.
      </P>
      <H3>Bail à durée indéterminée</H3>
      <P>
        Le locataire peut donner congé sans motif, avec un préavis de trois mois. Vous, vous avez besoin d’un
        motif légal, et le congé doit comporter l’information sur le droit de former opposition devant le tribunal —
        sinon il est nul. Je détaille toute la procédure
        dans l’article <OdkazClanek slug="vypoved-z-najmu">sur le congé</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Un bail à durée déterminée ne protège pas contre un mauvais locataire — pendant la durée convenue,
          vous ne pouvez pas non plus y mettre fin comme bon vous semble. Son seul avantage, c’est qu’il finit un jour de lui-même.
        </p>
      </Ramecek>

      <H2 id="predani">Remise de l’appartement et compteurs</H2>
      <P>
        L’état des lieux n’est pas une obligation légale, mais c’est l’assurance la moins chère que vous ayez.
        Notez-y la date, les relevés de tous les compteurs, le nombre de clés remises, l’état de l’équipement, et joignez des photos.
        Sans lui, un an plus tard, il est difficile de prouver que la rayure sur la porte n’y était pas. Un guide détaillé
        se trouve dans l’article <OdkazClanek slug="predavaci-protokol">sur l’état des lieux</OdkazClanek>.
      </P>

      <H2 id="kontrola">Liste de contrôle avant la signature</H2>
      <Seznam>
        <Polozka>Le nom, la date de naissance et l’adresse des deux parties sont-ils corrects ?</Polozka>
        <Polozka>L’appartement est-il décrit de façon à ne pas pouvoir être confondu ?</Polozka>
        <Polozka>Le loyer est-il séparé des provisions pour charges ?</Polozka>
        <Polozka>Est-il indiqué quels services les provisions couvrent ?</Polozka>
        <Polozka>Est-il clair de quand à quand court le bail ?</Polozka>
        <Polozka>Le dépôt de garantie et la pénalité contractuelle ne dépassent-ils pas trois mois de loyer ?</Polozka>
        <Polozka>Le bail renvoie-t-il à la fiche de loyer et aux menues réparations ?</Polozka>
        <Polozka>Le bail a-t-il en annexe l’état des lieux et les relevés des compteurs ?</Polozka>
        <Polozka>Tous les copropriétaires et tous les locataires l’ont-ils signé ?</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Dans Housio, vous enregistrez les baux pour chaque bien et chaque locataire — date de signature, validité,
          dépôt de garantie et ventilation du loyer et des provisions. Le tableau de bord vous prévient à l’avance des baux qui arrivent à échéance, de sorte
          qu’un bail à durée déterminée ne soit pas reconduit automatiquement simplement parce qu’on l’a
          oublié. Vous téléversez le fichier du bail au même endroit, vous n’avez donc pas à le chercher dans vos e-mails.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 décembre 2026" zdroje={META.zdroje} />
    </>
  )
}
