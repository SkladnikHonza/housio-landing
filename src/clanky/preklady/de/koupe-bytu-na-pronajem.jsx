import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'koupe-bytu-na-pronajem',
  nadpis: 'Wohnung zur Vermietung in Tschechien kaufen: worauf Sie vor dem Preis achten',
  perex: 'Eine Wohnung, die sich gut kaufen lässt, muss sich nicht gut vermieten lassen. Wie sich ein Anlagekauf vom Kauf für sich selbst unterscheidet, was Sie bei der Eigentümergemeinschaft herausfinden sollten, welche Nebenkosten Sie einrechnen müssen und wo man am häufigsten draufzahlt.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 10,
  sekce: [
    { id: 'jinak', nadpis: 'Für den Mieter, nicht für sich selbst' },
    { id: 'naklady', nadpis: 'Was der Kauf wirklich kostet' },
    { id: 'svj', nadpis: 'Was Sie über das Haus und die Eigentümergemeinschaft herausfinden sollten' },
    { id: 'pravni', nadpis: 'Rechtliche Prüfung vor der Unterschrift' },
    { id: 'stav', nadpis: 'Technischer Zustand und was sich lohnt' },
    { id: 'vypocet', nadpis: 'Rechnen Sie es durch, bevor Sie unterschreiben' },
  ],
  faq: [
    {
      otazka: 'Welche Wohnung lässt sich am besten vermieten?',
      odpoved: 'Kleinere Wohnungen in Reichweite von Verkehr und Arbeit haben meist die höchste Rendite pro Krone Kaufpreis und die kürzeste Mietersuche. Große Wohnungen vermieten sich schlechter und langsamer, weil es weniger Familien gibt, die sie sich leisten können — dafür bleiben die Mieter dort lange.',
    },
    {
      otazka: 'Wie viel sollte ich für die Nebenkosten des Kaufs einrechnen?',
      odpoved: 'Die Grunderwerbsteuer zahlen Sie nicht mehr, der Rest bleibt aber: die Verwaltungsgebühr für die Eintragung ins Grundbuch (katastr), das Gutachten für die Bank, Rechtsberatung und Treuhandverwahrung, eine etwaige Provision und vor allem die Herrichtung der Wohnung für die Vermietung. Bei einer älteren Wohnung sind das oft Zehn- bis Hunderttausende.',
    },
    {
      otazka: 'Was ist das Wichtigste, das ich über die Eigentümergemeinschaft herausfinden sollte?',
      odpoved: 'Den Stand des Reparaturfonds, geplante große Investitionen und Schulden anderer Eigentümer. Ein geplanter Austausch des Aufzugs oder eine Wärmedämmung bedeutet entweder einen einmaligen Beitrag oder eine höhere Monatszahlung — und das geht von Ihrer Rendite ab, nicht von der des Mieters.',
    },
    {
      otazka: 'Lohnt es sich, die Wohnung vor der Vermietung zu renovieren?',
      odpoved: 'Es kommt darauf an, ob dadurch die Miete steigt oder die Mietersuche kürzer wird. Streichen und reparieren, was nicht funktioniert, lohnt sich fast immer. Eine Luxusküche in einer Plattenbauwohnung kommt über die Miete in der Regel nicht zurück — der Mieter zahlt dafür nicht mehr.',
    },
    {
      otazka: 'Soll ich eine Wohnung dort kaufen, wo ich wohne?',
      odpoved: 'Wenn Sie die Wohnung selbst verwalten wollen, ist das ein großer Vorteil — Besichtigungen, Havarien und Übergaben sind eine Sache von zwanzig Minuten, nicht von einem Tag. Bei einer Wohnung am anderen Ende des Landes rechnen Sie entweder mit Reisen oder mit einer Verwaltungsfirma, und die gehört in die Kosten.',
    },
  ],
  zdroje: [
    '§ 1166 ff. des Bürgerlichen Gesetzbuchs (Wohnungseigentum)',
    'Gesetz Nr. 256/2013 Slg., über das Grundbuch (Liegenschaftskataster)',
    'Gesetz Nr. 634/2004 Slg., über Verwaltungsgebühren',
  ],
}

export default function KoupeBytuNaPronajem() {
  return (
    <>
      <Perex>
        Bei einer Wohnung für sich selbst entscheidet, ob sie Ihnen gefällt. Bei einer Wohnung zur Vermietung
        entscheidet, ob sie jemandem gefällt, den Sie noch nicht kennen — und ob Ihnen nach allen Kosten noch
        etwas übrig bleibt.
      </Perex>

      <Shrnuti>
        <li>Es entscheidet die Mietnachfrage, nicht Ihr Geschmack.</li>
        <li>Die Nebenkosten des Kaufs können ein halbes Prozent von der Rendite abknapsen.</li>
        <li>Reparaturfonds und geplante Investitionen der Eigentümergemeinschaft klären Sie vor der Unterschrift.</li>
        <li>Rechnen Sie die Nettorendite, nicht die Bruttorendite — und zwar vor dem Reservierungsvertrag.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="jinak">Für den Mieter, nicht für sich selbst</H2>
      <P>
        Der häufigste Fehler beim ersten Anlagekauf ist, dass man eine Wohnung kauft, in der man selbst gern
        wohnen würde. Der Mieter hat aber andere Prioritäten — und vor allem weniger davon, weil er nicht
        zwanzig Jahre in der Wohnung bleibt.
      </P>
      <Tabulka
        hlavicka={['Was ein Käufer für sich selbst abwägt', 'Was den Mieter interessiert']}
        radky={[
          ['Ausrichtung der Fenster, Aussicht', 'Preis und Weg zur Arbeit'],
          ['Nachbarn und Ruhe für Jahre', 'ob die Wohnung sofort frei ist'],
          ['Eigener Geschmack in der Küche', 'ob die Küche funktioniert'],
          ['Wertsteigerungspotenzial', 'nichts, das interessiert ihn nicht'],
          ['Balkon als Plus', 'Parkplatz als Plus'],
        ]}
      />
      <Seznam>
        <Polozka>
          <strong>Die Erreichbarkeit entscheidet am meisten.</strong> Eine Haltestelle in zehn Minuten Fußweg
          verkürzt die Mietersuche stärker als ein neues Bad.
        </Polozka>
        <Polozka>
          <strong>Kleinere Wohnungen vermieten sich schneller.</strong> Es gibt um ein Vielfaches mehr Leute,
          die eine 2+kk (zwei Zimmer mit Kochnische) suchen, als solche, die eine 4+1 suchen. Dafür wechseln
          die Mieter in einer kleinen Wohnung häufiger — und jeder Wechsel ist ein leerer Monat.
        </Polozka>
        <Polozka>
          <strong>Schauen Sie, wer in der Umgebung wohnt.</strong> Studentenviertel, Familien, Senioren —
          daraus ergibt sich, wie lange Mietverhältnisse Sie erwarten können und wie oft Sie suchen werden.
        </Polozka>
      </Seznam>

      <H2 id="naklady">Was der Kauf wirklich kostet</H2>
      <P>
        Der Kaufpreis ist nicht der Preis des Kaufs. Die gute Nachricht ist, dass
        <strong> es die Grunderwerbsteuer (daň z nabytí nemovitých věcí) nicht mehr gibt</strong> — sie wurde
        abgeschafft, und der Käufer zahlt nichts davon. Der Rest bleibt aber.
      </P>
      <Tabulka
        hlavicka={['Posten', 'Wer zahlt', 'Anmerkung']}
        radky={[
          ['Verwaltungsgebühr für die Eintragung ins Grundbuch', 'in der Regel der Käufer', 'nach dem Tarif der Verwaltungsgebühren'],
          ['Rechtsberatung und Treuhandverwahrung', 'oft geteilt', 'Verwahrung beim Anwalt, Notar oder bei der Bank'],
          ['Immobiliengutachten für die Bank', 'Käufer', 'bei einer Hypothek immer'],
          ['Maklerprovision', 'laut Vertrag', 'klären Sie, wer sie zahlt, bevor Sie die Reservierung unterschreiben'],
          ['Herrichtung für die Vermietung', 'Käufer', 'der am meisten unterschätzte Posten'],
          ['Ausstattung', 'Käufer', 'Waschmaschine, Kühlschrank, Betten bei einer möblierten Wohnung'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Die letzten beiden Posten entscheiden. Eine Wohnung, die laut Inserat „sofort bezugsfertig“ ist, ist
          das laut Inserat immer — und nach der Übernahme stellen Sie fest, dass gestrichen, Armaturen
          ausgetauscht und Geräte gekauft werden müssen. Bei einer älteren Wohnung rechnen Sie eher mit
          Hunderttausenden als mit Zehntausenden.
        </p>
      </Ramecek>

      <H2 id="svj">Was Sie über das Haus und die Eigentümergemeinschaft herausfinden sollten</H2>
      <P>
        Bei einer Einheit in einem Haus kaufen Sie nicht nur die Wohnung, sondern auch einen Anteil an den
        Gemeinschaftsteilen — und damit einen Anteil an dem, was auf das Haus zukommt. Das ist der Teil, den
        Leute beim Kauf für sich selbst abhaken und der sich bei einer Investition rächt.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Stand des Reparaturfonds (fond oprav).</strong> Wie viel drin ist und wie viel jährlich
          eingezahlt wird. Ein leerer Fonds in einem Haus aus den Sechzigerjahren bedeutet, dass jemand zahlen
          wird — und dieser Jemand sind Sie.
        </Polozka>
        <Polozka>
          <strong>Geplante Investitionen.</strong> Die Protokolle der Versammlungen der letzten zwei, drei Jahre.
          Geplanter Austausch des Aufzugs, Dach, Wärmedämmung, Leitungen. Eine Erhöhung des Beitrags zum
          <OdkazHeslo slug="fond-oprav"> Reparaturfonds</OdkazHeslo> geht von Ihrer Rendite ab, auf den Mieter
          können Sie sie nicht umlegen.
        </Polozka>
        <Polozka>
          <strong>Schulden der Eigentümer.</strong> Ein Haus, in dem ein Drittel der Eigentümer nicht zahlt, hat
          kein Geld für Reparaturen, und der Rest zahlt drauf. Fragen Sie direkt beim Vorstand nach.
        </Polozka>
        <Polozka>
          <strong>Kredit der Eigentümergemeinschaft.</strong> Viele Häuser haben für die Sanierung einen Kredit.
          Die Rate ist Teil der Monatszahlung und läuft noch Jahre.
        </Polozka>
        <Polozka>
          <strong>Regeln für die Vermietung.</strong> Die <OdkazHeslo slug="svj">Eigentümergemeinschaft (SVJ)</OdkazHeslo> kann
          Ihnen das Vermieten nicht verbieten, aber die Hausordnung kann die Kurzzeitbeherbergung oder die
          Nutzung von Gemeinschaftsräumen einschränken. Lesen Sie sie.
        </Polozka>
      </Seznam>

      <H2 id="pravni">Rechtliche Prüfung vor der Unterschrift</H2>
      <P>
        Den Auszug aus dem Grundbuch (katastr nemovitostí) laden Sie selbst herunter und lesen ihn
        vollständig — besonders das Eigentumsblatt (list vlastnictví), Teile C und D.
      </P>
      <Tabulka
        hlavicka={['Worauf Sie achten', 'Warum']}
        radky={[
          ['Pfandrecht', 'muss gelöscht oder über die Treuhandverwahrung abgesichert sein'],
          ['Zwangsvollstreckung, Insolvenz', 'der Verkauf kann unwirksam sein'],
          ['Dienstbarkeit', 'lebenslanges Wohnrecht einer fremden Person in der Wohnung'],
          ['Vorkaufsrecht', 'ein Miteigentümer kann Vorrang haben'],
          ['Vermerk über ein eingeleitetes Verfahren', 'es läuft etwas, das noch nicht abgeschlossen ist'],
          ['Übereinstimmung von Fläche und Raumaufteilung', 'was im Inserat steht, muss nicht im Grundbuch stehen'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Überweisen Sie den Kaufpreis nur auf eine <strong>Treuhandverwahrung (úschova)</strong> — beim Anwalt,
          Notar oder bei der Bank. Niemals direkt an den Verkäufer vor der Eintragung ins Grundbuch. Die Gebühr
          für die Verwahrung ist ein Bruchteil des Wohnungspreises und löst genau die Situation, in der zwischen
          Unterschrift und Eintragung etwas schiefgeht.
        </p>
      </Ramecek>

      <H2 id="stav">Technischer Zustand und was sich lohnt</H2>
      <P>
        Bei der Vermietung gilt eine andere Logik als beim eigenen Wohnen: Eine Investition muss über die Miete
        oder eine kürzere Mietersuche zurückkommen. Sonst ist es eine Ausgabe, keine Investition.
      </P>
      <Tabulka
        hlavicka={['Maßnahme', 'Kommt sie zurück?']}
        radky={[
          ['Streichen', 'fast immer — die Wohnung wirkt auf Fotos und bei der Besichtigung ganz anders'],
          ['Reparieren, was nicht funktioniert', 'immer — sonst lösen Sie es bei der ersten Havarie teurer'],
          ['Alte Geräte austauschen', 'meist ja, vor allem durch weniger Reklamationen'],
          ['Neues Bad in einer alten Wohnung', 'manchmal — hebt die Miete und erweitert den Kreis der Interessenten'],
          ['Luxusküche im Plattenbau', 'eher nicht — der Mieter zahlt dafür nicht mehr'],
          ['Fußbodenheizung, Smart Home', 'nein — der Mieter weiß es nicht zu schätzen'],
        ]}
      />
      <P>
        Vergessen Sie die <OdkazClanek slug="povinne-revize">Pflichtrevisionen</OdkazClanek> nicht. Bei einer
        Wohnung mit Gas brauchen Sie gültige Revisionsberichte noch vor dem Einzug des Mieters, und alte
        Leitungen können gleich im ersten Jahr eine unerwartete Ausgabe bedeuten.
      </P>

      <H2 id="vypocet">Rechnen Sie es durch, bevor Sie unterschreiben</H2>
      <P>
        Ein Reservierungsvertrag wird schnell und oft unter Druck unterschrieben. Eine Tabelle vorher erspart
        Ihnen Jahre der Erklärungen, warum es sich nicht rechnet.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Ermitteln Sie die reale Miete</strong>, nicht die aus den Inseraten. Ein Inserat ist ein
          Angebot, kein abgeschlossenes Geschäft. Wie sie bestimmt wird, erläutert
          der Artikel <OdkazClanek slug="vyse-najemneho">über die Höhe der Miete</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Addieren Sie den Anschaffungspreis einschließlich allem</strong> aus dem Kapitel über die Kosten.
        </Polozka>
        <Polozka>
          <strong>Addieren Sie die jährlichen Kosten</strong>: Grundsteuer, Versicherung, Reparaturfonds,
          Revisionen, Rücklage für Reparaturen, und rechnen Sie den Leerstand hinzu.
        </Polozka>
        <Polozka>
          <strong>Berechnen Sie die Nettorendite</strong> und vergleichen Sie sie mit dem, was Ihnen ein
          Sparkonto bringt. Vorgehen und Formeln finden Sie im Artikel
          über die <OdkazClanek slug="vynos-z-pronajmu">Mietrendite</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Berechnen Sie die Steuer.</strong> Tatsächliche Ausgaben gegen Pauschale berechnet der
          <OdkazKalkulacka slug="dan-z-pronajmu"> Rechner für die Steuer auf Mieteinnahmen</OdkazKalkulacka>,
          die Abschreibungen der <OdkazKalkulacka slug="odpisy-nemovitosti">Abschreibungsrechner</OdkazKalkulacka>.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Wohnung 2+kk für 4.200.000 CZK, Miete 16.000 CZK. Vom Kaufpreis ergibt sich eine Bruttorendite von 4,6 %.<br />
          Nach Hinzurechnung von 280.000 CZK Nebenkosten und Ausstattung beträgt der Anschaffungspreis
          4.480.000 CZK, und die Bruttorendite sinkt auf 4,3 %. Nach Abzug von 36.000 CZK jährlichen Kosten,
          einem leeren Monat in drei Jahren und 22.608 CZK Steuer bleiben 128.059 CZK.<br />
          Nettorendite <strong>2,9 %</strong> — es kann sich immer noch lohnen, aber das ist eine andere Zahl
          als die 4,6 %, mit denen Sie angefangen haben.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Sobald Sie die Wohnung gekauft haben, legen Sie sie in Housio an, samt Kaufpreis und
          Renovierungskosten. Das klingt nach einem Detail, aber genau diese Angaben brauchen Sie für die
          Abschreibungen und eines Tages beim Verkauf — und in fünf Jahren finden Sie sie nirgends mehr.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7. Oktober 2026" zdroje={META.zdroje} />
    </>
  )
}
