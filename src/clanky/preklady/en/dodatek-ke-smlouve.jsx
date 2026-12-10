import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dodatek-ke-smlouve',
  nadpis: 'Lease amendment in Czechia: when you need one and what goes in it',
  perex: 'What you can change by notice, what only by amendment, and what you can’t change even with both signatures. With a template and a list of the changes people most often forget to put in an amendment.',
  tema: 'smlouva',
  datum: '2026-10-05',
  minut: 7,
  sekce: [
    { id: 'kdy', nadpis: 'When you need an amendment and when you don’t' },
    { id: 'co-patri', nadpis: 'What goes in an amendment' },
    { id: 'vzor', nadpis: 'What an amendment looks like' },
    { id: 'nejde', nadpis: 'What an amendment can’t change, even if signed' },
    { id: 'chyby', nadpis: 'Most common mistakes' },
  ],
  faq: [
    {
      otazka: 'Does an amendment have to be in writing?',
      odpoved: 'Yes. A lease of a flat must be in writing, and any change to it should take the same form. An oral agreement on higher rent is very hard to prove in court.',
    },
    {
      otazka: 'Do I need an amendment to change the advance payments for services?',
      odpoved: 'If the lease refers to a rent record sheet (evidenční list) and allows the advances to be changed by written notice, you don’t need an amendment. Without that clause, you do.',
    },
    {
      otazka: 'How do I extend a fixed-term lease?',
      odpoved: 'With an amendment setting a new end date, signed before the original term runs out. If the term expires and the tenant keeps living there for three months without you asking them to vacate, the lease renews itself — for the same period, but for no more than two years.',
    },
    {
      otazka: 'Can I raise the rent with an amendment?',
      odpoved: 'Yes, by agreement of both parties, and it’s the fastest route. If the tenant doesn’t agree, there is no amendment and you are left with the statutory procedure: a proposal, a two-month deadline and a cap of twenty percent over three years.',
    },
    {
      otazka: 'How many amendments can a lease have?',
      odpoved: 'As many as needed, but after the third it’s worth considering a new lease. Numbered amendments that overwrite each other are a common source of disputes about what actually applies.',
    },
  ],
  zdroje: ['§ 2235 et seq. of the Civil Code', '§ 564 of the Civil Code'],
}

export default function DodatekKeSmlouve() {
  return (
    <>
      <Perex>
        An amendment (dodatek) is the simplest way to change a signed lease — and also the thing people
        forget most often. Half of all disputes between landlords and tenants come down to the parties
        agreeing on something verbally and, a year later, each remembering it differently.
      </Perex>

      <Shrnuti>
        <li>An amendment must be in writing and signed by both parties.</li>
        <li>Advance payments for services can be changed without an amendment if the lease provides for it via a rent record sheet.</li>
        <li>You can raise the rent by amendment only by agreement; without consent the statutory procedure applies.</li>
        <li>After the third amendment it’s cleaner to draw up a new lease.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">When you need an amendment and when you don’t</H2>
      <Tabulka
        hlavicka={['Change', 'Is notice enough?', 'Amendment needed?']}
        radky={[
          ['Amount of advances for services', 'yes, if the lease provides for it', 'otherwise yes'],
          ['Rent amount by agreement', 'no', 'yes'],
          ['Extending a fixed term', 'no', 'yes'],
          ['Change in the number of occupants', 'the tenant gives notice', 'no'],
          ['Change of the landlord’s bank account', 'yes, written notice', 'no'],
          ['Adding another tenant', 'no', 'yes'],
          ['Change in the amount of the deposit', 'no', 'yes'],
        ]}
      />
      <P>
        The first row saves the most work. If the lease says the advances are set by a
        <OdkazHeslo slug="evidencni-list"> rent record sheet</OdkazHeslo> and the landlord may change them
        by written notice stating the reason, you don’t have to chase a signature after every annual
        statement.
      </P>

      <H2 id="co-patri">What goes in an amendment</H2>
      <Seznam>
        <Polozka><strong>Identification of the original lease</strong> — date of signing and the parties, so it’s clear what is being changed.</Polozka>
        <Polozka><strong>The amendment’s sequence number.</strong></Polozka>
        <Polozka><strong>The exact clause being changed</strong>, and its full new wording — not just “the amount changes”.</Polozka>
        <Polozka><strong>The effective date</strong> of the change.</Polozka>
        <Polozka><strong>A sentence stating that all other terms remain unchanged.</strong></Polozka>
        <Polozka><strong>Signatures of both parties</strong> and the date of signing.</Polozka>
      </Seznam>

      <H2 id="vzor">What an amendment looks like</H2>
      <Ramecek druh="vzor">
        <p><strong>Amendment No. 1 to the lease agreement dated 14 March 2025</strong></p>
        <p>
          The parties: [landlord] and [tenant], entered into a lease agreement on 14 March 2025 for
          flat No. 4, Opavská 3, Krnov. They have agreed on the following change:
        </p>
        <p>
          Article III(1) of the agreement is replaced with the following wording: “The rent is
          21,500 CZK per month and is payable by the 15th day of the relevant calendar month to the
          landlord’s account No. 123456789/0800.”
        </p>
        <p>
          This change takes effect on 1 January 2027. All other terms of the agreement remain
          unchanged. This amendment is made in two counterparts, each party receiving one.
        </p>
      </Ramecek>

      <H2 id="nejde">What an amendment can’t change, even if signed</H2>
      <P>
        An amendment is still just a contract, so it can’t get around what the law prohibits for flat
        leases:
      </P>
      <Seznam>
        <Polozka>Shorten the statutory <OdkazHeslo slug="vypovedni-doba">notice period</OdkazHeslo> or add grounds for termination beyond those in the law.</Polozka>
        <Polozka>Raise the <OdkazHeslo slug="jistota">security deposit</OdkazHeslo> together with any contractual penalty above three times the monthly rent.</Polozka>
        <Polozka>Exclude the tenant’s right to interest on the deposit.</Polozka>
        <Polozka>Prohibit registering permanent residence or taking a close person into the household.</Polozka>
      </Seznam>
      <P>
        Such terms are disregarded even if the tenant signs them. The rest of the amendment doesn’t
        fall with them, though — it remains valid.
      </P>

      <H2 id="chyby">Most common mistakes</H2>
      <Seznam cislovany>
        <Polozka><strong>Verbal agreement.</strong> “We agreed on the phone” is miserable to prove a year later.</Polozka>
        <Polozka><strong>An amendment without an effective date.</strong> Then the parties argue about when the new amount applies from.</Polozka>
        <Polozka><strong>A change described only as a difference.</strong> Instead of “the rent increases by 1,500 CZK”, write out the full new wording of the clause.</Polozka>
        <Polozka><strong>An extension signed after the term has expired.</strong> If the tenant kept living there in the meantime and you didn’t ask them to move out, the lease may have renewed itself after three months (for the same term, at most two years), and the amendment then covers something other than you think.</Polozka>
        <Polozka><strong>An amendment changing a clause that another amendment already changed.</strong> Always refer to the current wording.</Polozka>
      </Seznam>
      <P>
        If you want to raise the rent without the tenant’s consent, there’s no amendment and you have to
        follow the statutory route — I go through it in the article <OdkazClanek slug="zvyseni-najmu">How to raise the rent</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio you keep the lease with the specific property, including its term and payment
          breakdown. When an amendment changes the rent from a certain date, you enter the new amount and
          the monthly payments are recalculated accordingly — earlier months stay at the original amount,
          so your records match what was really owed.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5 October 2026" zdroje={META.zdroje} />
    </>
  )
}
