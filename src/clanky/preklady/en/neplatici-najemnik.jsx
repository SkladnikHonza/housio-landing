import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'neplatici-najemnik',
  nadpis: 'Tenant not paying rent in the Czech Republic: from first reminder to enforcement',
  perex: 'What to do in the very first week, when to start dealing with termination, how three months of debt is calculated, and what to avoid so that you don’t turn from the injured party into the one breaking the law.',
  tema: 'problemy',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'tyden', nadpis: 'First week: a reminder, not silence' },
    { id: 'mesic', nadpis: 'Second month: a written demand and a payment plan' },
    { id: 'tri', nadpis: 'Three months of debt: notice of termination' },
    { id: 'jistota', nadpis: 'When to dip into the security deposit' },
    { id: 'soud', nadpis: 'Lawsuit, payment order and enforcement' },
    { id: 'vyklizeni', nadpis: 'The new eviction order (from 2026)' },
    { id: 'nesmis', nadpis: 'What you must never do' },
    { id: 'prevence', nadpis: 'How to prevent it with your next tenant' },
  ],
  faq: [
    {
      otazka: 'After how many months of debt can I terminate without a notice period?',
      odpoved: 'The law expressly describes failure to pay rent and service charges for at least three months as a particularly serious breach of duty. The debt doesn’t have to be for three consecutive months — what matters is that its total amount equals three payments.',
    },
    {
      otazka: 'Do I have to send a demand before giving notice?',
      odpoved: 'For termination without a notice period, yes — you must ask the tenant to remedy the unlawful situation, i.e. to pay the debt. Without a documented demand, the court will usually overturn the notice.',
    },
    {
      otazka: 'Can I set the debt off against the security deposit while the lease is still running?',
      odpoved: 'The security deposit primarily secures debts at the end of the lease. If you want to use it earlier, your lease must also provide that the tenant tops it up — otherwise you’ll be left without security until the end of the lease.',
    },
    {
      otazka: 'Is it worth recovering the debt through the courts?',
      odpoved: 'For a debt in the tens of thousands, usually yes — if you win, the debtor pays the court fee and the costs of legal representation. The problem isn’t the judgment but enforceability: with a debtor who has no assets, you end up with a final judgment and no money.',
    },
    {
      otazka: 'Can I evict the tenant myself once their lease has ended?',
      odpoved: 'No. Even after the lease ends, eviction is a matter for the court and the bailiff. Self-help eviction, changing the locks or cutting off utilities are unlawful and expose you to a claim for damages.',
    },
    {
      otazka: 'How quickly can I get the tenant out of the flat if the lease has ended and they won’t leave?',
      odpoved: 'Since 1 January 2026, a court can issue an eviction order without a hearing. At least 14 days before filing the application, you must send the tenant a written notice to vacate. After the order is served, the tenant has 15 days to move out or file an objection. If they don’t object, the order has the effect of a judgment and goes straight to enforcement. If they do, the order falls away and the court hears the case in the regular way.',
    },
  ],
  zdroje: ['§ 2288, § 2291 of the Civil Code', 'Act No. 99/1963 Coll., the Code of Civil Procedure, as in force from 1 January 2026 (eviction order)'],
}

export default function NeplaticiNajemnik() {
  return (
    <>
      <Perex>
        Unpaid rent doesn’t sort itself out, and every month of waiting costs money. The good news is that
        the procedure is fairly straightforward — you just have to follow the steps in the right order, otherwise your notice will fall apart
        in court and you’ll be starting over.
      </Perex>

      <Shrnuti>
        <li>Get in touch in the very first week, not after a month. Most debts come from disorganisation, not bad faith.</li>
        <li>Do everything in writing with proof of delivery — without it, you’ll have nothing to show the court.</li>
        <li>A debt equal to three monthly payments is a particularly serious breach, but the demand to remedy it must come first.</li>
        <li>Self-help eviction or cutting off utilities makes you the one breaking the law.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="tyden">First week: a reminder, not silence</H2>
      <P>
        The payment hasn’t arrived within three days of the due date? Write. Not a threat, just a sentence: the October payment
        hasn’t arrived; here’s the account number and the payment reference (variabilní symbol). Most first missed payments are a forgotten
        standing order or a job change — and are sorted out with a single message.
      </P>
      <Ramecek druh="pozor">
        <p>
          A soft start doesn’t mean an informal one. Even this reminder belongs in an email or text message, not just
          a phone call. Later you need to be able to prove that you pointed out the debt repeatedly.
        </p>
      </Ramecek>

      <H2 id="mesic">Second month: a written demand and a payment plan</H2>
      <P>
        When the debt spills over into a second month, firm up the form. Send by registered mail or via a data box (datová schránka)
        a demand for payment that includes:
      </P>
      <Seznam>
        <Polozka>a breakdown of the debt by month and item (rent, advance payments),</Polozka>
        <Polozka>the total amount and the account number,</Polozka>
        <Polozka>a deadline for payment — a reasonable 10 to 15 days,</Polozka>
        <Polozka>a warning that if it isn’t paid, you will proceed to terminate the lease and recover the debt.</Polozka>
      </Seznam>
      <P>
        If the tenant communicates and has a realistic plan, a payment plan is worth it — in writing,
        with exact dates and a clause that if they miss a payment, the whole debt becomes due at once.
        Court and enforcement cost time you don’t have.
      </P>

      <H2 id="tri">Three months of debt: notice of termination</H2>
      <Tabulka
        hlavicka={['Situation', 'What you can do', 'What must come first']}
        radky={[
          ['Debt of 1–2 months', 'demand, payment plan', 'nothing'],
          ['Debt of 3 months or more', 'termination without a notice period', 'a provable demand to remedy'],
          ['Repeated late payments', 'termination with a three-month notice period for a gross breach', 'documented reminders'],
        ]}
      />
      <P>
        The law expressly describes a debt equal to three monthly payments of rent and services as
        a particularly serious breach of duty. Even so, a demand must come first asking the tenant to remedy
        the unlawful situation. The requirements for the notice — especially the instruction without which it is
        invalid — are covered
        in the article <OdkazClanek slug="vypoved-z-najmu">on terminating a lease</OdkazClanek>.
      </P>

      <H2 id="jistota">When to dip into the security deposit</H2>
      <P>
        The security deposit (jistota) is usually set off when the lease ends. You can use it earlier only if
        your lease provides for it, including the tenant’s duty to top the deposit back up. Otherwise you’ll use up
        your security halfway through the problem and have nothing left until the end of the lease.
      </P>
      <P>
        How the deposit is settled and what you may deduct from it is covered
        in the article <OdkazClanek slug="jistota-kauce">on the deposit</OdkazClanek>.
      </P>

      <H2 id="soud">Lawsuit, payment order and enforcement</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Pre-action demand letter.</strong> Sent at least 7 days before filing the lawsuit. Without it,
          you risk the court not awarding you your legal costs.
        </Polozka>
        <Polozka>
          <strong>Action for payment.</strong> For a clear debt documented by the lease and bank statements, the court
          often issues a payment order (platební rozkaz) without a hearing.
        </Polozka>
        <Polozka>
          <strong>Application for eviction</strong>, if the tenant hasn’t moved out after the lease ended.
          Since 2026 there has been a faster eviction order for this — see the next section.
        </Polozka>
        <Polozka>
          <strong>Enforcement (exekuce)</strong> once the decision is final — wage deductions, bank account, movable property,
          or eviction from the flat.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Recovering the money is still just as slow — months often pass between the first missed payment and actual
          payment. That’s why it pays to act straight away and not let the debt grow to an amount
          the tenant will never be able to pay off.
        </p>
      </Ramecek>

      <H2 id="vyklizeni">The new eviction order (from 2026)</H2>
      <P>
        In the past, getting a tenant out after the lease ended could easily take a year. Since 1 January 2026, a court can
        issue an <strong>eviction order (rozkaz k vyklizení)</strong> — without a hearing and without lengthy evidence, much like
        a payment order for a debt. It only applies where the lease <strong>has already validly ended</strong>{' '}
        (by notice, agreement or expiry of the term) and the tenant still stays.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>A written notice to vacate</strong> at least 14 days before filing the application. Send it
          to the address for service or last known address, by registered mail or via a data box.
        </Polozka>
        <Polozka>
          <strong>An application to the district court (okresní soud)</strong> where the flat is located. Attach the lease, proof
          that the lease ended (the notice with proof of delivery, the agreement), the notice to vacate and a Land Registry extract.
        </Polozka>
        <Polozka>
          <strong>15 days for the tenant.</strong> The order is served on them personally, and within 15 days
          they must move out or file an objection.
        </Polozka>
        <Polozka>
          <strong>Without an objection</strong>, the order becomes final and is an enforceable title — the bailiff
          can clear the flat. <strong>With an objection</strong>, the order is cancelled and the court hears the case in
          regular proceedings.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          The court won’t issue the order if the end of the lease is disputed — typically when the tenant has challenged
          in court whether the notice was justified. That’s why the notice matters so much: no errors in the requirements and documented
          delivery. How to do it is explained in the article <OdkazClanek slug="vypoved-z-najmu">on terminating a lease</OdkazClanek>.
        </p>
      </Ramecek>

      <H2 id="nesmis">What you must never do</H2>
      <Seznam>
        <Polozka><strong>Change the lock</strong> or otherwise prevent the tenant from entering.</Polozka>
        <Polozka><strong>Cut off water, heating or electricity.</strong></Polozka>
        <Polozka><strong>Remove their belongings</strong> or hold on to them as a “pledge”.</Polozka>
        <Polozka><strong>Enter the flat without consent</strong> except in an emergency.</Polozka>
        <Polozka><strong>Make the debt public</strong> to neighbours or the employer.</Polozka>
      </Seznam>
      <P>
        Each of these steps makes you the one breaking the law — and a debtor who should have lost
        is suddenly entitled to damages.
      </P>

      <H2 id="prevence">How to prevent it with your next tenant</H2>
      <Seznam>
        <Polozka><strong>A security deposit in the full amount</strong> the law allows.</Polozka>
        <Polozka><strong>Rent due at the start of the month</strong>, not at the end — you gain a month’s head start.</Polozka>
        <Polozka><strong>A payment reference for each flat</strong>, so it’s clear who paid.</Polozka>
        <Polozka><strong>Check the payment on the same day every month</strong> — not once a quarter.</Polozka>
        <Polozka><strong>Proof of income</strong> before signing, and a check in the insolvency register, which is public and free.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          For each month, Housio shows the difference between what’s due and what has actually come in, so
          you see an unpaid month straight away, not only when searching through your bank account. When it comes to a demand or a lawsuit,
          you pull out the debt broken down month by month with a single export.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 December 2026" zdroje={META.zdroje} />
    </>
  )
}
