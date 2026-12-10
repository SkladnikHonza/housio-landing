import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'co-nelze-uctovat-najemnikovi',
  nadpis: 'What a Czech landlord can’t charge the tenant: repair fund, management, insurance',
  perex: 'The repair fund, the building manager’s fee, building insurance and property tax are not services and don’t belong in the tenant’s advance payments. Why that is, how to split the statement from the owners’ association, how to build these costs into the rent legally and what you risk if you get it wrong.',
  tema: 'najemne',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'sluzby', nadpis: 'What counts as services and what are the owner’s costs' },
    { id: 'zakaz', nadpis: 'Why you can’t just “add it to the advances”' },
    { id: 'predpis', nadpis: 'How to split the statement from the owners’ association' },
    { id: 'soud', nadpis: 'What the Supreme Court said about the repair fund' },
    { id: 'najemne', nadpis: 'How to build it into the rent legally' },
    { id: 'hrozi', nadpis: 'What you risk if you charge it as a service' },
  ],
  faq: [
    {
      otazka: 'Can a landlord ask the tenant to pay the repair fund?',
      odpoved: 'Not as an advance payment for services. The repair fund is the owner’s contribution to the management of the building, not a service connected with using the flat. The landlord can, however, take this cost into account in the amount of rent agreed with the tenant.',
    },
    {
      otazka: 'Does building insurance belong in the service charge statement?',
      odpoved: 'No. Building insurance is part of the management of the building, which the owner pays for. The Services Act doesn’t list it among services and it doesn’t belong in the tenant’s statement. The landlord can only reflect it in the rent.',
    },
    {
      otazka: 'Can I raise the tenant’s rent when the owners’ association increases the repair fund?',
      odpoved: 'Unilaterally only under the rules for rent increases. Either under an inflation or other clause in the lease, or by a proposal under § 2249 of the Civil Code, by at most 20% over three years and up to the level of comparable rent. Otherwise it can only be done by agreement.',
    },
    {
      otazka: 'Can the tenant claim back repair fund contributions paid in the advances?',
      odpoved: 'They can try, as a claim for unjust enrichment. The general limitation period is three years from when they learned of it, at most ten years. But the court looks at what the parties actually agreed, not just what they called the payment.',
    },
    {
      otazka: 'Who pays for inspections in the building, the tenant or the landlord?',
      odpoved: 'The Services Act states expressly that inspections of the building’s equipment and parts are not a cost of services. So you can’t put them into the advances for services. Inspections are the owner’s cost and can only be reflected in the rental through the amount of rent.',
    },
  ],
  zdroje: [
    '§ 2247, § 2249, § 2251 and § 2257 of the Civil Code (Act No. 89/2012 Coll.)',
    '§ 2 and § 3 of Act No. 67/2013 Coll., on services connected with the use of flats',
    '§ 10 of Government Regulation No. 366/2013 Coll., on the management of buildings and land',
    'Judgment of the Supreme Court of 6 November 2025, case no. 26 Cdo 331/2025',
    '§ 629, § 638 and § 2991 of the Civil Code',
  ],
}

export default function CoNelzeUctovatNajemnikovi() {
  return (
    <>
      <Perex>
        Every month the owners’ association (SVJ) sends you a statement for a few thousand crowns, and it’s tempting to forward
        the whole thing to the tenant as “services”. But part of that money covers costs the owner bears, and it doesn’t
        belong in the tenant’s advance payments. That doesn’t mean you have to pay it out of your own pocket. It just needs
        to be in the right column.
      </Perex>

      <Shrnuti>
        <li>The tenant pays only two things: rent and advance payments for services. You may not ask for anything else.</li>
        <li>The repair fund, the manager’s fee, building insurance, property tax and inspections are not services.</li>
        <li>You can legally include these costs in the amount of rent. Ideally right when you sign the lease.</li>
        <li>In 2025 the Supreme Court confirmed that the repair fund is not a service, but it can be part of the agreed (sub)rent.</li>
        <li>If you charge it as a service, you risk a dispute over repayment and a faulty statement.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="sluzby">What counts as services and what are the owner’s costs</H2>
      <P>
        Services connected with the use of a flat are listed in <Zakon>§ 3 of Act No. 67/2013 Coll.</Zakon> They are
        mainly:
      </P>
      <Seznam>
        <Polozka>supply of heat and central supply of hot water,</Polozka>
        <Polozka>supply of water and sewage disposal,</Polozka>
        <Polozka>operation of the lift,</Polozka>
        <Polozka>lighting and cleaning of the common areas of the building,</Polozka>
        <Polozka>removal of waste water and emptying of cesspits,</Polozka>
        <Polozka>reception of radio and television signal,</Polozka>
        <Polozka>operation and cleaning of chimneys,</Polozka>
        <Polozka>collection of municipal waste.</Polozka>
      </Seznam>
      <P>
        The list is not exhaustive, so you can agree on other services too. But it has to be a genuine service the tenant
        consumes, not a cost of owning the building. The law says expressly
        in <Zakon>§ 2(d)</Zakon> that costs of services <strong>do not include inspections of the building’s
        equipment and parts, depreciation of the building and other similar items</strong>.
      </P>
      <Tabulka
        hlavicka={['Service, can go in the advances', 'Owner’s cost, doesn’t belong in the advances']}
        radky={[
          ['Heating and hot water', 'Contribution to the repair fund (for building management)'],
          ['Cold water and sewage', 'Manager’s fee, fees of the association’s committee'],
          ['Lift (operation)', 'Building insurance'],
          ['Cleaning and lighting of common areas', 'Property tax'],
          ['Waste collection', 'Inspections, depreciation, repairs of the building'],
          ['Shared aerial, chimney', 'Costs of preparing and delivering the statement'],
        ]}
      />
      <P>
        The last item on the right also comes from the law: under <Zakon>§ 7(4) of Act No. 67/2013 Coll.</Zakon> the
        costs of preparing and delivering the statement may not be included in the costs of services. If you pay a company
        to prepare the statement, that’s your cost.
      </P>

      <H2 id="zakaz">Why you can’t just “add it to the advances”</H2>
      <P>
        The key provision is <Zakon>§ 2251 of the Civil Code</Zakon>. The tenant pays rent and, together
        with it, advances or costs for the services you provide. And subsection 2 adds that
        <strong> the landlord may not require any other payments from the tenant</strong>, whether as a deposit
        or otherwise.
      </P>
      <P>
        So the tenant can pay you only two categories of money:
      </P>
      <Seznam>
        <Polozka>
          <strong><OdkazHeslo slug="najemne">Rent</OdkazHeslo></strong>, the amount of which you agree on.
          It’s your money, you don’t account for any of it and you pay tax on it.
        </Polozka>
        <Polozka>
          <strong><OdkazHeslo slug="zalohy-na-sluzby">Advance payments for services</OdkazHeslo></strong>, which
          you settle once a year against the actual costs. You refund any overpayment and collect any
          shortfall.
        </Polozka>
      </Seznam>
      <P>
        The repair fund, building management and insurance are not the tenant’s consumption but care of property that
        you own. This also covers your duty under <Zakon>§ 2257 of the Civil Code</Zakon> to keep the flat and building
        fit for use. The tenant pays only for routine maintenance
        and <OdkazClanek slug="drobne-opravy">minor repairs (drobné opravy)</OdkazClanek>.
      </P>
      <P>
        Property tax (daň z nemovitých věcí) is paid by the owner by law. You can’t recharge it to the tenant as a separate
        payment, for the same reason as the repair fund.
      </P>

      <H2 id="predpis">How to split the statement from the owners’ association</H2>
      <P>
        The statement of advance payments from the association or building manager usually contains both at once. Part is
        contributions to <OdkazHeslo slug="svj">building management</OdkazHeslo> under <Zakon>§ 1180 of the Civil Code</Zakon>,
        part is advances for services. <Zakon>Government Regulation No. 366/2013 Coll.</Zakon> expressly lists building
        insurance among the contracts concluded as part of building management.
      </P>
      <Ramecek druh="priklad">
        <p>
          <strong>Monthly statement from the association: 4,200 CZK.</strong>
        </p>
        <p>
          <strong>Owner’s costs:</strong> repair fund 1,800 + manager’s and committee fees 250
          + building insurance 150 = <strong>2,200 CZK</strong>. These stay with you, 26,400 CZK a year.
        </p>
        <p>
          <strong>Services:</strong> heating 1,200 + water 500 + lift 100 + cleaning 120 + lighting
          and aerial 80 = <strong>2,000 CZK</strong>. These are the advances you ask the tenant for
          and settle with them once a year.
        </p>
        <p>
          If the tenant pays 15,000 CZK in rent and 2,000 CZK in advances, it all adds up cleanly. The repair fund
          and management are built into the rent however you calculate them. The lease tells the tenant clearly
          what they are paying.
        </p>
      </Ramecek>
      <P>
        When the association changes the advances for services, you can change the tenant’s advances. Under
        {' '}<Zakon>§ 4(4) of Act No. 67/2013 Coll.</Zakon> you can do so to the extent of the change in the price of the
        service or for other legitimate reasons, at the earliest from the month after delivery of a written, properly
        reasoned notice. This rule doesn’t apply to an increase in the repair fund, because it isn’t a
        service. How to put together the statement is covered in the article
        on the <OdkazClanek slug="vyuctovani-sluzeb">service charge statement</OdkazClanek>.
      </P>

      <H2 id="soud">What the Supreme Court said about the repair fund</H2>
      <P>
        The Supreme Court (Nejvyšší soud) dealt with the issue in its judgment of 6 November 2025,
        case no. <strong>26 Cdo 331/2025</strong>. It concerned the subletting of a cooperative flat. Besides the sub-rent,
        the subtenants paid advances in which the repair fund and payments to the cooperative for running the building
        were hidden. They later sued to get the money back, and the courts of first and second instance agreed with them,
        saying these were not services.
      </P>
      <P>
        The Supreme Court overturned those judgments and sent the case back for a new hearing. From the reasoning:
      </P>
      <Seznam>
        <Polozka>
          Payments to the repair fund and for running the building <strong>are not services</strong> within the meaning of
          Act No. 67/2013 Coll., even though the list of services is not exhaustive.
        </Polozka>
        <Polozka>
          If the parties agree on it, they can be <strong>part of the sub-rent</strong>, not
          payments for services.
        </Polozka>
        <Polozka>
          An incorrect label in the contract does not in itself make the arrangement invalid. What matters is
          the parties’ actual intention, i.e. whether the subtenants knew they were paying the repair fund.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          The judgment concerns the subletting of a cooperative flat, where the parties have more contractual freedom. In an
          ordinary lease of a flat from its owner, the ban on other payments under § 2251 of the Civil Code also applies. So
          don’t take from the judgment that “if it’s labelled wrongly, nothing happens”. Take from it that the repair fund
          doesn’t belong in services and that the safe route is to have it expressly in the rent.
        </p>
      </Ramecek>

      <H2 id="najemne">How to build it into the rent legally</H2>
      <H3>In a new lease</H3>
      <P>
        In a new lease, the amount of rent is a matter of agreement. Work out the owner’s annual costs, i.e. the repair
        fund, management, insurance, property tax and a reserve for repairs, and build them into the amount
        you ask for. How to arrive at a sensible figure is covered in the article
        on <OdkazClanek slug="vyse-najemneho">setting the rent</OdkazClanek>, and you can check the return
        in the <OdkazKalkulacka slug="vynos-z-pronajmu">rental yield calculator</OdkazKalkulacka>.
      </P>
      <Ramecek druh="vzor">
        <p>
          “The rent is 15,000 CZK per month. The rent also includes the landlord’s costs of managing the building,
          in particular the contribution to the repair fund, the manager’s fee and building insurance. In addition to the rent,
          the tenant pays monthly advances for services of 2,000 CZK, which the landlord will settle in accordance with
          Act No. 67/2013 Coll.”
        </p>
      </Ramecek>
      <P>
        You don’t have to break down the components of the rent in the lease. If you do, the tenant knows exactly what they
        are paying for and you avoid arguments later. But never put the repair fund in the table of advances for services.
      </P>
      <H3>During the tenancy</H3>
      <P>
        If the association raises the repair fund while a lease is running, you can’t simply add the difference to the
        advances. That leaves these ways to raise the rent:
      </P>
      <Seznam>
        <Polozka>
          <strong>A clause in the lease.</strong> Under <Zakon>§ 2248 of the Civil Code</Zakon> you can agree on
          an annual rent increase, typically by inflation. That’s why it pays to have one.
        </Polozka>
        <Polozka>
          <strong>A proposal under § 2249 of the Civil Code.</strong> If increases are neither agreed nor excluded,
          you can propose in writing an increase up to the level of comparable rent in the area, but by at most
          20% over three years and no sooner than 12 months after the last increase.
        </Polozka>
        <Polozka>
          <strong>After building works under § 2250 of the Civil Code.</strong> If the works permanently improve the flat
          or building or save energy, you can agree on an increase of at most 10% of the reasonably
          incurred costs per year.
        </Polozka>
        <Polozka>
          <strong>Agreement.</strong> Explain to the tenant what has changed and sign
          an<OdkazClanek slug="dodatek-ke-smlouve"> amendment</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        The detailed procedure, including deadlines, is in the article
        on <OdkazClanek slug="zvyseni-najmu">raising the rent</OdkazClanek>.
      </P>

      <H2 id="hrozi">What you risk if you charge it as a service</H2>
      <Seznam>
        <Polozka>
          <strong>A claim for repayment.</strong> Whatever the tenant paid without a legal basis, they can claim
          back as unjust enrichment under <Zakon>§ 2991 of the Civil Code</Zakon>. The limitation period is three years
          from when they learned or should have learned of it, but at most ten years from the enrichment.
          For intentional enrichment, up to fifteen years (<Zakon>§ 629 and § 638 of the Civil Code</Zakon>).
        </Polozka>
        <Polozka>
          <strong>A faulty statement.</strong> The service charge statement must show the actual costs for
          each service. The repair fund has no place in it, and the tenant can raise objections to the statement under § 8 of Act No. 67/2013 Coll.
        </Polozka>
        <Polozka>
          <strong>Tax confusion.</strong> Money for the repair fund is your rental income, and the repair fund
          you pay to the association is your expense. If you have it among the advances, it’s easy to mix things up
          in your tax return. How the repair fund is claimed is explained in the article
          on <OdkazClanek slug="vydaje-z-pronajmu">actual expenses for a rental</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        If you’ve been charging the repair fund in the advances so far, fix it from the next billing period. Agree
        with the tenant on an amendment where the total amount stays the same and the repair fund simply moves from the advances
        to the rent. The tenant pays nothing extra and your lease is in order.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio, every monthly payment has a schedule with rent and advances listed separately. The annual service
          charge statement then works only with the advances and comes out as a document for the tenant, including a recommended new
          advance for the next year.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 December 2026" zdroje={META.zdroje} />
    </>
  )
}
