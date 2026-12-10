import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dodatek-ke-smlouve',
  nadpis: 'Avenant au bail en Tchéquie : quand il le faut et que mettre dedans',
  perex: 'Ce qui peut changer par simple notification, ce qui exige un avenant et ce qui reste impossible même avec la signature des deux parties. Avec un modèle et la liste des changements pour lesquels on oublie le plus souvent l’avenant.',
  tema: 'smlouva',
  datum: '2026-10-05',
  minut: 7,
  sekce: [
    { id: 'kdy', nadpis: 'Quand un avenant est nécessaire, et quand il ne l’est pas' },
    { id: 'co-patri', nadpis: 'Ce que doit contenir l’avenant' },
    { id: 'vzor', nadpis: 'À quoi ressemble un avenant' },
    { id: 'nejde', nadpis: 'Ce qu’un avenant ne peut pas changer, même signé' },
    { id: 'chyby', nadpis: 'Les erreurs les plus fréquentes' },
  ],
  faq: [
    {
      otazka: 'L’avenant doit-il être écrit ?',
      odpoved: 'Oui. Le bail d’habitation doit être conclu par écrit, et sa modification doit revêtir la même forme. Un accord oral sur un loyer plus élevé est très difficile à prouver devant un tribunal.',
    },
    {
      otazka: 'Ai-je besoin d’un avenant pour modifier les provisions pour charges ?',
      odpoved: 'Si le bail renvoie à la fiche de loyer (evidenční list) et permet de modifier les provisions par notification écrite, vous n’avez pas besoin d’avenant. Sans cette clause, si.',
    },
    {
      otazka: 'Comment prolonger un bail à durée déterminée ?',
      odpoved: 'Par un avenant indiquant la nouvelle date de fin, signé avant l’expiration de la durée initiale. Si la durée expire et que le locataire continue d’habiter le logement pendant trois mois sans que vous l’ayez invité à le libérer, le bail se renouvelle de lui-même — pour la même durée, mais deux ans au maximum.',
    },
    {
      otazka: 'Puis-je augmenter le loyer par un avenant ?',
      odpoved: 'D’un commun accord, oui, et c’est la voie la plus rapide. Si le locataire n’est pas d’accord, l’avenant n’existe pas et il reste la procédure légale, avec une proposition, un délai de deux mois et un plafond de vingt pour cent sur trois ans.',
    },
    {
      otazka: 'Combien d’avenants un bail peut-il avoir ?',
      odpoved: 'Autant qu’il en faut, mais après le troisième, mieux vaut envisager un nouveau bail. Des avenants numérotés qui se réécrivent les uns les autres sont une source fréquente de litiges sur ce qui s’applique vraiment.',
    },
  ],
  zdroje: ['§ 2235 et suivants du Code civil', '§ 564 du Code civil'],
}

export default function DodatekKeSmlouve() {
  return (
    <>
      <Perex>
        L’avenant (dodatek) est le moyen le plus simple de modifier un bail signé — et en même temps
        ce qu’on oublie le plus souvent. La moitié des litiges entre bailleur et locataire viennent
        de ce que les parties se sont mises d’accord oralement et qu’un an plus tard, chacune s’en
        souvient différemment.
      </Perex>

      <Shrnuti>
        <li>L’avenant doit être écrit et signé par les deux parties.</li>
        <li>Les provisions pour charges peuvent changer sans avenant si le bail le prévoit via une fiche de loyer.</li>
        <li>Un avenant n’augmente le loyer que d’un commun accord ; sans accord, la procédure légale s’applique.</li>
        <li>Après le troisième avenant, il est plus propre de rédiger un nouveau bail.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Quand un avenant est nécessaire, et quand il ne l’est pas</H2>
      <Tabulka
        hlavicka={['Changement', 'Une notification suffit ?', 'Avenant nécessaire ?']}
        radky={[
          ['Montant des provisions pour charges', 'oui, si le bail le prévoit', 'sinon oui'],
          ['Montant du loyer d’un commun accord', 'non', 'oui'],
          ['Prolongation d’un bail à durée déterminée', 'non', 'oui'],
          ['Changement du nombre d’occupants', 'c’est le locataire qui le notifie', 'non'],
          ['Changement du numéro de compte du bailleur', 'oui, notification écrite', 'non'],
          ['Ajout d’un colocataire au bail', 'non', 'oui'],
          ['Changement du montant du dépôt de garantie', 'non', 'oui'],
        ]}
      />
      <P>
        C’est la première ligne qui fait gagner le plus de travail. Si le bail précise que le montant
        des provisions est fixé par la
        <OdkazHeslo slug="evidencni-list"> fiche de loyer</OdkazHeslo> et que le bailleur peut le
        modifier par notification écrite motivée, vous n’avez pas à courir après une signature après
        chaque régularisation.
      </P>

      <H2 id="co-patri">Ce que doit contenir l’avenant</H2>
      <Seznam>
        <Polozka><strong>La référence du bail d’origine</strong> — date de conclusion et parties, pour qu’on sache clairement ce qui change.</Polozka>
        <Polozka><strong>Le numéro d’ordre de l’avenant.</strong></Polozka>
        <Polozka><strong>L’article précis qui est modifié</strong>, et sa nouvelle rédaction complète — pas seulement « le montant change ».</Polozka>
        <Polozka><strong>La date d’effet</strong> du changement.</Polozka>
        <Polozka><strong>Une phrase indiquant que les autres stipulations restent inchangées.</strong></Polozka>
        <Polozka><strong>Les signatures des deux parties</strong> et la date de signature.</Polozka>
      </Seznam>

      <H2 id="vzor">À quoi ressemble un avenant</H2>
      <Ramecek druh="vzor">
        <p><strong>Avenant n° 1 au bail du 14 mars 2025</strong></p>
        <p>
          Les parties : [bailleur] et [locataire], ont conclu le 14 mars 2025 un bail portant sur
          l’appartement n° 4, Opavská 3, Krnov. Elles sont convenues de la modification suivante :
        </p>
        <p>
          L’article III, alinéa 1, du bail est remplacé par le texte suivant : « Le loyer s’élève à
          21 500 CZK par mois et est payable au plus tard le 15 de chaque mois civil sur le compte du
          bailleur n° 123456789/0800. »
        </p>
        <p>
          La présente modification prend effet le 1er janvier 2027. Les autres stipulations du bail
          restent inchangées. L’avenant est établi en deux exemplaires identiques, chaque partie en
          recevant un.
        </p>
      </Ramecek>

      <H2 id="nejde">Ce qu’un avenant ne peut pas changer, même signé</H2>
      <P>
        Un avenant reste un contrat ; il ne peut donc pas contourner ce que la loi interdit pour un
        bail d’habitation :
      </P>
      <Seznam>
        <Polozka>Raccourcir le <OdkazHeslo slug="vypovedni-doba">préavis</OdkazHeslo> légal ou ajouter des motifs de congé au-delà de ceux prévus par la loi.</Polozka>
        <Polozka>Porter le <OdkazHeslo slug="jistota">dépôt de garantie</OdkazHeslo>, pénalité contractuelle comprise, au-delà de trois mois de loyer.</Polozka>
        <Polozka>Exclure le droit du locataire aux intérêts sur le dépôt de garantie.</Polozka>
        <Polozka>Interdire la déclaration de résidence permanente (trvalý pobyt) ou l’accueil d’un proche dans le foyer.</Polozka>
      </Seznam>
      <P>
        De telles stipulations sont réputées non écrites, même si le locataire les signe. Mais le
        reste de l’avenant ne tombe pas pour autant — il continue de s’appliquer.
      </P>

      <H2 id="chyby">Les erreurs les plus fréquentes</H2>
      <Seznam cislovany>
        <Polozka><strong>L’accord oral.</strong> « On s’est mis d’accord au téléphone » se prouve très mal un an plus tard.</Polozka>
        <Polozka><strong>Un avenant sans date d’effet.</strong> Les parties se disputent alors pour savoir à partir de quand le nouveau montant s’applique.</Polozka>
        <Polozka><strong>Un changement décrit seulement par la différence.</strong> Au lieu de « le loyer augmente de 1 500 CZK », écrivez la nouvelle rédaction complète de l’article.</Polozka>
        <Polozka><strong>Une prolongation signée après l’expiration de la durée.</strong> Si le locataire a continué à habiter le logement entre-temps et que vous ne l’avez pas mis en demeure de le libérer, le bail a pu se renouveler de lui-même au bout de trois mois (pour la même durée, deux ans au maximum), et l’avenant règle alors autre chose que ce que vous croyez.</Polozka>
        <Polozka><strong>Un avenant qui modifie un article déjà modifié par un autre avenant.</strong> Renvoyez toujours à la rédaction en vigueur.</Polozka>
      </Seznam>
      <P>
        Pour augmenter le loyer sans l’accord du locataire, l’avenant n’existe pas et il faut passer
        par la voie légale — je la détaille dans l’article <OdkazClanek slug="zvyseni-najmu">Comment augmenter le loyer</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          Dans Housio, vous gérez le bail dans le bien concerné, avec sa durée de validité et le détail
          des paiements. Quand un avenant modifie le loyer à partir d’une certaine date, vous saisissez
          le nouveau montant et les paiements mensuels sont recalculés en conséquence — les mois
          précédents restent au montant d’origine, de sorte que votre suivi correspond à ce qui
          s’appliquait réellement.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5 octobre 2026" zdroje={META.zdroje} />
    </>
  )
}
