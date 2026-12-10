import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'prehled-v-pronajmech',
  nadpis: 'Den Überblick über Ihre Mietwohnungen behalten, wenn es mehr werden',
  perex: 'Bei einer Wohnung reicht der Kopf, bei drei nicht mehr. Was Sie im Griff haben müssen, wo der Überblick am häufigsten verloren geht, welches minimale System auch in Excel funktioniert und wann Excel nicht mehr reicht.',
  tema: 'provoz',
  datum: '2026-10-08',
  minut: 9,
  sekce: [
    { id: 'co-hlidat', nadpis: 'Vier Dinge, die Sie im Griff haben müssen' },
    { id: 'kde-se-ztrati', nadpis: 'Wo der Überblick am häufigsten verloren geht' },
    { id: 'minimum', nadpis: 'Ein minimales System, das auch in Excel funktioniert' },
    { id: 'kdy-nestaci', nadpis: 'Wann Excel nicht mehr reicht' },
    { id: 'housio', nadpis: 'Wie Housio das löst' },
    { id: 'nedela', nadpis: 'Was Housio nicht macht' },
  ],
  faq: [
    {
      otazka: 'Ab wie vielen Wohnungen lohnt sich eine App?',
      odpoved: 'Der Wendepunkt liegt meist zwischen der dritten und fünften Wohnung — dort reicht das Gedächtnis nicht mehr, und bei den Terminen schleichen sich Fehler ein. Bei einer Wohnung ist eine App eher Komfort als Notwendigkeit, bei zehn ist Excel ein Risiko. Es kommt aber auch darauf an, ob Sie allein vermieten oder mit jemandem zusammen.',
    },
    {
      otazka: 'Was wird am häufigsten vergessen?',
      odpoved: 'Das Ende eines befristeten Mietvertrags und die Gültigkeit der Gasrevision. Beides hat ein Nachspiel von drei Monaten bis zu einem Jahr, und beides fällt erst auf, wenn es zu spät ist. Am zweithäufigsten ist die Frist für die Zustellung der Nebenkostenabrechnung — bei ihrer Versäumnis entsteht ein Anspruch auf eine Strafe von 50 CZK für jeden Tag.',
    },
    {
      otazka: 'Reicht es, die Unterlagen in Excel zu führen?',
      odpoved: 'Bei ein bis zwei Wohnungen ja, wenn Sie eine Datei und einen Ordner für die Belege haben. Das Problem beginnt mit mehreren Wohnungen, mehreren Jahren und vor allem, sobald mehrere Leute damit arbeiten — dann fängt das Versionschaos an, und niemand weiß, welche Datei die gültige ist.',
    },
    {
      otazka: 'Ist Housio kostenlos?',
      odpoved: 'Eine Immobilie mit einem Mieter ist kostenlos, ohne zeitliche Begrenzung und ohne Karte, einschließlich Verträgen, Versicherungen und Ausgaben. Für mehr Immobilien gibt es kostenpflichtige Pläne: Basic deckt bis zu 15 Immobilien ab, Pro bis zu 25. Die aktuellen Preise finden Sie in der Preisliste auf der Website.',
    },
    {
      otazka: 'Bekomme ich meine Daten aus Housio heraus, wenn ich gehe?',
      odpoved: 'Ja, das gesamte Portfolio oder eine einzelne Immobilie exportieren Sie nach Excel — Zahlungen, Ausgaben, Verträge, Mieter, Versicherungen und Revisionen, jeweils auf einem eigenen Blatt. Keine Kündigungsfrist für die Daten.',
    },
  ],
  zdroje: ['Eigene Erfahrung aus dem Betrieb von Housio und aus der Vermietung; die gesetzlichen Fristen im Text verweisen auf die entsprechenden Artikel des Ratgebers.'],
}

export default function PrehledVPronajmech() {
  return (
    <>
      <Perex>
        Eine Wohnung zu vermieten ist ein Hobby. Drei Wohnungen sind ein Teilzeitjob, und zehn sind eine kleine
        Firma. Den Übergang zwischen diesen Zuständen verkündet niemand — Sie merken ihn erst daran, dass Ihnen
        etwas durchrutscht.
      </Perex>

      <Shrnuti>
        <li>Im Blick behalten müssen Sie Termine, Geld, Belege und den Zustand der Wohnung.</li>
        <li>Am teuersten sind vergessene Fristen, nicht unbezahlte Mieten.</li>
        <li>Ein minimales System schaffen Sie auch in Excel — aber es muss ein einziges sein.</li>
        <li>Excel scheitert an mehreren Jahren, mehreren Wohnungen und mehreren Leuten.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-hlidat">Vier Dinge, die Sie im Griff haben müssen</H2>
      <P>
        Egal, wo Sie es führen, es geht immer um dasselbe. Fehlt eine der vier Säulen, merken Sie es immer im
        falschen Moment.
      </P>
      <Tabulka
        hlavicka={['Was', 'Konkret', 'Was passiert, wenn Sie es nicht im Blick haben']}
        radky={[
          ['Termine', 'Vertragsende, Revisionen, Versicherung, Abrechnung', 'versäumte Fristen, Strafen, verlängerte Mietverhältnisse'],
          ['Geld', 'Sollstellung, was eingegangen ist, Ausgaben mit Belegen', 'Sie wissen nicht, ob die Wohnung Gewinn bringt, und zahlen zu viel Steuer'],
          ['Belege', 'Vertrag, Protokoll, Rechnungen, Revisionsberichte', 'im Streit und bei einer Prüfung stehen Sie mit leeren Händen da'],
          ['Zustand der Wohnung', 'Fotos bei der Übergabe, Zählerstände', 'Sie können Abnutzung nicht von Schaden unterscheiden'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Der teuerste Posten in dieser Tabelle ist nicht das Geld, sondern die Termine. Unbezahlte Miete lässt
          sich eintreiben; eine verpasste Frist bei einem befristeten Vertrag bedeutet, dass das Mietverhältnis
          weiterläuft und Sie weitere Monate warten.
        </p>
      </Ramecek>

      <H2 id="kde-se-ztrati">Wo der Überblick am häufigsten verloren geht</H2>
      <Seznam>
        <Polozka>
          <strong>Im Kopf.</strong> Bei einer Wohnung funktioniert das hervorragend. Der Fehler kommt in dem
          Moment, in dem eine zweite dazukommt — denn das Gehirn merkt sich <em>ein</em> Vertragsende, nicht zwei.
        </Polozka>
        <Polozka>
          <strong>Im E-Mail-Postfach.</strong> Der Vertrag hängt irgendwo an einer Mail aus dem Jahr 2023, das
          Übergabeprotokoll hat der Mieter per WhatsApp geschickt, und die Rechnung für die Reparatur liegt in
          den Fotos. Nichts davon finden Sie, wenn Sie es innerhalb einer Stunde brauchen.
        </Polozka>
        <Polozka>
          <strong>In Excel-Versionen.</strong> Der Klassiker namens <em>wohnungen_2026_final_korrigiert_v3.xlsx</em>.
          Solange Sie allein und auf einem Computer damit arbeiten, geht es. Sobald ein Partner oder die
          Buchhaltung dazukommt, weiß niemand, welche Datei gilt.
        </Polozka>
        <Polozka>
          <strong>Zwischen den Jahren.</strong> Die diesjährige Tabelle haben Sie, die vom Vorjahr irgendwo, die
          von vor zwei Jahren finden Sie nicht. Dabei brauchen Sie gerade beim Verkauf einer Wohnung oder bei
          einer Prüfung durch das Finanzamt Jahre zurück.
        </Polozka>
      </Seznam>

      <H2 id="minimum">Ein minimales System, das auch in Excel funktioniert</H2>
      <P>
        Bevor Sie sich um ein Werkzeug kümmern, klären Sie das System. Dieses funktioniert und lässt sich in
        einer Stunde in jedem Programm aufbauen:
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Ein Ort, nicht fünf.</strong> Eine Datei und ein Ordner für Belege, aufgeteilt nach
          Immobilien. Nicht nach Jahren, nicht nach Typen — nach Wohnungen. Die Fragen, die bei Ihnen ankommen,
          betreffen immer eine konkrete Wohnung.
        </Polozka>
        <Polozka>
          <strong>Miete und Vorauszahlungen getrennt.</strong> Nicht ein Betrag. Nebenkostenvorauszahlungen
          sind nicht Ihre Einnahme, Sie ziehen sie nur ein und
          <OdkazClanek slug="vyuctovani-sluzeb"> rechnen sie am Jahresende ab</OdkazClanek>. Zusammengelegt
          lassen sie sich weder abrechnen noch richtig versteuern.
        </Polozka>
        <Polozka>
          <strong>Zu jeder Ausgabe ein Beleg.</strong> Ein Foto der Rechnung sofort, nicht abends. Ohne Beleg
          können Sie die Ausgabe steuerlich nicht geltend machen und bei einer Prüfung nicht verteidigen.
        </Polozka>
        <Polozka>
          <strong>Eine Terminliste mit Datum, nicht nach Gefühl.</strong> Das Ende jedes Vertrags, die Gültigkeit
          jeder <OdkazClanek slug="povinne-revize">Revision</OdkazClanek> und Versicherung. Und stellen Sie die
          Erinnerung drei Monate im Voraus ein — bei der Kündigung gilt eine dreimonatige Frist, und eine
          kürzere Vorwarnung nützt nichts.
        </Polozka>
        <Polozka>
          <strong>Fotos bei jeder Übergabe.</strong> Beim Einzug und bei der Rückgabe, mit Zählerständen. Das
          ist die günstigste Absicherung, die Sie in der Vermietung haben, und sie entscheidet im Streit
          um die <OdkazClanek slug="jistota-kauce">Kaution</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Wenn Sie das haben, sind Sie weiter als die meisten Vermieter — egal, womit Sie es führen.
      </P>

      <H2 id="kdy-nestaci">Wann Excel nicht mehr reicht</H2>
      <P>
        Excel ist ein guter Anfang, und jeder, der das Gegenteil behauptet, würde Sie anlügen. Es reicht in
        konkreten Momenten nicht mehr, nicht „allgemein“:
      </P>
      <Tabulka
        hlavicka={['Situation', 'Warum Excel das nicht schafft']}
        radky={[
          ['Mehr als fünf Wohnungen', 'die Tabelle wird unübersichtlich, man sucht darin länger, als man einträgt'],
          ['Mehrere Leute arbeiten damit', 'Dateiversionen; niemand weiß, was gilt'],
          ['Sie wollen Belege bei den Einträgen', 'Excel hält keine Dateien, sie bleiben im Ordner daneben'],
          ['Sie müssen Termine im Blick behalten', 'die Tabelle erinnert Sie von selbst an nichts'],
          ['Sie wollen eine Bestätigung oder Rechnung ausstellen', 'sie wird von Hand geschrieben, und bei jeder kann ein Fehler passieren'],
          ['Vergangene Jahre', 'entweder haben Sie zehn Dateien oder eine unübersichtliche'],
        ]}
      />
      <P>
        Wenn Sie sich in keiner Zeile wiederfinden, bleiben Sie bei Excel. Ernsthaft. Das Werkzeug ohne Grund
        zu wechseln ist nur zusätzliche Arbeit.
      </P>

      <H2 id="housio">Wie Housio das löst</H2>
      <P>
        Housio ist die App, die wir rund um genau dieses Problem bauen — hier sehen Sie, was sie von den vier
        Säulen abdeckt und wie.
      </P>
      <Seznam>
        <Polozka>
          <strong>Alles bei der Wohnung, nicht beim Eintragstyp.</strong> Jede Immobilie hat eine Karte mit
          Reitern: Mieter, Verträge, Zahlungen, Ausgaben, Energie, Versicherung, Revisionen, Dokumente. Die
          Frage „Was hat mich die Wohnung in Michálkovice letztes Jahr gekostet?“ beantworten Sie an einer Stelle.
        </Polozka>
        <Polozka>
          <strong>Termine sind von selbst sichtbar.</strong> Auslaufende Verträge und abgelaufene oder
          bevorstehende Revisionen leuchten in der Übersicht auf, ohne dass Sie sie anklicken müssen.
        </Polozka>
        <Polozka>
          <strong>Miete und Vorauszahlungen von Anfang an getrennt.</strong> Die Sollstellung ergibt sich aus
          dem Vertrag, und dagegen wird eingetragen, was tatsächlich eingegangen ist. Die Differenz sehen Sie
          auf den ersten Blick.
        </Polozka>
        <Polozka>
          <strong>Belege werden aus den Daten gedruckt, die Sie schon haben.</strong> Bestätigung über die
          Mietzahlung, Rechnung, jährliche Nebenkostenabrechnung, Bestätigung über Erhalt
          und Rückzahlung der <OdkazClanek slug="jistota-kauce">Kaution</OdkazClanek> mit Aufstellung der Abzüge
          und Zinsen. Nichts wird abgetippt, deshalb kann ein Beleg nichts anderes sagen als die
          Aufzeichnungen.
        </Polozka>
        <Polozka>
          <strong>Export nach Excel jederzeit.</strong> Das gesamte Portfolio oder eine Immobilie, nach Blättern.
          Für die Buchhaltung, für einen Miteigentümer oder einfach, weil Sie Ihre Daten haben wollen.
        </Polozka>
        <Polozka>
          <strong>Zugang für Eigentümer und Team.</strong> Der Eigentümer einer Wohnung, der sie Ihnen anvertraut
          hat, kann sich die Belegung und das Ergebnis selbst ansehen — ohne Ihre anderen Wohnungen zu sehen.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Das häufigste Szenario, weshalb Leute Housio anlegen, ist nicht „ich will eine moderne App“. Es ist:
          Im März sitzen sie über der Steuererklärung, haben die Einnahmen in der Bank, die Ausgaben in drei
          Ordnern und einen Teil der Rechnungen als Fotos im Handy — und nehmen sich vor, dass es nächstes Jahr
          nicht so läuft.
        </p>
      </Ramecek>

      <H2 id="nedela">Was Housio nicht macht</H2>
      <P>
        Das ist der Teil, den die meisten Produkttexte auslassen, obwohl er entscheidet, ob das Werkzeug für
        Sie sinnvoll ist.
      </P>
      <Seznam>
        <Polozka>
          <strong>Es gleicht keine Zahlungen aus der Bank ab.</strong> Eine Bankanbindung haben wir nicht,
          Zahlungen werden eingetragen. Solange wir sie nicht wirklich haben, versprechen wir sie nicht.
        </Polozka>
        <Polozka>
          <strong>Es bietet keine Vertragsvorlagen.</strong> Eine Vorlage, die kein Anwalt geprüft hat, ist vor
          Gericht eher ein Risiko als eine Hilfe. Housio erfasst Verträge und arbeitet mit ihren Zahlen, einen
          Juristen ersetzt es nicht.
        </Polozka>
        <Polozka>
          <strong>Es verwaltet keine Buchungen.</strong> Bei der Kurzzeitvermietung erfasst es Aufenthalte und
          kann die Belegung aus dem Kalender von Airbnb oder Booking.com einlesen, ein Buchungssystem ist es
          aber nicht.
        </Polozka>
        <Polozka>
          <strong>Es trifft keine Entscheidungen für Sie.</strong> Ob eine Reparatur eine
          <OdkazHeslo slug="technicke-zhodnoceni"> technische Wertverbesserung</OdkazHeslo> ist, ob Sie kündigen
          und welchen Zinssatz Sie bei der Kaution verwenden — das bleibt bei Ihnen und Ihrem Berater. Housio
          liefert die Unterlagen.
        </Polozka>
        <Polozka>
          <strong>Es ist kein Buchhaltungsprogramm.</strong> Mit Mehrwertsteuer arbeitet es nicht, und eine
          doppelte Buchführung führt es nicht. Wenn Sie Gewerberäume als Mehrwertsteuerzahler vermieten,
          brauchen Sie etwas anderes.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Eine Immobilie ist in Housio dauerhaft kostenlos und ohne Karte — genug, um herauszufinden, ob es zu
          Ihnen passt, bevor Sie das ganze Portfolio übertragen. Und falls nicht, exportieren Sie alles nach
          Excel und gehen.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="8. Oktober 2026" zdroje={META.zdroje} />
    </>
  )
}
