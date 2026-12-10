import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vypoved-z-najmu',
  nadpis: 'Kündigung des Mietvertrags in Tschechien: Gründe, Fristen, Pflichtangaben',
  perex: 'Wann die dreimonatige Kündigungsfrist genügt, wann sich das Mietverhältnis sofort beenden lässt und warum die meisten Kündigungen wegen eines einzigen fehlenden Satzes unwirksam sind. Mit Vorgehen und Muster.',
  tema: 'problemy',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 10,
  sekce: [
    { id: 'kdo', nadpis: 'Wer kündigen kann und unter welchen Bedingungen' },
    { id: 'duvody', nadpis: 'Kündigungsgründe mit dreimonatiger Frist' },
    { id: 'okamzita', nadpis: 'Kündigung ohne Kündigungsfrist' },
    { id: 'nalezitosti', nadpis: 'Was die Kündigung enthalten muss' },
    { id: 'namitky', nadpis: 'Einwände des Mieters und das Gericht' },
    { id: 'vyklizeni', nadpis: 'Was, wenn der Mieter nicht auszieht' },
    { id: 'chyby', nadpis: 'Die häufigsten Fehler' },
  ],
  faq: [
    {
      otazka: 'Kann ich ein befristetes Mietverhältnis kündigen?',
      odpoved: 'Nur aus gesetzlichen Gründen, genauso wie bei einem unbefristeten Mietverhältnis. Der Grund „ich brauche die Wohnung für mich oder einen Verwandten“ gilt bei einer Befristung aber nicht — er ist dem unbefristeten Mietverhältnis vorbehalten.',
    },
    {
      otazka: 'Muss ich den Mieter vor der Kündigung auf etwas hinweisen?',
      odpoved: 'Bei Pflichtverletzungen ja. Vor einer Kündigung ohne Kündigungsfrist müssen Sie den Mieter auffordern, das vertragswidrige Verhalten oder den rechtswidrigen Zustand zu beseitigen. Ohne Aufforderung hebt das Gericht die Kündigung in der Regel auf.',
    },
    {
      otazka: 'Ab wann läuft die Kündigungsfrist?',
      odpoved: 'Die dreimonatige Kündigungsfrist läuft ab dem ersten Tag des Kalendermonats, der auf den Monat folgt, in dem die Kündigung der anderen Seite zugegangen ist. Eine am 20. Mai zugestellte Kündigung bedeutet also das Ende des Mietverhältnisses zum 31. August.',
    },
    {
      otazka: 'Was, wenn der Mieter die Kündigung nicht annimmt?',
      odpoved: 'Entscheidend ist der Zugang, nicht die Annahme. Eine an die Adresse der Wohnung zugestellte Sendung gilt in der Regel als zugegangen, auch wenn der Empfänger sie nicht abholt. Deshalb ist es wichtig, an die richtige Adresse zu senden und die Zustellung zu belegen.',
    },
    {
      otazka: 'Darf ich dem Mieter das Schloss austauschen oder das Wasser abstellen?',
      odpoved: 'Nein. Das ist Selbsthilfe, die das Gesetz nicht erlaubt, und Sie geraten damit in die Rolle dessen, der das Recht verletzt — einschließlich Schadensersatz. Die Räumung regelt das Gericht und anschließend der Gerichtsvollzieher.',
    },
  ],
  zdroje: ['§ 2286 bis § 2296 des Bürgerlichen Gesetzbuchs'],
}

export default function VypovedZNajmu() {
  return (
    <>
      <Perex>
        Die Kündigung (výpověď) eines Wohnungsmietvertrags ist eine der wenigen Sachen, bei denen ein Formfehler
        drei Monate Zeit kostet. Das Gesetz schützt den Mieter als schwächere Partei und gibt ihm das Recht, die
        Kündigung gerichtlich überprüfen zu lassen — deshalb sind Gründe und Pflichtangaben genau vorgegeben.
      </Perex>

      <Shrnuti>
        <li>Der Mieter kann ein unbefristetes Mietverhältnis ohne Grund kündigen, Sie brauchen immer einen gesetzlichen Grund.</li>
        <li>Die Kündigung muss schriftlich sein, einen Grund und eine Belehrung über das Recht auf Einwände enthalten — sonst ist sie unwirksam.</li>
        <li>Die Kündigungsfrist beträgt drei Monate und läuft ab dem ersten Tag des Folgemonats.</li>
        <li>Bei Schulden für mindestens drei Monate kann ohne Kündigungsfrist gekündigt werden, aber erst nach einer Aufforderung zur Abhilfe.</li>
        <li>Der Mieter hat zwei Monate Zeit, beim Gericht eine Überprüfung zu beantragen.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Wer kündigen kann und unter welchen Bedingungen</H2>
      <Tabulka
        hlavicka={['', 'Mieter', 'Vermieter']}
        radky={[
          ['Unbefristet', 'ohne Grund, 3 Monate', 'nur aus gesetzlichem Grund, 3 Monate'],
          ['Befristet', 'bei wesentlicher Änderung der Umstände', 'nur aus gesetzlichem Grund'],
          ['Besonders schwere Pflichtverletzung', '—', 'ohne Kündigungsfrist, nach Aufforderung zur Abhilfe'],
        ]}
      />
      <P>
        Die Kündigung muss der anderen Seite immer schriftlich zugehen. Es gilt das Zugangsprinzip: Entscheidend
        ist der Moment, in dem die Sendung in den Bereich des Empfängers gelangt ist, nicht wann er sie abgeholt hat.
      </P>

      <H2 id="duvody">Kündigungsgründe mit dreimonatiger Frist</H2>
      <P>
        Nach <Zakon>§ 2288</Zakon> können Sie das Mietverhältnis kündigen, wenn:
      </P>
      <Seznam>
        <Polozka><strong>der Mieter seine Pflicht grob verletzt hat</strong> — typischerweise Schulden bei Miete oder Nebenkosten, nicht gemeldete Untervermietung, Beschädigung der Wohnung;</Polozka>
        <Polozka><strong>er wegen einer vorsätzlichen Straftat verurteilt wurde</strong>, begangen am Vermieter, einem Mitglied seines Haushalts, einer im Haus wohnenden Person oder an fremdem Eigentum im Haus;</Polozka>
        <Polozka><strong>die Wohnung geräumt werden soll</strong>, weil aus Gründen des öffentlichen Interesses so mit ihr verfahren werden muss, dass sie nicht weiter genutzt werden kann;</Polozka>
        <Polozka><strong>ein anderer ähnlich schwerwiegender Grund</strong> für die Kündigung vorliegt.</Polozka>
      </Seznam>
      <P>
        Bei einem <strong>unbefristeten</strong> Mietverhältnis können Sie zusätzlich kündigen, wenn Sie die Wohnung
        für sich selbst brauchen oder für Ihren Ehepartner nach einer Scheidung oder für einen Verwandten in gerader
        Linie oder ein Geschwister. Achtung: Sie müssen die Wohnung dann tatsächlich für den genannten Zweck nutzen —
        sonst entsteht dem Mieter ein Anspruch auf Entschädigung.
      </P>

      <H2 id="okamzita">Kündigung ohne Kündigungsfrist</H2>
      <P>
        Nach <Zakon>§ 2291</Zakon> können Sie das Mietverhältnis ohne Kündigungsfrist kündigen, wenn der Mieter
        seine Pflichten <strong>besonders schwerwiegend</strong> verletzt. Das Gesetz nennt selbst:
      </P>
      <Seznam>
        <Polozka>Nichtzahlung der Miete und der Nebenkosten für einen Zeitraum von <strong>mindestens drei Monaten</strong>,</Polozka>
        <Polozka>Beschädigung der Wohnung oder des Hauses in schwerwiegender oder irreparabler Weise,</Polozka>
        <Polozka>Verursachung anderer schwerwiegender Schäden oder Belästigungen für den Vermieter oder die im Haus wohnenden Personen,</Polozka>
        <Polozka>unberechtigte Nutzung der Wohnung auf andere Weise oder zu einem anderen Zweck als vereinbart.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Erst die Aufforderung, dann die Kündigung.</strong> Vor einer Kündigung ohne Kündigungsfrist
          müssen Sie den Mieter auffordern, das vertragswidrige Verhalten oder den rechtswidrigen Zustand zu
          beseitigen. Ohne nachweisbare Aufforderung hebt das Gericht die Kündigung in der Regel auf, auch wenn
          die Schulden tatsächlich bestehen.
        </p>
      </Ramecek>
      <P>
        Die Schulden für drei Monate müssen nicht aufeinanderfolgen — entscheidend ist eine Gesamtschuld in Höhe
        von drei Monatszahlungen. Das praktische Vorgehen bei Nichtzahlern beschreibe ich
        im Artikel <OdkazClanek slug="neplatici-najemnik">über den nicht zahlenden Mieter</OdkazClanek>.
      </P>

      <H2 id="nalezitosti">Was die Kündigung enthalten muss</H2>
      <Seznam cislovany>
        <Polozka><strong>Schriftform</strong> und Bezeichnung beider Parteien und der Wohnung.</Polozka>
        <Polozka><strong>Einen konkreten Kündigungsgrund</strong>, durch Tatsachen beschrieben — nicht nur ein Verweis auf den Paragrafen. „Mietschulden für Juni bis August 2026 in Höhe von 60.000 CZK“ ist eine Tatsachenbeschreibung, „grobe Pflichtverletzung“ nicht.</Polozka>
        <Polozka><strong>Eine Belehrung über das Recht, Einwände zu erheben</strong> und beim Gericht die Überprüfung der Berechtigung der Kündigung zu beantragen. <strong>Ohne Belehrung ist die Kündigung unwirksam</strong> — das ist der häufigste Grund, warum Kündigungen scheitern.</Polozka>
        <Polozka><strong>Unterschrift</strong> und nachweisbare Zustellung.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          „Belehrung: Sie haben das Recht, gegen diese Kündigung Einwände zu erheben und beim Gericht zu beantragen,
          deren Berechtigung zu überprüfen, und zwar innerhalb von zwei Monaten ab dem Tag, an dem Ihnen die
          Kündigung zugestellt wurde.“
        </p>
      </Ramecek>

      <H2 id="namitky">Einwände des Mieters und das Gericht</H2>
      <P>
        Der Mieter hat das Recht, innerhalb von zwei Monaten nach Zustellung der Kündigung beim Gericht zu
        beantragen, dass es prüft, ob die Kündigung berechtigt ist. Bis zur Entscheidung des Gerichts läuft das
        Mietverhältnis gemäß der Kündigungsfrist weiter — die Kündigung wird also nicht ausgesetzt, aber wenn das
        Gericht zugunsten des Mieters entscheidet, besteht das Mietverhältnis fort.
      </P>
      <P>
        Praktisch bedeutet das, dass es sich nicht lohnt, mit einem Räumungstermin zu rechnen, bevor diese
        zweimonatige Frist abgelaufen ist.
      </P>

      <H2 id="vyklizeni">Was, wenn der Mieter nicht auszieht</H2>
      <Seznam cislovany>
        <Polozka><strong>Schriftliche Aufforderung zur Räumung</strong> mit Termin und Hinweis auf Schadensersatz für die Nutzung der Wohnung ohne Rechtsgrund. Schicken Sie sie mindestens 14 Tage vor Einreichung der Klage.</Polozka>
        <Polozka><strong>Räumungsklage</strong> beim Bezirksgericht am Ort der Wohnung. Seit dem 1. Januar 2026 kann das Gericht einen Räumungsbefehl ohne Verhandlung erlassen — der Mieter hat dann 15 Tage, um auszuziehen oder Widerspruch einzulegen. Das Vorgehen beschreibe ich im Artikel <OdkazClanek slug="neplatici-najemnik">über den nicht zahlenden Mieter</OdkazClanek>.</Polozka>
        <Polozka><strong>Räumungsvollstreckung</strong>, die ein Gerichtsvollzieher nach rechtskräftigem Befehl oder Urteil durchführt.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Schlösser austauschen, Wasser abstellen oder Sachen hinaustragen ist unerlaubte Selbsthilfe. Damit geraten
          Sie in die Position dessen, der das Recht verletzt — und zu den Schulden des Mieters kommt Ihre eigene
          Haftung für Schäden hinzu.
        </p>
      </Ramecek>

      <H2 id="chyby">Die häufigsten Fehler</H2>
      <Seznam>
        <Polozka>fehlende Belehrung über das Recht, Einwände zu erheben,</Polozka>
        <Polozka>allgemein formulierter Grund ohne Tatsachenbeschreibung,</Polozka>
        <Polozka>Kündigung ohne vorherige Aufforderung zur Abhilfe,</Polozka>
        <Polozka>ein Kündigungsgrund, der im Vertrag steht, den das Gesetz aber nicht kennt,</Polozka>
        <Polozka>nicht belegte Zustellung — eine E-Mail ohne Bestätigung hält vor Gericht nicht stand,</Polozka>
        <Polozka>Berechnung der Kündigungsfrist ab dem Zustelltag statt ab dem ersten Tag des Folgemonats.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio führt bei jedem Vertrag die Vorschreibung und die tatsächlich eingegangenen Zahlungen nach Monaten.
          Kommt es zur Kündigung, haben Sie die Schulden Monat für Monat belegt, statt aus Kontoauszügen zu rätseln —
          und das Dashboard weist Sie auf unbezahlte Monate hin, bevor es drei werden.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. Dezember 2026" zdroje={META.zdroje} />
    </>
  )
}
