import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'garance-najemneho',
  nadpis: 'Staatliche Mietgarantie in Tschechien: Lohnt sich die Vermietung über die Wohnberatungsstelle?',
  perex: 'Seit 2026 gilt in Tschechien das Gesetz über die Wohnungsförderung und mit ihm das Wohnen mit Garantie: Ein beauftragter Anbieter bürgt Ihnen für Miete, Nebenleistungen und Schäden, wenn Sie an einen Haushalt in Wohnungsnot vermieten. Wie es wirklich funktioniert, wie viel die Bürgschaft abdeckt, welche Haken es gibt und wie Sie anfangen.',
  tema: 'najemne',
  datum: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'co-to-je', nadpis: 'Was Wohnen mit Garantie ist' },
    { id: 'kdo-ruci', nadpis: 'Wer bürgt: nicht die Beratungsstelle, sondern der Anbieter' },
    { id: 'rozsah', nadpis: 'Was die Bürgschaft abdeckt und wie viel' },
    { id: 'podminky', nadpis: 'Bedingungen: Mietobergrenze und Vertragsdauer' },
    { id: 'postup', nadpis: 'Schritt für Schritt' },
    { id: 'plusy-minusy', nadpis: 'Vor- und Nachteile für kleine Vermieter' },
  ],
  faq: [
    {
      otazka: 'Bürgt mir der Staat direkt für die Miete?',
      odpoved: 'Nicht direkt. Es bürgt der beauftragte Anbieter, mit dem Sie einen Kooperationsvertrag schließen. Das kann eine Gemeinde, ein Anbieter sozialer Dienste oder eine Immobilien- bzw. Verwaltungsfirma mit Beauftragung durch die Region sein. Der Staat finanziert die Anbieter über Zuschüsse, die über die Region fließen.',
    },
    {
      otazka: 'Wie viel deckt die Bürgschaft ab?',
      odpoved: 'Das Gesetz legt ein Minimum fest: insgesamt mindestens das Doppelte der höchstzulässigen Miete, die bei Unterzeichnung des Kooperationsvertrags gilt. Mehr können Sie mit dem Anbieter vereinbaren. Die Bürgschaft deckt nur den Teil der Schuld, den die Kaution oder eine Versicherung nicht abdeckt.',
    },
    {
      otazka: 'Kann ich für die Wohnung eine Marktmiete verlangen?',
      odpoved: 'Nur bis zur höchstzulässigen Miete. Diese berechnet das Ministerium für Regionalentwicklung mindestens einmal jährlich aus Angebotspreisen oder der Mietpreiskarte und veröffentlicht sie auf seiner Website. Im ersten Mietjahr dürfen Sie die Miete nicht erhöhen, und während des Kooperationsvertrags darf sie nicht über die Obergrenze steigen.',
    },
    {
      otazka: 'Für wie lange verpflichte ich mich?',
      odpoved: 'Beim Wohnen mit Bürgschaft wird der Kooperationsvertrag für mindestens zwei Jahre oder unbefristet geschlossen und der Mietvertrag befristet auf mindestens ein Jahr. Beim Untermietwohnen vermieten Sie die Wohnung befristet für mindestens zwei Jahre an den Anbieter.',
    },
    {
      otazka: 'Was, wenn der Mieter nicht zahlt und ich es dem Anbieter nicht melde?',
      odpoved: 'Der Kooperationsvertrag muss Sie verpflichten, Zahlungsverzug und Beschwerden spätestens innerhalb von 15 Tagen zu melden. Schaffen Sie das nicht, verringert sich die Bürgschaft um den Betrag, mit dem der Mieter im Verzug war. Die Zahlungen zu überwachen ist deshalb eine Bedingung, keine Empfehlung.',
    },
    {
      otazka: 'Wo erfahre ich, wer in meinem Bezirk Wohnen mit Garantie anbietet?',
      odpoved: 'Bei der Wohnberatungsstelle, die es seit September 2026 im Gemeindeamt jeder Gemeinde mit erweitertem Wirkungskreis gibt, in Prag in den Ämtern der Stadtteile. Die Beauftragung der Anbieter erteilt das Kreisamt, daher hat auch die Region die Information.',
    },
  ],
  zdroje: [
    'Gesetz Nr. 175/2025 Slg., über die Wohnungsförderung, insbesondere § 9 und § 41 bis § 53',
    'Gesetz Nr. 129/2026 Slg., Novelle des Gesetzes über die Wohnungsförderung (wirksam ab 1. 9. 2026)',
    'Ministerium für Regionalentwicklung (MMR): Schritt-für-Schritt-Leitfaden Wohnen mit Garantie; Seite zum Gesetz über die Wohnungsförderung auf mmr.gov.cz',
    '§ 2295 des Bürgerlichen Gesetzbuchs',
  ],
}

export default function GaranceNajemneho() {
  return (
    <>
      <Perex>
        „Der Staat garantiert Ihnen die Miete.“ So wurde über das Gesetz über die Wohnungsförderung geschrieben, seit es den
        ersten Entwurf gab. Die Wahrheit ist etwas komplizierter. Die Garantie gibt es, aber sie kommt nicht von einer Behörde,
        und Sie bekommen sie nicht für jeden Mieter. Hier lesen Sie, wie Wohnen mit Garantie seit 2026 funktioniert, was Sie
        davon haben und wann es sich lohnt.
      </Perex>

      <Shrnuti>
        <li>Das Gesetz über die Wohnungsförderung (zákon o podpoře bydlení) Nr. 175/2025 Slg. gilt seit 1. 1. 2026, die große Novelle Nr. 129/2026 Slg. seit 1. 9. 2026.</li>
        <li>Die Bürgschaft gibt nicht die Beratungsstelle, sondern ein beauftragter Anbieter: eine Gemeinde, ein sozialer Dienst oder eine Immobilien- bzw. Verwaltungsfirma.</li>
        <li>Die Bürgschaft deckt Miete, Nebenleistungen, Schäden und die Entschädigung für eine nicht geräumte Wohnung ab, insgesamt mindestens das Doppelte der höchstzulässigen Miete.</li>
        <li>Sie zahlen dafür mit einer niedrigeren Miete (Obergrenze), einer längeren Bindung und der Pflicht, Schulden innerhalb von 15 Tagen zu melden.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">Was Wohnen mit Garantie ist</H2>
      <P>
        Das Gesetz über die Wohnungsförderung führt mehrere „wohnungsbezogene Unterstützungsmaßnahmen“ für Haushalte in
        Wohnungsnot ein. Zwei davon, die das Ministerium für Regionalentwicklung (Ministerstvo pro místní rozvoj, MMR)
        zusammenfassend <strong>Wohnen mit Garantie</strong> (bydlení s garancí) nennt, rechnen mit privaten Wohnungen:
      </P>
      <Tabulka
        hlavicka={['', 'Wohnen mit Bürgschaft', 'Untermietwohnen']}
        radky={[
          ['An wen Sie vermieten', 'direkt an einen registrierten Haushalt', 'an den Anbieter, der die Wohnung an den Haushalt untervermietet'],
          ['Ihre Verträge', 'Kooperationsvertrag mit dem Anbieter + Mietvertrag mit dem Haushalt', 'Mietvertrag mit dem Anbieter'],
          ['Wer Ihnen die Miete zahlt', 'der Mieter direkt oder über den Anbieter (nach Vereinbarung)', 'der Anbieter'],
          ['Mindestdauer', 'Kooperation 2 Jahre, befristete Miete mindestens 1 Jahr', 'befristete Miete an den Anbieter mindestens 2 Jahre'],
          ['Ihre Absicherung', 'Bürgschaft des Anbieters', 'Mieter ist der Anbieter, nicht der Haushalt'],
        ]}
      />
      <P>
        Mieter ist nicht irgendwer. Es geht um einen Haushalt, für den im Register der Bedarf einer wohnungsbezogenen
        Unterstützungsmaßnahme eingetragen ist. Seit September 2026 entscheidet über die Eintragung das Arbeitsamt der
        Tschechischen Republik (Úřad práce ČR), und vorher findet eine Beratung in der Wohnberatungsstelle statt. Zum Haushalt
        gehört zudem oft eine Wohnassistenz: ein Sozialarbeiter, der mit ihm langfristig daran arbeitet, dass er die Wohnung
        halten kann.
      </P>

      <H2 id="kdo-ruci">Wer bürgt: nicht die Beratungsstelle, sondern der Anbieter</H2>
      <P>
        Hier wird am meisten verwechselt. Die <strong>Wohnberatungsstelle</strong> (kontaktní místo pro bydlení) ist das
        Gemeindeamt einer Gemeinde mit erweitertem Wirkungskreis (seit 1. 9. 2026 aller, in Prag 22 Ämter der Stadtteile). Sie
        berät jeden, der ein Wohnproblem hat, und koordiniert die Unterstützungsmaßnahmen. Wohnungen betreibt sie aber nicht
        selbst, und die Miete garantiert sie Ihnen nicht.
      </P>
      <P>
        Es bürgt der <strong>Anbieter</strong> (poskytovatel), also eine Person mit Beauftragung durch das Kreisamt. Laut Gesetz
        kann das ein registrierter Anbieter sozialer Dienste sein, eine Immobilien- oder Verwaltungsfirma mit mindestens
        dreijähriger Branchenpraxis, eine Gemeinde, ein Stadtteil oder eine Region. Beauftragungen mit größerem Umfang (ab 11
        Wohnungen) haben Gemeinden, Regionen und erfahrene Anbieter.
      </P>
      <P>
        Der Anbieter erhält dafür von der Region <strong>Zuschüsse</strong> aus staatlichen Mitteln und deckt daraus auch
        Ausfälle und Schäden. Die „staatliche Garantie“ ist also eine Garantie des Anbieters, die der Staat finanziert. Für
        Sie folgt daraus etwas Praktisches: Die Bürgschaft ist nur so solide wie der Anbieter, mit dem Sie unterschreiben.
      </P>
      <Ramecek druh="pozor">
        <p>
          Als privater Vermieter können Sie sich nicht selbst im System anmelden. Die Wohnung trägt der Anbieter mit Ihrer
          schriftlichen Zustimmung ins Wohnungsregister ein. Ohne Anbieter in Ihrem Bezirk gibt es keine Garantie.
        </p>
      </Ramecek>

      <H2 id="rozsah">Was die Bürgschaft abdeckt und wie viel</H2>
      <P>
        Der Kooperationsvertrag verpflichtet den Anbieter, Ihnen die Schulden der unterstützten Person zu begleichen
        (<Zakon>§ 42 des Gesetzes über die Wohnungsförderung</Zakon>):
      </P>
      <Seznam>
        <Polozka><strong>Miete,</strong></Polozka>
        <Polozka><strong>Kosten für Nebenleistungen</strong> (Vorauszahlungen, Nachzahlung aus der Abrechnung),</Polozka>
        <Polozka>
          <strong>Entschädigung nach § 2295 des Bürgerlichen Gesetzbuchs</strong>, also einen Betrag in Höhe der Miete für die
          Zeit, in der der Mieter die Wohnung nach Mietende nicht zurückgegeben hat,
        </Polozka>
        <Polozka><strong>Schäden an der Wohnung oder ihrer Ausstattung.</strong></Polozka>
      </Seznam>
      <H3>Höhe der Bürgschaft</H3>
      <P>
        Das Gesetz bestimmt nur ein Minimum: insgesamt <strong>mindestens das Doppelte der höchstzulässigen Miete</strong>, die
        am Tag des Abschlusses des Kooperationsvertrags gilt. Mehr können Sie mit dem Anbieter vereinbaren, das hängt von
        seinen Bedingungen ab. Die Bürgschaft erstreckt sich zudem nur auf den Teil der Schuld, den
        die <OdkazClanek slug="jistota-kauce">Kaution</OdkazClanek> oder eine Versicherung nicht abdeckt. Der Anbieter bürgt
        auch für Schulden, die während der Vertragsdauer entstanden sind, wenn der Vertrag bereits beendet ist.
      </P>
      <Ramecek druh="priklad">
        <p>
          Wohnung mit 50 m² in einem Bezirk, in dem die höchstzulässige Miete bei 260 CZK/m² liegt (die Zahl dient nur zur
          Veranschaulichung, die tatsächliche veröffentlicht das MMR). Die Mietobergrenze beträgt 13.000 CZK. Das gesetzliche
          Minimum der Bürgschaft liegt bei 26.000 CZK. Der Mieter hört auf zu zahlen, die Schuld für drei Monate beträgt
          39.000 CZK, und Sie haben eine Kaution von 26.000 CZK. Zuerst wird die Kaution verrechnet, die restlichen
          13.000 CZK zahlt der Anbieter.
        </p>
      </Ramecek>
      <H3>Achtung auf die 15 Tage</H3>
      <P>
        Zahlt der Mieter direkt an Sie, muss der Kooperationsvertrag Sie verpflichten, dem Anbieter jeden Zahlungsverzug und
        jede Beschwerde <strong>spätestens innerhalb von 15 Tagen</strong> zu melden (<Zakon>§ 43</Zakon>). Schaffen Sie das
        nicht, verringert sich die Bürgschaft um den Betrag, mit dem der Mieter im Verzug war. Innerhalb von 15 Tagen müssen
        Sie auch eine Änderung der Miethöhe melden. Wer die Zahlungen nur einmal im Quartal prüft, verliert einen Teil der
        Garantie.
      </P>

      <H2 id="podminky">Bedingungen: Mietobergrenze und Vertragsdauer</H2>
      <H3>Höchstzulässige Miete</H3>
      <P>
        Die Miete darf bei Vertragsunterzeichnung die <strong>höchstzulässige Miete</strong> (nejvyšší přípustné nájemné) nicht
        übersteigen (<Zakon>§ 9</Zakon>). Sie berechnet sich als Wohnfläche mal dem Mietwert, den das Ministerium für
        Regionalentwicklung mindestens einmal jährlich aus Angebotsmieten oder aus der Mietpreiskarte des Finanzministeriums
        bestimmt. Die Werte gelten für einzelne Bezirke der Gemeinden mit erweitertem Wirkungskreis und Größenkategorien von
        Wohnungen, Prag hat einen einzigen Wert. Veröffentlicht werden sie vom MMR auf seiner Website.
      </P>
      <P>
        Die Obergrenze soll sich der ortsüblichen Miete annähern. Bei einer Wohnung, die auf dem Markt überdurchschnittlich ist,
        bekommen Sie aber weniger, als Sie frei bekämen. Vergleichen Sie das mit dem, was der Artikel
        zur <OdkazClanek slug="vyse-najemneho">Höhe der Miete</OdkazClanek> zeigt.
      </P>
      <H3>Mieterhöhungen</H3>
      <Seznam>
        <Polozka>im <strong>ersten Mietjahr</strong> dürfen Sie die Miete nicht erhöhen,</Polozka>
        <Polozka>während der gesamten Dauer des Kooperationsvertrags darf die Miete nicht über die höchstzulässige Miete steigen,</Polozka>
        <Polozka>
          ansonsten gelten die üblichen Regeln zur <OdkazClanek slug="zvyseni-najmu">Mieterhöhung</OdkazClanek> nach dem
          Bürgerlichen Gesetzbuch.
        </Polozka>
      </Seznam>
      <H3>Wohnung und Vertragsdauer</H3>
      <Seznam>
        <Polozka>die Wohnung muss grundlegende Funktionsstandards erfüllen und eine Vor-Ort-Kontrolle bestehen,</Polozka>
        <Polozka>Sie dürfen bei der Eigentümergemeinschaft (SVJ) oder der Hausverwaltung keine Rückstände beim Reparaturfonds und bei Nebenleistungen haben,</Polozka>
        <Polozka>die Lage der Wohnung darf die soziale Ausgrenzung in der Gegend nicht verstärken,</Polozka>
        <Polozka>
          Kooperationsvertrag mindestens für 2 Jahre oder unbefristet, Miete
          auf <OdkazHeslo slug="doba-urcita">bestimmte Zeit</OdkazHeslo> mindestens für 1 Jahr,
        </Polozka>
        <Polozka>beim Untermietwohnen befristete Miete an den Anbieter mindestens für 2 Jahre.</Polozka>
      </Seznam>

      <H2 id="postup">Schritt für Schritt</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Finden Sie heraus, wer in Ihrem Bezirk Wohnen mit Garantie anbietet.</strong> Fragen Sie in der
          Wohnberatungsstelle im Amt der Gemeinde mit erweitertem Wirkungskreis oder beim Kreisamt, das die Beauftragungen
          erteilt.
        </Polozka>
        <Polozka>
          <strong>Vereinbaren Sie die Bedingungen.</strong> Wohnen mit Bürgschaft oder Untermietwohnen? Welche Höhe der
          Bürgschaft, wer kümmert sich um Reparaturen, zahlt der Mieter direkt an Sie oder über den Anbieter? All das soll der
          Kooperationsvertrag regeln.
        </Polozka>
        <Polozka>
          <strong>Eintragung der Wohnung ins Register.</strong> Die reicht der Anbieter mit Ihrer schriftlichen Zustimmung,
          Fotos und Angaben zur Wohnung ein. Sie weisen nach, dass Sie bei der Eigentümergemeinschaft keine Schulden haben. Es
          folgt eine Prüfung der Unterlagen und der Wohnung vor Ort. Die Wohnung muss zu diesem Zeitpunkt nicht leer stehen.
        </Polozka>
        <Polozka>
          <strong>Auswahl des Haushalts.</strong> Der Anbieter vermittelt Ihnen kostenlos einen Mieter aus dem Register, in
          Zusammenarbeit mit der Beratungsstelle und der Assistenz.
        </Polozka>
        <Polozka>
          <strong>Unterzeichnung der Verträge.</strong> Kooperationsvertrag mit dem Anbieter und Mietvertrag mit dem Haushalt,
          oder beim Untermietwohnen ein Mietvertrag mit dem Anbieter. Gehen Sie auch die üblichen Bestandteile
          eines <OdkazClanek slug="najemni-smlouva">Mietvertrags</OdkazClanek> durch.
        </Polozka>
        <Polozka>
          <strong>Das Mietverhältnis läuft.</strong> Sie überwachen die Zahlungen und melden Verzug und Beschwerden innerhalb
          von 15 Tagen. Der Anbieter informiert Sie innerhalb von 15 Tagen über Probleme, von denen er auf anderem Weg erfährt,
          und über die Erledigung von Beschwerden innerhalb von 5 Arbeitstagen.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Das System ist neu. Die Anbieter beantragen die Beauftragung seit Januar 2026, und das Ministerium selbst rechnete
          damit, dass die ersten Haushalte frühestens im September 2026 in die Wohnungen einziehen. In vielen Bezirken fängt
          der Anbieter daher gerade erst an oder es gibt noch keinen. Konkrete Bedingungen, die über das Gesetz hinaus je nach
          Anbieter variieren, lassen Sie sich schriftlich bestätigen.
        </p>
      </Ramecek>

      <H2 id="plusy-minusy">Vor- und Nachteile für kleine Vermieter</H2>
      <Tabulka
        hlavicka={['Was Sie gewinnen', 'Was Sie dafür geben']}
        radky={[
          ['Bürgschaft für Miete, Nebenleistungen, Schäden und nicht geräumte Wohnung', 'Miete höchstens bis zur Obergrenze, im ersten Jahr keine Erhöhung'],
          ['den Mieter findet der Anbieter kostenlos für Sie', 'Sie wählen den Mieter nicht völlig frei, es geht um einen Haushalt in Wohnungsnot'],
          ['Assistenz, die Probleme mit dem Haushalt löst, bevor sie zu Schulden werden', 'Bindung für mindestens 1 bis 2 Jahre'],
          ['beim Untermietwohnen verhandeln Sie nur mit dem Anbieter', 'Pflicht, Verzug und Beschwerden binnen 15 Tagen zu melden, sonst sinkt die Bürgschaft'],
          ['stabiles Mietverhältnis ohne Suche nach neuen Mietern', 'die Bürgschaft ist gedeckelt und reicht bei großen Schäden womöglich nicht'],
        ]}
      />
      <H3>Wann es sinnvoll ist</H3>
      <Seznam>
        <Polozka>die Wohnung ist eher durchschnittlich und die Marktmiete weicht kaum von der Obergrenze ab,</Polozka>
        <Polozka>sie steht leer oder die Mieter wechseln häufig,</Polozka>
        <Polozka>Sie wollen ein stabiles Mietverhältnis über Jahre und haben nichts gegen die Zusammenarbeit mit einem Sozialarbeiter,</Polozka>
        <Polozka>im Bezirk ist ein Anbieter tätig, dem Sie vertrauen.</Polozka>
      </Seznam>
      <H3>Wann eher nicht</H3>
      <Seznam>
        <Polozka>eine gehobene Wohnung, bei der die Obergrenze die Miete deutlich drückt,</Polozka>
        <Polozka>eine Wohnung, die Sie innerhalb von zwei Jahren selbst brauchen oder verkaufen wollen,</Polozka>
        <Polozka>Sie haben keine Kapazität, die Zahlungen zu überwachen und Schulden rechtzeitig zu melden.</Polozka>
      </Seznam>
      <P>
        Wie auch immer Sie sich entscheiden, die Grundlage bleibt gleich: <OdkazClanek slug="provereni-najemnika">den Mieter
        prüfen</OdkazClanek>, eine vernünftige Kaution haben und wissen, was zu tun ist,
        wenn <OdkazClanek slug="neplatici-najemnik">der Mieter nicht zahlt</OdkazClanek>.
        Die Garantie senkt das Risiko, nimmt Ihnen aber die Verwaltung der Wohnung nicht ab.
      </P>

      <Ramecek druh="housio">
        <p>
          Die 15-Tage-Frist für die Meldung einer Schuld ist genau die Stelle, an der die Garantie verloren geht. Housio führt
          für jedes Mietverhältnis die Zahlungsvorschreibung und die Schuldenhistorie Monat für Monat und benachrichtigt Sie
          in den kostenpflichtigen Tarifen per E-Mail, wenn die Miete nicht eingeht. Für die Meldung an den Anbieter haben Sie
          die Zahlen dann griffbereit.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. Dezember 2026" zdroje={META.zdroje} />
    </>
  )
}
