import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'podklady-pro-ucetni',
  nadpis: 'Records for your accountant: handing over a year of Czech rentals without chaos',
  perex: 'Income by flat and month, rent separate from advances, expenses with receipts, depreciation, mortgage interest and co-ownership shares. What your accountant needs for the rental tax return, how to put it in one spreadsheet and when to send it.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-potrebuje', nadpis: 'What your accountant needs to know' },
    { id: 'prijmy', nadpis: 'Income: rent separately, advances separately' },
    { id: 'vydaje', nadpis: 'Expenses, depreciation and interest' },
    { id: 'vlastnici', nadpis: 'Co-owners and married couples' },
    { id: 'tabulka', nadpis: 'How to build the spreadsheet' },
    { id: 'chyby', nadpis: 'The most common mistakes' },
    { id: 'terminy', nadpis: 'Deadlines and an email to your accountant' },
  ],
  faq: [
    {
      otazka: 'Do advance payments for services count as rental income?',
      odpoved: 'As a rule, no. According to the interpretation of the Czech Financial Administration (instruction GFŘ D-59), advances that the landlord merely passes on to suppliers and settles against actual costs after the year are not included in income, and the costs of these services are not an expense. It’s different with a flat fee for services without a statement, or with services you provide yourself.',
    },
    {
      otazka: 'By when must I give my accountant the records if a tax adviser files the return?',
      odpoved: 'With an adviser, the statutory deadline is six months after the end of the year, so for 2026 by 1 July 2027. But the return really has to be filed by the adviser you authorised. Agree the deadline for records with them; they usually want everything by May at the latest.',
    },
    {
      otazka: 'Does the power of attorney for the adviser have to be at the tax office by 1 April?',
      odpoved: 'Not since 2021. The extended deadline applies when you don’t file the return within the basic deadline and it is then filed by the adviser you authorised. But sign the power of attorney in good time and don’t leave it to the last minute; the adviser needs to plan for you.',
    },
    {
      otazka: 'How is the rental of a flat held in a married couple’s community property taxed?',
      odpoved: 'Under § 9(2) of the Income Tax Act, rental income from a married couple’s community property is taxed with only one of them. The spouses choose who it will be, and that person declares all the income and expenses. With co-ownership in shares, income and expenses are divided according to the shares.',
    },
    {
      otazka: 'Is it enough to send my accountant bank statements?',
      odpoved: 'As proof yes, as records no. From a statement they can’t tell which payment belongs to which flat, how much of it is rent and how much advances, or whether it’s a returned deposit. Your accountant then has to piece it together and you pay them for that.',
    },
  ],
  zdroje: [
    '§ 9 and § 12 of Act No. 586/1992 Coll., on income taxes',
    '§ 136 of Act No. 280/2009 Coll., the Tax Code',
    'Instruction GFŘ D-59 (interpretation of advances for services in rentals)',
  ],
}

export default function PodkladyProUcetni() {
  return (
    <>
      <Perex>
        Your accountant can do your rental tax return in an hour, or in three. The difference isn’t how skilled they are,
        but what you send them. A box of receipts and a bank statement mean they’ll be hunting for things, asking questions
        and billing you for it. A spreadsheet by flat and month with receipts attached means they just check it
        and fill in the form.
      </Perex>

      <Shrnuti>
        <li>Give income by flat and month and separate rent from advance payments for services.</li>
        <li>Expenses with receipts, the purchase price of the flat for depreciation and the bank’s confirmation of interest.</li>
        <li>Say who the owner is and in what share. For married couples, which of you will pay tax on the rental.</li>
        <li>With an adviser you have until 1 July 2027 for the 2026 return, but they want the records earlier.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-potrebuje">What your accountant needs to know</H2>
      <P>
        Income from renting out a flat is <OdkazHeslo slug="prijem-podle-paragrafu-9">income under § 9</OdkazHeslo> of the Income
        Tax Act. Your accountant needs to calculate the partial tax base from it, and for that they need to know
        the answers to a few questions. The more they get up front, the fewer questions they’ll ask:
      </P>
      <Seznam cislovany>
        <Polozka><strong>Which flats</strong> you rented out during the year, from when and until when. Empty months too.</Polozka>
        <Polozka><strong>How much you actually received</strong> in rent, by flat and by month.</Polozka>
        <Polozka><strong>How you handle services:</strong> advances with an annual statement, a flat fee, or the tenant pays for energy directly.</Polozka>
        <Polozka><strong>What expenses</strong> you have and how you’ll prove them.</Polozka>
        <Polozka><strong>When and for how much</strong> you acquired the flat and whether it’s being depreciated. For a new flat, the purchase contract.</Polozka>
        <Polozka><strong>Mortgage interest</strong> on buying the flat, with the bank’s confirmation.</Polozka>
        <Polozka><strong>Who the owner is</strong> and whether you have a co-owner.</Polozka>
        <Polozka><strong>What has changed</strong> since last year: a new flat, a sale, a renovation, a new tenant.</Polozka>
      </Seznam>
      <P>
        From this your accountant will also decide whether this year you’re better off with the 30%
        <OdkazHeslo slug="vydajovy-pausal"> flat-rate expense allowance</OdkazHeslo>
        {' '}or <OdkazHeslo slug="skutecne-vydaje">actual expenses</OdkazHeslo>. Without the numbers, even they can’t know.
      </P>

      <H2 id="prijmy">Income: rent separately, advances separately</H2>
      <P>
        You pay tax on what you actually received during the year, not what the tenant owed you. Rent paid
        in January 2027 for December 2026 belongs to 2027 income. So your accountant needs to see
        when a payment actually arrived, not just what was scheduled.
      </P>
      <H3>Advance payments for services</H3>
      <P>
        This is where most of the confusion arises. In its interpretation (instruction GFŘ D-59), the Czech Financial Administration (Finanční správa) says that
        <OdkazHeslo slug="zalohy-na-sluzby"> advance payments for services</OdkazHeslo> that you collect, pay
        to suppliers and settle against actual costs after the year are not included in your income.
        The costs of these services are then not your expense either. Both stay outside the return.
      </P>
      <Seznam>
        <Polozka>
          <strong>Advances with an annual statement:</strong> they don’t count as income, but your accountant wants to see
          that you keep them separate from rent. An overpayment you refund to the tenant and a shortfall they
          pay extra relate to services, not rent.
        </Polozka>
        <Polozka>
          <strong>A flat fee for services without a statement:</strong> these are no longer advances. It’s usually treated as
          part of income, and the costs of services as an expense. Exactly how to handle it in your case is up to your accountant.
        </Polozka>
        <Polozka>
          <strong>Services you provide yourself</strong> (such as cleaning or internet at a price
          you set): according to the same instruction, advances for them are your income.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          If your spreadsheet just says “received 18,500 CZK”, your accountant doesn’t know how much of it is rent. Send
          a breakdown: rent 13,000 CZK, advances 5,500 CZK. The breakdown comes from the payment schedule in the lease or
          from the <OdkazHeslo slug="evidencni-list">record sheet (evidenční list)</OdkazHeslo>.
        </p>
      </Ramecek>
      <H3>What doesn’t count as income</H3>
      <Seznam>
        <Polozka><strong>Deposit.</strong> It’s a refundable <OdkazHeslo slug="jistota">security deposit (jistota)</OdkazHeslo>. Only the part you lawfully keep, for example for unpaid rent, becomes income.</Polozka>
        <Polozka><strong>Refunded overpayments</strong> from the owners’ association or suppliers that belong to the tenant.</Polozka>
        <Polozka><strong>Repayment of a debt from the previous year</strong> does count as income, but in the year it arrived. Make a note of it, so your accountant doesn’t wonder why you received two payments in January.</Polozka>
      </Seznam>

      <H2 id="vydaje">Expenses, depreciation and interest</H2>
      <P>
        If you claim actual expenses, an expense without a receipt doesn’t exist. For each one your accountant needs the date,
        the amount, which flat it belongs to and what it was. Typically:
      </P>
      <Seznam>
        <Polozka>repairs and maintenance with an invoice or receipt,</Polozka>
        <Polozka>insurance of the flat and owner’s liability insurance,</Polozka>
        <Polozka>property tax,</Polozka>
        <Polozka>payments to the owners’ association and the manager’s fee (your accountant will judge which association payments are an expense),</Polozka>
        <Polozka>inspections, advertising, fees for the bank account used for the rental,</Polozka>
        <Polozka>furnishings for the flat (washing machine, fridge) with an invoice.</Polozka>
      </Seznam>
      <P>
        Major building works are a special case. Anything that counts as
        <OdkazHeslo slug="technicke-zhodnoceni"> technical improvement</OdkazHeslo> doesn’t go into expenses
        all at once; instead it increases the purchase price and is depreciated. Let your accountant judge where the line between a repair and an improvement lies.
        So send them the whole invoice, not just the total.
      </P>
      <H3>Depreciation</H3>
      <P>
        <OdkazHeslo slug="odpis">Depreciation</OdkazHeslo> is often the biggest expense, and the flat rate doesn’t take it into account.
        Your accountant needs the purchase price of the flat: the purchase contract, costs connected with the acquisition and receipts
        for any later technical improvement. In later years, just confirmation that nothing has changed
        and last year’s residual value. If this is your first year renting, say from when. If you owned the flat
        before you started renting it out, point this out, because the purchase price is then determined differently.
        You can make an estimate in the <OdkazKalkulacka slug="odpisy-nemovitosti">depreciation calculator</OdkazKalkulacka>.
      </P>
      <H3>Mortgage interest</H3>
      <P>
        Only interest on a loan for buying the rented flat is an expense, not repayment of the principal. The bank
        issues a confirmation of interest paid for the calendar year, usually at the start of the year
        and often only in internet banking. Download it and attach it. If one mortgage financed
        two flats, or your own home as well, say so, because the interest then has to be split.
      </P>

      <H2 id="vlastnici">Co-owners and married couples</H2>
      <P>
        Who the owner is changes who pays the tax and how much. Tell your accountant in the very first sentence, not only
        when they ask.
      </P>
      <Tabulka
        hlavicka={['Situation', 'Who pays tax', 'What your accountant needs']}
        radky={[
          ['Flat in a married couple’s community property', 'only one spouse, all income and expenses', 'which of you it will be'],
          ['Co-ownership in shares (e.g. siblings)', 'each their own share', 'the size of the shares and whether income and expenses are divided by them'],
          ['You own the flat alone', 'you', 'nothing extra'],
        ]}
      />
      <P>
        For married couples, <Zakon>§ 9(2) of the Income Tax Act</Zakon> says that rental income from community property is taxed
        with only one of them. For co-owners, <Zakon>§ 12(2) of the Income Tax Act</Zakon> applies: if they don’t divide income
        and expenses according to their co-ownership shares, they can claim only proven expenses, not
        the flat rate. So if your brother collects all the rent and you pay for repairs, tell your accountant in advance.
      </P>

      <H2 id="tabulka">How to build the spreadsheet</H2>
      <P>
        One workbook with three sheets works best. It doesn’t have to be pretty; it has to be complete.
      </P>
      <H3>Sheet 1: income</H3>
      <Tabulka
        hlavicka={['Flat', 'Month', 'Payment date', 'Rent', 'Advances for services', 'Note']}
        radky={[
          ['1-bed Brno', 'January 2026', '3 Jan', '13,000', '5,500', ''],
          ['1-bed Brno', 'February 2026', '4 Feb', '13,000', '5,500', ''],
          ['1-bed Brno', 'January 2026', '8 Jan', '13,000', '5,500', 'late payment for December 2025, counts as 2026 income'],
          ['Studio Prague', 'March 2026', '5 Mar', '11,500', '3,000', 'first month of the lease'],
        ]}
      />
      <H3>Sheet 2: expenses</H3>
      <Tabulka
        hlavicka={['Flat', 'Date', 'Supplier', 'What', 'Category', 'Amount', 'Receipt']}
        radky={[
          ['1-bed Brno', '14 Mar 2026', 'plumber', 'new tap', 'repair', '2,800', 'F2026-031.pdf'],
          ['1-bed Brno', '20 May 2026', 'tax office', 'property tax', 'tax', '1,940', 'statement'],
          ['Studio Prague', '1 Jun 2026', 'insurer', 'flat insurance', 'insurance', '3,200', 'policy.pdf'],
        ]}
      />
      <H3>Sheet 3: one-off data</H3>
      <P>
        The purchase price and date each flat was put into use, last year’s residual value, the mortgage and the owners’
        shares. This sheet rarely changes, but your accountant needs to see it every time.
      </P>
      <Ramecek druh="priklad">
        <p>
          Name receipts so they can be found from the spreadsheet: <em>2026-03-14 Brno plumber 2800.pdf</em>.
          Your accountant then doesn’t have to open twenty files called <em>scan0001.pdf</em> to find one invoice.
        </p>
      </Ramecek>

      <H2 id="chyby">The most common mistakes</H2>
      <Seznam cislovany>
        <Polozka><strong>Rent and advances in one number.</strong> Your accountant then either guesses or taxes the advances too.</Polozka>
        <Polozka><strong>Scheduled amounts instead of actual payments.</strong> A tenant who didn’t pay for three months brought you no rent, and it isn’t taxed.</Polozka>
        <Polozka><strong>Deposit in income.</strong> A security deposit received isn’t income, and one returned isn’t an expense.</Polozka>
        <Polozka><strong>The whole mortgage payment as an expense.</strong> Only the interest is an expense.</Polozka>
        <Polozka><strong>Private purchases among expenses.</strong> A fridge for your own kitchen doesn’t become an expense just because it’s on the same invoice.</Polozka>
        <Polozka><strong>Missing changes.</strong> A flat sold, a new tenant or a renovation that your accountant only hears about in June.</Polozka>
        <Polozka><strong>Records at the last minute.</strong> The adviser has until July, but they set their own deadline and stop taking new clients in June.</Polozka>
      </Seznam>

      <H2 id="terminy">Deadlines and an email to your accountant</H2>
      <P>
        The 2026 return is due by 1 April 2027 on paper and by 3 May 2027 electronically. If
        a tax adviser files it, the deadline is extended under <Zakon>§ 136(2) of the Tax Code</Zakon> to
        six months after the end of the year, i.e. to 1 July 2027.
      </P>
      <Seznam>
        <Polozka>
          <strong>The adviser must file it.</strong> The extended deadline applies only to a return
          filed by the adviser you authorised. Adviser here means a tax adviser or a lawyer. An accountant without this authorisation can’t secure it for you.
          If someone only prepares the return and you file it yourself, the deadline is 1 April, or 3 May electronically.
        </Polozka>
        <Polozka>
          <strong>The power of attorney no longer has to be at the tax office by 1 April.</strong> That rule applied until
          2020. Today it’s enough that you don’t file the return within the basic deadline and the adviser files it. Still, sign
          the power of attorney in spring, so the adviser plans for you.
        </Polozka>
        <Polozka>
          <strong>Send the records before June.</strong> A sensible deadline is March to April.
          Don’t wait for the service charge statement from the owners’ association. The advances you settle with tenants don’t go into the return anyway.
        </Polozka>
      </Seznam>
      <P>
        To be safe, check the deadlines in the Financial Administration’s tax calendar. What comes when around the turn of
        the year is in the article on <OdkazClanek slug="uzaverka-roku-pronajimatele">the landlord’s year-end
        close</OdkazClanek>, and the calculation of the flat rate versus actual expenses is in the article
        on <OdkazClanek slug="dane-z-pronajmu">tax on rental income</OdkazClanek> and in the
        <OdkazKalkulacka slug="dan-z-pronajmu"> rental income tax calculator</OdkazKalkulacka>.
        Which expenses you can deduct is covered in the article
        on <OdkazClanek slug="vydaje-z-pronajmu">actual expenses</OdkazClanek>, and how to set
        advances for the next year in the article on <OdkazClanek slug="zalohy-na-sluzby">advance payments for services</OdkazClanek>.
      </P>
      <Ramecek druh="vzor">
        <p>
          <strong>Subject:</strong> Records for the 2026 tax return – flat rentals
        </p>
        <p>
          Hello, I’m sending the records for my rental income for 2026. Attached is a spreadsheet with three
          sheets (income by flat and month, expenses with references to receipts, purchase prices and mortgage),
          a folder with receipts and the bank’s confirmation of interest.
        </p>
        <p>
          I rent out two flats: a one-bedroom flat in Brno all year, a studio in Prague from 1 March 2026 (bought in February, purchase
          contract attached). For both I collect advances for services and settle them; in the spreadsheet they are
          separate from rent. My wife and I own the Brno flat as community property, and I will pay the tax on it.
          There are no other changes since last year.
        </p>
        <p>
          Please compare the flat rate and actual expenses. I’m sending the signed power of attorney. If
          anything is missing, let me know. Thank you.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          For each flat, Housio keeps monthly payments with a schedule showing rent and advances separately,
          and expenses with the invoice, supplier and category. The Excel export puts payments, expenses, leases,
          tenants and insurance on separate sheets, for the whole portfolio or for a single flat.
          So you don’t have to put the spreadsheet for your accountant together by hand.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 December 2026" zdroje={META.zdroje} />
    </>
  )
}
