import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'drobne-opravy',
  nadpis: 'Menues réparations locatives en Tchéquie depuis 2026 : nouveaux plafonds et part du locataire',
  perex: 'Depuis janvier 2026, le locataire paie les menues réparations jusqu’à 1 500 CZK, dans la limite annuelle de 150 CZK par mètre carré de l’appartement. Ce qui compte comme menue réparation, comment suivre le plafond annuel et à partir de quand c’est vous qui payez.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'zmena', nadpis: 'Ce qui a changé au 1er janvier 2026' },
    { id: 'udrzba', nadpis: 'L’entretien courant : toujours pour le locataire' },
    { id: 'vycet', nadpis: 'Les menues réparations figurant sur la liste' },
    { id: 'castka', nadpis: 'Les menues réparations selon le montant' },
    { id: 'strop', nadpis: 'Le plafond annuel et comment le calculer' },
    { id: 'smlouva', nadpis: 'Que prévoir dans le bail' },
    { id: 'pronajimatel', nadpis: 'Ce qui reste à votre charge' },
  ],
  faq: [
    {
      otazka: 'Quel est le plafond d’une menue réparation depuis 2026 ?',
      odpoved: 'Une réparation que le règlement n’énumère pas expressément est une menue réparation si son coût ne dépasse pas 1 500 CZK. Jusqu’en 2025, c’était 1 000 CZK. Les réparations liées d’un même élément, qui se succèdent dans le temps, s’additionnent.',
    },
    {
      otazka: 'Quel est le plafond annuel des menues réparations par appartement ?',
      odpoved: 'Au maximum 150 CZK par mètre carré de surface par année civile, contre 100 CZK auparavant. Pour un appartement de 60 m², cela fait 9 000 CZK par an. Ce qui dépasse le plafond n’est plus une menue réparation et reste à la charge du bailleur.',
    },
    {
      otazka: 'Le locataire paie-t-il aussi le déplacement du réparateur ?',
      odpoved: 'Oui. Les frais de déplacement ne sont pas comptés dans le plafond et le locataire les paie en plus. Depuis 2026, le règlement le précise expressément aussi pour le plafond annuel.',
    },
    {
      otazka: 'Les nouveaux plafonds s’appliquent-ils aux baux conclus avant 2026 ?',
      odpoved: 'Si le bail renvoie au règlement du gouvernement, les nouveaux plafonds s’appliquent automatiquement. S’il mentionne un montant fixe, par exemple « menues réparations jusqu’à 1 000 CZK », il est discutable que ce montant continue de s’appliquer. La réforme ne contient pas de dispositions transitoires, il vaut donc mieux clarifier ce point par un avenant.',
    },
    {
      otazka: 'Qui paie la réparation d’un radiateur ou de la tuyauterie de chauffage ?',
      odpoved: 'Le bailleur. Le règlement exclut expressément des menues réparations les réparations des radiateurs et des canalisations du chauffage central : le locataire ne les paie donc pas, quel que soit le montant.',
    },
  ],
  zdroje: [
    '§ 2257 du Code civil',
    'règlement du gouvernement n° 308/2015 Sb., tel que modifié par le règlement n° 493/2025 Sb. (en vigueur depuis le 1er janvier 2026)',
  ],
}

export default function DrobneOpravy() {
  return (
    <>
      <Perex>
        Le robinet goutte, une prise ne marche plus, une poignée s’est cassée. Qui paie ? Pour un appartement loué, ce n’est pas
        une discussion autour d’un café qui tranche, mais un règlement du gouvernement — et celui-ci a changé au 1er janvier 2026, pour la première fois
        en dix ans. Les plafonds ont augmenté de moitié, et ceux dont le bail mentionne les anciens montants devraient être attentifs.
      </Perex>

      <Shrnuti>
        <li>Depuis 2026, est une menue réparation (drobná oprava) toute réparation jusqu’à 1 500 CZK, ainsi que les réparations énumérées, quel que soit leur prix.</li>
        <li>Chaque année, le locataire paie les menues réparations au maximum jusqu’à 150 CZK par m² de l’appartement. Au-delà, c’est vous qui payez.</li>
        <li>Le déplacement du réparateur est payé en plus par le locataire et n’est pas compté dans le plafond.</li>
        <li>Dans le bail, renvoyez au règlement dans sa version en vigueur, pas à un montant fixe.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="zmena">Ce qui a changé au 1er janvier 2026</H2>
      <Tabulka
        hlavicka={['', 'Jusqu’à fin 2025', 'Depuis le 1er janvier 2026']}
        radky={[
          ['Plafond par réparation', '1 000 CZK', '1 500 CZK'],
          ['Plafond annuel par appartement', '100 CZK/m²', '150 CZK/m²'],
          ['Appartement de 50 m² — plafond annuel', '5 000 CZK', '7 500 CZK'],
          ['Déplacement du réparateur', 'locataire, hors plafond', 'locataire, hors plafond (désormais aussi expressément pour le plafond annuel)'],
        ]}
      />
      <P>
        La réforme porte le numéro 493/2025 Sb. et modifie le règlement initial n° 308/2015 Sb. La liste des menues réparations
        est restée la même. Seuls les montants et quelques formulations ont changé. La réforme ne contient pas de dispositions transitoires :
        les nouveaux plafonds s’appliquent donc depuis janvier à toutes les réparations.
      </P>

      <H2 id="udrzba">L’entretien courant : toujours pour le locataire</H2>
      <P>
        Avant d’en venir aux réparations, retenez que l’entretien courant est toujours payé par le locataire, sans plafond.
        Cela comprend la peinture, la réparation des enduits, la pose de papier peint, le nettoyage des sols et des carrelages, le débouchage
        des évacuations jusqu’aux colonnes verticales, le contrôle du détecteur de fumée, changement de pile compris,
        ou le nettoyage régulier de la cuisinière, de la hotte ou de la chaudière.
      </P>
      <Ramecek druh="priklad">
        <p>
          Le locataire part au bout de quatre ans et les murs sont défraîchis. Repeindre relève de l’entretien courant,
          mais une peinture défraîchie après des années est aussi de l’<OdkazHeslo slug="bezne-opotrebeni">usure
          normale (běžné opotřebení)</OdkazHeslo>, que vous ne pouvez pas retenir sur le dépôt de garantie. Vous ne pouvez retenir que les dégâts allant au-delà
          d’un usage normal : des trous laissés par des dizaines de chevilles, des gribouillages, de la moisissure due à une aération négligée.
        </p>
      </Ramecek>

      <H2 id="vycet">Les menues réparations figurant sur la liste</H2>
      <P>
        Ces réparations sont payées par le locataire <strong>quel que soit leur coût</strong>. Elles doivent toutefois
        rester dans le plafond annuel. La liste figure au § 4 du règlement ; en résumé :
      </P>
      <Seznam>
        <Polozka><strong>Sols :</strong> réparation des couches supérieures et des revêtements de sol, remplacement des seuils et des plinthes.</Polozka>
        <Polozka><strong>Portes et fenêtres :</strong> pièces détachées, ferrures, poignées, serrures y compris l’ouverture électronique, volets roulants et stores à l’intérieur de l’appartement.</Polozka>
        <Polozka><strong>Électricité :</strong> interrupteurs, prises, disjoncteurs, sonnettes, interphones, prises réseau et TV, ampoules et sources lumineuses.</Polozka>
        <Polozka><strong>Eau et gaz :</strong> robinets d’arrêt et robinetterie (sauf le robinet d’arrêt principal de l’appartement), siphons, bacs à graisse.</Polozka>
        <Polozka><strong>Compteurs :</strong> réparation et vérification des compteurs d’eau et de chaleur de l’appartement, des détecteurs de fumée et des thermostats.</Polozka>
        <Polozka><strong>Cuisine et salle de bains :</strong> mitigeurs, douches, chauffe-eau, lavabos, baignoires, éviers, chasses d’eau, cuisinières, fours, hottes, meubles de cuisine et placards intégrés.</Polozka>
        <Polozka><strong>Chauffage dans l’appartement :</strong> poêles, chaudières individuelles, conduits de fumée, robinets de régulation et thermostats du chauffage individuel.</Polozka>
        <Polozka><strong>Petites pièces</strong> de tous les éléments des deux derniers points.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Les radiateurs et les canalisations du chauffage central ne sont pas des menues réparations</strong>, même
          s’ils ne coûtent que quelques centaines de couronnes. C’est toujours le bailleur qui les paie, ou le cas échéant la copropriété (SVJ).
        </p>
      </Ramecek>

      <H2 id="castka">Les menues réparations selon le montant</H2>
      <P>
        Tout ce qui ne figure pas sur la liste est une menue réparation lorsque son coût ne dépasse pas 1 500 CZK.
        Attention à deux règles :
      </P>
      <Seznam>
        <Polozka>
          <strong>Les réparations liées s’additionnent.</strong> Lorsqu’un même élément est réparé plusieurs fois de suite
          et que les réparations sont liées, c’est leur total qui compte. On ne peut donc pas diviser une réparation de 2 400 CZK
          en deux factures de 1 200 CZK.
        </Polozka>
        <Polozka>
          <strong>Le déplacement ne compte pas.</strong> Une réparation de 1 400 CZK plus 500 CZK de déplacement reste
          une menue réparation. Le locataire paie le déplacement en plus.
        </Polozka>
      </Seznam>
      <H3>Exemple</H3>
      <Ramecek druh="priklad">
        <p>
          Dans un appartement de 55 m², le lave-vaisselle ne vidange plus. Le lave-vaisselle ne figure pas sur la liste du § 4, c’est donc le montant qui compte.
          Le remplacement de la pompe coûte 1 300 CZK et le déplacement 450 CZK. C’est une menue réparation et le locataire paie
          1 750 CZK. Si la réparation coûtait 1 900 CZK, vous la paieriez entièrement. Elle ne se divise pas en 1 500 CZK pour le
          locataire et le reste pour vous.
        </p>
      </Ramecek>

      <H2 id="strop">Le plafond annuel et comment le calculer</H2>
      <P>
        Le total de toutes les menues réparations d’une année civile ne doit pas dépasser 150 CZK par mètre carré
        de surface. Ce qui dépasse le plafond n’est plus une menue réparation et reste à la charge du bailleur.
      </P>
      <Zakon>
        La surface comprend l’appartement et les espaces utilisés uniquement par le locataire, par exemple une cave.
        Les caves qui ne sont pas des pièces, ainsi que les balcons, loggias et terrasses, ne comptent que pour moitié.
      </Zakon>
      <Tabulka
        hlavicka={['Appartement', 'Surface prise en compte', 'Plafond annuel 2026']}
        radky={[
          ['Studio (1+kk), 30 m²', '30 m²', '4 500 CZK'],
          ['Deux pièces avec cuisine (2+1), 55 m² + balcon de 6 m²', '58 m²', '8 700 CZK'],
          ['Trois pièces avec cuisine (3+1), 75 m² + cave de 4 m² (pas une pièce)', '77 m²', '11 550 CZK'],
        ]}
      />
      <P>
        En pratique, le plafond est rarement dépassé. Mais quand le locataire signale sa troisième réparation de l’année, il est utile
        d’avoir sous la main ce qu’il a déjà payé cette année. Sinon, vous finirez dans un litige où personne n’a de chiffres.
      </P>

      <H2 id="smlouva">Que prévoir dans le bail</H2>
      <Seznam>
        <Polozka>
          <strong>Renvoyez au règlement « dans sa version en vigueur ».</strong> Les plafonds évoluent alors d’eux-mêmes
          à chaque réforme et vous n’avez pas à modifier le bail.
        </Polozka>
        <Polozka>
          <strong>Un montant fixe dans un ancien bail est un risque.</strong> Si vous avez écrit « menues réparations
          jusqu’à 1 000 CZK », il est discutable que ce montant ne continue pas de s’appliquer. La réforme ne règle pas la question. Le plus sûr est un
          <OdkazClanek slug="dodatek-ke-smlouve"> avenant</OdkazClanek> renvoyant au règlement.
        </Polozka>
        <Polozka>
          <strong>Vous ne pouvez pas mettre à la charge du locataire plus que ce que la loi permet.</strong> Une clause selon laquelle le locataire
          paie toutes les réparations jusqu’à 5 000 CZK lui est défavorable et ne s’applique pas.
        </Polozka>
        <Polozka>
          <strong>Convenez de la façon de signaler les réparations.</strong> Le locataire est tenu de signaler un défaut sans
          retard injustifié. Le bail peut préciser où et comment, par exemple par e-mail avec une photo.
        </Polozka>
      </Seznam>
      <P>
        La liste complète de ce que doit contenir le bail figure dans l’article
        sur le <OdkazClanek slug="najemni-smlouva">bail d’habitation</OdkazClanek>.
      </P>

      <H2 id="pronajimatel">Ce qui reste à votre charge</H2>
      <Seznam>
        <Polozka>les réparations de plus de 1 500 CZK qui ne figurent pas sur la liste,</Polozka>
        <Polozka>tout ce qui dépasse le plafond annuel,</Polozka>
        <Polozka>les radiateurs et les canalisations du chauffage central,</Polozka>
        <Polozka>le remplacement d’équipements en fin de vie, par exemple un vieux chauffe-eau ou un réfrigérateur,</Polozka>
        <Polozka>
          les <OdkazClanek slug="povinne-revize">contrôles obligatoires</OdkazClanek> du gaz, de l’électricité
          et des conduits de fumée.
        </Polozka>
      </Seznam>
      <P>
        Les réparations que vous payez sont, pour une location, une dépense fiscalement déductible si vous déclarez vos frais
        réels. Conservez donc les factures. Plus d’informations dans l’article
        sur l’<OdkazClanek slug="dane-z-pronajmu">imposition des revenus locatifs</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          Dans Housio, vous enregistrez pour chaque appartement les dépenses, y compris les réparations avec leur facture. En fin d’année, vous voyez
          ce qui était à votre charge et ce qui était à celle du locataire, et les pièces pour la déclaration sortent en un seul export.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 décembre 2026" zdroje={META.zdroje} />
    </>
  )
}
