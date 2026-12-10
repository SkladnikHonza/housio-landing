import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dane-z-pronajmu',
  nadpis: 'Tax on rental income in Czechia: 30% flat-rate or actual expenses?',
  perex: 'Worked out on a real flat — when the flat-rate deduction pays off, when depreciation and mortgage interest win, what the filing deadlines are and what to keep all year.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 11,
  sekce: [
    { id: 'kdy', nadpis: 'When you have to file a return, and by when' },
    { id: 'paragraf', nadpis: 'Rental income under § 9, not a trade' },
    { id: 'pausal', nadpis: 'The 30% flat rate, capped at 600,000 CZK' },
    { id: 'skutecne', nadpis: 'Actual expenses: what you may deduct' },
    { id: 'odpisy', nadpis: 'Depreciation — the item the flat rate never catches up with' },
    { id: 'srovnani', nadpis: 'A comparison on one flat' },
    { id: 'omyly', nadpis: 'Four mistakes that cost money' },
    { id: 'doklady', nadpis: 'What to keep all year' },
  ],
  faq: [
    {
      otazka: 'Do I pay social security and health insurance on rental income?',
      odpoved: 'No. Rental income under § 9 does not enter the assessment base for social security or health insurance. That is exactly why renting out usually isn’t worth running as a trade — there, contributions would apply.',
    },
    {
      otazka: 'Can I switch between the flat rate and actual expenses every year?',
      odpoved: 'You choose the method for the whole tax period and can’t change it within the year. You can switch between years, but the switch has tax consequences — typically an adjustment of the tax base. Work it out in advance, ideally with a tax adviser.',
    },
    {
      otazka: 'How long does a flat take to depreciate?',
      odpoved: 'A flat and a residential building belong to the fifth depreciation group, meaning 30 years. With straight-line depreciation, the first year is a lower percentage of the entry price and the following years a fixed amount.',
    },
    {
      otazka: 'Is rent the tenant didn’t pay taxed?',
      odpoved: 'For an individual with income under § 9, what is taxed is what you actually received in the given year. Rent that was due but not paid isn’t taxed. If the tenant pays it later, you tax it in the year the payment arrived.',
    },
    {
      otazka: 'Do I need a trade licence to rent out a flat?',
      odpoved: 'Not for an ordinary long-term lease. But as soon as you add services to the housing, such as cleaning, changing bed linen or a reception — typically with short-term rentals via platforms — it becomes an accommodation service, which requires a trade licence.',
    },
  ],
  zdroje: ['§ 9 and § 38g of the Income Tax Act', 'information from the Czech Financial Administration (Finanční správa)'],
}

export default function DaneZPronajmu() {
  return (
    <>
      <Perex>
        Income from renting out a flat is taxed under <Zakon>§ 9 of the Income Tax Act</Zakon>. The decision
        that costs you the most money comes down to one thing: whether you claim the 30% flat-rate
        deduction or your actual expenses. For a flat with a mortgage, the difference can easily be tens
        of thousands a year.
      </Perex>

      <Shrnuti>
        <li>No social security or health insurance is paid on rental income under § 9.</li>
        <li>The flat rate is 30% of income, at most 600,000 CZK — so fully used up to an income of 2 million a year.</li>
        <li>Actual expenses almost always win if you have a mortgage or claim depreciation.</li>
        <li>What’s taxed is what you actually received, not what you charged.</li>
        <li>The deadline is three months after the end of the year, four if filing electronically, six with an adviser.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">When you have to file a return, and by when</H2>
      <P>
        Two thresholds tell you:
      </P>
      <Seznam>
        <Polozka>
          <strong>You’re employed</strong> and on top of that have rental income over <strong>20,000 CZK</strong> a
          year? You file a tax return and your employer can’t do your annual tax settlement.
        </Polozka>
        <Polozka>
          <strong>You’re not employed</strong>? Your total annual income decides — you file a return
          when it exceeds <strong>50,000 CZK</strong>.
        </Polozka>
      </Seznam>
      <Tabulka
        hlavicka={['How you file', 'Deadline', 'Who it’s for']}
        radky={[
          ['On paper', '3 months after the end of the year (usually 1 April)', 'Those without a data box'],
          ['Electronically', '4 months (usually early May)', 'Via data box or the online portal'],
          ['Through a tax adviser', '6 months (usually 1 July)', 'The power of attorney must be filed in time'],
        ]}
      />
      <P>
        If the deadline falls on a weekend or public holiday, it moves to the next working day — which is
        why the electronic deadline is sometimes 2 May and sometimes 4 May.
      </P>

      <H2 id="paragraf">Rental income under § 9, not a trade</H2>
      <P>
        An ordinary long-term flat lease is rental income under § 9. It isn’t a business, you don’t need a
        trade licence and you don’t pay insurance contributions on it. The line shifts the moment you add
        services to the housing — cleaning, changing bed linen, a reception, short guest stays. Then it’s
        an accommodation service under § 7 with everything that entails, as I explain
        in the article <OdkazClanek slug="kratkodoby-pronajem">on short-term rentals</OdkazClanek>.
      </P>

      <H2 id="pausal">The 30% flat rate, capped at 600,000 CZK</H2>
      <P>
        You deduct 30% from your income, but no more than 600,000 CZK a year. The cap is fully used at an
        income of 2 million CZK a year; above that the flat rate doesn’t grow. You don’t have to prove
        anything or keep receipts, and you only keep a record of income.
      </P>
      <P>
        The flat rate makes sense for a flat without a mortgage, one you inherited or paid off long ago and
        where you didn’t repair anything last year. But as soon as you have depreciation or interest, it
        usually loses.
      </P>

      <H2 id="skutecne">Actual expenses: what you may deduct</H2>
      <Seznam>
        <Polozka><strong>Depreciation</strong> of the flat — the biggest item, see below.</Polozka>
        <Polozka><strong>Mortgage interest</strong> on buying the rented flat (not the principal, only the interest).</Polozka>
        <Polozka><strong>Repairs and maintenance</strong> — painting, fixing the boiler, replacing a tap.</Polozka>
        <Polozka><strong>Insurance</strong> of the property and liability insurance.</Polozka>
        <Polozka><strong>Real estate tax</strong> (daň z nemovitých věcí) on the rented flat.</Polozka>
        <Polozka><strong>Contributions to the repair fund</strong> to the extent they cover repair and management costs.</Polozka>
        <Polozka><strong>Property manager’s fee</strong>, estate agent’s commission for finding a tenant, advertising.</Polozka>
        <Polozka><strong>Bank fees</strong> for an account used for the rental, postage, travel to the flat.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Technical improvement is not a repair.</strong> A new fitted kitchen, insulation or a
          bathroom rebuild doesn’t go into expenses all at once — it increases the entry price and is
          depreciated. The threshold is 80,000 CZK per tax period per asset.
        </p>
      </Ramecek>
      <P>
        A detailed breakdown of the individual items and documents is in the article
        on <OdkazClanek slug="vydaje-z-pronajmu">actual expenses from renting</OdkazClanek>.
      </P>

      <H2 id="odpisy">Depreciation — the item the flat rate never catches up with</H2>
      <P>
        A flat belongs to the fifth depreciation group, so it’s depreciated over 30 years. The entry price
        is the purchase price of the flat; the value of the land isn’t depreciated, so for a family house
        the price has to be split.
      </P>
      <Ramecek druh="priklad">
        <p>
          A flat bought for 2,400,000 CZK. With straight-line depreciation, the annual depreciation in the
          following years is roughly <strong>80,000 CZK</strong>. That’s how much your tax base drops every
          year without you paying anything — you spent the money when you bought it.
        </p>
      </Ramecek>
      <P>
        If you bought the flat well before you started renting it out, there are special rules for
        determining the entry price. That’s exactly a question for an accountant — the difference in
        depreciation can be significant, and a wrongly set entry price drags on for the full thirty years.
      </P>

      <H2 id="srovnani">A comparison on one flat</H2>
      <Ramecek druh="priklad">
        <p>
          <strong>Rent of 20,000 CZK a month, i.e. 240,000 CZK a year.</strong>
        </p>
        <p>
          <strong>Flat rate:</strong> expenses 72,000 CZK, tax base 168,000 CZK, tax at 15% =
          <strong> 25,200 CZK</strong>.
        </p>
        <p>
          <strong>Actual expenses:</strong> depreciation 80,000 + mortgage interest 48,000 + repairs 25,000
          + insurance 4,000 + real estate tax 1,500 = 158,500 CZK. Tax base 81,500 CZK,
          tax at 15% = <strong>12,225 CZK</strong>.
        </p>
        <p>
          A difference of <strong>12,975 CZK a year</strong> — almost seven months’ rent over ten years.
        </p>
      </Ramecek>
      <P>
        The tax rate is 15% for the part of the tax base up to 36 times the average wage and 23% above that
        threshold. With one rented flat you usually won’t reach the higher rate unless you also have a high
        income from employment.
      </P>

      <H2 id="omyly">Four mistakes that cost money</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Advance payments for services aren’t your income</strong> if you only collect them, pay
          suppliers from them and settle them at the end of the year. The rent is the income.
        </Polozka>
        <Polozka>
          <strong>The security deposit (jistota) isn’t income</strong> — it’s a refundable advance. It only
          becomes income when you lawfully keep part of it.
        </Polozka>
        <Polozka>
          <strong>Unpaid rent isn’t taxed.</strong> What’s taxed is what you actually received in the given year.
        </Polozka>
        <Polozka>
          <strong>The flat rate doesn’t mean no records.</strong> You still have to be able to prove your
          income — typically with a bank statement.
        </Polozka>
      </Seznam>

      <H2 id="doklady">What to keep all year</H2>
      <Seznam>
        <Polozka>an overview of received payments by month and by flat,</Polozka>
        <Polozka>invoices for repairs and maintenance with the date and supplier,</Polozka>
        <Polozka>the annual service charge statement and statements from the owners’ association,</Polozka>
        <Polozka>the bank’s confirmation of interest paid,</Polozka>
        <Polozka>insurance policies and proof of payment of real estate tax,</Polozka>
        <Polozka>the purchase contract and documents for technical improvements, for depreciation.</Polozka>
      </Seznam>
      <P>
        Documents are kept for a long time — for payments related to VAT it’s ten years from the end of the
        tax period in which the payment was made. In practice, that means delete nothing.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio can download a single workbook with everything you have on a property for the whole
          period — received payments by month, expenses with suppliers and categories, contracts,
          insurance and inspections. Your accountant gets the basis for the tax return in one click instead
          of piecing it together from e-mails and bank statements. And because it records what actually
          came in, the numbers match what should be taxed.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          Don’t want to work it out by hand? Use the <OdkazKalkulacka slug="dan-z-pronajmu">rental income tax calculator</OdkazKalkulacka> —
          it calculates right in your browser and nothing is sent anywhere.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 October 2026" zdroje={META.zdroje} />
    </>
  )
}
