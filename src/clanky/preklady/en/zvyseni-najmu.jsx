import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zvyseni-najmu',
  nadpis: 'How to raise the rent in Czechia in 2026: inflation clause and the legal procedure',
  perex: 'When a notice is enough, when you need the tenant’s consent, why there’s a cap of twenty percent over three years and how long the whole increase takes. Including a template proposal and five mistakes that invalidate an increase.',
  tema: 'najemne',
  datum: '2026-10-01',
  minut: 9,
  sekce: [
    { id: 'kdy', nadpis: 'When can I raise the rent at all' },
    { id: 'dolozka', nadpis: 'Inflation clause: how to write it and calculate with it' },
    { id: 'postup', nadpis: 'The procedure under § 2249 step by step' },
    { id: 'strop', nadpis: 'The 20% cap over three years and the once-a-year rule' },
    { id: 'soud', nadpis: 'When the tenant disagrees or stays silent' },
    { id: 'zalohy', nadpis: 'Advance payments for services change in a completely different way' },
    { id: 'chyby', nadpis: 'Five mistakes that make an increase invalid' },
  ],
  faq: [
    {
      otazka: 'Can I raise the rent on a fixed-term lease?',
      odpoved: 'Yes. The procedure under § 2249 and the inflation clause work the same for fixed-term and indefinite-term leases. The only difference is that with a short one-year lease it’s usually worth waiting and agreeing the new amount directly in the next lease.',
    },
    {
      otazka: 'Does the tenant have to agree to the increase?',
      odpoved: 'You can’t raise the rent unilaterally. But if the tenant doesn’t reply with consent to a written proposal within two months, you have another three months to ask the court to set the rent itself. The court then sets the rent up to the level usual in the area.',
    },
    {
      otazka: 'How often can I raise the rent?',
      odpoved: 'A proposal made less than a year after the last increase is disregarded. In practice that means once every twelve months — and always only up to the cap of twenty percent over the last three years combined.',
    },
    {
      otazka: 'What if the tenant doesn’t respond to the proposal at all?',
      odpoved: 'Silence counts as disagreement, not consent. Once the two months are up, a three-month deadline starts for you to file a petition with the court. If you let it pass, you have to start again with a new proposal.',
    },
    {
      otazka: 'Does the 20% cap also apply with an inflation clause?',
      odpoved: 'No. The cap is tied to the statutory procedure. If your lease sets out how the rent changes, the lease is followed and § 2249 doesn’t apply. That’s why a well-written clause is better for the landlord.',
    },
  ],
  zdroje: ['§ 2249 and § 2250 of the Civil Code', 'Government Regulation No. 453/2013 Coll.'],
}

export default function ZvyseniNajmu() {
  return (
    <>
      <Perex>
        You don’t raise the rent by writing a higher amount on the tenant’s next payment schedule. It
        depends on one thing — whether your lease has an inflation clause (inflační doložka). If it
        doesn’t, an exact procedure from the Civil Code applies, with its own deadlines, a cap and
        consequences if you break it.
      </Perex>

      <Shrnuti>
        <li>An inflation clause in the lease beats the statute and has no twenty-percent cap.</li>
        <li>Without a clause you need a written proposal, two months for a response and patience — the new rent applies from the third month at the earliest.</li>
        <li>The increase together with increases over the last three years must not exceed 20%.</li>
        <li>You can make a new proposal no earlier than a year after the previous one.</li>
        <li>Advance payments for services are unrelated to rent and change separately.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">When can I raise the rent at all</H2>
      <P>
        Everything depends on what’s in your lease. There are three options and each leads somewhere
        different.
      </P>
      <Tabulka
        hlavicka={['What’s in the lease', 'What applies', 'How long it takes']}
        radky={[
          ['An inflation clause', 'It is followed; the statutory procedure doesn’t apply', 'A notice and you’re done'],
          ['Nothing about increases', '§ 2249 applies — proposal, deadlines, 20% cap', 'At least 3 months'],
          ['Increases are excluded', 'You can’t raise it unilaterally, only by agreement', 'Depends on the agreement'],
        ]}
      />
      <P>
        Watch out for one thing many landlords overlook: a clause on increases doesn’t have to be headed
        “inflation clause”. Any sentence about how the rent changes over time is enough — and then it’s
        what gets followed.
      </P>

      <H2 id="dolozka">Inflation clause: how to write it and calculate with it</H2>
      <P>
        An inflation clause is the cleanest route. The tenant knows in advance what to expect, you don’t
        have to negotiate anything and the twenty-percent cap doesn’t apply to you. A well-written clause
        always names four things.
      </P>
      <Seznam>
        <Polozka><strong>What</strong> the increase is based on — most often the consumer price index published by the Czech Statistical Office (Český statistický úřad, ČSÚ).</Polozka>
        <Polozka><strong>For what period</strong> the index is taken — typically the inflation rate for the previous calendar year.</Polozka>
        <Polozka><strong>From when</strong> the new amount applies — from January, or from the lease anniversary.</Polozka>
        <Polozka><strong>How the tenant is notified</strong> — in writing, with the calculation.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          “The rent shall increase every year as of 1 January by the inflation rate expressed as the
          increase in the average consumer price index for the previous calendar year, as announced by the
          Czech Statistical Office. The landlord shall notify the tenant of the new amount of rent in
          writing, including the calculation, no later than 31 January. If no notice is given, the rent
          remains unchanged.”
        </p>
      </Ramecek>
      <Ramecek druh="priklad">
        <p>
          Rent of 20,000 CZK, inflation for the previous year 3.1% (an illustrative figure only; the real
          one is announced by the ČSÚ). The new rent is 20,000 × 1.031 = <strong>20,620 CZK</strong>.
        </p>
        <p>
          Advance payments for services don’t change with it — they follow actual consumption, not
          inflation.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          A clause that only says “the rent will increase by inflation every year” tends to cause disputes
          in practice: it isn’t clear which inflation, for what period or from when the new rent applies.
          In a dispute, an unclear clause tends to be interpreted in favour of the tenant as the weaker
          party.
        </p>
      </Ramecek>

      <H2 id="postup">The procedure under § 2249 step by step</H2>
      <P>
        No clause? The law won’t let you raise the rent unilaterally, but it gives you a way to reach a
        higher rent even without the tenant’s consent. It just takes time and has rules.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Find out the comparable rent.</strong> You can propose at most the amount that is usual
          in the place and at the time for comparable flats. The criteria for comparability are set out in
          Government Regulation No. 453/2013 Coll. — in practice it’s enough to print three current
          listings in the same location, of the same size and condition, and attach them to the proposal.
        </Polozka>
        <Polozka>
          <strong>Write a written proposal.</strong> It must state the <em>specific amount</em> of the new
          rent and must show that the conditions are met. A proposal that doesn’t contain the amount or
          doesn’t document the conditions is disregarded — so it doesn’t start any deadline at all.
        </Polozka>
        <Polozka>
          <strong>Deliver it in a provable way.</strong> By registered post, via data box or against a
          signature. All the deadlines run from delivery, so you need to know exactly when it arrived.
        </Polozka>
        <Polozka>
          <strong>Wait two months.</strong> That’s how long the tenant has to respond in writing. If they
          agree, the new rent applies from the third calendar month after the proposal was delivered.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          The proposal reaches the tenant on 10 February. The deadline to respond runs until 10 April.
          If they agree, the new rent applies <strong>from 1 May</strong> — i.e. from the third calendar
          month after the proposal was delivered. Almost a quarter of a year passes from the proposal to the
          first higher payment.
        </p>
      </Ramecek>

      <H2 id="strop">The 20% cap over three years and the once-a-year rule</H2>
      <P>
        Two limits that are most often overlooked:
      </P>
      <Seznam>
        <Polozka>
          <strong>The proposed increase together with increases over the last three years must not exceed 20%.</strong> The
          point is to stop a tenant from being lured in with a low rent that then jumps.
        </Polozka>
        <Polozka>
          <strong>A proposal made less than a year after the last increase is disregarded.</strong> So
          you can raise the rent at most once every twelve months.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          The rent is 20,000 CZK. Two years ago you raised it from 18,000 CZK. To be safe, calculate the 20% cap
          from the rent before that increase: 18,000 × 1.2 = 21,600 CZK. So this year you can propose
          at most <strong>21,600 CZK</strong> — and only if comparable flats in the area go for that much.
        </p>
        <p>
          In a year, the old increase drops out of the three-year window and the room opens up again.
        </p>
      </Ramecek>

      <H2 id="soud">When the tenant disagrees or stays silent</H2>
      <P>
        Silence isn’t consent. If the tenant doesn’t tell you in writing within two months that they agree,
        you have
        <strong> another three months</strong> to ask the court to set the rent. The court sets it up to
        the level usual in the area, and its decision has retroactive effect.
      </P>
      <P>
        The three-month deadline is a strict cut-off. If you let it pass, the whole procedure starts again
        with a new proposal — and meanwhile the one-year rule is also running.
      </P>
      <Ramecek druh="pozor">
        <p>
          Never raise the rent by simply sending a higher payment schedule. The tenant will lawfully keep
          paying the original amount and you won’t be able to recover the difference. Worse, it creates the
          impression of a debt, on the strength of which you might give invalid notice.
        </p>
      </Ramecek>

      <H2 id="zalohy">Advance payments for services change in a completely different way</H2>
      <P>
        Advances for water, heating or electricity are unrelated to raising the rent. You can change them
        separately when the price of the service, consumption or the number of people in the flat
        changes — typically after a service charge statement shows the existing advance wasn’t enough.
        It’s enough to announce the change in writing and give the reason, most often by referring to the
        latest statement.
      </P>
      <P>
        I go into detail in the article <OdkazClanek slug="vyuctovani-sluzeb">Service charge statement</OdkazClanek>,
        which also covers the deadlines and the penalty for delay. It’s practical to record the new
        advances in the <OdkazClanek slug="evidencni-list">rent record sheet (evidenční list)</OdkazClanek>,
        which can be changed without an amendment to the lease.
      </P>

      <H2 id="chyby">Five mistakes that make an increase invalid</H2>
      <Seznam cislovany>
        <Polozka><strong>A proposal without a specific amount.</strong> “I’m raising it by inflation” isn’t enough; there has to be a number.</Polozka>
        <Polozka><strong>Comparable rent not documented.</strong> Without supporting evidence, the proposal is disregarded.</Polozka>
        <Polozka><strong>An increase above the cap.</strong> The twenty percent is counted over the last three years, not one.</Polozka>
        <Polozka><strong>Two proposals in quick succession.</strong> A proposal made less than a year after the previous increase is disregarded.</Polozka>
        <Polozka><strong>Delivery not proven.</strong> An e-mail without confirmation won’t stand up in court, and the deadlines don’t start running.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio keeps the rent history for each property according to the leases. When you enter a new
          amount from a specific date, the monthly payments are recalculated automatically — older months
          stay at the original amount and new ones are calculated from the new one. You don’t have to
          rewrite anything retroactively or remember what applies from when. From the same place you can
          then pull the basis for the service charge statement or for your accountant.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 October 2026" zdroje={META.zdroje} />
    </>
  )
}
