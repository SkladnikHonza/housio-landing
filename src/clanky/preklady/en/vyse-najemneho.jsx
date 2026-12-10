import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vyse-najemneho',
  nadpis: 'How to set the rent in Czechia: no empty months, no money left on the table',
  perex: 'Where to find out what people pay locally, how to get from asking prices to real ones, what one empty month does to your yield, and why the highest rent may not pay off.',
  tema: 'najemne',
  datum: '2026-10-05',
  minut: 8,
  sekce: [
    { id: 'zdroje', nadpis: 'Where to find out what people pay locally' },
    { id: 'srovnani', nadpis: 'How to compare so it makes sense' },
    { id: 'vynos', nadpis: 'Work out the yield, not just the rent' },
    { id: 'prazdno', nadpis: 'One empty month costs more than you think' },
    { id: 'rozhodnuti', nadpis: 'So how much should you ask?' },
  ],
  faq: [
    {
      otazka: 'Where can I find the usual rent in my area?',
      odpoved: 'Closest to reality are current listings of comparable flats in the same neighbourhood, ideally supplemented by what flats actually rented for. Public price maps give a rough frame, but don’t reflect the flat’s condition or floor.',
    },
    {
      otazka: 'Should I include the advance payments for services in the rent?',
      odpoved: 'No. Rent and advances belong separately in the lease, and in the listing it’s also better to state both separately. Applicants will think in terms of the total anyway, but you need the items separate for the service charge statement and for tax.',
    },
    {
      otazka: 'What is gross and net yield?',
      odpoved: 'Gross yield is the annual rent divided by the property price. Net yield also takes costs into account — the repair fund, insurance, tax, repairs and months without a tenant. It’s exactly that difference that decides whether the investment pays off.',
    },
    {
      otazka: 'Is it worth charging a reliable tenant lower rent?',
      odpoved: 'Often, yes. One empty month takes roughly eight percent of the annual yield, and changing tenants adds cleaning, advertising and time on top. A stable tenant paying a few percent less is often better than the highest possible amount.',
    },
    {
      otazka: 'Can I raise the rent right after a year?',
      odpoved: 'Via the statutory route, no earlier than a year after the last increase and by no more than 20% over the last three years. With an inflation clause in the lease, whatever it says applies.',
    },
  ],
  zdroje: ['§ 2249 of the Civil Code', 'Government Regulation No. 453/2013 Coll.'],
}

export default function VyseNajemneho() {
  return (
    <>
      <Perex>
        Rent that’s too low shows straight away; rent that’s too high only after two months of an empty
        flat. This guide is about arriving at a figure that holds up — and recognising when a higher
        amount doesn’t pay off, even if someone offers it.
      </Perex>

      <Shrnuti>
        <li>Compare against leases actually signed, not just asking prices.</li>
        <li>Keep rent and advance payments for services separate, already in the listing.</li>
        <li>Calculate the net yield after costs, not just the rent.</li>
        <li>One empty month swallows roughly eight percent of the annual yield.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="zdroje">Where to find out what people pay locally</H2>
      <Seznam>
        <Polozka>
          <strong>Current listings of comparable flats</strong> in the same neighbourhood. The most
          accurate source, but careful: these are asking prices, not agreed ones.
        </Polozka>
        <Polozka>
          <strong>Listings that disappeared.</strong> If you watch a flat and it’s gone within a week,
          the price was set well. If it hangs around for a month and keeps dropping, you’re seeing the
          ceiling of the market.
        </Polozka>
        <Polozka>
          <strong>Public rent price maps.</strong> They give a rough frame for the area, but don’t
          reflect the floor, the flat’s condition or the view.
        </Polozka>
        <Polozka>
          <strong>The building manager or neighbours</strong> who also rent out. The quickest way to find
          out the amounts really being paid in a specific building.
        </Polozka>
      </Seznam>
      <P>
        If you <OdkazClanek slug="zvyseni-najmu">raise the rent via the statutory route</OdkazClanek>,
        you also need to document the <OdkazHeslo slug="srovnatelne-najemne">comparable rent (srovnatelné nájemné)</OdkazHeslo>.
        Three printed listings of comparable flats are sufficient evidence in practice.
      </P>

      <H2 id="srovnani">How to compare so it makes sense</H2>
      <P>
        Two 2+kk flats on the same street can differ by a fifth of the rent. When comparing, keep these
        things together:
      </P>
      <Tabulka
        hlavicka={['What to compare', 'Why it matters']}
        radky={[
          ['Layout and floor area', 'Price per square metre falls as flat size grows — a studio earns the most per metre'],
          ['Floor and lift', 'A fourth floor without a lift can knock up to ten percent off the rent'],
          ['Condition and furnishings', 'A furnished, renovated flat is a different category from a bare shell'],
          ['Energy performance', 'High advances push the rent down, because applicants count the total'],
          ['Parking and cellar', 'In the city centre a parking space is often a separate item'],
          ['Transport access', 'Five minutes to the metro or a stop matters more for renting than for selling'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Applicants don’t decide based on the rent but on the <strong>total amount per month</strong>.
          A flat with 18,000 CZK rent and 5,500 CZK in advances is more expensive for them than a flat at
          20,000 CZK with 3,000 CZK in advances. That’s why it makes sense to set the advances
          realistically, not high “just to be safe”.
        </p>
      </Ramecek>

      <H2 id="vynos">Work out the yield, not just the rent</H2>
      <P>
        Gross yield is simple: annual rent divided by the property price. Net yield is the one you can
        make decisions on.
      </P>
      <Ramecek druh="priklad">
        <p>
          A flat costing 4,100,000 CZK, rent 20,000 CZK a month, i.e. 240,000 CZK a year.
          <strong> Gross yield 5.9%.</strong>
        </p>
        <p>
          Annual costs: repair fund and management 24,000, insurance 4,000, real estate tax 1,500,
          repairs and maintenance on average 15,000, one month without a tenant 20,000. Total 64,500 CZK.
        </p>
        <p>
          Net income 175,500 CZK, <strong>net yield 4.3%</strong> — and that’s still before tax.
        </p>
      </Ramecek>
      <P>
        Depreciation, interest and other items that reduce the tax base are covered in the
        <OdkazClanek slug="dane-z-pronajmu"> rental income tax calculation</OdkazClanek>.
      </P>

      <H2 id="prazdno">One empty month costs more than you think</H2>
      <P>
        An empty flat isn’t just missing rent. It also means cleaning, photos, advertising, viewings and
        time spent choosing a tenant — and the building costs keep running.
      </P>
      <Tabulka
        hlavicka={['Rent', 'What one empty month costs', 'Share of annual rent']}
        radky={[
          ['15,000 CZK', '15,000 CZK + building costs', 'over 8%'],
          ['20,000 CZK', '20,000 CZK + building costs', 'over 8%'],
          ['28,000 CZK', '28,000 CZK + building costs', 'over 8%'],
        ]}
      />
      <P>
        Eight percent is roughly what you’d gain by raising the rent by 1,600 CZK a month on a
        20,000 CZK flat. In other words: if the higher price leaves the flat empty for one month longer,
        the whole increase is wiped out for that year.
      </P>

      <H2 id="rozhodnuti">So how much should you ask?</H2>
      <Seznam cislovany>
        <Polozka><strong>Find five comparable flats</strong> and rank them by total monthly amount.</Polozka>
        <Polozka><strong>Place your flat</strong> among them by condition, floor and transport access — honestly, not by how much you’ve put into it.</Polozka>
        <Polozka><strong>Set the price at the median</strong> if you want to rent quickly, or in the top third if you have time to wait.</Polozka>
        <Polozka><strong>Give it two weeks.</strong> If not a single viewing comes in, the price is off the market — and lowering it after two weeks is cheaper than waiting two months.</Polozka>
        <Polozka><strong>Put an <OdkazHeslo slug="inflacni-dolozka">inflation clause</OdkazHeslo> in the lease</strong>, so the price keeps up with the market without negotiation.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio shows an annual overview of income and costs for each property, so you don’t have to
          piece the net yield together from bank statements. If you also record expenses and empty
          months, after a year you have a basis for decisions that beats gut feeling.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5 October 2026" zdroje={META.zdroje} />
    </>
  )
}
