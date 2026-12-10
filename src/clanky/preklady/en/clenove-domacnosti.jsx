import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'clenove-domacnosti',
  nadpis: 'Who may live in a rented flat in Czechia: household members, flatmates, visitors',
  perex: 'The tenant moved in alone and now there are five people in the flat. What the law does about it, when you can reserve the right to consent, where the line is between a visitor and a household member, and what the service charge statement has to do with it.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'pravo', nadpis: 'The tenant has the right to take in anyone' },
    { id: 'souhlas', nadpis: 'When you can reserve the right to consent' },
    { id: 'pocet', nadpis: 'How many people is still reasonable' },
    { id: 'navsteva', nadpis: 'Visitor, flatmate or subtenant' },
    { id: 'zalohy', nadpis: 'Why it isn’t just a formality: advance payments and wear' },
    { id: 'smlouva', nadpis: 'What to agree in the lease' },
  ],
  faq: [
    {
      otazka: 'Can the tenant move in with his girlfriend without asking me?',
      odpoved: 'Yes. The law gives the tenant the right to take anyone into their household, and you cannot reserve consent for a close person. But they must notify you without undue delay that the number of people in the flat has increased — if they don’t do so within two months, they are deemed to have seriously breached their duty.',
    },
    {
      otazka: 'Can I ban anyone else from living in the flat in the lease?',
      odpoved: 'Not completely. But you can reserve in the lease the right to consent to a new household member being taken in — this doesn’t apply to close persons or to cases deserving special consideration. Consent to taking in someone other than a close person must be in writing.',
    },
    {
      otazka: 'How many people may live in the flat?',
      odpoved: 'The law gives no number. You have the right to require that the number of people matches the size of the flat and that everyone can live there in normal, comfortable and hygienically adequate conditions. Four adults in a studio don’t meet that condition; two adults and two children in a 3+1 do.',
    },
    {
      otazka: 'Is a flatmate a subtenant?',
      odpoved: 'It depends on whether they pay the tenant for living there. If they do, it’s a sublease of part of the flat — which the tenant may set up without your consent, as long as they live in the flat permanently themselves. If they don’t pay and just live there, they are a household member. For you, the difference lies mainly in what you can ask to be documented.',
    },
    {
      otazka: 'Does the tenant have to tell me when someone moves out?',
      odpoved: 'Yes, they should report a decrease in the number of household members without undue delay, just like an increase. In practice this is forgotten more often — and it’s in the tenant’s interest, because advance payments for water and waste are calculated per person.',
    },
    {
      otazka: 'What happens if the tenant dies?',
      odpoved: 'The lease passes to a household member who lived in the flat on the day of death and has no flat of their own. For close relatives automatically, for others only with your consent. A lease that passes this way ends after two years at the latest — this doesn’t apply if the person was at least seventy on the day of transfer.',
    },
  ],
  zdroje: ['§ 2272 and § 2273 of the Civil Code', '§ 2279 of the Civil Code', '§ 22(1) of the Civil Code'],
}

export default function CleneDomacnosti() {
  return (
    <>
      <Perex>
        You let the flat to one person and a year later five people live there. Is it a breach of the lease or
        just your bad luck? The answer is either, depending on who those people are to the tenant and whether the tenant
        told you about them.
      </Perex>

      <Shrnuti>
        <li>The tenant has the right to take anyone into their household — and must notify you.</li>
        <li>You can reserve the right to consent, but never for close persons.</li>
        <li>You may limit the number of people to what is reasonable for the flat’s size, not arbitrarily.</li>
        <li>Failing to notify within two months is a serious breach of duty.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="pravo">The tenant has the right to take in anyone</H2>
      <P>
        <Zakon>§ 2272</Zakon> begins with a sentence that surprises almost every landlord:
        “The tenant has the right to receive anyone in their household.” They didn’t rent the flat just for themselves;
        they rented it to live in — and who they live with is their business.
      </P>
      <P>
        But the law adds a duty: the tenant must notify you of any increase in the number of people living in the flat
        <strong> without undue delay</strong>. If they don’t do so within two months of the change,
        they are deemed to have seriously breached their duty — and that is already a ground for termination.
      </P>
      <Ramecek druh="pozor">
        <p>
          Notice what is a breach and what isn’t. Someone moving in is not a breach.
          The breach is that nobody told you. So when you write a demand letter, don’t reproach the tenant
          for the presence of his girlfriend — reproach him for failing to meet the duty to notify.
        </p>
      </Ramecek>

      <H2 id="souhlas">When you can reserve the right to consent</H2>
      <P>
        The second paragraph of § 2272 gives you a tool: in the lease you can reserve the right to consent to a new
        member joining the tenant’s household. But it has two firm limits.
      </P>
      <Seznam>
        <Polozka>
          <strong>It doesn’t apply to a close person (osoba blízká).</strong> Partner, parent, sibling, child, grandchild —
          you can’t require consent for them, even if the lease says so. The circle of close persons
          is defined in <Zakon>§ 22</Zakon>: a relative in the direct line, a sibling, a spouse or registered partner,
          and also persons who live together permanently.
        </Polozka>
        <Polozka>
          <strong>It doesn’t apply in cases deserving special consideration.</strong> The law doesn’t list them.
          In practice, these are situations such as taking in a person dependent on care, or temporarily taking in someone
          in need.
        </Polozka>
      </Seznam>
      <P>
        For anyone else — a classmate, a friend, a colleague — you can require consent. And it must
        be <strong>in writing</strong>. Consent by phone or by silence has no legal effect for someone other than a close
        person.
      </P>

      <H2 id="pocet">How many people is still reasonable</H2>
      <P>
        The third paragraph is the one disputes are about. You have the right to require that only
        as many people live in the flat as is <strong>reasonable for the size of the flat</strong> and doesn’t prevent
        all of them from living in normal, comfortable and hygienically adequate conditions.
      </P>
      <P>
        There is no number in the law and there won’t be — it’s assessed case by case. What follows from the wording
        in practice:
      </P>
      <Tabulka
        hlavicka={['Situation', 'How it will most likely turn out']}
        radky={[
          ['2 adults + 2 children in a 3+1', 'fine'],
          ['4 unrelated adults in a 2+1', 'disputable, depends on floor area and layout'],
          ['3 adults in a studio', 'probably unreasonable'],
          ['Lease says “at most 1 person” for a 3+1', 'invalid — the limit isn’t reasonable for the flat’s size'],
        ]}
      />
      <P>
        The last row is important. A clause that limits the number of people far below the flat’s capacity
        won’t be upheld by a court — because it circumvents the tenant’s right to take anyone into their household.
      </P>

      <H2 id="navsteva">Visitor, flatmate or subtenant</H2>
      <P>
        Three different situations, three different sets of rules. If you mix them up, you’ll write the wrong demand letter.
      </P>
      <Tabulka
        hlavicka={['', 'Visitor', 'Household member', 'Subtenant']}
        radky={[
          ['How long', 'days to weeks', 'permanently', 'permanently'],
          ['Pays for living there', 'no', 'no', 'yes, to the tenant'],
          ['Your consent', 'never', 'can be reserved (not for close persons)', 'not for part of the flat, yes for the whole flat'],
          ['Report number of people', 'no', 'yes', 'yes'],
        ]}
      />
      <P>
        The line between a long visit and a household member isn’t in the law; in practice it’s judged
        by whether the person <strong>lives</strong> there — keeps their things there, receives post, sleeps there
        regularly. Subletting is covered in detail in
        a separate <OdkazClanek slug="podnajem">article on subletting</OdkazClanek>.
      </P>

      <H2 id="zalohy">Why it isn’t just a formality: advance payments and wear</H2>
      <P>
        The duty to notify isn’t bureaucracy for its own sake. Money depends on it.
      </P>
      <Seznam>
        <Polozka>
          <strong>Water, sewage and waste are allocated per person.</strong> When the number of people in the flat
          quietly doubles, advance payments set for one stop being enough, and at the end of the
          year there’s a shortfall that’s harder to recover than a higher advance payment would have been.
          The procedure is covered in <OdkazClanek slug="vyuctovani-sluzeb">the article on the service charge statement</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Wear grows faster than linearly.</strong> What is
          <OdkazHeslo slug="bezne-opotrebeni"> normal wear and tear</OdkazHeslo> with two people tends to be damage
          with five, which can be deducted from the security deposit.
        </Polozka>
        <Polozka>
          <strong>In an emergency you need to know who to deal with.</strong> And for a gas inspection you need access
          to the flat — arranging that with someone who has never heard of you is harder.
        </Polozka>
      </Seznam>

      <H2 id="smlouva">What to agree in the lease</H2>
      <P>
        Only one thing makes sense: reserve consent where the law allows it, set a reasonable number of
        people and remind the tenant of the duty to notify. You won’t get more out of it than that.
      </P>
      <Ramecek druh="vzor">
        <p>
          “The flat is intended for occupancy by no more than three persons. The tenant shall notify the landlord in writing,
          without undue delay, of any change in the number of persons living in the flat, including a decrease.
          Taking in a new member of the tenant’s household who is not a person close to the tenant
          requires the landlord’s prior written consent.”
        </p>
      </Ramecek>
      <Ramecek druh="priklad">
        <p>
          A tenant lives alone in a 2+kk. In May his girlfriend moves in, in July her
          sister. The tenant wrote to you about the girlfriend the next day — nothing to deal with there; she is a close person
          and was reported in time. About the sister he said nothing. In August you find out during an inspection. The sister isn’t
          a close person to the tenant, so if you reserved consent in the lease, she shouldn’t have been taken in —
          and no notification came at all. The demand letter addresses both.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          In Housio you record the individual tenants and the number of occupants for each flat. When the number changes, you have
          a record of since when how many people have lived in the flat — and that’s exactly the information you need
          to back up the water statement and any dispute over advance payments.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 October 2026" zdroje={META.zdroje} />
    </>
  )
}
