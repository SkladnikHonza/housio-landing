import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'evidencni-list',
  nadpis: 'Rent record sheet in Czechia: what it’s for and what goes in it',
  perex: 'The only attachment to a lease you can change without an amendment — as long as the lease refers to it properly. What belongs in it, when to issue a new one, and the one clause in the lease that makes it work.',
  tema: 'najemne',
  datum: '2026-10-01',
  minut: 6,
  sekce: [
    { id: 'co', nadpis: 'What it is and why to keep one' },
    { id: 'veta', nadpis: 'The lease clause without which it’s just paper' },
    { id: 'obsah', nadpis: 'What the record sheet should contain' },
    { id: 'kdy', nadpis: 'When to issue a new one' },
    { id: 'doruceni', nadpis: 'How to deliver it' },
  ],
  faq: [
    {
      otazka: 'Is a rent record sheet mandatory?',
      odpoved: 'No. For leases under the Civil Code it has no basis in law — it dates back to the era of regulated rent. It is a voluntary attachment to the lease, but a very handy one in practice.',
    },
    {
      otazka: 'Can I use it to raise the rent?',
      odpoved: 'The record sheet only records an amount you have validly agreed or enforced. Rent increases have their own rules, and simply issuing a new sheet does not raise the rent.',
    },
    {
      otazka: 'Does the tenant have to sign it?',
      odpoved: 'For the first sheet, signatures of both parties are a good idea, because it forms part of the lease. For later changes to advance payments, a written notice with the reason is enough, provided the lease allows it.',
    },
    {
      otazka: 'What is the difference between the record sheet and the payment schedule?',
      odpoved: 'The record sheet is a document agreed for the flat. The payment schedule (předpis plateb) is what follows from it for a specific month. In your records it is practical to have both — the sheet as a document and the schedule as the figure you compare actual payments against.',
    },
  ],
  zdroje: ['practice under Act No. 67/2013 Coll. and § 2235 et seq. of the Civil Code'],
}

export default function EvidencniList() {
  return (
    <>
      <Perex>
        The rent record sheet (evidenční list nájemného) no longer has any basis in law — it dates back
        to the era of regulated rent. Even so, plenty of landlords still use it, and for good reason:
        it is the only attachment to a lease that you can change without an amendment.
      </Perex>

      <Shrnuti>
        <li>It isn’t mandatory, but it saves you a lease amendment every time advance payments change.</li>
        <li>It only works if the lease expressly refers to it.</li>
        <li>Advance payments must be broken down by service, not given as one lump sum.</li>
        <li>You can’t raise the rent with it — that has its own procedure.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">What it is and why to keep one</H2>
      <P>
        The record sheet is a one-page overview for a specific flat, listing the rent, each advance
        payment for services (zálohy na služby) and the number of occupants the advances are based on.
        The lease refers to it, which makes it part of the lease.
      </P>
      <P>
        The benefit is purely practical. When the price of water changes or another person moves in,
        you don’t need to sign a lease amendment — you issue a new record sheet with an effective date,
        send it to the tenant, and you have proof of which advances apply from when.
      </P>

      <H2 id="veta">The lease clause without which it’s just paper</H2>
      <Ramecek druh="vzor">
        <p>
          “The amount of rent and advance payments for services is set out in the record sheet, which
          forms an annex to this agreement. The landlord is entitled to change the amount of the advance
          payments for services if the price of a service, the level of consumption or the number of
          persons using the flat changes; the landlord shall notify the tenant of the new amount in
          writing, stating the reason, at least one calendar month before it takes effect.”
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Without such a clause, a new record sheet is just paper and you have to change the advances
          by an amendment signed by the tenant. If the tenant refuses to sign, the original advances
          continue to apply.
        </p>
      </Ramecek>

      <H2 id="obsah">What the record sheet should contain</H2>
      <Tabulka
        hlavicka={['Item', 'Why it’s there']}
        radky={[
          ['Identification of the flat', 'Address, unit number, floor area — for costs split by floor area'],
          ['Tenant and number of occupants', 'Water and waste are split by number of occupants'],
          ['Rent on its own line', 'Separate from advances, for tax and for the annual statement'],
          ['Advances for each individual service', 'A single total makes a proper statement impossible'],
          ['Total monthly payment', 'What the tenant is supposed to send'],
          ['Effective date', 'From when the new amounts apply'],
        ]}
      />
      <Ramecek druh="priklad">
        <p><strong>Record sheet as of 1 January 2026 — 2+kk flat (two rooms plus kitchenette), Opavská 3, Krnov, 2 occupants, 54 m²</strong></p>
        <p>
          Rent 20,000 · heating 1,800 · hot water 800 · cold water 600 · electricity for common
          areas 150 · waste 200 · lift and cleaning 450
        </p>
        <p>
          Total per month <strong>24,000 CZK</strong>, due by the 15th day of the month.
          The advances match the statement for 2025 increased by 8%.
        </p>
      </Ramecek>
      <P>
        Itemised advances matter more than they seem. If the sheet only says “advances 4,000 CZK”,
        you have nothing to work from when drawing up the <OdkazClanek slug="vyuctovani-sluzeb">service charge statement</OdkazClanek>, and
        the tenant has every right to ask how much of it went on heating.
      </P>

      <H2 id="kdy">When to issue a new one</H2>
      <Seznam>
        <Polozka>after the annual statement, when the advances are clearly too low or needlessly high,</Polozka>
        <Polozka>when the number of people living in the flat changes,</Polozka>
        <Polozka>when the supplier’s price changes or the owners’ association (SVJ) changes the advances it charges,</Polozka>
        <Polozka>when the rent changes — but careful, <OdkazClanek slug="zvyseni-najmu">a rent increase has its own rules</OdkazClanek> and the record sheet only records it.</Polozka>
      </Seznam>

      <H2 id="doruceni">How to deliver it</H2>
      <P>
        In writing, and in a way you can prove delivery — by registered post, via a data box (datová
        schránka) or against a signature on the second copy. Give the tenant reasonable time, typically
        from the start of the next month, never retroactively. And always state the reason for the
        change; “because” is not a reason, “the statement for 2025 showed an underpayment of 7,600 CZK”
        is.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio you enter the rent and individual advances for a property as a lease template. That
          template builds the payment schedule for each month, so the record sheet and the statement rest
          on the same figures as the monthly payments. When you change the advances, the new ones apply
          from the date you enter — earlier months stay exactly as they really were.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 October 2026" zdroje={META.zdroje} />
    </>
  )
}
