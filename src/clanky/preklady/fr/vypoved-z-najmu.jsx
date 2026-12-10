import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vypoved-z-najmu',
  nadpis: 'Donner congé au locataire en Tchéquie : motifs, délais, mentions obligatoires',
  perex: 'Quand un préavis de trois mois suffit, quand le bail peut prendre fin immédiatement et pourquoi la plupart des congés sont nuls à cause d’une seule phrase manquante. Avec la marche à suivre et un modèle.',
  tema: 'problemy',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 10,
  sekce: [
    { id: 'kdo', nadpis: 'Qui peut donner congé et à quelles conditions' },
    { id: 'duvody', nadpis: 'Les motifs de congé avec préavis de trois mois' },
    { id: 'okamzita', nadpis: 'Le congé sans préavis' },
    { id: 'nalezitosti', nadpis: 'Ce que doit contenir le congé' },
    { id: 'namitky', nadpis: 'Les objections du locataire et le tribunal' },
    { id: 'vyklizeni', nadpis: 'Et si le locataire ne part pas' },
    { id: 'chyby', nadpis: 'Les erreurs les plus fréquentes' },
  ],
  faq: [
    {
      otazka: 'Puis-je donner congé dans un bail à durée déterminée ?',
      odpoved: 'Uniquement pour des motifs légaux, comme pour un bail à durée indéterminée. Le motif « j’ai besoin de l’appartement pour moi ou pour un proche » ne s’applique toutefois pas à un bail à durée déterminée — il est réservé au bail à durée indéterminée.',
    },
    {
      otazka: 'Dois-je avertir le locataire avant de lui donner congé ?',
      odpoved: 'En cas de manquement à ses obligations, oui. Avant un congé sans préavis, vous devez mettre le locataire en demeure de faire cesser le comportement fautif ou la situation illicite. Sans mise en demeure, le tribunal annule en règle générale le congé.',
    },
    {
      otazka: 'À partir de quand court le préavis ?',
      odpoved: 'Le préavis de trois mois court à partir du premier jour du mois civil qui suit le mois au cours duquel le congé est parvenu à l’autre partie. Un congé remis le 20 mai signifie donc la fin du bail au 31 août.',
    },
    {
      otazka: 'Et si le locataire ne retire pas le congé ?',
      odpoved: 'Ce qui compte, c’est que le congé soit parvenu à son destinataire, pas qu’il l’ait retiré. Un envoi distribué à l’adresse de l’appartement est en règle générale réputé parvenu, même si le destinataire ne va pas le chercher. C’est pourquoi il est important d’envoyer à la bonne adresse et de pouvoir prouver la remise.',
    },
    {
      otazka: 'Puis-je changer la serrure du locataire ou couper l’eau ?',
      odpoved: 'Non. C’est une forme de justice privée que la loi n’autorise pas, et vous vous retrouveriez dans le rôle de celui qui viole le droit — y compris avec des dommages et intérêts à payer. L’expulsion relève du tribunal, puis de l’huissier de justice (exekutor).',
    },
  ],
  zdroje: ['§ 2286 à § 2296 du Code civil'],
}

export default function VypovedZNajmu() {
  return (
    <>
      <Perex>
        Le congé (výpověď) dans un bail d’habitation est l’un des rares domaines où une erreur de forme
        coûte trois mois. La loi protège le locataire en tant que partie faible et lui donne le droit
        de faire contrôler le congé par un tribunal — c’est pourquoi les motifs et les mentions
        obligatoires sont précisément définis.
      </Perex>

      <Shrnuti>
        <li>Le locataire peut mettre fin à un bail à durée indéterminée sans motif ; vous, vous avez toujours besoin d’un motif légal.</li>
        <li>Le congé doit être écrit, indiquer le motif et informer du droit de formuler des objections — sinon il est nul.</li>
        <li>Le préavis est de trois mois et court à partir du premier jour du mois suivant.</li>
        <li>En cas de dette d’au moins trois mois, on peut donner congé sans préavis, mais seulement après une mise en demeure.</li>
        <li>Le locataire dispose de deux mois pour demander au tribunal de contrôler le congé.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Qui peut donner congé et à quelles conditions</H2>
      <Tabulka
        hlavicka={['', 'Locataire', 'Bailleur']}
        radky={[
          ['Durée indéterminée', 'sans motif, 3 mois', 'uniquement pour un motif légal, 3 mois'],
          ['Durée déterminée', 'en cas de changement substantiel des circonstances', 'uniquement pour un motif légal'],
          ['Manquement particulièrement grave', '—', 'sans préavis, après mise en demeure'],
        ]}
      />
      <P>
        Le congé doit toujours parvenir à l’autre partie par écrit. Le principe de la réception
        s’applique : ce qui compte, c’est le moment où l’envoi est entré dans la sphère du destinataire,
        pas celui où il l’a retiré.
      </P>

      <H2 id="duvody">Les motifs de congé avec préavis de trois mois</H2>
      <P>
        Selon le <Zakon>§ 2288</Zakon>, vous pouvez donner congé si :
      </P>
      <Seznam>
        <Polozka><strong>le locataire a gravement manqué à ses obligations</strong> — typiquement des loyers ou charges impayés, une sous-location non déclarée, des dégradations de l’appartement ;</Polozka>
        <Polozka><strong>il a été condamné pour une infraction intentionnelle</strong> commise contre le bailleur, un membre de son foyer, une personne habitant l’immeuble ou des biens d’autrui dans l’immeuble ;</Polozka>
        <Polozka><strong>l’appartement doit être libéré</strong>, parce qu’il faut, pour un motif d’intérêt public, en disposer de telle sorte qu’il ne peut plus être utilisé ;</Polozka>
        <Polozka><strong>il existe un autre motif d’une gravité comparable</strong> justifiant le congé.</Polozka>
      </Seznam>
      <P>
        Dans un bail <strong>à durée indéterminée</strong>, vous pouvez en outre donner congé si vous avez
        besoin de l’appartement pour vous-même, pour votre conjoint qui a divorcé, ou pour un parent en
        ligne directe ou un frère ou une sœur. Attention : vous devez alors réellement utiliser
        l’appartement à cette fin — sinon, le locataire a droit à une indemnisation.
      </P>

      <H2 id="okamzita">Le congé sans préavis</H2>
      <P>
        Selon le <Zakon>§ 2291</Zakon>, vous pouvez donner congé sans préavis si le locataire manque à ses
        obligations <strong>de manière particulièrement grave</strong>. La loi cite elle-même :
      </P>
      <Seznam>
        <Polozka>le non-paiement du loyer et des charges pendant <strong>au moins trois mois</strong>,</Polozka>
        <Polozka>des dégradations graves ou irréparables de l’appartement ou de l’immeuble,</Polozka>
        <Polozka>le fait de causer d’autres dommages ou troubles graves au bailleur ou aux personnes habitant l’immeuble,</Polozka>
        <Polozka>l’utilisation illicite de l’appartement d’une autre manière ou à une autre fin que celle convenue.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>D’abord la mise en demeure, ensuite le congé.</strong> Avant un congé sans préavis,
          vous devez mettre le locataire en demeure de faire cesser le comportement fautif ou la
          situation illicite. Sans mise en demeure prouvable, le tribunal annule en règle générale le
          congé, même si la dette existe réellement.
        </p>
      </Ramecek>
      <P>
        Les trois mois de dette n’ont pas besoin d’être consécutifs — ce qui compte, c’est une dette
        totale correspondant à trois paiements mensuels. La marche à suivre face à un mauvais payeur
        est décrite dans l’article <OdkazClanek slug="neplatici-najemnik">sur le locataire qui ne paie pas</OdkazClanek>.
      </P>

      <H2 id="nalezitosti">Ce que doit contenir le congé</H2>
      <Seznam cislovany>
        <Polozka><strong>La forme écrite</strong> et la désignation des deux parties et de l’appartement.</Polozka>
        <Polozka><strong>Un motif de congé concret</strong>, décrit par les faits — pas seulement un renvoi à un paragraphe. « Loyers impayés de juin à août 2026 pour un montant de 60 000 CZK » est une description des faits ; « manquement grave aux obligations » n’en est pas une.</Polozka>
        <Polozka><strong>L’information sur le droit de formuler des objections</strong> et de demander au tribunal de contrôler le bien-fondé du congé. <strong>Sans cette information, le congé est nul</strong> — c’est la raison la plus fréquente pour laquelle les congés tombent.</Polozka>
        <Polozka><strong>La signature</strong> et une remise prouvable.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          « Information : vous avez le droit de formuler des objections contre ce congé et de demander
          au tribunal d’en contrôler le bien-fondé, dans un délai de deux mois à compter du jour où ce
          congé vous a été remis. »
        </p>
      </Ramecek>

      <H2 id="namitky">Les objections du locataire et le tribunal</H2>
      <P>
        Le locataire a le droit, dans les deux mois suivant la remise du congé, de demander au tribunal
        de contrôler si le congé est fondé. Jusqu’à la décision du tribunal, le bail suit son cours selon
        le préavis — le congé n’est donc pas suspendu, mais si le tribunal donne raison au locataire,
        le bail continue.
      </P>
      <P>
        Concrètement, mieux vaut ne pas compter sur une date de libération des lieux avant l’expiration
        de ce délai de deux mois.
      </P>

      <H2 id="vyklizeni">Et si le locataire ne part pas</H2>
      <Seznam cislovany>
        <Polozka><strong>Une mise en demeure écrite de libérer les lieux</strong>, avec une date et un avertissement concernant l’indemnité pour occupation de l’appartement sans titre. Envoyez-la au moins 14 jours avant de saisir le tribunal.</Polozka>
        <Polozka><strong>Une demande d’expulsion</strong> devant le tribunal d’arrondissement (okresní soud) du lieu de l’appartement. Depuis le 1er janvier 2026, le tribunal peut rendre une ordonnance d’expulsion sans audience — le locataire a alors 15 jours pour partir ou former opposition. Je détaille la procédure dans l’article <OdkazClanek slug="neplatici-najemnik">sur le locataire qui ne paie pas</OdkazClanek>.</Polozka>
        <Polozka><strong>L’exécution forcée de l’expulsion</strong>, menée par un huissier de justice (soudní exekutor) après une ordonnance ou un jugement définitif.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Changer les serrures, couper l’eau ou sortir les affaires du locataire, c’est se faire justice
          soi-même, ce qui est interdit. Vous vous retrouveriez dans la position de celui qui viole le
          droit — et à la dette du locataire s’ajouterait votre propre responsabilité pour les dommages.
        </p>
      </Ramecek>

      <H2 id="chyby">Les erreurs les plus fréquentes</H2>
      <Seznam>
        <Polozka>l’absence d’information sur le droit de formuler des objections,</Polozka>
        <Polozka>un motif formulé de manière générale, sans description des faits,</Polozka>
        <Polozka>un congé sans mise en demeure préalable,</Polozka>
        <Polozka>un motif de congé qui figure dans le bail, mais que la loi ne connaît pas,</Polozka>
        <Polozka>une remise non prouvée — un e-mail sans confirmation ne tient pas devant un tribunal,</Polozka>
        <Polozka>un préavis calculé à partir du jour de la remise au lieu du premier jour du mois suivant.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio conserve pour chaque bail l’échéancier et les paiements réellement reçus, mois par mois.
          Quand on en arrive au congé, la dette est justifiée mois après mois au lieu d’être reconstituée
          à partir de relevés — et le tableau de bord vous signale les mois impayés avant qu’ils ne
          deviennent trois.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 décembre 2026" zdroje={META.zdroje} />
    </>
  )
}
