import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dan-pri-prodeji-bytu',
  nadpis: 'Tax on selling a flat in the Czech Republic: five years, ten years, or none',
  perex: 'In 2021 the holding period test was extended from five years to ten — but only for flats acquired since then. Older ones still have the five-year test. When income from a sale is exempt, what to do if you don’t pass the test, and how the tax base is calculated.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 9,
  sekce: [
    { id: 'tri-cesty', nadpis: 'Three routes to exemption' },
    { id: 'casovy-test', nadpis: 'The holding period test: five or ten years' },
    { id: 'bydliste', nadpis: 'Two years of residence' },
    { id: 'bytova-potreba', nadpis: 'Money used for your own housing' },
    { id: 'zaklad', nadpis: 'When you’re not exempt: how the tax is calculated' },
    { id: 'chyby', nadpis: 'Four mistakes that cost hundreds of thousands' },
  ],
  faq: [
    {
      otazka: 'Does the five-year or the ten-year test apply to my flat?',
      odpoved: 'The date you acquired ownership decides. For property acquired by 31 December 2020, the original five-year test applies; for property acquired from 1 January 2021, the ten-year test. This follows from the transitional provision of Act No. 386/2020 Coll.',
    },
    {
      otazka: 'When does the period start — from signing the contract or from the Land Registry?',
      odpoved: 'From the acquisition of ownership, i.e. from the legal effects of the entry in the Land Registry (katastr nemovitostí). These take effect on the day the application for entry is filed, not on the day the Land Registry decided. The day you signed the purchase contract does not decide anything on its own.',
    },
    {
      otazka: 'Do I have to declare the sale in my tax return even if it’s exempt?',
      odpoved: 'You don’t include exempt income in your tax return. But watch out for the duty to report exempt income over 5 million crowns — you meet it with a separate notification to the tax office, not through the tax return.',
    },
    {
      otazka: 'Is real estate acquisition tax still paid?',
      odpoved: 'No. It was abolished by Act No. 386/2020 Coll., and obligations for which the deadline for filing the return passed from 31 March 2020 also lapsed. So the buyer pays nothing of the four percent of the price.',
    },
    {
      otazka: 'What if I sell the flat at a loss?',
      odpoved: 'A loss on the sale of property under § 10 cannot be offset against other types of income. It can only be set off against other income of the same type in the same year — i.e. against a profit from another sale.',
    },
    {
      otazka: 'Is the test shortened if I inherited the flat?',
      odpoved: 'When inheriting from a relative in the direct line or from a spouse, the period is shortened by the time the deceased demonstrably owned the property. For other deceased persons it is not shortened.',
    },
  ],
  zdroje: [
    '§ 4(1)(a) and (b) of the Income Tax Act',
    'Act No. 386/2020 Coll. (abolition of the acquisition tax, transitional provisions)',
    '§ 10 and § 38v of the Income Tax Act',
  ],
}

export default function DanPriProdejiBytu() {
  return (
    <>
      <Perex>
        Most sales of flats are exempt from tax. But “most” is little comfort when you
        happen not to fit in — on a flat worth five million, it’s hundreds of thousands of crowns.
      </Perex>

      <Shrnuti>
        <li>Acquired by the end of 2020 → 5-year holding test. From 2021 → 10 years.</li>
        <li>Two years of residence in the flat give an exemption regardless of the holding test.</li>
        <li>Using the money for your own housing needs gives an exemption even if you fail the test.</li>
        <li>Real estate acquisition tax has been abolished; the buyer pays nothing.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="tri-cesty">Three routes to exemption</H2>
      <P>
        The law offers three separate reasons why you don’t have to pay tax on income from a sale. Meeting
        one of them is enough.
      </P>
      <Tabulka
        hlavicka={['Route', 'Condition', 'Where in the law']}
        radky={[
          ['Holding period test', 'you owned it for 5 or 10 years, depending on the acquisition date', '§ 4(1)(b)'],
          ['Residence', 'you had your residence in the flat for the last 2 years before the sale', '§ 4(1)(a)'],
          ['Housing needs', 'you use the money to secure your own housing needs', '§ 4(1)(a) and (b)'],
        ]}
      />
      <P>
        For a buy-to-let flat you’ve never lived in, where you want to use the money elsewhere, only
        one remains — the holding period test. That’s why it gets talked about the most.
      </P>

      <H2 id="casovy-test">The holding period test: five or ten years</H2>
      <P>
        Until 2020, the holding period test (časový test) was five years. Act No. 386/2020 Coll. extended it to ten years from 1 January 2021.
        What’s crucial is its transitional provision: for property acquired
        <strong> before</strong> the change took effect, the exemption under the previous wording applies.
      </P>
      <Ramecek druh="priklad">
        <p>
          Flat bought in September 2019 → five-year test applies; from September 2024 the sale is exempt.<br />
          Flat bought in February 2021 → ten-year test applies; it will only be exempt from February 2031.<br />
          Two neighbours, almost identical flats, a difference of five years.
        </p>
      </Ramecek>
      <P>
        The period runs from the <strong>acquisition of ownership</strong>, which for a property
        recorded in the Land Registry is the day the entry took legal effect — i.e. the day the application
        for entry was filed. Not the day the purchase contract was signed, and not the day the Land Registry decided.
      </P>
      <Ramecek druh="pozor">
        <p>
          <Zakon>§ 4</Zakon> has an exception to both tests that people forget: the exemption doesn’t
          apply to property that is, or during the relevant period was, included in business
          assets. For the five-year test it’s 2 years from removal, for the ten-year test 10 years before
          the sale. If you had the flat among your business assets as a self-employed person (OSVČ), account for that separately.
        </p>
      </Ramecek>

      <H2 id="bydliste">Two years of residence</H2>
      <P>
        The second route concerns your own home: if you had your <strong>residence in the flat for at least 2 years
        immediately before the sale</strong>, the income is exempt regardless of how long
        you’ve owned the flat.
      </P>
      <P>
        Residence (bydliště) is not the same as the permanent address registered with the authorities (trvalý pobyt). It’s the place where you actually
        stay with the intention of living there — permanent address is just one piece of evidence. The tax office also looks
        at where your post goes, where you have energy contracts and where you really lived.
      </P>
      <P>
        For a buy-to-let flat, this route usually isn’t an option. I mention it because it comes
        in handy when you’re deciding which of two flats to sell.
      </P>

      <H2 id="bytova-potreba">Money used for your own housing</H2>
      <P>
        The third route is the emergency brake: even if you don’t pass the test, the income is exempt if you
        <strong> use the proceeds to secure your own housing needs</strong>.
      </P>
      <Seznam>
        <Polozka>
          <strong>It must be your own housing need</strong>, not a flat for your children or parents,
          and not another buy-to-let flat.
        </Polozka>
        <Polozka>
          <strong>The use is bound by deadlines</strong> and must be reported to the tax office.
          This is the point where one consultation with a tax adviser pays off before you sign
          the purchase contract — not in March when filing your return.
        </Polozka>
        <Polozka>
          <strong>Paying off a mortgage</strong> on your own home counts as a housing need.
          Paying off a mortgage on a rented flat doesn’t.
        </Polozka>
      </Seznam>

      <H2 id="zaklad">When you’re not exempt: how the tax is calculated</H2>
      <P>
        Non-exempt income from the sale of property counts as other income
        under <Zakon>§ 10</Zakon>. The tax base is the difference between income and expenses.
      </P>
      <Tabulka
        hlavicka={['What is deducted', 'Note']}
        radky={[
          ['The purchase price you paid for the flat', 'inherited and gifted flats are handled differently'],
          ['Demonstrably incurred costs of repairs and maintenance', 'you need the receipts'],
          ['Technical improvement', 'renovation that increased the value'],
          ['Costs connected with the sale', 'commission, expert valuation, legal services'],
          ['Depreciation, if you depreciated the flat', 'not an extra item — on the contrary, the acquisition price is reduced by the depreciation claimed'],
        ]}
      />
      <P>
        The last row matters for buy-to-let flats. If you
        <OdkazHeslo slug="odpis"> depreciated</OdkazHeslo> the flat and reduced your tax on rent that way, it shows up
        when you sell — you deduct only the residual value, not the full acquisition price. So the tax saving from depreciation
        is partly clawed back.
      </P>
      <P>
        The result is taxed at the rate that applies to your total tax base: 15%, or 23% above the statutory threshold.
        A one-off sale of a flat can easily push your tax base into the higher rate — and that’s exactly the
        situation where it pays to ask an adviser in advance.
      </P>

      <H2 id="chyby">Four mistakes that cost hundreds of thousands</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Counting the test from the signing of the contract.</strong> It counts from the legal effects of the entry.
          A few weeks can decide whether you’re in or out.
        </Polozka>
        <Polozka>
          <strong>Not knowing about future sale contracts.</strong> The law also covers the case where the sale
          takes place only after the test period has passed, but a <strong>contract for a future sale</strong> was
          concluded earlier. The exemption doesn’t apply to such income. So pushing back the signing of a reservation
          agreement by two months may not be enough.
        </Polozka>
        <Polozka>
          <strong>Throwing away renovation receipts.</strong> Invoices for a new bathroom reduce the tax
          base. Without them, you pay tax on the whole difference. Keep them for as long as you own the flat.
        </Polozka>
        <Polozka>
          <strong>Forgetting to report exempt income.</strong> Exempt income over
          5 million crowns must be reported to the tax office under <Zakon>§ 38v</Zakon>, even though it isn’t taxed.
          Failing to do so can lead to a fine.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Some good news to finish: <strong>real estate acquisition tax (daň z nabytí nemovitých věcí) no longer exists.</strong>{' '}
          It was abolished by Act No. 386/2020 Coll., so the buyer pays nothing of the four percent of the price.
          If someone mentions it in connection with a sale, they’re working with outdated information.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          In Housio, each flat has its acquisition price, the cost of renovation and attached repair invoices —
          exactly what you deduct from the income when you sell. An export to Excel turns it into
          documents for your tax adviser in a few seconds instead of an evening spent with binders.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 October 2026" zdroje={META.zdroje} />
    </>
  )
}
