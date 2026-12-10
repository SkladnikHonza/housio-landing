import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'najemni-smlouva',
  nadpis: 'Flat lease agreement in Czechia: what it must contain (and what the law won’t allow)',
  perex: 'The mandatory essentials, the cap on the security deposit and contractual penalty, clauses that are disregarded, and what to add to the lease on top. With a structure that lets you check a lease in ten minutes.',
  tema: 'smlouva',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 10,
  sekce: [
    { id: 'povinne', nadpis: 'What the lease must contain' },
    { id: 'navic', nadpis: 'What the law doesn’t require, but you want' },
    { id: 'jistota', nadpis: 'Security deposit and contractual penalty: a shared cap' },
    { id: 'nesmi', nadpis: 'Clauses that are disregarded' },
    { id: 'doba', nadpis: 'Fixed term, indefinite term and automatic renewal' },
    { id: 'predani', nadpis: 'Handing over the flat and the meters' },
    { id: 'kontrola', nadpis: 'Checklist before signing' },
  ],
  faq: [
    {
      otazka: 'Does a lease agreement have to be in writing?',
      odpoved: 'Yes, the law requires written form for a flat lease. If the lease isn’t in writing but the tenant has used the flat in good faith for at least three years, the landlord can’t claim it is invalid for lack of form. In practice, with an oral agreement it’s always the one who has nothing to prove it who loses.',
    },
    {
      otazka: 'Can I forbid the tenant from registering permanent residence in the flat?',
      odpoved: 'No. Permanent residence (trvalý pobyt) is a registration record, and a ban in the lease has no effect. Registering permanent residence doesn’t create any right to the flat, and after the lease ends the address is re-registered regardless of what the lease says.',
    },
    {
      otazka: 'Can I limit the number of people in the flat?',
      odpoved: 'Yes, you can agree a reasonable number of people given the size of the flat. But you can’t forbid the tenant from taking in a close person — they must inform you without undue delay about a new member of the household.',
    },
    {
      otazka: 'What if the tenant signs something the law prohibits?',
      odpoved: 'Such a clause is disregarded — the signature changes nothing. But the rest of the lease remains valid, so one faulty sentence doesn’t bring down the whole agreement.',
    },
    {
      otazka: 'Can I agree in the lease that the tenant pays for minor repairs?',
      odpoved: 'Routine maintenance and minor repairs fall to the tenant by law, even without an agreement. What counts as a minor repair and routine maintenance is defined by Government Regulation No. 308/2015 Coll. New limits apply from 1 January 2026: one minor repair up to 1,500 CZK and at most 150 CZK per m² of the flat per year. In the lease, refer to the regulation “as amended”, not to a fixed amount — with old leases that state a thousand crowns, it’s disputed whether that figure still applies.',
    },
  ],
  zdroje: ['§ 2235 et seq. of the Civil Code', 'Government Regulation No. 308/2015 Coll., as amended by Regulation No. 493/2025 Coll.'],
}

export default function NajemniSmlouva() {
  return (
    <>
      <Perex>
        A flat lease agreement (nájemní smlouva) doesn’t have to be complicated. But it must contain a few
        things without which the deal is hard to prove — and it mustn’t contain clauses the law simply
        disregards, even if the tenant signs them.
      </Perex>

      <Shrnuti>
        <li>The lease must be in writing and make clear who, what, for how much and for how long.</li>
        <li>The security deposit and contractual penalty together must not exceed three times the monthly rent.</li>
        <li>A ban on permanent residence, waiving the tenant’s rights and grounds for notice beyond the law are ineffective.</li>
        <li>A fixed-term lease renews automatically after three months of silence.</li>
        <li>A handover report isn’t mandatory, but it’s the cheapest insurance you have.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="povinne">What the lease must contain</H2>
      <P>
        Flat leases are governed by <Zakon>§ 2235 et seq. of the Civil Code</Zakon>, and the lease must be
        in writing. The minimum you can’t do without:
      </P>
      <Seznam>
        <Polozka>
          <strong>The parties.</strong> Name, date of birth and address for both sides. For a company
          landlord, the name, company ID (IČO) and registered office. With several co-owners, all of them,
          or the one who is authorised.
        </Polozka>
        <Polozka>
          <strong>The subject of the lease.</strong> An exact description of the flat — unit number,
          address, floor, layout, floor area and what belongs to the flat (cellar, parking space, storage
          cage, furnishings).
        </Polozka>
        <Polozka>
          <strong>Rent.</strong> A specific amount, or at least how it will be determined. State the rent
          and advance payments for services separately — you need that for the service charge statement
          and for taxes.
        </Polozka>
        <Polozka>
          <strong>Services and advances.</strong> Which services you provide, what the advances are and how
          they’ll be settled. What isn’t in the lease you can’t charge the tenant for later.
        </Polozka>
        <Polozka>
          <strong>Term of the lease.</strong> A fixed term with a specific date, or an indefinite term.
          If it’s missing from the lease, the lease is for an indefinite term.
        </Polozka>
        <Polozka>
          <strong>Due date and payment method.</strong> By which day, to which account and with which
          variable symbol (payment reference). Without a variable symbol, with several flats it’s hard to
          match who paid what.
        </Polozka>
      </Seznam>

      <H2 id="navic">What the law doesn’t require, but you want</H2>
      <Tabulka
        hlavicka={['Clause', 'Why it pays off']}
        radky={[
          ['Number of people in the flat', 'It determines the advances for water and waste and gives you an overview of who lives in the flat'],
          ['Meter readings at handover', 'Without them, the first service charge statement is guesswork'],
          ['Rules for pets', 'You can’t ban keeping an animal, but you can agree conditions and cleaning'],
          ['Consent to subletting', 'Without it, the tenant may sublet part of the flat even without your knowledge, if they live there themselves'],
          ['Emergency contact', 'Saves damage when a riser pipe bursts on a Sunday evening'],
          ['Reference to the rent record sheet', 'Lets you change advances without an amendment to the lease'],
        ]}
      />
      <P>
        The last row is more important than it looks. Without a sentence saying the advances are set by the
        rent record sheet (evidenční list), you have to make every change to the advances by amendment.
        I go into the details in the article <OdkazClanek slug="evidencni-list">on the rent record sheet</OdkazClanek>.
      </P>

      <H2 id="jistota">Security deposit and contractual penalty: a shared cap</H2>
      <P>
        The law allows a security deposit (jistota, colloquially kauce) but limits its amount. Under <Zakon>§ 2254</Zakon>,
        the deposit <em>together with a contractual penalty</em> may be at most three times the monthly
        rent. The option to agree a contractual penalty returned to the law with an amendment effective
        from 1 July 2020 — with exactly this shared cap.
      </P>
      <Ramecek druh="priklad">
        <p>
          Rent of 20,000 CZK. The deposit and contractual penalty together must not exceed
          <strong> 60,000 CZK</strong>. If you take a deposit of 50,000 CZK, that leaves room for
          10,000 CZK in contractual penalties.
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>From the deposit you cover unpaid rent, unpaid services and damage beyond normal wear and tear.</Polozka>
        <Polozka>When the lease ends, you return it — reduced by what the tenant rightfully owes you.</Polozka>
        <Polozka>By law the tenant is entitled to interest on the deposit from the moment it was provided, even if the lease says nothing about it.</Polozka>
      </Seznam>
      <P>
        You’ll find more about what you may deduct and when you have to return it
        in the article <OdkazClanek slug="jistota-kauce">on the security deposit</OdkazClanek>.
      </P>

      <H2 id="nesmi">Clauses that are disregarded</H2>
      <P>
        A tenant can’t waive in advance the rights the law gives them. Such a clause is ineffective
        regardless of the signature. In practice it’s most often these:
      </P>
      <Seznam>
        <Polozka><strong>A ban on registering permanent residence in the flat.</strong></Polozka>
        <Polozka><strong>A ban on taking a close person into the household.</strong> You can agree a reasonable number of people, but not ban close persons.</Polozka>
        <Polozka><strong>Waiving reimbursement of costs</strong> the tenant spent on necessary repairs you didn’t do even after being asked.</Polozka>
        <Polozka><strong>Grounds for notice beyond the law</strong> or a shorter notice period than the law allows.</Polozka>
        <Polozka><strong>Contractual penalties above the cap</strong> shared with the deposit.</Polozka>
        <Polozka><strong>An obligation for the tenant to pay for all repairs</strong>, including those that fall to the landlord by law.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          An ineffective clause doesn’t bring down the whole lease — the rest still applies. The problem
          only comes when you rely on such a clause. Typically when you give notice on a ground that is in
          the lease but that the law doesn’t recognise.
        </p>
      </Ramecek>

      <H2 id="doba">Fixed term, indefinite term and automatic renewal</H2>
      <H3>Fixed-term lease</H3>
      <P>
        It ends when the term expires. Watch out for automatic renewal: if the tenant keeps using the flat
        for at least three months after the day the lease was supposed to end, and you don’t ask them in
        writing to leave, the lease is renewed for the same term — but for no more than two years.
      </P>
      <H3>Indefinite-term lease</H3>
      <P>
        The tenant can give notice without stating a reason, with a three-month notice period. You need a
        statutory ground, and the notice must include information about the right to object in
        court — otherwise it’s invalid. I go through the whole procedure
        in the article <OdkazClanek slug="vypoved-z-najmu">on giving notice</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          A fixed-term lease isn’t protection against a bad tenant — you can’t just terminate it during the
          agreed term either. The only advantage is that one day it ends by itself.
        </p>
      </Ramecek>

      <H2 id="predani">Handing over the flat and the meters</H2>
      <P>
        A handover report (předávací protokol) isn’t a legal obligation, but it’s the cheapest insurance
        you have. Write down the date, all meter readings, the number of keys handed over and the condition
        of the furnishings, and attach photos. Without it, a year later it’s hard to prove a scratch on the
        door wasn’t there. A detailed guide is in the article <OdkazClanek slug="predavaci-protokol">on the handover report</OdkazClanek>.
      </P>

      <H2 id="kontrola">Checklist before signing</H2>
      <Seznam>
        <Polozka>Are the name, date of birth and address correct for both sides?</Polozka>
        <Polozka>Is the flat described so it can’t be mistaken for another?</Polozka>
        <Polozka>Is the rent separate from the advances for services?</Polozka>
        <Polozka>Does it say which services the advances cover?</Polozka>
        <Polozka>Is it clear from when to when the lease runs?</Polozka>
        <Polozka>Does the deposit plus contractual penalty stay within three times the rent?</Polozka>
        <Polozka>Does the lease refer to the rent record sheet and to minor repairs?</Polozka>
        <Polozka>Does the lease have an annex with the handover report and meter readings?</Polozka>
        <Polozka>Have all co-owners and all tenants signed it?</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          In Housio you keep leases against a specific property and tenant — the signing date, validity,
          the deposit and the breakdown of rent and advances. The dashboard warns you about expiring leases
          in advance, so a fixed-term lease doesn’t roll into automatic renewal just because it was
          forgotten. You upload the lease file to the same place, so you don’t have to hunt for it in your
          e-mail.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 December 2026" zdroje={META.zdroje} />
    </>
  )
}
