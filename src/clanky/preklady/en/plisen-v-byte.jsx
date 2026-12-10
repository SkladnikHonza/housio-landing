import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'plisen-v-byte',
  nadpis: 'Mould in a rented flat in the Czech Republic: who is to blame and what to do',
  perex: 'Mould is one of the most common disputes between landlord and tenant. Sometimes the building is to blame, sometimes the way people live in it. How to tell which case it is, what the law says, how to document mould and how to avoid a dispute over the deposit.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'pricina', nadpis: 'Where mould comes from' },
    { id: 'kdo', nadpis: 'Who is responsible for it' },
    { id: 'oznameni', nadpis: 'The tenant must report mould' },
    { id: 'dokumentace', nadpis: 'How to document mould' },
    { id: 'sleva', nadpis: 'Rent reduction and repairs at your expense' },
    { id: 'kauce', nadpis: 'Mould and a dispute over the deposit' },
    { id: 'prevence', nadpis: 'Prevention and what to put in the lease' },
  ],
  faq: [
    {
      otazka: 'Who pays for removing mould in a rented flat?',
      odpoved: 'It depends on the cause. If the mould arose because of a defect in the flat or building, such as leaks, draughty windows or a thermal bridge, the landlord removes it. If it arose from improper use, typically a poorly ventilated and poorly heated flat, the tenant bears the consequences.',
    },
    {
      otazka: 'Can the tenant ask for a rent reduction because of mould?',
      odpoved: 'Yes, if it’s a significant defect that the landlord should remove, the tenant reported it in time and the landlord didn’t remove it properly and without undue delay. If the tenant didn’t report the defect without undue delay, they lose the right to reimbursement of costs.',
    },
    {
      otazka: 'Can I deduct money for mould from the deposit?',
      odpoved: 'Only if the tenant is responsible for the mould and it caused damage beyond normal wear and tear. You must be able to prove it, ideally with a handover report with photos from move-in and move-out. You can’t deduct mould caused by a defect in the building from the deposit.',
    },
    {
      otazka: 'What if a defect in the common parts of the building is to blame for the mould?',
      odpoved: 'You deal with it towards the tenant, because you are responsible to them for the condition of the flat. But you have to push through the repair of the roof, facade or risers with the owners’ association or building manager. Notify them in writing and attach photos.',
    },
    {
      otazka: 'Is it enough just to paint over mould with anti-mould paint?',
      odpoved: 'As first aid yes, as a solution no. If the cause persists, the mould will come back. First find out where the moisture is coming from, and only then repair and paint. With recurring mould, it pays to have an expert assess it.',
    },
  ],
  zdroje: [
    '§ 2208, § 2219, § 2254, § 2257, § 2264, § 2265, § 2267 and § 2293 of the Civil Code (Act No. 89/2012 Coll.)',
    'Leaflet of the Public Defender of Rights “Plíseň v bytě a jiné (stavební) závady” (Mould in the flat and other (structural) defects)',
  ],
}

export default function PlisenVByte() {
  return (
    <>
      <Perex>
        The tenant sends a photo of a black corner in the bedroom and asks when you’ll come to fix it. You
        think they should just air the place more. Who’s right? Sometimes they are, sometimes you are, and often a bit of both.
        Mould isn’t a matter of opinion but of cause. And you need to find that out before you start arguing
        about money.
      </Perex>

      <Shrnuti>
        <li>Mould from a defect in the flat or building (leaks, draughty windows, a thermal bridge) is your responsibility.</li>
        <li>Mould from improper use (too little airing and heating, drying laundry) is the tenant’s responsibility.</li>
        <li>The tenant must report a defect without undue delay; otherwise they lose reimbursement of costs and possibly the rent reduction too.</li>
        <li>Without photos and a handover report, you’ll lose any dispute over the deposit.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="pricina">Where mould comes from</H2>
      <P>
        Mould needs moisture. Moisture gets into a flat in two ways: from outside, because of the condition of
        the building, or from inside, because of how people live in the flat. The Public Defender of Rights (veřejný ochránce práv) sums it up the same way
        in its leaflet: the cause is often structural defects as well as improper use of the flat.
      </P>
      <Tabulka
        hlavicka={['Defect in the flat or building', 'How the flat is used']}
        radky={[
          ['leaks through the roof, balcony or from a neighbour', 'too little airing, especially in winter'],
          ['gaps around windows, leaking pipes', 'insufficient heating, heating switched off in part of the flat'],
          ['thermal bridges, poor insulation of the building', 'drying laundry indoors without ventilation'],
          ['damp masonry, damaged foundation damp-proofing', 'furniture pushed tight against a cold external wall'],
          ['bathroom extraction not working', 'cooking and showering without ventilation'],
        ]}
      />
      <P>
        A few pointers that help you estimate the cause even before an expert looks at it:
      </P>
      <Seznam>
        <Polozka>
          <strong>Where the mould is.</strong> A corner of an external wall, window reveals or a spot under the ceiling
          on the top floor point more to a thermal bridge or a leak. Mould behind a wardrobe or
          in places where laundry is dried points more to how the flat is used.
        </Polozka>
        <Polozka>
          <strong>Whether it was in the flat before.</strong> If it appears with every tenant in
          the same place, the problem is most likely in the building.
        </Polozka>
        <Polozka>
          <strong>Whether something changed in the flat.</strong> New uPVC windows without ventilation or
          sealed-up air vents can turn a previously dry flat into a damp one.
        </Polozka>
        <Polozka>
          <strong>How people live in the flat.</strong> Four people in a studio with a clothes horse in the living room create
          more moisture than one person who only comes home to sleep.
        </Polozka>
      </Seznam>

      <H2 id="kdo">Who is responsible for it</H2>
      <P>
        The basis is in <Zakon>§ 2257</Zakon> of the Civil Code. During the tenancy, the landlord keeps the
        flat and building fit for use. The tenant carries out and pays for only routine
        maintenance and minor repairs (drobné opravy) connected with using the flat.
      </P>
      <H3>Mould from a defect in the flat or building</H3>
      <P>
        If the mould is caused by a leak, a thermal bridge or a draughty window, it’s a defect that you must
        remove, within a reasonable time after the tenant reported it to you (<Zakon>§ 2265(1)</Zakon>).
        If the cause is in the common parts of the building, such as the roof or facade, you are still responsible
        for it towards the tenant. But you have to push through the repair with the{' '}
        <OdkazHeslo slug="svj">owners’ association</OdkazHeslo> or building manager.
      </P>
      <H3>Mould from improper use</H3>
      <P>
        The tenant must use the flat properly in accordance with the lease (<Zakon>§ 2255</Zakon>). If the mould
        arose because they didn’t air and heat the flat, it’s damage they are responsible for. They should
        remove it themselves. If they don’t, you remove it at their expense (<Zakon>§ 2267</Zakon>).
      </P>
      <Ramecek druh="pozor">
        <p>
          Many cases are half and half. The flat has a weaker spot by the window and the tenant doesn’t air enough on top of that. The mould
          wouldn’t have appeared without either. Here an agreement pays off more than a dispute: you fix
          the weak spot, the tenant changes how they ventilate and you split the cost of repainting.
        </p>
      </Ramecek>

      <H2 id="oznameni">The tenant must report mould</H2>
      <P>
        The tenant’s duty to report a defect comes straight from the law (<Zakon>§ 2264(1)</Zakon>):
      </P>
      <Seznam>
        <Polozka>
          a defect that needs to be removed without delay, such as a leak, must be reported <strong>immediately</strong>,
        </Polozka>
        <Polozka>
          any other defect that prevents normal living must be reported <strong>without undue delay</strong>.
        </Polozka>
      </Seznam>
      <P>
        With a leak, they must also do what can reasonably be expected to prevent further damage. For example,
        put a bucket under the dripping ceiling and call you. You reimburse them for this, unless they
        caused the defect themselves (<Zakon>§ 2264(2)</Zakon>).
      </P>
      <P>
        What if the tenant says nothing? If they didn’t report the defect without undue delay after they could have
        discovered it with due care, they have no right to reimbursement of costs. And if they then remove it themselves, they aren’t
        entitled to a rent reduction either (<Zakon>§ 2265(3)</Zakon>). So mould that quietly spread across a wall
        for a year is at least partly on them, even if it was caused by a defect in the building.
      </P>

      <H2 id="dokumentace">How to document mould</H2>
      <P>
        A dispute over mould is decided by who has better evidence. As soon as you learn about mould:
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Arrange an inspection.</strong> If you announce it a reasonable time in advance, the tenant
          must allow it to the necessary extent, just like access for a repair
          (<Zakon>§ 2219(1)</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Take dated photos.</strong> The whole room, so it’s clear where the mould is,
          and a close-up with something for scale. Photograph the surroundings too: the clothes horse, furniture by the wall, the condition of the windows, the air
          vents.
        </Polozka>
        <Polozka>
          <strong>Measure the humidity.</strong> An ordinary room hygrometer proves nothing on its own,
          but repeated measurements at the same time of day give a picture of how people live in the flat.
        </Polozka>
        <Polozka>
          <strong>Write down what you agreed.</strong> A short email after the inspection: what you saw,
          what you’ll do, what the tenant should do and by when. A written trail beats even the best memory.
        </Polozka>
        <Polozka>
          <strong>With recurring mould, bring in an expert.</strong> A structural survey or
          a thermal image will reveal thermal bridges and leaks. It costs money, but in a dispute it carries
          more weight than your photo or the tenant’s claims.
        </Polozka>
      </Seznam>
      <P>
        The most valuable document, though, is created before there is any mould. It’s
        the <OdkazClanek slug="predavaci-protokol">handover report</OdkazClanek> with photos
        from move-in. If it shows clean corners and dry window reveals, you have proof of the condition in which the tenant took over the flat.
      </P>

      <H2 id="sleva">Rent reduction and repairs at your expense</H2>
      <P>
        If it’s a defect you should remove and you don’t remove it properly and without undue
        delay, the tenant can remove it themselves and claim reimbursement of justified costs, or
        a rent reduction. This doesn’t apply if the defect is not significant (<Zakon>§ 2265(2)</Zakon>).
        The general procedure for reported defects is in the article
        on <OdkazClanek slug="zavady-a-opravy">defects and repairs</OdkazClanek>.
      </P>
      <Seznam>
        <Polozka>
          <strong>Set-off.</strong> The tenant can set off what they claim from you against the rent,
          up to at most one month’s rent (<Zakon>§ 2208(2)</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Six months.</strong> The tenant must assert the claim within six months of when
          they discovered the defect or could have discovered it. If they miss this and you object to the late claim,
          the court won’t grant it (<Zakon>§ 2208(3)</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Size of the reduction.</strong> The law sets no fixed percentage for flats. It depends on how
          much the defect restricts living in the flat: mould in a corner of the bathroom is different from an uninhabitable bedroom.
        </Polozka>
        <Polozka>
          <strong>Extreme case.</strong> If you don’t remove the defect even within an additional deadline and it’s
          a gross breach of your duties, the tenant can terminate the lease without a notice period
          (<Zakon>§ 2266</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          The rent is 16,000 CZK. In January the tenant reports mould in the bedroom under the roof because
          it’s leaking. You wait three months for the owners’ association to repair the roof, and meanwhile the bedroom is barely
          usable. A reasonable agreement might be a reduction of 2,000 CZK a month until the repair, i.e. 6,000 CZK.
          Agreeing on it and having it in an email works out cheaper than waiting to see whether the tenant
          starts deducting from the rent on their own.
        </p>
      </Ramecek>

      <H2 id="kauce">Mould and a dispute over the deposit</H2>
      <P>
        When the lease ends, you return the <OdkazHeslo slug="jistota">security deposit (jistota)</OdkazHeslo> and set off
        against it whatever the tenant owes you under the lease (<Zakon>§ 2254(2)</Zakon>). The tenant must
        return the flat to you in the condition in which they took it over, except for normal wear and tear and defects that you were supposed to
        remove (<Zakon>§ 2293(1)</Zakon>).
      </P>
      <P>
        Two rules follow from this:
      </P>
      <Seznam>
        <Polozka>
          <strong>You can’t deduct mould caused by a defect in the building from the deposit.</strong> That’s a defect you should have removed
          yourself, and the law expressly excludes it.
        </Polozka>
        <Polozka>
          <strong>You can deduct mould caused by neglected ventilation,</strong> but only if you can prove
          three things: that it wasn’t there at move-in, that it arose from use and how much it cost to remove.
          In other words, a report with photos, a record of the inspection and an invoice.
        </Polozka>
      </Seznam>
      <P>
        Faded paint after years of living in a flat is <OdkazHeslo slug="bezne-opotrebeni">normal wear and tear</OdkazHeslo>.
        Mould that the tenant ignored and didn’t report for years is not. We explain in detail what you can deduct from the deposit and how
        in the article on the <OdkazClanek slug="jistota-kauce">security deposit</OdkazClanek>.
      </P>

      <H2 id="prevence">Prevention and what to put in the lease</H2>
      <H3>What you can do</H3>
      <Seznam>
        <Polozka>Have known weak spots checked and repaired before the next tenant moves in.</Polozka>
        <Polozka>Keep an eye on bathroom and kitchen extraction. A working fan is cheaper than repainting.</Polozka>
        <Polozka>With new windows, expect the flat to need more airing, and tell the tenant.</Polozka>
        <Polozka>When handing over the flat, show the tenant the risky corners and give them simple instructions on airing and heating.</Polozka>
      </Seznam>
      <H3>What to put in the lease</H3>
      <Seznam>
        <Polozka>
          <strong>How to use the flat.</strong> Regular airing, heating all rooms during the heating season,
          not drying laundry without ventilation. This spells out what proper use means; it isn’t an extra new duty.
        </Polozka>
        <Polozka>
          <strong>How and where to report defects.</strong> For example by email with a photo. The legal duty to report
          a defect applies even without this, but an agreed channel helps prove in a dispute when the defect was discussed.
        </Polozka>
        <Polozka>
          <strong>Access for inspections.</strong> How far in advance you’ll announce an inspection. This makes the legal
          rule of “a reasonable time” more specific.
        </Polozka>
      </Seznam>
      <P>
        But you can’t transfer responsibility for defects in the building to the tenant by contract. Arrangements that
        curtail the rights of a tenant of a flat are disregarded (<Zakon>§ 2235(1)</Zakon>). A sentence like “the tenant is
        always responsible for mould” won’t help you in court. What else belongs in the lease is in
        the article on the <OdkazClanek slug="najemni-smlouva">lease agreement</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio you store documents and notes for each property, so the handover report, photos
          from the inspection and an expert report are all in one place. You record invoices for mould removal as expenses
          for the specific flat, and when the lease ends you prepare the deposit settlement in Housio.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 December 2026" zdroje={META.zdroje} />
    </>
  )
}
