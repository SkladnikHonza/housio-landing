import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'evidencni-list',
  nadpis: 'Mieterfassungsblatt (evidenční list) in Tschechien: Zweck und Inhalt',
  perex: 'Die einzige Anlage zum Mietvertrag, die Sie ohne Nachtrag ändern können — sofern der Vertrag richtig auf sie verweist. Was hineingehört, wann Sie ein neues ausstellen und welcher Satz im Vertrag darüber entscheidet.',
  tema: 'najemne',
  datum: '2026-10-01',
  minut: 6,
  sekce: [
    { id: 'co', nadpis: 'Was es ist und warum es sich lohnt' },
    { id: 'veta', nadpis: 'Der Vertragssatz, ohne den es nur Papier ist' },
    { id: 'obsah', nadpis: 'Was im Mieterfassungsblatt stehen sollte' },
    { id: 'kdy', nadpis: 'Wann Sie ein neues ausstellen' },
    { id: 'doruceni', nadpis: 'Wie Sie es zustellen' },
  ],
  faq: [
    {
      otazka: 'Ist das Mieterfassungsblatt Pflicht?',
      odpoved: 'Nein. Bei einem Mietverhältnis nach dem Bürgerlichen Gesetzbuch hat es keine gesetzliche Grundlage — es stammt aus der Zeit der regulierten Miete. Es ist eine freiwillige Anlage zum Vertrag, die sich in der Praxis aber bewährt.',
    },
    {
      otazka: 'Kann ich damit die Miete erhöhen?',
      odpoved: 'Das Mieterfassungsblatt hält nur die Höhe fest, die Sie wirksam vereinbart oder durchgesetzt haben. Für Mieterhöhungen gelten eigene Regeln, und allein durch ein neues Blatt erhöhen Sie die Miete nicht.',
    },
    {
      otazka: 'Muss der Mieter es unterschreiben?',
      odpoved: 'Beim ersten Blatt ist die Unterschrift beider Seiten sinnvoll, weil es Teil des Vertrags ist. Bei späteren Änderungen der Vorauszahlungen genügt eine schriftliche Mitteilung mit Begründung, wenn der Vertrag dies zulässt.',
    },
    {
      otazka: 'Was ist der Unterschied zwischen dem Mieterfassungsblatt und der Zahlungsvorschreibung?',
      odpoved: 'Das Mieterfassungsblatt ist ein für die Wohnung vereinbartes Dokument. Die Zahlungsvorschreibung (předpis plateb) ist das, was sich daraus für einen bestimmten Monat ergibt. In Ihren Unterlagen ist es praktisch, beides zu haben — das Blatt als Dokument und die Vorschreibung als Betrag, mit dem Sie die tatsächlichen Zahlungen abgleichen.',
    },
  ],
  zdroje: ['Praxis nach dem Gesetz Nr. 67/2013 Slg. und § 2235 ff. des Bürgerlichen Gesetzbuchs'],
}

export default function EvidencniList() {
  return (
    <>
      <Perex>
        Das Mieterfassungsblatt (evidenční list nájemného) hat heute keine gesetzliche Grundlage mehr —
        es stammt aus der Zeit der regulierten Miete. Trotzdem nutzen es viele Vermieter weiter, und
        das aus gutem Grund: Es ist die einzige Anlage zum Mietvertrag, die Sie ohne Nachtrag ändern können.
      </Perex>

      <Shrnuti>
        <li>Es ist nicht Pflicht, erspart Ihnen aber bei jeder Änderung der Vorauszahlungen einen Vertragsnachtrag.</li>
        <li>Es funktioniert nur, wenn der Vertrag ausdrücklich darauf verweist.</li>
        <li>Die Vorauszahlungen müssen nach Leistungen aufgeschlüsselt sein, nicht als ein Gesamtbetrag.</li>
        <li>Die Miete erhöhen Sie damit nicht — dafür gibt es ein eigenes Verfahren.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">Was es ist und warum es sich lohnt</H2>
      <P>
        Das Mieterfassungsblatt ist eine einseitige Übersicht, in der für eine bestimmte Wohnung die Miete,
        die einzelnen Vorauszahlungen für Nebenleistungen (zálohy na služby) und die Zahl der Personen
        aufgeführt sind, nach denen die Vorauszahlungen berechnet werden. Der Mietvertrag verweist darauf
        und macht es so zu seinem Bestandteil.
      </P>
      <P>
        Der Vorteil ist rein praktisch. Ändert sich der Wasserpreis oder zieht eine weitere Person ein,
        müssen Sie keinen Vertragsnachtrag unterschreiben — Sie stellen ein neues Mieterfassungsblatt mit
        Gültigkeitsdatum aus, schicken es dem Mieter und können belegen, ab wann welche Vorauszahlungen gelten.
      </P>

      <H2 id="veta">Der Vertragssatz, ohne den es nur Papier ist</H2>
      <Ramecek druh="vzor">
        <p>
          „Die Höhe der Miete und der Vorauszahlungen für Nebenleistungen ist im Mieterfassungsblatt
          angegeben, das eine Anlage zu diesem Vertrag bildet. Der Vermieter ist berechtigt, die Höhe der
          Vorauszahlungen für Nebenleistungen bei einer Änderung des Preises der Leistung, des
          Verbrauchsumfangs oder der Zahl der die Wohnung nutzenden Personen zu ändern; die neue Höhe teilt
          er dem Mieter schriftlich unter Angabe des Grundes mit, und zwar mindestens einen Kalendermonat
          vor ihrem Inkrafttreten.“
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Ohne einen solchen Satz ist ein neues Mieterfassungsblatt nur Papier, und Sie müssen die
          Vorauszahlungen per Nachtrag ändern, den der Mieter unterschreibt. Weigert er sich, gelten die
          ursprünglichen Vorauszahlungen weiter.
        </p>
      </Ramecek>

      <H2 id="obsah">Was im Mieterfassungsblatt stehen sollte</H2>
      <Tabulka
        hlavicka={['Angabe', 'Warum sie dort steht']}
        radky={[
          ['Bezeichnung der Wohnung', 'Adresse, Einheitsnummer, Wohnfläche — für die Umlage nach Fläche'],
          ['Mieter und Personenzahl', 'Nach der Personenzahl werden Wasser und Abfall umgelegt'],
          ['Miete gesondert', 'Getrennt von den Vorauszahlungen, wegen Steuern und Abrechnung'],
          ['Vorauszahlungen nach einzelnen Leistungen', 'Mit einem Gesamtbetrag lässt sich nicht abrechnen'],
          ['Monatliche Gesamtzahlung', 'Was der Mieter überweisen soll'],
          ['Gültigkeitsdatum', 'Ab wann die neuen Beträge gelten'],
        ]}
      />
      <Ramecek druh="priklad">
        <p><strong>Mieterfassungsblatt zum 1. Januar 2026 — Wohnung 2+kk (zwei Zimmer mit Kochnische), Opavská 3, Krnov, 2 Personen, 54 m²</strong></p>
        <p>
          Miete 20.000 · Heizung 1.800 · Warmwasser 800 · Kaltwasser 600 · Strom für
          Gemeinschaftsflächen 150 · Abfall 200 · Aufzug und Reinigung 450
        </p>
        <p>
          Insgesamt monatlich <strong>24.000 CZK</strong>, fällig zum 15. des Monats.
          Die Vorauszahlungen entsprechen der Abrechnung für 2025 zuzüglich 8 %.
        </p>
      </Ramecek>
      <P>
        Aufgeschlüsselte Vorauszahlungen sind wichtiger, als es scheint. Steht im Blatt nur „Vorauszahlungen
        4.000 CZK“, haben Sie bei der <OdkazClanek slug="vyuctovani-sluzeb">Nebenkostenabrechnung</OdkazClanek> keine
        Grundlage, und der Mieter darf zu Recht fragen, wie viel davon auf die Heizung entfiel.
      </P>

      <H2 id="kdy">Wann Sie ein neues ausstellen</H2>
      <Seznam>
        <Polozka>nach der Jahresabrechnung, wenn die Vorauszahlungen offensichtlich nicht reichen oder unnötig hoch sind,</Polozka>
        <Polozka>wenn sich die Zahl der Personen in der Wohnung ändert,</Polozka>
        <Polozka>wenn sich der Preis des Versorgers ändert oder die Eigentümergemeinschaft (SVJ) ihre Vorauszahlungen anpasst,</Polozka>
        <Polozka>wenn sich die Miete ändert — aber Vorsicht: <OdkazClanek slug="zvyseni-najmu">Für Erhöhungen gelten eigene Regeln</OdkazClanek>, das Mieterfassungsblatt hält sie nur fest.</Polozka>
      </Seznam>

      <H2 id="doruceni">Wie Sie es zustellen</H2>
      <P>
        Schriftlich und so, dass Sie die Zustellung belegen können — per Einschreiben, über die
        Datenbox (datová schránka) oder gegen Unterschrift auf dem zweiten Exemplar. Geben Sie dem Mieter
        angemessen Zeit, typischerweise ab Beginn des Folgemonats, nicht rückwirkend. Und nennen Sie immer
        den Grund der Änderung; „weil“ ist kein Grund, „laut Abrechnung für 2025 ergab sich eine
        Nachzahlung von 7.600 CZK“ schon.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio erfassen Sie die Miete und die einzelnen Vorauszahlungen bei der Immobilie als
          Mietvorlage. Daraus wird die Vorschreibung für jeden Monat gebildet, sodass Mieterfassungsblatt
          und Abrechnung auf denselben Zahlen beruhen wie die monatlichen Zahlungen. Ändern Sie die
          Vorauszahlungen, gelten die neuen ab dem Datum, das Sie eingeben — ältere Monate bleiben so,
          wie sie tatsächlich waren.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1. Oktober 2026" zdroje={META.zdroje} />
    </>
  )
}
