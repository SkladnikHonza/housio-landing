import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vydaje-z-pronajmu',
  nadpis: 'Tatsächliche Ausgaben bei der Vermietung in Tschechien: was absetzbar ist, welche Belege',
  perex: 'Wann tatsächliche Ausgaben die 30-%-Pauschale schlagen, was genau Sie von der Miete abziehen dürfen, wie es sich mit dem Reparaturfonds und der technischen Aufwertung verhält, wie lange Sie Belege aufbewahren und was gilt, wenn Sie mehrere Wohnungen haben oder sie zu zweit besitzen.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'kdy', nadpis: 'Wann sich tatsächliche Ausgaben lohnen' },
    { id: 'seznam', nadpis: 'Was Sie abziehen können' },
    { id: 'fond-oprav', nadpis: 'Reparaturfonds: Ausgabe schon bei Zahlung' },
    { id: 'oprava', nadpis: 'Reparatur oder technische Aufwertung' },
    { id: 'doklady', nadpis: 'Aufzeichnungen und wie lange Belege aufzubewahren sind' },
    { id: 'vice-bytu', nadpis: 'Mehrere Wohnungen, Ehepaare und Miteigentümer' },
  ],
  faq: [
    {
      otazka: 'Kann ich bei einer Wohnung die Pauschale und bei einer anderen die tatsächlichen Ausgaben geltend machen?',
      odpoved: 'Nein. Die Mieteinnahmen nach § 9 bilden eine Teilbemessungsgrundlage, und die Art der Geltendmachung der Ausgaben wählen Sie für alle vermieteten Immobilien zusammen. Für das nächste Jahr können Sie sie ändern, rückwirkend in einer eingereichten Erklärung nicht.',
    },
    {
      otazka: 'Ist der Beitrag zum Reparaturfonds eine steuerlich absetzbare Ausgabe?',
      odpoved: 'Ja. Nach der Anweisung GFŘ D-59 sind die Zahlungen des Wohnungseigentümers für Betriebsausgaben, also in den Reparaturfonds und auf das Konto der Gemeinschaft, bei jemandem, der keine Buchführung führt, im Zeitpunkt der Zahlung eine steuerliche Ausgabe. Der Teil, der für eine technische Aufwertung verwendet wird, wird aber erst über Abschreibungen geltend gemacht.',
    },
    {
      otazka: 'Wo liegt die Grenze zwischen Reparatur und technischer Aufwertung?',
      odpoved: 'Eine Reparatur versetzt die Sache in den ursprünglichen Zustand zurück. Eine technische Aufwertung ist ein Aufbau, Anbau, eine bauliche Änderung, Rekonstruktion oder Modernisierung. Übersteigen die Ausgaben dafür bei einem Vermögensgegenstand insgesamt 80.000 CZK, gehen sie nicht sofort in die Ausgaben, sondern erhöhen den Anschaffungspreis und werden abgeschrieben.',
    },
    {
      otazka: 'Wie lange muss ich Quittungen für Reparaturen aufbewahren?',
      odpoved: 'Mindestens bis zum Ende der Frist für die Steuerfestsetzung für das betreffende Jahr. Diese beträgt drei Jahre ab Ablauf der Frist für die Abgabe der Erklärung und verlängert sich unter bestimmten Umständen, höchstens auf zehn Jahre. Belege zum Kauf der Wohnung und zur technischen Aufwertung bewahren Sie während der gesamten Abschreibungsdauer auf.',
    },
    {
      otazka: 'Wir vermieten eine Wohnung, die meiner Frau und mir im gemeinsamen Vermögen gehört. Wer reicht die Erklärung ein?',
      odpoved: 'Mieteinnahmen aus dem gemeinsamen Vermögen der Ehegatten werden nach § 9 Abs. 2 des Einkommensteuergesetzes nur bei einem der Ehegatten versteuert. Dieser gibt die gesamte Einnahme und alle Ausgaben an. Wer von Ihnen das sein wird, bestimmen Sie selbst, der andere Ehegatte erklärt die Vermietung dann nicht.',
    },
  ],
  zdroje: [
    '§ 9, § 12, § 26 Abs. 8 und § 33 des Gesetzes Nr. 586/1992 Slg., über die Einkommensteuern',
    'Anweisung GFŘ D-59, Teil zu § 9 Abs. 3',
    '§ 97 Abs. 5 und § 148 der Abgabenordnung (Gesetz Nr. 280/2009 Slg.)',
  ],
}

export default function VydajeZPronajmu() {
  return (
    <>
      <Perex>
        Die Pauschale ist bequem: Sie ziehen 30 % ab und belegen nichts. Wer aber eine Hypothek hat, die Wohnung abschreibt
        oder dieses Jahr den Heizkessel getauscht hat, zahlt mit der Pauschale unnötig mehr Steuer. Dieser Artikel geht nur bei
        den Ausgaben in die Tiefe. Die Grundlagen, also wann Sie die Erklärung einreichen und wie § 9 funktioniert, finden Sie
        im Artikel zu den <OdkazClanek slug="dane-z-pronajmu">Steuern auf Mieteinnahmen</OdkazClanek>.
      </Perex>

      <Shrnuti>
        <li>Tatsächliche Ausgaben (skutečné výdaje) lohnen sich, sobald sie höher sind als 30 % der Einnahmen. Mit Hypothek und Abschreibungen ist das fast immer so.</li>
        <li>Der Beitrag zum Reparaturfonds (fond oprav) ist eine Ausgabe in dem Jahr, in dem Sie ihn zahlen. Ausgenommen ist der Teil, der in eine technische Aufwertung fließt.</li>
        <li>Maßnahmen über 80.000 CZK, die die Wohnung aufwerten, werden nicht sofort abgezogen, sondern abgeschrieben.</li>
        <li>Bewahren Sie Belege mindestens drei Jahre nach der Erklärungsfrist auf. Für Abschreibungen während der gesamten Abschreibungsdauer.</li>
        <li>Pauschale und tatsächliche Ausgaben lassen sich nicht über verschiedene Wohnungen kombinieren. Sie wählen einmal für alle.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Wann sich tatsächliche Ausgaben lohnen</H2>
      <P>
        Nach <Zakon>§ 9 Abs. 4 des Einkommensteuergesetzes</Zakon> können Sie statt nachgewiesener Ausgaben 30 % der
        Mieteinnahmen abziehen, höchstens 600.000 CZK im Jahr. Die Regel ist also einfach: Wenn Ihre tatsächlichen Ausgaben im
        Jahr höher sind als 30 % der Miete, lohnt es sich, sie geltend zu machen.
      </P>
      <P>
        Die Pauschale hat zwei Haken, über die kaum gesprochen wird:
      </P>
      <Seznam>
        <Polozka>
          <strong>Sie deckt wirklich alles ab.</strong> Nach <Zakon>§ 9 Abs. 5 des Einkommensteuergesetzes</Zakon> sind darin
          sämtliche mit der Vermietung verbundenen Ausgaben enthalten. Zur Pauschale lassen sich weder Zinsen noch eine große
          Reparatur hinzufügen.
        </Polozka>
        <Polozka>
          <strong>Abschreibungen in Pauschaljahren verfallen.</strong> Nach <Zakon>§ 26 Abs. 8 des Einkommensteuergesetzes</Zakon> führen
          Sie sie im Jahr mit Pauschale nur in den Aufzeichnungen. Dieses Abschreibungsjahr geht Ihnen verloren, und die
          Abschreibung verlängert sich nicht darum.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          <strong>Zweizimmerwohnung (2+kk) mit einem Anschaffungspreis von 2.000.000 CZK ohne Grundstücksanteil, Miete 15.000 CZK monatlich, also 180.000 CZK jährlich.</strong>
        </p>
        <p>
          <strong>Pauschale:</strong> Ausgaben 54.000 CZK, Bemessungsgrundlage 126.000 CZK, Steuer 15 % = 18.900 CZK.
        </p>
        <p>
          <strong>Tatsächliche Ausgaben:</strong> Abschreibung (linear, 3,4 % im zweiten und den folgenden Jahren) 68.000 + Hypothekenzinsen 40.000 + Reparaturfonds
          18.000 + Reparaturen 6.000 + Versicherung 3.000 + Grundsteuer 1.200 = 136.200 CZK.
          Bemessungsgrundlage 43.800 CZK, Steuer 15 % = 6.570 CZK.
        </p>
        <p>
          Der Unterschied liegt bei über 12.000 CZK in einem einzigen Jahr. Ohne Hypothek und ohne Abschreibung würden die
          tatsächlichen Ausgaben aber nur 28.200 CZK betragen, und die Pauschale würde klar gewinnen.
        </p>
      </Ramecek>
      <P>
        Ihre eigenen Zahlen können Sie im <OdkazKalkulacka slug="dan-z-pronajmu">Rechner für die Steuer auf
        Mieteinnahmen</OdkazKalkulacka> durchspielen und die Abschreibung im <OdkazKalkulacka slug="odpisy-nemovitosti">Abschreibungsrechner</OdkazKalkulacka> berechnen.
        Achtung: Die gewählte Methode lässt sich in einer eingereichten Erklärung nicht mehr rückwirkend ändern.
      </P>

      <H2 id="seznam">Was Sie abziehen können</H2>
      <P>
        Allgemein gilt: Eine Ausgabe ist, was Sie zur Erzielung, Sicherung und Erhaltung der Mieteinnahmen aufgewendet haben.
        Bei einer gewöhnlichen Wohnung geht es vor allem um Folgendes:
      </P>
      <Tabulka
        hlavicka={['Ausgabe', 'Worauf Sie achten sollten']}
        radky={[
          ['Zinsen aus der Hypothek oder dem Kredit für die vermietete Wohnung', 'Nur Zinsen, keine Tilgung. Die Bestätigung schickt Ihnen die Bank jedes Jahr.'],
          ['Abschreibungen der Wohnung', 'Fünfte Abschreibungsgruppe, 30 Jahre. Das Grundstück wird nicht abgeschrieben.'],
          ['Beiträge zum Reparaturfonds und zur Hausverwaltung', 'Ausgabe bei Zahlung, außer dem Teil für technische Aufwertung. Mehr unten.'],
          ['Reparaturen und Instandhaltung, die Sie zahlen', 'Nicht Kleinreparaturen, die der Mieter zahlt.'],
          ['Versicherung der Wohnung und Haftpflicht', 'Nur Versicherungen, die die vermietete Wohnung betreffen.'],
          ['Grundsteuer', 'Für die vermietete Wohnung, im Jahr der Zahlung.'],
          ['Verwaltervergütung, Maklerprovision, Inserate', 'Sofern sie die Vermietung betreffen, nicht den Verkauf der Wohnung.'],
          ['Kontogebühren für das Mietkonto, Fahrten zur Wohnung, Porto', 'Sie müssen den Zusammenhang mit der Vermietung belegen können.'],
        ]}
      />
      <H3>Was keine Ausgabe ist</H3>
      <Seznam>
        <Polozka>
          <strong>An den Mieter weiterberechnete Nebenleistungen.</strong> Wenn Sie Vorauszahlungen für Wasser, Wärme oder
          Reinigung erheben und nach den tatsächlichen Kosten abrechnen, sind sie nach der Anweisung GFŘ D-59 weder Ihre
          Einnahme noch Ihre Ausgabe. Setzen Sie sie also nicht unter die Ausgaben, auch wenn die Eigentümergemeinschaft (SVJ)
          sie Ihnen berechnet.
        </Polozka>
        <Polozka>
          <strong>Tilgungsraten.</strong> Das Geld für den Kauf der Wohnung fließt über die Abschreibungen in die Ausgaben ein.
        </Polozka>
        <Polozka>
          <strong>Ausstattung und Maßnahmen für den Eigenbedarf.</strong> Wenn Sie einen Teil des Jahres selbst in der Wohnung
          wohnen, werden die Ausgaben anteilig gekürzt.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Hypothekenzinsen können Sie nicht doppelt abziehen. Der Zinsabzug von der Bemessungsgrundlage nach{' '}
          <Zakon>§ 15 des Einkommensteuergesetzes</Zakon> ist für das eigene Wohnen bestimmt, und wenn Sie die Wohnung zur
          Vermietung nutzen, lässt er sich laut Gesetz nur anteilig geltend machen. Die Zinsen für die Mietdauer gehören in die
          Ausgaben aus der Vermietung, und zwar nur bei tatsächlichen Ausgaben. Mit der Pauschale haben Sie davon nichts.
        </p>
      </Ramecek>

      <H2 id="fond-oprav">Reparaturfonds: Ausgabe schon bei Zahlung</H2>
      <P>
        Um den <OdkazHeslo slug="fond-oprav">Reparaturfonds</OdkazHeslo> kursieren bis heute viele widersprüchliche Ratschläge.
        Früher wurde tatsächlich behauptet, eine Ausgabe sei erst die Reparatur, die die Gemeinschaft aus dem Fonds bezahlt.
        Heute gilt die Anweisung der Generaldirektion der Finanzverwaltung (Generální finanční ředitelství) <strong>GFŘ D-59</strong>,
        konkret ihr Teil zu <Zakon>§ 9 Abs. 3</Zakon>:
      </P>
      <Seznam>
        <Polozka>
          Zahlungen des Wohnungseigentümers für Betriebsausgaben, also in den Reparaturfonds und auf das Konto der Gemeinschaft,
          sind beim Steuerpflichtigen ohne Buchführung <strong>im Zeitpunkt der Zahlung eine steuerliche Ausgabe</strong>.
          Der 2026 gezahlte Reparaturfonds gehört in die Erklärung für 2026.
        </Polozka>
        <Polozka>
          Sind die Zahlungen oder ein Teil davon für eine <strong>technische Aufwertung</strong> der gemeinschaftlichen Teile
          bestimmt, etwa für eine Wärmedämmung oder einen neuen Aufzug, sind sie erst nach deren Fertigstellung eine Ausgabe,
          und zwar über Abschreibungen.
        </Polozka>
        <Polozka>
          Wenn das Geld, das Sie bereits als Betriebsausgabe geltend gemacht haben, letztlich für eine technische Aufwertung
          verwendet wird, kürzen Sie Ihre Ausgaben in dem Jahr, in dem die Aufwertung fertiggestellt wurde. Um Ihren Anteil
          daran erhöht sich der Anschaffungspreis der Wohnung.
        </Polozka>
      </Seznam>
      <P>
        In der Praxis bedeutet das, im Blick zu behalten, was die Gemeinschaft beschließt. Wenn die Versammlung eine aus dem
        Fonds finanzierte Wärmedämmung beschließt, ist das ein Signal, dass Sie der Punkt mit der Ausgabenkürzung betrifft. Der
        Verwalter sagt Ihnen in der Regel, welcher Anteil an der Maßnahme auf Ihre Einheit entfällt.
      </P>
      <Ramecek druh="pozor">
        <p>
          Die Vorschreibung der Eigentümergemeinschaft vermischt zwei verschiedene Dinge: Beiträge zur Hausverwaltung, die Ihre
          Kosten als Eigentümer sind, und Vorauszahlungen auf Nebenleistungen, die Sie an den Mieter weiterberechnen. In die
          Ausgaben gehört nur der erste Teil. Warum der Reparaturfonds nicht in die Vorauszahlungen des Mieters gehört, erkläre
          ich im Artikel dazu, <OdkazClanek slug="co-nelze-uctovat-najemnikovi">was der Vermieter dem Mieter nicht berechnen
          darf</OdkazClanek>.
        </p>
      </Ramecek>

      <H2 id="oprava">Reparatur oder technische Aufwertung</H2>
      <P>
        Hier wird in Steuererklärungen am häufigsten Fehler gemacht. Eine Reparatur ziehen Sie vollständig in dem Jahr ab, in
        dem Sie sie bezahlt haben. Eine <OdkazHeslo slug="technicke-zhodnoceni">technische Aufwertung</OdkazHeslo> (technické
        zhodnocení) verteilt sich über Abschreibungen auf Jahrzehnte.
      </P>
      <Tabulka
        hlavicka={['', 'Reparatur', 'Technische Aufwertung']}
        radky={[
          ['Was passiert', 'Abnutzung oder Beschädigung wird beseitigt, die Sache wird in den ursprünglichen Zustand zurückversetzt.', 'Aufbau, Anbau, bauliche Änderung, Rekonstruktion oder Modernisierung.'],
          ['Beispiel', 'Austausch eines gesprungenen Waschbeckens gegen ein gleichwertiges, neuer Putz, Reparatur der Dacheindeckung.', 'Badumbau mit geändertem Grundriss, neue Leitungen, Wärmedämmung, Klimaanlage.'],
          ['Steuerlich', 'Ausgabe im Jahr der Zahlung.', 'Über 80.000 CZK erhöht sie den Anschaffungspreis und wird abgeschrieben.'],
        ]}
      />
      <P>
        <Zakon>§ 33 des Einkommensteuergesetzes</Zakon> definiert eine <strong>Rekonstruktion</strong> als Eingriff, der den
        Zweck oder die technischen Parameter des Vermögensgegenstands ändert, und eine <strong>Modernisierung</strong> als
        Erweiterung der Ausstattung oder Verwendbarkeit. Die Grenze von 80.000 CZK wird insgesamt beim einzelnen
        Vermögensgegenstand berechnet, also bei der Wohnung. Übersteigen die Ausgaben für die Aufwertung 80.000 CZK nicht,
        können Sie wählen: sie sofort als Ausgabe abziehen oder dem Anschaffungspreis zuschlagen und abschreiben.
      </P>
      <Ramecek druh="priklad">
        <p>
          Zwischen zwei Mietern tauschen Sie im Bad die Wanne gegen eine gleich große aus, ersetzen gesprungene Fliesen durch
          neue und streichen. Insgesamt 70.000 CZK. Das ist eine Reparatur, und Sie ziehen sie dieses Jahr vollständig ab.
        </p>
        <p>
          Würden Sie die Wanne durch eine Duschkabine ersetzen, das Waschbecken versetzen und neue Leitungen für 150.000 CZK
          verlegen, ändern sich die technischen Parameter, und es handelt sich um eine technische Aufwertung. In die Ausgaben
          gelangt sie nur über Abschreibungen, verteilt auf die restliche Abschreibungsdauer der Wohnung.
        </p>
      </Ramecek>
      <P>
        Bei Bauarbeiten ist die Grenze oft strittig. Lassen Sie gemischte Rechnungen deshalb nach Positionen aufschlüsseln,
        damit sich trennen lässt, was Reparatur und was Aufwertung ist. Bei einer großen Maßnahme können Sie das Finanzamt um
        eine <strong>verbindliche Beurteilung</strong> (závazné posouzení) nach <Zakon>§ 33a des Einkommensteuergesetzes</Zakon> bitten,
        ob es sich um eine technische Aufwertung handelt. So haben Sie Sicherheit, bevor Sie die Erklärung abschicken.
      </P>

      <H2 id="doklady">Aufzeichnungen und wie lange Belege aufzubewahren sind</H2>
      <P>
        Wer tatsächliche Ausgaben geltend macht, muss nach <Zakon>§ 9 Abs. 6 des Einkommensteuergesetzes</Zakon> führen:
      </P>
      <Seznam>
        <Polozka>Aufzeichnungen über Einnahmen und Ausgaben in zeitlicher Reihenfolge,</Polozka>
        <Polozka>ein Verzeichnis des Vermögens, das er abschreibt,</Polozka>
        <Polozka>Aufzeichnungen über Bildung und Verwendung einer Reparaturrücklage, sofern er eine bildet,</Polozka>
        <Polozka>im Jahr, in dem die Vermietung endet, ein Verzeichnis der Forderungen und Schulden.</Polozka>
      </Seznam>
      <P>
        Das muss nichts Kompliziertes sein, eine übersichtliche Tabelle genügt. Zu jeder Ausgabe brauchen Sie aber einen Beleg,
        aus dem hervorgeht, was, wann, für wie viel und für welche Wohnung.
      </P>
      <H3>Wie lange Belege aufzubewahren sind</H3>
      <P>
        Nach <Zakon>§ 97 Abs. 5 der Abgabenordnung</Zakon> werden Aufzeichnungen und Belege bis zum Ablauf der Frist für die
        Steuerfestsetzung aufbewahrt. Diese beträgt nach <Zakon>§ 148 der Abgabenordnung</Zakon> drei Jahre und beginnt mit dem
        Tag, an dem die Frist für die Abgabe der Erklärung abgelaufen ist. Unter bestimmten Umständen, etwa nach einer
        nachträglichen Erklärung oder bei einer Steuerprüfung, verlängert sie sich, höchstens jedoch auf zehn Jahre.
      </P>
      <Tabulka
        hlavicka={['Beleg', 'Wie viele Jahre aufbewahren']}
        radky={[
          ['Rechnungen für Reparaturen, Versicherung, Grundsteuer, Reparaturfonds', 'Mindestens 3 Jahre nach der Frist für die Abgabe der Erklärung, lieber länger.'],
          ['Bankbestätigung über die Zinsen', 'Genauso wie die übrigen Ausgaben des betreffenden Jahres.'],
          ['Kaufvertrag, Belege zum Anschaffungspreis und zur technischen Aufwertung', 'Während der gesamten Abschreibungsdauer und danach noch bis zum Ende der Frist für das letzte Abschreibungsjahr.'],
          ['Mietverträge, Kontoauszüge mit der Miete', 'Mindestens 3 Jahre nach der Frist für die Abgabe der Erklärung.'],
        ]}
      />
      <P>
        Bei Abschreibungen geht es praktisch um Jahrzehnte, denn die Wohnung wird 30 Jahre lang abgeschrieben, und den
        Anschaffungspreis müssen Sie jederzeit während dieser Zeit belegen können. Elektronische Kopien genügen, sofern sie
        lesbar und vollständig sind.
      </P>

      <H2 id="vice-bytu">Mehrere Wohnungen, Ehepaare und Miteigentümer</H2>
      <H3>Mehrere Wohnungen</H3>
      <P>
        Alle Mieteinnahmen nach § 9 bilden eine Teilbemessungsgrundlage. Deshalb <strong>können Sie nicht bei einer Wohnung die
        Pauschale und bei einer anderen die tatsächlichen Ausgaben geltend machen</strong>. Sie wählen einmal für alles. Hat eine
        Wohnung eine Hypothek und ist die andere abbezahlt, entscheidet die Summe. Die Ausgaben erfassen Sie dabei nach
        Wohnungen. Wenn Sie eine verkaufen oder prüfen, ob sie sich lohnt, werden Sie das brauchen.
      </P>
      <H3>Ehegatten im gemeinsamen Vermögen</H3>
      <P>
        Gehört die Wohnung zum gemeinsamen Vermögen der Ehegatten, werden die Mieteinnahmen nach{' '}
        <Zakon>§ 9 Abs. 2 des Einkommensteuergesetzes</Zakon> <strong>nur bei einem der Ehegatten</strong> versteuert. Dieser gibt
        die gesamte Einnahme und alle Ausgaben an. Die Miete wird zwischen den Ehegatten nicht halbiert.
      </P>
      <H3>Bruchteilsmiteigentum</H3>
      <P>
        Wenn Sie die Wohnung etwa mit einem Geschwister oder mit einem Partner außerhalb der Ehe besitzen, versteuert jeder
        seinen Teil. Nach <Zakon>§ 12 Abs. 2 des Einkommensteuergesetzes</Zakon> gilt: Teilen Sie Einnahmen und Ausgaben nicht
        nach den Miteigentumsanteilen auf, können Sie Ausgaben nur in nachgewiesener Höhe geltend machen, also nicht pauschal.
        Am einfachsten ist es, alles nach den Anteilen auf dem Eigentumsblatt (list vlastnictví) aufzuteilen.
      </P>
      <Ramecek druh="priklad">
        <p>
          Zwei Brüder besitzen eine Wohnung je zur Hälfte. Miete 200.000 CZK jährlich, tatsächliche Ausgaben 90.000 CZK. Jeder
          erklärt 100.000 CZK Einnahmen und 45.000 CZK Ausgaben. Würden sie vereinbaren, dass der Ältere 60 % der Miete
          bekommt, die Ausgaben aber weiterhin halbiert werden, verlieren sie die Möglichkeit der Pauschale.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          In Housio erfassen Sie Ausgaben zur konkreten Wohnung mit Rechnung und Kategorie und laden sie am Jahresende zusammen
          mit den eingegangenen Zahlungen nach Excel herunter. Das eignet sich als Unterlage für die Steuererklärung oder für die
          Buchhalterin, vor allem wenn Sie mehrere Wohnungen haben.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. Dezember 2026" zdroje={META.zdroje} />
    </>
  )
}
