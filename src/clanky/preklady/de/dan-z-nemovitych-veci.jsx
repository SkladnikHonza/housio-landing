import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dan-z-nemovitych-veci',
  nadpis: 'Grundsteuer für die vermietete Wohnung in Tschechien: Erklärung, Fristen, Höhe',
  perex: 'Die Steuererklärung reichen Sie nur nach einer Änderung ein, 2027 bis zum 1. Februar. Zahlen müssen Sie bis zum 31. Mai, eine höhere Steuer in zwei Raten. Wie die Steuer für eine Wohnung berechnet wird, warum Sie seit 2024 fast das Doppelte zahlen und warum Sie sie dem Mieter nicht in die Abrechnung schreiben dürfen.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kdo', nadpis: 'Wer die Steuer zahlt und nach welchem Stand' },
    { id: 'priznani', nadpis: 'Wann Sie die Erklärung einreichen und wann nicht' },
    { id: 'terminy', nadpis: 'Fristen im Jahr 2027' },
    { id: 'vypocet', nadpis: 'Wie die Steuer für eine Wohnung berechnet wird' },
    { id: 'zmeny', nadpis: 'Was sich seit 2024 geändert hat und was 2027 zu erwarten ist' },
    { id: 'najemnik', nadpis: 'Die Steuer und der Mieter' },
    { id: 'vydaj', nadpis: 'Die Steuer als Ausgabe in der Einkommensteuererklärung' },
  ],
  faq: [
    {
      otazka: 'Muss ich jedes Jahr eine Grundsteuererklärung einreichen?',
      odpoved: 'Nein. Die Erklärung reichen Sie nur ein, wenn sich die für die Steuer maßgeblichen Umstände ändern, typischerweise wenn Sie eine Wohnung kaufen, verkaufen oder geschenkt bzw. geerbt bekommen. Ändern sich nur der Steuersatz, der Gemeindekoeffizient oder der Inflationskoeffizient, wird keine Erklärung eingereicht, und das Amt berechnet die Steuer selbst neu.',
    },
    {
      otazka: 'Bis wann muss die Grundsteuererklärung für 2027 eingereicht werden?',
      odpoved: 'Die gesetzliche Frist ist der 31. Januar. 2027 fällt der 31. Januar auf einen Sonntag, daher verschiebt sich die Frist nach § 33 Abs. 4 der Abgabenordnung auf den nächsten Arbeitstag, also auf Montag, den 1. Februar 2027.',
    },
    {
      otazka: 'Wann ist die Grundsteuer für 2027 fällig?',
      odpoved: 'Übersteigt die Jahressteuer 5.000 CZK nicht, zahlen Sie sie in einem Betrag bis zum 31. Mai 2027. Eine höhere Steuer ist in zwei gleichen Raten bis zum 31. Mai und bis zum 30. November 2027 fällig, Sie können sie aber auch komplett im Mai zahlen.',
    },
    {
      otazka: 'Kann ich die Grundsteuer an den Mieter weiterberechnen?',
      odpoved: 'Nicht als Nebenleistung. Die Steuer ist keine mit der Nutzung der Wohnung verbundene Leistung, gehört nicht in die Vorauszahlungen oder die Abrechnung, und Steuerpflichtiger ist immer der Eigentümer. Sie können sie nur in die Höhe der Miete einrechnen. Dann ist es aber Miete, die Sie versteuern und für deren Erhöhung eigene Regeln gelten.',
    },
    {
      otazka: 'Ist die Grundsteuer bei der Vermietung steuerlich absetzbar?',
      odpoved: 'Ja, wenn Sie bei den Mieteinnahmen die tatsächlichen Ausgaben geltend machen. Die gezahlte Steuer für die vermietete Wohnung nehmen Sie in die Ausgaben auf. Wenn Sie die Ausgabenpauschale von 30 % nutzen, ist die Steuer in der Pauschale bereits enthalten, und Sie ziehen sie nicht gesondert ab.',
    },
    {
      otazka: 'Ich habe die Wohnung im Laufe des Jahres verkauft. Wer zahlt die Steuer für dieses Jahr?',
      odpoved: 'Sie. Die Steuer wird nach dem Stand zum 1. Januar festgesetzt, wer also an diesem Tag Eigentümer war, zahlt die Steuer für das ganze Jahr. Der Käufer zahlt erst ab dem folgenden Jahr und reicht bis zum 31. Januar die Erklärung ein.',
    },
  ],
  zdroje: [
    'Gesetz Nr. 338/1992 Slg., über die Grundsteuer, § 8, § 10, § 11, § 11f, § 12, § 13a, § 13b und § 15',
    '§ 33 Abs. 4 des Gesetzes Nr. 280/2009 Slg., Abgabenordnung',
    'Gesetz Nr. 349/2023 Slg. (Konsolidierungspaket)',
    'Finanzministerium: Inflationskoeffizient für das Jahr 2027 (Juli 2026)',
  ],
}

export default function DanZNemovitychVeci() {
  return (
    <>
      <Perex>
        Die Grundsteuer ist die kleinste Steuer, die Sie als Vermieter zahlen, und vielleicht gerade deshalb wird sie
        vergessen. Die Erklärung wird nur einmal eingereicht, dann jahrelang nichts, und wenn dann eine neue Wohnung oder ein
        Verkauf ansteht, erinnert sich niemand, wie es funktioniert. Seit 2024 ist die Steuer zudem nicht mehr
        vernachlässigbar. Bei einer Wohnung in einer Großstadt sind es heute durchaus einige Hundert bis wenige Tausend Kronen
        im Jahr pro Wohnung.
      </Perex>

      <Shrnuti>
        <li>Die Grundsteuer (daň z nemovitých věcí) zahlt der Eigentümer nach dem Stand zum 1. Januar, auch wenn er die Wohnung vermietet.</li>
        <li>Erklärung nur nach einer Änderung: Kauf, Verkauf, Schenkung, Erbschaft. Für 2027 bis zum 1. Februar 2027.</li>
        <li>Fälligkeit bis 31. 5. 2027, eine Steuer über 5.000 CZK in zwei Raten (31. 5. und 30. 11.).</li>
        <li>Der Inflationskoeffizient beträgt für 2027 weiterhin 1,0. Die Höhe ändern aber die Gemeinden über örtliche Koeffizienten.</li>
        <li>Dem Mieter rechnen Sie sie nicht als Nebenleistung ab. Bei tatsächlichen Ausgaben ziehen Sie sie von der Einkommensteuer ab.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Wer die Steuer zahlt und nach welchem Stand</H2>
      <P>
        Steuerpflichtiger der Steuer auf Gebäude und Einheiten ist der <strong>Eigentümer</strong> (<Zakon>§ 8 des Gesetzes
        Nr. 338/1992 Slg.</Zakon>). Dass Sie die Wohnung vermieten, ändert daran nichts. Das Finanzamt (finanční úřad)
        interessiert sich für Sie, nicht für den Mieter.
      </P>
      <P>
        Die Steuer wird <strong>nach dem Stand zum 1. Januar</strong> des jeweiligen Jahres festgesetzt (<Zakon>§ 13b</Zakon>).
        Daraus folgen zwei Dinge, die Vermieter oft überraschen:
      </P>
      <Seznam>
        <Polozka>
          Verkaufen Sie die Wohnung im März, zahlen Sie die Steuer <strong>für das ganze Jahr</strong>. Der Käufer zahlt erst
          ab dem nächsten Jahr. Manchmal wird das im Kaufvertrag ausgeglichen, von Gesetzes wegen aber nicht.
        </Polozka>
        <Polozka>
          Kaufen Sie die Wohnung im Laufe des Jahres, zahlen Sie für dieses Jahr keine Steuer. Die Erklärung reichen Sie bis
          Ende Januar des Folgejahres ein.
        </Polozka>
      </Seznam>
      <P>
        Wer Eigentümer ist, entscheidet das Kataster. Beim Kauf also die Eintragung{' '}
        <OdkazHeslo slug="vklad-do-katastru">ins Kataster</OdkazHeslo> (vklad do katastru), nicht die Unterzeichnung des
        Kaufvertrags. Ausführlicher ist der Eintrag <OdkazHeslo slug="dan-z-nemovitych-veci">Grundsteuer</OdkazHeslo> in der
        Enzyklopädie.
      </P>

      <H2 id="priznani">Wann Sie die Erklärung einreichen und wann nicht</H2>
      <P>
        Die Erklärung wird <strong>nur eingereicht, wenn sich etwas ändert</strong>. Haben Sie sie einmal eingereicht, wird die
        Steuer in den Folgejahren in Höhe der zuletzt bekannten Steuer festgesetzt, und Sie müssen außer dem Bezahlen nichts
        tun (<Zakon>§ 13a</Zakon>).
      </P>
      <Tabulka
        hlavicka={['Situation', 'Erklärung einreichen?']}
        radky={[
          ['Sie haben eine Wohnung gekauft (Eintragung 2026 erfolgt)', 'ja, bis 1. 2. 2027'],
          ['Sie haben eine Wohnung verkauft und haben in der Region noch andere Immobilien', 'ja, wenn sich die Steuer ändert — prüfen Sie das bei Ihrem Finanzamt'],
          ['Sie haben eine Wohnung geschenkt bekommen oder geerbt', 'ja, bis 31. Januar des Jahres nach dem Erwerb'],
          ['Die Gemeinde hat den örtlichen Koeffizienten geändert', 'nein, das Amt berechnet die Steuer selbst neu'],
          ['Der Steuersatz im Gesetz oder der Inflationskoeffizient hat sich geändert', 'nein'],
          ['Nichts hat sich geändert', 'nein'],
        ]}
      />
      <P>
        Ändert sich im selben Bezirk des Finanzamts nur ein Teil, reichen Sie eine{' '}
        <strong>Teilerklärung</strong> nur für den geänderten Teil ein, nicht alles neu. Die Erklärung reichen Sie auf dem
        Formular auf Papier oder elektronisch über das Portal Moje daně ein.
      </P>
      <Ramecek druh="pozor">
        <p>
          <strong>Kauf zum Jahreswechsel.</strong> Haben Sie den Antrag auf Eintragung im Dezember gestellt, das Kataster ihn
          aber erst im Januar eingetragen, gilt eine besondere Frist: Sie reichen die Erklärung bis Ende des dritten Monats nach
          dem Monat ein, in dem die Eintragung erfolgt ist (<Zakon>§ 13a Abs. 11</Zakon>). Die genauen Bedingungen klären Sie
          bei Ihrem Finanzamt.
        </p>
      </Ramecek>
      <P>
        Bei Miteigentum genügt es, wenn einer der Miteigentümer die Erklärung einreicht. Reicht er sie aber nur für seinen
        Anteil ein, muss jeder Miteigentümer sie gesondert einreichen.
      </P>

      <H2 id="terminy">Fristen im Jahr 2027</H2>
      <Tabulka
        hlavicka={['Termin', 'Was', 'Warum gerade dieser Tag']}
        radky={[
          ['1. 2. 2027', 'Erklärung für 2027', 'der gesetzliche 31. Januar ist ein Sonntag, die Frist verschiebt sich auf Montag'],
          ['31. 5. 2027', 'Steuer bis 5.000 CZK komplett, bei höherer Steuer die erste Hälfte', '§ 15 des Grundsteuergesetzes'],
          ['30. 11. 2027', 'zweite Hälfte einer Steuer über 5.000 CZK', '§ 15 des Grundsteuergesetzes'],
        ]}
      />
      <P>
        Die Verschiebung der Frist ergibt sich aus <Zakon>§ 33 Abs. 4 der Abgabenordnung</Zakon>: Fällt der letzte Tag der Frist
        auf einen Samstag, Sonntag oder Feiertag, ist der letzte Tag der nächstfolgende Arbeitstag. Eine Steuer über 5.000 CZK
        können Sie auch komplett bis zum 31. Mai zahlen.
      </P>
      <P>
        Die Pflicht, rechtzeitig zu zahlen, haben Sie auch dann, wenn Ihnen vom Finanzamt kein Zahlschein kommt. Die übrigen
        Termine zum Jahreswechsel, von der Zählerablesung bis zur Einkommensteuererklärung, finden Sie im Artikel{' '}
        <OdkazClanek slug="uzaverka-roku-pronajimatele">Jahresabschluss für Vermieter</OdkazClanek>.
      </P>

      <H2 id="vypocet">Wie die Steuer für eine Wohnung berechnet wird</H2>
      <P>
        Bei einer Eigentumswohnung (das Gesetz spricht von einer Einheit) setzt sich die Steuer aus fünf Zahlen zusammen:
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Angepasste Wohnfläche</strong>: Wohnfläche der Wohnung mal 1,22, wenn zur Wohnung ein Grundstücksanteil
          gehört, sonst mal 1,20 (<Zakon>§ 10 Abs. 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Steuersatz</strong>: für Wohnungen 3,50 CZK pro m² (<Zakon>§ 11 Abs. 1</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Koeffizient nach Gemeindegröße</strong>: von 1,0 in einer Gemeinde bis 1.000 Einwohner über 3,5 in Städten
          über 50.000 Einwohner und Statutarstädten bis 4,5 in Prag. Die Gemeinde darf ihn per Verordnung um eine Kategorie
          erhöhen, Prag bis auf 5,0 (<Zakon>§ 11 Abs. 4 und 5</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Örtlicher Koeffizient</strong>: die Gemeinde kann ihn von 0,5 bis 5,0 festlegen. Legt sie ihn nicht fest,
          beträgt er 1,0 (<Zakon>§ 12</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Inflationskoeffizient</strong>: für 2027 beträgt er 1,0 (<Zakon>§ 11f</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Zweizimmerwohnung mit Kochnische (2+kk), 55 m² Wohnfläche und Grundstücksanteil. Die angepasste Fläche beträgt
          55 × 1,22 = 67,1 m². Die Basis ist 67,1 × 3,50 CZK = 234,85 CZK, und dann wird mit den Koeffizienten multipliziert.
        </p>
      </Ramecek>
      <Tabulka
        hlavicka={['Wo die Wohnung liegt', 'Koeffizienten', 'Steuer pro Jahr (ungefähr)']}
        radky={[
          ['Gemeinde mit 8.000 Einwohnern, ohne örtlichen Koeffizienten', '1,6 × 1,0', '376 CZK'],
          ['Statutarstadt, ohne örtlichen Koeffizienten', '3,5 × 1,0', '822 CZK'],
          ['Prag, ohne örtlichen Koeffizienten', '4,5 × 1,0', '1.057 CZK'],
          ['Prag, örtlicher Koeffizient 2,0', '4,5 × 2,0', '2.114 CZK'],
        ]}
      />
      <P>
        Das sind Modellgemeinden. Welcher Koeffizient in Ihrer gilt, erfahren Sie aus der allgemein verbindlichen Verordnung der
        Gemeinde (Sie finden sie in der Sammlung der Rechtsvorschriften der Gebietskörperschaften auf sbirkapp.gov.cz), oder
        fragen Sie beim Finanzamt nach. Haben Sie mehrere Wohnungen, wird jede gesondert berechnet, und die Steuern werden dann
        addiert.
      </P>

      <H2 id="zmeny">Was sich seit 2024 geändert hat und was 2027 zu erwarten ist</H2>
      <H3>Konsolidierungspaket: fast das Doppelte</H3>
      <P>
        Das Gesetz Nr. 349/2023 Slg., bekannt als Konsolidierungspaket (konsolidační balíček), hat die Grundsteuersätze ab 2024
        im Durchschnitt auf das 1,8-Fache erhöht. Bei Wohnungen stieg der Satz von 2 CZK auf 3,50 CZK pro m². Dieselbe Wohnung
        in Prag, die früher 600 CZK im Jahr kostete, kostet heute bei gleichen Koeffizienten über 1.050 CZK. Das
        Steueraufkommen hat sich zwischen 2023 und 2024 ungefähr verdoppelt.
      </P>
      <H3>Inflationskoeffizient: vorerst 1,0</H3>
      <P>
        Das Paket hat auch einen Inflationskoeffizienten eingeführt, der die Steuer automatisch mit den Preisen steigen lassen
        soll. Er wird aus dem Verbraucherpreisindex für Mai gegenüber Mai 2023 berechnet, auf eine Dezimalstelle abgerundet und
        kann nicht sinken. Für 2024 betrug er von Gesetzes wegen 1,0, und das Finanzministerium hat im Juli 2026 mitgeteilt,
        dass er <strong>auch für 2027 bei 1,0 bleibt</strong>. Durch die Inflation steigt die Steuer 2027 also nicht. Sobald die
        kumulierte Inflation seit Mai 2023 aber 10 % erreicht, springt der Koeffizient auf 1,1, und die Steuer steigt auf einen
        Schlag um ein Zehntel.
      </P>
      <H3>Gemeinden: hier bewegt sich dieses Jahr etwas</H3>
      <P>
        Über die endgültige Steuer entscheidet heute vor allem die Gemeinde. Verordnungen mit örtlichen Koeffizienten für 2027
        haben die Gemeinden im Laufe des Jahres 2026 beschlossen, für das nächste Jahr ist also schon alles klar. Manche
        Gemeinden erhöhen die Steuer, andere senken sie.
        Říčany zum Beispiel senkt den Koeffizienten für Wohnungen von 5,0 auf 0,8 mit der Begründung, einen Fehler aus der
        Verordnung für 2026 zu korrigieren. Eine Änderung des örtlichen Koeffizienten müssen Sie nicht melden, das Amt berechnet
        die Steuer selbst neu. Prüfen Sie sie aber, wenn die Zahlungsinformation kommt. Wer in einer Gemeinde vermietet, die den
        Koeffizienten angehoben hat, sieht das an der Rendite.
      </P>

      <H2 id="najemnik">Die Steuer und der Mieter</H2>
      <P>
        Eine häufige Frage: Kann ich die Steuer dem Mieter in die Nebenkostenabrechnung (vyúčtování služeb) schreiben?{' '}
        <strong>Nein.</strong>{' '}
        Vorauszahlungen und Abrechnung betreffen nur mit der Nutzung der Wohnung verbundene Leistungen nach dem Gesetz
        Nr. 67/2013 Slg., also Wärme, Wasser, Aufzug, Reinigung, Müll und Ähnliches. Die Grundsteuer gehört nicht dazu, sie ist
        eine Pflicht des Eigentümers. Dasselbe gilt für den Reparaturfonds der Eigentümergemeinschaft (SVJ) oder die
        Versicherung der Wohnung.
      </P>
      <P>
        Was Sie können, ist, <strong>die Steuer in die Miete einzurechnen</strong>. Wenn Sie die{' '}
        <OdkazClanek slug="vyse-najemneho">Höhe der Miete</OdkazClanek> festlegen, ist die Steuer einer der Kosten, die die
        Miete decken soll. Zwei Dinge sollten Sie aber im Kopf behalten:
      </P>
      <Seznam>
        <Polozka>
          Es ist dann schlicht Miete. Für sie gelten die{' '}
          <OdkazClanek slug="zvyseni-najmu">Regeln für Mieterhöhungen</OdkazClanek>, und Sie können sie während des Vertrags
          nicht nur deshalb anheben, weil die Gemeinde den Koeffizienten erhöht hat.
        </Polozka>
        <Polozka>
          Wenn der Mieter „die Steuer zahlt“, ist das Ihre Mieteinnahme, und Sie müssen sie komplett versteuern.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Die Gemeinde hat den örtlichen Koeffizienten erhöht, und die Steuer für Ihre Wohnung ist von 800 auf 2.400 CZK im Jahr
          gestiegen. Das sind 133 CZK monatlich mehr. In einen laufenden Vertrag können Sie das nicht übertragen, es sei denn,
          eine Inflationsklausel oder das gesetzliche Verfahren zur Mieterhöhung erlaubt es Ihnen. Bei einem neuen Vertrag oder
          einer Verlängerung können Sie es aber in die Miete einrechnen.
        </p>
      </Ramecek>

      <H2 id="vydaj">Die Steuer als Ausgabe in der Einkommensteuererklärung</H2>
      <P>
        Die Grundsteuer für die vermietete Wohnung ist eine Ausgabe zur Erzielung der Mieteinnahmen. Wie sie sich in der
        Einkommensteuererklärung auswirkt, hängt davon ab, welche Ausgaben Sie geltend machen:
      </P>
      <Seznam>
        <Polozka>
          <strong>Tatsächliche Ausgaben:</strong> Die gezahlte Steuer nehmen Sie zusammen mit Reparaturen, Versicherung,
          Hypothekenzinsen oder{' '}
          <OdkazHeslo slug="odpis">Abschreibungen</OdkazHeslo> in die Ausgaben auf. Bewahren Sie den Zahlungsbeleg auf.
          Siehe <OdkazHeslo slug="skutecne-vydaje">tatsächliche Ausgaben</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Ausgabenpauschale 30 %:</strong> Die Steuer ist in der Pauschale bereits „versteckt“, und Sie ziehen sie
          nicht gesondert ab. Siehe <OdkazHeslo slug="vydajovy-pausal">Ausgabenpauschale</OdkazHeslo>.
        </Polozka>
      </Seznam>
      <P>
        Bei einer Wohnung ist die Grundsteuer in der Erklärung eine Kleinigkeit. Bei mehreren Wohnungen und tatsächlichen
        Ausgaben wäre es aber schade, darauf zu verzichten. Was sich alles abziehen lässt und wie Sie zwischen Pauschale und
        tatsächlichen Ausgaben wählen, steht im Artikel{' '}
        <OdkazClanek slug="dane-z-pronajmu">Steuern auf Mieteinnahmen</OdkazClanek>. Einen schnellen Vergleich berechnet
        der <OdkazKalkulacka slug="dan-z-pronajmu">Rechner für die Steuer auf Mieteinnahmen</OdkazKalkulacka>.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio tragen Sie die gezahlte Grundsteuer bei der Wohnung als Ausgabe mit Kategorie und Beleg ein. Am Jahresende
          haben Sie sie zusammen mit den übrigen Ausgaben im Excel-Export, der als Grundlage für die Einkommensteuererklärung
          dient.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. Dezember 2026" zdroje={META.zdroje} />
    </>
  )
}
