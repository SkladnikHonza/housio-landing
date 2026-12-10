import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vyuctovani-sluzeb',
  nadpis: 'Service charge statement in Czechia: deadlines, documents, 50 CZK daily fine',
  perex: 'By when the statement must be delivered, what it must contain, how long the tenant has to object and what it costs if you’re late. Based on Act No. 67/2013 Coll., with a worked example.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 9,
  sekce: [
    { id: 'co', nadpis: 'What is settled and what isn’t' },
    { id: 'lhuty', nadpis: 'Four deadlines you need to know' },
    { id: 'jak', nadpis: 'How to put the statement together step by step' },
    { id: 'obsah', nadpis: 'What the statement must contain' },
    { id: 'namitky', nadpis: 'Objections and inspecting the documents' },
    { id: 'pokuta', nadpis: 'A fine of 50 CZK for every day' },
    { id: 'zalohy', nadpis: 'Changing advance payments for next year' },
  ],
  faq: [
    {
      otazka: 'What if I don’t manage the statement within four months?',
      odpoved: 'The obligation doesn’t lapse — you must still prepare the statement, even late. But the tenant becomes entitled to a fine of 50 CZK for every day or part of a day of delay, unless you agreed a different amount in the lease. They can set it off against any amount they owe.',
    },
    {
      otazka: 'Do I have to show the tenant the suppliers’ invoices?',
      odpoved: 'Yes, if they ask in writing within 30 days of receiving the statement. You must document the costs of the individual services, the method of allocation and how the advance payments were set, and allow them to make copies. You have 30 days to respond to the request.',
    },
    {
      otazka: 'What if the tenant doesn’t pay the amount owed?',
      odpoved: 'The shortfall is due within the period agreed in the statement, at the latest within four months of its delivery. After that it’s a debt like any other — you can set it off against the security deposit and recover it. Debt on services also counts when assessing whether the tenant is breaching their duties in a particularly serious way.',
    },
    {
      otazka: 'Can I increase the advance payments without the tenant’s consent?',
      odpoved: 'Yes, when the price of a service, consumption or the number of occupants changes. You must notify the change in writing and justify it — typically with the latest statement. No amendment to the lease is needed if the lease allows advance payments to be set this way.',
    },
    {
      otazka: 'Can we agree on a flat-rate payment instead of a statement?',
      odpoved: 'The law allows a flat-rate payment for services, but only by written agreement and with restrictions — especially for heating and hot water, which generally have to be allocated according to meters. Before agreeing to a flat rate, have the terms checked; a wrongly agreed flat rate won’t release you from the obligation to settle.',
    },
  ],
  zdroje: ['Act No. 67/2013 Coll., § 6 to § 13'],
}

export default function VyuctovaniSluzeb() {
  return (
    <>
      <Perex>
        The service charge statement (vyúčtování služeb) has fixed deadlines, and missing them means a fine for every day of delay.
        You’ll find the rules in <Zakon>Act No. 67/2013 Coll.</Zakon> Disputes over statements are among
        the most common between landlords and tenants — and almost always it’s because
        documents are missing or a deadline was missed.
      </Perex>

      <Shrnuti>
        <li>You must deliver the statement within 4 months of the end of the billing period.</li>
        <li>The tenant has 30 days to object and to request documents; you have 30 days for each.</li>
        <li>Any overpayment or shortfall is settled within 4 months of delivering the statement.</li>
        <li>Delay gives rise to a claim of 50 CZK for every day or part of a day.</li>
        <li>Rent isn’t settled — only advance payments for services.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">What is settled and what isn’t</H2>
      <P>
        Services are supplies connected with the use of the flat — heating and hot water, cold
        water, sewage, lighting and cleaning of common areas, waste collection, lift
        operation, chimneys and possibly others you agree on.
      </P>
      <Tabulka
        hlavicka={['Settled in the statement', 'Not settled in the statement']}
        radky={[
          ['Advance payments for heating and hot water', 'Rent — that’s a fixed amount'],
          ['Advance payments for cold water and sewage', 'Security deposit (jistota) — returned separately'],
          ['Cleaning, lift, lighting of common areas', 'Energy contracted directly in the tenant’s name'],
          ['Waste collection', 'Repair fund, where it’s your cost as owner'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Anything not agreed as a service in the lease can’t be charged to the tenant in the statement either.
          That’s why the list of services belongs directly in the <OdkazClanek slug="najemni-smlouva">lease</OdkazClanek>,
          not just in the statement.
        </p>
      </Ramecek>

      <H2 id="lhuty">Four deadlines you need to know</H2>
      <Tabulka
        hlavicka={['Deadline', 'What must be done', 'Runs from']}
        radky={[
          ['4 months', 'deliver the statement to the tenant', 'the end of the billing period'],
          ['30 days', 'the tenant may request documents and file objections', 'delivery of the statement'],
          ['30 days', 'you must provide documents and deal with objections', 'delivery of the request or objections'],
          ['4 months', 'settle the overpayment or shortfall', 'delivery of the statement'],
        ]}
      />
      <P>
        With the calendar year as the billing period, this means: the statement for 2026 must reach
        the tenant <strong>by the end of April 2027</strong> at the latest, and the money must be settled
        by the end of August 2027 at the latest.
      </P>
      <Ramecek druh="pozor">
        <p>
          The deadline counts from <strong>delivery</strong>, not from sending. Send the statement in a way that lets you
          prove delivery — by registered mail, via a data box (datová schránka) or against a signature. If the tenant
          claims they received nothing, the burden of proof lies with whoever was supposed to deliver it.
        </p>
      </Ramecek>

      <H2 id="jak">How to put the statement together step by step</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Collect the invoices</strong> from suppliers for the whole period, and the statement from the owners’
          association (společenství vlastníků) or housing cooperative, if the flat is in such a building.
        </Polozka>
        <Polozka>
          <strong>Allocate the costs.</strong> What is metered, allocate according to the meters. What isn’t metered,
          according to the agreed key — most often the number of occupants or floor area. For heating and centrally
          prepared hot water, the law has its own rules for the ratio of the basic and consumption components.
        </Polozka>
        <Polozka>
          <strong>Subtract the advance payments made</strong> for the period. Careful: the ones the tenant
          <em> actually paid</em>, not the ones they should have paid.
        </Polozka>
        <Polozka>
          <strong>Calculate the overpayment or shortfall</strong> and state by when and how it will be settled.
        </Polozka>
        <Polozka>
          <strong>Deliver it provably</strong> and note the date of delivery — all further deadlines
          run from it.
        </Polozka>
      </Seznam>

      <H2 id="obsah">What the statement must contain</H2>
      <Seznam>
        <Polozka>identification of the flat, the tenant and the billing period,</Polozka>
        <Polozka>for each service, the actual cost and how it was allocated,</Polozka>
        <Polozka>meter readings where costs are allocated according to them,</Polozka>
        <Polozka>the total advance payments the tenant paid for the period,</Polozka>
        <Polozka>the resulting overpayment or shortfall,</Polozka>
        <Polozka>the date and method of settlement.</Polozka>
      </Seznam>
      <P>
        A single total “services 55,600 CZK” is not a statement. It must show how much heating cost,
        how much water, and on what basis it was split.
      </P>

      <Ramecek druh="priklad">
        <p>
          Advance payments of 4,000 CZK a month, i.e. 48,000 CZK a year. Actual costs 55,600 CZK:
          heating 31,000, cold water 9,800, hot water 8,300, common areas and waste 6,500.
        </p>
        <p>
          The shortfall is <strong>7,600 CZK</strong>. You deliver the statement on 20 April, so settlement is due
          by 20 August at the latest. It’s also a signal to raise the advance payment to roughly
          <strong> 4,650 CZK</strong>, so it doesn’t happen again next year.
        </p>
      </Ramecek>

      <H2 id="namitky">Objections and inspecting the documents</H2>
      <P>
        Within 30 days of receiving the statement, the tenant may ask you in writing to document the costs
        of the individual services, how they were allocated, how the advance payments were set and how the
        statement was prepared — and to let them make copies of the documents. You must comply with this request
        within 30 days of receiving it.
      </P>
      <P>
        The tenant also files objections to the method and content of the statement within 30 days of receiving
        the statement, or of the documents being provided. <strong>If they don’t file them within this period, they are deemed
        to agree with the statement.</strong> You must deal with objections filed in time within 30 days.
      </P>

      <H2 id="pokuta">A fine of 50 CZK for every day</H2>
      <P>
        If you fail to meet a statutory obligation — typically you don’t deliver the statement on time or don’t provide
        the documents — the other party becomes entitled to a fine of <strong>50 CZK for every day or part of a day
        of delay</strong>, unless you agreed a different amount in the lease.
      </P>
      <Ramecek druh="priklad">
        <p>
          The statement should have been delivered on 30 April; you sent it on 31 July. That’s 92 days
          of delay, i.e. <strong>4,600 CZK</strong>. The tenant can set this off against the shortfall of
          7,600 CZK — so they’ll pay you only 3,000 CZK.
        </p>
      </Ramecek>
      <P>
        The fine works both ways: the tenant pays it just the same if they don’t report a change in the number of occupants
        or fail to provide what they should.
      </P>

      <H2 id="zalohy">Changing advance payments for next year</H2>
      <P>
        The statement is the best moment to bring advance payments in line with reality. You can change them when the price
        of a service, consumption or the number of people in the flat changes. Notify the change in writing and justify it — a reference
        to the latest statement is enough. Record the new amount
        in the <OdkazClanek slug="evidencni-list">record sheet (evidenční list)</OdkazClanek>, if the lease refers
        to it; then you don’t need an amendment. How to calculate the new advance payment is explained in the article
        on <OdkazClanek slug="zalohy-na-sluzby">advance payments for services</OdkazClanek>.
      </P>
      <P>
        Rent is a different matter and is changed by its own procedure — see
        the article <OdkazClanek slug="zvyseni-najmu">on increasing rent</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio records advance payments and payments actually received for each flat month by month, so the basis
          for the statement builds up continuously instead of in one April afternoon. You can see the difference between what’s due
          and what’s been paid for each month, and if the advance payment is consistently too low, you’ll notice
          sooner than at the end of the year.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          Don’t want to calculate it by hand? Use the <OdkazKalkulacka slug="vyuctovani-sluzeb">service charge statement calculator</OdkazKalkulacka> —
          it calculates right in your browser and nothing is sent anywhere.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 October 2026" zdroje={META.zdroje} />
    </>
  )
}
