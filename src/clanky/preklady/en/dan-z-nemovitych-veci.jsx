import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dan-z-nemovitych-veci',
  nadpis: 'Czech property tax on a rented flat: when to file a return and how much you pay',
  perex: 'You file a return only after a change; in 2027 by 1 February. You must pay by 31 May, a higher tax in two instalments. How property tax on a flat is calculated, why you’ve been paying almost double since 2024 and why you can’t put it in the tenant’s service charge statement.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kdo', nadpis: 'Who pays the tax and based on what' },
    { id: 'priznani', nadpis: 'When to file a return and when not to' },
    { id: 'terminy', nadpis: 'Deadlines in 2027' },
    { id: 'vypocet', nadpis: 'How the tax on a flat is calculated' },
    { id: 'zmeny', nadpis: 'What has changed since 2024 and what to expect in 2027' },
    { id: 'najemnik', nadpis: 'The tax and the tenant' },
    { id: 'vydaj', nadpis: 'The tax as an expense in your income tax return' },
  ],
  faq: [
    {
      otazka: 'Do I have to file a property tax return every year?',
      odpoved: 'No. You file a return only when the circumstances relevant to the tax change, typically when you buy or sell a flat or receive one as a gift or inheritance. If only the rate, the municipal coefficient or the inflation coefficient changes, you don’t file a return and the tax office recalculates the tax itself.',
    },
    {
      otazka: 'What is the deadline for the 2027 property tax return?',
      odpoved: 'The statutory deadline is 31 January. In 2027, 31 January falls on a Sunday, so under § 33(4) of the Tax Code the deadline moves to the next working day, which is Monday 1 February 2027.',
    },
    {
      otazka: 'When is property tax for 2027 due?',
      odpoved: 'If the annual tax doesn’t exceed 5,000 CZK, you pay it in one go by 31 May 2027. A higher tax is due in two equal instalments by 31 May and by 30 November 2027, but you can also pay it all at once in May.',
    },
    {
      otazka: 'Can I recharge property tax to the tenant?',
      odpoved: 'Not as a service. The tax isn’t a service connected with using the flat, it doesn’t belong in the advances or the statement, and the taxpayer is always the owner. You can only reflect it in the amount of rent. But then it’s rent, which you pay tax on and which has its own rules for increases.',
    },
    {
      otazka: 'Is property tax a tax-deductible expense for a rental?',
      odpoved: 'Yes, if you claim actual expenses on your rental income. You include the tax paid on the rented flat among your expenses. If you use the 30% flat-rate expense allowance, the tax is already included in the flat rate and you don’t deduct it separately.',
    },
    {
      otazka: 'I sold a flat during the year. Who pays the tax for that year?',
      odpoved: 'You do. The tax is determined by the situation on 1 January, so whoever was the owner on that day pays the tax for the whole year. The buyer pays only from the following year and files a return by 31 January.',
    },
  ],
  zdroje: [
    'Act No. 338/1992 Coll., on property tax, § 8, § 10, § 11, § 11f, § 12, § 13a, § 13b and § 15',
    '§ 33(4) of Act No. 280/2009 Coll., the Tax Code',
    'Act No. 349/2023 Coll. (consolidation package)',
    'Ministry of Finance: inflation coefficient for 2027 (July 2026)',
  ],
}

export default function DanZNemovitychVeci() {
  return (
    <>
      <Perex>
        Property tax (daň z nemovitých věcí) is the smallest tax you pay as a landlord, and perhaps that’s exactly
        why it gets forgotten. You file a return only once, then nothing for years, and when a new flat or a sale
        comes along, nobody remembers how it works. And since 2024 the
        tax hasn’t been negligible. For a flat in a big city it can easily be hundreds to a few
        thousand crowns a year for each flat.
      </Perex>

      <Shrnuti>
        <li>The owner pays it based on the situation on 1 January, even if they rent out the flat.</li>
        <li>A return only after a change: purchase, sale, gift, inheritance. For 2027 by 1 February 2027.</li>
        <li>Due by 31 May 2027; tax over 5,000 CZK in two instalments (31 May and 30 November).</li>
        <li>The inflation coefficient for 2027 is still 1.0. But municipalities change the amount through local coefficients.</li>
        <li>You can’t charge it to the tenant as a service. With actual expenses, you deduct it from your income tax.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Who pays the tax and based on what</H2>
      <P>
        The taxpayer for tax on buildings and units is the <strong>owner</strong> (<Zakon>§ 8 of Act
        No. 338/1992 Coll.</Zakon>). The fact that you rent out the flat changes nothing. The tax office (finanční úřad) is interested
        in you, not the tenant.
      </P>
      <P>
        The tax is determined <strong>by the situation on 1 January</strong> of the given year (<Zakon>§ 13b</Zakon>).
        Two things follow from this that often surprise landlords:
      </P>
      <Seznam>
        <Polozka>
          If you sell the flat in March, you pay the tax <strong>for the whole year</strong>. The buyer only starts
          paying from the next year. Sometimes this is settled in the purchase contract, but not by law.
        </Polozka>
        <Polozka>
          If you buy a flat during the year, you don’t pay tax for that year. You file the return by the end of
          January of the following year.
        </Polozka>
      </Seznam>
      <P>
        Who the owner is is decided by the land register. So on a purchase it’s the entry of the{' '}
        <OdkazHeslo slug="vklad-do-katastru">registration in the land register</OdkazHeslo> that counts, not signing the purchase
        contract. More detail is in the glossary entry <OdkazHeslo slug="dan-z-nemovitych-veci">property
        tax</OdkazHeslo>.
      </P>

      <H2 id="priznani">When to file a return and when not to</H2>
      <P>
        You file a return <strong>only when something changes</strong>. Once you’ve filed it,
        the tax in subsequent years is set at the amount of the last known tax and you don’t have to do anything except
        pay (<Zakon>§ 13a</Zakon>).
      </P>
      <Tabulka
        hlavicka={['Situation', 'File a return?']}
        radky={[
          ['You bought a flat (registration entered in 2026)', 'yes, by 1 February 2027'],
          ['You sold a flat and still have other properties in the region', 'yes, if the tax changes — check with your tax office'],
          ['You received a flat as a gift or inheritance', 'yes, by 31 January of the year after acquiring it'],
          ['The municipality changed the local coefficient', 'no, the tax office recalculates the tax itself'],
          ['The rate in the law or the inflation coefficient changed', 'no'],
          ['Nothing changed', 'no'],
        ]}
      />
      <P>
        If only something changes within the same tax office’s area, you file a{' '}
        <strong>partial return</strong> covering just the changed part, not everything again. You file the return
        on a paper form or electronically via the Moje daně portal.
      </P>
      <Ramecek druh="pozor">
        <p>
          <strong>Buying around the turn of the year.</strong> If you filed the application for registration in December but
          the land register only entered it in January, a special deadline applies: you file the return by the end of the third
          month after the month in which the registration was entered (<Zakon>§ 13a(11)</Zakon>). Check the exact
          conditions with your tax office.
        </p>
      </Ramecek>
      <P>
        With co-ownership, it’s enough for one of the co-owners to file the return. But if someone files
        a return only for their own share, each co-owner must file separately.
      </P>

      <H2 id="terminy">Deadlines in 2027</H2>
      <Tabulka
        hlavicka={['Date', 'What', 'Why this particular day']}
        radky={[
          ['1 February 2027', 'return for 2027', 'the statutory 31 January is a Sunday, so the deadline moves to Monday'],
          ['31 May 2027', 'tax up to 5,000 CZK in full, first half of a higher tax', '§ 15 of the Property Tax Act'],
          ['30 November 2027', 'second half of tax over 5,000 CZK', '§ 15 of the Property Tax Act'],
        ]}
      />
      <P>
        The shift in the deadline comes from <Zakon>§ 33(4) of the Tax Code</Zakon>: if the last day of a deadline
        falls on a Saturday, Sunday or public holiday, the last day is the next working
        day. You can also pay tax over 5,000 CZK in full in one go by 31 May.
      </P>
      <P>
        You have to pay on time even if no payment slip arrives from the tax office. Other deadlines around the turn of the year, from meter readings to the income
        tax return, are in the article{' '}
        <OdkazClanek slug="uzaverka-roku-pronajimatele">the landlord’s year-end close</OdkazClanek>.
      </P>

      <H2 id="vypocet">How the tax on a flat is calculated</H2>
      <P>
        For a flat in personal ownership (the law calls it a unit), the tax is made up of five numbers:
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Adjusted floor area</strong>: the floor area of the flat times 1.22 if
          a share of the land belongs to the flat, otherwise times 1.20 (<Zakon>§ 10(3)</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Rate</strong>: for flats, 3.50 CZK per m² (<Zakon>§ 11(1)</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Coefficient by size of municipality</strong>: from 1.0 in a municipality with up to 1,000 inhabitants through
          3.5 in towns with over 50,000 inhabitants and statutory cities to 4.5 in Prague. A municipality may
          raise it by one category by ordinance, Prague up to 5.0 (<Zakon>§ 11(4) and (5)</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Local coefficient</strong>: the municipality can set it from 0.5 to 5.0. If it doesn’t
          set one, it’s 1.0 (<Zakon>§ 12</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Inflation coefficient</strong>: for 2027 it’s 1.0 (<Zakon>§ 11f</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          A one-bedroom flat with a floor area of 55 m² and a share of the land. The adjusted area is
          55 × 1.22 = 67.1 m². The base is 67.1 × 3.50 CZK = 234.85 CZK, which is then multiplied by the coefficients.
        </p>
      </Ramecek>
      <Tabulka
        hlavicka={['Where the flat is', 'Coefficients', 'Tax per year (approx.)']}
        radky={[
          ['Municipality with 8,000 inhabitants, no local coefficient', '1.6 × 1.0', '376 CZK'],
          ['Statutory city, no local coefficient', '3.5 × 1.0', '822 CZK'],
          ['Prague, no local coefficient', '4.5 × 1.0', '1,057 CZK'],
          ['Prague, local coefficient 2.0', '4.5 × 2.0', '2,114 CZK'],
        ]}
      />
      <P>
        These are model municipalities. To find out which coefficient applies in yours, look at the municipality’s generally binding ordinance
        (you’ll find it in the Collection of Legal Regulations of Local Governments at
        sbirkapp.gov.cz) or ask at the tax office. If you have several flats, each is calculated
        separately and the taxes are then added together.
      </P>

      <H2 id="zmeny">What has changed since 2024 and what to expect in 2027</H2>
      <H3>The consolidation package: almost double</H3>
      <P>
        Act No. 349/2023 Coll., known as the consolidation package, raised property tax rates from 2024
        by an average factor of 1.8. For flats the rate went from 2 CZK to 3.50 CZK per m².
        The same flat in Prague that used to cost 600 CZK a year now costs over 1,050 CZK with the same coefficients.
        Property tax revenue roughly doubled between 2023 and 2024.
      </P>
      <H3>Inflation coefficient: 1.0 for now</H3>
      <P>
        The package also introduced an inflation coefficient that is meant to raise the tax automatically in line with prices.
        It’s calculated from the consumer price index for May compared with May 2023, rounded down
        to one decimal place, and it can’t go down. For 2024 it was 1.0 by law,
        and in July 2026 the Ministry of Finance announced that <strong>it stays at
        1.0 for 2027 as well</strong>. So the tax doesn’t rise because of inflation in 2027. But once cumulative inflation since
        May 2023 reaches 10%, the coefficient will jump to 1.1 and the tax will go up by a tenth in one go.
      </P>
      <H3>Municipalities: this is where things are moving this year</H3>
      <P>
        Today the municipality has the biggest say in the final tax. Municipalities adopted ordinances with local coefficients for 2027
        during 2026, so next year’s figures are already clear. Some municipalities are raising the tax,
        others are lowering it.
        Říčany, for example, is cutting the coefficient for flats from 5.0 to 0.8, saying it’s correcting an error in the ordinance
        for 2026. You don’t have to report a change in the local coefficient; the tax office recalculates the tax itself.
        But check it when the payment information arrives. If you rent in a municipality that raised the coefficient,
        you’ll see it in your rental yield.
      </P>

      <H2 id="najemnik">The tax and the tenant</H2>
      <P>
        A common question: can I put the tax in the tenant’s service charge statement? <strong>You can’t.</strong>
        {' '}Advances and the statement cover only services connected with the use of the flat under Act No. 67/2013
        Coll., i.e. heating, water, lift, cleaning, waste and the like. Property tax isn’t one of them;
        it’s the owner’s obligation. The same goes for the owners’ association’s repair fund or insurance of the flat.
      </P>
      <P>
        What you can do is <strong>factor the tax into the rent</strong>. When you set{' '}
        <OdkazClanek slug="vyse-najemneho">the amount of rent</OdkazClanek>, the tax is one of the costs
        the rent should cover. But keep two things in mind:
      </P>
      <Seznam>
        <Polozka>
          It’s then simply rent. The{' '}
          <OdkazClanek slug="zvyseni-najmu">rules for rent increases</OdkazClanek> apply to it, and you can’t
          raise it during the lease just because the municipality raised the coefficient.
        </Polozka>
        <Polozka>
          When the tenant “pays the tax”, it’s your rental income and you have to pay tax on all of it.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          The municipality raised the local coefficient and the tax on your flat went up from 800 to 2,400 CZK a year.
          That’s 133 CZK a month extra. You can’t pass it on in a running lease unless an inflation clause
          or the statutory procedure for raising rent allows it. But you can include it in the rent for a new lease or an extension.
        </p>
      </Ramecek>

      <H2 id="vydaj">The tax as an expense in your income tax return</H2>
      <P>
        Property tax on a rented flat is an expense incurred to earn rental income. How it
        shows up in your income tax return depends on which expenses you claim:
      </P>
      <Seznam>
        <Polozka>
          <strong>Actual expenses:</strong> you include the tax paid among your expenses along
          with repairs, insurance, mortgage interest or{' '}
          <OdkazHeslo slug="odpis">depreciation</OdkazHeslo>. Keep proof of payment.
          See <OdkazHeslo slug="skutecne-vydaje">actual expenses</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>30% flat-rate expense allowance:</strong> the tax is already “hidden” in the flat rate and you don’t
          deduct it separately. See <OdkazHeslo slug="vydajovy-pausal">flat-rate expense allowance</OdkazHeslo>.
        </Polozka>
      </Seznam>
      <P>
        For one flat, property tax is a minor item in the return. But with several flats and actual
        expenses, it would be a shame to miss it. What you can deduct and how to choose between the
        flat rate and actual expenses is in the article{' '}
        <OdkazClanek slug="dane-z-pronajmu">tax on rental income</OdkazClanek>. A quick comparison
        is calculated by the <OdkazKalkulacka slug="dan-z-pronajmu">rental income tax calculator</OdkazKalkulacka>.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio you record the property tax paid as an expense for the flat, with a category
          and a receipt. At the end of the year you have it together with your other expenses in the Excel export, which
          is the basis for your income tax return.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 December 2026" zdroje={META.zdroje} />
    </>
  )
}
