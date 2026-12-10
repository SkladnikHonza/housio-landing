import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'souhlas-s-podnajmem',
  nadpis: 'Accord à la sous-location en Tchéquie : un mois de silence vaut accord',
  perex: 'Le locataire a demandé par écrit votre accord pour une sous-location et vous avez remis la réponse à plus tard. Au bout d’un mois, l’accord est acquis, même si vous n’avez rien signé. Comment fonctionne ce délai, quand il ne court pas et que répondre si vous voulez bien donner votre accord — mais sous conditions.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 7,
  sekce: [
    { id: 'lhuta', nadpis: 'Un mois de silence vaut accord' },
    { id: 'kdy-nebezi', nadpis: 'Quand le délai ne court pas' },
    { id: 'odmitnout', nadpis: 'Comment refuser votre accord' },
    { id: 'podminky', nadpis: 'Un accord sous conditions' },
    { id: 'co-dal', nadpis: 'Ce qu’il faut surveiller en cas de sous-location' },
  ],
  faq: [
    {
      otazka: 'L’accord est-il vraiment acquis si je ne réponds pas à la demande ?',
      odpoved: 'Oui. Selon le § 2275, alinéa 2, du Code civil, l’accord est réputé donné si le bailleur ne se prononce pas sur la demande écrite dans un délai d’un mois. L’exception est le cas où une interdiction de sous-location a été convenue dans le bail.',
    },
    {
      otazka: 'La demande d’accord doit-elle être écrite ?',
      odpoved: 'Oui, la loi exige la forme écrite pour la demande comme pour l’accord. Une demande orale ne déclenche donc pas le délai d’un mois — mais s’y fier est risqué, car un e-mail est généralement considéré comme un écrit.',
    },
    {
      otazka: 'Puis-je interdire complètement la sous-location dans le bail ?',
      odpoved: 'Une interdiction de sous-location peut être convenue, et elle a pour effet d’écarter la règle de l’accord tacite. Elle ne s’applique toutefois pas à la sous-location d’une partie de l’appartement où le locataire habite lui-même durablement — ce droit lui est donné directement par la loi.',
    },
    {
      otazka: 'À partir de quand le mois est-il compté ?',
      odpoved: 'À partir de la réception de la demande, pas de son envoi. Si le locataire vous envoie la demande par e-mail, le délai court à partir du moment où elle est entrée dans votre sphère — en pratique, dès sa réception dans votre boîte, pas dès sa lecture.',
    },
    {
      otazka: 'Et si je donne mon accord et que le sous-locataire abîme l’appartement ?',
      odpoved: 'C’est le locataire qui vous en répond, pas le sous-locataire. Vous n’avez pas de relation contractuelle avec le sous-locataire ; vous réglez donc le dommage avec le locataire et pouvez le retenir sur le dépôt de garantie. Cela vaut que vous ayez donné votre accord ou non.',
    },
  ],
  zdroje: ['§ 2274 à § 2278 du Code civil'],
}

export default function SouhlasSPodnajmem() {
  return (
    <>
      <Perex>
        La plupart des bailleurs ignorent qu’ils doivent répondre à une demande de sous-location
        (podnájem). Sinon, c’est la loi qui répond à leur place — et elle répond oui.
      </Perex>

      <Shrnuti>
        <li>La demande comme l’accord doivent être écrits.</li>
        <li>Si vous ne répondez pas dans le mois, l’accord est réputé donné.</li>
        <li>Une interdiction de sous-location convenue dans le bail écarte cette règle.</li>
        <li>La sous-location d’une partie de l’appartement où habite le locataire ne requiert aucun accord.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="lhuta">Un mois de silence vaut accord</H2>
      <P>
        Le <Zakon>§ 2275</Zakon>, alinéa 2, est court et a une conséquence désagréable pour le bailleur :
        la demande d’accord comme l’accord lui-même exigent la forme écrite, et si le bailleur ne se
        prononce pas sur la demande dans un délai d’un mois, <strong>l’accord est réputé donné</strong>.
      </P>
      <P>
        Vous n’avez donc pas le droit de vous taire. Dans ce cas précis, le silence vaut accord.
      </P>
      <Ramecek druh="priklad">
        <p>
          Le 3 mars, vous recevez un e-mail : « J’ai déménagé à Brno pour le travail, je souhaiterais
          sous-louer l’appartement à un collègue jusqu’à la fin du bail. Je vous demande votre accord. »
          Vous ne répondez pas, parce que vous voulez y réfléchir, puis vous oubliez.<br />
          Le 4 avril, l’accord est acquis. Le locataire peut sous-louer l’appartement et vous n’y pouvez
          rien — vous ne pouvez plus lui reprocher une sous-location sans accord.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Le délai court à partir de la <strong>réception</strong> de la demande, pas de sa lecture.
          Un e-mail arrivé dans une boîte que vous consultez une fois tous les quinze jours déclenche
          le délai tout autant.
        </p>
      </Ramecek>

      <H2 id="kdy-nebezi">Quand le délai ne court pas</H2>
      <Tabulka
        hlavicka={['Situation', 'Le délai d’un mois court-il ?']}
        radky={[
          ['Demande de sous-location de l’appartement entier, sans interdiction dans le bail', 'oui — silence = accord'],
          ['Une interdiction de sous-location est convenue dans le bail', 'non — le silence ne vaut pas accord'],
          ['Sous-location d’une partie de l’appartement, le locataire y habite', 'aucun accord n’est requis'],
          ['Demande orale', 'la loi exige la forme écrite'],
        ]}
      />
      <P>
        C’est à cause de la deuxième ligne qu’il vaut la peine d’avoir une interdiction de
        sous-location dans le bail — même si vous savez que vous donnerez probablement votre accord.
        Il ne s’agit pas d’empêcher la sous-location, mais de faire en sorte que ce soit votre réponse
        qui décide, et non le calendrier.
      </P>
      <P>
        La troisième ligne rappelle ce qu’une interdiction ne couvrira jamais : la sous-location d’une
        partie de l’appartement où le locataire habite lui-même durablement lui est permise directement
        par le <Zakon>§ 2274</Zakon>. Les différences entre les deux situations sont détaillées dans
        l’<OdkazClanek slug="podnajem">article sur la sous-location</OdkazClanek>.
      </P>

      <H2 id="odmitnout">Comment refuser votre accord</H2>
      <P>
        La loi ne vous oblige pas à motiver votre refus. Il suffit de vous prononcer dans le délai,
        et par écrit. D’un point de vue pratique, une motivation est toutefois utile — elle réduit le
        risque que le locataire sous-loue quand même.
      </P>
      <Ramecek druh="vzor">
        <p>
          « En réponse à votre demande du 3 mars 2026 visant à obtenir mon accord pour la sous-location
          de l’appartement, je vous informe que je ne donne pas mon accord. Le bail a été conclu en
          considération de votre personne et ne prévoit pas la cession de l’appartement à un tiers.
          J’attire votre attention sur le fait que la sous-location de l’appartement sans l’accord du
          bailleur constitue, selon le § 2276 du Code civil, un manquement grave aux obligations du
          locataire. »
        </p>
      </Ramecek>
      <P>
        Envoyez-le de façon à pouvoir prouver la réception. Pour un e-mail, conservez le message
        envoyé ; pour un courrier, envoyez-le en recommandé.
      </P>

      <H2 id="podminky">Un accord sous conditions</H2>
      <P>
        Entre « oui » et « non », il existe une troisième option que l’on utilise peu : un accord
        pour une personne précise et à des conditions précises. C’est en général plus raisonnable
        qu’un refus — un locataire qui a déménagé utilisera l’appartement d’une façon ou d’une autre.
      </P>
      <Ramecek druh="vzor">
        <p>
          « Je donne mon accord à la sous-location de l’appartement à M. Jan Novák, né le …, jusqu’à la
          fin du bail. Cet accord vaut exclusivement pour la personne désignée ; une sous-location à une
          autre personne requiert un nouvel accord. Le locataire reste responsable envers le bailleur
          de l’exécution de toutes les obligations découlant du bail, y compris le paiement du loyer et
          la réparation des dommages. Le locataire remettra au bailleur une copie du contrat de
          sous-location dans les 14 jours suivant sa conclusion. »
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>Une personne précise.</strong> Un accord général « à la sous-location » vous fait
          perdre le contrôle sur qui va se succéder dans l’appartement.
        </Polozka>
        <Polozka>
          <strong>Une limitation à la durée du bail.</strong> Selon le <Zakon>§ 2277</Zakon>, la
          sous-location prend fin de toute façon avec le bail, mais c’est plus clair par écrit — surtout
          pour le sous-locataire, qui verra le contrat.
        </Polozka>
        <Polozka>
          <strong>La remise du contrat de sous-location.</strong> Vous saurez à quel prix on habite
          votre appartement et qui s’y trouve.
        </Polozka>
      </Seznam>

      <H2 id="co-dal">Ce qu’il faut surveiller en cas de sous-location</H2>
      <Seznam>
        <Polozka>
          <strong>Les provisions pour charges.</strong> Si le nombre d’occupants change, elles ne
          collent plus. L’eau et les déchets sont
          <OdkazHeslo slug="rozuctovani"> répartis</OdkazHeslo> selon le nombre de personnes, et un
          solde à payer se recouvre plus difficilement qu’une provision plus élevée.
        </Polozka>
        <Polozka>
          <strong>Le dépôt de garantie couvre la dette du locataire.</strong> Le sous-locataire ne vous
          doit juridiquement rien — il doit au locataire. Sur le <OdkazClanek slug="jistota-kauce">dépôt de garantie</OdkazClanek>, vous
          retenez donc ce que doit le locataire, y compris les dommages causés par le sous-locataire.
        </Polozka>
        <Polozka>
          <strong>Ne traitez pas le sous-locataire comme un locataire.</strong> N’acceptez pas de
          paiements directement de sa part et ne convenez pas avec lui des conditions d’usage. Cela
          pourrait donner l’impression qu’un bail est né entre vous.
        </Polozka>
        <Polozka>
          <strong>L’hébergement de courte durée n’est pas une sous-location.</strong> C’est un service
          d’hébergement avec d’autres obligations, et il s’exclut séparément dans le bail —
          voir l’<OdkazClanek slug="kratkodoby-pronajem">article sur la location de courte durée</OdkazClanek>.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Enregistrez l’accord à la sous-location et le contrat de sous-location avec le bail dans
          Housio. Dans deux ans, quand il faudra savoir qui habitait vraiment l’appartement et depuis
          quand, ce sera le seul endroit où vous le trouverez.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 octobre 2026" zdroje={META.zdroje} />
    </>
  )
}
