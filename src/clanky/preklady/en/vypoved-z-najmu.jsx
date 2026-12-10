import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vypoved-z-najmu',
  nadpis: 'Ending a flat lease in Czechia: grounds, notice periods and what it must say',
  perex: 'When a three-month notice period is enough, when a lease can be ended immediately, and why most notices are invalid because of one missing sentence. With the procedure and a template.',
  tema: 'problemy',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 10,
  sekce: [
    { id: 'kdo', nadpis: 'Who can give notice and under what conditions' },
    { id: 'duvody', nadpis: 'Grounds for notice with a three-month period' },
    { id: 'okamzita', nadpis: 'Notice without a notice period' },
    { id: 'nalezitosti', nadpis: 'What the notice must contain' },
    { id: 'namitky', nadpis: 'The tenant’s objections and the court' },
    { id: 'vyklizeni', nadpis: 'What if the tenant won’t move out' },
    { id: 'chyby', nadpis: 'Most common mistakes' },
  ],
  faq: [
    {
      otazka: 'Can I terminate a fixed-term lease?',
      odpoved: 'Only on statutory grounds, just as with an indefinite-term lease. The ground “I need the flat for myself or a relative”, however, doesn’t apply to a fixed term — it is reserved for indefinite-term leases.',
    },
    {
      otazka: 'Do I have to warn the tenant before giving notice?',
      odpoved: 'For breaches of obligations, yes. Before giving notice without a notice period, you must call on the tenant to stop the offending behaviour or remedy the unlawful situation. Without such a demand, the court will usually set the notice aside.',
    },
    {
      otazka: 'From when does the notice period run?',
      odpoved: 'The three-month notice period runs from the first day of the calendar month following the month in which the notice reached the other party. A notice delivered on 20 May therefore means the lease ends on 31 August.',
    },
    {
      otazka: 'What if the tenant doesn’t accept the notice?',
      odpoved: 'What matters is that it reached them, not that they collected it. A letter delivered to the flat’s address is generally considered received even if the addressee doesn’t pick it up. That’s why it’s important to send it to the correct address and be able to prove delivery.',
    },
    {
      otazka: 'Can I change the tenant’s lock or cut off the water?',
      odpoved: 'No. That is self-help, which the law doesn’t allow, and it puts you in the position of the one breaking the law — including liability for damages. Eviction is handled by the court and then a bailiff (exekutor).',
    },
  ],
  zdroje: ['§ 2286 to § 2296 of the Civil Code'],
}

export default function VypovedZNajmu() {
  return (
    <>
      <Perex>
        Giving notice to end a flat lease (výpověď z nájmu) is one of the few things where a formal mistake
        costs you three months. The law protects the tenant as the weaker party and gives them the right to
        have the notice reviewed by a court — which is why the grounds and the formal requirements are set
        out precisely.
      </Perex>

      <Shrnuti>
        <li>A tenant can end an indefinite-term lease without giving a reason; you always need a statutory ground.</li>
        <li>The notice must be in writing, state the ground and include information on the right to object — otherwise it is invalid.</li>
        <li>The notice period is three months and runs from the first day of the following month.</li>
        <li>With arrears of at least three months, you can give notice without a notice period, but only after a demand to remedy.</li>
        <li>The tenant has two months to ask the court for a review.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Who can give notice and under what conditions</H2>
      <Tabulka
        hlavicka={['', 'Tenant', 'Landlord']}
        radky={[
          ['Indefinite term', 'without a reason, 3 months', 'only on statutory grounds, 3 months'],
          ['Fixed term', 'if circumstances change substantially', 'only on statutory grounds'],
          ['Particularly serious breach', '—', 'without a notice period, after a demand to remedy'],
        ]}
      />
      <P>
        The notice must always reach the other party in writing. The receipt principle applies: what
        matters is the moment the letter entered the addressee’s sphere, not when they collected it.
      </P>

      <H2 id="duvody">Grounds for notice with a three-month period</H2>
      <P>
        Under <Zakon>§ 2288</Zakon> you can terminate the lease if:
      </P>
      <Seznam>
        <Polozka><strong>the tenant has seriously breached their obligations</strong> — typically arrears on rent or services, failure to report a sublease, damaging the flat;</Polozka>
        <Polozka><strong>they have been convicted of an intentional crime</strong> committed against the landlord, a member of the landlord’s household, a person living in the building, or someone else’s property in the building;</Polozka>
        <Polozka><strong>the flat is to be vacated</strong> because, in the public interest, it needs to be dealt with in a way that means it can no longer be used;</Polozka>
        <Polozka><strong>there is another similarly serious reason</strong> for terminating the lease.</Polozka>
      </Seznam>
      <P>
        With an <strong>indefinite-term</strong> lease you can also give notice if you need the flat for
        yourself, for your divorced spouse, or for a relative in the direct line or a sibling. Be aware
        that you then have to actually use the flat for the stated purpose — otherwise the tenant becomes
        entitled to compensation.
      </P>

      <H2 id="okamzita">Notice without a notice period</H2>
      <P>
        Under <Zakon>§ 2291</Zakon> you can terminate the lease without a notice period if the tenant
        breaches their obligations <strong>in a particularly serious way</strong>. The law itself lists:
      </P>
      <Seznam>
        <Polozka>failure to pay rent and service costs for <strong>at least three months</strong>,</Polozka>
        <Polozka>damaging the flat or building seriously or irreparably,</Polozka>
        <Polozka>otherwise causing serious harm or nuisance to the landlord or people living in the building,</Polozka>
        <Polozka>unauthorised use of the flat in a different way or for a different purpose than agreed.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Demand first, notice second.</strong> Before giving notice without a notice period, you
          must call on the tenant to stop the offending behaviour or remedy the unlawful situation. Without
          a provable demand, the court will usually set the notice aside, even if the debt really exists.
        </p>
      </Ramecek>
      <P>
        The three months of arrears don’t have to be consecutive — what matters is a total debt equal to
        three monthly payments. I describe the practical procedure for a non-paying tenant
        in the article <OdkazClanek slug="neplatici-najemnik">on tenants who don’t pay</OdkazClanek>.
      </P>

      <H2 id="nalezitosti">What the notice must contain</H2>
      <Seznam cislovany>
        <Polozka><strong>Written form</strong> and identification of both parties and the flat.</Polozka>
        <Polozka><strong>A specific ground for notice</strong> described in terms of the facts — not just a reference to a section of the law. “Rent arrears for June to August 2026 amounting to 60,000 CZK” is a factual description; “serious breach of obligations” is not.</Polozka>
        <Polozka><strong>Information on the right to object</strong> and to ask the court to review whether the notice is justified. <strong>Without this information the notice is invalid</strong> — this is the most common reason notices fail.</Polozka>
        <Polozka><strong>A signature</strong> and provable delivery.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          “Information: You have the right to raise objections to this notice and to ask the court to
          review whether it is justified, within two months of the date on which this notice was delivered
          to you.”
        </p>
      </Ramecek>

      <H2 id="namitky">The tenant’s objections and the court</H2>
      <P>
        Within two months of the notice being delivered, the tenant has the right to ask the court to
        review whether the notice is justified. Until the court decides, the lease continues according to
        the notice period — so the notice isn’t suspended, but if the court rules in the tenant’s favour,
        the lease continues.
      </P>
      <P>
        In practice this means it isn’t wise to count on a move-out date before that two-month period has
        passed.
      </P>

      <H2 id="vyklizeni">What if the tenant won’t move out</H2>
      <Seznam cislovany>
        <Polozka><strong>A written demand to vacate</strong> with a deadline and a warning about compensation for using the flat without a legal basis. Send it at least 14 days before filing a claim with the court.</Polozka>
        <Polozka><strong>A claim for eviction</strong> at the district court (okresní soud) where the flat is located. From 1 January 2026 the court can issue an eviction order (rozkaz k vyklizení) without a hearing — the tenant then has 15 days to move out or lodge an objection. I go through the procedure in the article <OdkazClanek slug="neplatici-najemnik">on tenants who don’t pay</OdkazClanek>.</Polozka>
        <Polozka><strong>Enforcement by eviction</strong>, carried out by a court bailiff (soudní exekutor) after a final order or judgment.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Changing the locks, cutting off the water or removing belongings is unlawful self-help. It puts
          you in the position of the one breaking the law — and on top of the tenant’s debt you add your
          own liability for damages.
        </p>
      </Ramecek>

      <H2 id="chyby">Most common mistakes</H2>
      <Seznam>
        <Polozka>missing information on the right to object,</Polozka>
        <Polozka>a ground stated in general terms without describing the facts,</Polozka>
        <Polozka>notice without a prior demand to remedy,</Polozka>
        <Polozka>a ground for notice that’s in the lease but not recognised by law,</Polozka>
        <Polozka>unproven delivery — an email without confirmation won’t stand up in court,</Polozka>
        <Polozka>counting the notice period from the day of delivery instead of from the first day of the following month.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio keeps the payment schedule and the payments actually received for each lease, month by
          month. When it comes to giving notice, you have the debt documented month by month instead of
          reconstructing it from bank statements — and the dashboard alerts you to unpaid months before
          they turn into three.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 December 2026" zdroje={META.zdroje} />
    </>
  )
}
