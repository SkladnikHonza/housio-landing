import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'clenove-domacnosti',
  nadpis: 'Wer in der Mietwohnung wohnen darf (Tschechien): Haushalt, WG und Besuch',
  perex: 'Der Mieter ist allein eingezogen, und heute wohnen fünf Leute in der Wohnung. Was das Gesetz dazu sagt, wann Sie sich eine Zustimmung vorbehalten können, wo die Grenze zwischen Besuch und Haushaltsmitglied liegt und was die Nebenkostenabrechnung damit zu tun hat.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'pravo', nadpis: 'Der Mieter darf jeden aufnehmen' },
    { id: 'souhlas', nadpis: 'Wann Sie sich eine Zustimmung vorbehalten können' },
    { id: 'pocet', nadpis: 'Wie viele Personen noch angemessen sind' },
    { id: 'navsteva', nadpis: 'Besuch, Mitbewohner oder Untermieter' },
    { id: 'zalohy', nadpis: 'Warum das keine Formalität ist: Vorauszahlungen und Abnutzung' },
    { id: 'smlouva', nadpis: 'Was Sie im Vertrag vereinbaren sollten' },
  ],
  faq: [
    {
      otazka: 'Darf der Mieter mit seiner Partnerin einziehen, ohne mich zu fragen?',
      odpoved: 'Ja. Das Gesetz gibt dem Mieter das Recht, jeden in seinen Haushalt aufzunehmen, und bei einer nahestehenden Person können Sie sich keine Zustimmung vorbehalten. Er muss Ihnen aber unverzüglich mitteilen, dass sich die Zahl der Personen in der Wohnung erhöht hat — tut er das nicht innerhalb von zwei Monaten, wird angenommen, dass er seine Pflicht schwerwiegend verletzt hat.',
    },
    {
      otazka: 'Kann ich im Vertrag verbieten, dass jemand weiteres in der Wohnung wohnt?',
      odpoved: 'Ganz verbieten nicht. Sie können sich aber im Vertrag die Zustimmung zur Aufnahme eines neuen Haushaltsmitglieds vorbehalten — das gilt nicht für nahestehende Personen und nicht in besonders berücksichtigungswürdigen Fällen. Die Zustimmung zur Aufnahme einer nicht nahestehenden Person muss schriftlich sein.',
    },
    {
      otazka: 'Wie viele Personen dürfen in der Wohnung wohnen?',
      odpoved: 'Das Gesetz nennt keine Zahl. Sie haben das Recht zu verlangen, dass die Zahl der Personen der Größe der Wohnung entspricht und dass alle darin unter üblichen komfortablen und hygienisch angemessenen Bedingungen leben können. Vier Erwachsene in einer Einzimmerwohnung erfüllen diese Bedingung nicht, zwei Erwachsene und zwei Kinder in einer Wohnung 3+1 schon.',
    },
    {
      otazka: 'Ist ein Mitbewohner ein Untermieter?',
      odpoved: 'Das hängt davon ab, ob er dem Mieter etwas fürs Wohnen zahlt. Wenn ja, handelt es sich um eine Untermiete eines Teils der Wohnung — die darf der Mieter ohne Ihre Zustimmung begründen, wenn er selbst dauerhaft in der Wohnung wohnt. Wenn er nichts zahlt und nur dort wohnt, ist er ein Haushaltsmitglied. Für Sie liegt der Unterschied vor allem darin, was Sie belegen lassen können.',
    },
    {
      otazka: 'Muss mir der Mieter melden, wenn jemand auszieht?',
      odpoved: 'Ja, eine Verringerung der Zahl der Haushaltsmitglieder muss er ebenso unverzüglich mitteilen wie eine Erhöhung. In der Praxis wird das öfter vergessen — und es ist zugunsten des Mieters, weil die Vorauszahlungen für Wasser und Müll nach Personen berechnet werden.',
    },
    {
      otazka: 'Was passiert, wenn der Mieter stirbt?',
      odpoved: 'Das Mietverhältnis geht auf ein Haushaltsmitglied über, das am Todestag in der Wohnung lebte und keine eigene Wohnung hat. Bei nahen Verwandten automatisch, bei anderen nur mit Ihrer Zustimmung. Ein so übergegangenes Mietverhältnis endet spätestens nach zwei Jahren — das gilt nicht, wenn die Person am Tag des Übergangs mindestens siebzig Jahre alt war.',
    },
  ],
  zdroje: ['§ 2272 und § 2273 des Bürgerlichen Gesetzbuchs', '§ 2279 des Bürgerlichen Gesetzbuchs', '§ 22 Abs. 1 des Bürgerlichen Gesetzbuchs'],
}

export default function CleneDomacnosti() {
  return (
    <>
      <Perex>
        Sie haben die Wohnung an eine Person vermietet, und ein Jahr später wohnen dort fünf Leute. Ist das ein Vertragsbruch oder
        Ihr Pech? Die Antwort ist beides — je nachdem, wer diese Leute sind und ob der Mieter Ihnen von ihnen
        erzählt hat.
      </Perex>

      <Shrnuti>
        <li>Der Mieter hat das Recht, jeden in seinen Haushalt aufzunehmen — und muss es Ihnen mitteilen.</li>
        <li>Eine Zustimmung können Sie sich vorbehalten, aber nie bei nahestehenden Personen.</li>
        <li>Die Personenzahl dürfen Sie auf ein der Wohnungsgröße angemessenes Maß begrenzen, nicht beliebig.</li>
        <li>Wird es nicht innerhalb von zwei Monaten gemeldet, ist das eine schwerwiegende Pflichtverletzung.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="pravo">Der Mieter darf jeden aufnehmen</H2>
      <P>
        <Zakon>§ 2272</Zakon> beginnt mit einem Satz, der fast jeden Vermieter überrascht:
        „Der Mieter hat das Recht, in seinem Haushalt jeden aufzunehmen.“ Er hat die Wohnung nicht nur für sich gemietet,
        sondern zum Wohnen — und mit wem er wohnt, ist seine Sache.
      </P>
      <P>
        Das Gesetz fügt aber eine Pflicht hinzu: Eine Erhöhung der Zahl der in der Wohnung lebenden Personen muss der Mieter Ihnen
        <strong> unverzüglich</strong> mitteilen. Tut er das nicht einmal innerhalb von zwei Monaten nach der Änderung,
        wird angenommen, dass er seine Pflicht schwerwiegend verletzt hat — und das ist bereits ein Kündigungsgrund.
      </P>
      <Ramecek druh="pozor">
        <p>
          Achten Sie darauf, was eine Verletzung ist und was nicht. Keine Verletzung ist, dass jemand eingezogen ist.
          Die Verletzung ist, dass es Ihnen niemand gesagt hat. Wenn Sie also eine Aufforderung schreiben, werfen Sie dem Mieter nicht
          die Anwesenheit seiner Partnerin vor — werfen Sie ihm die nicht erfüllte Mitteilungspflicht vor.
        </p>
      </Ramecek>

      <H2 id="souhlas">Wann Sie sich eine Zustimmung vorbehalten können</H2>
      <P>
        Absatz zwei von § 2272 gibt Ihnen ein Werkzeug: Im Vertrag können Sie sich die Zustimmung zur Aufnahme
        eines neuen Mitglieds in den Haushalt des Mieters vorbehalten. Das hat aber zwei feste Grenzen.
      </P>
      <Seznam>
        <Polozka>
          <strong>Es gilt nicht für nahestehende Personen (osoby blízké).</strong> Partner, Eltern, Geschwister, Kinder, Enkel —
          bei ihnen können Sie keine Zustimmung verlangen, selbst wenn es im Vertrag stünde. Den Kreis der nahestehenden Personen
          bestimmt <Zakon>§ 22</Zakon>: Verwandte in gerader Linie, Geschwister, Ehegatte oder eingetragener Partner
          sowie Personen, die dauerhaft zusammenleben.
        </Polozka>
        <Polozka>
          <strong>Es gilt nicht in besonders berücksichtigungswürdigen Fällen.</strong> Das Gesetz zählt sie nicht auf.
          In der Praxis geht es um Situationen wie die Aufnahme einer pflegebedürftigen Person oder die vorübergehende Aufnahme eines Menschen
          in Not.
        </Polozka>
      </Seznam>
      <P>
        Bei allen anderen — Kommilitone, Freund, Arbeitskollege — können Sie eine Zustimmung verlangen. Und sie muss
        <strong> schriftlich</strong> sein. Eine Zustimmung am Telefon oder stillschweigend hat bei einer nicht nahestehenden
        Person keine rechtliche Bedeutung.
      </P>

      <H2 id="pocet">Wie viele Personen noch angemessen sind</H2>
      <P>
        Um Absatz drei wird gestritten. Sie haben das Recht zu verlangen, dass in der Wohnung nur
        so viele Personen leben, wie es <strong>der Größe der Wohnung angemessen</strong> ist und nicht verhindert, dass
        alle unter üblichen komfortablen und hygienisch angemessenen Bedingungen leben können.
      </P>
      <P>
        Eine Zahl steht nicht im Gesetz und wird dort auch nicht stehen — beurteilt wird von Fall zu Fall. Was aus der Formulierung
        praktisch folgt:
      </P>
      <Tabulka
        hlavicka={['Situation', 'Wie es wahrscheinlich ausgeht']}
        radky={[
          ['2 Erwachsene + 2 Kinder in einer 3+1', 'in Ordnung'],
          ['4 nicht verwandte Erwachsene in einer 2+1', 'strittig, hängt von Fläche und Grundriss ab'],
          ['3 Erwachsene in einer Einzimmerwohnung', 'wahrscheinlich unangemessen'],
          ['Im Vertrag „höchstens 1 Person“ bei einer 3+1', 'unwirksam — die Begrenzung ist der Wohnungsgröße nicht angemessen'],
        ]}
      />
      <P>
        Die letzte Zeile ist wichtig. Eine Vereinbarung, die die Personenzahl weit unter die Kapazität der Wohnung begrenzt,
        erkennt das Gericht nicht an — sie umgeht nämlich das Recht des Mieters, jeden in seinen Haushalt aufzunehmen.
      </P>

      <H2 id="navsteva">Besuch, Mitbewohner oder Untermieter</H2>
      <P>
        Drei verschiedene Situationen, drei verschiedene Regeln. Wer sie verwechselt, schreibt eine falsche Aufforderung.
      </P>
      <Tabulka
        hlavicka={['', 'Besuch', 'Haushaltsmitglied', 'Untermieter']}
        radky={[
          ['Wie lange', 'Tage bis Wochen', 'dauerhaft', 'dauerhaft'],
          ['Zahlt fürs Wohnen', 'nein', 'nein', 'ja, dem Mieter'],
          ['Ihre Zustimmung', 'nie', 'kann vorbehalten werden (nicht bei Nahestehenden)', 'bei einem Teil der Wohnung nein, bei der ganzen ja'],
          ['Personenzahl melden', 'nein', 'ja', 'ja'],
        ]}
      />
      <P>
        Die Grenze zwischen einem langen Besuch und einem Haushaltsmitglied steht nicht im Gesetz und wird in der Praxis danach beurteilt,
        ob der Mensch dort <strong>wohnt</strong> — er hat dort Sachen, Post, schläft dort
        regelmäßig. Einzelheiten zur Untermiete erläutert
        ein eigener <OdkazClanek slug="podnajem">Artikel über Untermiete</OdkazClanek>.
      </P>

      <H2 id="zalohy">Warum das keine Formalität ist: Vorauszahlungen und Abnutzung</H2>
      <P>
        Die Mitteilungspflicht ist keine Bürokratie um der Bürokratie willen. Es hängt Geld daran.
      </P>
      <Seznam>
        <Polozka>
          <strong>Wasser, Abwasser und Müll werden nach Personen umgelegt.</strong> Verdoppelt sich in der Wohnung
          unauffällig die Zahl der Leute, reichen die auf eine Person eingestellten Vorauszahlungen nicht mehr, und am Ende
          des Jahres steht eine Nachzahlung, die sich schwerer eintreiben lässt als eine höhere Vorauszahlung.
          Das Vorgehen erläutert der <OdkazClanek slug="vyuctovani-sluzeb">Artikel über die Nebenkostenabrechnung</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Die Abnutzung wächst schneller als linear.</strong> Was bei zwei Leuten
          <OdkazHeslo slug="bezne-opotrebeni"> gewöhnliche Abnutzung</OdkazHeslo> ist, ist bei fünf oft schon ein Schaden,
          der von der Kaution abgezogen werden kann.
        </Polozka>
        <Polozka>
          <strong>Bei einem Notfall müssen Sie wissen, mit wem Sie verhandeln.</strong> Und für die Gasprüfung müssen Sie
          in die Wohnung — mit jemandem, der nie von Ihnen gehört hat, ist das schwerer abzusprechen.
        </Polozka>
      </Seznam>

      <H2 id="smlouva">Was Sie im Vertrag vereinbaren sollten</H2>
      <P>
        Sinnvoll ist nur eines: sich die Zustimmung dort vorzubehalten, wo das Gesetz es erlaubt, eine angemessene Personenzahl
        festzulegen und an die Mitteilungspflicht zu erinnern. Mehr lässt sich nicht herausholen.
      </P>
      <Ramecek druh="vzor">
        <p>
          „Die Wohnung ist zum Wohnen für höchstens drei Personen bestimmt. Der Mieter ist verpflichtet, dem Vermieter jede Änderung
          der Zahl der in der Wohnung lebenden Personen unverzüglich schriftlich mitzuteilen, und zwar auch eine Verringerung.
          Für die Aufnahme eines neuen Mitglieds des Haushalts des Mieters, das keine dem Mieter nahestehende Person ist,
          ist die vorherige schriftliche Zustimmung des Vermieters erforderlich.“
        </p>
      </Ramecek>
      <Ramecek druh="priklad">
        <p>
          Der Mieter wohnt allein in einer 2+kk. Im Mai zieht seine Freundin zu ihm, im Juli ihre
          Schwester. Von der Freundin hat Ihnen der Mieter am nächsten Tag geschrieben — da gibt es nichts zu klären, sie ist eine nahestehende Person,
          und die Mitteilung kam rechtzeitig. Über die Schwester hat er geschwiegen. Im August erfahren Sie es bei einer Prüfung. Die Schwester ist keine
          dem Mieter nahestehende Person, wenn Sie sich also im Vertrag die Zustimmung vorbehalten haben, hätte sie nicht aufgenommen werden dürfen —
          und eine Mitteilung kam überhaupt nicht. Die Aufforderung zielt auf beides.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          In Housio führen Sie bei der Wohnung die einzelnen Mieter und die Personenzahl. Ändert sich die Zahl, haben Sie
          belegt, seit wann wie viele Leute in der Wohnung wohnen — und genau diese Angabe brauchen Sie
          bei der Wasserabrechnung und bei einem Streit um die Vorauszahlungen.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7. Oktober 2026" zdroje={META.zdroje} />
    </>
  )
}
