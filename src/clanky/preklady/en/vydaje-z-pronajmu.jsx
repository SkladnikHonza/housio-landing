import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vydaje-z-pronajmu',
  nadpis: 'Actual expenses on a Czech rental: what to deduct and which receipts to keep',
  perex: 'When actual expenses beat the 30% flat rate, exactly what you may deduct from rent, how the repair fund and technical improvements work, how long to keep receipts, and what if you have several flats or own one jointly.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'kdy', nadpis: 'When actual expenses pay off' },
    { id: 'seznam', nadpis: 'What you can deduct' },
    { id: 'fond-oprav', nadpis: 'Repair fund: an expense as soon as you pay' },
    { id: 'oprava', nadpis: 'Repair or technical improvement' },
    { id: 'doklady', nadpis: 'Records and how long to keep receipts' },
    { id: 'vice-bytu', nadpis: 'Several flats, married couples and co-owners' },
  ],
  faq: [
    {
      otazka: 'Can I use the flat rate for one flat and actual expenses for another?',
      odpoved: 'No. Rental income under § 9 forms a single partial tax base, and you choose the method of claiming expenses for all rented properties together. You can change it for the next year, but not retroactively in a return already filed.',
    },
    {
      otazka: 'Is the contribution to the repair fund a tax-deductible expense?',
      odpoved: 'Yes. According to instruction GFŘ D-59, a unit owner’s payments towards operating expenses, i.e. into the repair fund and to the association’s account, are a tax-deductible expense at the moment of payment for someone who doesn’t keep accounts. But the part used for technical improvement can only be claimed through depreciation.',
    },
    {
      otazka: 'Where is the line between a repair and a technical improvement?',
      odpoved: 'A repair restores something to its original condition. A technical improvement is an extension, addition, building alteration, reconstruction or modernisation. If the expenses on it for a single asset exceed 80,000 CZK in total, they don’t go into expenses straight away; instead they increase the purchase price and are depreciated.',
    },
    {
      otazka: 'How long must I keep receipts for repairs?',
      odpoved: 'At least until the end of the period for assessing tax for the given year. That is three years from the expiry of the deadline for filing the return, and in certain circumstances it is extended, to ten years at most. Keep documents relating to buying the flat and to technical improvements for the entire depreciation period.',
    },
    {
      otazka: 'My wife and I rent out a flat held in community property. Who files the return?',
      odpoved: 'Under § 9(2) of the Income Tax Act, rental income from a married couple’s community property is taxed with only one of the spouses. That person declares all the income and all the expenses. You decide yourselves which of you it will be; the other spouse then doesn’t declare the rental.',
    },
  ],
  zdroje: [
    '§ 9, § 12, § 26(8) and § 33 of Act No. 586/1992 Coll., on income taxes',
    'Instruction GFŘ D-59, section on § 9(3)',
    '§ 97(5) and § 148 of the Tax Code (Act No. 280/2009 Coll.)',
  ],
}

export default function VydajeZPronajmu() {
  return (
    <>
      <Perex>
        The flat rate is convenient: you deduct 30% and don’t have to prove anything. But if you have a mortgage, depreciate the flat
        or replaced the boiler this year, the flat rate means you pay more tax than you need to. This article goes into depth
        only on expenses. The basics, such as when to file a return and how § 9 works, are in the article
        on <OdkazClanek slug="dane-z-pronajmu">tax on rental income</OdkazClanek>.
      </Perex>

      <Shrnuti>
        <li>Actual expenses (skutečné výdaje) pay off as soon as they exceed 30% of income. With a mortgage and depreciation, that’s almost always the case.</li>
        <li>The repair fund contribution is an expense in the year you pay it. The exception is the part that goes towards technical improvement.</li>
        <li>Works over 80,000 CZK that improve the flat aren’t deducted straight away but depreciated.</li>
        <li>Keep receipts for at least three years after the filing deadline. For depreciation, for the entire depreciation period.</li>
        <li>You can’t combine the flat rate and actual expenses for different flats. You choose once for all of them.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">When actual expenses pay off</H2>
      <P>
        Under <Zakon>§ 9(4) of the Income Tax Act</Zakon>, instead of proven expenses you can deduct 30% of your rental
        income, up to 600,000 CZK a year. So the rule is simple: if your actual
        expenses for the year are higher than 30% of the rent, it pays to claim them.
      </P>
      <P>
        The flat rate (výdajový paušál) has two catches that aren’t talked about much:
      </P>
      <Seznam>
        <Polozka>
          <strong>It covers absolutely everything.</strong> Under <Zakon>§ 9(5) of the Income Tax Act</Zakon> it
          includes all expenses connected with the rental. You can’t add interest or a major repair on top of the flat rate.
        </Polozka>
        <Polozka>
          <strong>Depreciation in flat-rate years is lost.</strong> Under <Zakon>§ 26(8) of the Income Tax Act</Zakon>, in
          a flat-rate year you record it only for the books. That year’s depreciation is lost and the depreciation period isn’t
          extended to make up for it.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          <strong>A one-bedroom flat with an acquisition price of 2,000,000 CZK excluding the land share, rent 15,000 CZK a month, i.e. 180,000 CZK a year.</strong>
        </p>
        <p>
          <strong>Flat rate:</strong> expenses 54,000 CZK, tax base 126,000 CZK, tax at 15% = 18,900 CZK.
        </p>
        <p>
          <strong>Actual expenses:</strong> depreciation (straight-line, 3.4% in the second and later years) 68,000 + mortgage interest 40,000 + repair fund
          18,000 + repairs 6,000 + insurance 3,000 + property tax 1,200 = 136,200 CZK.
          Tax base 43,800 CZK, tax at 15% = 6,570 CZK.
        </p>
        <p>
          The difference is over 12,000 CZK in a single year. But without the mortgage and depreciation, actual expenses
          would come to only 28,200 CZK and the flat rate would clearly win.
        </p>
      </Ramecek>
      <P>
        You can run your own numbers in the <OdkazKalkulacka slug="dan-z-pronajmu">rental income
        tax calculator</OdkazKalkulacka> and calculate depreciation in the <OdkazKalkulacka slug="odpisy-nemovitosti">depreciation
        calculator</OdkazKalkulacka>. Note that you can’t change the chosen method retroactively in a return already filed.
      </P>

      <H2 id="seznam">What you can deduct</H2>
      <P>
        In general, an expense is anything you spent to earn, secure and maintain your rental
        income. For an ordinary flat, it’s mainly the following:
      </P>
      <Tabulka
        hlavicka={['Expense', 'What to watch out for']}
        radky={[
          ['Interest on a mortgage or loan for the rented flat', 'Only interest, not repayments of principal. The bank sends you a confirmation every year.'],
          ['Depreciation of the flat', 'Depreciation group 5, 30 years. Land isn’t depreciated.'],
          ['Contributions to the repair fund and building management', 'An expense when paid, except the part for technical improvement. More below.'],
          ['Repairs and maintenance you pay for', 'Not minor repairs, which the tenant pays for.'],
          ['Insurance of the flat and liability insurance', 'Only insurance relating to the rented flat.'],
          ['Property tax', 'For the rented flat, in the year it’s paid.'],
          ['Property manager’s fee, estate agent’s commission, advertising', 'If they relate to the rental, not to selling the flat.'],
          ['Fees for the rental bank account, trips to the flat, postage', 'You must be able to show the connection with the rental.'],
        ]}
      />
      <H3>What isn’t an expense</H3>
      <Seznam>
        <Polozka>
          <strong>Services recharged to the tenant.</strong> If you collect advances for water, heating or
          cleaning and settle them against actual costs, then according to instruction GFŘ D-59 they are neither your
          income nor your expense. So don’t put them in expenses, even if the owners’ association bills them to you.
        </Polozka>
        <Polozka>
          <strong>Repayments of principal.</strong> Money spent on buying the flat feeds into expenses through depreciation.
        </Polozka>
        <Polozka>
          <strong>Furnishings and alterations for your own use.</strong> If you live in the flat yourself for part of the year,
          expenses are reduced proportionally.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          You can’t deduct mortgage interest twice. The deduction of interest from the tax base under{' '}
          <Zakon>§ 15 of the Income Tax Act</Zakon> is meant for your own housing, and when you use the flat for renting, the law
          allows it to be claimed only proportionally. Interest for the rental period belongs in rental expenses, and only
          with actual expenses. With the flat rate, you get nothing from it.
        </p>
      </Ramecek>

      <H2 id="fond-oprav">Repair fund: an expense as soon as you pay</H2>
      <P>
        There’s still a lot of contradictory advice going around about the <OdkazHeslo slug="fond-oprav">repair fund (fond oprav)</OdkazHeslo>.
        It really used to be claimed that only a repair the association paid for out of the fund was an expense.
        Today instruction <strong>GFŘ D-59</strong> of the General Financial Directorate applies,
        specifically its section on <Zakon>§ 9(3)</Zakon>:
      </P>
      <Seznam>
        <Polozka>
          A unit owner’s payments towards operating expenses, i.e. into the repair fund and to the association’s account,
          are, for a taxpayer who doesn’t keep accounts, <strong>a tax-deductible expense at the moment of payment</strong>.
          Repair fund contributions paid in 2026 belong in the return for 2026.
        </Polozka>
        <Polozka>
          If the payments or part of them are intended for <strong>technical improvement</strong> of the common
          parts, such as insulation or a new lift, they become an expense only after it’s completed, and then through depreciation.
        </Polozka>
        <Polozka>
          If money you’ve already claimed as an operating expense ends up being used for a technical
          improvement, you reduce your expenses in the year the improvement was completed. The purchase price of the flat
          increases by your share of it.
        </Polozka>
      </Seznam>
      <P>
        In practice, this means keeping track of what the association approves. When the owners’ meeting votes for insulation
        funded from the repair fund, it’s a sign that the point about reducing expenses applies to you. The building manager will usually
        tell you what share of the project falls to your unit.
      </P>
      <Ramecek druh="pozor">
        <p>
          The statement from the owners’ association mixes two different things: contributions to building management, which are your cost
          as owner, and advances for services, which you recharge to the tenant. Only the first part
          belongs in expenses. Why the repair fund doesn’t belong in the tenant’s advances is covered in the article
          on <OdkazClanek slug="co-nelze-uctovat-najemnikovi">what a landlord can’t charge the
          tenant</OdkazClanek>.
        </p>
      </Ramecek>

      <H2 id="oprava">Repair or technical improvement</H2>
      <P>
        This is where tax returns most often go wrong. You deduct a repair in full in the year
        you paid for it. A <OdkazHeslo slug="technicke-zhodnoceni">technical improvement (technické zhodnocení)</OdkazHeslo> is
        spread out through depreciation over decades.
      </P>
      <Tabulka
        hlavicka={['', 'Repair', 'Technical improvement']}
        radky={[
          ['What happens', 'Wear or damage is removed and the item is restored to its original condition.', 'An extension, addition, building alteration, reconstruction or modernisation.'],
          ['Example', 'Replacing a cracked washbasin with a similar one, new plaster, repairing the roof covering.', 'Remodelling a bathroom with a changed layout, new pipes and wiring, insulation, air conditioning.'],
          ['For tax', 'An expense in the year paid.', 'Over 80,000 CZK it increases the purchase price and is depreciated.'],
        ]}
      />
      <P>
        <Zakon>§ 33 of the Income Tax Act</Zakon> defines <strong>reconstruction</strong> as work that changes the purpose or technical
        parameters of an asset, and <strong>modernisation</strong> as extending its equipment or
        usability. The 80,000 CZK threshold is calculated in total for an individual asset, i.e. for the flat.
        If expenses on the improvement don’t exceed 80,000 CZK, you can choose: deduct them straight away as
        an expense, or add them to the purchase price and depreciate them.
      </P>
      <Ramecek druh="priklad">
        <p>
          Between tenants you replace the bath with one of the same size, put up new tiles instead of
          cracked ones and repaint. 70,000 CZK in total. That’s a repair and you deduct it all this year.
        </p>
        <p>
          If you replaced the bath with a shower enclosure, moved the washbasin and ran new pipes and wiring for
          150,000 CZK, the technical parameters change and it’s a technical improvement. It gets into expenses
          only through depreciation, spread over the rest of the flat’s depreciation period.
        </p>
      </Ramecek>
      <P>
        With building work, the line is often disputed. So have mixed invoices broken down item by item,
        so you can separate what’s a repair and what’s an improvement. For a big project, you can ask the tax office
        for a <strong>binding ruling (závazné posouzení)</strong> under <Zakon>§ 33a of the Income Tax Act</Zakon> on whether it’s a technical
        improvement. That gives you certainty before you send the return.
      </P>

      <H2 id="doklady">Records and how long to keep receipts</H2>
      <P>
        Anyone claiming actual expenses must, under <Zakon>§ 9(6) of the Income Tax Act</Zakon>, keep:
      </P>
      <Seznam>
        <Polozka>records of income and expenses in chronological order,</Polozka>
        <Polozka>records of assets being depreciated,</Polozka>
        <Polozka>records of the creation and use of a repair reserve, if they create one,</Polozka>
        <Polozka>in the year the rental ends, records of receivables and debts.</Polozka>
      </Seznam>
      <P>
        It doesn’t have to be anything complicated; a clear spreadsheet is enough. But for every expense you need
        a receipt showing what, when, how much and for which flat.
      </P>
      <H3>How long to keep receipts</H3>
      <P>
        Under <Zakon>§ 97(5) of the Tax Code</Zakon>, records and receipts are kept until the period
        for assessing tax expires. Under <Zakon>§ 148 of the Tax Code</Zakon> that period is three years and starts
        running on the day the deadline for filing the return expired. In certain circumstances, for example after
        a supplementary return or during a tax audit, it is extended, but to ten years at most.
      </P>
      <Tabulka
        hlavicka={['Document', 'How many years to keep it']}
        radky={[
          ['Invoices for repairs, insurance, property tax, repair fund', 'At least 3 years after the filing deadline, preferably longer.'],
          ['Bank confirmation of interest', 'The same as other expenses for that year.'],
          ['Purchase contract, documents for the purchase price and technical improvements', 'For the entire depreciation period, and then until the end of the period for the last year of depreciation.'],
          ['Leases, statements showing rent', 'At least 3 years after the filing deadline.'],
        ]}
      />
      <P>
        For depreciation, that practically means decades, because a flat is depreciated over 30 years and you must be able
        to prove the purchase price at any time during that period. Electronic copies are enough as long as they are legible
        and complete.
      </P>

      <H2 id="vice-bytu">Several flats, married couples and co-owners</H2>
      <H3>Several flats</H3>
      <P>
        All rental income under § 9 forms a single partial tax base. That’s why <strong>you can’t use the flat rate for one
        flat and actual expenses for another</strong>. You choose once for everything.
        If one flat has a mortgage and the other is paid off, the total decides. Still, record expenses
        by flat. When you come to sell one, or work out whether it’s worth keeping, you’ll need it.
      </P>
      <H3>Married couples with community property</H3>
      <P>
        If the flat is part of a married couple’s community property, rental income is taxed under{' '}
        <Zakon>§ 9(2) of the Income Tax Act</Zakon> <strong>with only one of the spouses</strong>. That person declares all the income
        and all the expenses. The rental isn’t split half and half between the spouses.
      </P>
      <H3>Co-ownership in shares</H3>
      <P>
        If you own the flat with, say, a sibling or an unmarried partner, each of you pays tax on your own
        share. Under <Zakon>§ 12(2) of the Income Tax Act</Zakon>: if you don’t divide income and expenses according to
        your co-ownership shares, you can claim expenses only in the proven amount, i.e. not via the flat rate.
        The simplest approach is to divide everything according to the shares on the title deed (list vlastnictví).
      </P>
      <Ramecek druh="priklad">
        <p>
          Two brothers own a flat half and half. Rent is 200,000 CZK a year, actual expenses 90,000 CZK. Each
          declares 100,000 CZK of income and 45,000 CZK of expenses. If they agreed that the elder takes
          60% of the rent but kept splitting expenses half and half, they would lose the option of the flat rate.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          In Housio you record expenses for a specific flat with the invoice and a category, and at the end of the year you
          download them to Excel together with the payments received. It’s useful as a basis for your tax return or
          for your accountant, especially if you have several flats.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 December 2026" zdroje={META.zdroje} />
    </>
  )
}
