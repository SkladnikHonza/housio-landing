import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'predavaci-protokol',
  nadpis: 'Flat handover report in Czechia: what to write so you never need it',
  perex: 'An optional document that decides disputes over the deposit. What to record, how to take photos, why meter readings matter more than describing the walls, and what the report looks like when the flat is handed back.',
  tema: 'smlouva',
  datum: '2026-10-01',
  minut: 7,
  sekce: [
    { id: 'proc', nadpis: 'Why bother when it isn’t mandatory' },
    { id: 'co', nadpis: 'What belongs in the report' },
    { id: 'meridla', nadpis: 'Meters: the most important line in the report' },
    { id: 'fotky', nadpis: 'How to take photos that actually help' },
    { id: 'konec', nadpis: 'The report when the flat is handed back' },
    { id: 'chyby', nadpis: 'What to avoid' },
  ],
  faq: [
    {
      otazka: 'Is a handover report mandatory?',
      odpoved: 'No, the law doesn’t require it. In practice, though, it decides disputes over the deposit and the service charge statement — without it you can’t prove what state the flat was in at the start or what the meter readings were.',
    },
    {
      otazka: 'What if the tenant refuses to sign the report?',
      odpoved: 'Without a signature the report carries less weight, but not zero — take dated photos and bring a witness. A refusal to sign is in itself a signal that you don’t have to go ahead with the lease.',
    },
    {
      otazka: 'Does the report have to be part of the lease?',
      odpoved: 'It doesn’t, but it’s practical. As an annex to the lease it’s clear what it relates to, and the tenant signs it together with the lease.',
    },
    {
      otazka: 'How long should I keep the report and photos?',
      odpoved: 'At least until the deposit and the final statement have been settled after the lease ends, preferably longer. Damage disputes can come up later, and a digital archive costs nothing.',
    },
  ],
  zdroje: ['practice under § 2235 et seq. of the Civil Code'],
}

export default function PredavaciProtokol() {
  return (
    <>
      <Perex>
        The handover report (předávací protokol) is an optional piece of paper that decides most
        disputes over the deposit. When you have one, you almost never need it — because there’s
        nothing to argue about. When you don’t, you pay.
      </Perex>

      <Shrnuti>
        <li>Without a report you can’t prove the damage happened during the tenancy, so you can’t deduct it from the deposit.</li>
        <li>Meter readings matter more than describing the walls — without them the first statement is a guess.</li>
        <li>Take dated photos, both the whole room and details, and attach them to the report.</li>
        <li>Do the same report when the flat is handed back.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="proc">Why bother when it isn’t mandatory</H2>
      <P>
        At the end of a lease two questions come up: how much water and heating the tenant used, and
        what they broke. The report from day one answers both. Without it, it’s your word against
        theirs — and since the burden of proof lies with whoever wants to deduct something from the
        deposit, you lose.
      </P>
      <P>
        It’s fifteen minutes of work at the handover. It isn’t a formality for lawyers; it’s the
        document the money is calculated from.
      </P>

      <H2 id="co">What belongs in the report</H2>
      <Seznam>
        <Polozka><strong>Date and time of the handover</strong> and who was present.</Polozka>
        <Polozka><strong>Identification of the flat</strong> and of the lease the report relates to.</Polozka>
        <Polozka><strong>Readings of all meters</strong>, including serial numbers.</Polozka>
        <Polozka><strong>Number of keys handed over</strong> for the flat, building, mailbox, cellar and any key fobs.</Polozka>
        <Polozka><strong>Inventory of furnishings</strong> — appliances including model, furniture, lighting.</Polozka>
        <Polozka><strong>Condition of each room</strong>, briefly and specifically, including existing defects.</Polozka>
        <Polozka><strong>Cleanliness and decoration</strong> — when the flat was last painted, condition of the floors.</Polozka>
        <Polozka><strong>Signatures of both parties</strong> and a note that the photos form an annex.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Existing defects belong in the report too. When you write “cracked tile in the bathroom”,
          you protect both yourself and the tenant — and you won’t be fighting over it at the end of
          the lease.
        </p>
      </Ramecek>

      <H2 id="meridla">Meters: the most important line in the report</H2>
      <Tabulka
        hlavicka={['Meter', 'What to record', 'Why']}
        radky={[
          ['Cold water', 'reading in m³ + serial number', 'splitting water and sewage charges'],
          ['Hot water', 'reading in m³ + serial number', 'hot water is split separately'],
          ['Electricity', 'reading + meter number + EAN', 'transferring the supply point'],
          ['Gas', 'reading + meter number + EIC', 'transferring the supply point'],
          ['Heat / heat cost allocators', 'readings on the allocators', 'proportional split of heating costs'],
        ]}
      />
      <P>
        If the supply point is registered directly in the tenant’s name, arrange the transfer with the
        supplier on the same day as the handover — otherwise you’ll get a bill for energy someone else
        used.
      </P>

      <H2 id="fotky">How to take photos that actually help</H2>
      <Seznam>
        <Polozka><strong>Each room from a corner</strong>, so the whole space is visible.</Polozka>
        <Polozka><strong>A close-up of every recorded defect</strong> — plus one shot from further back so it’s clear where it is.</Polozka>
        <Polozka><strong>Meter displays</strong>, so both the reading and the serial number are legible.</Polozka>
        <Polozka><strong>Appliances, including their rating plates.</strong></Polozka>
        <Polozka><strong>No filters, no editing</strong> — originals with the date they were taken.</Polozka>
      </Seznam>
      <P>
        Store the photos somewhere you’ll find them even three years from now. Phones get lost, emails
        get deleted.
      </P>

      <H2 id="konec">The report when the flat is handed back</H2>
      <P>
        Same procedure, just in reverse. Take the flat back in person and in writing, record the meter
        readings and the condition of the flat, collect all the keys, and note what needs repairing or
        charging.
      </P>
      <Seznam cislovany>
        <Polozka>Walk through the flat using the move-in report, item by item.</Polozka>
        <Polozka>Photograph the same spots as at the start.</Polozka>
        <Polozka>Record the final meter readings and report them to the suppliers.</Polozka>
        <Polozka>List anything beyond normal wear and tear and have the tenant sign it.</Polozka>
        <Polozka>State in the report when and how you will settle the <OdkazClanek slug="jistota-kauce">deposit</OdkazClanek>.</Polozka>
      </Seznam>

      <H2 id="chyby">What to avoid</H2>
      <Seznam>
        <Polozka><strong>Vague wording.</strong> “The flat is in good condition” proves nothing.</Polozka>
        <Polozka><strong>Missing meter serial numbers.</strong> Without them you can’t tell whether a meter was replaced.</Polozka>
        <Polozka><strong>An unsigned report.</strong> An unsigned paper carries half the weight in court.</Polozka>
        <Polozka><strong>Undated photos.</strong> Someone can always claim they were taken later.</Polozka>
        <Polozka><strong>A single copy.</strong> You both sign it, you both take one home.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          In Housio you upload the report and photos to the specific property, so you’re not digging
          through emails from two years ago. Meter readings are entered as readings that the
          <OdkazClanek slug="vyuctovani-sluzeb"> service charge statement</OdkazClanek> is then calculated
          from — and it all comes out in one export when you need to prove something.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 October 2026" zdroje={META.zdroje} />
    </>
  )
}
