import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'kratkodoby-pronajem',
  nadpis: 'Short-term rentals and Airbnb in Czechia: everything you need to comply with',
  perex: 'Why short-term rentals are taxed differently from a standard lease, what the accommodation fee means, when you become an identified person for VAT, and what records you have to keep.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 10,
  sekce: [
    { id: 'rozdil', nadpis: 'A lease or an accommodation service' },
    { id: 'zivnost', nadpis: 'Trade licence' },
    { id: 'dane', nadpis: 'Taxes and social security contributions' },
    { id: 'dph', nadpis: 'VAT and the identified person' },
    { id: 'poplatek', nadpis: 'Accommodation fee' },
    { id: 'evidence', nadpis: 'Guest register and foreigners' },
    { id: 'dum', nadpis: 'The owners’ association and neighbours' },
    { id: 'vyplati', nadpis: 'Does it pay off compared with a long-term lease?' },
  ],
  faq: [
    {
      otazka: 'Can I tax Airbnb income under § 9 as rental income?',
      odpoved: 'Usually not. As soon as you provide services with the accommodation, such as cleaning, changing linen or handing keys to guests, it is an accommodation service under § 7, i.e. income from self-employment with everything that goes with it.',
    },
    {
      otazka: 'How much is the accommodation fee?',
      odpoved: 'The maximum rate is 50 CZK per person per started day of stay, excluding the day of arrival. The municipality sets the actual rate by ordinance, so it can differ from town to town — and the fee isn’t your income, you just collect it and pay it over.',
    },
    {
      otazka: 'Do I have to be a VAT payer?',
      odpoved: 'You only become a VAT payer after exceeding the turnover threshold. But you become an identified person practically straight away once you receive a service from abroad — such as a commission from Airbnb or Booking.com. You then file VAT returns on the services received, without being a VAT payer.',
    },
    {
      otazka: 'Do I have to report guests to the foreign police?',
      odpoved: 'The accommodation provider keeps a guest register (domovní kniha) and reports foreigners to the foreign police (cizinecká policie) within the set deadline. The platforms won’t do it for you.',
    },
    {
      otazka: 'Can the owners’ association ban short-term rentals?',
      odpoved: 'It can’t ban them on its own, but it can adopt rules for using the common areas and claim compensation for increased costs. Disputes over short-term rentals in apartment buildings are common — check the articles of association before you start.',
    },
  ],
  zdroje: ['§ 7 of the Income Tax Act', 'Act No. 565/1990 Coll., on Local Fees', 'Act No. 326/1999 Coll., on the Residence of Foreigners'],
}

export default function KratkodobyPronajem() {
  return (
    <>
      <Perex>
        A short-term rental looks like a lease, but legally and for tax purposes it’s something else — an
        accommodation service (ubytovací služba). The difference shows up in the trade register, in your
        tax return, with VAT, and in what you have to report to the municipality and the police.
      </Perex>

      <Shrnuti>
        <li>Short-term accommodation is taxed under § 7 as self-employment, not under § 9 as rental income.</li>
        <li>Social security and health insurance contributions are payable on it, unlike a standard lease.</li>
        <li>You collect the accommodation fee from guests and pay it to the municipality — the maximum rate is 50 CZK per person per night.</li>
        <li>A commission from a foreign platform makes you an identified person for VAT.</li>
        <li>You keep a guest register and report foreigners to the foreign police.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="rozdil">A lease or an accommodation service</H2>
      <P>
        What decides it is the purpose and what you provide alongside the housing. A lease is about meeting
        a housing need — the person lives there. An accommodation service is temporary accommodation with
        services.
      </P>
      <Tabulka
        hlavicka={['', 'Flat lease', 'Accommodation service']}
        radky={[
          ['Purpose', 'housing', 'temporary accommodation'],
          ['Duration', 'months and years', 'days and weeks'],
          ['Services', 'only utilities and building running costs', 'cleaning, linen, key handover, reception'],
          ['Taxed under', '§ 9', '§ 7'],
          ['Contributions', 'not payable', 'social security and health insurance'],
          ['Trade licence', 'not needed', 'needed'],
        ]}
      />

      <H2 id="zivnost">Trade licence</H2>
      <P>
        For accommodation services you need a trade licence (živnostenské oprávnění). It is registered at
        the trade licensing office (živnostenský úřad) and it’s an unregulated trade (volná živnost), so you
        don’t need any professional qualification — but you need to have it before you start hosting.
      </P>

      <H2 id="dane">Taxes and social security contributions</H2>
      <P>
        Income from an accommodation service is income from self-employment under <Zakon>§ 7</Zakon>.
        That means:
      </P>
      <Seznam>
        <Polozka>income tax on the profit, with the option of flat-rate expenses depending on the type of trade,</Polozka>
        <Polozka><strong>social security and health insurance contributions</strong>, which aren’t paid on a lease under § 9,</Polozka>
        <Polozka>annual overviews for the Czech Social Security Administration and your health insurance company,</Polozka>
        <Polozka>in some cases also the option of the flat-rate tax (paušální daň), if you meet the conditions.</Polozka>
      </Seznam>
      <P>
        It’s precisely the contributions that bring the yield from a short-term rental closer to a long-term
        lease than people expect. I compare the tax regimes for a standard lease
        in the article <OdkazClanek slug="dane-z-pronajmu">on tax on rental income</OdkazClanek>.
      </P>

      <H2 id="dph">VAT and the identified person</H2>
      <P>
        You only become a VAT payer after exceeding the turnover threshold. But much earlier you become an
        <strong> identified person (identifikovaná osoba)</strong> — all it takes is receiving a service from
        a taxable person established in another country. An Airbnb or Booking.com commission is exactly that
        kind of service.
      </P>
      <Ramecek druh="pozor">
        <p>
          An identified person isn’t a VAT payer: they don’t charge VAT on their own accommodation and can’t
          deduct input VAT. But they must register and declare and pay tax on foreign services received.
          This is the thing most often forgotten, and the tax is then assessed retroactively.
        </p>
      </Ramecek>
      <P>
        On top of that, under EU rules the platforms report data about accommodation providers to the tax
        authorities. Assume that your platform income is visible.
      </P>

      <H2 id="poplatek">Accommodation fee</H2>
      <P>
        The accommodation fee (poplatek z pobytu) is paid by the guest; you just collect it and pay it over
        to the municipality. The maximum rate is
        <strong> 50 CZK per person for each started day of stay</strong>, excluding the day of arrival; the
        municipality sets the actual amount by ordinance, and it may be lower.
      </P>
      <Seznam>
        <Polozka>you keep a register as required by the municipal ordinance,</Polozka>
        <Polozka>you pay the fee over within the deadlines set by the ordinance,</Polozka>
        <Polozka>the fee <strong>isn’t your income</strong> — it doesn’t belong in your tax return.</Polozka>
      </Seznam>
      <P>
        Some groups of guests are exempt from the fee. Check your municipality’s ordinance; rates and
        exemptions vary from town to town.
      </P>

      <H2 id="evidence">Guest register and foreigners</H2>
      <Seznam>
        <Polozka><strong>Guest register (domovní kniha)</strong> — name, date of birth, ID document, length of stay, address.</Polozka>
        <Polozka><strong>Reporting foreigners</strong> to the foreign police within the set deadline after check-in.</Polozka>
        <Polozka><strong>Keeping records</strong> for the period required by the regulations.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          The platform reports nothing on your behalf. Inspections of short-term rentals tend to focus
          precisely on the guest register and the accommodation fee, because they’re easy to check against
          the public occupancy calendar.
        </p>
      </Ramecek>

      <H2 id="dum">The owners’ association and neighbours</H2>
      <P>
        A short-term rental puts more strain on the building’s common areas than ordinary living. The
        owners’ association (společenství vlastníků, SVJ) can’t ban it on its own, but it can adopt rules
        for using the common areas and demand compensation for increased costs — and neighbours can defend
        themselves against nuisance beyond what is reasonable in the circumstances.
      </P>
      <P>
        Practical tip: read the articles of association and the house rules before you buy a code lock.
      </P>

      <H2 id="vyplati">Does it pay off compared with a long-term lease?</H2>
      <Ramecek druh="priklad">
        <p>
          A flat in the centre of a regional capital. <strong>Long-term</strong>: 20,000 CZK a month, i.e.
          240,000 CZK a year, with minimal work and no contributions.
        </p>
        <p>
          <strong>Short-term</strong>: at 60% occupancy and 1,800 CZK a night, that’s roughly
          394,000 CZK gross. Subtract the platform commission, cleaning between guests, linen,
          consumables, higher wear and tear, contributions and your own time — and the difference usually
          shrinks to tens of thousands, not double.
        </p>
      </Ramecek>
      <P>
        A short-term rental makes sense in an attractive location where occupancy really is high, and for
        someone who treats it as a full-time business. As a way to “earn a bit more” from a flat, it tends
        to be a poor deal.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio can switch a property to short-term rental mode and track individual stays — arrival,
          departure, number of guests, price per night, cleaning and the local fee. From that you see
          revenue and occupancy, and you can download them in one export when you need to back up the
          numbers.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 October 2026" zdroje={META.zdroje} />
    </>
  )
}
