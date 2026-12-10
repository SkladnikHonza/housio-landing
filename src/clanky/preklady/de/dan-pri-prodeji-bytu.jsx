import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dan-pri-prodeji-bytu',
  nadpis: 'Steuer beim Wohnungsverkauf in Tschechien: fünf Jahre, zehn Jahre oder gar nicht',
  perex: 'Die Haltefrist wurde 2021 von fünf auf zehn Jahre verlängert — aber nur für Wohnungen, die seitdem erworben wurden. Für ältere gilt weiterhin die fünfjährige. Wann der Verkaufserlös steuerfrei ist, was Sie tun, wenn Sie die Frist nicht erfüllen, und wie die Bemessungsgrundlage berechnet wird.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 9,
  sekce: [
    { id: 'tri-cesty', nadpis: 'Drei Wege zur Steuerbefreiung' },
    { id: 'casovy-test', nadpis: 'Haltefrist: fünf oder zehn Jahre' },
    { id: 'bydliste', nadpis: 'Zwei Jahre Wohnsitz' },
    { id: 'bytova-potreba', nadpis: 'Geld, das ins eigene Wohnen fließt' },
    { id: 'zaklad', nadpis: 'Wenn Sie nicht befreit sind: wie die Steuer berechnet wird' },
    { id: 'chyby', nadpis: 'Vier Fehler, die Hunderttausende kosten' },
  ],
  faq: [
    {
      otazka: 'Gilt für meine Wohnung die fünf- oder die zehnjährige Frist?',
      odpoved: 'Entscheidend ist der Tag des Eigentumserwerbs. Für Immobilien, die bis zum 31. 12. 2020 erworben wurden, gilt die ursprüngliche fünfjährige Frist, für ab dem 1. 1. 2021 erworbene die zehnjährige. Das ergibt sich aus der Übergangsbestimmung des Gesetzes Nr. 386/2020 Slg.',
    },
    {
      otazka: 'Ab wann läuft die Frist — ab Vertragsunterzeichnung oder ab Grundbucheintrag?',
      odpoved: 'Ab dem Eigentumserwerb, also ab den Rechtswirkungen der Eintragung ins Grundbuch (katastr nemovitostí). Diese treten zum Tag der Antragstellung auf Eintragung ein, nicht zum Tag, an dem das Grundbuchamt entschieden hat. Der Tag der Unterzeichnung des Kaufvertrags allein ist nicht entscheidend.',
    },
    {
      otazka: 'Muss ich den Verkauf in der Steuererklärung angeben, auch wenn er steuerfrei ist?',
      odpoved: 'Steuerfreie Einkünfte geben Sie in der Steuererklärung nicht an. Achten Sie aber auf die Meldepflicht bei steuerfreien Einkünften über 5 Millionen Kronen — die erfüllen Sie mit einer gesonderten Mitteilung an das Finanzamt, nicht mit der Steuererklärung.',
    },
    {
      otazka: 'Wird noch Grunderwerbsteuer gezahlt?',
      odpoved: 'Nein. Sie wurde durch das Gesetz Nr. 386/2020 Slg. abgeschafft, und auch die Pflichten, bei denen die Frist zur Abgabe der Erklärung ab dem 31. 3. 2020 ablief, sind erloschen. Der Käufer zahlt also von den vier Prozent des Preises nichts.',
    },
    {
      otazka: 'Was, wenn ich die Wohnung mit Verlust verkaufe?',
      odpoved: 'Einen Verlust aus dem Verkauf einer Immobilie nach § 10 können Sie nicht mit anderen Einkunftsarten verrechnen. Er lässt sich nur mit anderen Einkünften derselben Art im selben Jahr verrechnen — also mit dem Gewinn aus einem anderen Verkauf.',
    },
    {
      otazka: 'Verkürzt sich die Frist, wenn ich die Wohnung geerbt habe?',
      odpoved: 'Bei einer Erbschaft von einem Verwandten in gerader Linie oder vom Ehegatten verkürzt sich die Frist um die Zeit, in der der Erblasser die Immobilie nachweislich besessen hat. Bei anderen Erblassern verkürzt sie sich nicht.',
    },
  ],
  zdroje: [
    '§ 4 Abs. 1 Buchst. a) und b) des Einkommensteuergesetzes',
    'Gesetz Nr. 386/2020 Slg. (Abschaffung der Grunderwerbsteuer, Übergangsbestimmungen)',
    '§ 10 und § 38v des Einkommensteuergesetzes',
  ],
}

export default function DanPriProdejiBytu() {
  return (
    <>
      <Perex>
        Die meisten Wohnungsverkäufe sind steuerfrei. „Die meisten“ ist aber ein schwacher Trost, wenn Sie
        gerade nicht dazugehören — bei einer Wohnung für fünf Millionen geht es um Hunderttausende.
      </Perex>

      <Shrnuti>
        <li>Erworben bis Ende 2020 → Haltefrist 5 Jahre. Ab 2021 → 10 Jahre.</li>
        <li>Zwei Jahre Wohnsitz in der Wohnung befreien unabhängig von der Haltefrist.</li>
        <li>Die Verwendung des Geldes für den eigenen Wohnbedarf befreit auch bei nicht erfüllter Frist.</li>
        <li>Die Grunderwerbsteuer wurde abgeschafft, der Käufer zahlt nichts.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="tri-cesty">Drei Wege zur Steuerbefreiung</H2>
      <P>
        Das Gesetz bietet drei eigenständige Gründe, warum Sie den Verkaufserlös nicht versteuern müssen. Es genügt,
        einen davon zu erfüllen.
      </P>
      <Tabulka
        hlavicka={['Weg', 'Bedingung', 'Wo im Gesetz']}
        radky={[
          ['Haltefrist', 'Sie waren je nach Erwerbsdatum 5 oder 10 Jahre Eigentümer', '§ 4 Abs. 1 Buchst. b)'],
          ['Wohnsitz', 'Sie hatten in den letzten 2 Jahren vor dem Verkauf Ihren Wohnsitz in der Wohnung', '§ 4 Abs. 1 Buchst. a)'],
          ['Wohnbedarf', 'Sie verwenden das Geld für die Beschaffung des eigenen Wohnbedarfs', '§ 4 Abs. 1 Buchst. a) und b)'],
        ]}
      />
      <P>
        Bei einer Anlagewohnung, in der Sie nie gewohnt haben und deren Erlös Sie anderweitig verwenden wollen, bleibt
        nur einer — die Haltefrist. Deshalb wird über sie am meisten gesprochen.
      </P>

      <H2 id="casovy-test">Haltefrist: fünf oder zehn Jahre</H2>
      <P>
        Bis 2020 betrug die Haltefrist (časový test) fünf Jahre. Das Gesetz Nr. 386/2020 Slg. hat sie ab dem 1. Januar 2021 auf
        zehn Jahre verlängert. Entscheidend ist, was in seiner Übergangsbestimmung steht: Bei einer Immobilie, die
        <strong> vor</strong> dem Inkrafttreten der Änderung erworben wurde, gilt die Befreiung nach der bisherigen Fassung.
      </P>
      <Ramecek druh="priklad">
        <p>
          Wohnung gekauft im September 2019 → es gilt die fünfjährige Frist, ab September 2024 ist der Verkauf steuerfrei.<br />
          Wohnung gekauft im Februar 2021 → es gilt die zehnjährige Frist, steuerfrei erst ab Februar 2031.<br />
          Zwei Nachbarn, fast gleiche Wohnungen, fünf Jahre Unterschied.
        </p>
      </Ramecek>
      <P>
        Die Frist läuft ab dem <strong>Eigentumserwerb</strong>, und das ist bei einer im Grundbuch
        eingetragenen Immobilie der Tag, zu dem die Rechtswirkungen der Eintragung eingetreten sind — also der Tag der Antragstellung
        auf Eintragung. Nicht der Tag der Unterzeichnung des Kaufvertrags und nicht der Tag, an dem das Grundbuchamt entschieden hat.
      </P>
      <Ramecek druh="pozor">
        <p>
          <Zakon>§ 4</Zakon> enthält bei beiden Fristen eine Ausnahme, die gern vergessen wird: Die Befreiung
          gilt nicht für Immobilien, die zum Betriebsvermögen gehören oder im maßgeblichen Zeitraum dazu gehörten.
          Bei der fünfjährigen Frist sind das 2 Jahre ab der Herausnahme, bei der zehnjährigen 10 Jahre vor dem
          Verkauf. Wenn Sie die Wohnung als Selbstständiger (OSVČ) im Betriebsvermögen hatten, rechnen Sie das gesondert.
        </p>
      </Ramecek>

      <H2 id="bydliste">Zwei Jahre Wohnsitz</H2>
      <P>
        Der zweite Weg betrifft das eigene Wohnen: Hatten Sie in der Wohnung Ihren <strong>Wohnsitz mindestens 2 Jahre
        unmittelbar vor dem Verkauf</strong>, ist der Erlös steuerfrei, unabhängig davon, wie lange Sie
        die Wohnung besitzen.
      </P>
      <P>
        Wohnsitz (bydliště) ist nicht dasselbe wie der beim Amt gemeldete ständige Aufenthalt (trvalý pobyt). Es ist der Ort, an dem Sie sich tatsächlich
        mit der Absicht aufhalten, dort zu leben — der ständige Aufenthalt ist nur ein Beweis von vielen. Das Finanzamt schaut
        auch darauf, wohin Ihre Post geht, wo Sie Energieverträge abgeschlossen haben und wo Sie tatsächlich gewohnt haben.
      </P>
      <P>
        Bei einer Anlagewohnung kommt dieser Weg in der Regel nicht in Frage. Ich erwähne ihn, weil er
        nützlich ist, wenn Sie entscheiden, welche von zwei Wohnungen Sie verkaufen.
      </P>

      <H2 id="bytova-potreba">Geld, das ins eigene Wohnen fließt</H2>
      <P>
        Der dritte Weg ist die Notbremse: Auch wenn Sie die Frist nicht erfüllen, ist der Erlös steuerfrei, wenn Sie die erhaltenen
        Mittel <strong>für die Beschaffung des eigenen Wohnbedarfs verwenden</strong>.
      </P>
      <Seznam>
        <Polozka>
          <strong>Es muss um Ihren eigenen Wohnbedarf gehen</strong>, nicht um eine Wohnung für Kinder oder Eltern
          und nicht um eine weitere Anlagewohnung.
        </Polozka>
        <Polozka>
          <strong>Die Verwendung ist an Fristen gebunden</strong> und muss dem Finanzamt gemeldet werden.
          Das ist der Punkt, an dem sich eine Beratung bei einem Steuerberater lohnt, bevor Sie
          den Kaufvertrag unterschreiben — nicht erst im März bei der Steuererklärung.
        </Polozka>
        <Polozka>
          <strong>Die Tilgung einer Hypothek</strong> für das eigene Wohnen gilt als Wohnbedarf.
          Die Tilgung einer Hypothek für eine vermietete Wohnung nicht.
        </Polozka>
      </Seznam>

      <H2 id="zaklad">Wenn Sie nicht befreit sind: wie die Steuer berechnet wird</H2>
      <P>
        Ein nicht befreiter Erlös aus dem Verkauf einer Immobilie gehört zu den sonstigen Einkünften
        nach <Zakon>§ 10</Zakon>. Die Bemessungsgrundlage ist die Differenz zwischen Einnahmen und Ausgaben.
      </P>
      <Tabulka
        hlavicka={['Was abgezogen wird', 'Anmerkung']}
        radky={[
          ['Der Kaufpreis, zu dem Sie die Wohnung erworben haben', 'bei Erbschaft und Schenkung gilt ein anderes Vorgehen'],
          ['Nachweislich aufgewendete Kosten für Reparaturen und Instandhaltung', 'Belege sind nötig'],
          ['Technische Wertverbesserung', 'eine Renovierung, die den Wert erhöht hat'],
          ['Kosten im Zusammenhang mit dem Verkauf', 'Provision, Sachverständigengutachten, Rechtsberatung'],
          ['Abschreibungen, falls Sie die Wohnung abgeschrieben haben', 'kein zusätzlicher Posten — im Gegenteil, der Anschaffungspreis mindert sich um die geltend gemachten Abschreibungen'],
        ]}
      />
      <P>
        Die letzte Zeile ist bei Anlagewohnungen wesentlich. Wenn Sie die Wohnung
        <OdkazHeslo slug="odpis"> abgeschrieben</OdkazHeslo> und damit die Steuer auf die Mieteinnahmen gesenkt haben, wirkt sich das beim Verkauf
        aus — Sie ziehen nur den Restwert ab, nicht den vollen Anschaffungspreis. Die Steuerersparnis aus den Abschreibungen
        kommt so teilweise zurück.
      </P>
      <P>
        Das Ergebnis wird mit dem Satz nach Ihrer gesamten Bemessungsgrundlage versteuert: 15 %, über der gesetzlichen Grenze 23 %.
        Ein einmaliger Wohnungsverkauf kann die Bemessungsgrundlage dabei in den höheren Satz treiben — und genau das ist die
        Situation, in der es sich lohnt, den Berater vorher zu fragen.
      </P>

      <H2 id="chyby">Vier Fehler, die Hunderttausende kosten</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Die Frist ab Vertragsunterzeichnung rechnen.</strong> Sie läuft ab den Rechtswirkungen der Eintragung.
          Ein paar Wochen entscheiden, ob Sie drin sind oder draußen.
        </Polozka>
        <Polozka>
          <strong>Den künftigen Verkauf übersehen.</strong> Das Gesetz regelt auch den Fall, dass der Verkauf
          erst nach Ablauf der Frist stattfindet, der <strong>Vorvertrag über den künftigen Verkauf</strong> aber
          früher geschlossen wurde. Die Befreiung gilt für einen solchen Erlös nicht. Die Unterzeichnung des Reservierungsvertrags um zwei Monate zu verschieben, reicht also nicht unbedingt.
        </Polozka>
        <Polozka>
          <strong>Belege über die Renovierung wegwerfen.</strong> Rechnungen für ein neues Bad mindern die Bemessungsgrundlage. Ohne sie zahlen Sie auf die ganze Differenz. Bewahren Sie sie die gesamte Haltedauer über auf.
        </Polozka>
        <Polozka>
          <strong>Die Meldung steuerfreier Einkünfte vergessen.</strong> Steuerfreie Einkünfte über
          5 Millionen Kronen werden dem Finanzamt (finanční úřad) nach <Zakon>§ 38v</Zakon> gemeldet, auch wenn sie nicht versteuert werden.
          Bei Nichterfüllung droht eine Strafe.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Eine gute Nachricht zum Schluss: <strong>Die Grunderwerbsteuer (daň z nabytí nemovitých věcí) gibt es nicht mehr.</strong>{' '}
          Abgeschafft hat sie das Gesetz Nr. 386/2020 Slg., der Käufer zahlt also von den vier Prozent des Preises nichts.
          Wenn jemand beim Verkauf darauf hinweist, arbeitet er mit veralteten Informationen.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          In Housio haben Sie bei der Wohnung den Anschaffungspreis, die Renovierungskosten und die angehängten Reparaturrechnungen —
          also genau das, was Sie beim Verkauf vom Erlös abziehen. Der Export nach Excel macht daraus in wenigen Sekunden
          eine Unterlage für den Steuerberater statt eines Abends über Aktenordnern.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7. Oktober 2026" zdroje={META.zdroje} />
    </>
  )
}
