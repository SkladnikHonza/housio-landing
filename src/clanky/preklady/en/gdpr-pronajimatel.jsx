import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'gdpr-pronajimatel',
  nadpis: 'GDPR for landlords in Czechia: what you may know about tenants and how long',
  perex: 'A landlord is a controller of personal data, even with a single flat. What you may collect, on what legal basis, how long to keep it, and what to do when a tenant asks for erasure.',
  tema: 'provoz',
  datum: '2026-10-05',
  minut: 8,
  sekce: [
    { id: 'spravce', nadpis: 'Yes, you’re a data controller too' },
    { id: 'zaklad', nadpis: 'On what basis you process the data' },
    { id: 'co', nadpis: 'What you may collect and what’s too much' },
    { id: 'jak-dlouho', nadpis: 'How long to keep what' },
    { id: 'prava', nadpis: 'The tenant’s rights and how to handle them' },
    { id: 'prakticky', nadpis: 'What to do in practice' },
  ],
  faq: [
    {
      otazka: 'Does GDPR apply to a landlord with just one flat?',
      odpoved: 'Yes. The exemption for purely personal activities doesn’t cover renting — it’s an economic activity. But the extent of your obligations is proportionate to how much data you process; with one flat it’s a few pages, not a management system.',
    },
    {
      otazka: 'Do I need the tenant’s consent to process their data?',
      odpoved: 'Usually not. You process the data needed for the lease on the basis of performing the contract, and tax documents because of a legal obligation. You only need consent for anything beyond that — typically a copy of an ID card or marketing.',
    },
    {
      otazka: 'Do I need a data processing agreement with the software I use to manage tenants?',
      odpoved: 'If the provider processes personal data on your behalf, yes. A reputable provider will give you one on request — Housio has it available for download on its website.',
    },
    {
      otazka: 'What if a tenant asks for their data to be erased?',
      odpoved: 'The right to erasure isn’t absolute. While the lease is running, or the retention periods for tax documents and possible claims are still running, you don’t have to delete the data — but you do have to reply and explain why.',
    },
    {
      otazka: 'Can I photograph the flat with the tenant’s belongings and use it in a listing?',
      odpoved: 'Photos of the flat showing the tenant’s personal belongings, photographs or documents don’t belong in a listing. Agree on the photo shoot in advance and photograph the flat empty or tidied, without personal belongings.',
    },
  ],
  zdroje: ['Regulation (EU) 2016/679 (GDPR)', 'Act No. 110/2019 Coll., on the Processing of Personal Data'],
}

export default function GdprPronajimatel() {
  return (
    <>
      <Perex>
        As soon as you write down a tenant’s name, birth number (rodné číslo) and phone number, you are
        processing personal data and you are its controller. That doesn’t mean a week of paperwork — with
        one flat it’s a few decisions you make once and then stick to.
      </Perex>

      <Shrnuti>
        <li>Renting is an economic activity, so the personal-use exemption doesn’t apply.</li>
        <li>You don’t need consent for the data in the lease — performance of the contract and legal obligation are enough.</li>
        <li>No copy of an ID card without consent, and usually you don’t even need one.</li>
        <li>Delete the data of unsuccessful applicants as soon as the flat is let.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="spravce">Yes, you’re a data controller too</H2>
      <P>
        GDPR doesn’t apply to purely personal activities — but renting out a flat is an economic
        activity, so you can’t rely on that exemption. The controller is whoever determines the purpose
        and means of processing. With a lease, that’s you: you decide what you know about the tenant and
        why.
      </P>
      <P>
        The extent of your obligations, though, is proportionate to what you process. A landlord with one
        flat doesn’t need a data protection officer or records of processing activities of the kind a bank
        keeps. They need to know
        <strong> what</strong> they have, <strong>why</strong> they have it and <strong>how long</strong> they’ll keep it.
      </P>

      <H2 id="zaklad">On what basis you process the data</H2>
      <Tabulka
        hlavicka={['What', 'Legal basis', 'Consent needed?']}
        radky={[
          ['Name, date of birth, address in the lease', 'performance of a contract', 'no'],
          ['Bank account number and payment history', 'performance of a contract', 'no'],
          ['Tax documents and payment confirmations', 'legal obligation', 'no'],
          ['Proof of income before signing', 'steps prior to entering into a contract', 'no'],
          ['Copy of an ID card', 'consent (otherwise prohibited by law)', 'yes'],
          ['Sending offers and news', 'consent', 'yes'],
        ]}
      />
      <P>
        Because you process most data on the basis of the contract and the law, <strong>don’t ask the
        tenant for consent at all</strong>. It might look accommodating, but in reality you’d only be
        making life harder for yourself — consent can be withdrawn at any time, and then you couldn’t even
        manage the lease you’ve signed.
      </P>

      <H2 id="co">What you may collect and what’s too much</H2>
      <H3>You need</H3>
      <Seznam>
        <Polozka>First name and surname, date of birth, permanent address — for the lease.</Polozka>
        <Polozka>Phone and email — for communication and delivering documents.</Polozka>
        <Polozka>Bank account number — for matching payments and returning the <OdkazHeslo slug="jistota">deposit</OdkazHeslo>.</Polozka>
        <Polozka>Number of people in the flat — for advance payments and the <OdkazHeslo slug="rozuctovani">cost allocation</OdkazHeslo>.</Polozka>
      </Seznam>
      <H3>You don’t need</H3>
      <Seznam>
        <Polozka>The birth number, unless a specific regulation requires it. It doesn’t belong in a lease.</Polozka>
        <Polozka>A copy of their ID card, medical records or a criminal record extract.</Polozka>
        <Polozka>Data on health, religion or political opinions — these are special categories of data with a stricter regime.</Polozka>
        <Polozka>Photos of the flat with the tenant’s personal belongings.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          A camera pointed at common areas or the flat’s front door is a separate chapter. If it records a
          space where people move about, it’s processing of personal data in every sense — including an
          information sign and an assessment of whether it’s proportionate at all.
        </p>
      </Ramecek>

      <H2 id="jak-dlouho">How long to keep what</H2>
      <Tabulka
        hlavicka={['Document', 'How long', 'Why']}
        radky={[
          ['Lease and amendments', 'for the duration of the lease and then for the limitation periods', 'possible claims arising from the lease'],
          ['Service charge statements and supporting documents', 'several years after settlement', 'complaints and disputes'],
          ['Tax documents', 'according to tax regulations, 10 years for VAT', 'legal obligation'],
          ['Handover report and photos', 'until the deposit is settled, preferably longer', 'proving damage'],
          ['Documents from unsuccessful applicants', 'delete once the flat is let', 'no further reason to keep them'],
        ]}
      />
      <P>
        The last row is the one most often forgotten. A folder with ten CVs and proofs of income from last
        year’s listing is a needless risk.
      </P>

      <H2 id="prava">The tenant’s rights and how to handle them</H2>
      <Seznam>
        <Polozka><strong>Access to data</strong> — on request, you tell them what you hold about them and why.</Polozka>
        <Polozka><strong>Rectification</strong> of incorrect data.</Polozka>
        <Polozka><strong>Erasure</strong> — but only where you have no other reason to keep it. While the lease is running or the retention periods for tax documents are still running, you don’t have to delete anything.</Polozka>
        <Polozka><strong>Objection</strong> to processing based on legitimate interest.</Polozka>
      </Seznam>
      <P>
        You must reply to a request without undue delay, and within one month at the latest. The reply can
        be an explanation of why erasure isn’t possible right now — but silence can’t.
      </P>

      <H2 id="prakticky">What to do in practice</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Write a one-page privacy notice</strong> and attach it to the lease: who the controller
          is, what data, why, for how long, who you pass it to and what rights the tenant has.
        </Polozka>
        <Polozka>
          <strong>Go through what you actually have.</strong> Email, phone, drawer, cloud. Delete anything
          there’s no reason to keep.
        </Polozka>
        <Polozka>
          <strong>Find out who you pass data to.</strong> Building manager, accountant, software — with
          everyone who processes data for you, you should have a <OdkazHeslo slug="svj">data processing
          agreement</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Don’t keep leases in public storage without a password</strong>, and don’t send scans of
          documents through unverified channels.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio has a data processing agreement available for download, and its security page lists all
          processors and what runs where. When a tenant asks for an overview of their data, you can pull
          it out with a property export; when an account is to be deleted, it can be done even without
          logging in, via a public request.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5 October 2026" zdroje={META.zdroje} />
    </>
  )
}
