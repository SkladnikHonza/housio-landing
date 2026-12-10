import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'predavaci-protokol',
  nadpis: 'Übergabeprotokoll für die Wohnung in Tschechien: was hineingehört',
  perex: 'Ein freiwilliges Papier, das Streitigkeiten um die Kaution entscheidet. Was Sie festhalten, wie Sie fotografieren, warum Zählerstände wichtiger sind als die Beschreibung der Wände und wie das Protokoll bei der Rückgabe der Wohnung aussieht.',
  tema: 'smlouva',
  datum: '2026-10-01',
  minut: 7,
  sekce: [
    { id: 'proc', nadpis: 'Warum, wenn es nicht Pflicht ist' },
    { id: 'co', nadpis: 'Was ins Protokoll gehört' },
    { id: 'meridla', nadpis: 'Zähler: die wichtigste Zeile im Protokoll' },
    { id: 'fotky', nadpis: 'Wie Sie fotografieren, damit es etwas nützt' },
    { id: 'konec', nadpis: 'Das Protokoll bei der Rückgabe der Wohnung' },
    { id: 'chyby', nadpis: 'Was Sie vermeiden sollten' },
  ],
  faq: [
    {
      otazka: 'Ist das Übergabeprotokoll Pflicht?',
      odpoved: 'Nein, das Gesetz verlangt es nicht. In der Praxis entscheidet es aber Streitigkeiten um die Kaution und die Abrechnung — ohne es können Sie nicht belegen, in welchem Zustand die Wohnung zu Beginn war und welche Zählerstände galten.',
    },
    {
      otazka: 'Was, wenn der Mieter das Protokoll nicht unterschreiben will?',
      odpoved: 'Ohne Unterschrift hat das Protokoll weniger Gewicht, aber nicht null — fertigen Sie eine datierte Fotodokumentation an und laden Sie einen Zeugen ein. Die Verweigerung der Unterschrift ist für sich schon ein Signal, dass Sie das Mietverhältnis nicht eingehen müssen.',
    },
    {
      otazka: 'Muss das Protokoll Teil des Vertrags sein?',
      odpoved: 'Nein, aber es ist praktisch. Als Anlage zum Vertrag ist klar, worauf es sich bezieht, und der Mieter unterschreibt es zusammen mit dem Vertrag.',
    },
    {
      otazka: 'Wie lange sollte ich Protokoll und Fotos aufbewahren?',
      odpoved: 'Mindestens bis zur Abrechnung der Kaution und der Nebenkosten nach Ende des Mietverhältnisses, besser länger. Streit um Schäden kann auch mit Verzögerung aufkommen, und ein digitales Archiv kostet nichts.',
    },
  ],
  zdroje: ['Praxis nach § 2235 ff. des Bürgerlichen Gesetzbuchs'],
}

export default function PredavaciProtokol() {
  return (
    <>
      <Perex>
        Das Übergabeprotokoll (předávací protokol) ist ein freiwilliges Papier, das die meisten Streitigkeiten
        um die Kaution entscheidet. Wenn Sie es haben, brauchen Sie es fast nie — weil es nichts zu streiten
        gibt. Wenn Sie es nicht haben, zahlen Sie.
      </Perex>

      <Shrnuti>
        <li>Ohne Protokoll können Sie nicht belegen, dass ein Schaden während der Mietzeit entstand, und nichts von der Kaution einbehalten.</li>
        <li>Zählerstände sind wichtiger als die Beschreibung der Wände — ohne sie ist die erste Abrechnung eine Schätzung.</li>
        <li>Fotografieren Sie mit Datum, Gesamtansicht und Detail, und legen Sie die Fotos dem Protokoll bei.</li>
        <li>Erstellen Sie dasselbe Protokoll auch bei der Rückgabe der Wohnung.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="proc">Warum, wenn es nicht Pflicht ist</H2>
      <P>
        Am Ende des Mietverhältnisses stellen sich zwei Fragen: Wie viel Wasser und Wärme hat der Mieter
        verbraucht, und was hat er in der Wohnung beschädigt? Beide beantwortet das Protokoll vom ersten
        Tag. Ohne es steht Aussage gegen Aussage — und weil die Beweislast trägt, wer etwas von der
        Kaution (jistota) einbehalten will, verlieren Sie.
      </P>
      <P>
        Es sind fünfzehn Minuten Arbeit bei der Übergabe. Keine Formalität für Juristen, sondern ein
        Beleg, nach dem Geld berechnet wird.
      </P>

      <H2 id="co">Was ins Protokoll gehört</H2>
      <Seznam>
        <Polozka><strong>Datum und Uhrzeit der Übergabe</strong> und wer anwesend war.</Polozka>
        <Polozka><strong>Bezeichnung der Wohnung</strong> und des Vertrags, auf den sich das Protokoll bezieht.</Polozka>
        <Polozka><strong>Stände aller Zähler</strong> einschließlich Seriennummern.</Polozka>
        <Polozka><strong>Anzahl der übergebenen Schlüssel</strong> für Wohnung, Haus, Briefkasten, Keller und eventuelle Chips.</Polozka>
        <Polozka><strong>Inventarliste</strong> — Geräte samt Typ, Möbel, Beleuchtung.</Polozka>
        <Polozka><strong>Zustand der Räume</strong> kurz und konkret, einschließlich bereits bestehender Mängel.</Polozka>
        <Polozka><strong>Allgemeiner Zustand</strong> — wann zuletzt gestrichen wurde, Zustand der Böden.</Polozka>
        <Polozka><strong>Unterschriften beider Seiten</strong> und ein Vermerk, dass die Fotos eine Anlage bilden.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Bestehende Mängel gehören ebenfalls ins Protokoll. Wenn Sie „Riss in der Fliese im Bad“ notieren,
          schützen Sie sich selbst und den Mieter — und am Ende des Mietverhältnisses streiten Sie nicht darum.
        </p>
      </Ramecek>

      <H2 id="meridla">Zähler: die wichtigste Zeile im Protokoll</H2>
      <Tabulka
        hlavicka={['Zähler', 'Was notieren', 'Warum']}
        radky={[
          ['Kaltwasser', 'Stand in m³ + Seriennummer', 'Umlage von Wasser und Abwasser'],
          ['Warmwasser', 'Stand in m³ + Seriennummer', 'Warmwasser wird gesondert umgelegt'],
          ['Strom', 'Stand + Zählernummer + EAN', 'Ummeldung der Abnahmestelle'],
          ['Gas', 'Stand + Zählernummer + EIC', 'Ummeldung der Abnahmestelle'],
          ['Wärme / Heizkostenverteiler', 'Stand an den Verteilern', 'anteilige Aufteilung der Heizkosten'],
        ]}
      />
      <P>
        Läuft die Abnahmestelle direkt auf den Mieter, erledigen Sie die Ummeldung beim Versorger am selben
        Tag wie die Übergabe — sonst bekommen Sie eine Rechnung für Energie, die jemand anderes verbraucht hat.
      </P>

      <H2 id="fotky">Wie Sie fotografieren, damit es etwas nützt</H2>
      <Seznam>
        <Polozka><strong>Jeden Raum aus der Ecke</strong>, damit das Ganze zu sehen ist.</Polozka>
        <Polozka><strong>Ein Detail jedes notierten Mangels</strong> — und ein Foto mit Abstand, damit klar ist, wo er ist.</Polozka>
        <Polozka><strong>Zähleranzeigen</strong> so, dass Werte und Seriennummer lesbar sind.</Polozka>
        <Polozka><strong>Geräte samt Typenschildern.</strong></Polozka>
        <Polozka><strong>Nicht filtern, nicht bearbeiten</strong> — Originale mit Aufnahmedatum.</Polozka>
      </Seznam>
      <P>
        Speichern Sie die Fotos dort, wo Sie sie auch in drei Jahren finden. Ein Handy geht verloren, eine
        E-Mail wird gelöscht.
      </P>

      <H2 id="konec">Das Protokoll bei der Rückgabe der Wohnung</H2>
      <P>
        Dasselbe Vorgehen, nur umgekehrt. Übernehmen Sie die Wohnung persönlich und mit Protokoll, notieren
        Sie Zählerstände und Zustand der Wohnung, nehmen Sie alle Schlüssel zurück und ergänzen Sie, was zu
        reparieren oder nachzuberechnen ist.
      </P>
      <Seznam cislovany>
        <Polozka>Gehen Sie die Wohnung anhand des Einzugsprotokolls Punkt für Punkt durch.</Polozka>
        <Polozka>Fotografieren Sie dieselben Stellen wie zu Beginn.</Polozka>
        <Polozka>Notieren Sie die Endstände der Zähler und melden Sie sie den Versorgern.</Polozka>
        <Polozka>Schreiben Sie auf, was über die übliche Abnutzung hinausgeht, und lassen Sie es den Mieter unterschreiben.</Polozka>
        <Polozka>Halten Sie im Protokoll fest, wann und wie Sie die <OdkazClanek slug="jistota-kauce">Kaution</OdkazClanek> abrechnen.</Polozka>
      </Seznam>

      <H2 id="chyby">Was Sie vermeiden sollten</H2>
      <Seznam>
        <Polozka><strong>Allgemeine Formulierungen.</strong> „Die Wohnung ist in gutem Zustand“ beweist nichts.</Polozka>
        <Polozka><strong>Fehlende Seriennummern der Zähler.</strong> Ohne sie erkennt man nicht, dass ein Zähler getauscht wurde.</Polozka>
        <Polozka><strong>Protokoll ohne Unterschriften.</strong> Ein nicht unterschriebenes Papier hat vor Gericht nur halbes Gewicht.</Polozka>
        <Polozka><strong>Fotos ohne Datum.</strong> Man kann immer einwenden, sie seien erst später entstanden.</Polozka>
        <Polozka><strong>Nur ein Exemplar.</strong> Beide unterschreiben, beide nehmen eines mit.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Protokoll und Fotos laden Sie in Housio direkt zur jeweiligen Immobilie hoch, sodass Sie sie nicht
          in einer E-Mail von vorletztem Jahr suchen müssen. Zählerstände werden als Ablesungen erfasst, aus
          denen dann die <OdkazClanek slug="vyuctovani-sluzeb">Nebenkostenabrechnung</OdkazClanek> berechnet
          wird — und alles kommt in einem Export heraus, wenn Sie etwas belegen müssen.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1. Oktober 2026" zdroje={META.zdroje} />
    </>
  )
}
