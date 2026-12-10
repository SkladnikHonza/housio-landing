import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'jistota-kauce',
  nadpis: 'Rental deposit in Czechia: how much, what to deduct and when to return it',
  perex: 'The security deposit is the most common source of arguments at the end of a lease. How much it may be, how interest is calculated, what counts as normal wear and tear, and how to prove the tenant caused the damage.',
  tema: 'smlouva',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kolik', nadpis: 'How much the deposit may be' },
    { id: 'uroky', nadpis: 'Interest on the deposit' },
    { id: 'zcoho', nadpis: 'What you may deduct' },
    { id: 'opotrebeni', nadpis: 'Normal wear and tear versus damage' },
    { id: 'vraceni', nadpis: 'When and how to return the deposit' },
    { id: 'spor', nadpis: 'When you can’t agree' },
  ],
  faq: [
    {
      otazka: 'How much can the deposit be for a flat lease?',
      odpoved: 'The security deposit together with any contractual penalty must not exceed three times the monthly rent in total. The calculation uses the rent without advance payments for services.',
    },
    {
      otazka: 'Do I have to pay interest on the deposit?',
      odpoved: 'Yes. The tenant is entitled to interest on the deposit from the moment it was provided, at least at the statutory rate. The entitlement arises by law, even if the lease says nothing about it.',
    },
    {
      otazka: 'Can I deduct unpaid rent from the deposit during the lease?',
      odpoved: 'The deposit secures debts and is usually set off when the lease ends. If you use it earlier, agree in the lease that the tenant must top it up — otherwise you’re left without security.',
    },
    {
      otazka: 'By when do I have to return the deposit?',
      odpoved: 'When the lease ends, after setting off whatever the tenant owes you. In practice it pays to agree a specific deadline in the lease — typically within 30 days of the flat being handed back, or by the service charge statement if you’re waiting for the final meter readings.',
    },
    {
      otazka: 'Can I deduct repainting from the deposit?',
      odpoved: 'Only if it goes beyond normal wear and tear — for example after smoking or damage to the walls. Repainting after several years of living there is normal maintenance and can’t be deducted as a flat charge.',
    },
  ],
  zdroje: ['§ 2254 of the Civil Code', 'Government Regulation No. 308/2015 Coll., as amended by Regulation No. 493/2025 Coll.'],
}

export default function JistotaKauce() {
  return (
    <>
      <Perex>
        The security deposit (jistota, colloquially kauce) is the most common source of arguments at the
        end of a lease. The law sets only a few rules around it, but clear ones: a cap, interest, and the
        duty to return what isn’t yours.
      </Perex>

      <Shrnuti>
        <li>Deposit and contractual penalty together: at most three times the monthly rent.</li>
        <li>From the deposit you cover unpaid rent, unpaid services and damage beyond normal wear and tear.</li>
        <li>By law the tenant is entitled to interest from the day the deposit was provided.</li>
        <li>Without a handover report you can’t prove the damage happened during the tenancy.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kolik">How much the deposit may be</H2>
      <P>
        Under <Zakon>§ 2254</Zakon>, the deposit together with any contractual penalty may be at most
        <strong> three times the monthly rent</strong>. It’s the rent that counts, not rent plus advance
        payments for services — a distinction that often gets mixed up in practice.
      </P>
      <Tabulka
        hlavicka={['Rent', 'Advances', 'Maximum deposit + penalty']}
        radky={[
          ['15,000 CZK', '3,500 CZK', '45,000 CZK'],
          ['20,000 CZK', '4,000 CZK', '60,000 CZK'],
          ['28,000 CZK', '5,000 CZK', '84,000 CZK'],
        ]}
      />
      <P>
        The option to agree a contractual penalty returned to the law with an amendment effective from
        1 July 2020 — with exactly this shared cap. So if you take a deposit of the full three months’
        rent, there’s no room left for a contractual penalty.
      </P>

      <H2 id="uroky">Interest on the deposit</H2>
      <P>
        The tenant is entitled to interest on the deposit from the moment it was provided, at least at
        the statutory rate. The entitlement arises by law — it doesn’t have to be in the lease and can’t
        be excluded.
      </P>
      <Ramecek druh="pozor">
        <p>
          Interest is commonly forgotten when the deposit is returned, and tenants these days know how to
          calculate it. It pays to keep the deposit in a separate account and, when returning it, send a
          simple calculation: amount, period, rate, interest.
        </p>
      </Ramecek>

      <H2 id="zcoho">What you may deduct</H2>
      <Seznam>
        <Polozka><strong>unpaid rent</strong> and unpaid advances for services,</Polozka>
        <Polozka><strong>an underpayment from the service charge statement</strong>,</Polozka>
        <Polozka><strong>damage to the flat and furnishings</strong> beyond normal wear and tear,</Polozka>
        <Polozka><strong>the cost of removing belongings</strong> the tenant left in the flat,</Polozka>
        <Polozka><strong>a contractual penalty</strong>, if validly agreed.</Polozka>
      </Seznam>
      <P>
        You must be able to back up every deduction — with an invoice, a photo, a meter reading. A bare
        claim that “the flat was wrecked” won’t stand up in court.
      </P>

      <H2 id="opotrebeni">Normal wear and tear versus damage</H2>
      <Tabulka
        hlavicka={['Normal wear and tear (you bear it)', 'Damage (the tenant bears it)']}
        radky={[
          ['Faded paint after several years', 'Large numbers of wall-plug holes, walls yellowed by smoke'],
          ['Worn floor in a walkway', 'Floor worn through or cut, water stains'],
          ['Worn-out seals, a dripping tap', 'A broken-off tap, a cracked washbasin'],
          ['Natural ageing of the kitchen units', 'Ripped-off cupboard doors, a burnt worktop'],
        ]}
      />
      <P>
        Routine maintenance and minor repairs are the tenant’s responsibility by law — what exactly that
        covers is defined in Government Regulation No. 308/2015 Coll. From 1 January 2026, a minor repair
        is one costing up to 1,500 CZK, and the tenant pays at most 150 CZK per square metre of the flat
        per year. Major repairs and replacements at the end of their service life are your business.
      </P>
      <P>
        Without a <OdkazClanek slug="predavaci-protokol">handover report</OdkazClanek> with photos, you
        can’t prove what state the flat was in at the start — and then you can deduct almost nothing.
      </P>

      <H2 id="vraceni">When and how to return the deposit</H2>
      <Seznam cislovany>
        <Polozka><strong>Take the flat back with a written report</strong> and record the meter readings.</Polozka>
        <Polozka><strong>Add up the debts</strong> — rent, advances, statement underpayment, documented damage.</Polozka>
        <Polozka><strong>Calculate the interest</strong> on the deposit for the time you held it.</Polozka>
        <Polozka><strong>Send a written deposit settlement</strong> — what there was, what was deducted and why, how much is being returned.</Polozka>
        <Polozka><strong>Send the rest to their account</strong> within the deadline in your lease.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Deposit 50,000 CZK. The tenant owes the last month’s rent of 20,000 CZK and an underpayment
          from the statement of 3,400 CZK. The broken washbasin cost 4,200 CZK according to the invoice.
          Interest for three years comes to 2,100 CZK according to the calculation.
        </p>
        <p>
          You return 50,000 − 20,000 − 3,400 − 4,200 + 2,100 = <strong>24,500 CZK</strong>,
          and attach the invoice and the statement.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          If you’re waiting for the final service charge statement, don’t hold on to the whole deposit.
          It’s reasonable to return the part that clearly won’t be needed and settle the rest after the
          statement — and to have this procedure described in the lease.
        </p>
      </Ramecek>

      <H2 id="spor">When you can’t agree</H2>
      <P>
        The tenant can recover a withheld deposit like any other claim. The evidence situation in such a
        dispute is simple: whoever has the paperwork wins. The move-in report, the move-out report,
        photos, invoices and a delivered deposit settlement.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio the lease records the amount of the deposit and the date you received it, so you
          don’t have to dig through old emails when the lease ends. Together with the overview of
          payments actually received, you can put the deposit settlement together in a few minutes.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          Don’t want to calculate it by hand? Use the <OdkazKalkulacka slug="urok-z-kauce">deposit interest calculator</OdkazKalkulacka> —
          it calculates right in your browser and nothing is sent anywhere.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 December 2026" zdroje={META.zdroje} />
    </>
  )
}
