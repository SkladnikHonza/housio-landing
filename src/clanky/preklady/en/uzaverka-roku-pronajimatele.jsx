import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'uzaverka-roku-pronajimatele',
  nadpis: 'Year-end checklist for landlords in Czechia: December and January (2026/2027)',
  perex: 'Meter readings on 31 December, inflation and rent increases, real estate tax, documents for your tax return, and the service charge statement by the end of April. All the year-end deadlines in one place.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 7,
  sekce: [
    { id: 'terminy', nadpis: 'Deadlines for the first half of 2027' },
    { id: 'prosinec', nadpis: 'By 31 December' },
    { id: 'leden', nadpis: 'In January' },
    { id: 'jaro', nadpis: 'February to April' },
    { id: 'plan', nadpis: 'Plan your 2027' },
  ],
  faq: [
    {
      otazka: 'By when must I deliver the 2026 service charge statement to my tenant?',
      odpoved: 'No later than four months after the end of the billing period. If the billing period is the calendar year, that means by 30 April 2027. Any overpayment or underpayment is then settled within four months of the statement being delivered.',
    },
    {
      otazka: 'When is the tax return for 2026 filed?',
      odpoved: 'On paper by 1 April 2027, electronically by 3 May 2027 (1 May is a Saturday and a public holiday, 2 May a Sunday), and with a tax adviser by 1 July 2027. To be safe, check the deadline in the tax calendar of the Czech Financial Administration (Finanční správa).',
    },
    {
      otazka: 'Do I have to file a real estate tax return every year?',
      odpoved: 'No, only when something has changed, typically after buying or selling a flat. For the year 2027 the deadline is 1 February 2027, because 31 January falls on a Sunday. The tax is due by 31 May 2027.',
    },
    {
      otazka: 'When can I raise the rent by the inflation rate for 2026?',
      odpoved: 'According to the inflation clause in the lease, once the Czech Statistical Office (ČSÚ) publishes the average annual inflation rate for 2026 in January 2027, and from the date the clause specifies. Without a clause, the statutory procedure applies: a proposal to the tenant and a cap of 20% over three years.',
    },
  ],
  zdroje: [
    'Act No. 67/2013 Coll., § 7 and § 8',
    '§ 136 and § 33 of Act No. 280/2009 Coll., the Tax Code',
    'Act No. 338/1992 Coll., on Real Estate Tax',
    '§ 2248 and § 2249 of the Civil Code',
  ],
}

export default function UzaverkaRokuPronajimatele() {
  return (
    <>
      <Perex>
        The turn of the year is the busiest time for landlords. Within four months you get meter
        readings, inflation, two taxes and the service charge statement. None of it is complicated — you
        just mustn’t miss it. Here’s everything in the order it comes.
      </Perex>

      <Shrnuti>
        <li>31 Dec: meter readings and a closed overview of income and expenses for 2026.</li>
        <li>January: inflation for 2026, notice of a rent increase, real estate tax return by 1 Feb.</li>
        <li>1 Apr on paper, 3 May electronically: income tax return for 2026.</li>
        <li>30 Apr: service charge statement for 2026 delivered to tenants.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="terminy">Deadlines for the first half of 2027</H2>
      <Tabulka
        hlavicka={['Deadline', 'What', 'Who it applies to']}
        radky={[
          ['31 Dec 2026', 'readings of water meters and heat meters', 'anyone billing services by calendar year'],
          ['mid-January', 'ČSÚ publishes average inflation for 2026', 'anyone with an inflation clause'],
          ['1 Feb 2027', 'real estate tax return', 'only those who bought, sold or rebuilt in 2026'],
          ['1 Apr 2027', 'income tax return on paper', 'landlords above the filing threshold'],
          ['30 Apr 2027', 'deliver the service charge statement for 2026', 'anyone collecting advance payments for services'],
          ['3 May 2027', 'income tax return electronically', 'anyone filing via a data box or the online portal'],
          ['31 May 2027', 'real estate tax due', 'all owners'],
          ['1 Jul 2027', 'tax return with a tax adviser', 'anyone filing through a tax adviser or lawyer'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          When a deadline falls on a weekend or public holiday, it moves to the next working day. That’s
          why this year it’s 1 February instead of 31 January and 3 May instead of 1 May. To be safe, check
          the deadlines in the Financial Administration’s tax calendar.
        </p>
      </Ramecek>

      <H2 id="prosinec">By 31 December</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Meter readings.</strong> If you bill services by calendar year, read the water meters
          and heat meters on 31 December and photograph them with the date. A photo saves an argument over
          every cubic metre. More in the glossary entry on <OdkazHeslo slug="odecet-meridel">meter readings</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Check payments for the whole year.</strong> Every month for every flat: what was due
          against what came in. A March shortfall is easy to chase in April, harder in January of the
          following year.
        </Polozka>
        <Polozka>
          <strong>Collect receipts for expenses.</strong> Invoices for repairs, insurance, the repair
          fund, mortgage interest. If you claim actual expenses, no receipt means no expense. What counts
          is in the article on <OdkazClanek slug="vydaje-z-pronajmu">actual expenses</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Minor repairs.</strong> The annual cap is counted per calendar year. From January it
          starts again from zero for the tenant. The limits from 2026 are in the article
          on <OdkazClanek slug="drobne-opravy">minor repairs</OdkazClanek>.
        </Polozka>
      </Seznam>

      <H2 id="leden">In January</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Inflation and rent increases.</strong> If your lease has an
          <OdkazHeslo slug="inflacni-dolozka"> inflation clause</OdkazHeslo>, wait for the average annual
          inflation rate, which ČSÚ publishes in mid-January. Then notify the tenant in writing of the new
          amount and the date it applies from, exactly as the clause says. Without a clause, the statutory
          procedure applies. I cover both in the article <OdkazClanek slug="zvyseni-najmu">on raising the rent</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Real estate tax (daň z nemovitých věcí).</strong> You only file a return when something
          changes, for example if you bought a flat in 2026. The deadline is 1 February 2027. If nothing
          changed, you file nothing and just pay by 31 May. Municipalities can change the local
          coefficient, so the amount may change even if you didn’t file anything. More in the article
          on <OdkazClanek slug="dan-z-nemovitych-veci">real estate tax</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Advance payments for services for 2027.</strong> Energy prices change from January. If
          you know the advances won’t be enough, adjust them now, not after the statement. How to calculate
          and announce a new advance is in the article on <OdkazClanek slug="zalohy-na-sluzby">advance payments for services</OdkazClanek>.
        </Polozka>
      </Seznam>

      <H2 id="jaro">February to April</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Income tax return for 2026.</strong> Choose between the 30% flat-rate expense deduction
          and actual expenses, add up income per flat, and file the return by 1 April, or electronically
          by 3 May. The procedure is in the article on <OdkazClanek slug="dane-z-pronajmu">tax on rental
          income</OdkazClanek>, what to hand your accountant is in the article
          on <OdkazClanek slug="podklady-pro-ucetni">documents for your accountant</OdkazClanek>, and you can
          work it out in the <OdkazKalkulacka slug="dan-z-pronajmu">rental income tax calculator</OdkazKalkulacka>.
        </Polozka>
        <Polozka>
          <strong>Service charge statement by 30 April.</strong> Actual costs against advances, split
          according to the meters. The tenant has 30 days to object, and any overpayment or underpayment is
          settled within four months of delivery. The
          <OdkazKalkulacka slug="vyuctovani-sluzeb"> statement calculator</OdkazKalkulacka> will help.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          The statement from the owners’ association (SVJ) often doesn’t reach you until March or April.
          Don’t leave your tenants until the last day. The 30 April deadline applies to you even if the
          building manager sent you the documents late.
        </p>
      </Ramecek>

      <H2 id="plan">Plan your 2027</H2>
      <Seznam>
        <Polozka>
          <strong>Inspections:</strong> work out which ones expire in 2027 and book a technician at least
          two months ahead. There’s an overview in the article
          on <OdkazClanek slug="povinne-revize">mandatory inspections</OdkazClanek>.
        </Polozka>
        <Polozka><strong>End dates of fixed-term leases:</strong> for each one, note when you’ll decide on an extension. Three months of silence after the end date means the lease renews.</Polozka>
        <Polozka><strong>Insurance anniversaries:</strong> you can usually change or cancel a property or liability policy on its anniversary. What a landlord should insure is in the article on <OdkazClanek slug="pojisteni-pronajimaneho-bytu">insuring a rented flat</OdkazClanek>.</Polozka>
        <Polozka><strong>Deposits:</strong> check that every lease has the amount and the date received recorded.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio keeps payment schedules, payments, expenses, inspections, insurance and lease end dates
          for every flat. So at the turn of the year you don’t need to collect anything: you download the
          annual overview and documents for your accountant in one export. Housio emails you about leases
          that are ending and unpaid rent.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 December 2026" zdroje={META.zdroje} />
    </>
  )
}
