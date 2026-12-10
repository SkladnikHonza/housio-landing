import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'podnajem',
  nadpis: 'Subletting in Czechia: how it differs from a lease and when you must consent',
  perex: 'When a tenant may sublet the flat without your permission, when not, what you risk if they sublet without consent, and how to cover it in the lease.',
  tema: 'kdo-bydli',
  datum: '2026-10-05',
  minut: 7,
  sekce: [
    { id: 'rozdil', nadpis: 'A lease and a sublease are not the same thing' },
    { id: 'souhlas', nadpis: 'When your consent is needed' },
    { id: 'bez-souhlasu', nadpis: 'What to do if the tenant sublet without permission' },
    { id: 'rizika', nadpis: 'How subletting differs in practice' },
    { id: 'smlouva', nadpis: 'What to put in the lease' },
  ],
  faq: [
    {
      otazka: 'Can the tenant sublet part of the flat without my consent?',
      odpoved: 'Yes, if they live in the flat permanently themselves. The law allows it — they only have to notify you that the number of people in the flat has increased. They may not sublet the whole flat, or a flat they don’t live in themselves, without your written consent.',
    },
    {
      otazka: 'Can I ban subletting completely in the lease?',
      odpoved: 'The right to sublet part of a flat the tenant lives in is granted by law and cannot be excluded by contract. You can, however, agree a reasonable maximum number of occupants and a duty to report changes.',
    },
    {
      otazka: 'Do I have a direct relationship with the subtenant?',
      odpoved: 'No. Your contract is with the tenant; the subtenant is the tenant’s contractual partner. The tenant pays you the rent and is also liable for damage to the flat — even if the subtenant caused it.',
    },
    {
      otazka: 'What happens to the sublease when the lease ends?',
      odpoved: 'It ends automatically along with it. A sublease is derived from the lease and cannot outlive it. The subtenant is then using the flat without any legal basis.',
    },
    {
      otazka: 'Is short-term accommodation via a platform a sublease?',
      odpoved: 'Usually not — it is an accommodation service, not a sublease. For the tenant that means a trade licence, the accommodation fee (poplatek z pobytu) and a guest register, and leases usually rule it out.',
    },
  ],
  zdroje: ['§ 2274 to § 2278 of the Civil Code'],
}

export default function Podnajem() {
  return (
    <>
      <Perex>
        What makes subletting (podnájem) unpleasant for landlords is mostly that they often don’t know
        about it. Yet the law distinguishes two completely different situations: a tenant who lives in
        the flat and rents out a room, and a tenant who has moved out and keeps renting the flat to
        someone else.
      </Perex>

      <Shrnuti>
        <li>The tenant may sublet part of a flat they live in themselves, even without your consent.</li>
        <li>The whole flat, or a flat they don’t live in, only with your written consent.</li>
        <li>The subtenant has no direct relationship with you — you deal with everything through the tenant.</li>
        <li>Subletting without the required consent is a serious breach of the tenant’s obligations.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="rozdil">A lease and a sublease are not the same thing</H2>
      <Tabulka
        hlavicka={['', 'Lease', 'Sublease']}
        radky={[
          ['Who lets the flat', 'the owner', 'the tenant'],
          ['Who pays rent to whom', 'tenant to owner', 'subtenant to tenant'],
          ['Relationship with the owner', 'direct', 'none'],
          ['Legal protection', 'strong (flat lease)', 'weaker, derived from the lease'],
          ['How it ends', 'by notice or expiry of the term', 'automatically when the lease ends'],
        ]}
      />
      <P>
        The most important row is the last one. A sublease cannot outlive the lease it is based on.
        When you <OdkazClanek slug="vypoved-z-najmu">terminate the lease</OdkazClanek>, the sublease ends
        too — and a subtenant who knew nothing about it finds themselves in the flat without any legal
        basis.
      </P>

      <H2 id="souhlas">When your consent is needed</H2>
      <P>
        Under <Zakon>§ 2274</Zakon>, a tenant may sublet <strong>part of the flat</strong> to a third
        party even without the landlord’s consent, provided they live in the flat permanently themselves.
        Typically this is a flatmate in the second room.
      </P>
      <P>
        If they want to sublet the <strong>whole flat</strong>, or they don’t live there themselves, they
        need your consent — and it must be in writing. Without it, it is a breach of their obligations.
      </P>
      <Ramecek druh="pozor">
        <p>
          Even when subletting part of the flat, the tenant must notify you of any increase in the
          number of people living there, without undue delay. This has a practical effect on the
          <OdkazHeslo slug="zalohy-na-sluzby"> advance payments for services</OdkazHeslo>, because water
          and waste are split by the number of occupants.
        </p>
      </Ramecek>

      <H2 id="bez-souhlasu">What to do if the tenant sublet without permission</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Check the situation.</strong> Is the tenant still living in the flat? If so, and it’s
          one room, they don’t need consent and you only deal with the notice of the number of occupants.
        </Polozka>
        <Polozka>
          <strong>Send a written demand</strong> to remedy the situation, with a reasonable deadline.
          Without it you can’t proceed further and you would not succeed in court.
        </Polozka>
        <Polozka>
          <strong>If the tenant doesn’t remedy it</strong>, subletting without consent is a serious
          breach of obligations — that is, grounds for termination with a three-month notice period.
        </Polozka>
        <Polozka>
          <strong>Don’t treat the subtenant as a tenant.</strong> Don’t accept payments from them and
          don’t make arrangements with them about using the flat; it could create the impression that
          you approved the sublease.
        </Polozka>
      </Seznam>

      <H2 id="rizika">How subletting differs in practice</H2>
      <Seznam>
        <Polozka><strong>More people, higher consumption.</strong> Advances set for one person don’t fit three, and at the end of the year you get an underpayment.</Polozka>
        <Polozka><strong>More wear and tear.</strong> What counts as normal wear with two people is often damage with five.</Polozka>
        <Polozka><strong>Less clarity about who is in the flat.</strong> In an emergency or an inspection you don’t know who to deal with.</Polozka>
        <Polozka><strong>The deposit covers the tenant’s debt, not the subtenant’s.</strong> Legally the subtenant owes you nothing — they owe the tenant.</Polozka>
      </Seznam>

      <H2 id="smlouva">What to put in the lease</H2>
      <P>
        You can’t ban subletting part of a flat the tenant lives in. But you can sensibly set out what
        the parties expect of each other:
      </P>
      <Ramecek druh="vzor">
        <p>
          “The flat is intended to be lived in by no more than three persons. The tenant shall notify the
          landlord in writing, without undue delay, of any change in the number of persons living in the
          flat. Subletting the entire flat requires the landlord’s prior written consent. Providing
          accommodation services in the flat, including short-term accommodation arranged through online
          platforms, is not permitted.”
        </p>
      </Ramecek>
      <P>
        These days the last sentence matters more than the one about subletting. Short-term
        accommodation is an
        <OdkazHeslo slug="ubytovaci-sluzba"> accommodation service</OdkazHeslo>, not a sublease, and its
        impact on the building and the neighbours is completely different — I cover it in the article
        on <OdkazClanek slug="kratkodoby-pronajem">short-term rentals</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio you record the number of occupants for each flat and the individual tenants,
          including partners and children. When the number changes, it feeds into the advances and the
          split of water costs — and you have proof of how many people lived in the flat from when.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5 October 2026" zdroje={META.zdroje} />
    </>
  )
}
