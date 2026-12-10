import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'povinne-revize',
  nadpis: 'Mandatory inspections in a rented flat in Czechia: electrics, gas, chimney',
  perex: 'Which inspections must take place, how often, who pays for them, and what happens if the paperwork is missing and damage occurs. With intervals and what to put in the lease.',
  tema: 'provoz',
  datum: '2026-10-05',
  upraveno: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co', nadpis: 'What actually gets inspected in a flat' },
    { id: 'lhuty', nadpis: 'The intervals you need to know' },
    { id: 'kdo', nadpis: 'Who arranges the inspection and who pays' },
    { id: 'smlouva', nadpis: 'What to put about inspections in the lease' },
    { id: 'skoda', nadpis: 'What happens if the paperwork is missing and damage occurs' },
    { id: 'evidence', nadpis: 'How to keep track so nothing lapses' },
  ],
  faq: [
    {
      otazka: 'Does a rented flat need an electrical inspection?',
      odpoved: 'A periodic inspection of the electrical installation in flats is usually carried out once every five years. The owner is responsible; for the building’s shared wiring the owners’ association (SVJ) arranges it, for the wiring inside the flat the unit owner does.',
    },
    {
      otazka: 'How often is gas checked?',
      odpoved: 'For the gas distribution pipework and gas appliances there is a check once a year and an operational inspection once every three years. This also applies to a flat you rent out.',
    },
    {
      otazka: 'Can the tenant pay for the inspection?',
      odpoved: 'The cost of inspecting equipment that is part of the flat is usually borne by the owner — it isn’t a minor repair or routine maintenance. Shifting the cost to the tenant in the lease is possible only within the limits of the law, and for inspections it tends to be disputed.',
    },
    {
      otazka: 'What if the tenant won’t let me into the flat for an inspection?',
      odpoved: 'The tenant must allow an inspection of the flat and access to equipment if the landlord notifies them in advance within a reasonable time. Repeated refusal is a breach of the tenant’s obligations.',
    },
    {
      otazka: 'How long should I keep inspection reports?',
      odpoved: 'At least until the next inspection, but in practice longer — when damage occurs, you may need to prove things several years back. A digital archive costs nothing, and paper gets lost.',
    },
  ],
  zdroje: ['Government Regulations No. 190/2022 Coll. and No. 191/2022 Coll.', 'Government Regulation No. 34/2016 Coll.'],
}

export default function PovinneRevize() {
  return (
    <>
      <Perex>
        Inspections (revize) are a quiet obligation. Nobody cares about them until something happens —
        and the moment a socket burns out or gas leaks, the inspection report is the first piece of paper
        both the insurer and the fire brigade want to see. This guide covers what gets inspected, how
        often and who pays.
      </Perex>

      <Shrnuti>
        <li>Electrics usually once every five years; gas: a check every year and an inspection once every three years.</li>
        <li>The owner is responsible, even when the tenant uses the equipment.</li>
        <li>The tenant must allow access if you notify them in advance within a reasonable time.</li>
        <li>Without an inspection report it’s hard to prove after damage that the equipment was in order.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">What actually gets inspected in a flat</H2>
      <P>
        The term <OdkazHeslo slug="revize">inspection (revize)</OdkazHeslo> covers several different
        checks, each with its own regulations and deadlines. In a typical flat it’s mainly these:
      </P>
      <Seznam>
        <Polozka><strong>Electrical installation</strong> — wiring in the flat, sockets, circuit breakers, and an electric cooker or water heater if there is one.</Polozka>
        <Polozka><strong>Gas equipment</strong> — the gas distribution pipework and appliances: boiler, gas water heater, gas cooker.</Polozka>
        <Polozka><strong>Flue system</strong> — the chimney or flue pipe for every appliance that discharges combustion gases.</Polozka>
        <Polozka><strong>Lightning protection</strong> and the <strong>lift</strong> — these are matters for the building, i.e. the owners’ association.</Polozka>
      </Seznam>
      <P>
        The boundary between the “flat” and the “building” is what causes the most confusion in practice.
        The building’s shared wiring and equipment are looked after by the
        <OdkazHeslo slug="svj"> owners’ association (společenství vlastníků)</OdkazHeslo>; whatever is inside
        the flat is up to the unit owner — that is, you.
      </P>

      <H2 id="lhuty">The intervals you need to know</H2>
      <Tabulka
        hlavicka={['Equipment', 'How often', 'Who usually handles it']}
        radky={[
          ['Electrical installation in the flat', 'inspection once every 5 years', 'unit owner'],
          ['Gas appliances and pipework', 'check once a year, inspection once every 3 years', 'unit owner'],
          ['Flue system', 'check usually once a year', 'unit owner'],
          ['Lightning protection', 'depending on the type of building, usually 2 to 4 years', 'owners’ association'],
          ['Lift', 'regularly according to the standard', 'owners’ association'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Deadlines vary by type of equipment, fuel and age of the building, and the regulations have
          changed in recent years. The figures in the table are typical for an ordinary flat — for a
          specific piece of equipment, the authority is the inspection technician and the regulation that
          applies to it, not this table.
        </p>
      </Ramecek>

      <H2 id="kdo">Who arranges the inspection and who pays</H2>
      <P>
        The owner is responsible for the condition of the equipment, even if someone else uses it every
        day. The tenant must report a defect and allow it to be fixed; they don’t have to find an
        inspection technician.
      </P>
      <P>
        The cost of an inspection isn’t a minor repair or routine maintenance — those are paid by the
        tenant under Government Regulation No. 308/2015 Coll. (from 1 January 2026 with limits of 1,500 CZK per repair and 150 CZK per m² per year). An inspection goes beyond them, so the owner pays. The exception is usually
        equipment the tenant brought into the flat themselves.
      </P>
      <Ramecek druh="priklad">
        <p>
          The gas boiler in the flat is yours: you pay for the annual check and the three-yearly
          inspection. The tenant brought their own gas grill for the balcony — that’s their business and
          your responsibility doesn’t extend to it.
        </p>
      </Ramecek>

      <H2 id="smlouva">What to put about inspections in the lease</H2>
      <P>
        It doesn’t have to be a half-page paragraph. Three sentences are enough to prevent arguments:
      </P>
      <Ramecek druh="vzor">
        <p>
          “The landlord shall arrange, at its own expense, regular inspections and checks of the technical
          equipment that forms part of the flat. The tenant undertakes to allow access to the flat for the
          purpose of an inspection, check or meter reading, provided they are notified at least five days in
          advance. The tenant shall notify the landlord without undue delay of any defect in the flat’s
          technical equipment.”
        </p>
      </Ramecek>
      <P>
        Access to the flat is the most common reason an inspection falls through. The law requires the
        tenant to allow an inspection and access to equipment if you notify them in advance within a
        reasonable time — but a specific deadline in the lease saves you an argument over what is
        reasonable.
      </P>

      <H2 id="skoda">What happens if the paperwork is missing and damage occurs</H2>
      <Seznam>
        <Polozka>
          <strong>The insurer</strong> may reduce or refuse the payout if it is shown that the damage is
          connected to a neglected obligation. It will want to see the inspection report.
        </Polozka>
        <Polozka>
          <strong>Liability for harm</strong> to the health or property of third parties falls on the owner
          of the equipment. With a fire or carbon monoxide poisoning, that can be very expensive.
        </Polozka>
        <Polozka>
          <strong>Proving anything</strong> without an inspection report is almost hopeless. A valid
          inspection, on the other hand, shows you met your obligation.
        </Polozka>
      </Seznam>
      <P>
        Insurance for a rented flat has its own pitfalls too — I write about them in the glossary entry
        on <OdkazHeslo slug="pojisteni-nemovitosti">insuring a rented property</OdkazHeslo>.
      </P>

      <H2 id="evidence">How to keep track so nothing lapses</H2>
      <P>
        Inspections have one unpleasant trait: they only remind you of themselves by lapsing. With one
        flat you can still keep it in your head; with five, you can’t.
      </P>
      <Seznam cislovany>
        <Polozka>For each piece of equipment, note the date of the last inspection and the interval.</Polozka>
        <Polozka>Work out the date of the next one and set a reminder at least two months ahead — technicians tend to be booked up.</Polozka>
        <Polozka>Store the inspection report digitally with that specific property, not in your email.</Polozka>
        <Polozka>When tenants change, check whether any inspection will lapse during the new lease.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio has an Inspections tab for each property: type, date carried out, valid until and
          interval. Anything nearing expiry triggers an advance reminder, and anything already lapsed shows
          in red. You upload the inspection report to the same place, so you’re not searching old emails
          when damage occurs.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 December 2026" zdroje={META.zdroje} />
    </>
  )
}
