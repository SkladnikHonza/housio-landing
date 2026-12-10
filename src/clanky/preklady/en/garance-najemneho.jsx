import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'garance-najemneho',
  nadpis: 'Rent guarantee from the Czech state: is renting via a housing contact point worth it?',
  perex: 'Since 2026 the Housing Support Act has been in force, and with it guaranteed housing: an authorised provider guarantees your rent, services and damage if you rent to a household in housing need. How it really works, how much the guarantee covers, what the catches are and how to get started.',
  tema: 'najemne',
  datum: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'co-to-je', nadpis: 'What guaranteed housing is' },
    { id: 'kdo-ruci', nadpis: 'Who guarantees it: not the contact point, but the provider' },
    { id: 'rozsah', nadpis: 'What the guarantee covers and how much' },
    { id: 'podminky', nadpis: 'Conditions: rent cap and length of contracts' },
    { id: 'postup', nadpis: 'Step by step' },
    { id: 'plusy-minusy', nadpis: 'Pros and cons for a small landlord' },
  ],
  faq: [
    {
      otazka: 'Does the state guarantee my rent directly?',
      odpoved: 'Not directly. The guarantee comes from an authorised provider with whom you sign a cooperation agreement. That can be a municipality, a social services provider, or an estate agency or property management company authorised by the region. The state funds the providers through contributions paid via the region.',
    },
    {
      otazka: 'How much does the guarantee cover?',
      odpoved: 'The law sets a minimum: in total at least twice the maximum permissible rent valid when the cooperation agreement is signed. You can agree on more with the provider. The guarantee covers only the part of the debt not covered by the deposit or insurance.',
    },
    {
      otazka: 'Can I ask market rent for the flat?',
      odpoved: 'Only up to the maximum permissible rent. The Ministry for Regional Development calculates it from asking prices or the rent price map at least once a year and publishes it on its website. You may not raise the rent in the first year of the lease, and for the duration of the cooperation agreement it may not rise above the cap.',
    },
    {
      otazka: 'How long am I committing for?',
      odpoved: 'With guaranteed tenancy, the cooperation agreement is signed for at least two years or for an indefinite period, and the lease for a fixed term of at least one year. With sublet housing, you rent the flat to the provider for a fixed term of at least two years.',
    },
    {
      otazka: 'What if the tenant doesn’t pay and I don’t report it to the provider?',
      odpoved: 'The cooperation agreement must oblige you to report late payments and complaints within 15 days at the latest. If you miss the deadline, the guarantee is reduced by the amount the tenant was in arrears with. Keeping an eye on payments is therefore a condition, not a recommendation.',
    },
    {
      otazka: 'Where can I find out who provides guaranteed housing in my district?',
      odpoved: 'At the housing contact point, which since September 2026 has been at the municipal office of every municipality with extended powers, and in Prague at the offices of the city districts. Authorisations for providers are granted by the regional authority, so the region has the information too.',
    },
  ],
  zdroje: [
    'Act No. 175/2025 Coll., on housing support, in particular § 9 and § 41 to § 53',
    'Act No. 129/2026 Coll., amendment to the Housing Support Act (effective from 1 September 2026)',
    'Ministry for Regional Development: step-by-step guide Bydlení s garancí; page Zákon o podpoře bydlení at mmr.gov.cz',
    '§ 2295 of the Civil Code',
  ],
}

export default function GaranceNajemneho() {
  return (
    <>
      <Perex>
        “The state will guarantee your rent.” That’s how the Housing Support Act has been described ever since its first
        draft appeared. The truth is a bit more complicated. The guarantee exists, but it isn’t given by a government office
        and you won’t get it for just any tenant. Here’s how guaranteed housing works from 2026,
        what you get out of it and when it’s worth it.
      </Perex>

      <Shrnuti>
        <li>The Housing Support Act No. 175/2025 Coll. has applied since 1 January 2026, and the major amendment No. 129/2026 Coll. since 1 September 2026.</li>
        <li>The guarantee isn’t given by the contact point but by an authorised provider: a municipality, a social service, or an estate agency or property management company.</li>
        <li>The guarantee covers rent, services, damage and compensation for a flat not vacated, in total at least twice the maximum permissible rent.</li>
        <li>You pay for it with lower rent (a cap), a longer commitment and a duty to report debts within 15 days.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">What guaranteed housing is</H2>
      <P>
        The Housing Support Act (zákon o podpoře bydlení) introduces several “housing support measures” for households
        in housing need. Two of them, which the Ministry for Regional Development (Ministerstvo pro místní rozvoj, MMR) collectively
        calls <strong>guaranteed housing (bydlení s garancí)</strong>, involve private flats:
      </P>
      <Tabulka
        hlavicka={['', 'Guaranteed tenancy (bydlení s ručením)', 'Sublet housing (podnájemní bydlení)']}
        radky={[
          ['Who you rent to', 'directly to a registered household', 'to the provider, who sublets the flat to a household'],
          ['Your contracts', 'cooperation agreement with the provider + lease with the household', 'lease with the provider'],
          ['Who pays you rent', 'the tenant directly, or via the provider (as agreed)', 'the provider'],
          ['Minimum length', 'cooperation 2 years, fixed-term lease of at least 1 year', 'fixed-term lease to the provider of at least 2 years'],
          ['Your security', 'the provider’s guarantee', 'the tenant is the provider, not the household'],
        ]}
      />
      <P>
        The tenant isn’t just anyone. It’s a household that has a registered need for a housing support measure.
        Since September 2026, the Labour Office of the Czech Republic (Úřad práce ČR) decides on registration, preceded by
        counselling at the housing contact point. The household also often comes with housing assistance:
        a social worker who works with them over the long term to help them keep their home.
      </P>

      <H2 id="kdo-ruci">Who guarantees it: not the contact point, but the provider</H2>
      <P>
        This is where most of the confusion lies. The <strong>housing contact point (kontaktní místo pro bydlení)</strong> is
        the municipal office of a municipality with extended powers (since 1 September 2026 all of them, in Prague 22 offices
        of city districts). It advises anyone who has a housing problem and coordinates support measures. But it doesn’t run
        flats itself and doesn’t guarantee your rent.
      </P>
      <P>
        The guarantee comes from the <strong>provider (poskytovatel)</strong>, i.e. someone authorised by the regional authority.
        Under the law, that can be a registered social services provider, an estate agency or property management
        company with at least three years’ experience in the field, a municipality, a city district or a region. Authorisations
        of a larger scope (from 11 flats) are held by municipalities, regions and experienced providers.
      </P>
      <P>
        The provider receives <strong>contributions</strong> for this from the region out of state money, and uses them to
        cover shortfalls and damage too. So the “state guarantee” is a guarantee from the provider, funded by
        the state. The practical consequence for you: the guarantee is only as solid as the provider
        you sign with.
      </P>
      <Ramecek druh="pozor">
        <p>
          As a private landlord, you can’t sign up to the system on your own. The flat is entered into the register of flats
          by the provider, with your written consent. Without a provider in your district, there’s no
          guarantee.
        </p>
      </Ramecek>

      <H2 id="rozsah">What the guarantee covers and how much</H2>
      <P>
        The cooperation agreement obliges the provider to pay you the supported person’s debts
        (<Zakon>§ 42 of the Housing Support Act</Zakon>):
      </P>
      <Seznam>
        <Polozka><strong>rent,</strong></Polozka>
        <Polozka><strong>costs of services</strong> (advances, a shortfall from the statement),</Polozka>
        <Polozka>
          <strong>compensation under § 2295 of the Civil Code</strong>, i.e. an amount equal to the rent
          for the time the tenant didn’t hand over the flat after the lease ended,
        </Polozka>
        <Polozka><strong>damage to the flat or its furnishings.</strong></Polozka>
      </Seznam>
      <H3>Amount of the guarantee</H3>
      <P>
        The law sets only a minimum: in total <strong>at least twice the maximum permissible
        rent</strong> valid on the day the cooperation agreement is signed. You can agree on more with the provider;
        it depends on their terms. The guarantee also applies only to the part of the debt
        not covered by the <OdkazClanek slug="jistota-kauce">deposit</OdkazClanek> or insurance.
        The provider also guarantees debts that arose while the agreement was in force, even after it has ended.
      </P>
      <Ramecek druh="priklad">
        <p>
          A 50 m² flat in a district where the maximum permissible rent works out at 260 CZK/m² (the figure is purely
          illustrative; the real one is published by the MMR). The rent cap is 13,000 CZK. The statutory minimum
          guarantee is 26,000 CZK. The tenant stops paying, the debt after three months is 39,000 CZK and you hold
          a deposit of 26,000 CZK. The deposit is set off first, and the provider pays the remaining 13,000 CZK.
        </p>
      </Ramecek>
      <H3>Watch the 15 days</H3>
      <P>
        If the tenant pays you directly, the cooperation agreement must oblige you to notify
        the provider of every late payment and every complaint <strong>within 15
        days at the latest</strong> (<Zakon>§ 43</Zakon>). If you miss it, the guarantee is reduced by the amount
        the tenant was in arrears with. You must also report a change in the rent within 15 days. Anyone who checks
        payments once a quarter will lose part of the guarantee.
      </P>

      <H2 id="podminky">Conditions: rent cap and length of contracts</H2>
      <H3>Maximum permissible rent</H3>
      <P>
        When the lease is signed, the rent may not exceed the <strong>maximum permissible rent (nejvyšší přípustné nájemné)</strong>
        {' '}(<Zakon>§ 9</Zakon>). It’s calculated as the floor area of the flat multiplied by the rent figure
        that the Ministry for Regional Development sets at least once a year from asking rents
        or from the Ministry of Finance’s rent price map. The figures are set for the individual districts of municipalities
        with extended powers and size categories of flats; Prague has a single figure. They are published by
        the MMR on its website.
      </P>
      <P>
        The cap is meant to be close to the usual local rent. But for a flat that is above average on the market,
        you’ll get less than you would on the open market. Compare it with what the
        article on <OdkazClanek slug="vyse-najemneho">setting the rent</OdkazClanek> shows.
      </P>
      <H3>Raising the rent</H3>
      <Seznam>
        <Polozka>in the <strong>first year of the lease</strong> you may not raise the rent,</Polozka>
        <Polozka>for the entire duration of the cooperation agreement the rent may not rise above the maximum permissible rent,</Polozka>
        <Polozka>
          otherwise the usual rules for <OdkazClanek slug="zvyseni-najmu">raising the rent</OdkazClanek> under
          the Civil Code apply.
        </Polozka>
      </Seznam>
      <H3>The flat and length of contracts</H3>
      <Seznam>
        <Polozka>the flat must meet basic functional standards and pass an on-site inspection,</Polozka>
        <Polozka>you must not owe anything to the owners’ association or building manager for the repair fund or services,</Polozka>
        <Polozka>the location of the flat must not deepen social exclusion in the area,</Polozka>
        <Polozka>
          the cooperation agreement for at least 2 years or for an indefinite period, the lease
          for a <OdkazHeslo slug="doba-urcita">fixed term</OdkazHeslo> of at least 1 year,
        </Polozka>
        <Polozka>with sublet housing, a fixed-term lease to the provider of at least 2 years.</Polozka>
      </Seznam>

      <H2 id="postup">Step by step</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Find out who provides guaranteed housing in your district.</strong> Ask at
          the housing contact point at the office of the municipality with extended powers, or at the regional
          authority, which grants the authorisations.
        </Polozka>
        <Polozka>
          <strong>Agree on the terms.</strong> Guaranteed tenancy or sublet housing? How large a
          guarantee, who takes care of repairs, does the tenant pay you directly or via the provider? The
          cooperation agreement should cover all of this.
        </Polozka>
        <Polozka>
          <strong>Entering the flat in the register.</strong> The provider submits it with your written consent,
          photos and details of the flat. You prove you have no debts to the owners’ association. The documents and the flat
          are then checked on site. The flat doesn’t have to be empty at that point.
        </Polozka>
        <Polozka>
          <strong>Choosing a household.</strong> The provider finds you a tenant from the register free of charge,
          in cooperation with the contact point and the housing assistance.
        </Polozka>
        <Polozka>
          <strong>Signing the contracts.</strong> A cooperation agreement with the provider and a lease
          with the household, or for sublet housing a lease with the provider. Also go through
          the usual essentials of a <OdkazClanek slug="najemni-smlouva">lease agreement</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>The tenancy runs.</strong> You keep an eye on payments and report late payments and complaints within 15 days.
          The provider informs you within 15 days of problems it learns about otherwise, and of how complaints were dealt with
          within 5 working days.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          The system is new. Providers have been applying for authorisation since January 2026, and the ministry itself expected
          the first households to move into flats in September 2026 at the earliest. So in many districts the
          provider is only just starting out, or there isn’t one yet. Have the specific terms, which go beyond the law and
          differ by provider, confirmed in writing.
        </p>
      </Ramecek>

      <H2 id="plusy-minusy">Pros and cons for a small landlord</H2>
      <Tabulka
        hlavicka={['What you get', 'What you give in return']}
        radky={[
          ['a guarantee for rent, services, damage and a flat not vacated', 'rent at most up to the cap, no increase in the first year'],
          ['the provider finds you a tenant free of charge', 'you don’t choose the tenant completely freely; it’s a household in housing need'],
          ['assistance that tackles problems with the household before they turn into debt', 'a commitment of at least 1 to 2 years'],
          ['with sublet housing you deal only with the provider', 'a duty to report late payments and complaints within 15 days, otherwise the guarantee is reduced'],
          ['a stable tenancy without searching for new tenants', 'the guarantee is capped and may not be enough for major damage'],
        ]}
      />
      <H3>When it makes sense</H3>
      <Seznam>
        <Polozka>the flat is fairly average and market rent isn’t far from the cap,</Polozka>
        <Polozka>it stands empty or tenants change often,</Polozka>
        <Polozka>you want a stable tenancy for years and don’t mind working with a social worker,</Polozka>
        <Polozka>there’s a provider you trust in your district.</Polozka>
      </Seznam>
      <H3>When it probably doesn’t</H3>
      <Seznam>
        <Polozka>an above-standard flat where the cap would cut the rent significantly,</Polozka>
        <Polozka>a flat you’ll need for yourself or want to sell within two years,</Polozka>
        <Polozka>you don’t have the capacity to monitor payments and report debts on time.</Polozka>
      </Seznam>
      <P>
        Whatever you decide, the basics stay the same: <OdkazClanek slug="provereni-najemnika">screen
        the tenant</OdkazClanek>, hold a reasonable deposit and know
        what to do when <OdkazClanek slug="neplatici-najemnik">a tenant doesn’t pay</OdkazClanek>.
        A guarantee reduces the risk, but it doesn’t take over managing the flat for you.
      </P>

      <Ramecek druh="housio">
        <p>
          The 15-day deadline for reporting a debt is exactly where the guarantee gets lost. For each tenancy, Housio keeps
          a payment schedule and the debt history month by month, and on paid plans it emails you when the rent doesn’t arrive. When you report to the provider, you have the numbers at hand.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 December 2026" zdroje={META.zdroje} />
    </>
  )
}
