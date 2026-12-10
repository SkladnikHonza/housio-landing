import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'evidencni-list',
  nadpis: 'Fiche de loyer (evidenční list) en Tchéquie : à quoi elle sert et que mettre dedans',
  perex: 'La seule annexe du bail que vous pouvez modifier sans avenant — à condition que le bail y renvoie correctement. Ce qu’elle doit contenir, quand en établir une nouvelle et quelle phrase du bail fait toute la différence.',
  tema: 'najemne',
  datum: '2026-10-01',
  minut: 6,
  sekce: [
    { id: 'co', nadpis: 'Ce que c’est et pourquoi la tenir' },
    { id: 'veta', nadpis: 'La clause du bail sans laquelle ce n’est qu’un bout de papier' },
    { id: 'obsah', nadpis: 'Ce que doit contenir la fiche de loyer' },
    { id: 'kdy', nadpis: 'Quand en établir une nouvelle' },
    { id: 'doruceni', nadpis: 'Comment la remettre' },
  ],
  faq: [
    {
      otazka: 'La fiche de loyer est-elle obligatoire ?',
      odpoved: 'Non. Pour un bail régi par le Code civil, elle n’a aucun fondement légal — elle date de l’époque des loyers réglementés. C’est une annexe facultative du bail, mais très pratique au quotidien.',
    },
    {
      otazka: 'Puis-je m’en servir pour augmenter le loyer ?',
      odpoved: 'La fiche de loyer ne fait qu’inscrire le montant que vous avez valablement convenu ou imposé. L’augmentation du loyer obéit à ses propres règles, et établir une nouvelle fiche ne suffit pas à l’augmenter.',
    },
    {
      otazka: 'Le locataire doit-il la signer ?',
      odpoved: 'Pour la première fiche, la signature des deux parties est utile, car elle fait partie du bail. Pour les modifications ultérieures des provisions, une notification écrite motivée suffit, si le bail le permet.',
    },
    {
      otazka: 'Quelle différence entre la fiche de loyer et l’échéancier des paiements ?',
      odpoved: 'La fiche de loyer est un document convenu pour l’appartement. L’échéancier des paiements (předpis plateb) est ce qui en découle pour un mois donné. Dans votre suivi, il est pratique d’avoir les deux — la fiche comme document et l’échéancier comme montant auquel on compare les paiements réels.',
    },
  ],
  zdroje: ['pratique selon la loi n° 67/2013 Sb. et les § 2235 et suivants du Code civil'],
}

export default function EvidencniList() {
  return (
    <>
      <Perex>
        La fiche de loyer (evidenční list nájemného) n’a aujourd’hui aucun fondement légal — elle
        date de l’époque des loyers réglementés. Pourtant, de nombreux bailleurs continuent de
        l’utiliser, et pour une bonne raison : c’est la seule annexe du bail que vous pouvez
        modifier sans avenant.
      </Perex>

      <Shrnuti>
        <li>Elle n’est pas obligatoire, mais vous évite un avenant au bail à chaque changement de provisions.</li>
        <li>Elle ne fonctionne que si le bail y renvoie expressément.</li>
        <li>Les provisions doivent y être détaillées service par service, pas en un seul montant.</li>
        <li>Elle ne permet pas d’augmenter le loyer — cela suit une procédure propre.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">Ce que c’est et pourquoi la tenir</H2>
      <P>
        La fiche de loyer est un récapitulatif d’une page qui détaille, pour un appartement donné,
        le loyer, chacune des provisions pour charges (zálohy na služby) et le nombre de personnes
        servant au calcul des provisions. Le bail y renvoie, ce qui en fait une partie intégrante.
      </P>
      <P>
        L’avantage est purement pratique. Quand le prix de l’eau change ou qu’une personne de plus
        s’installe dans l’appartement, vous n’avez pas à signer d’avenant au bail — vous établissez
        une nouvelle fiche avec sa date d’effet, vous l’envoyez au locataire et vous pouvez prouver
        à partir de quand quelles provisions s’appliquent.
      </P>

      <H2 id="veta">La clause du bail sans laquelle ce n’est qu’un bout de papier</H2>
      <Ramecek druh="vzor">
        <p>
          « Le montant du loyer et des provisions pour charges figure dans la fiche de loyer annexée
          au présent bail. Le bailleur est en droit de modifier le montant des provisions pour charges
          en cas de changement du prix d’un service, du volume de consommation ou du nombre de
          personnes occupant l’appartement ; il communique le nouveau montant au locataire par écrit,
          en indiquant le motif, au moins un mois civil avant sa date d’effet. »
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Sans une telle clause, une nouvelle fiche de loyer n’est qu’un bout de papier et vous devez
          modifier les provisions par un avenant que le locataire signe. S’il refuse de le signer,
          les provisions d’origine continuent de s’appliquer.
        </p>
      </Ramecek>

      <H2 id="obsah">Ce que doit contenir la fiche de loyer</H2>
      <Tabulka
        hlavicka={['Rubrique', 'Pourquoi elle y figure']}
        radky={[
          ['Désignation de l’appartement', 'Adresse, numéro du lot, surface habitable — pour la répartition au prorata de la surface'],
          ['Locataire et nombre de personnes', 'L’eau et les déchets sont répartis selon le nombre de personnes'],
          ['Loyer à part', 'Séparé des provisions, pour les impôts comme pour la régularisation'],
          ['Provisions service par service', 'Un montant global ne permet pas de faire la régularisation'],
          ['Paiement mensuel total', 'Ce que le locataire doit verser'],
          ['Date d’effet', 'À partir de quand les nouveaux montants s’appliquent'],
        ]}
      />
      <Ramecek druh="priklad">
        <p><strong>Fiche de loyer au 1er janvier 2026 — appartement 2+kk, Opavská 3, Krnov, 2 personnes, 54 m²</strong></p>
        <p>
          Loyer 20 000 · chauffage 1 800 · eau chaude 800 · eau froide 600 · électricité des parties
          communes 150 · déchets 200 · ascenseur et ménage 450
        </p>
        <p>
          Total mensuel <strong>24 000 CZK</strong>, payable le 15 du mois.
          Les provisions correspondent à la régularisation de l’année 2025 majorée de 8 %.
        </p>
      </Ramecek>
      <P>
        Détailler les provisions est plus important qu’il n’y paraît. Si la fiche indique seulement
        « provisions 4 000 CZK », vous n’avez aucune base pour la <OdkazClanek slug="vyuctovani-sluzeb">régularisation des charges</OdkazClanek> et
        le locataire est parfaitement en droit de demander combien de cette somme est allé au chauffage.
      </P>

      <H2 id="kdy">Quand en établir une nouvelle</H2>
      <Seznam>
        <Polozka>après la régularisation annuelle, quand les provisions sont manifestement insuffisantes ou inutilement élevées,</Polozka>
        <Polozka>quand le nombre de personnes dans l’appartement change,</Polozka>
        <Polozka>quand le fournisseur change ses prix ou que la copropriété (společenství vlastníků) modifie les provisions qu’elle appelle,</Polozka>
        <Polozka>quand le loyer change — mais attention, <OdkazClanek slug="zvyseni-najmu">l’augmentation suit ses propres règles</OdkazClanek> et la fiche de loyer ne fait que l’inscrire.</Polozka>
      </Seznam>

      <H2 id="doruceni">Comment la remettre</H2>
      <P>
        Par écrit, et de façon à pouvoir prouver la remise — en recommandé, par boîte de données
        (datová schránka) ou contre signature sur un second exemplaire. Laissez au locataire un délai
        raisonnable, typiquement à partir du début du mois suivant, jamais rétroactivement. Et indiquez
        toujours le motif du changement ; « parce que » n’est pas un motif, « la régularisation de
        l’année 2025 a fait apparaître un solde à payer de 7 600 CZK » en est un.
      </P>

      <Ramecek druh="housio">
        <p>
          Dans Housio, vous saisissez le loyer et chacune des provisions du bien sous forme de modèle
          de bail. C’est à partir de lui qu’est composé l’échéancier de chaque mois, de sorte que la
          fiche de loyer comme la régularisation reposent sur les mêmes chiffres que les paiements
          mensuels. Quand vous modifiez les provisions, les nouvelles s’appliquent à partir de la date
          que vous indiquez — les mois précédents restent tels qu’ils ont réellement été.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1er octobre 2026" zdroje={META.zdroje} />
    </>
  )
}
