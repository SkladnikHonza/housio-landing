import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'prehled-v-pronajmech',
  nadpis: 'How to keep track of your rental flats as your portfolio grows',
  perex: 'With one flat, your head is enough; with three, it isn’t. What you need to keep under control, where you most often lose track, what minimal system works even in Excel and when Excel stops being enough.',
  tema: 'provoz',
  datum: '2026-10-08',
  minut: 9,
  sekce: [
    { id: 'co-hlidat', nadpis: 'Four things you must keep under control' },
    { id: 'kde-se-ztrati', nadpis: 'Where you most often lose track' },
    { id: 'minimum', nadpis: 'A minimal system that works even in Excel' },
    { id: 'kdy-nestaci', nadpis: 'When Excel stops being enough' },
    { id: 'housio', nadpis: 'How Housio handles it' },
    { id: 'nedela', nadpis: 'What Housio doesn’t do' },
  ],
  faq: [
    {
      otazka: 'From how many flats is an app worth it?',
      odpoved: 'The tipping point is usually between the third and fifth flat — that’s where memory stops being enough and deadlines start getting missed. With one flat an app is more a convenience than a necessity; with ten, Excel is a risk. It also depends on whether you rent out alone or with someone.',
    },
    {
      otazka: 'What gets forgotten most often?',
      odpoved: 'The end of a fixed-term lease and the validity of the gas inspection. Both have a fallout of three months to a year, and both only show up when it’s too late. The second most common is the deadline for delivering the service charge statement — missing it gives rise to a claim to a penalty of 50 CZK for every day.',
    },
    {
      otazka: 'Is keeping records in Excel enough?',
      odpoved: 'With one or two flats, yes, if you have one file and one folder for documents. The problem comes with more flats, more years and above all when more people work with it — that’s when versioning starts and nobody knows which file is the valid one.',
    },
    {
      otazka: 'Is Housio free?',
      odpoved: 'One property with one tenant is free with no time limit and no card, including leases, insurance and expenses. For more properties there are paid plans: Basic covers up to 15 properties, Pro up to 25. Current prices are in the price list on the website.',
    },
    {
      otazka: 'Can I get my data out of Housio if I leave?',
      odpoved: 'Yes, you can export the whole portfolio or a single property to Excel — payments, expenses, leases, tenants, insurance and inspections, each on its own sheet. No notice period on your data.',
    },
  ],
  zdroje: ['Own experience from running Housio and from renting; the legal deadlines in the text refer to the relevant articles of the guide.'],
}

export default function PrehledVPronajmech() {
  return (
    <>
      <Perex>
        Renting out one flat is a hobby. Three flats are a part-time job, and ten is a small business.
        Nobody announces the transition between those stages — you only notice it when something slips
        through the cracks.
      </Perex>

      <Shrnuti>
        <li>You have to keep track of deadlines, money, documents and the condition of the flat.</li>
        <li>Forgotten deadlines cost the most, not unpaid rent.</li>
        <li>You can manage a minimal system even in Excel — but there must be just one.</li>
        <li>Excel breaks down with more years, more flats and more people.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-hlidat">Four things you must keep under control</H2>
      <P>
        Wherever you keep it, it’s always about the same thing. When one of the four pillars is missing,
        you always find out at the worst moment.
      </P>
      <Tabulka
        hlavicka={['What', 'Specifically', 'What happens if you don’t keep track']}
        radky={[
          ['Deadlines', 'end of lease, inspections, insurance, service charge statement', 'missed deadlines, penalties, a renewed lease'],
          ['Money', 'what’s due, what came in, expenses with receipts', 'you don’t know if the flat makes money, and you pay tax on more'],
          ['Documents', 'lease, handover report, invoices, inspection reports', 'in a dispute or an audit you’re left empty-handed'],
          ['Condition of the flat', 'photos at handover, meter readings', 'you can’t tell wear and tear from damage'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          The most expensive item in this table isn’t money, it’s deadlines. Unpaid rent can be
          recovered; a missed notice deadline on a fixed-term lease means the lease keeps running and you
          wait more months.
        </p>
      </Ramecek>

      <H2 id="kde-se-ztrati">Where you most often lose track</H2>
      <Seznam>
        <Polozka>
          <strong>In your head.</strong> It works brilliantly with one flat. The mistake comes the moment
          a second one is added — because your brain remembers <em>one</em> lease end date, not two.
        </Polozka>
        <Polozka>
          <strong>In your e-mail.</strong> The lease is an attachment somewhere from 2023, the tenant sent
          the handover report over WhatsApp and the repair invoice is sitting in your photos. None of it
          can be found when you need it within the hour.
        </Polozka>
        <Polozka>
          <strong>In Excel versions.</strong> The classic <em>flats_2026_final_fixed_v3.xlsx</em>.
          As long as you work on it alone and on one computer, it’s fine. As soon as a partner or an
          accountant gets involved, nobody knows which file is valid.
        </Polozka>
        <Polozka>
          <strong>Between years.</strong> You have this year’s spreadsheet, last year’s is somewhere, and
          the year before that you can’t find. Yet it’s exactly when selling a flat or during a tax office
          audit that you need years back.
        </Polozka>
      </Seznam>

      <H2 id="minimum">A minimal system that works even in Excel</H2>
      <P>
        Before you start thinking about a tool, get your system clear. This one works and can be set up in
        an hour in anything:
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>One place, not five.</strong> One file and one folder for documents, split by property.
          Not by year, not by type — by flat. The questions that come your way are always about a specific
          flat.
        </Polozka>
        <Polozka>
          <strong>Rent and advances separately.</strong> Not one amount. Advance payments for services
          aren’t your income; you only collect them and at the end of the year
          you<OdkazClanek slug="vyuctovani-sluzeb"> settle them</OdkazClanek>. Lumped together, they can’t
          be settled or taxed correctly.
        </Polozka>
        <Polozka>
          <strong>A receipt for every expense.</strong> Photograph the invoice straight away, not in the
          evening. Without a receipt you can’t claim the expense for tax and can’t defend it in an audit.
        </Polozka>
        <Polozka>
          <strong>A list of deadlines with dates, not hunches.</strong> The end of every lease, the validity
          of every <OdkazClanek slug="povinne-revize">inspection</OdkazClanek> and insurance policy. And set
          the reminder three months ahead — notice has a three-month period, and a shorter warning is
          useless.
        </Polozka>
        <Polozka>
          <strong>Photos at every handover.</strong> At move-in and at move-out, with the meter readings.
          It’s the cheapest insurance you have in renting, and it decides disputes over
          the <OdkazClanek slug="jistota-kauce">deposit</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        If you have this, you’re further ahead than most landlords — regardless of what you keep it in.
      </P>

      <H2 id="kdy-nestaci">When Excel stops being enough</H2>
      <P>
        Excel is a good start, and anyone who says otherwise would be lying to you. It stops being enough
        at specific moments, not “in general”:
      </P>
      <Tabulka
        hlavicka={['Situation', 'Why Excel can’t handle it']}
        radky={[
          ['More than five flats', 'the spreadsheet stops being clear and searching it takes longer than entering data'],
          ['More people work with it', 'file versioning; nobody knows what’s valid'],
          ['You want documents attached to records', 'Excel doesn’t hold files; they stay in a folder next to it'],
          ['You need to keep track of deadlines', 'a spreadsheet won’t remind you of anything by itself'],
          ['You want to issue a receipt or an invoice', 'it’s written by hand and every one is a chance for a mistake'],
          ['Past years', 'either you have ten files, or one confusing one'],
        ]}
      />
      <P>
        If none of these rows apply to you, stick with Excel. Seriously. Changing tools for no reason is
        just extra work.
      </P>

      <H2 id="housio">How Housio handles it</H2>
      <P>
        Housio is the app we’re building around this problem — here’s which of the four pillars it covers
        and how.
      </P>
      <Seznam>
        <Polozka>
          <strong>Everything by flat, not by record type.</strong> Each property has a card with tabs:
          tenants, leases, payments, expenses, energy, insurance, inspections, documents.
          The question “how much did that flat in Michálkovice cost me last year” is answered from one place.
        </Polozka>
        <Polozka>
          <strong>Deadlines show up by themselves.</strong> Expiring leases and overdue or upcoming
          inspections are highlighted in the overview without you having to click on them.
        </Polozka>
        <Polozka>
          <strong>Rent and advances separate from the start.</strong> What’s due comes from the lease, and
          what actually came in is recorded against it. The difference is visible at a glance.
        </Polozka>
        <Polozka>
          <strong>Documents are printed from data you already have.</strong> A rent payment receipt, an
          invoice, the annual service charge statement, a confirmation of receiving
          and returning the <OdkazClanek slug="jistota-kauce">deposit</OdkazClanek> with a breakdown of
          deductions and interest. Nothing is retyped, so a document can’t say anything different from
          the records.
        </Polozka>
        <Polozka>
          <strong>Export to Excel at any time.</strong> The whole portfolio or one property, sheet by sheet.
          For your accountant, for a co-owner, or simply because you want to have your data.
        </Polozka>
        <Polozka>
          <strong>Access for the owner and for the team.</strong> The owner of a flat who entrusted it to
          you can view the occupancy and results themselves — without seeing your other flats.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          The most common scenario that makes people sign up for Housio isn’t “I want a modern app”.
          It’s this: in March they’re sitting over their tax return, with income in the bank, expenses in
          three folders and some invoices in photos on their phone — and they promise themselves: never
          again like this next year.
        </p>
      </Ramecek>

      <H2 id="nedela">What Housio doesn’t do</H2>
      <P>
        This is the part most product copy leaves out, and yet it decides whether the tool makes sense for
        you.
      </P>
      <Seznam>
        <Polozka>
          <strong>It doesn’t match payments from the bank.</strong> We have no bank connection; payments are
          entered. Until we really have one, we won’t promise it.
        </Polozka>
        <Polozka>
          <strong>It doesn’t offer lease templates.</strong> A template that hasn’t been through a lawyer is
          more a risk than a help in court. Housio records leases and works with their numbers; it doesn’t
          replace a lawyer.
        </Polozka>
        <Polozka>
          <strong>It doesn’t manage bookings.</strong> For short-term rentals it records stays and can load
          occupancy from an Airbnb or Booking.com calendar, but it isn’t a booking system.
        </Polozka>
        <Polozka>
          <strong>It doesn’t make decisions for you.</strong> Whether a repair is
          a<OdkazHeslo slug="technicke-zhodnoceni"> technical improvement</OdkazHeslo>, whether to give
          notice and what interest rate to use for the deposit — that stays with you and your adviser.
          Housio gives you the basis.
        </Polozka>
        <Polozka>
          <strong>It isn’t accounting software.</strong> It doesn’t work with VAT and doesn’t do
          double-entry bookkeeping. If you rent out non-residential premises as a VAT payer, you need
          something else.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          One property in Housio is free forever and with no card — enough to find out whether it suits
          you before you move your whole portfolio over. And if it doesn’t, you export everything to
          Excel and leave.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="8 October 2026" zdroje={META.zdroje} />
    </>
  )
}
