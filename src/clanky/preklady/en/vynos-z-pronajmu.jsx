import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vynos-z-pronajmu',
  nadpis: 'Rental yield in the Czech Republic: how to calculate it honestly',
  perex: 'Gross yield tells you the flat earns five percent. After deducting what you really pay, it’s often half that. How to calculate net yield, what belongs in the costs and why the return on your own capital is a different number from the yield on the flat’s price.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 9,
  sekce: [
    { id: 'hruby', nadpis: 'Gross yield and why it isn’t enough on its own' },
    { id: 'cisty', nadpis: 'Net yield: what has to be deducted' },
    { id: 'kapital', nadpis: 'Return on your own capital' },
    { id: 'neobsazenost', nadpis: 'Expect the flat to be empty now and then' },
    { id: 'zhodnoceni', nadpis: 'A rise in value isn’t yield until you sell' },
    { id: 'srovnani', nadpis: 'What to compare the yield with' },
  ],
  faq: [
    {
      otazka: 'What is a good yield for a flat?',
      odpoved: 'There’s no universal number, and anyone who claims one is selling something. A meaningful comparison is against a risk-free alternative: if a savings account or a government bond gives you about as much as the flat’s net yield, you’re getting nothing extra for the risk and the work. The difference between them is what renting pays you for the hassle.',
    },
    {
      otazka: 'Should I include the mortgage repayment in the yield?',
      odpoved: 'Not in the net yield on the property’s price — that should measure the property, not how it’s financed. In the return on your own capital, yes, but only the interest part; repaying the principal isn’t a cost, just moving money from your account into an asset.',
    },
    {
      otazka: 'Does depreciation belong in the costs?',
      odpoved: 'In the tax calculation yes, in the cash calculation no. Depreciation lowers your tax, but no money leaves your account. To judge whether the flat pays off, work mainly with cash; then add depreciation on top as a tax saving.',
    },
    {
      otazka: 'How do I calculate the yield when I’m only just buying the flat?',
      odpoved: 'Include the side costs in the purchase price — the fee for registration in the Land Registry (katastr nemovitostí), the valuation, legal services, commission, and above all the cost of getting the flat into a rentable state. Without them, the yield comes out a whole percentage point too optimistic.',
    },
    {
      otazka: 'Does it make sense to calculate the yield on a flat I’ve owned for years?',
      odpoved: 'Yes, but not from the original purchase price. Calculate it from today’s market value: that’s the amount you actually hold in the flat. A flat bought ten years ago may show a lovely yield on the price back then and not much on today’s — and it’s that second number that decides whether to keep it.',
    },
  ],
  zdroje: ['Own calculation; the rates and deadlines used are based on Czech tax regulations in force as of the update date.'],
}

export default function VynosZPronajmu() {
  return (
    <>
      <Perex>
        “That flat makes six percent.” It’s almost always the gross yield, i.e. annual rent divided by the
        price. The numbers left over after tax, insurance, the repair fund and one empty month look
        completely different.
      </Perex>

      <Shrnuti>
        <li>Gross yield = annual rent ÷ purchase price including side costs.</li>
        <li>Net yield deducts everything that leaves your account.</li>
        <li>Vacancy isn’t bad luck, it’s a budget item.</li>
        <li>A rise in value isn’t income until you sell.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="hruby">Gross yield and why it isn’t enough on its own</H2>
      <P>
        Gross yield is the simplest number you can have about a flat:
      </P>
      <Ramecek druh="priklad">
        <p>
          A flat for 4,500,000 CZK, rent of 18,000 CZK a month excluding services.<br />
          Annual rent 216,000 CZK ÷ 4,500,000 CZK = <strong>4.8% gross yield</strong>.
        </p>
      </Ramecek>
      <P>
        There are two things that most often inflate this number. First: only the purchase price is
        counted, not what the purchase really cost. Second: the rent includes advance payments for
        services, which aren’t your income — you only collect them and at the end of the year
        you
        <OdkazClanek slug="vyuctovani-sluzeb"> settle them</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          The purchase price also includes side costs: the fee for registration in the Land Registry,
          the valuation for the bank, legal services, any commission and above all whatever you had to
          put into the flat before it could be rented out. For an older flat that’s often hundreds of
          thousands, and it shifts the yield by half a percentage point or more.
        </p>
      </Ramecek>

      <H2 id="cisty">Net yield: what has to be deducted</H2>
      <P>
        Net yield works with what actually leaves your account. The list isn’t long, but hardly anyone
        has all of it:
      </P>
      <Tabulka
        hlavicka={['Item', 'Typically per year', 'Note']}
        radky={[
          ['Real estate tax (daň z nemovitých věcí)', 'hundreds to a few thousand CZK', 'paid by the owner, rates went up from 2024'],
          ['Property insurance', 'a few thousand CZK', 'tax-deductible expense'],
          ['Repair fund contribution', 'thousands to tens of thousands CZK', 'for a unit in an owners’ association (SVJ), borne by the owner'],
          ['Repairs and maintenance', 'hard to estimate, set aside a reserve', 'the most underestimated item'],
          ['Inspections', 'hundreds to thousands CZK', 'gas, electrics, chimney'],
          ['Vacancy', 'see below', 'count on it even if there was none this year'],
          ['Income tax', '15% of the tax base', 'after deducting expenses or the flat rate'],
        ]}
      />
      <P>
        You then calculate net yield as <strong>(annual rent − annual costs) ÷ purchase price</strong>.
        From the example above: 216,000 CZK in rent, 38,000 CZK in costs, tax of 26,700 CZK on the
        difference — leaving 151,300 CZK, i.e. <strong>3.4% net yield</strong>. Almost a third of the
        4.8% has gone.
      </P>
      <P>
        Exactly how much tax you pay depends on whether you claim actual expenses or
        the<OdkazHeslo slug="vydajovy-pausal"> flat-rate expense deduction</OdkazHeslo>. The
        <OdkazKalkulacka slug="dan-z-pronajmu"> rental income tax calculator</OdkazKalkulacka> works out
        both options side by side, and the wider context is covered in
        the <OdkazClanek slug="dane-z-pronajmu">article on rental income tax</OdkazClanek>.
      </P>

      <H2 id="kapital">Return on your own capital</H2>
      <P>
        Two different questions, two different numbers:
      </P>
      <Seznam>
        <Polozka>
          <strong>Does the flat pay off?</strong> → the yield on the full purchase price, regardless of
          how it’s financed. It measures the property.
        </Polozka>
        <Polozka>
          <strong>Does it pay off for me to put my money into it?</strong> → the return on your own
          capital, i.e. on what you put into the flat yourself. It measures your investment.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          The same flat for 4,500,000 CZK, a mortgage of 3,000,000 CZK, own money 1,500,000 CZK.
          Interest for the year 135,000 CZK (4.5%). Net income after costs and tax was 151,300 CZK;
          after interest, 16,300 CZK is left.<br />
          Return on own capital: 16,300 ÷ 1,500,000 = <strong>1.1%</strong>.<br />
          At the same time, though, the tenants paid off part of the principal over the year — and that
          stays with you as an asset.
        </p>
      </Ramecek>
      <P>
        This is what leverage does in both directions. When the interest rate is lower than the
        property’s net yield, the mortgage raises the return on your own money. When it’s higher, it
        lowers it — and can even pull it below zero. Limits and conditions are covered in
        the <OdkazClanek slug="hypoteka-na-investicni-byt">article on mortgages for buy-to-let flats</OdkazClanek>.
      </P>

      <H2 id="neobsazenost">Expect the flat to be empty now and then</H2>
      <P>
        Between two tenants there’s almost always a gap: the notice period, cleaning, painting, the
        listing, viewings, signing. A month is an optimistic estimate.
      </P>
      <P>
        One empty month a year means 11 rent payments come in instead of 12 — i.e. 8.3% less income. In
        the example above, that turns a net yield of 3.4% into 3.1%. And that’s the case where nothing
        goes wrong.
      </P>
      <Ramecek druh="pozor">
        <p>
          Don’t count vacancy as “it didn’t happen this year, so zero”. Count it as an average: if your
          tenants change every three years and the changeover takes a month, that’s one month in
          36 — roughly 2.8% a year, permanently.
        </p>
      </Ramecek>

      <H2 id="zhodnoceni">A rise in value isn’t yield until you sell</H2>
      <P>
        A flat you bought for 3,000,000 CZK that’s worth 4,500,000 CZK today has earned you
        1,500,000 CZK. On paper. Until you sell, it isn’t income — you can’t live on it and you can’t
        pay for a roof repair with it.
      </P>
      <P>
        What’s more, it isn’t all yours. If the income from the sale isn’t exempt, you’ll pay tax on
        it — and what decides that is when you acquired the flat.
        It’s covered in the <OdkazClanek slug="dan-pri-prodeji-bytu">article on tax when selling a flat</OdkazClanek>.
      </P>
      <P>
        Counting the rise in value as part of rental yield therefore mixes two different things. Renting
        is regular income with regular costs. A rise in value is a one-off and uncertain item that shows
        up once — or doesn’t.
      </P>

      <H2 id="srovnani">What to compare the yield with</H2>
      <P>
        A number on its own says nothing. It only makes sense in comparison — and not with another flat,
        but with the alternative you actually have.
      </P>
      <Seznam>
        <Polozka>
          <strong>With the risk-free rate.</strong> A savings account or a government bond costs nothing
          and takes no time. The difference between them and the flat’s net yield is what renting pays
          you for the risk and the work. If the difference is zero, you’re doing it for free.
        </Polozka>
        <Polozka>
          <strong>With your own time.</strong> Renting isn’t passive income. Viewings, service charge
          statements, inspections, repairs, the occasional dispute. If you do it yourself, it’s a few
          dozen hours a year — and they aren’t counted in that yield.
        </Polozka>
        <Polozka>
          <strong>With the condition of the flat.</strong> A flat that will need a new bathroom and
          windows in five years doesn’t have the yield the spreadsheet shows. It has a yield lower by that
          renovation — just not yet paid for.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          In Housio you see each flat’s income and expenses for the year side by side, plus the
          occupancy — exactly the numbers net yield is calculated from. You don’t have to dig them out of
          your bank and your folder of invoices, and you don’t have to guess how many months the flat was
          empty.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 October 2026" zdroje={META.zdroje} />
    </>
  )
}
