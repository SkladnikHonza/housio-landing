import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zvyseni-najmu',
  nadpis: 'Miete erhöhen in Tschechien 2026: Inflationsklausel und gesetzliches Verfahren',
  perex: 'Wann eine Mitteilung genügt, wann Sie die Zustimmung des Mieters brauchen, warum es eine Obergrenze von zwanzig Prozent in drei Jahren gibt und wie lange die ganze Erhöhung dauert. Mit Mustervorschlag und fünf Fehlern, an denen eine Erhöhung scheitert.',
  tema: 'najemne',
  datum: '2026-10-01',
  minut: 9,
  sekce: [
    { id: 'kdy', nadpis: 'Wann Sie die Miete überhaupt erhöhen können' },
    { id: 'dolozka', nadpis: 'Inflationsklausel: wie Sie sie formulieren und danach rechnen' },
    { id: 'postup', nadpis: 'Verfahren nach § 2249 Schritt für Schritt' },
    { id: 'strop', nadpis: 'Obergrenze 20 % in drei Jahren und die Einmal-im-Jahr-Regel' },
    { id: 'soud', nadpis: 'Wenn der Mieter nicht zustimmt oder schweigt' },
    { id: 'zalohy', nadpis: 'Nebenkostenvorauszahlungen ändern sich ganz anders' },
    { id: 'chyby', nadpis: 'Fünf Fehler, wegen derer die Erhöhung nicht gilt' },
  ],
  faq: [
    {
      otazka: 'Kann ich die Miete bei einem befristeten Vertrag erhöhen?',
      odpoved: 'Ja. Das Verfahren nach § 2249 und die Inflationsklausel funktionieren bei befristeten und unbefristeten Mietverhältnissen gleich. Der Unterschied ist nur, dass es sich bei einem kurzen Vertrag auf ein Jahr meist lohnt, abzuwarten und die neue Höhe direkt im nächsten Vertrag zu vereinbaren.',
    },
    {
      otazka: 'Muss der Mieter der Erhöhung zustimmen?',
      odpoved: 'Einseitig können Sie ihm die Miete nicht erhöhen. Antwortet er aber auf einen schriftlichen Vorschlag nicht innerhalb von zwei Monaten mit Zustimmung, haben Sie weitere drei Monate Zeit, beim Gericht zu beantragen, dass es die Höhe der Miete selbst festlegt. Das Gericht setzt die Miete dann bis zur ortsüblichen Höhe fest.',
    },
    {
      otazka: 'Wie oft kann ich die Miete erhöhen?',
      odpoved: 'Ein Vorschlag, der früher als ein Jahr nach der letzten Erhöhung gestellt wird, ist unbeachtlich. Praktisch also einmal in zwölf Monaten — und immer nur bis zur Obergrenze von zwanzig Prozent für die letzten drei Jahre zusammen.',
    },
    {
      otazka: 'Was, wenn der Mieter auf den Vorschlag überhaupt nicht reagiert?',
      odpoved: 'Schweigen gilt als Ablehnung, nicht als Zustimmung. Nach Ablauf von zwei Monaten läuft für Sie eine dreimonatige Frist für den Antrag beim Gericht. Lassen Sie sie verstreichen, müssen Sie mit einem neuen Vorschlag von vorn beginnen.',
    },
    {
      otazka: 'Gilt die Obergrenze von 20 % auch bei einer Inflationsklausel?',
      odpoved: 'Nein. Die Obergrenze ist an das gesetzliche Verfahren gebunden. Haben Sie im Vertrag vereinbart, wie sich die Miete ändert, richtet man sich nach dem Vertrag, und § 2249 wird nicht angewendet. Deshalb ist eine gut formulierte Klausel für den Vermieter vorteilhafter.',
    },
  ],
  zdroje: ['§ 2249 und § 2250 des Bürgerlichen Gesetzbuchs', 'Regierungsverordnung Nr. 453/2013 Slg.'],
}

export default function ZvyseniNajmu() {
  return (
    <>
      <Perex>
        Die Miete erhöht man nicht, indem man dem Mieter einen höheren Betrag in die nächste Sollstellung
        schreibt. Es kommt auf eine einzige Sache an — ob Sie im Vertrag eine Inflationsklausel haben. Haben Sie
        keine, gilt das genaue Verfahren aus dem Bürgerlichen Gesetzbuch, mit eigenen Fristen, einer
        Obergrenze und Folgen, wenn Sie es verletzen.
      </Perex>

      <Shrnuti>
        <li>Eine Inflationsklausel im Vertrag geht dem Gesetz vor und hat keine Obergrenze von zwanzig Prozent.</li>
        <li>Ohne Klausel brauchen Sie einen schriftlichen Vorschlag, zwei Monate für die Stellungnahme und Geduld — die neue Miete gilt frühestens ab dem dritten Monat.</li>
        <li>Die Erhöhung darf zusammen mit den Erhöhungen der letzten drei Jahre 20 % nicht übersteigen.</li>
        <li>Einen neuen Vorschlag können Sie frühestens ein Jahr nach dem vorherigen stellen.</li>
        <li>Nebenkostenvorauszahlungen hängen nicht mit der Miete zusammen und ändern sich separat.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Wann Sie die Miete überhaupt erhöhen können</H2>
      <P>
        Alles hängt davon ab, was in Ihrem Vertrag steht. Es gibt drei Möglichkeiten, und jede führt woandershin.
      </P>
      <Tabulka
        hlavicka={['Was im Vertrag steht', 'Was gilt', 'Wie lange es dauert']}
        radky={[
          ['Inflationsklausel', 'Man richtet sich nach ihr, das gesetzliche Verfahren wird nicht angewendet', 'Mitteilung, fertig'],
          ['Nichts zur Erhöhung', 'Es gilt § 2249 — Vorschlag, Fristen, Obergrenze 20 %', 'Mindestens 3 Monate'],
          ['Erhöhung ist ausgeschlossen', 'Einseitig erhöhen Sie nicht, nur per Vereinbarung', 'Je nach Vereinbarung'],
        ]}
      />
      <P>
        Achten Sie auf eine Sache, die viele Vermieter übersehen: Eine Vereinbarung über die Erhöhung muss nicht
        mit „Inflationsklausel“ überschrieben sein. Es reicht irgendein Satz darüber, wie sich die Miete im Lauf
        der Zeit ändert — und schon richtet man sich danach.
      </P>

      <H2 id="dolozka">Inflationsklausel: wie Sie sie formulieren und danach rechnen</H2>
      <P>
        Die Inflationsklausel (inflační doložka) ist der sauberste Weg. Der Mieter weiß im Voraus, was ihn
        erwartet, Sie müssen nichts verhandeln, und die Obergrenze von zwanzig Prozent gilt für Sie nicht. Eine
        gut formulierte Klausel benennt immer vier Dinge.
      </P>
      <Seznam>
        <Polozka><strong>Wonach</strong> erhöht wird — meist nach dem Verbraucherpreisindex, den das Tschechische Statistikamt (Český statistický úřad, ČSÚ) veröffentlicht.</Polozka>
        <Polozka><strong>Für welchen Zeitraum</strong> der Index genommen wird — typischerweise die Inflationsrate des vorangegangenen Kalenderjahres.</Polozka>
        <Polozka><strong>Ab wann</strong> der neue Betrag gilt — ab Januar oder ab dem Jahrestag des Vertrags.</Polozka>
        <Polozka><strong>Wie es dem Mieter mitgeteilt wird</strong> — schriftlich, mit Angabe der Berechnung.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          „Die Miete erhöht sich jährlich zum 1. Januar um die Inflationsrate, ausgedrückt als Zuwachs des
          durchschnittlichen Verbraucherpreisindex für das vorangegangene Kalenderjahr, wie vom Tschechischen
          Statistikamt veröffentlicht. Der Vermieter teilt dem Mieter die neue Höhe der Miete spätestens bis
          zum 31. Januar schriftlich einschließlich der Berechnung mit. Erfolgt keine Mitteilung, bleibt die
          Miete unverändert.“
        </p>
      </Ramecek>
      <Ramecek druh="priklad">
        <p>
          Miete 20.000 CZK, Inflation im Vorjahr 3,1 % (die Zahl dient nur zur Veranschaulichung, die
          tatsächliche veröffentlicht das ČSÚ). Die neue Miete beträgt 20.000 × 1,031 = <strong>20.620 CZK</strong>.
        </p>
        <p>
          Die Nebenkostenvorauszahlungen ändern sich dadurch nicht — sie richten sich nach dem tatsächlichen
          Verbrauch, nicht nach der Inflation.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Eine Klausel, die nur sagt „die Miete erhöht sich jährlich um die Inflation“, ist in der Praxis oft eine
          Streitquelle: Es ist nicht klar, um welche Inflation es geht, für welchen Zeitraum und ab wann die neue
          Miete gilt. Im Streitfall wird eine unklare Vereinbarung eher zugunsten des Mieters ausgelegt, der als
          schwächere Partei gilt.
        </p>
      </Ramecek>

      <H2 id="postup">Verfahren nach § 2249 Schritt für Schritt</H2>
      <P>
        Sie haben keine Klausel? Das Gesetz erlaubt Ihnen nicht, die Miete einseitig zu erhöhen, gibt Ihnen aber
        einen Weg, auch ohne Zustimmung des Mieters zu einer höheren Miete zu kommen. Es dauert nur und hat Regeln.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Ermitteln Sie die Vergleichsmiete.</strong> Vorschlagen können Sie höchstens den Betrag, der am
          Ort und zur Zeit für vergleichbare Wohnungen üblich ist. Die Kriterien der Vergleichbarkeit beschreibt
          die Regierungsverordnung Nr. 453/2013 Slg. — in der Praxis genügt es, drei aktuelle Angebote in
          derselben Lage, Größe und demselben Zustand auszudrucken und dem Vorschlag beizulegen.
        </Polozka>
        <Polozka>
          <strong>Schreiben Sie einen schriftlichen Vorschlag.</strong> Aus ihm muss die <em>konkrete Höhe</em> der
          neuen Miete hervorgehen, und er muss die Erfüllung der Voraussetzungen belegen. Ein Vorschlag, der die
          Höhe nicht enthält oder die Voraussetzungen nicht belegt, ist unbeachtlich — er setzt also überhaupt
          keine Frist in Gang.
        </Polozka>
        <Polozka>
          <strong>Stellen Sie ihn nachweisbar zu.</strong> Per Einschreiben, über das Datenpostfach (datová
          schránka) oder gegen Unterschrift. Ab der Zustellung laufen alle Fristen, Sie müssen also genau wissen,
          wann er angekommen ist.
        </Polozka>
        <Polozka>
          <strong>Warten Sie zwei Monate.</strong> So lange hat der Mieter Zeit für eine schriftliche
          Stellungnahme. Stimmt er zu, gilt die neue Miete ab dem dritten Kalendermonat nach Zugang des Vorschlags.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Der Vorschlag geht dem Mieter am 10. Februar zu. Die Frist für die Stellungnahme läuft bis zum 10. April.
          Stimmt er zu, gilt die neue Miete <strong>ab dem 1. Mai</strong> — also ab dem dritten Kalendermonat nach
          Zugang des Vorschlags. Vom Vorschlag bis zur ersten höheren Zahlung vergeht fast ein Vierteljahr.
        </p>
      </Ramecek>

      <H2 id="strop">Obergrenze 20 % in drei Jahren und die Einmal-im-Jahr-Regel</H2>
      <P>
        Zwei Beschränkungen, die am häufigsten übersehen werden:
      </P>
      <Seznam>
        <Polozka>
          <strong>Die vorgeschlagene Erhöhung darf zusammen mit den Erhöhungen der letzten drei Jahre 20 % nicht übersteigen.</strong>{' '}
          Damit soll verhindert werden, dass ein Mieter mit einer niedrigen Miete gelockt wird und diese dann
          sprunghaft steigt.
        </Polozka>
        <Polozka>
          <strong>Ein Vorschlag, der früher als ein Jahr nach der letzten Erhöhung gestellt wird, ist unbeachtlich.</strong>{' '}
          Erhöhen können Sie also höchstens einmal in zwölf Monaten.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Die Miete beträgt 20.000 CZK. Vor zwei Jahren haben Sie sie von 18.000 CZK erhöht. Die Obergrenze von 20 %
          berechnen Sie sicherheitshalber aus der Miete vor dieser Erhöhung: 18.000 × 1,2 = 21.600 CZK. Dieses Jahr
          können Sie also höchstens <strong>21.600 CZK</strong> vorschlagen — und nur dann, wenn vergleichbare Wohnungen
          in der Umgebung so viel bringen.
        </p>
        <p>
          In einem Jahr fällt die alte Erhöhung aus dem Dreijahresfenster, und der Spielraum öffnet sich wieder.
        </p>
      </Ramecek>

      <H2 id="soud">Wenn der Mieter nicht zustimmt oder schweigt</H2>
      <P>
        Schweigen ist keine Zustimmung. Teilt Ihnen der Mieter nicht innerhalb von zwei Monaten schriftlich mit,
        dass er zustimmt, haben Sie
        <strong> weitere drei Monate</strong>, um beim Gericht zu beantragen, dass es die Höhe der Miete festlegt.
        Das Gericht setzt sie bis zur ortsüblichen Höhe fest, und seine Entscheidung wirkt rückwirkend.
      </P>
      <P>
        Die dreimonatige Frist ist eine Ausschlussfrist. Lassen Sie sie verstreichen, beginnt das ganze Verfahren
        mit einem neuen Vorschlag von vorn — und in der Zwischenzeit läuft auch die Einjahresregel.
      </P>
      <Ramecek druh="pozor">
        <p>
          Erhöhen Sie die Miete nie, indem Sie einfach eine höhere Sollstellung schicken. Der Mieter zahlt Ihnen
          rechtmäßig weiter den ursprünglichen Betrag, und die Differenz können Sie nicht von ihm eintreiben.
          Schlimmer noch: Es entsteht der Eindruck einer Schuld, auf deren Grundlage Sie das Mietverhältnis
          unwirksam kündigen könnten.
        </p>
      </Ramecek>

      <H2 id="zalohy">Nebenkostenvorauszahlungen ändern sich ganz anders</H2>
      <P>
        Vorauszahlungen für Wasser, Wärme oder Strom haben mit der Mieterhöhung nichts zu tun. Diese können Sie
        separat ändern, wenn sich der Preis der Leistung, der Verbrauch oder die Zahl der Personen in der Wohnung
        ändert — typischerweise nach einer Abrechnung, die zeigt, dass die bisherige Vorauszahlung nicht gereicht
        hat. Die Änderung genügt es schriftlich mitzuteilen und zu begründen, meist eben mit Verweis auf die
        letzte Abrechnung.
      </P>
      <P>
        Ausführlich erläutere ich das im Artikel <OdkazClanek slug="vyuctovani-sluzeb">Nebenkostenabrechnung</OdkazClanek>,
        wo auch die Fristen und die Verzugsstrafe behandelt werden. Praktisch ist es, die neue Höhe der
        Vorauszahlungen ins <OdkazClanek slug="evidencni-list">Evidenzblatt (evidenční list)</OdkazClanek> einzutragen,
        das sich ohne Vertragsnachtrag ändern lässt.
      </P>

      <H2 id="chyby">Fünf Fehler, wegen derer die Erhöhung nicht gilt</H2>
      <Seznam cislovany>
        <Polozka><strong>Vorschlag ohne konkreten Betrag.</strong> „Ich erhöhe um die Inflation“ genügt nicht, es muss eine Zahl drinstehen.</Polozka>
        <Polozka><strong>Nicht belegte Vergleichsmiete.</strong> Ohne Unterlagen ist der Vorschlag unbeachtlich.</Polozka>
        <Polozka><strong>Erhöhung über die Obergrenze.</strong> Die zwanzig Prozent werden für drei Jahre rückwirkend gerechnet, nicht für eins.</Polozka>
        <Polozka><strong>Zwei Vorschläge kurz hintereinander.</strong> Früher als ein Jahr nach der vorherigen Erhöhung ist ein Vorschlag unbeachtlich.</Polozka>
        <Polozka><strong>Nicht nachgewiesene Zustellung.</strong> Eine E-Mail ohne Bestätigung hält vor Gericht nicht stand, und die Fristen laufen nicht.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio führt bei jeder Immobilie die Mietgeschichte nach den Verträgen. Tragen Sie eine neue Höhe ab
          einem bestimmten Datum ein, werden die monatlichen Zahlungen automatisch danach neu berechnet — ältere
          Monate bleiben beim ursprünglichen Betrag, neue werden mit dem neuen gerechnet. Sie müssen nichts
          rückwirkend umschreiben und sich nicht merken, ab wann was gilt. An derselben Stelle holen Sie sich
          dann auch die Unterlagen für die Abrechnung oder für die Buchhaltung.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1. Oktober 2026" zdroje={META.zdroje} />
    </>
  )
}
