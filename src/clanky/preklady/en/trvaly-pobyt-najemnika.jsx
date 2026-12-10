import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'trvaly-pobyt-najemnika',
  nadpis: 'Tenant’s permanent residence in Czechia: who can register and how to cancel it',
  perex: 'A tenant can register their permanent residence at the flat even without your consent; the lease is enough. What that means for you, how to find out who is registered at the address, and how to cancel a former tenant’s permanent residence when they moved out and didn’t re-register.',
  tema: 'kdo-bydli',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-znamena', nadpis: 'What permanent residence means and what it doesn’t' },
    { id: 'prihlaseni', nadpis: 'Registration: the lease is enough' },
    { id: 'kdo-je-hlasen', nadpis: 'How to find out who is registered at the address' },
    { id: 'zruseni', nadpis: 'Cancelling permanent residence after the lease ends' },
    { id: 'posta-exekutor', nadpis: 'Post and bailiffs at a former tenant’s address' },
    { id: 'smlouva', nadpis: 'What to agree in the lease' },
  ],
  faq: [
    {
      otazka: 'Can a tenant register permanent residence without the landlord’s consent?',
      odpoved: 'Yes. At the registration office, it’s enough for them to show proof of their right to use the flat, typically the lease. Only someone without such proof needs your consent, for example the tenant’s partner who isn’t on the lease.',
    },
    {
      otazka: 'Does permanent residence give the tenant the right to live in the flat?',
      odpoved: 'No. The Population Register Act states expressly that registering permanent residence confers no rights to the building or in relation to its owner. Whether they may live in the flat is decided by the lease, not by an entry in the population register.',
    },
    {
      otazka: 'How do I find out who has permanent residence in my flat?',
      odpoved: 'By a written request to the registration office, i.e. the municipal office for the building’s address. The office will tell the owner of the building the name and date of birth of Czech citizens registered at the address. The fee is 30 CZK for the first page of the extract and 10 CZK for each additional page. But the register records residence by building, not by individual flat.',
    },
    {
      otazka: 'How much does it cost to cancel a former tenant’s permanent residence?',
      odpoved: 'The administrative fee is 100 CZK for each person named in the application. You submit the application at the registration office and must prove that the lease has ended and that the person really doesn’t use the flat.',
    },
    {
      otazka: 'Can a bailiff seize my belongings in a flat where a debtor has permanent residence?',
      odpoved: 'A bailiff can list movable property in the place where the debtor stays. If they list your belongings, you have 30 days from when you learned of the listing to apply for the items to be removed from it. You prove ownership with, for example, a purchase contract or an invoice.',
    },
    {
      otazka: 'Can I ban the tenant in the lease from registering permanent residence?',
      odpoved: 'Not effectively. To register, the office only needs proof of the right to use the flat, and the lease is exactly that. It’s more sensible to agree that the tenant will register elsewhere without delay after the lease ends.',
    },
  ],
  zdroje: [
    '§ 10 and § 12 of Act No. 133/2000 Coll., on the population register',
    'Act No. 634/2004 Coll., on administrative fees (fee for cancelling the permanent residence entry)',
    'Public Administration Portal: Disclosure of data at the request of the building owner; Cancellation of the permanent residence entry on application',
    '§ 68 of Act No. 120/2001 Coll., the Enforcement Code',
  ],
}

export default function TrvalyPobytNajemnika() {
  return (
    <>
      <Perex>
        The tenant moved out a year ago, but envelopes from the bank keep arriving at the flat
        and once a bailiff rang the bell. Permanent residence (trvalý pobyt) is one of the most misunderstood things in renting:
        landlords fear it more than they need to, yet forget to deal with it after the lease
        ends. What permanent residence really means, who can have it and how to get rid of it.
      </Perex>

      <Shrnuti>
        <li>Permanent residence is a register entry. It gives the tenant no right to stay in the flat.</li>
        <li>To register, the lease is enough for them; they don’t need your consent.</li>
        <li>The registration office will tell you on written request who is registered at the address. But the register records the building, not the flat.</li>
        <li>After the lease ends, you can apply to cancel the permanent residence. The fee is 100 CZK per person.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-znamena">What permanent residence means and what it doesn’t</H2>
      <P>
        Permanent residence is the address a citizen has recorded in the population register. Authorities
        deliver post there, and it determines things like the locally competent office or the polling district. Everyone can
        have only one place of permanent residence, in a building with a descriptive or registration number
        that is intended for housing, accommodation or recreation.
      </P>
      <P>
        For a landlord, one sentence of the law matters most. <Zakon>§ 10(2)</Zakon> of the Population
        Register Act (zákon o evidenci obyvatel) says that registering permanent residence <strong>confers no rights
        to the building or in relation to its owner</strong>.
      </P>
      <Tabulka
        hlavicka={['The tenant’s permanent residence…', 'Yes or no']}
        radky={[
          ['gives them the right to live in the flat after the lease ends', 'no, only the lease determines that'],
          ['prevents you from selling the flat or renting it out again', 'no'],
          ['means you are liable for their debts', 'no'],
          ['draws their post, official letters and possibly a bailiff to the address', 'yes'],
          ['disappears by itself when the tenant moves out', 'no, not until they register elsewhere or you cancel it'],
        ]}
      />
      <P>
        So the fear that a tenant with permanent residence “can’t be evicted” is unfounded. If the lease
        ends and the tenant won’t leave, you deal with it the same way as with anyone else, for example
        through an <OdkazClanek slug="rozkaz-k-vyklizeni">eviction order</OdkazClanek>. Permanent residence
        changes nothing about that.
      </P>

      <H2 id="prihlaseni">Registration: the lease is enough</H2>
      <P>
        Anyone registering permanent residence at the registration office (ohlašovna) must prove they are entitled to the flat.
        Under <Zakon>§ 10(6)</Zakon> there are three options:
      </P>
      <Seznam>
        <Polozka><strong>they are the owner</strong>, which the office can check in the land register,</Polozka>
        <Polozka>
          <strong>they have proof of the right to use the flat</strong>; for a tenant, that’s
          a valid <OdkazHeslo slug="najemni-smlouva">lease agreement</OdkazHeslo>,
        </Polozka>
        <Polozka>
          <strong>they have the consent of an entitled person</strong>, either with an officially certified signature or
          confirmed directly on the registration form in front of an official.
        </Polozka>
      </Seznam>
      <P>
        So a tenant named on the lease registers on their own and doesn’t have to ask you. Your consent isn’t needed.
        It’s different for people who aren’t on the lease, such as the tenant’s partner or adult child.
        They need the consent of an “entitled person”, and for this purpose that includes the tenant,
        because they use the flat lawfully.
      </P>
      <Ramecek druh="pozor">
        <p>
          Because of this, someone you don’t know about may be registered at your flat’s address. The law
          does require the registration office to notify the owner of the building within 15 days of a change in the number of people
          registered with the consent of an entitled person. But the register records residence by building, not by flat,
          and someone who owns only a unit in a block of flats often doesn’t find out about the registration in practice.
        </p>
      </Ramecek>
      <P>
        Who may live in the flat with the tenant and when they must tell you is covered in
        the article <OdkazClanek slug="clenove-domacnosti">Who may live in the flat</OdkazClanek>.
        The duty to notify under the Civil Code applies regardless of whether that person
        registered permanent residence.
      </P>

      <H2 id="kdo-je-hlasen">How to find out who is registered at the address</H2>
      <P>
        The owner of a building can make a written request to the registration office to be told who is registered for permanent
        residence at the building’s address (<Zakon>§ 10(8)</Zakon>). The registration office is the municipal office for
        the building’s address, and in larger cities the office of the city district.
      </P>
      <Seznam>
        <Polozka><strong>Form:</strong> a free-form written request with the applicant’s name, date of birth and address and the name of the registration office.</Polozka>
        <Polozka><strong>Submission:</strong> in person, by post, by data box (datová schránka) or by email with a recognised electronic signature.</Polozka>
        <Polozka><strong>Proof of ownership:</strong> not needed if the office can check it free of charge in the land register.</Polozka>
        <Polozka><strong>What you get:</strong> the first name, surname and date of birth of each registered Czech citizen.</Polozka>
        <Polozka><strong>Fee:</strong> 30 CZK for the first page of the extract, 10 CZK for each additional page or part of one.</Polozka>
        <Polozka><strong>Delivery:</strong> an extract sent by post is delivered into the addressee’s own hands.</Polozka>
      </Seznam>
      <H3>The catch: the register knows the building, not the flat</H3>
      <P>
        Permanent residence is currently recorded against the building’s address, not a specific flat unit. For a family
        house that’s simple. But for a flat in an apartment block, the extract shows everyone registered in the whole building, and according to
        the Ombudsman, who pointed out the problem in January 2026, in practice only a representative of
        the <OdkazHeslo slug="svj">owners’ association (SVJ)</OdkazHeslo> may request an extract for a block of flats. A unit owner often can’t get
        to their own data.
      </P>
      <P>
        The Ministry of Finance and the Ministry for Regional Development are preparing to introduce a separate
        register unit “flat” in the address register, which would allow residence to be recorded against a specific
        flat. But as of the end of 2026 it isn’t in operation and no date is known. Until then, the best
        route is to come to an arrangement with the association’s committee, or to ask the registration office directly how they handle your building.
      </P>
      <Ramecek druh="pozor">
        <p>
          The extract includes only <strong>Czech citizens</strong>. The registration office doesn’t know whether foreigners are registered
          at the address. For that, you need to contact the Department of Asylum and Migration Policy of the Ministry
          of the Interior.
        </p>
      </Ramecek>

      <H2 id="zruseni">Cancelling permanent residence after the lease ends</H2>
      <P>
        You don’t “deregister” permanent residence. It ends when the person registers at another address. If
        the former tenant doesn’t do that, they can stay registered at your flat for years. You can then apply for
        cancellation of the permanent residence entry under <Zakon>§ 12 of the Population Register Act</Zakon>.
      </P>
      <H3>Both conditions must be met at the same time</H3>
      <Seznam cislovany>
        <Polozka><strong>The right of use has ended</strong>, i.e. the lease has ended (by expiry, notice or agreement).</Polozka>
        <Polozka><strong>The person really doesn’t use the flat</strong>: they don’t live there and have no belongings there.</Polozka>
      </Seznam>
      <P>
        The application can be filed by the owner of the flat or building. <strong>You must prove</strong> both conditions;
        the registration office doesn’t investigate them itself. It decides in administrative proceedings and the former tenant is
        a party to them.
      </P>
      <H3>What to attach</H3>
      <Seznam>
        <Polozka>
          proof that the lease has ended: a fixed-term lease that has expired, a delivered
          <OdkazClanek slug="vypoved-z-najmu"> notice of termination</OdkazClanek>, or an agreement to end the lease,
        </Polozka>
        <Polozka>
          proof that they don’t use the flat: a signed <OdkazClanek slug="predavaci-protokol">handover
          report</OdkazClanek> with keys returned, a new lease with someone else, or
          affidavits from neighbours or the new tenant,
        </Polozka>
        <Polozka>proof of ownership, if the office can’t check it free of charge in the land register,</Polozka>
        <Polozka>an administrative fee of <strong>100 CZK for each person</strong> named in the application.</Polozka>
      </Seznam>
      <P>
        If the registration office grants the application, it moves the person’s permanent residence to the address of the office
        marked as “office address”. They then collect official documents there. You can file the application at any time;
        there’s no deadline.
      </P>
      <Ramecek druh="priklad">
        <p>
          The lease ended on 31 May, and the tenant and his partner handed over the keys and signed the handover
          report. In September you find out that both are still registered at the address. You file one application for both
          people, attaching the fixed-term lease until 31 May, the handover report and the new lease
          from June. You pay a fee of 200 CZK.
        </p>
      </Ramecek>

      <H2 id="posta-exekutor">Post and bailiffs at a former tenant’s address</H2>
      <P>
        Until you cancel the permanent residence, your flat’s address is that person’s address for authorities, banks and creditors.
        In practice this means:
      </P>
      <Seznam>
        <Polozka>
          <strong>Envelopes in the letterbox.</strong> Don’t open or throw away other people’s post. Return it
          marked “addressee has moved” or “addressee unknown”.
        </Polozka>
        <Polozka>
          <strong>Bailiffs.</strong> A bailiff (exekutor) can list movable property where the debtor stays, and permanent
          residence is their first lead. They can’t take your flat, but they can list the furniture and appliances that belong to you.
        </Polozka>
        <Polozka>
          <strong>Defence:</strong> if the bailiff lists your belongings, you file an application with them to have the items
          removed from the list within <strong>30 days</strong> of the day you learned of the listing
          (<Zakon>§ 68 of the Enforcement Code</Zakon>). You prove ownership with invoices, a purchase contract
          or the inventory of furnishings in the handover report. If the bailiff doesn’t grant it, an exclusion
          action in court remains.
        </Polozka>
      </Seznam>
      <P>
        The best defence is a quick one: cancel the permanent residence right after the lease ends and keep
        proof of what in the flat belongs to you.
      </P>

      <H2 id="smlouva">What to agree in the lease</H2>
      <P>
        There’s no point banning the tenant from registering permanent residence. The registration office only needs
        the lease, and a ban in the lease is of no interest to it. What does make sense is to set out what happens at the end of
        the lease, and to have documents ready for a possible cancellation application.
      </P>
      <Ramecek druh="vzor">
        <p>
          “The tenant shall notify the landlord in writing of every person who registers permanent residence
          at the address of the flat. No later than 30 days after the end of the lease, the tenant shall
          ensure that the place of permanent residence is changed for themselves and for all persons who registered at the address of the flat
          with their consent. If the tenant fails to do so, they shall reimburse the landlord for the administrative fees connected
          with the application to cancel the permanent residence entry.”
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>Inventory of furnishings.</strong> In the handover report at the start of the lease,
          list the furnishings that belong to you. It’s useful against a bailiff too.
        </Polozka>
        <Polozka>
          <strong>Contact after the lease ends.</strong> Get the departing tenant’s new
          address or at least an email. It makes the service charge statement and returning the
          <OdkazHeslo slug="jistota"> security deposit (jistota)</OdkazHeslo> easier.
        </Polozka>
        <Polozka>
          <strong>Agreement to end the lease.</strong> If the lease ends by agreement, write in it the date
          the flat is handed over and state expressly that the tenant stopped using the flat on that date. The registration office then
          has both conditions on one piece of paper.
        </Polozka>
      </Seznam>
      <P>
        Think carefully about a contractual penalty for not re-registering: a lease with a tenant is a consumer contract,
        and a disproportionate penalty won’t stand. Reimbursement of fees actually paid is safer.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio you have the contact details and permanent address for each tenant, and former tenants aren’t deleted after
          the lease ends. When a year later you’re dealing with cancelling permanent residence or a letter from a bailiff,
          you’ll find the tenant history, leases and the documents you need for the application with the flat.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 December 2026" zdroje={META.zdroje} />
    </>
  )
}
