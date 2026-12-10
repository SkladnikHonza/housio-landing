import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'rozkaz-k-vyklizeni',
  nadpis: 'Eviction order in Czechia: get a former tenant out in weeks, not a year',
  perex: 'Since 2026, a court can order a flat to be vacated without a hearing. When it works, what notice to send 14 days in advance, what to attach to the application and what happens if the tenant files an objection.',
  tema: 'problemy',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-to-je', nadpis: 'What an eviction order is' },
    { id: 'kdy', nadpis: 'When you can use it and when you can’t' },
    { id: 'vyzva', nadpis: 'Step 1: notice to vacate' },
    { id: 'navrh', nadpis: 'Step 2: application to the court' },
    { id: 'lhuta', nadpis: 'Step 3: 15 days for the tenant' },
    { id: 'odpor', nadpis: 'When the tenant files an objection' },
    { id: 'chyby', nadpis: 'Mistakes that make it fail' },
  ],
  faq: [
    {
      otazka: 'Since when has the eviction order existed?',
      odpoved: 'Since 1 January 2026, when an amendment added it to the Code of Civil Procedure. The court issues it without a hearing, based solely on the documents you attach to the application.',
    },
    {
      otazka: 'How many days in advance must I send the notice to vacate?',
      odpoved: 'You must send the tenant a written notice at least 14 days before filing the application with the court, to their address for service or last known address. Without it, the court won’t issue the order.',
    },
    {
      otazka: 'What if the tenant files an objection?',
      odpoved: 'An objection cancels the order entirely and the court hears the case in the normal way, with an oral hearing. The tenant doesn’t have to give any reason for the objection. The proceedings will take longer, but the court has six months from the start to decide.',
    },
    {
      otazka: 'Can I use an eviction order if the tenant has challenged the notice of termination in court?',
      odpoved: 'No. While proceedings to review whether the notice was justified are ongoing, the court won’t issue the order, because the end of the lease is disputed. You have to wait for the outcome, or file a regular action for eviction.',
    },
    {
      otazka: 'Can I also recover unpaid rent with the order?',
      odpoved: 'No, the order only deals with vacating the flat. You claim unpaid rent and compensation for using the flat without legal grounds separately, typically through an action for payment with a payment order.',
    },
  ],
  zdroje: [
    'Act No. 99/1963 Coll., the Code of Civil Procedure, as in force from 1 January 2026',
    '§ 2286 et seq. of the Civil Code',
  ],
}

export default function RozkazKVyklizeni() {
  return (
    <>
      <Perex>
        The lease has ended, the notice period has run out and the tenant is still living there. In the past
        you faced a lawsuit, hearings, an appeal and a year of waiting, during which you paid the mortgage and the repair fund for a flat
        you couldn’t get into. Since January 2026 there has been a shortcut: the eviction order (rozkaz k vyklizení).
      </Perex>

      <Shrnuti>
        <li>The court issues an eviction order without a hearing when the lease has demonstrably ended.</li>
        <li>At least 14 days before the application, you must send the tenant a written notice to vacate.</li>
        <li>The tenant has 15 days from service: move out or file an objection.</li>
        <li>Without an objection, the order becomes an enforceable title. With one, the case goes to a regular hearing.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">What an eviction order is</H2>
      <P>
        It works like a payment order (platební rozkaz), except that instead of money it orders the person to leave the flat. The court issues it
        based solely on the documents you attach, without an oral hearing and without taking evidence. The order is
        served on the tenant personally and gives them a choice: move out within 15 days, or
        file an objection within the same period.
      </P>
      <Tabulka
        hlavicka={['', 'Regular action for eviction', 'Eviction order']}
        radky={[
          ['Court hearing', 'yes, often several', 'no'],
          ['Evidence', 'witnesses, documents, examinations', 'only the attached documents'],
          ['Typical time to a final decision', 'months to a year', 'weeks, if no objection comes'],
          ['What must come first', 'a demand letter because of legal costs', 'a written notice at least 14 days in advance'],
        ]}
      />

      <H2 id="kdy">When you can use it and when you can’t</H2>
      <P>The order is only for situations where <strong>the lease has already validly ended</strong> and the former tenant still stays:</P>
      <Seznam>
        <Polozka>the fixed term of the lease has expired and you have asked the tenant to leave,</Polozka>
        <Polozka>the notice period after your notice of termination has ended,</Polozka>
        <Polozka>the deadline after termination without a notice period for a serious breach, such as three months of debt, has passed,</Polozka>
        <Polozka>the lease ended by agreement and the tenant didn’t keep to the move-out date.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          The court <strong>won’t issue</strong> the order if the end of the lease is disputed. Typically when the tenant
          has challenged in court whether the notice was justified, or when the documents don’t make it clear that the lease really
          ended. That’s why everything depends on a flawless notice of termination. I cover the requirements in the article
          on <OdkazClanek slug="vypoved-z-najmu">terminating a lease</OdkazClanek>.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Watch out for fixed-term leases. If the term expires and the tenant keeps living there for three months
          without you asking them to leave, the lease renews itself. Then you have no ended lease
          and you won’t get the order.
        </p>
      </Ramecek>

      <H2 id="vyzva">Step 1: notice to vacate</H2>
      <P>
        At least <strong>14 days before filing the application</strong>, send the former tenant a written
        notice to vacate the flat. Without it, the court won’t issue the order.
      </P>
      <Seznam>
        <Polozka>Send it to the <strong>address for service</strong> the tenant gave you, or to their last known address.</Polozka>
        <Polozka>By registered mail with proof of delivery, or via a data box (datová schránka). You need proof of sending and the date.</Polozka>
        <Polozka>State the flat, the reason and date the lease ended, and the deadline for vacating and handing over the keys.</Polozka>
        <Polozka>Add a warning that otherwise you will apply for an eviction order.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          <em>“The lease of flat No. 12 at Dlouhá 8, Ostrava, ended on 31 January 2027 upon expiry of the
          notice period. I hereby ask you to vacate the flat and hand over the keys to me no later than
          15 February 2027. If you fail to do so, I will apply to the court for an eviction order.”</em>
        </p>
      </Ramecek>

      <H2 id="navrh">Step 2: application to the court</H2>
      <P>
        You file the application with the <strong>district court (okresní soud) where the flat is located</strong>. Because the court decides
        only on the documents, nothing may be missing:
      </P>
      <Seznam cislovany>
        <Polozka><strong>The lease</strong>, including amendments.</Polozka>
        <Polozka><strong>Proof that the lease ended:</strong> the notice of termination with proof of delivery, the termination agreement, or a fixed-term lease with the request to leave.</Polozka>
        <Polozka><strong>The notice to vacate</strong>, with proof that it was sent at least 14 days before the application.</Polozka>
        <Polozka><strong>An extract from the Land Registry (katastr nemovitostí)</strong> proving that you are the owner.</Polozka>
      </Seznam>
      <P>
        The court may issue the order even if you don’t expressly ask for it in your action for eviction, as long as
        the documents are sufficient. Still, it pays to say so in the application.
      </P>

      <H2 id="lhuta">Step 3: 15 days for the tenant</H2>
      <P>
        The order is served personally. From service, the former tenant has 15 days to vacate the flat
        or file an objection.
      </P>
      <Seznam>
        <Polozka>
          <strong>They move out:</strong> take over the flat with a handover report and photos. You’ll find a template
          in the article on the <OdkazClanek slug="predavaci-protokol">handover report</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>They don’t respond:</strong> the order becomes final and is an enforceable title. You file an application
          for enforcement by eviction and a court bailiff (soudní exekutor) clears the flat.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Even with a final order in hand, don’t clear the flat yourself. Changing the locks or carrying out their belongings is
          unlawful self-help. Eviction is carried out by the bailiff.
        </p>
      </Ramecek>

      <H2 id="odpor">When the tenant files an objection</H2>
      <P>
        The objection doesn’t need a reason, and it brings down the whole order. The court then hears the case in the
        regular way with an oral hearing. But the amendment sped this up too: a decision on the merits should
        come within six months of the start of proceedings, and a hearing can be postponed at the parties’ request only once.
      </P>
      <P>
        You haven’t lost anything. The documents you attached will serve in the regular proceedings too. That’s why it
        pays to prepare the application carefully from the start.
      </P>

      <H2 id="chyby">Mistakes that make it fail</H2>
      <Seznam>
        <Polozka>the notice was sent later than 14 days before the application, or you can’t prove when it was sent,</Polozka>
        <Polozka>the notice of termination lacks the instruction about the right to object, so the lease didn’t end,</Polozka>
        <Polozka>with a fixed-term lease, the request to leave is missing and the lease renewed itself,</Polozka>
        <Polozka>the Land Registry extract is missing, or an amendment that changed the parties to the contract,</Polozka>
        <Polozka>the tenant has already challenged the notice of termination in court.</Polozka>
      </Seznam>
      <P>
        The order doesn’t deal with unpaid rent. How to handle debt from the first reminder is covered in the article
        on the <OdkazClanek slug="neplatici-najemnik">tenant who doesn’t pay</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          For the application you need the lease, the notice of termination and an overview of the debt together. In Housio, each
          flat has its lease, documents and payments month by month, so you don’t hunt for the court paperwork
          in your emails — you download it from one place.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 December 2026" zdroje={META.zdroje} />
    </>
  )
}
