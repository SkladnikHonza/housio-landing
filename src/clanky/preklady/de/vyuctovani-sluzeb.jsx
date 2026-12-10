import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vyuctovani-sluzeb',
  nadpis: 'Nebenkostenabrechnung in Tschechien: Fristen, Belege und 50 CZK Strafe pro Tag',
  perex: 'Bis wann die Abrechnung zugestellt sein muss, was darin stehen muss, wie lange der Mieter Einwände erheben kann und was es kostet, wenn Sie sich verspäten. Nach dem Gesetz Nr. 67/2013 Slg., mit durchgerechnetem Beispiel.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 9,
  sekce: [
    { id: 'co', nadpis: 'Was abgerechnet wird und was nicht' },
    { id: 'lhuty', nadpis: 'Vier Fristen, die Sie kennen müssen' },
    { id: 'jak', nadpis: 'Die Abrechnung Schritt für Schritt erstellen' },
    { id: 'obsah', nadpis: 'Was die Abrechnung enthalten muss' },
    { id: 'namitky', nadpis: 'Einwände und Einsicht in die Belege' },
    { id: 'pokuta', nadpis: '50 CZK Strafe für jeden Tag' },
    { id: 'zalohy', nadpis: 'Anpassung der Vorauszahlungen für das nächste Jahr' },
  ],
  faq: [
    {
      otazka: 'Was, wenn ich die Abrechnung nicht innerhalb von vier Monaten schaffe?',
      odpoved: 'Die Pflicht erlischt dadurch nicht — Sie müssen die Abrechnung auch verspätet erstellen. Der Mieter erwirbt aber einen Anspruch auf eine Strafe von 50 CZK für jeden angefangenen Tag des Verzugs, sofern Sie im Vertrag keine andere Höhe vereinbart haben. Diese kann er mit einer Nachzahlung verrechnen.',
    },
    {
      otazka: 'Muss ich dem Mieter die Rechnungen der Lieferanten zeigen?',
      odpoved: 'Ja, wenn er innerhalb von 30 Tagen nach Zustellung der Abrechnung schriftlich darum bittet. Sie müssen die Kosten der einzelnen Leistungen, die Art der Umlage und die Festlegung der Vorauszahlungen belegen und das Anfertigen von Kopien ermöglichen. Für die Anfrage haben Sie 30 Tage Zeit.',
    },
    {
      otazka: 'Was, wenn der Mieter die Nachzahlung nicht leistet?',
      odpoved: 'Die Nachzahlung ist innerhalb der in der Abrechnung vereinbarten Frist fällig, spätestens vier Monate nach ihrer Zustellung. Danach ist sie eine Schuld wie jede andere — Sie können sie mit der Kaution verrechnen und eintreiben. Schulden bei den Nebenkosten zählen zudem bei der Beurteilung mit, ob der Mieter seine Pflichten in besonders schwerwiegender Weise verletzt.',
    },
    {
      otazka: 'Kann ich die Vorauszahlungen ohne Zustimmung des Mieters erhöhen?',
      odpoved: 'Ja, bei einer Änderung des Preises der Leistung, des Verbrauchs oder der Personenzahl. Die Änderung müssen Sie schriftlich mitteilen und begründen — typischerweise mit der letzten Abrechnung. Ein Nachtrag zum Vertrag ist nicht nötig, wenn der Vertrag die Festlegung der Vorauszahlungen zulässt.',
    },
    {
      otazka: 'Kann man statt einer Abrechnung eine Pauschale vereinbaren?',
      odpoved: 'Das Gesetz lässt eine Pauschalzahlung für Leistungen zu, aber nur per schriftlicher Vereinbarung und mit Einschränkungen — insbesondere bei Wärme und Warmwasser, die in der Regel nach Messgeräten umgelegt werden müssen. Bevor Sie sich auf eine Pauschale einlassen, lassen Sie die Bedingungen prüfen; eine fehlerhaft vereinbarte Pauschale befreit Sie nicht von der Abrechnungspflicht.',
    },
  ],
  zdroje: ['Gesetz Nr. 67/2013 Slg., § 6 bis § 13'],
}

export default function VyuctovaniSluzeb() {
  return (
    <>
      <Perex>
        Die Nebenkostenabrechnung (vyúčtování služeb) hat feste Fristen, und wer sie versäumt, riskiert eine Strafe für jeden Tag des Verzugs.
        Die Regeln finden Sie im <Zakon>Gesetz Nr. 67/2013 Slg.</Zakon> Streit um die Abrechnung gehört zu den
        häufigsten Konflikten zwischen Vermieter und Mieter — und fast immer geht es darum,
        dass Belege fehlen oder eine Frist verpasst wurde.
      </Perex>

      <Shrnuti>
        <li>Die Abrechnung müssen Sie innerhalb von 4 Monaten nach Ende des Abrechnungszeitraums zustellen.</li>
        <li>Der Mieter hat 30 Tage für Einwände und für die Anforderung von Belegen; Sie haben für beides 30 Tage.</li>
        <li>Guthaben und Nachzahlung werden innerhalb von 4 Monaten nach Zustellung der Abrechnung ausgeglichen.</li>
        <li>Für den Verzug entsteht ein Anspruch auf 50 CZK für jeden angefangenen Tag.</li>
        <li>Die Miete wird nicht abgerechnet — nur die Nebenkostenvorauszahlungen.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">Was abgerechnet wird und was nicht</H2>
      <P>
        Unter Leistungen (služby) versteht man Leistungen, die mit der Nutzung der Wohnung verbunden sind — Lieferung von Wärme und Warmwasser, Kaltwasser, Abwasserentsorgung, Beleuchtung und Reinigung der Gemeinschaftsflächen, Müllabfuhr, Betrieb des
        Aufzugs, Schornsteine und gegebenenfalls weitere, auf die Sie sich einigen.
      </P>
      <Tabulka
        hlavicka={['Wird abgerechnet', 'Wird nicht abgerechnet']}
        radky={[
          ['Vorauszahlungen für Wärme und Warmwasser', 'Miete — sie ist ein fester Betrag'],
          ['Vorauszahlungen für Kaltwasser und Abwasser', 'Kaution (jistota) — sie wird separat zurückgezahlt'],
          ['Reinigung, Aufzug, Beleuchtung der Gemeinschaftsflächen', 'Energie, die direkt auf den Mieter läuft'],
          ['Müllabfuhr', 'Reparaturfonds, sofern es Ihre Kosten als Eigentümer sind'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Was im Vertrag nicht als Leistung vereinbart ist, können Sie dem Mieter auch in der Abrechnung nicht in Rechnung stellen.
          Deshalb gehört die Aufzählung der Leistungen direkt in den <OdkazClanek slug="najemni-smlouva">Mietvertrag</OdkazClanek>,
          nicht erst in die Abrechnung.
        </p>
      </Ramecek>

      <H2 id="lhuty">Vier Fristen, die Sie kennen müssen</H2>
      <Tabulka
        hlavicka={['Frist', 'Was geschafft werden muss', 'Ab wann sie läuft']}
        radky={[
          ['4 Monate', 'die Abrechnung dem Mieter zustellen', 'ab Ende des Abrechnungszeitraums'],
          ['30 Tage', 'der Mieter kann Belege anfordern und Einwände erheben', 'ab Zustellung der Abrechnung'],
          ['30 Tage', 'Sie müssen die Belege vorlegen und die Einwände erledigen', 'ab Zustellung der Anfrage bzw. der Einwände'],
          ['4 Monate', 'Guthaben oder Nachzahlung ausgleichen', 'ab Zustellung der Abrechnung'],
        ]}
      />
      <P>
        Beim Kalenderjahr als Abrechnungszeitraum bedeutet das: Die Abrechnung für 2026 muss
        spätestens <strong>bis Ende April 2027</strong> beim Mieter sein, und das Geld wird
        spätestens bis Ende August 2027 ausgeglichen.
      </P>
      <Ramecek druh="pozor">
        <p>
          Die Frist zählt ab der <strong>Zustellung</strong>, nicht ab dem Versand. Schicken Sie die Abrechnung so, dass Sie
          die Zustellung belegen können — per Einschreiben, über die Datenbox (datová schránka) oder gegen Unterschrift. Behauptet der Mieter,
          nichts erhalten zu haben, trägt die Beweislast derjenige, der hätte zustellen müssen.
        </p>
      </Ramecek>

      <H2 id="jak">Die Abrechnung Schritt für Schritt erstellen</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Sammeln Sie die Rechnungen</strong> der Lieferanten für den gesamten Zeitraum und die Abrechnung der Eigentümergemeinschaft (společenství vlastníků) oder Genossenschaft, wenn die Wohnung in einem solchen Haus liegt.
        </Polozka>
        <Polozka>
          <strong>Legen Sie die Kosten um.</strong> Was gemessen wird, legen Sie nach Messgeräten um. Was nicht gemessen wird,
          nach dem vereinbarten Schlüssel — meist nach Personenzahl oder Wohnfläche. Für Wärme und zentral
          bereitetes Warmwasser hat das Gesetz eigene Regeln zum Verhältnis von Grund- und Verbrauchskomponente.
        </Polozka>
        <Polozka>
          <strong>Ziehen Sie die geleisteten Vorauszahlungen</strong> für den Zeitraum ab. Achtung: diejenigen, die der Mieter
          <em> tatsächlich gezahlt hat</em>, nicht die, die er hätte zahlen sollen.
        </Polozka>
        <Polozka>
          <strong>Beziffern Sie Guthaben oder Nachzahlung</strong> und schreiben Sie, bis wann und wie ausgeglichen wird.
        </Polozka>
        <Polozka>
          <strong>Stellen Sie nachweisbar zu</strong> und notieren Sie das Zustelldatum — ab ihm laufen
          alle weiteren Fristen.
        </Polozka>
      </Seznam>

      <H2 id="obsah">Was die Abrechnung enthalten muss</H2>
      <Seznam>
        <Polozka>Bezeichnung der Wohnung, des Mieters und des Abrechnungszeitraums,</Polozka>
        <Polozka>bei jeder Leistung die tatsächliche Höhe der Kosten und die Art ihrer Umlage,</Polozka>
        <Polozka>den Verbrauch laut Messgeräten dort, wo danach umgelegt wird,</Polozka>
        <Polozka>die Summe der Vorauszahlungen, die der Mieter für den Zeitraum gezahlt hat,</Polozka>
        <Polozka>das resultierende Guthaben oder die Nachzahlung,</Polozka>
        <Polozka>Termin und Art des Ausgleichs.</Polozka>
      </Seznam>
      <P>
        Ein einziger Gesamtbetrag „Nebenkosten 55.600 CZK“ ist keine Abrechnung. Es muss ersichtlich sein, was die Wärme gekostet hat,
        was das Wasser und wonach es aufgeteilt wurde.
      </P>

      <Ramecek druh="priklad">
        <p>
          Vorauszahlungen von 4.000 CZK monatlich, also 48.000 CZK im Jahr. Tatsächliche Kosten 55.600 CZK:
          Wärme 31.000, Kaltwasser 9.800, Warmwasser 8.300, Gemeinschaftsflächen und Müll 6.500.
        </p>
        <p>
          Die Nachzahlung beträgt <strong>7.600 CZK</strong>. Sie stellen die Abrechnung am 20. April zu, der Ausgleich erfolgt also
          spätestens am 20. August. Zugleich ist das ein Signal, die Vorauszahlung auf etwa
          <strong> 4.650 CZK</strong> anzuheben, damit es sich nächstes Jahr nicht wiederholt.
        </p>
      </Ramecek>

      <H2 id="namitky">Einwände und Einsicht in die Belege</H2>
      <P>
        Innerhalb von 30 Tagen nach Zustellung der Abrechnung kann der Mieter Sie schriftlich auffordern, die Kosten
        der einzelnen Leistungen, die Art ihrer Umlage, die Art der Festlegung der Vorauszahlungen und die Durchführung der
        Abrechnung zu belegen — und ihm das Anfertigen von Kopien der Belege zu ermöglichen. Dieser Aufforderung müssen Sie
        innerhalb von 30 Tagen nach ihrer Zustellung nachkommen.
      </P>
      <P>
        Einwände gegen Art und Inhalt der Abrechnung erhebt der Mieter ebenfalls innerhalb von 30 Tagen nach Zustellung der
        Abrechnung bzw. nach Vorlage der Belege. <strong>Erhebt er sie in dieser Frist nicht, gilt, dass er
        mit der Abrechnung einverstanden ist.</strong> Rechtzeitig erhobene Einwände müssen Sie innerhalb von 30 Tagen erledigen.
      </P>

      <H2 id="pokuta">50 CZK Strafe für jeden Tag</H2>
      <P>
        Wenn Sie eine gesetzliche Pflicht nicht erfüllen — typischerweise die Abrechnung nicht rechtzeitig zustellen oder die
        Belege nicht vorlegen —, entsteht der anderen Seite ein Anspruch auf eine Strafe von <strong>50 CZK für jeden angefangenen Tag
        des Verzugs</strong>, es sei denn, Sie haben im Vertrag eine andere Höhe vereinbart.
      </P>
      <Ramecek druh="priklad">
        <p>
          Die Abrechnung hätte am 30. April zugestellt werden sollen, Sie haben sie am 31. Juli geschickt. Das sind 92 Tage
          Verzug, also <strong>4.600 CZK</strong>. Der Mieter kann sie mit der Nachzahlung von
          7.600 CZK verrechnen — er zahlt Ihnen also nur 3.000 CZK.
        </p>
      </Ramecek>
      <P>
        Die Strafe gilt in beide Richtungen: Ebenso zahlt sie der Mieter, wenn er eine Änderung der Personenzahl nicht meldet
        oder nicht belegt, was er belegen muss.
      </P>

      <H2 id="zalohy">Anpassung der Vorauszahlungen für das nächste Jahr</H2>
      <P>
        Die Abrechnung ist der beste Moment, die Vorauszahlungen mit der Realität abzugleichen. Sie können die Vorauszahlungen bei einer Änderung des Preises
        der Leistung, des Verbrauchs oder der Personenzahl in der Wohnung ändern. Teilen Sie die Änderung schriftlich mit und begründen Sie sie — ein Verweis
        auf die letzte Abrechnung genügt. Tragen Sie die neue Höhe
        in das <OdkazClanek slug="evidencni-list">Mieterfassungsblatt (evidenční list)</OdkazClanek> ein, sofern der Vertrag
        darauf verweist; dann brauchen Sie keinen Nachtrag. Wie Sie die neue Vorauszahlung berechnen, steht im Artikel
        über <OdkazClanek slug="zalohy-na-sluzby">Nebenkostenvorauszahlungen</OdkazClanek>.
      </P>
      <P>
        Die Miete ist eine andere Sache und wird nach einem eigenen Verfahren geändert — siehe
        den Artikel <OdkazClanek slug="zvyseni-najmu">über Mieterhöhungen</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio führt bei jeder Wohnung die Vorauszahlungen und die tatsächlich eingegangenen Zahlungen nach Monaten, sodass die Grundlage
          für die Abrechnung laufend entsteht statt an einem einzigen Nachmittag im April. Die Differenz zwischen Soll
          und Gezahltem sehen Sie bei jedem Monat, und wenn die Vorauszahlung dauerhaft nicht reicht, bemerken Sie es
          früher als am Jahresende.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          Sie möchten nicht von Hand rechnen? Nutzen Sie den <OdkazKalkulacka slug="vyuctovani-sluzeb">Rechner für die Nebenkostenabrechnung</OdkazKalkulacka> —
          er rechnet direkt im Browser, nichts wird irgendwohin gesendet.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1. Oktober 2026" zdroje={META.zdroje} />
    </>
  )
}
