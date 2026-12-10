import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'koupe-bytu-na-pronajem',
  nadpis: 'Buying a flat to rent out in Czechia: what to check before the price',
  perex: 'A flat that’s easy to buy isn’t necessarily easy to rent out. How an investment purchase differs from buying for yourself, what to find out from the owners’ association, which side costs to count and where people most often lose money.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 10,
  sekce: [
    { id: 'jinak', nadpis: 'For the tenant, not for yourself' },
    { id: 'naklady', nadpis: 'What the purchase really costs' },
    { id: 'svj', nadpis: 'What to find out about the building and the owners’ association' },
    { id: 'pravni', nadpis: 'Legal checks before signing' },
    { id: 'stav', nadpis: 'Technical condition and what pays off' },
    { id: 'vypocet', nadpis: 'Do the maths before you sign' },
  ],
  faq: [
    {
      otazka: 'What kind of flat rents out best?',
      odpoved: 'Smaller flats within reach of transport and work tend to have the highest yield per crown of price and the shortest time to find a tenant. Large flats rent out with more difficulty and take longer, because there are fewer families who can afford them — but tenants stay in them for a long time.',
    },
    {
      otazka: 'How much should I budget for the side costs of a purchase?',
      odpoved: 'You no longer pay real estate acquisition tax, but the rest remains: the administrative fee for registration in the Land Registry, the valuation for the bank, legal services and escrow, any commission and above all getting the flat into a rentable state. For an older flat, that’s often tens to hundreds of thousands of crowns.',
    },
    {
      otazka: 'What is the most important thing to find out about the owners’ association?',
      odpoved: 'The state of the repair fund, planned major investments and debts of other owners. A planned lift replacement or insulation means either a one-off contribution or a higher monthly payment — and that comes out of your yield, not the tenant’s pocket.',
    },
    {
      otazka: 'Is it worth renovating a flat before renting it out?',
      odpoved: 'It depends on whether it raises the rent or shortens the time to find a tenant. Painting and fixing what doesn’t work almost always pays off. A luxury kitchen in a prefab panel flat usually won’t pay for itself in rent — the tenant won’t pay more for it.',
    },
    {
      otazka: 'Should I buy a flat where I live?',
      odpoved: 'If you want to manage the flat yourself, it’s a big advantage — viewings, emergencies and handovers are a matter of twenty minutes, not a day. For a flat across the country, count on either travelling or a property management company, and include it in your costs.',
    },
  ],
  zdroje: [
    '§ 1166 et seq. of the Civil Code (unit co-ownership)',
    'Act No. 256/2013 Coll., on the Land Registry',
    'Act No. 634/2004 Coll., on Administrative Fees',
  ],
}

export default function KoupeBytuNaPronajem() {
  return (
    <>
      <Perex>
        With a flat for yourself, what matters is whether you’ll like it. With a flat to rent out, what
        matters is whether someone you don’t know yet will like it — and whether anything is left for you
        after all the costs.
      </Perex>

      <Shrnuti>
        <li>Rental demand decides, not your taste.</li>
        <li>The side costs of a purchase can shave half a percentage point off the yield.</li>
        <li>Find out about the repair fund and the association’s planned investments before signing.</li>
        <li>Calculate the net yield, not the gross — and do it before the reservation agreement.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="jinak">For the tenant, not for yourself</H2>
      <P>
        The most common mistake with a first investment purchase is buying a flat you’d like to live in
        yourself. But a tenant has different priorities — and above all fewer of them, because they won’t
        be living there for twenty years.
      </P>
      <Tabulka
        hlavicka={['What a buyer for themselves cares about', 'What a tenant cares about']}
        radky={[
          ['Which way the windows face, the view', 'price and the commute to work'],
          ['Neighbours and peace for years', 'whether the flat is available right away'],
          ['Their own taste in the kitchen', 'whether the kitchen works'],
          ['Potential for appreciation', 'nothing, they don’t care'],
          ['A balcony as a plus', 'parking as a plus'],
        ]}
      />
      <Seznam>
        <Polozka>
          <strong>Accessibility matters most.</strong> A stop within ten minutes’ walk shortens the time to
          find a tenant more than a new bathroom.
        </Polozka>
        <Polozka>
          <strong>Smaller flats rent out faster.</strong> There are many times more people looking for a
          2+kk (two rooms with a kitchenette) than for a 4+1. On the other hand, tenants change more often
          in a small flat — and every changeover is an empty month.
        </Polozka>
        <Polozka>
          <strong>Look at who lives in the area.</strong> A student district, families, pensioners — that
          tells you how long the leases will be and how often you’ll be looking for tenants.
        </Polozka>
      </Seznam>

      <H2 id="naklady">What the purchase really costs</H2>
      <P>
        The purchase price isn’t the cost of the purchase. The good news is that
        <strong> real estate acquisition tax (daň z nabytí nemovitých věcí) no longer exists</strong> — it
        was abolished and the buyer pays nothing. But the rest remains.
      </P>
      <Tabulka
        hlavicka={['Item', 'Who pays', 'Note']}
        radky={[
          ['Administrative fee for registration in the Land Registry', 'usually the buyer', 'according to the schedule of administrative fees'],
          ['Legal services and escrow', 'often split', 'escrow with a lawyer, notary or bank'],
          ['Property valuation for the bank', 'the buyer', 'always with a mortgage'],
          ['Estate agent’s commission', 'according to the contract', 'check who pays it before you sign the reservation'],
          ['Getting the flat into a rentable state', 'the buyer', 'the most underestimated item'],
          ['Furnishings', 'the buyer', 'washing machine, fridge, beds for a furnished flat'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          The last two items are decisive. A flat that’s “ready to move in” according to the listing always
          is — and after taking it over you find out it needs painting, new taps and appliances. For an
          older flat, count on hundreds of thousands rather than tens of thousands.
        </p>
      </Ramecek>

      <H2 id="svj">What to find out about the building and the owners’ association</H2>
      <P>
        With a unit in a building you don’t just buy a flat, but also a share of the common parts — and
        with it a share of whatever lies ahead for the building. This is the part people skim over when
        buying for themselves, and with an investment it comes back to bite them.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>The state of the repair fund.</strong> How much is in it and how much is collected each
          year. An empty fund in a building from the sixties means someone will have to pay — and that
          someone will be you.
        </Polozka>
        <Polozka>
          <strong>Planned investments.</strong> Minutes of meetings from the last two or three years.
          A planned lift replacement, roof, insulation, pipes and wiring. A higher contribution to the
          <OdkazHeslo slug="fond-oprav"> repair fund</OdkazHeslo> comes out of your yield; you can’t pass
          it on to the tenant.
        </Polozka>
        <Polozka>
          <strong>Owners’ debts.</strong> A building where a third of the owners don’t pay has no money for
          repairs and the rest make up the difference. Ask the committee directly.
        </Polozka>
        <Polozka>
          <strong>The association’s loan.</strong> Many buildings have a loan for renovation. The repayment
          is part of the monthly payment and will run for years yet.
        </Polozka>
        <Polozka>
          <strong>Rules for renting out.</strong> The <OdkazHeslo slug="svj">owners’ association (SVJ)</OdkazHeslo> can’t
          forbid you from renting out the flat, but the house rules may restrict short-term accommodation
          or the use of common areas. Read them.
        </Polozka>
      </Seznam>

      <H2 id="pravni">Legal checks before signing</H2>
      <P>
        Download the extract from the Land Registry (katastr nemovitostí) yourself and read all of
        it — especially parts C and D of the title deed (list vlastnictví).
      </P>
      <Tabulka
        hlavicka={['What to look for', 'Why']}
        radky={[
          ['Mortgage lien', 'it must be deleted or handled through escrow'],
          ['Enforcement, insolvency', 'the sale may be invalid'],
          ['Easement', 'a stranger’s right to live in the flat for life'],
          ['Right of first refusal', 'a co-owner may have priority'],
          ['Note of pending proceedings', 'something is going on and isn’t finished yet'],
          ['Floor area and layout match', 'what’s in the listing may not be in the Land Registry'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Only ever send the purchase price into <strong>escrow</strong> — with a lawyer, notary or bank.
          Never directly to the seller before the entry in the Land Registry. The escrow fee is a fraction
          of the flat’s price and covers exactly the situation where something goes wrong between signing
          and registration.
        </p>
      </Ramecek>

      <H2 id="stav">Technical condition and what pays off</H2>
      <P>
        With renting, the logic is different from your own home: an investment has to come back in rent or
        in a shorter time to find a tenant. Otherwise it’s spending, not investing.
      </P>
      <Tabulka
        hlavicka={['Work', 'Does it pay off?']}
        radky={[
          ['Painting', 'almost always — the flat looks different in photos and at viewings'],
          ['Fixing what doesn’t work', 'always — otherwise you’ll fix it at greater cost at the first emergency'],
          ['Replacing old appliances', 'usually yes, mainly in savings on repair claims'],
          ['A new bathroom in an old flat', 'sometimes — it raises the rent and widens the pool of applicants'],
          ['A luxury kitchen in a panel block', 'probably not — the tenant won’t pay more for it'],
          ['Underfloor heating, smart home', 'no — the tenant won’t appreciate it'],
        ]}
      />
      <P>
        Don’t forget the <OdkazClanek slug="povinne-revize">mandatory inspections</OdkazClanek>. For a flat
        with gas, you need valid inspection reports before the tenant moves in, and old wiring or pipes can
        mean an unexpected expense in the very first year.
      </P>

      <H2 id="vypocet">Do the maths before you sign</H2>
      <P>
        A reservation agreement gets signed quickly and often under pressure. One spreadsheet before it
        will save you years of explaining why it doesn’t add up.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Find out the real rent</strong>, not the one from listings. A listing is an offer, not a
          closed deal. How rent is set is covered in
          the article <OdkazClanek slug="vyse-najemneho">on the amount of rent</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Add up the purchase price including everything</strong> from the section on costs.
        </Polozka>
        <Polozka>
          <strong>Add up the annual costs</strong>: real estate tax, insurance, repair fund, inspections, a
          reserve for repairs, and add vacancy.
        </Polozka>
        <Polozka>
          <strong>Calculate the net yield</strong> and compare it with what a savings account would give
          you. The method and formulas are in the article
          on <OdkazClanek slug="vynos-z-pronajmu">rental yield</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Calculate the tax.</strong> The
          <OdkazKalkulacka slug="dan-z-pronajmu"> rental income tax calculator</OdkazKalkulacka> compares
          actual expenses with the flat rate, and the <OdkazKalkulacka slug="odpisy-nemovitosti">depreciation calculator</OdkazKalkulacka> handles
          depreciation.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          A 2+kk flat for 4,200,000 CZK, rent of 16,000 CZK. Based on the purchase price, the gross yield
          is 4.6%.<br />
          After adding 280,000 CZK of side costs and furnishings, the purchase price is 4,480,000 CZK and
          the gross yield drops to 4.3%. After deducting 36,000 CZK of annual costs, one empty month every
          three years and tax of 22,608 CZK, 128,059 CZK is left.<br />
          A net yield of <strong>2.9%</strong> — it can still pay off, but it’s a different number from
          the 4.6% you went in with.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          As soon as you buy the flat, set it up in Housio along with the purchase price and the cost of the
          renovation. It sounds like a detail, but these are exactly the figures you’ll need for
          depreciation and one day when selling — and in five years you won’t find them anywhere.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 October 2026" zdroje={META.zdroje} />
    </>
  )
}
