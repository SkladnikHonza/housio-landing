import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'provereni-najemnika',
  nadpis: 'How to screen a tenant in the Czech Republic — and what you must not do',
  perex: 'What you can check for free, what you may ask the applicant to prove, why you must not copy their ID card without consent, and what fair screening looks like that won’t scare off the good ones.',
  tema: 'smlouva',
  datum: '2026-10-05',
  upraveno: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'proc', nadpis: 'Why do it even when the person seems fine' },
    { id: 'zdarma', nadpis: 'What you can check for free in ten minutes' },
    { id: 'doklady', nadpis: 'What you may ask them to prove' },
    { id: 'obcanka', nadpis: 'ID card: looking is fine, copying without consent is not' },
    { id: 'gdpr', nadpis: 'What to do with the data of those you don’t choose' },
    { id: 'signaly', nadpis: 'Warning signs from the viewing' },
    { id: 'postup', nadpis: 'A process that won’t put off decent applicants' },
  ],
  faq: [
    {
      otazka: 'Can I ask an applicant for proof of income?',
      odpoved: 'Yes, proof of income is a legitimate request — you need to know whether they can afford the rent. But you can’t demand it from someone you already have a lease with, and you must not keep the document longer than necessary.',
    },
    {
      otazka: 'May I make a copy of an ID card?',
      odpoved: 'Only with the holder’s demonstrable consent. The Identity Cards Act prohibits copying without consent. Exceptions apply, for example, to real estate agents under anti-money-laundering rules — an ordinary landlord has no such exception.',
    },
    {
      otazka: 'Where can I find out whether an applicant is subject to enforcement proceedings?',
      odpoved: 'The insolvency register is public and free. The Central Register of Enforcements is paid and a query on a specific person costs a few crowns. Both, however, only show what is already in the system.',
    },
    {
      otazka: 'Can I turn down an applicant without giving a reason?',
      odpoved: 'You can choose your tenant. But you must not reject someone for a reason prohibited by the Anti-Discrimination Act — that is, because of race, ethnic origin, sex, age, disability, religion or sexual orientation.',
    },
    {
      otazka: 'Is it worth requiring a guarantor?',
      odpoved: 'For young applicants without an income history, it tends to be more sensible than a higher security deposit, which the law caps at three times the monthly rent anyway. The guarantee declaration must be in writing and the guarantor must know what they are committing to.',
    },
  ],
  zdroje: ['Act No. 328/1999 Coll., on Identity Cards', 'GDPR Regulation', 'Act No. 198/2009 Coll., the Anti-Discrimination Act'],
}

export default function ProvereniNajemnika() {
  return (
    <>
      <Perex>
        The cheapest way to avoid a <OdkazClanek slug="neplatici-najemnik">tenant who doesn’t
        pay</OdkazClanek> is not to sign a lease with them. Screening isn’t detective work — you can
        check most of it for free in ten minutes. You just need to know where the line is beyond
        which a careful landlord becomes one who breaks the law.
      </Perex>

      <Shrnuti>
        <li>The insolvency register is public and free; the enforcement register costs a few crowns.</li>
        <li>You may ask for proof of income, but not copy an ID card without consent.</li>
        <li>Delete unsuccessful applicants’ data as soon as the flat is let.</li>
        <li>You may choose, but you may not discriminate.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="proc">Why do it even when the person seems fine</H2>
      <P>
        From the first missed payment to eviction, months go by, even with the new eviction order. All that time you pay the repair fund,
        energy and the mortgage, while someone who sends you nothing lives in the flat. Ten minutes
        with the registers is cheap insurance against that.
      </P>
      <P>
        Second, screening protects the other side too. If the applicant knows in advance that they
        can barely manage the rent plus energy, they save themselves a move and you save a gap in income.
      </P>

      <H2 id="zdarma">What you can check for free in ten minutes</H2>
      <Tabulka
        hlavicka={['Where', 'What you learn', 'What it costs']}
        radky={[
          ['Insolvency register (insolvenční rejstřík, justice.cz)', 'Ongoing or completed insolvency proceedings', 'free'],
          ['Central Register of Enforcements (Centrální evidence exekucí)', 'Enforcement proceedings against the person', 'a few crowns per query'],
          ['Land Registry (katastr nemovitostí)', 'Whether the applicant owns the property they claim to', 'free (viewing)'],
          ['Commercial Register (obchodní rejstřík)', 'For a business owner: company, positions and financial statements', 'free'],
          ['Search engine', 'Publicly available information they have published themselves', 'free'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          A clean register doesn’t mean everything is fine — it only shows what has already made it
          into the system. Debt to a landlord from last year isn’t in any register.
        </p>
      </Ramecek>

      <H2 id="doklady">What you may ask them to prove</H2>
      <Seznam>
        <Polozka><strong>Proof of income</strong> from the employer, or a tax return for the self-employed. A legitimate request — you need to know whether they can afford the rent.</Polozka>
        <Polozka><strong>A bank statement</strong> showing incoming salary. The applicant may black out everything else; you only care about regular income.</Polozka>
        <Polozka><strong>A reference from the previous landlord</strong> — contact details and consent for you to ask.</Polozka>
        <Polozka><strong>A guarantor</strong> for applicants without an income history, typically students.</Polozka>
      </Seznam>
      <P>
        A practical rule for the income-to-rent ratio: total monthly housing costs including
        <OdkazHeslo slug="zalohy-na-sluzby"> advance payments for services</OdkazHeslo> should not exceed
        roughly a third to forty percent of the household’s net income. It isn’t a legal rule,
        just experience — above that line, one unexpected wave of expenses is enough and the rent gets pushed aside.
      </P>

      <H2 id="obcanka">ID card: looking is fine, copying without consent is not</H2>
      <P>
        For the lease you need the name, date of birth and address. You may write these down from the
        document and verify identity by looking at it. <strong>But you may make a copy or photo of
        the identity card (občanský průkaz) only with the holder’s demonstrable consent</strong> — otherwise
        the Identity Cards Act prohibits it.
      </P>
      <P>
        Exceptions apply to entities covered by anti-money-laundering rules, such as real estate
        agents. A landlord renting out their own flat isn’t one of them.
      </P>
      <Ramecek druh="pozor">
        <p>
          Consent “by ticking a box in an email” is not demonstrable consent. And even if you had it,
          you may still keep the copy only as long as you need it for something — which usually
          isn’t the case once the lease is signed.
        </p>
      </Ramecek>

      <H2 id="gdpr">What to do with the data of those you don’t choose</H2>
      <P>
        As soon as you collect names, phone numbers, incomes and references, you are processing
        personal data and you are its controller. For the chosen tenant, your legal basis is the lease.
        For unsuccessful applicants, though, you have no reason to keep their papers any longer.
      </P>
      <Seznam>
        <Polozka>Once the flat is let, <strong>delete</strong> unsuccessful applicants’ CVs, proofs of income and photos of documents.</Polozka>
        <Polozka>Keep at most a name and contact, and only if the applicant told you that you may get in touch next time.</Polozka>
        <Polozka>Don’t share applicants’ data with anyone else — not even in a property group on social media.</Polozka>
      </Seznam>
      <P>
        I go into more detail in the article <OdkazClanek slug="gdpr-pronajimatel">GDPR for landlords</OdkazClanek>.
      </P>

      <H2 id="signaly">Warning signs from the viewing</H2>
      <Seznam>
        <Polozka><strong>Hurry.</strong> “I need to move in tomorrow and I’ll pay cash six months in advance” is a classic that ends badly.</Polozka>
        <Polozka><strong>Refusing any document</strong> without explanation. Proving income is not an insult.</Polozka>
        <Polozka><strong>Inconsistencies in the story</strong> — one job in the email and another at the viewing.</Polozka>
        <Polozka><strong>An evasive answer about how many people will live in the flat.</strong> The number of occupants affects advance payments and wear and tear.</Polozka>
        <Polozka><strong>Pushing for a lease without a handover report</strong> or for “paperwork later”.</Polozka>
      </Seznam>
      <P>
        None of them on its own means trouble. Two or more together are worth paying attention to.
      </P>

      <H2 id="postup">A process that won’t put off decent applicants</H2>
      <Seznam cislovany>
        <Polozka><strong>Say in the listing what you’ll ask for.</strong> Anyone who minds won’t come — and you both save time.</Polozka>
        <Polozka><strong>At the viewing, ask practical questions</strong>: who will live in the flat, from when, for how long, where they work.</Polozka>
        <Polozka><strong>After the viewing, check the registers</strong> for the applicant you want to proceed with. Not for everyone — you have no reason to.</Polozka>
        <Polozka><strong>Ask for documents only once you’ve decided.</strong> Don’t collect paperwork from ten people.</Polozka>
        <Polozka><strong>Prepare a <OdkazClanek slug="predavaci-protokol">handover report</OdkazClanek></strong> and the lease using the <OdkazClanek slug="najemni-smlouva">checklist</OdkazClanek>.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          You are free to choose your tenant. But you must not reject someone because of race, ethnic
          origin, sex, age, disability, religion or sexual orientation —
          the Anti-Discrimination Act prohibits that.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Once the tenant signs, Housio keeps their contact details, the lease, the security deposit
          and the payment schedule in one place — and from the first month you can see whether they pay on time. It’s this regular
          check, not the screening before signing, that reveals a problem earliest.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 December 2026" zdroje={META.zdroje} />
    </>
  )
}
