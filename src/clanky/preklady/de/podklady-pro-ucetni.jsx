import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'podklady-pro-ucetni',
  nadpis: 'Unterlagen für die Buchhalterin: Mieteinnahmen in Tschechien ohne Chaos übergeben',
  perex: 'Einnahmen nach Wohnungen und Monaten, Miete getrennt von den Vorauszahlungen, Ausgaben mit Belegen, Abschreibungen, Hypothekenzinsen und Miteigentumsanteile. Was die Buchhalterin für die Steuererklärung zur Vermietung braucht, wie Sie alles in eine Tabelle bringen und bis wann Sie es schicken.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-potrebuje', nadpis: 'Was die Buchhalterin wissen muss' },
    { id: 'prijmy', nadpis: 'Einnahmen: Miete getrennt, Vorauszahlungen getrennt' },
    { id: 'vydaje', nadpis: 'Ausgaben, Abschreibungen und Zinsen' },
    { id: 'vlastnici', nadpis: 'Miteigentümer und Ehepaare' },
    { id: 'tabulka', nadpis: 'Wie Sie die Tabelle aufbauen' },
    { id: 'chyby', nadpis: 'Die häufigsten Fehler' },
    { id: 'terminy', nadpis: 'Fristen und die E-Mail an die Buchhalterin' },
  ],
  faq: [
    {
      otazka: 'Gehören die Vorauszahlungen auf Nebenleistungen zu den Mieteinnahmen?',
      odpoved: 'In der Regel nicht. Nach der Auslegung der Finanzverwaltung (Anweisung GFŘ D-59) werden Vorauszahlungen, die der Vermieter nur an die Versorger weiterleitet und nach einem Jahr mit den tatsächlichen Kosten abrechnet, nicht in die Einnahmen einbezogen, und die Kosten dieser Leistungen sind keine Ausgabe. Anders ist es bei einer Pauschale für Nebenleistungen ohne Abrechnung oder bei Leistungen, die Sie selbst erbringen.',
    },
    {
      otazka: 'Bis wann muss ich der Buchhalterin die Unterlagen geben, wenn ein Steuerberater die Erklärung einreicht?',
      odpoved: 'Die gesetzliche Frist beträgt beim Steuerberater sechs Monate nach Jahresende, für 2026 also bis zum 1. Juli 2027. Die Erklärung muss aber tatsächlich der Steuerberater einreichen, den Sie bevollmächtigt haben. Den Termin für die Unterlagen vereinbaren Sie mit ihm, meist will er alles spätestens im Mai haben.',
    },
    {
      otazka: 'Muss die Vollmacht für den Steuerberater bis zum 1. April beim Finanzamt sein?',
      odpoved: 'Seit 2021 nicht mehr. Die verlängerte Frist gilt, wenn Sie die Erklärung nicht in der Grundfrist einreichen und anschließend der Steuerberater sie einreicht, den Sie bevollmächtigt haben. Unterschreiben Sie die Vollmacht aber rechtzeitig und lassen Sie es nicht auf den letzten Moment ankommen, der Steuerberater muss mit ihr planen können.',
    },
    {
      otazka: 'Wie wird die Vermietung einer Wohnung versteuert, die Ehepartnern im gemeinsamen Vermögen gehört?',
      odpoved: 'Mieteinnahmen aus dem gemeinsamen Vermögen der Ehegatten werden nach § 9 Abs. 2 des Einkommensteuergesetzes nur bei einem von ihnen versteuert. Die Ehegatten wählen, wer das sein wird, und dieser gibt die gesamten Einnahmen und Ausgaben an. Bei Bruchteilsmiteigentum werden Einnahmen und Ausgaben nach den Anteilen aufgeteilt.',
    },
    {
      otazka: 'Reicht es, der Buchhalterin die Kontoauszüge zu schicken?',
      odpoved: 'Als Beleg ja, als Unterlage nein. Aus dem Auszug erkennt sie nicht, welche Zahlung zu welcher Wohnung gehört, wie viel davon Miete und wie viel Vorauszahlung ist und ob es sich nicht um eine zurückgezahlte Kaution handelt. Die Buchhalterin setzt es dann selbst zusammen, und Sie zahlen sie dafür.',
    },
  ],
  zdroje: [
    '§ 9 und § 12 des Gesetzes Nr. 586/1992 Slg., über die Einkommensteuern',
    '§ 136 des Gesetzes Nr. 280/2009 Slg., Abgabenordnung',
    'Anweisung der Generaldirektion der Finanzverwaltung GFŘ D-59 (Auslegung zu Vorauszahlungen auf Nebenleistungen bei der Miete)',
  ],
}

export default function PodkladyProUcetni() {
  return (
    <>
      <Perex>
        Die Buchhalterin erledigt Ihnen die Steuererklärung zur Vermietung in einer Stunde oder in drei. Der Unterschied liegt
        nicht darin, wie geschickt sie ist, sondern darin, was Sie ihr schicken. Eine Schachtel Quittungen und ein Kontoauszug
        bedeuten, dass sie nachsuchen, nachfragen und das in Rechnung stellen wird. Eine Tabelle nach Wohnungen und Monaten mit
        beigefügten Belegen bedeutet, dass sie nur prüft und ausfüllt.
      </Perex>

      <Shrnuti>
        <li>Geben Sie die Einnahmen nach Wohnungen und Monaten an und trennen Sie die Miete von den Vorauszahlungen auf Nebenleistungen.</li>
        <li>Ausgaben mit Belegen, den Anschaffungspreis der Wohnung für die Abschreibungen und die Bankbestätigung über die Zinsen.</li>
        <li>Schreiben Sie, wer Eigentümer ist und zu welchem Anteil. Bei Ehepaaren, wer von beiden die Vermietung versteuert.</li>
        <li>Mit einem Steuerberater haben Sie für die Erklärung 2026 Zeit bis 1. 7. 2027, die Unterlagen will er aber früher.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-potrebuje">Was die Buchhalterin wissen muss</H2>
      <P>
        Einnahmen aus der Vermietung einer Wohnung sind <OdkazHeslo slug="prijem-podle-paragrafu-9">Einkünfte nach § 9</OdkazHeslo> des
        Einkommensteuergesetzes. Die Buchhalterin muss daraus die Teilbemessungsgrundlage berechnen und dafür die Antworten auf
        ein paar Fragen kennen. Je mehr davon sie direkt bekommt, desto weniger wird sie nachfragen:
      </P>
      <Seznam cislovany>
        <Polozka><strong>Welche Wohnungen</strong> Sie im Jahr vermietet haben, von wann bis wann. Leere Monate auch.</Polozka>
        <Polozka><strong>Wie viel tatsächlich eingegangen ist</strong> an Miete, nach Wohnungen und nach Monaten.</Polozka>
        <Polozka><strong>Wie Sie die Nebenleistungen regeln:</strong> Vorauszahlungen mit Jahresabrechnung, Pauschale, oder der Mieter zahlt die Energie selbst.</Polozka>
        <Polozka><strong>Welche Ausgaben</strong> Sie haben und womit Sie sie belegen.</Polozka>
        <Polozka><strong>Wann und für wie viel</strong> Sie die Wohnung angeschafft haben und ob sie abgeschrieben wird. Bei einer neuen Wohnung den Kaufvertrag.</Polozka>
        <Polozka><strong>Hypothekenzinsen</strong> für den Erwerb der Wohnung, mit Bestätigung der Bank.</Polozka>
        <Polozka><strong>Wer Eigentümer ist</strong> und ob Sie einen Miteigentümer haben.</Polozka>
        <Polozka><strong>Was sich geändert hat</strong> gegenüber dem Vorjahr: neue Wohnung, Verkauf, Renovierung, neuer Mieter.</Polozka>
      </Seznam>
      <P>
        Daraus entscheidet die Buchhalterin auch, ob sich für Sie dieses Jahr eher die 30-%-
        <OdkazHeslo slug="vydajovy-pausal">Ausgabenpauschale</OdkazHeslo> (výdajový paušál)
        oder die <OdkazHeslo slug="skutecne-vydaje">tatsächlichen Ausgaben</OdkazHeslo> (skutečné výdaje) lohnen. Ohne Zahlen
        weiß das auch sie nicht.
      </P>

      <H2 id="prijmy">Einnahmen: Miete getrennt, Vorauszahlungen getrennt</H2>
      <P>
        Versteuert wird, was Ihnen im Jahr tatsächlich zugegangen ist, nicht das, was der Mieter Ihnen schuldete. Miete, die
        im Januar 2027 für Dezember 2026 gezahlt wird, gehört zu den Einnahmen 2027. Die Buchhalterin muss deshalb sehen, wann
        die Zahlung wirklich eingegangen ist, nicht nur die Vorschreibung.
      </P>
      <H3>Vorauszahlungen auf Nebenleistungen</H3>
      <P>
        Hier entstehen die meisten Unklarheiten. Die Finanzverwaltung (Finanční správa) sagt in ihrer Auslegung (Anweisung
        GFŘ D-59), dass Sie
        <OdkazHeslo slug="zalohy-na-sluzby"> Vorauszahlungen auf Nebenleistungen</OdkazHeslo> (zálohy na služby), die Sie
        einnehmen, daraus die Versorger bezahlen und nach einem Jahr mit den tatsächlichen Kosten abrechnen, nicht in die
        Einnahmen einbeziehen. Die Kosten dieser Leistungen sind dann auch keine Ausgabe für Sie. Beides bleibt außerhalb der
        Erklärung.
      </P>
      <Seznam>
        <Polozka>
          <strong>Vorauszahlungen mit Jahresabrechnung:</strong> gehören nicht zu den Einnahmen, aber die Buchhalterin will
          sehen, dass Sie sie von der Miete getrennt haben. Ein Guthaben, das Sie dem Mieter zurückzahlen, und eine
          Nachzahlung, die er leistet, betreffen die Nebenleistungen, nicht die Miete.
        </Polozka>
        <Polozka>
          <strong>Pauschale für Nebenleistungen ohne Abrechnung:</strong> das sind keine Vorauszahlungen mehr. Meist wird sie
          als Teil der Einnahme behandelt und die Kosten der Leistungen als Ausgabe. Wie genau das bei Ihnen zu machen ist,
          entscheidet die Buchhalterin.
        </Polozka>
        <Polozka>
          <strong>Leistungen, die Sie selbst erbringen</strong> (etwa Reinigung oder Internet zu einem Preis, den Sie selbst
          festlegen): nach derselben Anweisung sind die Vorauszahlungen dafür Ihre Einnahme.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Wenn in der Tabelle nur „eingegangen 18.500 CZK“ steht, weiß die Buchhalterin nicht, wie viel davon Miete ist.
          Schicken Sie eine Aufschlüsselung: Miete 13.000 CZK, Vorauszahlungen 5.500 CZK. Die Aufschlüsselung ergibt sich aus
          der Vorschreibung im Vertrag oder aus dem <OdkazHeslo slug="evidencni-list">Erfassungsblatt</OdkazHeslo> (evidenční list).
        </p>
      </Ramecek>
      <H3>Was nicht zu den Einnahmen gehört</H3>
      <Seznam>
        <Polozka><strong>Kaution.</strong> Sie ist eine rückzahlbare <OdkazHeslo slug="jistota">Sicherheit</OdkazHeslo> (jistota). Zur Einnahme wird erst der Teil, den Sie berechtigt einbehalten, etwa für offene Miete.</Polozka>
        <Polozka><strong>Zurückerstattete Guthaben</strong> von der Eigentümergemeinschaft (SVJ) oder von Versorgern, die dem Mieter zustehen.</Polozka>
        <Polozka><strong>Die Tilgung einer Schuld aus dem Vorjahr</strong> gehört zu den Einnahmen, aber in das Jahr, in dem sie eingegangen ist. Vermerken Sie das dazu, damit sich die Buchhalterin nicht fragt, warum im Januar zwei Zahlungen eingegangen sind.</Polozka>
      </Seznam>

      <H2 id="vydaje">Ausgaben, Abschreibungen und Zinsen</H2>
      <P>
        Wenn Sie die tatsächlichen Ausgaben geltend machen, gibt es keine Ausgabe ohne Beleg. Zu jeder braucht die
        Buchhalterin Datum, Betrag, zu welcher Wohnung sie gehört und was es war. Typischerweise:
      </P>
      <Seznam>
        <Polozka>Reparaturen und Instandhaltung mit Rechnung oder Quittung,</Polozka>
        <Polozka>Versicherung der Wohnung und Haftpflicht aus dem Eigentum,</Polozka>
        <Polozka>Grundsteuer,</Polozka>
        <Polozka>Zahlungen an die Eigentümergemeinschaft und Verwaltervergütung (welche der Zahlungen an die Eigentümergemeinschaft eine Ausgabe sind, beurteilt die Buchhalterin),</Polozka>
        <Polozka>Revisionen, Inserate, Kontoführungsgebühren für das Mietkonto,</Polozka>
        <Polozka>Ausstattung der Wohnung (Waschmaschine, Kühlschrank) mit Rechnung.</Polozka>
      </Seznam>
      <P>
        Große bauliche Maßnahmen sind ein Sonderfall. Was eine
        <OdkazHeslo slug="technicke-zhodnoceni"> technische Aufwertung</OdkazHeslo> (technické zhodnocení) ist, geht nicht auf
        einmal in die Ausgaben, sondern erhöht den Anschaffungspreis und wird abgeschrieben. Wo die Grenze zwischen Reparatur
        und Aufwertung liegt, lassen Sie die Buchhalterin beurteilen. Schicken Sie ihr deshalb die ganze Rechnung, nicht nur
        die Summe.
      </P>
      <H3>Abschreibungen</H3>
      <P>
        Die <OdkazHeslo slug="odpis">Abschreibung</OdkazHeslo> ist oft die größte Ausgabe, und die Pauschale berücksichtigt sie
        nicht. Die Buchhalterin braucht den Anschaffungspreis der Wohnung: Kaufvertrag, Erwerbsnebenkosten und Belege zu
        späteren technischen Aufwertungen. In den Folgejahren nur die Information, dass sich nichts geändert hat, und den
        Restwert vom Vorjahr. Vermieten Sie im ersten Jahr, schreiben Sie, ab wann. Hatten Sie die Wohnung schon, bevor Sie
        mit der Vermietung begonnen haben, weisen Sie sie darauf hin, der Anschaffungspreis wird dann anders bestimmt. Eine
        Schätzung machen Sie im <OdkazKalkulacka slug="odpisy-nemovitosti">Abschreibungsrechner</OdkazKalkulacka>.
      </P>
      <H3>Hypothekenzinsen</H3>
      <P>
        Eine Ausgabe sind nur die Zinsen aus dem Kredit für den Erwerb der vermieteten Wohnung, nicht die Tilgung. Die Bank
        stellt eine Bestätigung über die gezahlten Zinsen für das Kalenderjahr aus, meist zu Jahresbeginn und oft nur im
        Online-Banking. Laden Sie sie herunter und legen Sie sie bei. Hat eine Hypothek zwei Wohnungen oder auch das eigene
        Wohnen finanziert, schreiben Sie das dazu, die Zinsen müssen dann aufgeteilt werden.
      </P>

      <H2 id="vlastnici">Miteigentümer und Ehepaare</H2>
      <P>
        Wer Eigentümer ist, ändert, wer versteuert und wie viel. Schreiben Sie das der Buchhalterin gleich im ersten Satz, nicht
        erst, wenn sie fragt.
      </P>
      <Tabulka
        hlavicka={['Situation', 'Wer versteuert', 'Was die Buchhalterin braucht']}
        radky={[
          ['Wohnung im gemeinsamen Vermögen der Ehegatten', 'nur einer der Ehegatten, die gesamten Einnahmen und Ausgaben', 'wer von Ihnen das sein wird'],
          ['Bruchteilsmiteigentum (etwa Geschwister)', 'jeder seinen Anteil', 'Größe der Anteile und ob Einnahmen und Ausgaben danach aufgeteilt werden'],
          ['Sie besitzen die Wohnung allein', 'Sie', 'nichts zusätzlich'],
        ]}
      />
      <P>
        Für Ehegatten sagt das <Zakon>§ 9 Abs. 2 des Einkommensteuergesetzes</Zakon>: Mieteinnahmen aus dem gemeinsamen Vermögen
        werden nur bei einem von ihnen versteuert. Für Miteigentümer gilt <Zakon>§ 12 Abs. 2 des Einkommensteuergesetzes</Zakon>:
        Teilen sie Einnahmen und Ausgaben nicht nach den Miteigentumsanteilen auf, können sie nur nachgewiesene Ausgaben geltend
        machen, nicht die Pauschale. Wenn also Ihr Bruder die ganze Miete kassiert und Sie die Reparaturen zahlen, sagen Sie das
        der Buchhalterin im Voraus.
      </P>

      <H2 id="tabulka">Wie Sie die Tabelle aufbauen</H2>
      <P>
        Am besten funktioniert eine Arbeitsmappe mit drei Blättern. Sie muss nicht schön sein, aber vollständig.
      </P>
      <H3>Blatt 1: Einnahmen</H3>
      <Tabulka
        hlavicka={['Wohnung', 'Monat', 'Zahlungstag', 'Miete', 'Vorauszahlungen', 'Anmerkung']}
        radky={[
          ['2+kk Brno', 'Januar 2026', '3. 1.', '13.000', '5.500', ''],
          ['2+kk Brno', 'Februar 2026', '4. 2.', '13.000', '5.500', ''],
          ['2+kk Brno', 'Januar 2026', '8. 1.', '13.000', '5.500', 'Nachzahlung für Dezember 2025, gehört zu den Einnahmen 2026'],
          ['1+kk Prag', 'März 2026', '5. 3.', '11.500', '3.000', 'erster Mietmonat'],
        ]}
      />
      <H3>Blatt 2: Ausgaben</H3>
      <Tabulka
        hlavicka={['Wohnung', 'Datum', 'Lieferant', 'Was', 'Kategorie', 'Betrag', 'Beleg']}
        radky={[
          ['2+kk Brno', '14. 3. 2026', 'Installateur', 'Austausch der Armatur', 'Reparatur', '2.800', 'F2026-031.pdf'],
          ['2+kk Brno', '20. 5. 2026', 'Finanzamt', 'Grundsteuer', 'Steuer', '1.940', 'Kontoauszug'],
          ['1+kk Prag', '1. 6. 2026', 'Versicherung', 'Wohnungsversicherung', 'Versicherung', '3.200', 'pojistka.pdf'],
        ]}
      />
      <H3>Blatt 3: einmal im Leben</H3>
      <P>
        Anschaffungspreis und Datum der Inbetriebnahme jeder Wohnung, Restwert vom Vorjahr, Hypothek und Eigentumsanteile.
        Dieses Blatt ändert sich selten, aber die Buchhalterin muss es jedes Mal sehen.
      </P>
      <Ramecek druh="priklad">
        <p>
          Benennen Sie die Belege so, dass man sie anhand der Tabelle findet: <em>2026-03-14 Brno instalater 2800.pdf</em>.
          Die Buchhalterin muss dann nicht zwanzig Dateien mit dem Namen <em>scan0001.pdf</em> öffnen, um eine Rechnung zu
          finden.
        </p>
      </Ramecek>

      <H2 id="chyby">Die häufigsten Fehler</H2>
      <Seznam cislovany>
        <Polozka><strong>Miete und Vorauszahlungen in einer Zahl.</strong> Die Buchhalterin schätzt dann entweder oder versteuert auch die Vorauszahlungen.</Polozka>
        <Polozka><strong>Vorschreibung statt tatsächlicher Zahlungen.</strong> Ein Mieter, der drei Monate nicht gezahlt hat, hat Ihnen keine Miete gebracht, und sie wird nicht versteuert.</Polozka>
        <Polozka><strong>Kaution bei den Einnahmen.</strong> Eine erhaltene Kaution ist keine Einnahme, eine zurückgezahlte keine Ausgabe.</Polozka>
        <Polozka><strong>Die ganze Hypothekenrate als Ausgabe.</strong> Eine Ausgabe ist nur der Zins.</Polozka>
        <Polozka><strong>Private Einkäufe bei den Ausgaben.</strong> Ein Kühlschrank für die eigene Küche gehört nicht zu den Ausgaben, nur weil er auf derselben Rechnung steht.</Polozka>
        <Polozka><strong>Fehlende Änderungen.</strong> Eine verkaufte Wohnung, ein neuer Mieter oder eine Renovierung, von denen die Buchhalterin erst im Juni erfährt.</Polozka>
        <Polozka><strong>Unterlagen in letzter Minute.</strong> Der Steuerberater hat eine Frist bis Juli, legt den Termin aber selbst fest und nimmt im Juni keine neuen Mandanten mehr an.</Polozka>
      </Seznam>

      <H2 id="terminy">Fristen und die E-Mail an die Buchhalterin</H2>
      <P>
        Die Erklärung für 2026 wird bis 1. 4. 2027 auf Papier und bis 3. 5. 2027 elektronisch eingereicht. Reicht sie ein
        Steuerberater ein, verlängert sich die Frist nach <Zakon>§ 136 Abs. 2 der Abgabenordnung</Zakon> auf sechs Monate nach
        Jahresende, also bis 1. 7. 2027.
      </P>
      <Seznam>
        <Polozka>
          <strong>Der Steuerberater muss sie einreichen.</strong> Die verlängerte Frist gilt nur für eine Erklärung, die der
          Steuerberater einreicht, den Sie bevollmächtigt haben. Gemeint ist hier ein Steuerberater (daňový poradce) oder
          Rechtsanwalt. Eine Buchhalterin ohne diese Befugnis kann Ihnen die Frist nicht verschaffen.
          Wer Ihnen die Erklärung nur vorbereitet und Sie reichen sie selbst ein, hat die Frist 1. 4. bzw. 3. 5. elektronisch.
        </Polozka>
        <Polozka>
          <strong>Die Vollmacht muss nicht mehr bis 1. April beim Amt sein.</strong> Diese Regel galt bis 2020. Heute genügt
          es, dass Sie die Erklärung nicht in der Grundfrist einreichen und der Steuerberater sie einreicht. Unterschreiben Sie
          die Vollmacht trotzdem im Frühjahr, damit der Steuerberater mit Ihnen plant.
        </Polozka>
        <Polozka>
          <strong>Schicken Sie die Unterlagen vor Juni.</strong> Ein vernünftiger Termin ist März bis April. Warten Sie nicht
          auf die Nebenkostenabrechnung der Eigentümergemeinschaft. Die Vorauszahlungen, die Sie mit den Mietern abrechnen,
          fließen ohnehin nicht in die Erklärung ein.
        </Polozka>
      </Seznam>
      <P>
        Prüfen Sie die Fristen sicherheitshalber im Steuerkalender der Finanzverwaltung. Was zum Jahreswechsel wann ansteht,
        steht im Artikel zum <OdkazClanek slug="uzaverka-roku-pronajimatele">Jahresabschluss für
        Vermieter</OdkazClanek>, die Berechnung Pauschale gegen tatsächliche Ausgaben im Artikel
        zu den <OdkazClanek slug="dane-z-pronajmu">Steuern auf Mieteinnahmen</OdkazClanek> und im
        <OdkazKalkulacka slug="dan-z-pronajmu"> Rechner für die Steuer auf Mieteinnahmen</OdkazKalkulacka>.
        Welche Ausgaben Sie abziehen können, behandelt der Artikel
        zu den <OdkazClanek slug="vydaje-z-pronajmu">tatsächlichen Ausgaben</OdkazClanek>, wie Sie die Vorauszahlungen für das
        nächste Jahr festlegen, der Artikel zu den <OdkazClanek slug="zalohy-na-sluzby">Vorauszahlungen auf Nebenleistungen</OdkazClanek>.
      </P>
      <Ramecek druh="vzor">
        <p>
          <strong>Betreff:</strong> Unterlagen zur Steuererklärung 2026 – Vermietung von Wohnungen
        </p>
        <p>
          Guten Tag, anbei sende ich die Unterlagen zu den Mieteinnahmen für das Jahr 2026. Im Anhang finden Sie eine Tabelle
          mit drei Blättern (Einnahmen nach Wohnungen und Monaten, Ausgaben mit Verweis auf die Belege, Anschaffungspreise und
          Hypothek), einen Ordner mit Belegen und die Bankbestätigung über die Zinsen.
        </p>
        <p>
          Ich vermiete zwei Wohnungen: 2+kk Brno das ganze Jahr, 1+kk Prag ab 1. 3. 2026 (im Februar gekauft, Kaufvertrag im
          Anhang). Bei beiden erhebe ich Vorauszahlungen auf Nebenleistungen und rechne sie ab, in der Tabelle sind sie getrennt
          von der Miete. Die Wohnung in Brno besitzen meine Frau und ich im gemeinsamen Vermögen, versteuern werde sie ich.
          Andere Änderungen gegenüber dem Vorjahr gibt es nicht.
        </p>
        <p>
          Ich bitte um einen Vergleich von Pauschale und tatsächlichen Ausgaben. Die Vollmacht sende ich unterschrieben mit.
          Falls etwas fehlt, geben Sie mir bitte Bescheid. Vielen Dank.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Housio führt für jede Wohnung die monatlichen Zahlungen mit einer Vorschreibung, in der Miete und Vorauszahlungen
          getrennt sind, und die Ausgaben mit Rechnung, Lieferant und Kategorie. Der Excel-Export legt Zahlungen, Ausgaben,
          Verträge, Mieter und Versicherungen auf separate Blätter, für das ganze Portfolio oder für eine Wohnung. Die Tabelle
          für die Buchhalterin müssen Sie so nicht von Hand zusammenstellen.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. Dezember 2026" zdroje={META.zdroje} />
    </>
  )
}
