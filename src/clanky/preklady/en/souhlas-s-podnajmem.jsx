import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'souhlas-s-podnajmem',
  nadpis: 'Consent to sublet in Czechia: stay silent for a month and you’ve agreed',
  perex: 'Your tenant asked in writing for consent to sublet and you put it off. After a month, consent applies even though you signed nothing. How the deadline works, when it doesn’t run, and what to write when you want to consent — but with conditions.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 7,
  sekce: [
    { id: 'lhuta', nadpis: 'A month of silence means consent' },
    { id: 'kdy-nebezi', nadpis: 'When the deadline doesn’t run' },
    { id: 'odmitnout', nadpis: 'How to refuse consent' },
    { id: 'podminky', nadpis: 'Consent with conditions' },
    { id: 'co-dal', nadpis: 'What to watch with a sublease' },
  ],
  faq: [
    {
      otazka: 'Does consent really apply if I don’t answer the request?',
      odpoved: 'Yes. Under § 2275(2) of the Civil Code, consent is deemed given if the landlord does not respond to a written request within one month. The exception is when a ban on subletting was agreed in the lease.',
    },
    {
      otazka: 'Does the request for consent have to be in writing?',
      odpoved: 'Yes, the law requires written form for both the request and the consent. So an oral request doesn’t start the one-month deadline — but relying on that is risky, because email is usually considered written form.',
    },
    {
      otazka: 'Can I ban subletting completely in the lease?',
      odpoved: 'A ban on subletting can be agreed, and it has the effect of disabling the rule on tacit consent. It doesn’t, however, apply to subletting part of a flat the tenant lives in permanently themselves — that right comes directly from the law.',
    },
    {
      otazka: 'From when is the month counted?',
      odpoved: 'From delivery of the request, not from when it was sent. If the tenant sends the request by email, the deadline runs from the moment it reached your sphere — in practice from delivery to your inbox, not from when you read it.',
    },
    {
      otazka: 'What if I give consent and the subtenant wrecks the flat?',
      odpoved: 'The tenant is liable to you, not the subtenant. You have no contractual relationship with the subtenant, so you deal with the damage through the tenant and can claim it from the deposit. This applies regardless of whether you gave consent or not.',
    },
  ],
  zdroje: ['§ 2274 to § 2278 of the Civil Code'],
}

export default function SouhlasSPodnajmem() {
  return (
    <>
      <Perex>
        Most landlords don’t know they have to answer a request to sublet. The law answers for them —
        and it answers yes.
      </Perex>

      <Shrnuti>
        <li>Both the request and the consent must be in writing.</li>
        <li>If you don’t answer within a month, consent is deemed given.</li>
        <li>An agreed ban on subletting disables this rule.</li>
        <li>Subletting part of a flat the tenant lives in doesn’t require consent at all.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="lhuta">A month of silence means consent</H2>
      <P>
        <Zakon>§ 2275</Zakon>(2) is short and has an unpleasant outcome for landlords: both the request
        for consent and the consent itself require written form, and if the landlord doesn’t respond to
        the request within one month, <strong>consent is deemed given</strong>.
      </P>
      <P>
        So it’s not that you have a right to stay silent. In this case, silence is consent.
      </P>
      <Ramecek druh="priklad">
        <p>
          On 3 March you get an email: “I’ve moved to Brno for work and would like to sublet the flat to
          a colleague until the end of the lease. I’m asking for your consent.” You don’t reply because
          you want to think it over, and then you forget about it.<br />
          On 4 April consent is given. The tenant can sublet the flat and there’s nothing you can do —
          you can no longer object that they sublet without consent.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          The deadline runs from <strong>delivery</strong> of the request, not from when you read it. An
          email delivered to an inbox you check once a fortnight starts the deadline all the same.
        </p>
      </Ramecek>

      <H2 id="kdy-nebezi">When the deadline doesn’t run</H2>
      <Tabulka
        hlavicka={['Situation', 'Does the one-month deadline run?']}
        radky={[
          ['Request to sublet the whole flat, no ban in the lease', 'yes — silence = consent'],
          ['A ban on subletting is agreed in the lease', 'no — silence doesn’t create consent'],
          ['Subletting part of the flat, the tenant lives there', 'consent isn’t required at all'],
          ['Oral request', 'the law requires written form'],
        ]}
      />
      <P>
        The second row is why it pays to have a ban on subletting in the lease — even if you know you’ll
        probably give consent. The point isn’t to make subletting impossible; it’s to make sure your
        response decides it, not the calendar.
      </P>
      <P>
        The third row is a reminder of what a ban never covers: subletting part of a flat the tenant
        lives in permanently themselves is allowed directly by <Zakon>§ 2274</Zakon>. The differences
        between the two situations are covered in the <OdkazClanek slug="podnajem">article on subletting</OdkazClanek>.
      </P>

      <H2 id="odmitnout">How to refuse consent</H2>
      <P>
        The law doesn’t require you to give reasons for refusing. It’s enough to respond within the
        deadline, in writing. In practice, though, giving a reason pays off — it makes it less likely the
        tenant will do it anyway.
      </P>
      <Ramecek druh="vzor">
        <p>
          “In response to your request of 3 March 2026 for consent to sublet the flat, I hereby inform you
          that I do not grant consent. The lease was concluded with regard to you personally and does not
          envisage the flat being let to a third party. Please note that subletting the flat without the
          landlord’s consent is a serious breach of the tenant’s obligations under § 2276 of the Civil
          Code.”
        </p>
      </Ramecek>
      <P>
        Send it in a way that lets you prove delivery. For email, keep the sent message; for a letter,
        send it by registered post.
      </P>

      <H2 id="podminky">Consent with conditions</H2>
      <P>
        Between “yes” and “no” there’s a third option people don’t use: consent for a specific person
        under specific conditions. It’s usually more sensible than refusing — a tenant who has moved out
        will use the flat somehow either way.
      </P>
      <Ramecek druh="vzor">
        <p>
          “I grant consent to subletting the flat to Mr Jan Novák, born …, for the period until the end
          of the lease. The consent applies exclusively to the named person; subletting to any other
          person requires new consent. The tenant remains liable to the landlord for fulfilling all
          obligations under the lease, including payment of rent and compensation for damage. The tenant
          shall provide the landlord with a copy of the sublease agreement within 14 days of its
          conclusion.”
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>A specific person.</strong> General consent “to subletting” takes away your control
          over who rotates through the flat.
        </Polozka>
        <Polozka>
          <strong>Limited to the term of the lease.</strong> Under <Zakon>§ 2277</Zakon> the sublease
          ends with the lease anyway, but having it in writing is clearer — especially for the subtenant,
          who will see the agreement.
        </Polozka>
        <Polozka>
          <strong>A copy of the sublease agreement.</strong> You’ll know how much people are paying to
          live in your flat and who is there.
        </Polozka>
      </Seznam>

      <H2 id="co-dal">What to watch with a sublease</H2>
      <Seznam>
        <Polozka>
          <strong>Advance payments for services.</strong> If the number of occupants changes, they stop
          fitting. You
          <OdkazHeslo slug="rozuctovani"> split</OdkazHeslo> water and waste by number of occupants, and
          an underpayment is harder to recover than a higher advance.
        </Polozka>
        <Polozka>
          <strong>The deposit covers the tenant’s debt.</strong> Legally the subtenant owes you nothing —
          they owe the tenant. So from the <OdkazClanek slug="jistota-kauce">deposit</OdkazClanek> you
          deduct what the tenant owes, including damage caused by the subtenant.
        </Polozka>
        <Polozka>
          <strong>Don’t treat the subtenant as a tenant.</strong> Don’t accept payments from them
          directly and don’t agree terms of use with them. It could create the impression that a lease
          relationship has arisen between you.
        </Polozka>
        <Polozka>
          <strong>Short-term accommodation isn’t a sublease.</strong> It’s an accommodation service with
          different obligations and is excluded separately in the lease — see
          the <OdkazClanek slug="kratkodoby-pronajem">article on short-term rentals</OdkazClanek>.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Store the consent to sublet and the sublease agreement with the lease in Housio. Two years from
          now, when the question comes up of who actually lived in the flat and since when, it’ll be the
          only place you can find it.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 October 2026" zdroje={META.zdroje} />
    </>
  )
}
