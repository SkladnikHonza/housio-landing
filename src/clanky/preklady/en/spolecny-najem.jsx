import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'spolecny-najem',
  nadpis: 'Joint tenancy in the Czech Republic: several tenants on one lease and one leaves',
  perex: 'Three students on one lease look like a sure thing — they pay for each other. Until one leaves and the other two say they won’t pay for him. What the law really says and how to deal with it in advance.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'co-to-je', nadpis: 'What joint tenancy means' },
    { id: 'dluh', nadpis: 'Who owes you when one doesn’t pay' },
    { id: 'odchod', nadpis: 'One of the tenants wants to leave' },
    { id: 'vypoved', nadpis: 'Giving notice in a joint tenancy' },
    { id: 'manzele', nadpis: 'Spouses are a special case' },
    { id: 'smlouva', nadpis: 'What to agree in advance' },
  ],
  faq: [
    {
      otazka: 'Can I claim the whole rent from just one of the joint tenants?',
      odpoved: 'Only if you agreed a joint and several obligation in the lease. The law says joint tenants have the same rights and duties and that the provisions on partnership (společnost) apply by analogy — from which a divided obligation is generally inferred. Without an express clause, then, you can claim from one tenant their share, not the whole amount.',
    },
    {
      otazka: 'How does one of the joint tenants leave the lease?',
      odpoved: 'By agreement of all parties, i.e. an amendment signed by you and all the tenants. They cannot leave a joint tenancy on their own — there is one lease and it applies to everyone. A unilateral notice ends the whole lease, not just part of it.',
    },
    {
      otazka: 'Can a new flatmate join the lease?',
      odpoved: 'Yes. The law expressly provides for it: a person who joins the lease with the consent of the parties also becomes a joint tenant. In practice, that means an amendment signed by you and all the existing tenants.',
    },
    {
      otazka: 'Who do I return the deposit to when tenants leave one by one?',
      odpoved: 'You received the security deposit once and you return it once, at the end of the lease. Agree in the lease exactly to whom — otherwise at the end you’ll be settling a dispute between people you have nothing to do with. The simplest option is to specify one account for the refund.',
    },
    {
      otazka: 'Do I have to give notice to all joint tenants?',
      odpoved: 'Yes. There is one lease, so the notice must be delivered to each of them. If it isn’t delivered to one, the notice is invalid — and the three-month period only starts again after proper delivery to everyone.',
    },
    {
      otazka: 'Is a joint tenancy better than one tenant with subtenants?',
      odpoved: 'For you, usually yes: you have a contractual relationship with everyone who lives in the flat, and each of them is liable for what they use. With one tenant and subtenants, you only have a relationship with that tenant and you deal with everything through them.',
    },
  ],
  zdroje: ['§ 2270 and § 2271 of the Civil Code', '§ 745 and § 2272 of the Civil Code'],
}

export default function SpolecnyNajem() {
  return (
    <>
      <Perex>
        Joint tenancy (společný nájem) looks like insurance — if one doesn’t pay, the others make up the difference. But that
        doesn’t follow from the law automatically. You have to agree it, and most leases don’t deal with it.
      </Perex>

      <Shrnuti>
        <li>A joint tenancy arises when more than one person signs the lease.</li>
        <li>A joint and several obligation doesn’t follow from the law — it must be in the lease.</li>
        <li>One tenant can leave only by agreement, not on their own.</li>
        <li>Each of them must receive the notice, otherwise it’s invalid.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">What joint tenancy means</H2>
      <P>
        Under <Zakon>§ 2270</Zakon>, everyone who concludes a lease with the landlord becomes
        a joint tenant. The same applies to anyone who later joins the lease with the consent of the
        parties. <Zakon>§ 2271</Zakon> adds that joint tenants have the same rights
        and duties and that the provisions on partnership apply by analogy.
      </P>
      <P>
        What matters is what <strong>doesn’t</strong> follow from this: that each of them owes you the whole
        rent. Applying the partnership rules by analogy rather suggests that they share
        equally. So if three students pay 21,000 CZK and one stops sending his
        7,000 CZK, you have no automatic right to demand that the other two make up the difference.
      </P>
      <Ramecek druh="pozor">
        <p>
          This is the most common misconception with student flats. The landlord thinks he has three debtors
          for the full amount, when in fact he has three debtors for a third each. You can fix it with a single
          sentence in the lease — see the last section.
        </p>
      </Ramecek>

      <H2 id="dluh">Who owes you when one doesn’t pay</H2>
      <Tabulka
        hlavicka={['', 'No clause in the lease', 'With a joint and several obligation']}
        radky={[
          ['Who you claim from', 'from each their share', 'from any of them, the whole amount owed'],
          ['When one disappears', 'you claim their share from them', 'the others pay; you don’t care who'],
          ['Settlement between the tenants', 'not your concern', 'not your concern'],
          ['Security deposit', 'covers the debt of all together', 'covers the debt of all together'],
        ]}
      />
      <P>
        The practical difference is huge, and it shows exactly when one of the tenants
        can no longer be reached. The procedure for debt is described in
        the article <OdkazClanek slug="neplatici-najemnik">on tenants who don’t pay</OdkazClanek> —
        with a joint tenancy, just double-check exactly whom you are sending the demand to.
      </P>

      <H2 id="odchod">One of the tenants wants to leave</H2>
      <P>
        Almost everyone sharing a flat deals with this. And the law has no answer — there is one lease
        and you can’t “sign out” of it.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Agreement of all parties.</strong> The only clean way. An amendment in which the departing
          tenant leaves the lease and the others continue, signed by you and everyone.
          What the amendment should contain is covered in <OdkazClanek slug="dodatek-ke-smlouve">the article on amendments</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>A replacement joins.</strong> A new flatmate becomes a joint tenant
          if everyone agrees. It’s the same amendment, just with one more signature. Bear in mind
          that you should <OdkazClanek slug="provereni-najemnika">screen</OdkazClanek> the new tenant just
          like the first one — this isn’t a formality.
        </Polozka>
        <Polozka>
          <strong>You sign nothing.</strong> Then the departing tenant remains a tenant in every respect:
          they still have to pay and they still have the right to use the flat. That tends to be unpleasant for everyone
          and usually ends with notice on the whole lease.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Three tenants, a two-year lease. After a year, one goes on Erasmus and wants out of the lease.
          The right way: an amendment in which he leaves, a fourth person joins, and all four plus you
          sign it. The wrong way: the departing tenant sends you an email saying “I won’t be living there from September”. That
          changes nothing — he is still a tenant and his obligations under the lease still run.
        </p>
      </Ramecek>

      <H2 id="vypoved">Giving notice in a joint tenancy</H2>
      <P>
        There is one lease, so notice concerns everyone. Two things follow from that, and notices
        fall apart in court over them:
      </P>
      <Seznam>
        <Polozka>
          <strong>You must deliver it to each of them.</strong> Dropping one envelope in the flat’s letterbox isn’t enough.
          Each joint tenant must receive the notice — and you must be able to prove it.
          If you fail to deliver it to one, the notice has no effect at all.
        </Polozka>
        <Polozka>
          <strong>The demand to remedy also goes to each of them.</strong> For notice due to a breach of duty,
          a prior written demand is a condition. The same applies to it.
          Details in the article <OdkazClanek slug="vypoved-z-najmu">on terminating a lease</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        The notice period is three months here too, and it runs from the first day of the month following delivery
        — delivery to the <strong>last</strong> of the tenants.
      </P>

      <H2 id="manzele">Spouses are a special case</H2>
      <P>
        For spouses, joint tenancy is dealt with elsewhere. If one spouse concludes a lease during
        the marriage, under <Zakon>§ 745</Zakon> both acquire a joint tenancy right —
        even if only one of them signed the lease.
      </P>
      <P>
        For you, that means the other spouse is a tenant even if you’ve never seen them: the notice
        and demands must be delivered to both. Spouses can agree otherwise, but you need proof of such
        an agreement; otherwise assume there are two tenants.
      </P>

      <H2 id="smlouva">What to agree in advance</H2>
      <P>
        A joint tenancy is better for you than one tenant with subtenants — you have a relationship with everyone
        who lives in the flat. But it stands or falls on three sentences in the lease.
      </P>
      <Ramecek druh="vzor">
        <p>
          “The tenants are bound jointly and severally; the landlord is entitled to demand performance of
          the entire debt from any of them. A change in the persons of the tenants, including another
          tenant joining and any of them leaving, is possible only by a written amendment signed by all
          contracting parties. After the lease ends, the security deposit will be returned to account No. … regardless of
          who paid it.”
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>The joint and several obligation</strong> is the most important one. Without it, you can claim from each only
          their share.
        </Polozka>
        <Polozka>
          <strong>Changes only by amendment</strong> gives you the leverage to screen a new flatmate
          before they become a tenant.
        </Polozka>
        <Polozka>
          <strong>One account for returning the deposit.</strong> Otherwise at the end of the lease you’ll be deciding a dispute
          that’s none of your business. How the deposit is returned and what may be deducted from it is covered in
          the article <OdkazClanek slug="jistota-kauce">on the security deposit</OdkazClanek>; the interest that accrues on it
          by the end of the lease is worked out by the <OdkazKalkulacka slug="urok-z-kauce">deposit interest
          calculator</OdkazKalkulacka>.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          In Housio you keep all tenants and their contact details under one lease, so when sending a demand or a
          notice you know everyone it has to be delivered to. Payments and the security deposit stay with the lease, not with one
          person — and when the line-up of flatmates changes, the history remains traceable.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 October 2026" zdroje={META.zdroje} />
    </>
  )
}
