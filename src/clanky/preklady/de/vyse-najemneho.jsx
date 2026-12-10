import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vyse-najemneho',
  nadpis: 'Miethöhe in Tschechien festlegen: weder Leerstand noch zu wenig Ertrag',
  perex: 'Wo Sie herausfinden, was in der Umgebung gezahlt wird, wie Sie von Angebotspreisen zu realen Preisen kommen, was ein Monat Leerstand mit dem Ertrag macht und warum sich die höchste Miete nicht unbedingt lohnt.',
  tema: 'najemne',
  datum: '2026-10-05',
  minut: 8,
  sekce: [
    { id: 'zdroje', nadpis: 'Wo Sie herausfinden, was in der Umgebung gezahlt wird' },
    { id: 'srovnani', nadpis: 'Wie Sie sinnvoll vergleichen' },
    { id: 'vynos', nadpis: 'Rechnen Sie den Ertrag, nicht nur die Miete' },
    { id: 'prazdno', nadpis: 'Ein Monat Leerstand kostet mehr, als Sie denken' },
    { id: 'rozhodnuti', nadpis: 'Wie viel sollten Sie also verlangen' },
  ],
  faq: [
    {
      otazka: 'Wo erfahre ich die ortsübliche Miete in meiner Gegend?',
      odpoved: 'Am nächsten an der Realität sind aktuelle Inserate vergleichbarer Wohnungen im selben Viertel, idealerweise ergänzt um die Preise, zu denen die Wohnungen tatsächlich vermietet wurden. Öffentliche Mietpreiskarten geben einen groben Rahmen, berücksichtigen aber weder Zustand der Wohnung noch Stockwerk.',
    },
    {
      otazka: 'Soll ich die Nebenkostenvorauszahlungen in die Miete einrechnen?',
      odpoved: 'Nein. Miete und Vorauszahlungen stehen im Vertrag getrennt, und auch im Inserat ist es besser, beides gesondert anzugeben. Interessenten rechnen ohnehin mit dem Gesamtbetrag, aber Sie brauchen die Posten getrennt, wegen der Abrechnung und der Steuern.',
    },
    {
      otazka: 'Was ist Brutto- und Nettorendite?',
      odpoved: 'Die Bruttorendite ist die Jahresmiete geteilt durch den Preis der Immobilie. Die Nettorendite berücksichtigt auch die Kosten — Rücklage, Versicherung, Steuer, Reparaturen und Monate ohne Mieter. Genau dieser Unterschied entscheidet, ob sich die Investition lohnt.',
    },
    {
      otazka: 'Lohnt es sich, einem zuverlässigen Mieter eine niedrigere Miete zu geben?',
      odpoved: 'Oft ja. Ein Monat Leerstand kostet rund acht Prozent des Jahresertrags, ein Mieterwechsel bringt zusätzlich Reinigung, Inserat und Zeit. Ein stabiler Mieter ein paar Prozent günstiger ist oft vorteilhafter als der höchstmögliche Betrag.',
    },
    {
      otazka: 'Kann ich die Miete schon nach einem Jahr erhöhen?',
      odpoved: 'Auf gesetzlichem Weg frühestens ein Jahr nach der letzten Erhöhung und höchstens um 20 % in den letzten drei Jahren. Mit einer Inflationsklausel im Vertrag gilt, was darin steht.',
    },
  ],
  zdroje: ['§ 2249 des Bürgerlichen Gesetzbuchs', 'Regierungsverordnung Nr. 453/2013 Slg.'],
}

export default function VyseNajemneho() {
  return (
    <>
      <Perex>
        Eine zu niedrige Miete merkt man sofort, eine zu hohe erst nach zwei Monaten Leerstand. Diese Anleitung
        zeigt, wie Sie zu einer Zahl kommen, die standhält — und wie Sie erkennen, dass sich ein höherer Betrag
        nicht lohnt, selbst wenn ihn jemand bietet.
      </Perex>

      <Shrnuti>
        <li>Vergleichen Sie mit tatsächlich abgeschlossenen Mietverträgen, nicht nur mit Angebotspreisen.</li>
        <li>Halten Sie Miete und Nebenkostenvorauszahlungen schon im Inserat getrennt.</li>
        <li>Rechnen Sie mit dem Nettoertrag nach Kosten, nicht nur mit der Miete.</li>
        <li>Ein Monat Leerstand frisst rund acht Prozent des Jahresertrags.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="zdroje">Wo Sie herausfinden, was in der Umgebung gezahlt wird</H2>
      <Seznam>
        <Polozka>
          <strong>Aktuelle Inserate vergleichbarer Wohnungen</strong> im selben Viertel. Die genaueste Quelle,
          aber Vorsicht: Das sind Angebotspreise, keine abgeschlossenen.
        </Polozka>
        <Polozka>
          <strong>Inserate, die verschwunden sind.</strong> Wenn Sie eine Wohnung beobachten und sie nach einer
          Woche weg ist, war der Preis gut gewählt. Hängt sie einen Monat und sinkt nach und nach, sehen Sie die
          Obergrenze des Marktes.
        </Polozka>
        <Polozka>
          <strong>Öffentliche Mietpreiskarten.</strong> Sie geben einen groben Rahmen für die Lage, berücksichtigen
          aber weder Stockwerk noch Zustand der Wohnung oder Aussicht.
        </Polozka>
        <Polozka>
          <strong>Hausverwaltung oder Nachbarn,</strong> die ebenfalls vermieten. Der schnellste Weg, die real
          gezahlten Beträge in einem bestimmten Haus zu erfahren.
        </Polozka>
      </Seznam>
      <P>
        Wenn Sie die Miete <OdkazClanek slug="zvyseni-najmu">auf gesetzlichem Weg erhöhen</OdkazClanek>, müssen Sie
        zusätzlich die <OdkazHeslo slug="srovnatelne-najemne">Vergleichsmiete</OdkazHeslo> (srovnatelné nájemné)
        belegen. Drei ausgedruckte Angebote vergleichbarer Wohnungen sind in der Praxis eine ausreichende Grundlage.
      </P>

      <H2 id="srovnani">Wie Sie sinnvoll vergleichen</H2>
      <P>
        Zwei 2+kk-Wohnungen (zwei Zimmer mit Kochnische) in derselben Straße können sich um ein Fünftel der Miete
        unterscheiden. Achten Sie beim Vergleich auf diese Punkte:
      </P>
      <Tabulka
        hlavicka={['Was vergleichen', 'Warum es wichtig ist']}
        radky={[
          ['Grundriss und Fläche', 'Der Quadratmeterpreis sinkt mit der Größe — ein Einzimmerapartment bringt pro Quadratmeter am meisten'],
          ['Stockwerk und Aufzug', 'Der vierte Stock ohne Aufzug drückt die Miete um bis zu zehn Prozent'],
          ['Zustand und Ausstattung', 'Eine möblierte, renovierte Wohnung ist eine andere Kategorie als eine unmöblierte'],
          ['Energiebedarf', 'Hohe Vorauszahlungen drücken die Miete, weil Interessenten mit dem Gesamtbetrag rechnen'],
          ['Parkplatz und Keller', 'Im Zentrum ist ein Stellplatz oft ein eigener Posten'],
          ['Erreichbarkeit', 'Fünf Minuten zur U-Bahn oder Haltestelle zählen bei der Miete mehr als beim Verkauf'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Interessenten entscheiden nicht nach der Miete, sondern nach dem <strong>Gesamtbetrag pro Monat</strong>.
          Eine Wohnung mit 18.000 CZK Miete und 5.500 CZK Vorauszahlungen ist für sie teurer als eine Wohnung für
          20.000 CZK mit 3.000 CZK Vorauszahlungen. Deshalb ist es sinnvoll, die Vorauszahlungen realistisch
          festzulegen, nicht „sicherheitshalber“ hoch.
        </p>
      </Ramecek>

      <H2 id="vynos">Rechnen Sie den Ertrag, nicht nur die Miete</H2>
      <P>
        Die Bruttorendite ist einfach: Jahresmiete geteilt durch den Preis der Immobilie. Die Nettorendite ist
        die, nach der man entscheiden kann.
      </P>
      <Ramecek druh="priklad">
        <p>
          Wohnung für 4.100.000 CZK, Miete 20.000 CZK monatlich, also 240.000 CZK jährlich.
          <strong> Bruttorendite 5,9 %.</strong>
        </p>
        <p>
          Jährliche Kosten: Rücklage und Verwaltung 24.000, Versicherung 4.000, Grundsteuer 1.500, Reparaturen
          und Instandhaltung im Schnitt 15.000, ein Monat ohne Mieter 20.000. Insgesamt 64.500 CZK.
        </p>
        <p>
          Nettoeinnahmen 175.500 CZK, <strong>Nettorendite 4,3 %</strong> — und das noch vor Steuern.
        </p>
      </Ramecek>
      <P>
        Abschreibung, Zinsen und weitere Posten, die die Steuerbemessungsgrundlage senken, berechnen Sie
        in der <OdkazClanek slug="dane-z-pronajmu">Steuerberechnung für Mieteinkünfte</OdkazClanek>.
      </P>

      <H2 id="prazdno">Ein Monat Leerstand kostet mehr, als Sie denken</H2>
      <P>
        Eine leere Wohnung bedeutet nicht nur fehlende Miete. Dazu kommen Reinigung, Fotos, Inserat,
        Besichtigungen und die Zeit für die Auswahl — und die Hauskosten laufen weiter.
      </P>
      <Tabulka
        hlavicka={['Miete', 'Was ein Monat Leerstand kostet', 'Anteil an der Jahresmiete']}
        radky={[
          ['15.000 CZK', '15.000 CZK + Hauskosten', 'über 8 %'],
          ['20.000 CZK', '20.000 CZK + Hauskosten', 'über 8 %'],
          ['28.000 CZK', '28.000 CZK + Hauskosten', 'über 8 %'],
        ]}
      />
      <P>
        Acht Prozent sind ungefähr das, was Sie bei einer Wohnung für 20.000 CZK durch eine Mieterhöhung um
        1.600 CZK monatlich gewinnen würden. Anders gesagt: Steht die Wohnung wegen des höheren Preises einen
        Monat länger leer, ist die ganze Erhöhung für dieses Jahr dahin.
      </P>

      <H2 id="rozhodnuti">Wie viel sollten Sie also verlangen</H2>
      <Seznam cislovany>
        <Polozka><strong>Suchen Sie fünf vergleichbare Wohnungen</strong> und ordnen Sie sie nach dem monatlichen Gesamtbetrag.</Polozka>
        <Polozka><strong>Ordnen Sie Ihre Wohnung</strong> nach Zustand, Stockwerk und Erreichbarkeit dazwischen ein — ehrlich, nicht danach, wie viel Sie hineingesteckt haben.</Polozka>
        <Polozka><strong>Setzen Sie den Preis beim Median an</strong>, wenn Sie schnell vermieten wollen, oder im oberen Drittel, wenn Sie Zeit haben.</Polozka>
        <Polozka><strong>Geben Sie dem zwei Wochen.</strong> Kommt keine einzige Besichtigung, liegt der Preis neben dem Markt — und nach zwei Wochen zu senken ist billiger, als zwei Monate zu warten.</Polozka>
        <Polozka><strong>Nehmen Sie eine <OdkazHeslo slug="inflacni-dolozka">Inflationsklausel</OdkazHeslo> in den Vertrag auf</strong>, damit der Preis ohne Verhandlungen mit dem Markt Schritt hält.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio zeigt bei jeder Immobilie eine Jahresübersicht über Erträge und Kosten, sodass Sie die
          Nettorendite nicht aus Kontoauszügen zusammensetzen müssen. Wenn Sie auch Ausgaben und leere Monate
          eintragen, haben Sie nach einem Jahr eine Grundlage, nach der Sie besser entscheiden als nach Gefühl.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5. Oktober 2026" zdroje={META.zdroje} />
    </>
  )
}
