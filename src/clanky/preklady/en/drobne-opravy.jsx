import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'drobne-opravy',
  nadpis: 'Minor repairs in Czech rentals from 2026: new limits and what the tenant pays',
  perex: 'Since January 2026, the tenant pays for minor repairs up to 1,500 CZK and, per year, at most 150 CZK per square metre of the flat. What counts as a minor repair, how to keep track of the annual cap and when you pay instead.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'zmena', nadpis: 'What changed on 1 January 2026' },
    { id: 'udrzba', nadpis: 'Routine maintenance: always the tenant' },
    { id: 'vycet', nadpis: 'Minor repairs by list' },
    { id: 'castka', nadpis: 'Minor repairs by amount' },
    { id: 'strop', nadpis: 'The annual cap and how to calculate it' },
    { id: 'smlouva', nadpis: 'What to do about it in the lease' },
    { id: 'pronajimatel', nadpis: 'What stays with you' },
  ],
  faq: [
    {
      otazka: 'What is the limit for a minor repair from 2026?',
      odpoved: 'A repair not expressly listed in the regulation is minor if its cost doesn’t exceed 1,500 CZK. Until 2025 it was 1,000 CZK. Related repairs of the same item that follow one another in time are added together.',
    },
    {
      otazka: 'What is the annual limit for minor repairs per flat?',
      odpoved: 'At most 150 CZK per square metre of floor area per calendar year, previously 100 CZK. For a 60 m² flat, that’s 9,000 CZK a year. Anything above the cap is no longer a minor repair and the landlord pays for it.',
    },
    {
      otazka: 'Does the tenant also pay the repairer’s travel costs?',
      odpoved: 'Yes. Travel costs don’t count towards the limit and the tenant pays them on top. From 2026, the regulation states this expressly for the annual cap as well.',
    },
    {
      otazka: 'Do the new limits also apply to leases signed before 2026?',
      odpoved: 'If the lease refers to the government regulation, the new limits apply automatically. If it states a fixed amount, such as “minor repairs up to 1,000 CZK”, it’s disputed whether that amount continues to apply. The amendment has no transitional provisions, so it pays to clarify this with an amendment to the lease.',
    },
    {
      otazka: 'Who pays for repairing a radiator or heating pipes?',
      odpoved: 'The landlord. The regulation expressly excludes repairs of radiators and central heating pipes from minor repairs, so the tenant doesn’t pay for them, whatever the amount.',
    },
  ],
  zdroje: [
    '§ 2257 of the Civil Code',
    'Government Regulation No. 308/2015 Coll., as amended by Regulation No. 493/2025 Coll. (effective from 1 January 2026)',
  ],
}

export default function DrobneOpravy() {
  return (
    <>
      <Perex>
        The tap is dripping, a socket doesn’t work, a door handle has broken. Who pays? In a flat rental, that isn’t settled
        by a chat over coffee but by a government regulation — and on 1 January 2026 it changed for the first time in ten years.
        The limits went up by half, and anyone whose lease states the old amounts should pay attention.
      </Perex>

      <Shrnuti>
        <li>From 2026, a minor repair (drobná oprava) is any repair up to 1,500 CZK, plus listed repairs regardless of price.</li>
        <li>Per year, the tenant pays for minor repairs up to at most 150 CZK per m² of the flat. Anything above that, you pay.</li>
        <li>The tenant pays the repairer’s travel on top, and it doesn’t count towards the limit.</li>
        <li>In the lease, refer to the regulation as amended, not to a fixed amount.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="zmena">What changed on 1 January 2026</H2>
      <Tabulka
        hlavicka={['', 'Until the end of 2025', 'From 1 January 2026']}
        radky={[
          ['Limit for a single repair', '1,000 CZK', '1,500 CZK'],
          ['Annual cap per flat', '100 CZK/m²', '150 CZK/m²'],
          ['50 m² flat — annual cap', '5,000 CZK', '7,500 CZK'],
          ['Repairer’s travel', 'tenant, outside the limit', 'tenant, outside the limit (now expressly for the cap too)'],
        ]}
      />
      <P>
        The amendment is No. 493/2025 Coll. and amends the original Regulation No. 308/2015 Coll. The list of minor repairs
        stayed the same. Only the amounts and a few wordings changed. The amendment has no transitional provisions,
        so the new limits apply from January to all repairs.
      </P>

      <H2 id="udrzba">Routine maintenance: always the tenant</H2>
      <P>
        Before you get to repairs, remember that the tenant always pays for routine maintenance, with no limit.
        This includes painting, plaster repairs, wallpapering, cleaning floors and tiles, unblocking
        drains up to the vertical risers, checking the smoke detector including replacing its battery,
        and regular cleaning of the cooker, extractor hood or boiler.
      </P>
      <Ramecek druh="priklad">
        <p>
          A tenant moves out after four years and the walls are dingy. Painting is routine maintenance,
          but paintwork that has dulled over the years is also <OdkazHeslo slug="bezne-opotrebeni">normal
          wear and tear</OdkazHeslo>, which you can’t deduct from the deposit. You can only deduct damage beyond
          normal use: holes from dozens of wall plugs, scribbles, mould from neglected ventilation.
        </p>
      </Ramecek>

      <H2 id="vycet">Minor repairs by list</H2>
      <P>
        The tenant pays for these repairs <strong>regardless of what they cost</strong>. They must, however,
        fit within the annual cap. The list is in § 4 of the regulation; in short:
      </P>
      <Seznam>
        <Polozka><strong>Floors:</strong> repairs of top layers and floor coverings, replacing thresholds and skirting.</Polozka>
        <Polozka><strong>Doors and windows:</strong> individual parts, fittings, handles, locks including electronic opening, roller blinds and venetian blinds inside the flat.</Polozka>
        <Polozka><strong>Electrics:</strong> switches, sockets, circuit breakers, doorbells, intercoms, data and TV sockets, bulbs and light sources.</Polozka>
        <Polozka><strong>Water and gas:</strong> shut-off valves and fittings (except the flat’s main shut-off), siphons, grease traps.</Polozka>
        <Polozka><strong>Meters:</strong> repairs and verification of the flat’s water meters and heat meters, smoke detectors and thermostats.</Polozka>
        <Polozka><strong>Kitchen and bathroom:</strong> taps, showers, water heaters, washbasins, baths, sinks, toilet flushes, cookers, ovens, extractor hoods, kitchen units and built-in wardrobes.</Polozka>
        <Polozka><strong>Heating in the flat:</strong> stoves, flat boilers, flue pipes, control fittings and thermostats of the flat’s own heating.</Polozka>
        <Polozka><strong>Small components</strong> of all items in the last two points.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Radiators and central heating pipes are not minor repairs</strong>, even when
          they cost a few hundred crowns. They are always paid for by the landlord, or by the owners’ association (SVJ).
        </p>
      </Ramecek>

      <H2 id="castka">Minor repairs by amount</H2>
      <P>
        Everything not on the list is a minor repair if the cost doesn’t exceed 1,500 CZK.
        Watch out for two rules:
      </P>
      <Seznam>
        <Polozka>
          <strong>Related repairs are added together.</strong> When the same item is repaired several times in a row
          and the repairs are related, their total decides. So you can’t split a 2,400 CZK repair
          into two invoices of 1,200 CZK.
        </Polozka>
        <Polozka>
          <strong>Travel doesn’t count.</strong> A repair for 1,400 CZK plus 500 CZK for the call-out is still
          a minor repair. The tenant pays the call-out on top.
        </Polozka>
      </Seznam>
      <H3>Example</H3>
      <Ramecek druh="priklad">
        <p>
          The dishwasher in a 55 m² flat stops pumping. A dishwasher isn’t on the § 4 list, so the amount decides.
          Replacing the pump costs 1,300 CZK and the call-out 450 CZK. It’s a minor repair and the tenant pays
          1,750 CZK. If the repair cost 1,900 CZK, you’d pay all of it. It isn’t split into 1,500 CZK for
          the tenant and the rest for you.
        </p>
      </Ramecek>

      <H2 id="strop">The annual cap and how to calculate it</H2>
      <P>
        The total of all minor repairs in a calendar year must not exceed 150 CZK per square metre
        of floor area. Anything above the cap is no longer a minor repair and the landlord pays for it.
      </P>
      <Zakon>
        The floor area includes the flat and spaces used only by the tenant, such as a cellar.
        Cellars that are not rooms, and balconies, loggias and terraces count only at half.
      </Zakon>
      <Tabulka
        hlavicka={['Flat', 'Countable area', 'Annual cap 2026']}
        radky={[
          ['Studio (1+kk), 30 m²', '30 m²', '4,500 CZK'],
          ['2+1, 55 m² + 6 m² balcony', '58 m²', '8,700 CZK'],
          ['3+1, 75 m² + 4 m² cellar (not a room)', '77 m²', '11,550 CZK'],
        ]}
      />
      <P>
        In practice the cap is rarely exceeded. But when the tenant reports the third repair of the year, it pays
        to have at hand how much they’ve already paid this year. Otherwise you’ll end up in a dispute where neither of you has the numbers.
      </P>

      <H2 id="smlouva">What to do about it in the lease</H2>
      <Seznam>
        <Polozka>
          <strong>Refer to the regulation “as amended”.</strong> The limits will then shift automatically
          with each amendment and you don’t need to change the lease.
        </Polozka>
        <Polozka>
          <strong>A fixed amount in an old lease is a risk.</strong> If it says “minor repairs
          up to 1,000 CZK”, it’s disputed whether that amount still applies. The amendment doesn’t address it. It’s safer to use
          an<OdkazClanek slug="dodatek-ke-smlouve"> amendment to the lease</OdkazClanek> referring to the regulation.
        </Polozka>
        <Polozka>
          <strong>You can’t shift more onto the tenant than the law allows.</strong> A clause that the tenant
          pays for all repairs up to 5,000 CZK is to their detriment and won’t apply.
        </Polozka>
        <Polozka>
          <strong>Agree how repairs are reported.</strong> The tenant must report a defect without
          undue delay. The lease can say where and how, for example by email with a photo.
        </Polozka>
      </Seznam>
      <P>
        A complete list of what belongs in the lease is in the article
        on the <OdkazClanek slug="najemni-smlouva">lease agreement</OdkazClanek>.
      </P>

      <H2 id="pronajimatel">What stays with you</H2>
      <Seznam>
        <Polozka>repairs over 1,500 CZK that aren’t on the list,</Polozka>
        <Polozka>everything above the annual cap,</Polozka>
        <Polozka>radiators and central heating pipes,</Polozka>
        <Polozka>replacing items at the end of their life, such as an old water heater or fridge,</Polozka>
        <Polozka>
          <OdkazClanek slug="povinne-revize">mandatory inspections</OdkazClanek> of gas, electrics
          and flues.
        </Polozka>
      </Seznam>
      <P>
        Repairs you pay for are a tax-deductible expense for a rental if you claim actual
        expenses. So keep the invoices. More in the article
        on <OdkazClanek slug="dane-z-pronajmu">tax on rental income</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio you record expenses for each flat, including repairs with the invoice. At the end of the year you can see
          what was on you and what was on the tenant, and the documents for your tax return come out in a single export.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 December 2026" zdroje={META.zdroje} />
    </>
  )
}
