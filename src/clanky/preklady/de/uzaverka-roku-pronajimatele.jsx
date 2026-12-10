import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'uzaverka-roku-pronajimatele',
  nadpis: 'Jahresabschluss für Vermieter in Tschechien: Checkliste 2026/2027',
  perex: 'Zählerablesungen zum 31. Dezember, Inflation und Mieterhöhung, Grundsteuer, Unterlagen für die Steuererklärung und Nebenkostenabrechnung bis Ende April. Alle Termine rund um den Jahreswechsel an einem Ort.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 7,
  sekce: [
    { id: 'terminy', nadpis: 'Termine für das erste Halbjahr 2027' },
    { id: 'prosinec', nadpis: 'Bis zum 31. Dezember' },
    { id: 'leden', nadpis: 'Im Januar' },
    { id: 'jaro', nadpis: 'Februar bis April' },
    { id: 'plan', nadpis: 'Planen Sie das Jahr 2027' },
  ],
  faq: [
    {
      otazka: 'Bis wann muss ich dem Mieter die Nebenkostenabrechnung für 2026 zustellen?',
      odpoved: 'Spätestens vier Monate nach Ende des Abrechnungszeitraums. Ist der Abrechnungszeitraum das Kalenderjahr, ist das bis zum 30. April 2027. Ein Guthaben oder eine Nachzahlung wird dann innerhalb von vier Monaten nach Zustellung der Abrechnung ausgeglichen.',
    },
    {
      otazka: 'Wann wird die Steuererklärung für 2026 abgegeben?',
      odpoved: 'In Papierform bis zum 1. April 2027, elektronisch bis zum 3. Mai 2027 (der 1. Mai ist ein Samstag und Feiertag, der 2. Mai ein Sonntag) und mit Steuerberater bis zum 1. Juli 2027. Prüfen Sie den Termin sicherheitshalber im Steuerkalender der Finanzverwaltung.',
    },
    {
      otazka: 'Muss ich jedes Jahr eine Grundsteuererklärung abgeben?',
      odpoved: 'Nein, nur wenn sich etwas geändert hat, typischerweise nach Kauf oder Verkauf einer Wohnung. Für das Jahr 2027 ist die Frist der 1. Februar 2027, weil der 31. Januar auf einen Sonntag fällt. Die Steuer ist bis zum 31. Mai 2027 fällig.',
    },
    {
      otazka: 'Wann kann ich die Miete um die Inflation für 2026 erhöhen?',
      odpoved: 'Gemäß der Inflationsklausel im Vertrag, sobald das Tschechische Statistikamt (ČSÚ) im Januar 2027 die durchschnittliche jährliche Inflationsrate für 2026 veröffentlicht, und ab dem Datum, das die Klausel bestimmt. Ohne Klausel gilt das gesetzliche Verfahren mit Vorschlag an den Mieter und einer Obergrenze von 20 % in drei Jahren.',
    },
  ],
  zdroje: [
    'Gesetz Nr. 67/2013 Slg., § 7 und § 8',
    '§ 136 und § 33 des Gesetzes Nr. 280/2009 Slg., Steuerordnung',
    'Gesetz Nr. 338/1992 Slg., über die Grundsteuer',
    '§ 2248 und § 2249 des Bürgerlichen Gesetzbuchs',
  ],
}

export default function UzaverkaRokuPronajimatele() {
  return (
    <>
      <Perex>
        Der Jahreswechsel ist für Vermieter die dichteste Zeit. Innerhalb von vier Monaten treffen Ablesungen,
        Inflation, zwei Steuern und die Nebenkostenabrechnung zusammen. Nichts davon ist kompliziert, man darf
        es nur nicht verpassen. Hier ist alles in der Reihenfolge, in der es kommt.
      </Perex>

      <Shrnuti>
        <li>31.12.: Zählerablesungen und abgeschlossene Übersicht der Einnahmen und Ausgaben für 2026.</li>
        <li>Januar: Inflation für 2026, Mitteilung der Mieterhöhung, Grundsteuererklärung bis 1.2.</li>
        <li>1.4. in Papierform, 3.5. elektronisch: Einkommensteuererklärung für 2026.</li>
        <li>30.4.: Nebenkostenabrechnung für 2026 den Mietern zugestellt.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="terminy">Termine für das erste Halbjahr 2027</H2>
      <Tabulka
        hlavicka={['Termin', 'Was', 'Wen es betrifft']}
        radky={[
          ['31.12.2026', 'Ablesung von Wasser- und Wärmezählern', 'wer die Nebenkosten für das Kalenderjahr abrechnet'],
          ['Mitte Januar', 'ČSÚ veröffentlicht die durchschnittliche Inflation für 2026', 'wer eine Inflationsklausel hat'],
          ['1.2.2027', 'Grundsteuererklärung', 'nur wer 2026 gekauft, verkauft oder umgebaut hat'],
          ['1.4.2027', 'Einkommensteuererklärung in Papierform', 'Vermieter über der Grenze für die Erklärungspflicht'],
          ['30.4.2027', 'Nebenkostenabrechnung für 2026 zustellen', 'wer Nebenkostenvorauszahlungen erhebt'],
          ['3.5.2027', 'Einkommensteuererklärung elektronisch', 'wer über Datenbox oder Portal einreicht'],
          ['31.5.2027', 'Fälligkeit der Grundsteuer', 'alle Eigentümer'],
          ['1.7.2027', 'Erklärung mit Steuerberater', 'wer über einen Steuerberater oder Anwalt einreicht'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Fällt das Fristende auf ein Wochenende oder einen Feiertag, verschiebt es sich auf den nächsten
          Arbeitstag. Deshalb dieses Jahr der 1. Februar statt des 31. Januar und der 3. Mai statt des 1. Mai.
          Prüfen Sie die Termine sicherheitshalber im Steuerkalender der Finanzverwaltung (Finanční správa).
        </p>
      </Ramecek>

      <H2 id="prosinec">Bis zum 31. Dezember</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Zählerablesungen.</strong> Wenn Sie die Nebenkosten für das Kalenderjahr abrechnen, lesen Sie
          Wasser- und Wärmezähler zum 31.12. ab und fotografieren Sie sie mit Datum. Ein Foto erspart den Streit
          um jeden Kubikmeter. Mehr im Stichwort <OdkazHeslo slug="odecet-meridel">Zählerablesung</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Prüfen Sie die Zahlungen für das ganze Jahr.</strong> Jeden Monat bei jeder Wohnung: Vorschreibung
          gegen das, was eingegangen ist. Ein Rückstand aus dem März lässt sich im April leicht eintreiben, im
          Januar des Folgejahres schon schwerer.
        </Polozka>
        <Polozka>
          <strong>Sammeln Sie die Ausgabenbelege.</strong> Rechnungen für Reparaturen, Versicherung, Rücklage,
          Hypothekenzinsen. Wenn Sie tatsächliche Ausgaben geltend machen, haben Sie ohne Beleg keine Ausgabe. Was
          alles zählt, steht im Artikel über <OdkazClanek slug="vydaje-z-pronajmu">tatsächliche Ausgaben</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Kleine Reparaturen.</strong> Die jährliche Obergrenze gilt für das Kalenderjahr. Ab Januar
          beginnt sie für den Mieter wieder bei null. Die Grenzen ab 2026 stehen im Artikel
          über <OdkazClanek slug="drobne-opravy">kleine Reparaturen</OdkazClanek>.
        </Polozka>
      </Seznam>

      <H2 id="leden">Im Januar</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Inflation und Mieterhöhung.</strong> Wenn Sie im Vertrag eine
          <OdkazHeslo slug="inflacni-dolozka"> Inflationsklausel</OdkazHeslo> haben, warten Sie auf die
          durchschnittliche jährliche Inflationsrate, die das Tschechische Statistikamt (ČSÚ) Mitte Januar
          veröffentlicht. Dann teilen Sie dem Mieter schriftlich die neue Höhe und das Datum mit, ab dem sie gilt,
          genau nach der Klausel. Ohne Klausel gilt das gesetzliche Verfahren. Beides beschreibe ich im
          Artikel <OdkazClanek slug="zvyseni-najmu">zur Mieterhöhung</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Grundsteuer (daň z nemovitých věcí).</strong> Eine Erklärung reichen Sie nur bei einer Änderung
          ein, zum Beispiel wenn Sie 2026 eine Wohnung gekauft haben. Die Frist ist der 1.2.2027. Hat sich nichts
          geändert, reichen Sie nichts ein und zahlen nur bis zum 31.5. Gemeinden können den örtlichen Koeffizienten
          ändern, sodass sich der Betrag ändern kann, auch wenn Sie nichts eingereicht haben. Mehr im Artikel
          über die <OdkazClanek slug="dan-z-nemovitych-veci">Grundsteuer</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Nebenkostenvorauszahlungen für 2027.</strong> Ab Januar ändern sich die Energiepreise. Wenn Sie
          wissen, dass die Vorauszahlungen nicht reichen werden, passen Sie sie sofort an, nicht erst nach der
          Abrechnung. Wie Sie die neue Vorauszahlung berechnen und mitteilen, steht im Artikel
          über <OdkazClanek slug="zalohy-na-sluzby">Nebenkostenvorauszahlungen</OdkazClanek>.
        </Polozka>
      </Seznam>

      <H2 id="jaro">Februar bis April</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Einkommensteuererklärung für 2026.</strong> Entscheiden Sie sich zwischen der 30-%-Pauschale und
          den tatsächlichen Ausgaben, addieren Sie die Einnahmen je Wohnung und reichen Sie die Erklärung bis zum
          1.4. ein, elektronisch bis zum 3.5. Das Vorgehen steht im Artikel
          über <OdkazClanek slug="dane-z-pronajmu">Steuern auf Mieteinkünfte</OdkazClanek>, was Sie der Buchhaltung
          übergeben, im Artikel über <OdkazClanek slug="podklady-pro-ucetni">Unterlagen für die Buchhaltung</OdkazClanek>,
          und ausrechnen können Sie es im <OdkazKalkulacka slug="dan-z-pronajmu">Steuerrechner für Mieteinkünfte</OdkazKalkulacka>.
        </Polozka>
        <Polozka>
          <strong>Nebenkostenabrechnung (vyúčtování služeb) bis zum 30.4.</strong> Tatsächliche Kosten gegen
          Vorauszahlungen, verteilt nach Zählern. Der Mieter hat 30 Tage für Einwände, und ein Guthaben oder eine
          Nachzahlung wird innerhalb von vier Monaten nach Zustellung ausgeglichen. Hilfreich ist
          der <OdkazKalkulacka slug="vyuctovani-sluzeb"> Abrechnungsrechner</OdkazKalkulacka>.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Die Abrechnung von der Eigentümergemeinschaft (SVJ) kommt oft erst im März oder April. Warten Sie mit den
          Mietern nicht bis zum letzten Tag. Die Frist 30.4. gilt für Sie, auch wenn Ihnen die Hausverwaltung die
          Unterlagen spät geschickt hat.
        </p>
      </Ramecek>

      <H2 id="plan">Planen Sie das Jahr 2027</H2>
      <Seznam>
        <Polozka>
          <strong>Prüfungen:</strong> Ermitteln Sie, welche 2027 ablaufen, und bestellen Sie den Techniker mindestens
          zwei Monate im Voraus. Die Übersicht steht im Artikel
          über <OdkazClanek slug="povinne-revize">Pflichtprüfungen</OdkazClanek>.
        </Polozka>
        <Polozka><strong>Ende befristeter Verträge:</strong> Notieren Sie sich bei jedem, wann Sie über eine Verlängerung entscheiden. Drei Monate Schweigen nach dem Ende bedeuten die Erneuerung des Mietverhältnisses.</Polozka>
        <Polozka><strong>Jahrestag der Versicherung:</strong> Die Wohnungs- oder Haftpflichtversicherung ändern oder kündigen Sie meist zum Jahrestag. Was ein Vermieter versichern sollte, steht im Artikel über die <OdkazClanek slug="pojisteni-pronajimaneho-bytu">Versicherung einer vermieteten Wohnung</OdkazClanek>.</Polozka>
        <Polozka><strong>Kaution:</strong> Prüfen Sie, dass bei jedem Vertrag Höhe und Eingangsdatum erfasst sind.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio führt bei jeder Wohnung Vorschreibungen, Zahlungen, Ausgaben, Prüfungen, Versicherungen und
          Vertragsenden. Zum Jahreswechsel müssen Sie also nichts zusammensuchen: Die Jahresübersicht und die
          Unterlagen für die Buchhaltung laden Sie mit einem Export herunter. Auf auslaufende Verträge und unbezahlte
          Miete weist Housio Sie per E-Mail hin.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. Dezember 2026" zdroje={META.zdroje} />
    </>
  )
}
