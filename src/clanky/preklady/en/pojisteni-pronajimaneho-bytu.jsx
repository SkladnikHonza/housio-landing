import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'pojisteni-pronajimaneho-bytu',
  nadpis: 'Insuring a rented flat in Czechia: property, contents and liability',
  perex: 'What the owners’ association insures and what you have to, why you should tell your insurer you rent out, how owner’s liability works, what you can require of the tenant, whether you can insure against unpaid rent and how to cancel a policy in time.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'svj', nadpis: 'What the building insures and what you do' },
    { id: 'byt', nadpis: 'Insuring the flat and its contents' },
    { id: 'odpovednost', nadpis: 'Landlord’s liability' },
    { id: 'najemnik', nadpis: 'Tenant’s insurance in the lease' },
    { id: 'najemne', nadpis: 'Can you insure against unpaid rent?' },
    { id: 'vypoved', nadpis: 'Anniversary, changes and cancelling a policy' },
    { id: 'dane', nadpis: 'Insurance premiums and tax' },
  ],
  faq: [
    {
      otazka: 'Is the building insurance paid by the owners’ association enough for a rented flat?',
      odpoved: 'Usually not. The association’s policy mainly protects the building and its common parts. What’s inside the flat, your furnishings and your liability for damage to neighbours aren’t necessarily covered by it automatically. You can find out the scope from the association’s insurance policy, which you can request from the committee or the property manager.',
    },
    {
      otazka: 'Do I have to tell my insurer that I rent out the flat?',
      odpoved: 'If the insurer asked about it when the policy was taken out, or the policy says so, yes. The Civil Code requires you to report without undue delay any change in circumstances that increases the insured risk. If you don’t report it, the insurer may cancel the policy or reduce the payout.',
    },
    {
      otazka: 'Can I require the tenant to have liability insurance?',
      odpoved: 'You can put it in the lease, and in practice it’s commonly done. The law doesn’t address it explicitly and case law on it isn’t settled, so treat it as a supplement. The tenant may later cancel the policy or stop paying, so ask for proof not only at signing but, say, once a year.',
    },
    {
      otazka: 'How do I cancel flat insurance?',
      odpoved: 'Most often at the end of the insurance period, typically on the anniversary. The notice must reach the insurer at least six weeks in advance, otherwise the insurance continues for another period. You can also cancel within two months of taking out the policy with an eight-day notice period, and within three months of reporting an insured event with a one-month notice period.',
    },
    {
      otazka: 'Is insurance for a rented flat a tax-deductible expense?',
      odpoved: 'Yes, if you claim actual expenses. Premiums for the rented flat and its furnishings are among the ordinary rental expenses. With the flat rate nothing extra is claimed, because the 30% covers all expenses. Have an accountant assess a policy that also covers your private life.',
    },
  ],
  zdroje: [
    '§ 2790 to 2793 and § 2803 to 2807 of the Civil Code (change in insured risk, termination of insurance)',
    '§ 2854 of the Civil Code (underinsurance)',
    '§ 10(1) of Government Regulation No. 366/2013 Coll., on certain matters related to the management of a building and land',
    '§ 9 of Act No. 586/1992 Coll., the Income Tax Act',
  ],
}

export default function PojisteniPronajimanehoBytu() {
  return (
    <>
      <Perex>
        For your own flat, one policy and a bit of luck are enough. In a rented flat someone else lives,
        a stranger uses your furnishings, and when water leaks from the flat to the neighbours, it’s you
        they ask. Insurance here can’t be solved with a single policy. You need to know what the building
        covers, what you cover and what the tenant covers, and where the gaps remain in between.
      </Perex>

      <Shrnuti>
        <li>The owners’ association policy mainly protects the building and common parts. Sort out the flat’s interior, furnishings and liability yourself.</li>
        <li>Tell your insurer you rent out the flat. Otherwise you risk cancellation or a lower payout.</li>
        <li>Property owner’s liability insurance covers damage the flat causes to others.</li>
        <li>You can require the tenant to have liability insurance, but check that they really have it.</li>
        <li>You usually cancel a policy on its anniversary. The notice must arrive at least six weeks in advance.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="svj">What the building insures and what you do</H2>
      <P>
        In an apartment building, the owners’ association (SVJ) takes care of insuring the building. The
        regulation on building management explicitly lists it among the contracts the person responsible
        for managing the building concludes <Zakon>§ 10(1) of Government Regulation No. 366/2013 Coll.</Zakon>.
        You pay for it in your contributions to building management. But what exactly it covers is set by
        the specific insurance policy, and that differs from building to building.
      </P>
      <Tabulka
        hlavicka={['What', 'Usually insured by', 'Note']}
        radky={[
          ['Roof, facade, corridors, lift, shared pipes and wiring', 'the association (building insurance)', 'you pay for it in management contributions'],
          ['The flat’s interior: floors, tiling, internal doors, built-in items', 'you, with insurance of the residential unit', 'depends on the association’s policy, check'],
          ['Your furnishings: fitted kitchen, appliances, furniture', 'you, with household or contents insurance', 'the association’s policy may not cover them'],
          ['Damage the flat causes to neighbours', 'you, with owner’s liability insurance', 'flooding, fire, falling objects'],
          ['The tenant’s belongings and their liability', 'the tenant', 'your policy doesn’t reach them'],
        ]}
      />
      <P>
        Request the building’s insurance policy from the committee or the property manager. Look for
        whether it insures the whole building including the units or only the common parts, for what
        value, and what the excess is. Only then do you know what you need to insure yourself. In a family
        house or a flat outside an owners’ association, it’s all on you.
      </P>

      <H2 id="byt">Insuring the flat and its contents</H2>
      <P>
        Insurance of the residential unit covers the structural parts of the flat: walls, floors, windows,
        doors, pipes and wiring inside the flat. Household or contents insurance covers movable items. With
        a rental, it’s about what the landlord leaves in the flat: appliances, furniture, the kitchen.
        Exactly where the line lies is set by the policy terms. A fitted kitchen may be a structural part
        in one policy and furnishings in another.
      </P>
      <H3>Say that you rent it out</H3>
      <P>
        Insurers ask about renting because it changes the risk. A flat insured as your own home and then
        rented out is exactly the case where the circumstances stated in the policy have changed. The law
        requires you to report such a change without undue delay <Zakon>§ 2790 of the Civil Code</Zakon>. If
        you don’t, the insurer may cancel the policy and reduce the payout in the event of damage{' '}
        <Zakon>§ 2793 of the Civil Code</Zakon>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Read the policy terms from the other side too: some household policies assume that you live in
          the flat yourself. A flat rented out long-term may then not meet the conditions the policy was
          built on. Ask the insurer in writing and keep the answer.
        </p>
      </Ramecek>
      <H3>Underinsurance</H3>
      <P>
        The sum insured should match what it would cost to repair the flat or buy the furnishings again.
        If it’s lower, the insurer reduces the payout in the same proportion <Zakon>§ 2854 of the Civil Code</Zakon>,
        unless the policy says otherwise.
      </P>
      <Ramecek druh="priklad">
        <p>
          The flat’s furnishings are worth 400,000 CZK today, but they’re insured for 200,000 CZK because
          that’s how it was set up ten years ago. A fire causes 100,000 CZK of damage. The insurance covers
          half the value, so the insurer pays 50,000 CZK. The rest is on you, even though the damage was
          well below the sum insured.
        </p>
      </Ramecek>
      <P>
        So check the sum insured on every anniversary, after a renovation and after a bigger purchase of
        furnishings. Some policies have automatic indexation or a clause that underinsurance won’t be
        applied. It’s worth knowing whether yours does.
      </P>

      <H2 id="odpovednost">Landlord’s liability</H2>
      <P>
        Property owner’s liability insurance covers damage your flat causes to someone else. Typically a
        water supply pipe bursts and it leaks one floor down, a fire spreads from the flat to the
        neighbours, or a piece of the balcony falls off. As the owner you are liable for the condition of
        the flat, even if you don’t live in it.
      </P>
      <Seznam>
        <Polozka>
          <strong>It isn’t personal liability insurance.</strong> That covers what you cause as a person.
          For renting, you need liability arising from ownership of that specific property. It’s often
          arranged as part of the flat insurance, but not automatically.
        </Polozka>
        <Polozka>
          <strong>The payout limit.</strong> Flooding several flats or an injury can quickly reach millions.
          A low limit is a false economy.
        </Polozka>
        <Polozka>
          <strong>Damage from the flat caused by the tenant</strong> is handled primarily by their liability
          insurance. Whether yours also pays depends on who is liable for the damage. That’s why it pays for
          both sides to be insured.
        </Polozka>
      </Seznam>
      <P>
        In the event of damage, the insurer often wants to see that the equipment was in order. Gas and
        electrical inspection reports come in handy here. Which ones are mandatory is covered in the article
        on <OdkazClanek slug="povinne-revize">mandatory inspections</OdkazClanek>.
      </P>

      <H2 id="najemnik">Tenant’s insurance in the lease</H2>
      <P>
        The tenant insures their own belongings, i.e. their household, and their own liability. Your policy
        doesn’t reach their belongings, and their policy doesn’t cover your furnishings unless they have
        separately arranged liability insurance for damage to rented items. Only some insurers offer that.
      </P>
      <H3>Can you require the tenant to have insurance?</H3>
      <P>
        The law doesn’t regulate this obligation. A clause in the lease that the tenant takes out liability
        insurance and proves it on request is common in practice. For example, the lawyers of the consumer
        organisation dTest consider it reasonable, because the insurance is also in the tenant’s interest.
        Case law on it isn’t settled, and a clause imposing a clearly unreasonable obligation on the tenant
        is disregarded <Zakon>§ 2239 of the Civil Code</Zakon>. Therefore:
      </P>
      <Seznam>
        <Polozka>word it in practical terms: liability insurance for damage with a reasonable limit and proof on request,</Polozka>
        <Polozka>don’t attach strict penalties to it, as a dispute would then revolve around exactly that reasonableness,</Polozka>
        <Polozka>ask for proof at signing and then, say, once a year; a policy can be cancelled or left unpaid at any time,</Polozka>
        <Polozka>bear in mind that insurance covers neither normal wear and tear nor intentional damage.</Polozka>
      </Seznam>
      <P>
        The tenant’s insurance doesn’t replace the <OdkazClanek slug="jistota-kauce">security deposit</OdkazClanek>{' '}
        or your own insurance. It’s an extra layer. How to put the whole lease together is covered in the
        article on the <OdkazClanek slug="najemni-smlouva">lease agreement</OdkazClanek>.
      </P>

      <H2 id="najemne">Can you insure against unpaid rent?</H2>
      <P>
        On the Czech market you’ll come across loss-of-rent cover as an add-on. According to publicly
        available policy terms, however, it covers the situation where the flat can’t be used after an
        insured damage, such as a fire or flooding, and you lose the rent. It usually pays for a limited
        number of months or up to a limit. According to those terms, it doesn’t apply to a tenant who simply
        stops paying.
      </P>
      <P>
        We haven’t found commonly available insurance against non-paying tenants for small landlords. If
        someone offers it to you, read the terms: what counts as an insured event, after how many months it
        pays, what the waiting period is and what you have to do yourself before the insurer pays. You’re
        more reliably protected against non-payment by <OdkazClanek slug="provereni-najemnika">screening the tenant</OdkazClanek>,
        the deposit and a quick reaction. What to do when a tenant has already stopped paying is covered in
        the article on <OdkazClanek slug="neplatici-najemnik">non-paying tenants</OdkazClanek>.
      </P>

      <H2 id="vypoved">Anniversary, changes and cancelling a policy</H2>
      <P>
        An indefinite-term policy with an annual premium can’t be cancelled at any time. The law gives these options:
      </P>
      <Tabulka
        hlavicka={['When', 'How', 'When the insurance ends']}
        radky={[
          ['at the end of the insurance period (usually the anniversary)', 'notice delivered at least 6 weeks in advance', 'at the end of the period; if delivered late, only at the end of the next one'],
          ['within 2 months of taking out the policy', 'notice', 'after 8 days'],
          ['within 3 months of reporting an insured event', 'notice', 'after 1 month'],
          ['at any time', 'agreement with the insurer', 'as agreed'],
        ]}
      />
      <P>
        This is based on <Zakon>§ 2805 and 2807 of the Civil Code</Zakon>. A fixed-term policy with automatic
        renewal won’t be renewed if you decline it at least six weeks before it ends{' '}
        <Zakon>§ 2803 of the Civil Code</Zakon>. A specific policy may have further grounds, for example when
        the premium changes.
      </P>
      <Ramecek druh="pozor">
        <p>
          The new policy should start no later than the day the old one ends. Leaving a flat uninsured even
          for a week is an unnecessary risk. Put the cancellation deadline in your calendar two months before
          the anniversary, so you have time to compare offers.
        </p>
      </Ramecek>
      <P>
        If you don’t pay the premium, the insurer sends you a reminder and gives you at least a month. Then
        the insurance terminates <Zakon>§ 2804 of the Civil Code</Zakon>. Don’t use this as a way to get rid
        of a policy: the unpaid premium for the past period remains, and you may leave the flat uninsured
        sooner than you expect. Anniversaries also apply to liability and household policies, and each
        policy may have a different one.
      </P>

      <H2 id="dane">Insurance premiums and tax</H2>
      <P>
        If you claim
        <OdkazHeslo slug="skutecne-vydaje"> actual expenses</OdkazHeslo> on your rental income, premiums for
        the rented flat, its furnishings and liability arising from its ownership are an ordinary expense.
        Keep the insurance policy and proof of payment. With the
        <OdkazHeslo slug="vydajovy-pausal"> 30% flat rate</OdkazHeslo>, premiums aren’t claimed separately;
        the flat rate covers all expenses.
      </P>
      <Seznam>
        <Polozka>
          <strong>A policy covering several things at once</strong>, such as a rented flat and your own home,
          or liability in everyday life too: only the part relating to the rental belongs in expenses.
          Have an accountant assess how to determine it.
        </Polozka>
        <Polozka>
          <strong>Insurance payouts:</strong> if the insurer paid you for damage to the flat, send your
          accountant the payout document as well as the repair invoice, so they know how to handle it.
        </Polozka>
      </Seznam>
      <P>
        More on rental expenses is in the articles on <OdkazClanek slug="vydaje-z-pronajmu">actual
        expenses</OdkazClanek> and on <OdkazClanek slug="dane-z-pronajmu">rental income
        tax</OdkazClanek>, and in the glossary entry <OdkazHeslo slug="pojisteni-nemovitosti">insurance of
        a rented property</OdkazHeslo>.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio you record insurance policies for each flat: which belongs to which flat, how much it
          costs per year and when it ends. In the Excel export, insurance has its own sheet, so you have it
          to hand for your accountant too.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 December 2026" zdroje={META.zdroje} />
    </>
  )
}
