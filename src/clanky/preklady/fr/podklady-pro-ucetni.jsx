import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'podklady-pro-ucetni',
  nadpis: 'Documents pour le comptable en Tchéquie : transmettre vos locations de l’année sans chaos',
  perex: 'Revenus par appartement et par mois, loyer séparé des provisions, dépenses avec justificatifs, amortissements, intérêts d’emprunt et quotes-parts de copropriété. Ce dont le comptable a besoin pour la déclaration des revenus locatifs, comment tout mettre dans un seul tableau et avant quelle date l’envoyer.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-potrebuje', nadpis: 'Ce que le comptable doit savoir' },
    { id: 'prijmy', nadpis: 'Revenus : le loyer d’un côté, les provisions de l’autre' },
    { id: 'vydaje', nadpis: 'Dépenses, amortissements et intérêts' },
    { id: 'vlastnici', nadpis: 'Copropriétaires et époux' },
    { id: 'tabulka', nadpis: 'Comment construire le tableau' },
    { id: 'chyby', nadpis: 'Les erreurs les plus fréquentes' },
    { id: 'terminy', nadpis: 'Échéances et e-mail au comptable' },
  ],
  faq: [
    {
      otazka: 'Les provisions pour charges font-elles partie des revenus locatifs ?',
      odpoved: 'En règle générale, non. Selon l’interprétation de l’Administration financière (instruction GFŘ D-59), les provisions que le bailleur ne fait que reverser aux fournisseurs et qu’il régularise après un an selon les coûts réels ne sont pas incluses dans les revenus, et les coûts de ces services ne sont pas une dépense. Il en va autrement d’un forfait de charges sans décompte ou des services que vous fournissez vous-même.',
    },
    {
      otazka: 'Avant quelle date dois-je remettre les documents au comptable si c’est un conseiller fiscal qui dépose la déclaration ?',
      odpoved: 'Avec un conseiller, le délai légal est de six mois après la fin de l’année, soit pour 2026 jusqu’au 1er juillet 2027. Mais la déclaration doit effectivement être déposée par le conseiller que vous avez mandaté. Convenez avec lui de la date de remise des documents ; il veut généralement tout avoir en mai au plus tard.',
    },
    {
      otazka: 'La procuration du conseiller doit-elle être déposée au centre des impôts avant le 1er avril ?',
      odpoved: 'Plus depuis 2021. Le délai prolongé s’applique si vous ne déposez pas la déclaration dans le délai de base et qu’elle est ensuite déposée par le conseiller que vous avez mandaté. Signez néanmoins la procuration à temps et n’attendez pas le dernier moment : le conseiller doit pouvoir compter dessus.',
    },
    {
      otazka: 'Comment est imposée la location d’un appartement appartenant à la communauté de biens des époux ?',
      odpoved: 'Selon le § 9, alinéa 2, de la loi relative aux impôts sur le revenu, les revenus locatifs issus de la communauté de biens des époux ne sont imposés que chez l’un d’eux. Les époux choisissent lequel, et celui-ci déclare la totalité des revenus et des dépenses. En copropriété par quotes-parts, les revenus et les dépenses sont répartis selon les quotes-parts.',
    },
    {
      otazka: 'Suffit-il d’envoyer les relevés bancaires au comptable ?',
      odpoved: 'Comme justificatif, oui ; comme document de travail, non. Le relevé ne dit pas à quel appartement se rapporte chaque paiement, quelle part est du loyer et quelle part des provisions, ni s’il ne s’agit pas d’un dépôt de garantie restitué. Le comptable doit alors tout reconstituer lui-même, et vous le payez pour cela.',
    },
  ],
  zdroje: [
    '§ 9 et § 12 de la loi n° 586/1992 Sb., relative aux impôts sur le revenu',
    '§ 136 de la loi n° 280/2009 Sb., code de procédure fiscale',
    'instruction GFŘ D-59 (interprétation relative aux provisions pour charges dans la location)',
  ],
}

export default function PodkladyProUcetni() {
  return (
    <>
      <Perex>
        Votre comptable fera votre déclaration de revenus locatifs en une heure, ou en trois. La différence ne tient pas à son habileté,
        mais à ce que vous lui envoyez. Une boîte de tickets et un relevé de compte, cela veut dire qu’il devra chercher, poser des questions
        et vous le facturer. Un tableau par appartement et par mois avec les justificatifs joints, cela veut dire qu’il n’a qu’à vérifier
        et remplir.
      </Perex>

      <Shrnuti>
        <li>Présentez les revenus par appartement et par mois, et séparez le loyer des provisions pour charges.</li>
        <li>Les dépenses avec justificatifs, le prix d’acquisition de l’appartement pour les amortissements et l’attestation de la banque sur les intérêts.</li>
        <li>Indiquez qui est propriétaire et dans quelle proportion. Pour un couple marié, lequel des époux imposera la location.</li>
        <li>Avec un conseiller, vous avez jusqu’au 1er juillet 2027 pour la déclaration 2026, mais il veut les documents plus tôt.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-potrebuje">Ce que le comptable doit savoir</H2>
      <P>
        Les revenus de la location d’un appartement sont des <OdkazHeslo slug="prijem-podle-paragrafu-9">revenus au sens du § 9</OdkazHeslo> de la loi
        relative aux impôts sur le revenu. Le comptable doit en calculer la base imposable partielle, et pour cela il doit connaître
        les réponses à quelques questions. Plus il en reçoit d’emblée, moins il en posera :
      </P>
      <Seznam cislovany>
        <Polozka><strong>Quels appartements</strong> vous avez loués dans l’année, depuis quand et jusqu’à quand. Les mois vacants aussi.</Polozka>
        <Polozka><strong>Combien vous avez réellement encaissé</strong> en loyers, par appartement et par mois.</Polozka>
        <Polozka><strong>Comment vous gérez les charges :</strong> provisions avec décompte annuel, forfait, ou le locataire paie lui-même ses énergies.</Polozka>
        <Polozka><strong>Quelles dépenses</strong> vous avez et comment vous les justifiez.</Polozka>
        <Polozka><strong>Quand et à quel prix</strong> vous avez acquis l’appartement, et s’il est amorti. Pour un nouvel appartement, le contrat de vente.</Polozka>
        <Polozka><strong>Les intérêts de l’emprunt</strong> ayant servi à acquérir l’appartement, avec l’attestation de la banque.</Polozka>
        <Polozka><strong>Qui est propriétaire</strong> et si vous avez un copropriétaire.</Polozka>
        <Polozka><strong>Ce qui a changé</strong> par rapport à l’an dernier : nouvel appartement, vente, rénovation, nouveau locataire.</Polozka>
      </Seznam>
      <P>
        C’est aussi à partir de cela que le comptable déterminera si, cette année, il vous est plus avantageux d’appliquer
        l’<OdkazHeslo slug="vydajovy-pausal">abattement forfaitaire (výdajový paušál)</OdkazHeslo> de 30 %
        ou les <OdkazHeslo slug="skutecne-vydaje">frais réels (skutečné výdaje)</OdkazHeslo>. Sans chiffres, il ne le sait pas non plus.
      </P>

      <H2 id="prijmy">Revenus : le loyer d’un côté, les provisions de l’autre</H2>
      <P>
        Est imposé ce que vous avez réellement encaissé dans l’année, et non ce que le locataire vous devait. Un loyer payé
        en janvier 2027 pour décembre 2026 fait partie des revenus de 2027. Le comptable doit donc voir
        quand le paiement est réellement arrivé, et pas seulement l’échéancier.
      </P>
      <H3>Les provisions pour charges</H3>
      <P>
        C’est ici que naissent le plus de flous. Dans son interprétation (instruction GFŘ D-59), l’Administration financière (Finanční správa) indique que
        les <OdkazHeslo slug="zalohy-na-sluzby"> provisions pour charges (zálohy na služby)</OdkazHeslo> que vous encaissez, dont vous payez
        les fournisseurs et que vous régularisez après un an selon les coûts réels, ne sont pas incluses dans vos revenus.
        Les coûts de ces services ne sont alors pas non plus votre dépense. Les deux restent en dehors de la déclaration.
      </P>
      <Seznam>
        <Polozka>
          <strong>Provisions avec décompte annuel :</strong> elles ne font pas partie des revenus, mais le comptable veut voir
          que vous les séparez du loyer. Le trop-perçu que vous remboursez au locataire et le solde qu’il
          paie en plus concernent les charges, pas le loyer.
        </Polozka>
        <Polozka>
          <strong>Forfait de charges sans décompte :</strong> il ne s’agit plus de provisions. En général, il est considéré comme
          une partie du revenu, et les coûts des services comme une dépense. C’est le comptable qui décidera comment procéder exactement dans votre cas.
        </Polozka>
        <Polozka>
          <strong>Services que vous fournissez vous-même</strong> (par exemple le ménage ou internet à un prix que vous
          fixez vous-même) : selon la même instruction, les provisions correspondantes sont votre revenu.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Si votre tableau indique seulement « reçu 18 500 CZK », le comptable ne sait pas quelle part est du loyer. Envoyez
          le détail : loyer 13 000 CZK, provisions 5 500 CZK. Le détail découle de l’échéancier figurant dans le bail ou
          de la <OdkazHeslo slug="evidencni-list">fiche récapitulative (evidenční list)</OdkazHeslo>.
        </p>
      </Ramecek>
      <H3>Ce qui ne fait pas partie des revenus</H3>
      <Seznam>
        <Polozka><strong>Le dépôt de garantie.</strong> C’est une <OdkazHeslo slug="jistota">garantie (jistota)</OdkazHeslo> remboursable. Seule la part que vous conservez légitimement, par exemple pour un loyer impayé, devient un revenu.</Polozka>
        <Polozka><strong>Les trop-perçus remboursés</strong> par la copropriété ou les fournisseurs, qui reviennent au locataire.</Polozka>
        <Polozka><strong>Le remboursement d’une dette de l’année précédente</strong> fait partie des revenus, mais de l’année où il est arrivé. Notez-le à côté, pour que le comptable ne se demande pas pourquoi vous avez reçu deux paiements en janvier.</Polozka>
      </Seznam>

      <H2 id="vydaje">Dépenses, amortissements et intérêts</H2>
      <P>
        Si vous déclarez vos frais réels, une dépense sans justificatif n’existe pas. Pour chacune, le comptable a besoin de la date,
        du montant, de l’appartement concerné et de sa nature. Typiquement :
      </P>
      <Seznam>
        <Polozka>réparations et entretien avec facture ou ticket,</Polozka>
        <Polozka>assurance de l’appartement et responsabilité civile du propriétaire,</Polozka>
        <Polozka>taxe foncière,</Polozka>
        <Polozka>versements à la copropriété et rémunération du gestionnaire (le comptable déterminera quels versements à la copropriété sont une dépense),</Polozka>
        <Polozka>contrôles techniques, annonces, frais de tenue du compte dédié à la location,</Polozka>
        <Polozka>équipement de l’appartement (lave-linge, réfrigérateur) avec facture.</Polozka>
      </Seznam>
      <P>
        Les gros travaux sont un cas particulier. Ce qui constitue une
        <OdkazHeslo slug="technicke-zhodnoceni"> amélioration technique (technické zhodnocení)</OdkazHeslo> ne passe pas en dépense
        d’un coup, mais augmente le prix d’acquisition et s’amortit. Laissez le comptable apprécier où passe la limite entre réparation et amélioration.
        Envoyez-lui donc la facture complète, pas seulement le total.
      </P>
      <H3>Amortissements</H3>
      <P>
        L’<OdkazHeslo slug="odpis">amortissement</OdkazHeslo> est souvent la plus grosse dépense, et le forfait n’en tient pas compte.
        Le comptable a besoin du prix d’acquisition de l’appartement : le contrat de vente, les frais liés à l’acquisition et les justificatifs
        des améliorations techniques ultérieures. Les années suivantes, seulement l’information que rien n’a changé,
        et la valeur résiduelle de l’an dernier. Si vous louez pour la première année, indiquez depuis quand. Si vous possédiez l’appartement
        avant de commencer à le louer, signalez-le-lui : le prix d’acquisition se détermine alors autrement.
        Vous pouvez faire une estimation avec le <OdkazKalkulacka slug="odpisy-nemovitosti">calculateur d’amortissement</OdkazKalkulacka>.
      </P>
      <H3>Intérêts d’emprunt</H3>
      <P>
        Seuls les intérêts de l’emprunt ayant servi à acquérir l’appartement loué sont une dépense, pas le remboursement du capital. La banque
        délivre une attestation des intérêts payés pour l’année civile, généralement en début d’année
        et souvent uniquement dans la banque en ligne. Téléchargez-la et joignez-la. Si un même emprunt a financé
        deux appartements, ou aussi votre propre logement, précisez-le : les intérêts doivent alors être répartis.
      </P>

      <H2 id="vlastnici">Copropriétaires et époux</H2>
      <P>
        Qui est propriétaire détermine qui impose et combien. Dites-le au comptable dès la première phrase, sans attendre
        qu’il pose la question.
      </P>
      <Tabulka
        hlavicka={['Situation', 'Qui impose', 'Ce dont le comptable a besoin']}
        radky={[
          ['Appartement dans la communauté de biens des époux', 'un seul des époux, pour la totalité des revenus et des dépenses', 'lequel de vous deux'],
          ['Copropriété par quotes-parts (par exemple entre frères et sœurs)', 'chacun sa quote-part', 'le montant des quotes-parts et si les revenus et dépenses sont répartis selon elles'],
          ['Vous êtes seul propriétaire', 'vous', 'rien de plus'],
        ]}
      />
      <P>
        Pour les époux, c’est le <Zakon>§ 9, alinéa 2, de la loi relative aux impôts sur le revenu</Zakon> : les revenus locatifs issus de la communauté de biens ne sont imposés
        que chez l’un d’eux. Pour les copropriétaires s’applique le <Zakon>§ 12, alinéa 2, de la même loi</Zakon> : s’ils ne répartissent pas les revenus
        et les dépenses selon leurs quotes-parts, ils ne peuvent déclarer que les dépenses justifiées, et non le
        forfait. Si votre frère encaisse donc tout le loyer et que vous payez les réparations, dites-le au comptable à l’avance.
      </P>

      <H2 id="tabulka">Comment construire le tableau</H2>
      <P>
        Le mieux est un seul classeur avec trois feuilles. Il n’a pas besoin d’être joli, il doit être complet.
      </P>
      <H3>Feuille 1 : revenus</H3>
      <Tabulka
        hlavicka={['Appartement', 'Mois', 'Date du paiement', 'Loyer', 'Provisions pour charges', 'Remarque']}
        radky={[
          ['2+kk Brno', 'janvier 2026', '3 janvier', '13 000', '5 500', ''],
          ['2+kk Brno', 'février 2026', '4 février', '13 000', '5 500', ''],
          ['2+kk Brno', 'janvier 2026', '8 janvier', '13 000', '5 500', 'arriéré de décembre 2025, revenu de 2026'],
          ['1+kk Prague', 'mars 2026', '5 mars', '11 500', '3 000', 'premier mois de location'],
        ]}
      />
      <H3>Feuille 2 : dépenses</H3>
      <Tabulka
        hlavicka={['Appartement', 'Date', 'Fournisseur', 'Quoi', 'Catégorie', 'Montant', 'Justificatif']}
        radky={[
          ['2+kk Brno', '14 mars 2026', 'plombier', 'remplacement du robinet', 'réparation', '2 800', 'F2026-031.pdf'],
          ['2+kk Brno', '20 mai 2026', 'centre des impôts', 'taxe foncière', 'impôt', '1 940', 'relevé'],
          ['1+kk Prague', '1er juin 2026', 'assureur', 'assurance de l’appartement', 'assurance', '3 200', 'police.pdf'],
        ]}
      />
      <H3>Feuille 3 : une fois pour toutes</H3>
      <P>
        Le prix d’acquisition et la date de mise en service de chaque appartement, la valeur résiduelle de l’an dernier, l’emprunt et les quotes-parts
        des propriétaires. Cette feuille change rarement, mais le comptable doit la voir à chaque fois.
      </P>
      <Ramecek druh="priklad">
        <p>
          Nommez les justificatifs de façon à pouvoir les retrouver à partir du tableau : <em>2026-03-14 Brno plombier 2800.pdf</em>.
          Le comptable n’aura pas à ouvrir vingt fichiers nommés <em>scan0001.pdf</em> pour trouver une facture.
        </p>
      </Ramecek>

      <H2 id="chyby">Les erreurs les plus fréquentes</H2>
      <Seznam cislovany>
        <Polozka><strong>Loyer et provisions dans un seul chiffre.</strong> Le comptable doit alors deviner, ou il impose aussi les provisions.</Polozka>
        <Polozka><strong>L’échéancier au lieu des paiements réels.</strong> Un locataire qui n’a pas payé pendant trois mois ne vous a pas rapporté de loyer, et celui-ci n’est pas imposé.</Polozka>
        <Polozka><strong>Le dépôt de garantie dans les revenus.</strong> Un dépôt reçu n’est pas un revenu, un dépôt restitué n’est pas une dépense.</Polozka>
        <Polozka><strong>Toute la mensualité d’emprunt en dépense.</strong> Seuls les intérêts sont une dépense.</Polozka>
        <Polozka><strong>Des achats privés parmi les dépenses.</strong> Un réfrigérateur pour votre propre cuisine ne devient pas une dépense parce qu’il figure sur la même facture.</Polozka>
        <Polozka><strong>Des changements non signalés.</strong> Un appartement vendu, un nouveau locataire ou une rénovation dont le comptable n’apprend l’existence qu’en juin.</Polozka>
        <Polozka><strong>Des documents envoyés au dernier moment.</strong> Le conseiller a jusqu’en juillet, mais il fixe lui-même ses dates et en juin il ne prend plus de nouveaux clients.</Polozka>
      </Seznam>

      <H2 id="terminy">Échéances et e-mail au comptable</H2>
      <P>
        La déclaration pour 2026 se dépose avant le 1er avril 2027 sur papier et avant le 3 mai 2027 par voie électronique. Lorsqu’elle
        est déposée par un conseiller fiscal, le délai est prolongé selon le <Zakon>§ 136, alinéa 2, du code de procédure fiscale</Zakon> à
        six mois après la fin de l’année, soit jusqu’au 1er juillet 2027.
      </P>
      <Seznam>
        <Polozka>
          <strong>Elle doit être déposée par le conseiller.</strong> Le délai prolongé ne vaut que pour une déclaration
          déposée par le conseiller que vous avez mandaté. Par conseiller, on entend ici un conseiller fiscal (daňový poradce) ou un avocat. Un comptable sans cette habilitation ne peut pas vous l’obtenir.
          Si quelqu’un se contente de préparer la déclaration et que vous la déposez vous-même, le délai est le 1er avril, ou le 3 mai par voie électronique.
        </Polozka>
        <Polozka>
          <strong>La procuration n’a plus à être au centre des impôts avant le 1er avril.</strong> Cette règle s’appliquait jusqu’en
          2020. Aujourd’hui, il suffit que vous ne déposiez pas la déclaration dans le délai de base et que le conseiller la dépose. Signez néanmoins la procuration
          au printemps, pour que le conseiller compte sur vous.
        </Polozka>
        <Polozka>
          <strong>Envoyez les documents avant juin.</strong> Une date raisonnable se situe entre mars et avril.
          N’attendez pas le décompte des charges de la copropriété. Les provisions que vous régularisez avec les locataires n’entrent de toute façon pas dans la déclaration.
        </Polozka>
      </Seznam>
      <P>
        Par précaution, vérifiez les délais dans le calendrier fiscal de l’Administration financière. Ce qui arrive à quel moment au tournant
        de l’année est expliqué dans l’article sur la <OdkazClanek slug="uzaverka-roku-pronajimatele">clôture de l’année
        du bailleur</OdkazClanek>, le calcul du forfait par rapport aux frais réels dans l’article
        sur l’<OdkazClanek slug="dane-z-pronajmu">imposition des revenus locatifs</OdkazClanek> et dans le
        <OdkazKalkulacka slug="dan-z-pronajmu"> calculateur d’impôt sur les revenus locatifs</OdkazKalkulacka>.
        Les dépenses que vous pouvez déduire sont détaillées dans l’article
        sur les <OdkazClanek slug="vydaje-z-pronajmu">frais réels</OdkazClanek>, et la façon de fixer
        les provisions pour l’année suivante dans l’article sur les <OdkazClanek slug="zalohy-na-sluzby">provisions pour charges</OdkazClanek>.
      </P>
      <Ramecek druh="vzor">
        <p>
          <strong>Objet :</strong> Documents pour la déclaration 2026 – location d’appartements
        </p>
        <p>
          Bonjour, je vous envoie les documents relatifs aux revenus locatifs de 2026. Vous trouverez en pièce jointe un tableau de trois
          feuilles (revenus par appartement et par mois, dépenses avec renvoi aux justificatifs, prix d’acquisition et emprunt),
          un dossier avec les justificatifs et l’attestation de la banque sur les intérêts.
        </p>
        <p>
          Je loue deux appartements : un 2+kk à Brno toute l’année, un 1+kk à Prague depuis le 1er mars 2026 (acheté en février, contrat
          de vente en pièce jointe). Pour les deux, j’encaisse des provisions pour charges et je les régularise ; elles figurent dans le tableau
          séparément du loyer. L’appartement de Brno appartient à la communauté de biens avec mon épouse, c’est moi qui l’imposerai.
          Il n’y a pas d’autre changement par rapport à l’an dernier.
        </p>
        <p>
          Merci de comparer le forfait et les frais réels. Je vous envoie la procuration signée. S’il
          manque quelque chose, n’hésitez pas à me le dire. Merci.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Pour chaque appartement, Housio tient les paiements mensuels avec un échéancier séparant le loyer et les provisions,
          ainsi que les dépenses avec facture, fournisseur et catégorie. L’export Excel répartit les paiements, dépenses, baux,
          locataires et assurances sur des feuilles distinctes, pour tout le portefeuille ou pour un seul appartement.
          Vous n’avez donc pas à constituer à la main le tableau pour le comptable.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 décembre 2026" zdroje={META.zdroje} />
    </>
  )
}
