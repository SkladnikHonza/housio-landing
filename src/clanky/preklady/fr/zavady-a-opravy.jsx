import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zavady-a-opravy',
  nadpis: 'Le locataire signale un défaut en Tchéquie : que réparer, dans quel délai et qui paie',
  perex: 'Le chauffe-eau fuit, le chauffage ne marche plus, le carrelage s’est fendu. Qui organise la réparation, qui la paie et à quelle vitesse vous devez agir. Ce que dit le Code civil sur l’obligation d’entretien, la réduction de loyer, les sinistres et l’accès à l’appartement, et comment tout documenter.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kdo', nadpis: 'Qui répare quoi' },
    { id: 'oznameni', nadpis: 'Comment et quand le locataire doit signaler un défaut' },
    { id: 'lhuta', nadpis: 'Dans quel délai devez-vous réparer' },
    { id: 'nekonas', nadpis: 'Si vous ne réparez pas : réparation par le locataire et réduction de loyer' },
    { id: 'havarie', nadpis: 'Sinistre et accès à l’appartement' },
    { id: 'zavinil', nadpis: 'Quand le locataire a causé le défaut' },
    { id: 'dokumentace', nadpis: 'Communication et documentation' },
  ],
  faq: [
    {
      otazka: 'Dans quel délai le bailleur doit-il réparer un défaut dans l’appartement ?',
      odpoved: 'La loi ne fixe pas de délai précis. Le bailleur remédie au défaut « dans un délai raisonnable » après que le locataire le lui a signalé. Ce qui est raisonnable dépend du défaut : un chauffage en panne en janvier n’est pas un carreau fendu sur le balcon.',
    },
    {
      otazka: 'Le locataire peut-il réparer le défaut lui-même et m’envoyer la facture ?',
      odpoved: 'Oui, si le bailleur n’y a pas remédié correctement et sans retard injustifié après le signalement. Il peut alors remédier lui-même au défaut et demander le remboursement des frais justifiés ou une réduction de loyer. Cela ne vaut pas pour les défauts mineurs ni pour ceux que le locataire n’a pas signalés à temps.',
    },
    {
      otazka: 'Le locataire peut-il déduire la réparation du loyer ?',
      odpoved: 'Il peut compenser sa créance avec le loyer, jusqu’à concurrence d’un mois de loyer au maximum. Il doit faire valoir sa créance dans les six mois suivant le moment où il a découvert ou aurait pu découvrir le défaut ; sinon, sur objection du bailleur, le tribunal ne la lui accordera pas.',
    },
    {
      otazka: 'En cas de sinistre, puis-je entrer dans l’appartement en l’absence du locataire ?',
      odpoved: 'La loi dit qu’un avis préalable n’est pas requis lorsqu’il est nécessaire d’éviter un dommage ou qu’il y a péril en la demeure. Essayez malgré tout de joindre le locataire et entrez idéalement avec un témoin. En cas de sinistre grave, appelez les pompiers.',
    },
    {
      otazka: 'Qui paie une réparation causée par le locataire ?',
      odpoved: 'Le locataire. Il doit remédier lui-même aux dégâts dont il est responsable. S’il ne le fait pas, le bailleur les répare aux frais du locataire. Le bailleur peut imputer le montant impayé sur le dépôt de garantie à la fin du bail.',
    },
  ],
  zdroje: [
    '§ 2208, § 2210, § 2219, § 2235, § 2257, § 2264 à § 2267 et § 2269 du Code civil (loi n° 89/2012 Sb.)',
    'règlement du gouvernement n° 308/2015 Sb., tel que modifié par le règlement n° 493/2025 Sb.',
  ],
}

export default function ZavadyAOpravy() {
  return (
    <>
      <Perex>
        Un coup de fil le samedi soir : « Le chauffe-eau fuit. » Ou un e-mail le lundi : « La prise de la cuisine ne marche plus. »
        Les défauts font partie de la location et on ne peut pas les éviter. Mais on peut savoir à l’avance ce qui relève de vous
        et ce qui relève du locataire, à quelle vitesse vous devez agir et ce qui se passe si vous ne le faites pas.
      </Perex>

      <Shrnuti>
        <li>C’est vous qui maintenez l’appartement et l’immeuble en état d’être utilisés. Le locataire ne paie que l’entretien courant et les menues réparations.</li>
        <li>Le locataire doit signaler le défaut : immédiatement s’il est urgent, sans retard injustifié dans les autres cas.</li>
        <li>Vous devez réparer dans un délai raisonnable. Sinon, le locataire peut faire réparer à vos frais ou demander une réduction de loyer.</li>
        <li>Ce que le locataire a cassé, il le répare, ou vous le réparez à ses frais.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Qui répare quoi</H2>
      <P>
        La règle figure au <Zakon>§ 2257</Zakon> du Code civil. Pendant la durée du bail, le bailleur maintient
        l’appartement et l’immeuble en état d’être utilisés. Le locataire effectue et paie <strong>uniquement</strong> l’entretien
        courant et les menues réparations (drobné opravy) liées à l’usage de l’appartement. Tout le reste est pour vous.
      </P>
      <Tabulka
        hlavicka={['Qui', 'Quoi', 'Exemples']}
        radky={[
          ['Locataire', 'entretien courant', 'peinture, nettoyage des évacuations, changement de pile du détecteur de fumée, nettoyage de la hotte'],
          ['Locataire', 'menues réparations figurant sur la liste du règlement', 'poignées, serrures, interrupteurs, prises, siphons, robinets et douches'],
          ['Locataire', 'autres réparations jusqu’à 1 500 CZK', 'réparation du lave-vaisselle ou du lave-linge si elle reste sous le plafond'],
          ['Vous', 'tout le reste', 'remplacement du chauffe-eau, réparation des canalisations, radiateurs, fenêtres, réparation de plus de 1 500 CZK'],
          ['Vous', 'les menues réparations au-delà du plafond annuel', 'ce qui dépasse 150 CZK par m² de surface de plancher et par an'],
        ]}
      />
      <P>
        Les plafonds s’appliquent depuis le 1er janvier 2026 selon le règlement du gouvernement n° 308/2015 Sb., tel que modifié par le règlement
        n° 493/2025 Sb. Ce qu’est exactement une menue réparation, comment se calcule le plafond annuel et pourquoi les radiateurs
        ne sont jamais à la charge du locataire, nous l’expliquons dans l’article
        sur les <OdkazClanek slug="drobne-opravy">menues réparations</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Le bail ne vous permet pas de reporter davantage sur le locataire. Les stipulations qui restreignent les droits du locataire
          d’un logement sont réputées non écrites (<Zakon>§ 2235, alinéa 1</Zakon>). La phrase « le locataire paie toutes les réparations »
          ne vaut donc rien, et les réparations au-delà du cadre légal restent à votre charge.
        </p>
      </Ramecek>

      <H2 id="oznameni">Comment et quand le locataire doit signaler un défaut</H2>
      <P>
        L’obligation de signaler les défauts découle de la loi (<Zakon>§ 2264, alinéa 1</Zakon>) :
      </P>
      <Seznam>
        <Polozka>
          un dégât ou un défaut auquel il faut remédier sans délai, il le signale <strong>immédiatement</strong>.
          Typiquement une fuite d’eau, une fuite de gaz, une installation électrique qui fait des étincelles,
        </Polozka>
        <Polozka>
          un autre défaut qui empêche d’habiter normalement, il le signale <strong>sans retard injustifié</strong>.
        </Polozka>
      </Seznam>
      <P>
        En cas de défaut urgent, le locataire doit en outre faire ce qu’on peut raisonnablement attendre de lui pour éviter
        un dommage supplémentaire : couper l’eau, abaisser le disjoncteur. Vous lui remboursez les frais utilement engagés, sauf s’il a
        lui-même causé le défaut (<Zakon>§ 2264, alinéa 2</Zakon>).
      </P>
      <P>
        Un signalement tardif a des conséquences pour le locataire. S’il ne signale pas un défaut sans retard injustifié
        après avoir pu le découvrir en faisant preuve de diligence, il n’a pas droit au remboursement des frais. Et s’il le
        répare ensuite lui-même, il n’a pas droit non plus à une réduction de loyer (<Zakon>§ 2265, alinéa 3</Zakon>).
      </P>
      <P>
        La loi n’impose aucune forme pour le signalement. Précisez donc dans le bail où
        et comment : un e-mail avec photo pour les défauts courants, le téléphone pour les sinistres. Vous pourrez ainsi prouver
        plus tard quand vous avez eu connaissance du défaut.
      </P>

      <H2 id="lhuta">Dans quel délai devez-vous réparer</H2>
      <P>
        Le bailleur remédie au dégât ou au défaut « dans un délai raisonnable » après que le locataire le lui a
        signalé (<Zakon>§ 2265, alinéa 1</Zakon>). La loi ne fixe aucun délai en jours. Le caractère raisonnable
        s’apprécie selon la gêne que le défaut cause dans le logement et la rapidité avec laquelle on peut raisonnablement le réparer.
      </P>
      <Tabulka
        hlavicka={['Défaut', 'Réaction raisonnable']}
        radky={[
          ['Fuite d’eau ou de gaz, électricité coupée dans tout l’appartement', 'tout de suite, le jour même'],
          ['Pas de chauffage ni d’eau chaude en hiver', 'en quelques jours, pas en semaines'],
          ['Réfrigérateur ou lave-linge cassé, cuisinière en panne', 'de quelques jours à quelques semaines'],
          ['Défaut esthétique, carreau fendu, fenêtre qui frotte', 'quelques semaines sans problème, après accord'],
        ]}
      />
      <P>
        Ce tableau est un repère pratique, pas une norme légale. Si l’artisan n’a pas de créneau ou qu’on attend
        une pièce, dites-le au locataire. Le tribunal apprécie le caractère raisonnable selon les circonstances, et un effort documenté
        pour réparer vite joue en votre faveur.
      </P>
      <H3>Le locataire doit tolérer les réparations nécessaires</H3>
      <P>
        Une réparation qui ne peut pas être reportée après la fin du bail doit être tolérée par le locataire, même si elle lui
        cause des désagréments (<Zakon>§ 2210, alinéa 1</Zakon>). Si elle dure de façon déraisonnable ou
        gêne l’usage au-delà de la mesure habituelle, le locataire a droit à une réduction de loyer en fonction de la durée
        et de l’ampleur de la réparation (<Zakon>§ 2210, alinéa 2</Zakon>). Une rénovation de salle de bains de trois semaines ne passe donc
        en général pas sans réduction.
      </P>

      <H2 id="nekonas">Si vous ne réparez pas : réparation par le locataire et réduction de loyer</H2>
      <P>
        Si vous ne remédiez pas au défaut correctement et sans retard injustifié, le locataire peut y remédier lui-même
        et demander le remboursement des frais justifiés, ou une réduction de loyer. Ce n’est pas le cas si le défaut
        n’est pas substantiel (<Zakon>§ 2265, alinéa 2</Zakon>).
      </P>
      <Seznam>
        <Polozka>
          <strong>Compensation avec le loyer.</strong> Ce que le locataire vous réclame, il peut le compenser
          avec le loyer, jusqu’à concurrence d’un mois de loyer au maximum (<Zakon>§ 2208, alinéa 2</Zakon>).
          Ne vous attendez donc pas à recevoir le loyer complet après un défaut resté sans suite.
        </Polozka>
        <Polozka>
          <strong>Délai de six mois.</strong> Le locataire doit faire valoir sa créance dans les six mois suivant
          le moment où il a découvert ou aurait pu découvrir le défaut. S’il la fait valoir plus tard et que vous l’objectez,
          le tribunal ne la lui accordera pas (<Zakon>§ 2208, alinéa 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Résiliation sans préavis.</strong> Si vous ne remédiez pas au défaut même dans un délai supplémentaire,
          que le locataire ne l’a pas causé et qu’il s’agit d’un manquement grave à vos obligations, il peut résilier le bail sans
          préavis (<Zakon>§ 2266</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          En novembre, le locataire signale que le chauffe-eau ne fonctionne pas. Vous repoussez pendant deux semaines. Le locataire
          appelle un plombier, la réparation coûte 4 800 CZK, et sur un loyer de 15 000 CZK il ne paie que 10 200 CZK
          en expliquant qu’il a compensé la réparation. La réparation dépasse 1 500 CZK et le chauffe-eau ne figure pas parmi les menues
          réparations de la liste : elle est donc pour vous. Le locataire a signalé à temps et vous n’avez pas agi. La compensation
          est valable et vous perdriez très probablement un litige.
        </p>
      </Ramecek>
      <P>
        La loi ne fixe pas de pourcentage pour la réduction de loyer. Ce qui compte, c’est l’ampleur et la durée de la gêne
        causée par le défaut. Le plus économique est de vous mettre d’accord vous-même et d’avoir l’accord par écrit, par exemple
        dans un e-mail.
      </P>

      <H2 id="havarie">Sinistre et accès à l’appartement</H2>
      <P>
        En temps normal, vous devez annoncer une visite ou une réparation au locataire dans un délai raisonnable. Il doit alors
        vous permettre, dans la mesure nécessaire, la visite et l’accès pour la réparation ou l’entretien
        (<Zakon>§ 2219, alinéa 1</Zakon>). Un avis préalable n’est pas requis lorsqu’il est nécessaire
        d’éviter un dommage ou qu’il y a péril en la demeure. Si les réparations causent au locataire
        plus que des désagréments mineurs, il a droit à une réduction de loyer (<Zakon>§ 2219, alinéa 2</Zakon>).
      </P>
      <Seznam cislovany>
        <Polozka>Appelez le locataire. Même si l’avis n’est pas nécessaire, sa présence est la solution la plus sûre pour les deux parties.</Polozka>
        <Polozka>S’il est injoignable et que de l’eau s’écoule de l’appartement ou qu’on sent le gaz, appelez les pompiers ou le service d’urgence du fournisseur.</Polozka>
        <Polozka>Si vous entrez seul, prenez un témoin, par exemple un voisin, et limitez-vous au strict nécessaire.</Polozka>
        <Polozka>Prenez tout en photo et écrivez tout de suite au locataire ce qui s’est passé, quand vous étiez dans l’appartement et ce que vous avez fait.</Polozka>
      </Seznam>
      <P>
        En dehors d’un sinistre, n’entrez pas dans l’appartement sans l’accord du locataire, même si vous avez les clés. Pendant
        le bail, c’est son domicile. Le <Zakon>§ 2269</Zakon> aide aussi : si le locataire doit s’absenter plus de
        deux mois et que l’appartement sera difficilement accessible, il doit vous en informer et désigner une personne qui, en cas
        de nécessité, assurera l’accès. S’il ne désigne personne, c’est le bailleur qui joue ce rôle.
      </P>
      <P>
        En cas de sinistre, il vaut la peine de consulter votre <OdkazHeslo slug="pojisteni-nemovitosti">assurance
        habitation</OdkazHeslo>. Elle couvre souvent un dégât des eaux chez le voisin ou une canalisation éclatée, mais l’assureur
        voudra des photos et une déclaration rapide.
      </P>

      <H2 id="zavinil">Quand le locataire a causé le défaut</H2>
      <P>
        Un lavabo cassé par la chute d’un flacon, un trou brûlé dans le plan de travail, une évacuation bouchée par la graisse. Ce ne sont pas
        des défauts que vous devez réparer. Les dégâts dont le locataire est responsable, c’est à lui d’y remédier. S’il
        ne le fait pas, vous les réparez à ses frais (<Zakon>§ 2267</Zakon>).
      </P>
      <Seznam>
        <Polozka>Invitez d’abord le locataire par écrit à réparer les dégâts et donnez-lui un délai raisonnable.</Polozka>
        <Polozka>S’il n’agit pas, faites faire la réparation et envoyez-lui la facture avec une demande de paiement.</Polozka>
        <Polozka>
          Ce qu’il ne paie pas, vous pouvez l’imputer à la fin du bail
          sur le <OdkazHeslo slug="jistota">dépôt de garantie</OdkazHeslo> (jistota). Plus d’informations dans l’article
          sur le <OdkazClanek slug="jistota-kauce">dépôt de garantie et sa restitution</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Attention à la différence entre un dégât et l’<OdkazHeslo slug="bezne-opotrebeni">usure normale</OdkazHeslo>.
        Si le lave-linge rend l’âme après dix ans, le locataire n’y est pour rien et c’est vous qui achetez le nouveau. Qui est
        responsable du défaut, cela se prouve en cas de litige. Sans photos de l’état de l’appartement à l’entrée dans les lieux, c’est parole contre parole.
      </P>

      <H2 id="dokumentace">Communication et documentation</H2>
      <P>
        La plupart des litiges sur les réparations ne naissent pas d’une question d’argent, mais du fait que les parties se souviennent différemment
        de qui a dit quoi et quand. Quelques habitudes qui vous épargneront des nerfs :
      </P>
      <Seznam>
        <Polozka>
          <strong>Répondez tout de suite, même sans solution.</strong> « Merci, c’est noté, j’appelle le plombier
          demain » prouve que vous agissez.
        </Polozka>
        <Polozka>
          <strong>Convenez des rendez-vous par écrit.</strong> Un SMS ou un e-mail avec la date et l’heure de passage
          de l’artisan vaut avis préalable au sens du § 2219.
        </Polozka>
        <Polozka>
          <strong>Conservez les factures et les photos avant et après la réparation.</strong> Elles servent en cas de litige sur le dépôt de garantie
          et pour les impôts, car les réparations que vous payez sont déductibles si vous déclarez vos frais
          réels. Plus d’informations dans l’article sur l’<OdkazClanek slug="dane-z-pronajmu">imposition des revenus locatifs</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Pour les menues réparations, surveillez le plafond annuel.</strong> Quand le locataire paie sa troisième menue
          réparation de l’année, vous devez savoir combien il a déjà payé.
        </Polozka>
        <Polozka>
          <strong>Traitez un défaut récurrent à la racine.</strong> Une troisième réparation du même chauffe-eau en un an
          est un signal pour le remplacer, pas pour le réparer encore.
        </Polozka>
      </Seznam>
      <P>
        Inscrivez dans le bail la procédure de signalement des défauts, l’accès à l’appartement et les menues réparations. Ce qui ne doit
        pas non plus y manquer, vous le trouverez dans l’article sur le <OdkazClanek slug="najemni-smlouva">bail</OdkazClanek>.
        La moisissure est un chapitre à part parmi les défauts ; nous y consacrons
        l’article <OdkazClanek slug="plisen-v-byte">Moisissure dans un appartement loué</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          Dans Housio, vous enregistrez pour chaque appartement les dépenses avec facture et catégorie, et vous savez donc combien
          les réparations vous ont coûté. Pour chaque bien, vous conservez des documents et des notes avec des tâches, par exemple « commander
          le ramoneur », et dans l’onglet des contrôles, vous voyez quand le prochain contrôle est nécessaire.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 décembre 2026" zdroje={META.zdroje} />
    </>
  )
}
