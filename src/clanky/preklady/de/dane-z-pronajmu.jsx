import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dane-z-pronajmu',
  nadpis: 'Steuer auf Mieteinnahmen in Tschechien: Pauschale 30 % oder tatsächliche Ausgaben?',
  perex: 'Durchgerechnet an einer konkreten Wohnung — wann sich die Pauschale lohnt, wann Abschreibungen und Hypothekenzinsen gewinnen, welche Fristen für die Steuererklärung gelten und was Sie das ganze Jahr aufbewahren sollten.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 11,
  sekce: [
    { id: 'kdy', nadpis: 'Wann Sie eine Steuererklärung abgeben müssen und bis wann' },
    { id: 'paragraf', nadpis: 'Vermietung nach § 9, kein Gewerbe' },
    { id: 'pausal', nadpis: 'Pauschale 30 % mit Obergrenze 600.000 CZK' },
    { id: 'skutecne', nadpis: 'Tatsächliche Ausgaben: was Sie alles abziehen dürfen' },
    { id: 'odpisy', nadpis: 'Abschreibungen — der Posten, den die Pauschale nie einholt' },
    { id: 'srovnani', nadpis: 'Vergleich an einer Wohnung' },
    { id: 'omyly', nadpis: 'Vier Irrtümer, die Geld kosten' },
    { id: 'doklady', nadpis: 'Was Sie das ganze Jahr aufbewahren sollten' },
  ],
  faq: [
    {
      otazka: 'Zahlt man auf Mieteinnahmen Sozial- und Krankenversicherung?',
      odpoved: 'Nein. Einkünfte aus Vermietung nach § 9 fließen weder in die Bemessungsgrundlage der Sozial- noch der Krankenversicherung ein. Genau deshalb lohnt es sich meist nicht, die Vermietung als Gewerbe zu führen — dort würden Beiträge anfallen.',
    },
    {
      otazka: 'Kann ich jedes Jahr zwischen Pauschale und tatsächlichen Ausgaben wechseln?',
      odpoved: 'Die Methode wählen Sie für den gesamten Besteuerungszeitraum, innerhalb des Jahres lässt sie sich nicht ändern. Zwischen den Jahren können Sie wechseln, der Wechsel hat aber steuerliche Folgen — typischerweise eine Anpassung der Steuerbemessungsgrundlage. Rechnen Sie ihn vorher durch, idealerweise mit einem Steuerberater.',
    },
    {
      otazka: 'Über wie viele Jahre wird eine Wohnung abgeschrieben?',
      odpoved: 'Wohnungen und Wohnhäuser gehören zur fünften Abschreibungsgruppe, also 30 Jahre. Bei linearer Abschreibung ist es im ersten Jahr ein niedrigerer Prozentsatz des Anschaffungswerts und in den Folgejahren ein fester Betrag.',
    },
    {
      otazka: 'Wird Miete versteuert, die der Mieter nicht bezahlt hat?',
      odpoved: 'Bei einer natürlichen Person mit Einkünften nach § 9 wird versteuert, was Ihnen im betreffenden Jahr tatsächlich zugeflossen ist. Vorgeschriebene, aber unbezahlte Miete versteuern Sie nicht. Zahlt der Mieter sie später nach, versteuern Sie sie in dem Jahr, in dem die Zahlung eingegangen ist.',
    },
    {
      otazka: 'Brauche ich für die Vermietung einer Wohnung einen Gewerbeschein?',
      odpoved: 'Für eine übliche langfristige Vermietung nicht. Sobald Sie aber zum Wohnen Dienstleistungen wie Reinigung, Wäschewechsel oder Rezeption hinzufügen — typisch bei der Kurzzeitvermietung über Plattformen —, handelt es sich um eine Beherbergungsdienstleistung, die eine Gewerbeberechtigung erfordert.',
    },
  ],
  zdroje: ['§ 9 und § 38g des Einkommensteuergesetzes (zákon o daních z příjmů)', 'Informationen der tschechischen Finanzverwaltung (Finanční správa)'],
}

export default function DaneZPronajmu() {
  return (
    <>
      <Perex>
        Einnahmen aus der Vermietung einer Wohnung werden nach <Zakon>§ 9 des Einkommensteuergesetzes (zákon o daních z příjmů)</Zakon> versteuert.
        Die Entscheidung, die Sie am meisten Geld kostet, ist eine einzige: ob Sie die Pauschale von 30 % oder die
        tatsächlichen Ausgaben geltend machen. Bei einer Wohnung mit Hypothek beträgt der Unterschied leicht
        Zehntausende Kronen pro Jahr.
      </Perex>

      <Shrnuti>
        <li>Auf Mieteinnahmen nach § 9 zahlen Sie weder Sozial- noch Krankenversicherung.</li>
        <li>Die Pauschale beträgt 30 % der Einnahmen, höchstens 600.000 CZK — voll ausgeschöpft also bis zu Einnahmen von 2 Millionen pro Jahr.</li>
        <li>Tatsächliche Ausgaben gewinnen fast immer, wenn Sie eine Hypothek haben oder abschreiben.</li>
        <li>Versteuert wird, was Ihnen wirklich zugeflossen ist, nicht was Sie vorgeschrieben haben.</li>
        <li>Die Frist beträgt drei Monate nach Jahresende, elektronisch vier, mit Steuerberater sechs.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Wann Sie eine Steuererklärung abgeben müssen und bis wann</H2>
      <P>
        Zwei Grenzen, an denen Sie es erkennen:
      </P>
      <Seznam>
        <Polozka>
          <strong>Sie sind angestellt</strong> und haben daneben Mieteinnahmen über <strong>20.000 CZK</strong> im
          Jahr? Dann geben Sie eine Steuererklärung ab, und der Arbeitgeber macht für Sie keinen
          Jahresausgleich.
        </Polozka>
        <Polozka>
          <strong>Sie sind nicht angestellt</strong>? Dann entscheidet das gesamte Jahreseinkommen — die
          Erklärung wird abgegeben, wenn es <strong>50.000 CZK</strong> übersteigt.
        </Polozka>
      </Seznam>
      <Tabulka
        hlavicka={['Wie Sie einreichen', 'Frist', 'Für wen']}
        radky={[
          ['Auf Papier', '3 Monate nach Jahresende (in der Regel 1. April)', 'Wer kein Datenpostfach (datová schránka) hat'],
          ['Elektronisch', '4 Monate (in der Regel Anfang Mai)', 'Über das Datenpostfach oder das Portal'],
          ['Über einen Steuerberater', '6 Monate (in der Regel 1. Juli)', 'Die Vollmacht muss rechtzeitig vorgelegt werden'],
        ]}
      />
      <P>
        Fällt die Frist auf ein Wochenende oder einen Feiertag, verschiebt sie sich auf den nächsten
        Werktag — deshalb ist der elektronische Termin mal der 2. und mal der 4. Mai.
      </P>

      <H2 id="paragraf">Vermietung nach § 9, kein Gewerbe</H2>
      <P>
        Die übliche langfristige Vermietung einer Wohnung ist eine Einkunft aus Vermietung nach § 9. Das ist
        keine unternehmerische Tätigkeit, Sie brauchen keine Gewerbeberechtigung und zahlen darauf keine
        Versicherungsbeiträge. Die Grenze verschiebt sich, sobald Sie zum Wohnen Dienstleistungen
        hinzufügen — Reinigung, Wäschewechsel, Rezeption, kurze Gästeaufenthalte. Dann handelt es sich um
        eine Beherbergungsdienstleistung nach § 7 mit allem, was dazugehört, wie ich im
        Artikel <OdkazClanek slug="kratkodoby-pronajem">über die Kurzzeitvermietung</OdkazClanek> erläutere.
      </P>

      <H2 id="pausal">Pauschale 30 % mit Obergrenze 600.000 CZK</H2>
      <P>
        Von den Einnahmen ziehen Sie 30 % ab, höchstens jedoch 600.000 CZK pro Jahr. Die Obergrenze wird bei
        Einnahmen von 2 Millionen Kronen pro Jahr voll ausgeschöpft; darüber wächst die Pauschale nicht mehr.
        Sie müssen nichts belegen und keine Quittungen aufbewahren und führen nur eine Aufstellung der Einnahmen.
      </P>
      <P>
        Die Pauschale ist sinnvoll bei einer Wohnung ohne Hypothek, die Sie geerbt oder längst abbezahlt haben
        und an der Sie im Vorjahr nichts repariert haben. Sobald Sie aber eine Abschreibung oder Zinsen haben,
        verliert sie meistens.
      </P>

      <H2 id="skutecne">Tatsächliche Ausgaben: was Sie alles abziehen dürfen</H2>
      <Seznam>
        <Polozka><strong>Abschreibungen</strong> der Wohnung — der größte Posten, siehe unten.</Polozka>
        <Polozka><strong>Hypothekenzinsen</strong> für den Kauf der vermieteten Wohnung (nicht die Tilgung, nur die Zinsen).</Polozka>
        <Polozka><strong>Reparaturen und Instandhaltung</strong> — Streichen, Reparatur des Kessels, Austausch einer Armatur.</Polozka>
        <Polozka><strong>Versicherung</strong> der Immobilie und Haftpflichtversicherung.</Polozka>
        <Polozka><strong>Grundsteuer (daň z nemovitých věcí)</strong> für die vermietete Wohnung.</Polozka>
        <Polozka><strong>Beiträge zum Reparaturfonds (fond oprav)</strong>, soweit es sich um Kosten für Reparaturen und Verwaltung handelt.</Polozka>
        <Polozka><strong>Vergütung des Verwalters</strong>, Maklerprovision für die Vermittlung der Miete, Inserate.</Polozka>
        <Polozka><strong>Bankgebühren</strong> für das Konto zur Vermietung, Porto, Fahrtkosten zur Wohnung.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Eine technische Wertverbesserung (technické zhodnocení) ist keine Reparatur.</strong> Eine neue
          Küchenzeile, eine Wärmedämmung oder der Umbau des Badezimmers werden nicht auf einmal als Ausgabe
          abgesetzt — sie erhöhen den Anschaffungswert und werden abgeschrieben. Die Grenze liegt bei
          80.000 CZK pro Besteuerungszeitraum und Vermögensgegenstand.
        </p>
      </Ramecek>
      <P>
        Eine ausführliche Analyse der einzelnen Posten und Belege finden Sie im Artikel
        über die <OdkazClanek slug="vydaje-z-pronajmu">tatsächlichen Ausgaben aus der Vermietung</OdkazClanek>.
      </P>

      <H2 id="odpisy">Abschreibungen — der Posten, den die Pauschale nie einholt</H2>
      <P>
        Eine Wohnung gehört zur fünften Abschreibungsgruppe, sie wird also über 30 Jahre abgeschrieben.
        Anschaffungswert ist der Kaufpreis der Wohnung; der Wert des Grundstücks wird nicht abgeschrieben,
        bei einem Einfamilienhaus muss der Preis also aufgeteilt werden.
      </P>
      <Ramecek druh="priklad">
        <p>
          Eine Wohnung, gekauft für 2.400.000 CZK. Bei linearer Abschreibung beträgt die jährliche Abschreibung
          in den Folgejahren rund <strong>80.000 CZK</strong>. Um so viel sinkt Ihre Steuerbemessungsgrundlage
          jedes Jahr, ohne dass Sie etwas bezahlen — das Geld haben Sie beim Kauf ausgegeben.
        </p>
      </Ramecek>
      <P>
        Wenn Sie die Wohnung deutlich früher erworben haben, als Sie mit der Vermietung begonnen haben, gelten
        besondere Regeln für die Bestimmung des Anschaffungswerts. Das ist genau eine Frage für die
        Buchhaltung — der Unterschied in der Abschreibung kann erheblich sein, und ein falsch bestimmter
        Anschaffungswert zieht sich durch ganze dreißig Jahre.
      </P>

      <H2 id="srovnani">Vergleich an einer Wohnung</H2>
      <Ramecek druh="priklad">
        <p>
          <strong>Miete 20.000 CZK monatlich, also 240.000 CZK pro Jahr.</strong>
        </p>
        <p>
          <strong>Pauschale:</strong> Ausgaben 72.000 CZK, Steuerbemessungsgrundlage 168.000 CZK, Steuer 15 % =
          <strong> 25.200 CZK</strong>.
        </p>
        <p>
          <strong>Tatsächliche Ausgaben:</strong> Abschreibung 80.000 + Hypothekenzinsen 48.000 + Reparaturen 25.000
          + Versicherung 4.000 + Grundsteuer 1.500 = 158.500 CZK. Steuerbemessungsgrundlage 81.500 CZK,
          Steuer 15 % = <strong>12.225 CZK</strong>.
        </p>
        <p>
          Unterschied <strong>12.975 CZK pro Jahr</strong>, also fast sieben Monatsmieten in zehn Jahren.
        </p>
      </Ramecek>
      <P>
        Der Steuersatz beträgt 15 % für den Teil der Bemessungsgrundlage bis zum 36-Fachen des
        Durchschnittslohns und 23 % darüber. Mit einer einzigen vermieteten Wohnung erreichen Sie den höheren
        Satz in der Regel nicht, sofern Sie nicht zusätzlich ein hohes Einkommen aus Anstellung haben.
      </P>

      <H2 id="omyly">Vier Irrtümer, die Geld kosten</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Nebenkostenvorauszahlungen sind nicht Ihre Einnahme</strong>, wenn Sie sie nur einziehen,
          daraus die Versorger bezahlen und am Jahresende abrechnen. Einnahme ist die Miete.
        </Polozka>
        <Polozka>
          <strong>Die Kaution (jistota) ist keine Einnahme</strong> — sie ist eine rückzahlbare Sicherheit. Zur
          Einnahme wird sie erst in dem Moment, in dem Sie berechtigterweise etwas davon einbehalten.
        </Polozka>
        <Polozka>
          <strong>Unbezahlte Miete versteuern Sie nicht.</strong> Versteuert wird, was Ihnen im betreffenden Jahr
          tatsächlich zugeflossen ist.
        </Polozka>
        <Polozka>
          <strong>Pauschale heißt nicht: keine Aufzeichnungen.</strong> Die Höhe der Einnahmen müssen Sie trotzdem
          belegen können — typischerweise mit einem Kontoauszug.
        </Polozka>
      </Seznam>

      <H2 id="doklady">Was Sie das ganze Jahr aufbewahren sollten</H2>
      <Seznam>
        <Polozka>eine Übersicht der eingegangenen Zahlungen nach Monaten und Wohnungen,</Polozka>
        <Polozka>Rechnungen für Reparaturen und Instandhaltung mit Datum und Lieferant,</Polozka>
        <Polozka>die jährliche Nebenkostenabrechnung und die Abrechnung der Eigentümergemeinschaft (SVJ),</Polozka>
        <Polozka>die Bankbestätigung über gezahlte Zinsen,</Polozka>
        <Polozka>Versicherungsverträge und den Nachweis über die Zahlung der Grundsteuer,</Polozka>
        <Polozka>den Kaufvertrag und die Belege zu technischen Wertverbesserungen wegen der Abschreibungen.</Polozka>
      </Seznam>
      <P>
        Belege werden lange aufbewahrt — bei Zahlungen im Zusammenhang mit der Mehrwertsteuer sind es zehn Jahre
        ab Ende des Besteuerungszeitraums, in dem die Zahlung erfolgte. Praktisch heißt das: nichts löschen.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio kann eine einzige Arbeitsmappe mit allem herunterladen, was Sie zur Immobilie über die gesamte
          Zeit erfasst haben — eingegangene Zahlungen nach Monaten, Ausgaben mit Lieferanten und Kategorien,
          Verträge, Versicherungen und Revisionen. Ihre Buchhaltung bekommt so die Unterlagen für die
          Steuererklärung mit einem Klick, statt sie aus E-Mails und Kontoauszügen zusammenzusetzen. Und weil
          erfasst wird, was tatsächlich eingegangen ist, stimmen die Zahlen mit dem überein, was versteuert
          werden muss.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          Sie wollen nicht von Hand rechnen? Nutzen Sie den <OdkazKalkulacka slug="dan-z-pronajmu">Rechner für die Steuer auf Mieteinnahmen</OdkazKalkulacka> —
          er rechnet direkt im Browser, nichts wird irgendwohin gesendet.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1. Oktober 2026" zdroje={META.zdroje} />
    </>
  )
}
