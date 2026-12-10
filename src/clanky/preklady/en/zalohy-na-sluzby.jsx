import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zalohy-na-sluzby',
  nadpis: 'Service charge advances in Czechia in 2027: how to set and change them',
  perex: 'The regulated component of electricity and gas will get slightly more expensive from January 2027, and the statement for 2026 will show whether the advances were enough. When you may change advances without the tenant’s signature, how to calculate the new advance and how to announce the change so it’s valid.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'energie', nadpis: 'What energy prices are doing in 2027' },
    { id: 'kdo-plati', nadpis: 'Electricity and gas: on the tenant, or through you' },
    { id: 'zakon', nadpis: 'When you may change the advances' },
    { id: 'vypocet', nadpis: 'How to calculate the new advance' },
    { id: 'oznameni', nadpis: 'The notice and the rent record sheet' },
    { id: 'komunikace', nadpis: 'How to put it to the tenant' },
  ],
  faq: [
    {
      otazka: 'Can I raise the service charge advances without the tenant’s consent?',
      odpoved: 'Yes. Under § 4(4) of Act No. 67/2013 Coll., the service provider may change the monthly advance to an extent corresponding to the change in the price of the service or for other justified reasons, for example a change in the scope of the service. You must notify the tenant of the change in writing and give proper reasons.',
    },
    {
      otazka: 'From when does the new advance apply?',
      odpoved: 'At the earliest from the first day of the month following delivery of the written notice. If the tenant receives the notice on 20 January, the new advance can apply from 1 February at the earliest. You can’t raise the advance retroactively.',
    },
    {
      otazka: 'What if I don’t give reasons for changing the advances?',
      odpoved: 'Then the increase doesn’t take effect — the law says so explicitly. The tenant keeps paying the original advance. So write the reasons specifically: how much the supplier raised prices or what the statement showed, ideally with figures.',
    },
    {
      otazka: 'Do I have to change the advances because the regulated energy component goes up from January 2027?',
      odpoved: 'You don’t have to. The regulated component of electricity rises by 2.8% on average and of gas by 3.6%, but the total price is also affected by the supplier’s price list. If the advances for 2026 were only just enough, it makes sense to adjust them. If there was an overpayment, it’s often fine to leave them as they are.',
    },
    {
      otazka: 'Can I lower the advances too?',
      odpoved: 'Yes, and when the statement shows a large overpayment, it’s fair to the tenant. Advances should match the expected costs; they shouldn’t be forced savings. Announce a reduction the same way as an increase, in writing and with a reason.',
    },
  ],
  zdroje: [
    'Act No. 67/2013 Coll., § 3, § 4, § 7, § 8 and § 12',
    'Energy Regulatory Office (Energetický regulační úřad), price decisions for 2027 (press release of December 2026)',
  ],
}

export default function ZalohyNaSluzby() {
  return (
    <>
      <Perex>
        Advance payments for services (zálohy na služby) are the least fun part of renting. Nobody thinks
        about them until the statement arrives in spring with an underpayment the tenant has no money to
        cover. Yet the turn of the year is the ideal time to sort them out: energy has new prices, you have
        the figures for the whole year in hand, and the law lets you adjust the advances even without the
        tenant’s signature. You just have to do it correctly.
      </Perex>

      <Shrnuti>
        <li>The regulated component of electricity rises by 2.8% on average from January 2027, and of gas by 3.6%. The renewable energy (POZE) levy stays at zero.</li>
        <li>You can change the advances unilaterally, but only with a written notice that gives reasons.</li>
        <li>The new advance applies at the earliest from the first day of the month after the notice is delivered. Never retroactively.</li>
        <li>Calculate the new advance service by service, from actual costs and known price increases.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="energie">What energy prices are doing in 2027</H2>
      <P>
        The price of electricity and gas has two parts. The <strong>regulated component</strong> (distribution,
        system services and other charges) is set by the Energy Regulatory Office (Energetický regulační
        úřad), and everyone pays it the same according to distribution area and tariff. The <strong>commercial
        component</strong> (the electricity itself, the gas commodity) follows the supplier’s price list or
        contract.
      </P>
      <Tabulka
        hlavicka={['', 'What happens from 1 January 2027']}
        radky={[
          ['Electricity, regulated component for households', '+2.8% year on year on average'],
          ['Gas, regulated component for households', '+3.6% year on year on average'],
          ['POZE levy (renewable energy sources)', 'stays at zero; the state keeps paying the support from the budget'],
          ['Commercial component', 'depends on the supplier; with a fixed price, unchanged until it ends'],
        ]}
      />
      <P>
        For most flats this means a slight increase, no big jump. But the regulated component is only part
        of the bill. If your or your tenant’s fixed-price contract ends in 2027, the total price can move
        by more than a few percent in either direction. Likewise, district heating and water and sewage
        charges have their own price lists, which change depending on the supplier and the municipality.
        That’s why it makes no sense to raise all advances across the board by “inflation”. Look at what
        exactly you pay for in your flat, and to whom.
      </P>

      <H2 id="kdo-plati">Electricity and gas: on the tenant, or through you</H2>
      <P>
        It depends on whose name the <OdkazHeslo slug="odberne-misto">supply point (odběrné místo)</OdkazHeslo> is in.
      </P>
      <H3>Supply point transferred to the tenant</H3>
      <P>
        The tenant has their own contract with the supplier, pays the advances directly and the supplier
        adjusts them itself. You have nothing to do with it. Electricity and gas then don’t belong in your
        advances or your statement. It’s the simplest option and we recommend it for long-term leases.
        Just write down the meter readings in the{' '}
        <OdkazClanek slug="predavaci-protokol">handover report</OdkazClanek> when handing over the flat.
      </P>
      <H3>The supply contract stays with you</H3>
      <P>
        You pay the advances to the supplier and collect them from the tenant. Act No. 67/2013 Coll. doesn’t
        explicitly name electricity in its list of services in <Zakon>§ 3</Zakon>, but the list is only
        illustrative (“in particular”). If you pass on electricity or gas, list it in the lease as a service
        with a separate advance and settle it at the end of the year just like water or heating. Pass on
        the actual costs to the tenant according to the invoices, with no mark-up.
      </P>
      <Ramecek druh="pozor">
        <p>
          If the energy contracts are in your name and the supplier raises your advances from January, it
          doesn’t pass on to the tenant by itself. You must announce the new advance to them using the
          procedure below. Otherwise you pay the difference all year and only balance it in the statement,
          i.e. in spring 2028 at the earliest.
        </p>
      </Ramecek>

      <H2 id="zakon">When you may change the advances</H2>
      <P>
        The rules are in <Zakon>§ 4 of Act No. 67/2013 Coll.</Zakon> You and the tenant first agree the
        amount of the advances in the lease. If you don’t agree, you set them as a monthly share of the
        expected annual costs based on the past year, the last billing period, or the expected prices for
        the current year.
      </P>
      <P>
        During the year you may then change the monthly advance:
      </P>
      <Seznam>
        <Polozka>
          <strong>to an extent corresponding to the change in the price of the service</strong>, for example
          when the heating plant or waterworks raises prices or when the owners’ association (SVJ) raises
          your heating advances,
        </Polozka>
        <Polozka>
          <strong>for other justified reasons</strong>; the law gives a change in the scope or quality of
          the service as an example.
        </Polozka>
      </Seznam>
      <P>
        A common reason in practice is a change in the number of people in the flat, by which some services
        are allocated. Under <Zakon>§ 12</Zakon> the tenant must notify you of it in writing and without
        undue delay. The same goes for higher consumption shown by the statement. The law doesn’t name it
        explicitly, so always back it up with figures in the notice.
      </P>
      <P>
        Two sentences from <Zakon>§ 4(4)</Zakon> are key in practice: the changed advance can be
        required <strong>at the earliest from the first day of the month following delivery of the written
        notice</strong>. And if the change isn’t properly justified in the notice, <strong>the increase
        doesn’t take effect</strong>.
      </P>
      <P>
        Three practical rules follow from this. The notice must be <strong>in writing</strong>, it must
        be <strong>delivered</strong> (what counts is the day the tenant received it, not when you sent it)
        and it must have a <strong>specific reason</strong>. You don’t need the tenant’s consent. But you
        can’t raise the advance just to be on the safe side, or use it as a hidden rent increase. Rent has
        its <OdkazClanek slug="zvyseni-najmu">own rules</OdkazClanek>.
      </P>

      <H2 id="vypocet">How to calculate the new advance</H2>
      <P>
        The best basis is a fresh <OdkazClanek slug="vyuctovani-sluzeb">service charge
        statement</OdkazClanek> for 2026. If the billing period is the calendar year, you must deliver it to
        the tenant by 30 April 2027.
        The procedure:
      </P>
      <Seznam cislovany>
        <Polozka>Take the actual costs for the year <strong>service by service</strong>, not as one amount.</Polozka>
        <Polozka>Divide them by twelve, or by the number of months the tenant lived in the flat.</Polozka>
        <Polozka>Add the price increases you already know about: a new price list, new advances from the association, the end of a fixed price.</Polozka>
        <Polozka>Round up sensibly, for example to the nearest fifty crowns.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          A 2+1 flat in town; heating and water go through the owners’ association, and the tenant has the
          electricity in their own name. Advances so far 2,500 CZK a month (heating 1,400, water 700, lift and cleaning 250, waste 150), i.e. 30,000 CZK a year. The statement for 2026 showed
          costs of 32,800 CZK and an underpayment of 2,800 CZK. From January 2027 the association is raising
          heating advances by 5%.
        </p>
      </Ramecek>
      <Tabulka
        hlavicka={['Service', 'Costs 2026', 'Monthly', 'New advance 2027']}
        radky={[
          ['Heating and hot water', '18,400 CZK', '1,533 CZK', '1,650 CZK (+5% and rounding)'],
          ['Cold water and sewage', '9,600 CZK', '800 CZK', '800 CZK'],
          ['Lift, cleaning, lighting', '3,000 CZK', '250 CZK', '250 CZK'],
          ['Waste collection', '1,800 CZK', '150 CZK', '150 CZK'],
          ['Total', '32,800 CZK', '2,733 CZK', '2,850 CZK'],
        ]}
      />
      <P>
        A difference of 350 CZK a month looks unpleasant, but the tenant is better off than with another
        underpayment of three thousand in spring. You can also get a rough result from the{' '}
        <OdkazKalkulacka slug="vyuctovani-sluzeb">service charge statement calculator</OdkazKalkulacka>,
        which suggests a new advance straight from the statement. Add a reserve for price increases yourself.
      </P>

      <H2 id="oznameni">The notice and the rent record sheet</H2>
      <P>
        How to make the change technically depends on your lease. If the lease says the amount of the
        advances is stated in the <OdkazHeslo slug="evidencni-list">rent record sheet (evidenční list)</OdkazHeslo> and
        that you may change it by written notice, you send the tenant a new rent record sheet with a covering
        letter. What the sheet should look like and which sentence in the lease is decisive is covered in the
        article on the <OdkazClanek slug="evidencni-list">rent record sheet</OdkazClanek>.
      </P>
      <P>The notice must include:</P>
      <Seznam>
        <Polozka>identification of the flat and the lease,</Polozka>
        <Polozka>the current and new advances, broken down by service,</Polozka>
        <Polozka>the date from which the new advance applies (the first day of the month after delivery or later),</Polozka>
        <Polozka>the reason for the change with figures, e.g. “the statement for 2026 and the association’s 5% increase in heating advances from 1 January 2027”,</Polozka>
        <Polozka>the new total monthly payment, so the tenant knows how much to send.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          “Based on the service charge statement for 2026, which you received on 15 March 2027, and the
          increase in heating advances charged to us by the owners’ association from 1 January 2027, I am
          adjusting the monthly advances for services under § 4(4) of Act No. 67/2013 Coll. as follows:
          heating and hot water 1,650 CZK (previously 1,400 CZK), cold water and sewage 800 CZK (previously
          700 CZK), other services unchanged. The new amount applies from 1 April 2027. From that date, the
          total monthly payment including rent is … CZK.”
        </p>
      </Ramecek>
      <P>
        Make sure of delivery. The safest is to hand the notice over in person against a signature, send
        it by registered post, or by e-mail if the lease explicitly allows e-mail as a means of delivery.
        If the tenant doesn’t receive the notice, the new advance doesn’t apply.
      </P>

      <H2 id="komunikace">How to put it to the tenant</H2>
      <P>
        The law doesn’t require the tenant’s consent, but a good relationship does. A few things that work:
      </P>
      <Seznam>
        <Polozka>
          <strong>Send the change together with the statement.</strong> The tenant sees the figures and
          understands why the advance is changing. Without the statement, it looks arbitrary.
        </Polozka>
        <Polozka>
          <strong>Show that it’s in their interest.</strong> Advances aren’t your income; everything is
          settled at the end of the year. A higher advance just spreads the underpayment across the months.
        </Polozka>
        <Polozka>
          <strong>Give them time.</strong> Even if the new advance could apply from next month, pushing it
          back a month costs nothing and the tenant has time to change their standing order.
        </Polozka>
        <Polozka>
          <strong>Lower the advances when it’s appropriate.</strong> After a large overpayment, reduce them.
          The tenant will remember it the next time you raise them.
        </Polozka>
        <Polozka>
          <strong>Offer the supporting documents.</strong> Within 30 days of receiving the statement, the
          tenant has the right to ask for proof of the costs and of how the advances were set, and you must
          comply within 30 days (<Zakon>§ 8</Zakon>). If you show them the invoices yourself, most questions
          go away.
        </Polozka>
      </Seznam>
      <P>
        If the tenant pushes back or keeps sending the old amount, don’t turn it into a dispute straight
        away. Check that the notice was delivered and justified. If it was, the difference is an unpaid
        advance and you handle it like any other arrears. At the latest, it gets balanced in the statement.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio, each lease has a payment schedule with rent and advances listed separately. You set the new advance in the lease, and months already recorded stay at the original amount. The annual service charge
          statement from Housio also shows you a recommended new advance straight away. But you send the
          notice to the tenant yourself; Housio doesn’t send anything to tenants.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 December 2026" zdroje={META.zdroje} />
    </>
  )
}
