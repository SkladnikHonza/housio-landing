import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'hypoteka-na-investicni-byt',
  nadpis: 'Hypothek für eine Anlagewohnung in Tschechien: Was sich seit April 2026 ändert',
  perex: 'Die Tschechische Nationalbank hat den Banken bei Investitionshypotheken strengere Grenzen empfohlen — LTV 70 % und DTI 7. Was das für die dritte Wohnung bedeutet, was als Investitionshypothek zählt und warum Zinsen steuerlich etwas anderes sind als die Rate.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'limity', nadpis: 'Welche Grenzen heute gelten' },
    { id: 'investicni', nadpis: 'Was eine Investitionshypothek ist' },
    { id: 'doporuceni', nadpis: 'Eine Empfehlung ist kein Verbot' },
    { id: 'prijem', nadpis: 'Rechnet die Bank die Miete als Einkommen an?' },
    { id: 'dane', nadpis: 'Zinsen ja, Tilgung nein' },
    { id: 'rizika', nadpis: 'Wovor man sich beim Hebel hüten sollte' },
  ],
  faq: [
    {
      otazka: 'Welche Grenzen für Hypotheken sind jetzt verbindlich?',
      odpoved: 'Verbindlich ist nur die Obergrenze für LTV: 80 % des Werts der belasteten Immobilie, bei Antragstellern unter 36 Jahren, die eigenen Wohnraum finanzieren, 90 %. Die Kennzahlen DTI und DSTI bleiben laut Beschluss des Bankrats der Tschechischen Nationalbank deaktiviert, also ohne verbindliche Obergrenze.',
    },
    {
      otazka: 'Was genau hat die Tschechische Nationalbank bei Investitionshypotheken empfohlen?',
      odpoved: 'In der Pressemitteilung vom 27. 11. 2025 hat sie den Kreditgebern empfohlen, ab dem 1. April 2026 bei Investitionshypotheken ein vorsichtigeres Niveau von LTV 70 % und DTI 7 anzuwenden. Das ist eine Empfehlung, keine verbindliche Verordnung — die Banken richten sich in der Praxis aber danach.',
    },
    {
      otazka: 'Wann ist eine Hypothek laut der Nationalbank eine Investitionshypothek?',
      odpoved: 'Nach der Definition aus derselben Mitteilung handelt es sich um einen Kredit für den Erwerb der dritten und jeder weiteren Wohnimmobilie oder für den Erwerb einer Wohnimmobilie, die zur Vermietung bestimmt ist. Es entscheidet also nicht nur Ihre Absicht, sondern auch, wie viele Immobilien Sie bereits haben.',
    },
    {
      otazka: 'Kann ich die Hypothekenzinsen von den Mieteinnahmen abziehen?',
      odpoved: 'Wenn Sie die tatsächlichen Ausgaben geltend machen, ja — Zinsen aus einem Kredit für den Erwerb der vermieteten Immobilie sind steuerlich abzugsfähige Ausgaben. Die Tilgung ist keine Ausgabe, sie verringert nur die Schuld. Bei der Ausgabenpauschale können Sie nichts zusätzlich abziehen, die Pauschale deckt alles ab.',
    },
    {
      otazka: 'Berücksichtigt die Bank die Miete, die ich aus der Wohnung erzielen werde?',
      odpoved: 'Meist teilweise — Banken erkennen typischerweise nur einen Teil der erwarteten Miete an und oft erst nach Vorlage eines unterschriebenen Mietvertrags. Verlassen Sie sich nicht auf das volle Einkommen aus einer nicht vermieteten Wohnung; bei der ersten Anlagewohnung sollten Sie damit rechnen, dass Sie den Kredit aus Ihren übrigen Einkünften tragen müssen.',
    },
    {
      otazka: 'Soll ich eine Hypothek aufnehmen, wenn ich den ganzen Kaufpreis habe?',
      odpoved: 'Das ist eine Frage des Vergleichs von Zins und Rendite, keine mit einer universellen Antwort. Ist der Zins niedriger als die Nettorendite der Wohnung, steigert der Hebel die Rendite Ihres Eigenkapitals. Ist er höher, senkt er sie. Und für jeden Hebel gilt, dass er auch den Verlust vergrößert.',
    },
  ],
  zdroje: [
    'Tschechische Nationalbank (ČNB), Pressemitteilung vom 27. 11. 2025 (Empfehlung zu Investitionshypotheken)',
    'Tschechische Nationalbank (ČNB), Festlegung der Obergrenzen der Kreditkennzahlen LTV, DTI und DSTI',
    '§ 24 des Einkommensteuergesetzes',
  ],
}

export default function HypotekaNaInvesticniByt() {
  return (
    <>
      <Perex>
        Seit April 2026 rechnen Banken bei Investitionshypotheken strenger. Das ist weder ein Gesetz noch eine Verordnung,
        sondern eine Empfehlung der Tschechischen Nationalbank (ČNB) — in der Praxis werden Kredite aber danach genehmigt.
      </Perex>

      <Shrnuti>
        <li>Verbindlich ist nur LTV 80 % (90 % bis 36 Jahre für eigenen Wohnraum).</li>
        <li>DTI und DSTI bleiben deaktiviert, ohne verbindliche Grenze.</li>
        <li>Bei Investitionshypotheken empfiehlt die ČNB ab 1. 4. 2026 LTV 70 % und DTI 7.</li>
        <li>Investition = dritte und jede weitere Wohnung oder eine Wohnung zur Vermietung.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="limity">Welche Grenzen heute gelten</H2>
      <Tabulka
        hlavicka={['Kennzahl', 'Was sie misst', 'Verbindliche Grenze']}
        radky={[
          ['LTV', 'Kredit ÷ Wert der belasteten Immobilie', '80 %, bei Antragstellern bis 36 Jahre für eigenen Wohnraum 90 %'],
          ['DTI', 'Gesamtschuld ÷ jährliches Nettoeinkommen', 'deaktiviert — ohne verbindliche Grenze'],
          ['DSTI', 'monatliche Raten ÷ monatliches Nettoeinkommen', 'deaktiviert — ohne verbindliche Grenze'],
        ]}
      />
      <P>
        Dass DTI und DSTI keine verbindliche Grenze haben, heißt nicht, dass die Bank sie nicht berechnet. Sie tut es,
        nur nach eigenen Regeln. Deaktiviert bedeutet, dass die ČNB sie nicht dazu zwingt.
      </P>

      <H2 id="investicni">Was eine Investitionshypothek ist</H2>
      <P>
        Die Definition aus der Empfehlung der ČNB ist konkret und lesenswert, weil sie nicht nur Menschen betrifft,
        die sich selbst „Investor“ nennen. Eine Investitionshypothek ist ein Kredit:
      </P>
      <Seznam>
        <Polozka><strong>für den Erwerb der dritten und jeder weiteren Wohnimmobilie</strong> oder</Polozka>
        <Polozka><strong>für den Erwerb einer Wohnimmobilie, die zur Vermietung bestimmt ist.</strong></Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Die erste Bedingung ist die überraschende. Sie haben eine Wohnung, in der Sie wohnen, ein Ferienhaus von der Großmutter
          und kaufen eine kleinere Wohnung für Ihre Tochter zum Studium? Das ist die dritte Wohnimmobilie — und die Bank
          greift laut Empfehlung zur strengeren Grenze, obwohl es um keine Investition geht.
        </p>
      </Ramecek>
      <P>
        Der Unterschied in der Praxis: Bei einer normalen Hypothek bringen Sie 20 % des Preises auf, bei einer Investitionshypothek 30 %. Bei einer Wohnung für
        4.500.000 CZK sind das 900.000 CZK gegenüber 1.350.000 CZK — 450.000 CZK Eigenkapital mehr.
      </P>

      <H2 id="doporuceni">Eine Empfehlung ist kein Verbot</H2>
      <P>
        Die ČNB hat in derselben Mitteilung vom 27. November 2025 die Kapitalpuffer unverändert gelassen und die Grenzen
        für Investitionshypotheken als <strong>Empfehlung</strong> herausgegeben, nicht als verbindliche Grenze.
        Sie selbst merkte dazu an, dass rechtliche Verbindlichkeit für gleiche Bedingungen auf dem Markt entscheidend wäre —
        dass sie sie also bevorzugen würde.
      </P>
      <P>
        Für Sie folgt daraus etwas Praktisches: <strong>Die Banken unterscheiden sich</strong>. Jede setzt die Empfehlung
        auf ihre Weise um, und manche kann entgegenkommender sein. Es lohnt sich also, mehr als eine zu fragen,
        und zwar konkret: „Betrachten Sie diesen Kredit als Investitionskredit im Sinne der Empfehlung der ČNB?“
      </P>

      <H2 id="prijem">Rechnet die Bank die Miete als Einkommen an?</H2>
      <P>
        Teilweise und vorsichtig. Typischerweise erkennt die Bank nur einen Teil der erwarteten Miete an —
        den Rest behält sie als Reserve für Leerstand und Kosten. Und oft will sie einen unterschriebenen
        Mietvertrag sehen, keine Schätzung aus Anzeigen.
      </P>
      <P>
        Bei der ersten Anlagewohnung sollten Sie deshalb damit rechnen, dass Sie den Kredit aus Ihren übrigen
        Einkünften tragen müssen. Erst bei der nächsten hilft Ihnen die Zahlungshistorie der ersten Wohnung — und dann ist es gut,
        die Einkünfte belegt und nicht nur behauptet zu haben.
      </P>
      <Ramecek druh="priklad">
        <p>
          Wohnung für 4.500.000 CZK, Miete 18.000 CZK im Monat. Die Bank erkennt 70 % der Miete an, also
          12.600 CZK. Die Rate einer Hypothek über 3.150.000 CZK (LTV 70 %) auf 25 Jahre bei 4,5 % beträgt etwa
          17.500 CZK. Die Differenz von 4.900 CZK monatlich müssen Sie aus eigenen Einkünften tragen — und das ist der Fall,
          in dem die Wohnung vermietet ist.
        </p>
      </Ramecek>

      <H2 id="dane">Zinsen ja, Tilgung nein</H2>
      <P>
        Das ist der häufigste Fehler in der Steuererklärung für Mieteinnahmen. Die Hypothekenrate hat zwei Teile,
        und steuerlich verhalten sie sich völlig unterschiedlich.
      </P>
      <Tabulka
        hlavicka={['Teil der Rate', 'Steuerlich', 'Warum']}
        radky={[
          ['Zinsen', 'abzugsfähige Ausgabe', 'sie sind der Preis für geliehenes Geld'],
          ['Tilgung', 'keine Ausgabe', 'Sie zahlen nur die Schuld ab, das Vermögen bleibt Ihnen'],
          ['Kontoführungsgebühren für den Kredit', 'abzugsfähige Ausgabe', 'hängen mit der Erzielung der Einnahmen zusammen'],
          ['Gebäudeversicherung', 'abzugsfähige Ausgabe', 'hängt mit dem vermieteten Vermögen zusammen'],
        ]}
      />
      <P>
        Zinsen können Sie nur bei <OdkazHeslo slug="skutecne-vydaje">tatsächlichen Ausgaben (skutečné výdaje)</OdkazHeslo> geltend machen.
        Bei der <OdkazHeslo slug="vydajovy-pausal">Ausgabenpauschale (výdajový paušál)</OdkazHeslo> ist in der Pauschale
        alles enthalten, und Sie ziehen nichts zusätzlich ab — was bei einer Wohnung mit Hypothek meist bedeutet,
        dass sich die Pauschale nicht lohnt. Beide Varianten vergleicht
        der Artikel <OdkazClanek slug="dane-z-pronajmu">über Steuern auf Mieteinnahmen</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Verwechseln Sie das nicht mit dem Abzug von Zinsen aus einem Kredit für den <strong>eigenen Wohnbedarf</strong>{' '}
          nach <Zakon>§ 15</Zakon>, den man für das eigene Wohnen von der Steuerbemessungsgrundlage abzieht.
          Bei einer Wohnung, die Sie vermieten, geht es um etwas anderes: Die Zinsen sind eine Ausgabe zur Erzielung der Einnahmen
          nach <Zakon>§ 24</Zakon>.
        </p>
      </Ramecek>

      <H2 id="rizika">Wovor man sich beim Hebel hüten sollte</H2>
      <P>
        Eine Hypothek vergrößert das Ergebnis in beide Richtungen. Was passiert, wenn etwas schiefgeht:
      </P>
      <Seznam>
        <Polozka>
          <strong>Leere Wohnung.</strong> Die Miete kommt nicht, die Rate schon. Drei Monate ohne Mieter
          bei einer Wohnung, deren Rate die Miete übersteigt, heißt, Geld von anderswo zu nehmen.
        </Polozka>
        <Polozka>
          <strong>Ende der Zinsbindung.</strong> Der Zins ändert sich, die Rate auch. Eine Wohnung, die bei 2,5 % Gewinn brachte,
          macht bei 5,5 % Verlust — und Sie können bis zum Ende der Zinsbindung nichts dagegen tun.
        </Polozka>
        <Polozka>
          <strong>Nicht zahlender Mieter.</strong> Die Eintreibung dauert Monate, und die Rate läuft die ganze Zeit.
          Das Vorgehen beschreibt der <OdkazClanek slug="neplatici-najemnik">Artikel über den nicht zahlenden Mieter</OdkazClanek>,
          aber auch das schnellste Vorgehen bringt Ihnen das Geld nicht sofort zurück.
        </Polozka>
        <Polozka>
          <strong>Preisrückgang.</strong> Bei LTV 70 % genügt ein Rückgang um 30 %, und die Schuld entspricht dem Wert.
          Bei einer Refinanzierung sieht die Bank das.
        </Polozka>
      </Seznam>
      <P>
        Nichts davon ist ein Grund, keine Hypothek aufzunehmen. Es ist ein Grund, eine Reserve zu haben — als vernünftig gilt bei einer
        kreditfinanzierten Wohnung mindestens ein halbes Jahr an Raten auf der Seite, plus eine Reserve für Reparaturen.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio erfassen Sie bei der Wohnung Einnahmen und Ausgaben einschließlich Zinsen und Versicherungsprämien, sodass Sie am Jahresende
          die Grundlage für die tatsächlichen Ausgaben beisammen haben und sie nicht aus Kontoauszügen zusammensetzen müssen. Aus der
          Jahresübersicht sehen Sie zugleich, wie viele Monate die Wohnung vermietet war.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7. Oktober 2026" zdroje={META.zdroje} />
    </>
  )
}
