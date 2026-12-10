import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zavady-a-opravy',
  nadpis: 'Tenant reports a defect in Czechia: what you must fix, by when and what they pay',
  perex: 'The water heater is leaking, the heating won’t work, a floor tile has cracked. Who arranges the repair, who pays for it and how fast you have to act. What the Civil Code says about the duty to maintain, rent reductions, emergencies and entering the flat, and how to document it all.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kdo', nadpis: 'Who repairs what' },
    { id: 'oznameni', nadpis: 'How and when the tenant must report a defect' },
    { id: 'lhuta', nadpis: 'How quickly you must repair it' },
    { id: 'nekonas', nadpis: 'If you don’t repair it: repair by the tenant and a rent reduction' },
    { id: 'havarie', nadpis: 'Emergencies and entering the flat' },
    { id: 'zavinil', nadpis: 'When the tenant caused the defect' },
    { id: 'dokumentace', nadpis: 'Communication and records' },
  ],
  faq: [
    {
      otazka: 'How quickly must a landlord repair a defect in the flat?',
      odpoved: 'The law sets no fixed deadline. The landlord removes the defect “within a reasonable time” after the tenant reports it. What’s reasonable depends on the defect: heating that doesn’t work in January is different from a cracked tile on the balcony.',
    },
    {
      otazka: 'Can the tenant repair a defect themselves and send me the invoice?',
      odpoved: 'Yes, if the landlord didn’t remove it properly and without undue delay after it was reported. The tenant can then remove the defect themselves and claim reimbursement of justified costs or a rent reduction. This doesn’t apply to insignificant defects or to defects the tenant didn’t report in time.',
    },
    {
      otazka: 'Can the tenant deduct the repair from the rent?',
      odpoved: 'They can set off the claim against the rent, up to at most one month’s rent. They must assert the claim within six months of when they discovered the defect or could have discovered it; otherwise, if the landlord objects, the court won’t grant it.',
    },
    {
      otazka: 'Can I enter the flat without the tenant in an emergency?',
      odpoved: 'The law says that prior notice isn’t required when it’s necessary to prevent damage or when delay would be dangerous. Even so, try to reach the tenant and ideally go into the flat with a witness. In a serious emergency, call the fire brigade.',
    },
    {
      otazka: 'Who pays for a repair the tenant caused?',
      odpoved: 'The tenant. They should remove damage they are responsible for themselves. If they don’t, the landlord removes it at the tenant’s expense. The landlord can set off any unpaid amount against the security deposit when the lease ends.',
    },
  ],
  zdroje: [
    '§ 2208, § 2210, § 2219, § 2235, § 2257, § 2264 to § 2267 and § 2269 of the Civil Code (Act No. 89/2012 Coll.)',
    'Government Regulation No. 308/2015 Coll., as amended by Regulation No. 493/2025 Coll.',
  ],
}

export default function ZavadyAOpravy() {
  return (
    <>
      <Perex>
        A phone call on Saturday evening: “Our water heater is leaking.” Or an email on Monday: “The socket in the kitchen isn’t working.”
        Defects are part of renting out a flat and you can’t avoid them. But you can know in advance what’s your
        responsibility and what’s the tenant’s, how quickly you have to act and what happens if you don’t.
      </Perex>

      <Shrnuti>
        <li>You keep the flat and building fit for use. The tenant pays only for routine maintenance and minor repairs.</li>
        <li>The tenant must report a defect: an urgent one immediately, others without undue delay.</li>
        <li>You must repair it within a reasonable time. If you don’t, the tenant can repair it themselves at your expense or ask for a rent reduction.</li>
        <li>Whatever the tenant broke, they repair it, or you repair it at their expense.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Who repairs what</H2>
      <P>
        The rule is in <Zakon>§ 2257</Zakon> of the Civil Code. During the tenancy, the landlord keeps the flat
        and building fit for use. The tenant carries out and pays for <strong>only</strong> routine
        maintenance and minor repairs (drobné opravy) connected with using the flat. Everything else is yours.
      </P>
      <Tabulka
        hlavicka={['Who', 'What', 'Examples']}
        radky={[
          ['Tenant', 'routine maintenance', 'painting, cleaning drains, replacing the battery in a smoke detector, cleaning the cooker hood'],
          ['Tenant', 'minor repairs on the list in the regulation', 'handles, locks, switches, sockets, siphons, taps and showers'],
          ['Tenant', 'other repairs up to 1,500 CZK', 'repairing a dishwasher or washing machine if it costs within the limit'],
          ['You', 'everything beyond that', 'replacing the water heater, repairing pipes and wiring, radiators, windows, repairs over 1,500 CZK'],
          ['You', 'minor repairs above the annual cap', 'anything over 150 CZK per m² of floor area per year'],
        ]}
      />
      <P>
        The limits have applied since 1 January 2026 under Government Regulation No. 308/2015 Coll. as amended by
        Regulation No. 493/2025 Coll. What exactly a minor repair is, how the annual cap is calculated and why radiators
        never fall to the tenant is covered in the article
        on <OdkazClanek slug="drobne-opravy">minor repairs</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          You can’t shift more onto the tenant by contract. Arrangements that curtail the rights of a tenant
          of a flat are disregarded (<Zakon>§ 2235(1)</Zakon>). A sentence like “the tenant pays for all repairs”
          therefore doesn’t apply, and you still pay for repairs beyond the statutory scope.
        </p>
      </Ramecek>

      <H2 id="oznameni">How and when the tenant must report a defect</H2>
      <P>
        The tenant has a legal duty to report defects (<Zakon>§ 2264(1)</Zakon>):
      </P>
      <Seznam>
        <Polozka>
          damage or a defect that needs to be removed without delay must be reported <strong>immediately</strong>.
          Typically leaking water, escaping gas, sparking electrics,
        </Polozka>
        <Polozka>
          any other defect that prevents normal living must be reported <strong>without undue delay</strong>.
        </Polozka>
      </Seznam>
      <P>
        With an urgent defect, the tenant must also do what can reasonably be expected of them to prevent
        further damage: turn off the water, switch off the circuit breaker. You reimburse their reasonably incurred costs, unless
        they caused the defect themselves (<Zakon>§ 2264(2)</Zakon>).
      </P>
      <P>
        Reporting late has consequences for the tenant. Anyone who doesn’t report a defect without undue delay
        after they could have discovered it with due care has no right to reimbursement of costs. And if they then
        repair it themselves, they aren’t entitled to a rent reduction either (<Zakon>§ 2265(3)</Zakon>).
      </P>
      <P>
        The law doesn’t prescribe the form in which a defect must be reported. So write in the lease where
        and how: email with a photo for ordinary defects, phone for emergencies. That way you can later
        prove when you learned of the defect.
      </P>

      <H2 id="lhuta">How quickly you must repair it</H2>
      <P>
        The landlord removes the damage or defect “within a reasonable time” after the tenant
        reported it (<Zakon>§ 2265(1)</Zakon>). The law gives no fixed deadline in days. Reasonableness
        is judged by how much the defect restricts living in the flat and how quickly it can reasonably be repaired.
      </P>
      <Tabulka
        hlavicka={['Defect', 'Reasonable response']}
        radky={[
          ['Water or gas leak, no electricity in the whole flat', 'immediately, the same day'],
          ['No heating or hot water in winter', 'within days, not weeks'],
          ['Broken fridge or washing machine, cooker not working', 'within days to a couple of weeks'],
          ['Cosmetic defect, cracked tile, sticking window', 'can be weeks, by agreement'],
        ]}
      />
      <P>
        The table is a practical guide, not a legal rule. If the tradesperson has no free slot or a part is on
        order, tell the tenant. A court judges reasonableness by the circumstances, and documented efforts
        to repair quickly work in your favour.
      </P>
      <H3>The tenant must tolerate necessary repairs</H3>
      <P>
        The tenant must tolerate a repair that can’t be postponed until after the tenancy ends, even if it
        causes them inconvenience (<Zakon>§ 2210(1)</Zakon>). But if it takes unreasonably long or
        makes use of the flat more difficult than usual, the tenant is entitled to a rent reduction according to the duration
        and extent of the repair (<Zakon>§ 2210(2)</Zakon>). So refitting the bathroom over three weeks usually won’t go
        through without a reduction.
      </P>

      <H2 id="nekonas">If you don’t repair it: repair by the tenant and a rent reduction</H2>
      <P>
        If you don’t remove the defect properly and without undue delay, the tenant can remove it themselves
        and claim reimbursement of justified costs, or a rent reduction. This doesn’t apply if the defect
        is not significant (<Zakon>§ 2265(2)</Zakon>).
      </P>
      <Seznam>
        <Polozka>
          <strong>Set-off against rent.</strong> Whatever the tenant claims from you, they can set off
          against the rent, up to at most one month’s rent (<Zakon>§ 2208(2)</Zakon>).
          So after an unresolved defect, don’t expect the full rent to arrive.
        </Polozka>
        <Polozka>
          <strong>Six-month deadline.</strong> The tenant must assert the claim within six months of
          when they discovered the defect or could have discovered it. If they assert it later and you object,
          the court won’t grant it (<Zakon>§ 2208(3)</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Termination without notice.</strong> If you don’t remove the defect even within an additional deadline,
          the tenant didn’t cause it and it’s a gross breach of your duties, they can terminate the lease without
          a notice period (<Zakon>§ 2266</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          In November the tenant reports that the water heater isn’t working. You put it off for two weeks. The tenant
          calls a plumber, the repair costs 4,800 CZK, and out of the 15,000 CZK rent they pay only 10,200 CZK,
          explaining that they set off the repair. The repair is over 1,500 CZK and a water heater isn’t a minor
          repair on the list, so it falls to you. The tenant reported it in time and you didn’t act. The set-off
          is fine and you would most likely lose a dispute.
        </p>
      </Ramecek>
      <P>
        The law sets no fixed percentage for a rent reduction. What matters is how much and for how long the defect
        restricts living in the flat. The cheapest option is to agree on it yourselves and have the agreement in writing, for example
        by email.
      </P>

      <H2 id="havarie">Emergencies and entering the flat</H2>
      <P>
        Normally you must notify the tenant of an inspection or repair a reasonable time in advance. They then
        must allow you, to the necessary extent, to inspect the flat and to access it for repairs or maintenance
        (<Zakon>§ 2219(1)</Zakon>). Prior notice isn’t required when it’s necessary to
        prevent damage or when delay would be dangerous. If repairs cause the tenant
        more than insignificant inconvenience, they are entitled to a reduction (<Zakon>§ 2219(2)</Zakon>).
      </P>
      <Seznam cislovany>
        <Polozka>Call the tenant. Even when notice isn’t needed, their presence is the safest option for both sides.</Polozka>
        <Polozka>If you can’t reach them and water is leaking from the flat or you can smell gas, call the fire brigade or the supplier’s emergency line.</Polozka>
        <Polozka>If you go into the flat yourself, take a witness, such as a neighbour, and only to the extent necessary.</Polozka>
        <Polozka>Photograph everything and write to the tenant straight away about what happened, when you were in the flat and what you did.</Polozka>
      </Seznam>
      <P>
        Outside an emergency, don’t enter the flat without the tenant’s consent, even if you have keys. During the tenancy
        the flat is their home. <Zakon>§ 2269</Zakon> also helps: if the tenant is going to be away for more than
        two months and the flat will be hard to access, they must let you know and name a person who will provide access
        if needed. If they don’t name anyone, that person is the landlord.
      </P>
      <P>
        In an emergency, it pays to check your <OdkazHeslo slug="pojisteni-nemovitosti">property
        insurance</OdkazHeslo>. It often covers flooding a neighbour or a burst pipe, but the insurer
        will want photos and prompt reporting.
      </P>

      <H2 id="zavinil">When the tenant caused the defect</H2>
      <P>
        A washbasin broken by a dropped bottle, a burn hole in the kitchen worktop, a drain clogged with grease. These aren’t
        defects you have to repair. Damage the tenant is responsible for, they should remove. If
        they don’t, you remove it at their expense (<Zakon>§ 2267</Zakon>).
      </P>
      <Seznam>
        <Polozka>First ask the tenant in writing to remove the damage and give them a reasonable deadline.</Polozka>
        <Polozka>If they don’t act, have the repair done and send them the invoice with a request for payment.</Polozka>
        <Polozka>
          Whatever they don’t pay, you can set off when the lease ends against
          the <OdkazHeslo slug="jistota">security deposit (jistota)</OdkazHeslo>. More in the article
          on <OdkazClanek slug="jistota-kauce">the security deposit and returning it</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Watch the difference between damage and <OdkazHeslo slug="bezne-opotrebeni">normal wear and tear</OdkazHeslo>.
        If a washing machine gives up after ten years, it’s not the tenant’s fault and you buy the new one. Who is to blame
        for a defect has to be proven in a dispute. Without photos of the flat’s condition at move-in, it’s one person’s word against another’s.
      </P>

      <H2 id="dokumentace">Communication and records</H2>
      <P>
        Most disputes over repairs aren’t about money but about the two sides remembering differently
        who said what and when. A few habits that will save you a lot of stress:
      </P>
      <Seznam>
        <Polozka>
          <strong>Reply straight away, even if you don’t have a solution yet.</strong> “Thanks, got it, I’m calling
          a plumber tomorrow” is proof that you’re acting.
        </Polozka>
        <Polozka>
          <strong>Arrange appointments in writing.</strong> A text or email with the date and time the tradesperson
          will arrive meets the advance notice requirement under § 2219.
        </Polozka>
        <Polozka>
          <strong>Keep invoices and photos from before and after the repair.</strong> They’re useful in a dispute over the deposit
          and for tax too, because repairs you pay for are tax-deductible if you claim actual
          expenses. More in the article on <OdkazClanek slug="dane-z-pronajmu">tax on rental income</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Keep track of the annual cap for minor repairs.</strong> When the tenant pays for their third minor
          repair in a year, you need to know how much they’ve already paid.
        </Polozka>
        <Polozka>
          <strong>Deal with a recurring defect at its root.</strong> The third repair of the same water heater in a year
          is a sign to replace it, not to repair it again.
        </Polozka>
      </Seznam>
      <P>
        Put the procedure for reporting defects, access to the flat and minor repairs in the lease. What else
        mustn’t be missing from it is in the article on the <OdkazClanek slug="najemni-smlouva">lease agreement</OdkazClanek>.
        Mould is a chapter of its own among defects, and we cover it
        in the article <OdkazClanek slug="plisen-v-byte">Mould in a rented flat</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio you record expenses for each flat with the invoice and a category, so you know how much
          repairs have cost you. You store documents and notes with tasks for the property, such as “book the
          chimney sweep”, and in the inspections tab you can see when the next check is due.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 December 2026" zdroje={META.zdroje} />
    </>
  )
}
