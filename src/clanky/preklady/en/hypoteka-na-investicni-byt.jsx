import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'hypoteka-na-investicni-byt',
  nadpis: 'Buy-to-let mortgage in the Czech Republic: what changed from April 2026',
  perex: 'The Czech National Bank recommended stricter limits for buy-to-let mortgages — LTV 70% and DTI 7. What it means for your third property, what counts as a buy-to-let mortgage and why, for tax, interest is something different from the repayment.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'limity', nadpis: 'Which limits apply today' },
    { id: 'investicni', nadpis: 'What a buy-to-let mortgage is' },
    { id: 'doporuceni', nadpis: 'A recommendation is not a ban' },
    { id: 'prijem', nadpis: 'Does the bank count rent as income' },
    { id: 'dane', nadpis: 'Interest yes, repayment no' },
    { id: 'rizika', nadpis: 'What to fear with leverage' },
  ],
  faq: [
    {
      otazka: 'Which mortgage limits are binding right now?',
      odpoved: 'Only the upper LTV limit is binding: 80% of the value of the mortgaged property, or 90% for applicants under 36 financing their own home. Under the decision of the CNB Bank Board, the DTI and DSTI ratios remain deactivated, i.e. without a binding upper limit.',
    },
    {
      otazka: 'What exactly did the CNB recommend for buy-to-let mortgages?',
      odpoved: 'In a press release of 27 November 2025, it recommended that lenders apply a more prudent level of LTV 70% and DTI 7 to buy-to-let mortgage loans from 1 April 2026. It is a recommendation, not a binding decree — but in practice banks follow it.',
    },
    {
      otazka: 'When is a mortgage a buy-to-let mortgage according to the CNB?',
      odpoved: 'According to the definition in the same release, it is a loan granted to acquire a third or further residential property, or to acquire a residential property intended for letting. So it’s not only your intention that matters, but also how many properties you already own.',
    },
    {
      otazka: 'Can I deduct mortgage interest from rental income?',
      odpoved: 'If you claim actual expenses, yes — interest on a loan used to buy a rented property is a tax-deductible expense. Repayment of the principal is not an expense; it only reduces the debt. With flat-rate expenses you can’t deduct anything extra, as the flat rate covers everything.',
    },
    {
      otazka: 'Will the bank take into account the rent I’ll get from the flat?',
      odpoved: 'Usually partly — banks typically recognise only part of the expected rent, and often only after you provide a signed lease. Don’t rely on full income from a flat that isn’t let yet; with your first buy-to-let flat, expect to have to carry the loan from your other income.',
    },
    {
      otazka: 'Should I take a mortgage if I have the full amount for the flat?',
      odpoved: 'It’s a question of comparing the interest rate with the yield, not one with a universal answer. When the interest is lower than the flat’s net yield, leverage increases the return on your own money. When it’s higher, it reduces it. And any leverage also magnifies losses.',
    },
  ],
  zdroje: [
    'Czech National Bank, press release of 27 November 2025 (recommendation on buy-to-let mortgage loans)',
    'Czech National Bank, setting of the upper limits of the LTV, DTI and DSTI credit ratios',
    '§ 24 of the Income Tax Act',
  ],
}

export default function HypotekaNaInvesticniByt() {
  return (
    <>
      <Perex>
        Since April 2026, banks have been stricter with buy-to-let mortgages (investiční hypotéky). It isn’t a law or a decree;
        it’s a recommendation from the Czech National Bank (ČNB) — but in practice loans are approved according to it.
      </Perex>

      <Shrnuti>
        <li>Only LTV 80% is binding (90% for under-36s buying their own home).</li>
        <li>DTI and DSTI remain deactivated, with no binding limit.</li>
        <li>For buy-to-let mortgages, the CNB recommends LTV 70% and DTI 7 from 1 April 2026.</li>
        <li>Buy-to-let = a third or further flat, or a flat intended for letting.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="limity">Which limits apply today</H2>
      <Tabulka
        hlavicka={['Ratio', 'What it measures', 'Binding limit']}
        radky={[
          ['LTV', 'loan ÷ value of the mortgaged property', '80%, or 90% for applicants under 36 buying their own home'],
          ['DTI', 'total debt ÷ annual net income', 'deactivated — no binding limit'],
          ['DSTI', 'monthly repayments ÷ monthly net income', 'deactivated — no binding limit'],
        ]}
      />
      <P>
        The fact that DTI and DSTI have no binding limit doesn’t mean the bank doesn’t calculate them. It does,
        just by its own rules. Deactivation means the CNB doesn’t force it to.
      </P>

      <H2 id="investicni">What a buy-to-let mortgage is</H2>
      <P>
        The definition in the CNB recommendation is specific and worth reading, because it doesn’t only affect people
        who call themselves “investors”. A buy-to-let mortgage is a loan granted:
      </P>
      <Seznam>
        <Polozka><strong>to acquire a third or further residential property</strong>, or</Polozka>
        <Polozka><strong>to acquire a residential property intended for letting.</strong></Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          It’s the first condition that surprises people. You have the flat you live in, a cottage inherited from your grandmother,
          and you’re buying a small flat for your daughter while she studies? That’s a third residential property — and under
          the recommendation the bank will apply the stricter limit, even though it’s no investment at all.
        </p>
      </Ramecek>
      <P>
        The difference in practice: with a regular mortgage you put down 20% of the price, with a buy-to-let one 30%. For a flat costing
        4,500,000 CZK, that’s 900,000 CZK versus 1,350,000 CZK — 450,000 CZK more of your own money.
      </P>

      <H2 id="doporuceni">A recommendation is not a ban</H2>
      <P>
        In the same release of 27 November 2025, the CNB left capital buffers unchanged and issued the limits
        for buy-to-let mortgages as a <strong>recommendation</strong>, not a binding limit.
        It noted itself that legal bindingness would be essential for a level playing field in the market —
        in other words, that it would prefer it.
      </P>
      <P>
        For you, the practical takeaway is that <strong>banks differ</strong>. Each implements the recommendation
        in its own way and some may be more accommodating. So it makes sense to ask more than one,
        and to ask specifically: “Do you consider this loan a buy-to-let mortgage under the CNB recommendation?”
      </P>

      <H2 id="prijem">Does the bank count rent as income</H2>
      <P>
        Partly and cautiously. Typically the bank recognises only part of the expected rent —
        it keeps the rest as a buffer for vacancy and costs. And it often wants to see a signed
        lease, not an estimate based on listings.
      </P>
      <P>
        With your first buy-to-let flat, then, expect to have to carry the loan from your other
        income. Only with the next one will the payment history from the first flat help you — and there it helps to have
        your income documented, not just claimed.
      </P>
      <Ramecek druh="priklad">
        <p>
          A flat for 4,500,000 CZK, rent 18,000 CZK a month. The bank recognises 70% of the rent, i.e.
          12,600 CZK. The repayment on a mortgage of 3,150,000 CZK (LTV 70%) over 25 years at 4.5% is roughly
          17,500 CZK. You must cover the difference of 4,900 CZK a month from your own income — and that’s while
          the flat is let.
        </p>
      </Ramecek>

      <H2 id="dane">Interest yes, repayment no</H2>
      <P>
        This is the most common mistake in the tax return for rental income. A mortgage repayment has two parts,
        and for tax purposes they behave completely differently.
      </P>
      <Tabulka
        hlavicka={['Part of the repayment', 'For tax', 'Why']}
        radky={[
          ['Interest', 'deductible expense', 'it’s the price of borrowed money'],
          ['Principal', 'not an expense', 'you’re just paying off debt; the asset stays yours'],
          ['Loan account fees', 'deductible expense', 'related to earning the income'],
          ['Property insurance', 'deductible expense', 'related to the rented property'],
        ]}
      />
      <P>
        You can claim interest only with <OdkazHeslo slug="skutecne-vydaje">actual expenses</OdkazHeslo>.
        With <OdkazHeslo slug="vydajovy-pausal">flat-rate expenses</OdkazHeslo>, everything is included
        in the flat rate and you deduct nothing extra — which for a mortgaged flat usually means
        the flat rate doesn’t pay off. Both options are compared in
        the article <OdkazClanek slug="dane-z-pronajmu">on tax on rental income</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Don’t confuse this with deducting interest on a loan for <strong>your own housing needs</strong>{' '}
          under <Zakon>§ 15</Zakon>, which people deduct from the tax base for their own home.
          For a flat you rent out, it’s a different matter: the interest is an expense incurred to earn income
          under <Zakon>§ 24</Zakon>.
        </p>
      </Ramecek>

      <H2 id="rizika">What to fear with leverage</H2>
      <P>
        A mortgage magnifies the result in both directions. What happens when something goes wrong:
      </P>
      <Seznam>
        <Polozka>
          <strong>An empty flat.</strong> The rent doesn’t come in, the repayment does go out. Three months without a tenant
          in a flat where the repayment exceeds the rent means taking money from elsewhere.
        </Polozka>
        <Polozka>
          <strong>End of the fixed-rate period.</strong> The interest rate changes, and so does the repayment. A flat that made money at 2.5%
          loses money at 5.5% — and there’s nothing you can do about it until the fixed period ends.
        </Polozka>
        <Polozka>
          <strong>A tenant who doesn’t pay.</strong> Recovery takes months and the repayment runs the whole time.
          The procedure is described in <OdkazClanek slug="neplatici-najemnik">the article on tenants who don’t pay</OdkazClanek>,
          but even the fastest procedure won’t get your money back immediately.
        </Polozka>
        <Polozka>
          <strong>A fall in price.</strong> At LTV 70%, a 30% drop is enough for the debt to equal the value.
          The bank will see that when you refinance.
        </Polozka>
      </Seznam>
      <P>
        None of this is a reason not to take a mortgage. It’s a reason to have a reserve — and for a flat bought
        on credit, a sensible one is considered to be at least six months of repayments set aside, plus a reserve for repairs.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio you record a flat’s income and expenses, including interest and insurance premiums, so at the end of the year
          you have the basis for actual expenses in one place and don’t have to piece it together from bank statements. The annual
          overview also shows you how many months the flat was occupied.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 October 2026" zdroje={META.zdroje} />
    </>
  )
}
