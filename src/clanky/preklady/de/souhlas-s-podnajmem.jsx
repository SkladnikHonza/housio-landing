import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'souhlas-s-podnajmem',
  nadpis: 'Zustimmung zur Untervermietung in Tschechien: Ein Monat Schweigen gilt als Ja',
  perex: 'Der Mieter hat schriftlich um Zustimmung zur Untervermietung gebeten, und Sie haben es auf später verschoben. Nach einem Monat gilt die Zustimmung als erteilt, auch wenn Sie nichts unterschrieben haben. Wie die Frist funktioniert, wann sie nicht läuft und was Sie schreiben, wenn Sie zustimmen wollen — aber mit Bedingungen.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 7,
  sekce: [
    { id: 'lhuta', nadpis: 'Ein Monat Schweigen bedeutet Zustimmung' },
    { id: 'kdy-nebezi', nadpis: 'Wann die Frist nicht läuft' },
    { id: 'odmitnout', nadpis: 'Wie Sie die Zustimmung verweigern' },
    { id: 'podminky', nadpis: 'Zustimmung mit Bedingungen' },
    { id: 'co-dal', nadpis: 'Worauf Sie bei der Untermiete achten sollten' },
  ],
  faq: [
    {
      otazka: 'Gilt die Zustimmung wirklich als erteilt, wenn ich auf die Anfrage nicht antworte?',
      odpoved: 'Ja. Nach § 2275 Abs. 2 des Bürgerlichen Gesetzbuchs gilt die Zustimmung als erteilt, wenn sich der Vermieter zu einer schriftlichen Anfrage nicht innerhalb eines Monats äußert. Eine Ausnahme besteht, wenn im Mietvertrag ein Untervermietungsverbot vereinbart wurde.',
    },
    {
      otazka: 'Muss die Anfrage um Zustimmung schriftlich sein?',
      odpoved: 'Ja, das Gesetz verlangt die Schriftform für die Anfrage und für die Zustimmung. Eine mündliche Anfrage setzt die Monatsfrist also nicht in Gang — sich darauf zu verlassen ist aber riskant, weil eine E-Mail meist als schriftliche Form gilt.',
    },
    {
      otazka: 'Kann ich die Untervermietung im Vertrag komplett verbieten?',
      odpoved: 'Ein Untervermietungsverbot lässt sich vereinbaren und bewirkt, dass die Regel über die stillschweigend erteilte Zustimmung nicht greift. Es gilt aber nicht für die Untervermietung eines Teils der Wohnung, in der der Mieter selbst dauerhaft wohnt — dieses Recht gibt ihm das Gesetz direkt.',
    },
    {
      otazka: 'Ab wann wird der Monat gerechnet?',
      odpoved: 'Ab Zugang der Anfrage, nicht ab ihrer Absendung. Schickt Ihnen der Mieter die Anfrage per E-Mail, läuft die Frist ab dem Moment, in dem sie in Ihren Bereich gelangt ist — praktisch also ab Eingang im Postfach, nicht ab dem Lesen.',
    },
    {
      otazka: 'Was, wenn ich zustimme und der Untermieter die Wohnung beschädigt?',
      odpoved: 'Ihnen haftet der Mieter, nicht der Untermieter. Mit dem Untermieter haben Sie kein Vertragsverhältnis, also klären Sie den Schaden mit dem Mieter und können ihn aus der Kaution geltend machen. Das gilt unabhängig davon, ob Sie zugestimmt haben oder nicht.',
    },
  ],
  zdroje: ['§ 2274 bis § 2278 des Bürgerlichen Gesetzbuchs'],
}

export default function SouhlasSPodnajmem() {
  return (
    <>
      <Perex>
        Die meisten Vermieter wissen nicht, dass sie auf eine Anfrage zur Untervermietung (podnájem) antworten
        müssen. Das Gesetz antwortet für sie — und zwar mit Ja.
      </Perex>

      <Shrnuti>
        <li>Anfrage und Zustimmung müssen schriftlich sein.</li>
        <li>Antworten Sie nicht innerhalb eines Monats, gilt die Zustimmung als erteilt.</li>
        <li>Ein vereinbartes Untervermietungsverbot setzt diese Regel außer Kraft.</li>
        <li>Für die Untervermietung eines Teils der Wohnung, in der der Mieter wohnt, ist gar keine Zustimmung nötig.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="lhuta">Ein Monat Schweigen bedeutet Zustimmung</H2>
      <P>
        <Zakon>§ 2275</Zakon> Abs. 2 ist kurz und hat für Vermieter eine unangenehme Folge: Die Anfrage um
        Zustimmung und die Zustimmung selbst bedürfen der Schriftform, und äußert sich der Vermieter nicht
        innerhalb eines Monats zur Anfrage, <strong>gilt die Zustimmung als erteilt</strong>.
      </P>
      <P>
        Sie haben also nicht das Recht zu schweigen. Schweigen ist in diesem Fall Zustimmung.
      </P>
      <Ramecek druh="priklad">
        <p>
          Am 3. März kommt eine E-Mail: „Ich bin für die Arbeit nach Brünn gezogen und würde die Wohnung bis
          zum Ende des Mietverhältnisses gern an einen Kollegen untervermieten. Ich bitte um Zustimmung.“ Sie
          antworten nicht, weil Sie es sich überlegen wollen, und vergessen es dann.<br />
          Am 4. April gilt die Zustimmung als erteilt. Der Mieter darf die Wohnung untervermieten, und Sie
          können nichts dagegen tun — eine Untervermietung ohne Zustimmung können Sie ihm nicht mehr vorwerfen.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Die Frist läuft ab <strong>Zugang</strong> der Anfrage, nicht ab Ihrem Lesen. Eine E-Mail, die in
          einem Postfach eingeht, in das Sie alle vierzehn Tage schauen, setzt die Frist genauso in Gang.
        </p>
      </Ramecek>

      <H2 id="kdy-nebezi">Wann die Frist nicht läuft</H2>
      <Tabulka
        hlavicka={['Situation', 'Läuft die Monatsfrist?']}
        radky={[
          ['Anfrage zur Untervermietung der ganzen Wohnung, kein Verbot im Vertrag', 'ja — Schweigen = Zustimmung'],
          ['Im Vertrag ist ein Untervermietungsverbot vereinbart', 'nein — Schweigen begründet keine Zustimmung'],
          ['Untervermietung eines Teils der Wohnung, der Mieter wohnt dort', 'Zustimmung ist gar nicht erforderlich'],
          ['Mündliche Anfrage', 'das Gesetz verlangt die Schriftform'],
        ]}
      />
      <P>
        Wegen der zweiten Zeile lohnt sich ein Untervermietungsverbot im Vertrag — auch wenn Sie wissen, dass
        Sie wahrscheinlich zustimmen werden. Es geht nicht darum, die Untermiete unmöglich zu machen, sondern
        darum, dass Ihre Äußerung darüber entscheidet und nicht der Kalender.
      </P>
      <P>
        Die dritte Zeile erinnert daran, was ein Verbot nie abdeckt: Die Untervermietung eines Teils der
        Wohnung, in der der Mieter selbst dauerhaft wohnt, erlaubt ihm direkt <Zakon>§ 2274</Zakon>. Die
        Unterschiede zwischen beiden Situationen erklärt der <OdkazClanek slug="podnajem">Artikel zur Untermiete</OdkazClanek>.
      </P>

      <H2 id="odmitnout">Wie Sie die Zustimmung verweigern</H2>
      <P>
        Das Gesetz verlangt nicht, dass Sie die Ablehnung begründen. Es genügt, sich fristgerecht zu äußern,
        und zwar schriftlich. Praktisch lohnt sich eine Begründung aber — sie verringert die Wahrscheinlichkeit,
        dass der Mieter es trotzdem tut.
      </P>
      <Ramecek druh="vzor">
        <p>
          „Zu Ihrer Anfrage vom 3. März 2026 um Zustimmung zur Überlassung der Wohnung zur Untermiete teile ich
          mit, dass ich die Zustimmung nicht erteile. Der Mietvertrag wurde mit Rücksicht auf Ihre Person
          geschlossen und sieht eine Überlassung der Wohnung an Dritte nicht vor. Ich weise darauf hin, dass die
          Überlassung der Wohnung zur Untermiete ohne Zustimmung des Vermieters nach § 2276 des Bürgerlichen
          Gesetzbuchs eine grobe Pflichtverletzung des Mieters darstellt.“
        </p>
      </Ramecek>
      <P>
        Schicken Sie es so ab, dass Sie den Zugang belegen können. Bei einer E-Mail speichern Sie die gesendete
        Nachricht, einen Brief schicken Sie per Einschreiben.
      </P>

      <H2 id="podminky">Zustimmung mit Bedingungen</H2>
      <P>
        Zwischen „Ja“ und „Nein“ gibt es eine dritte Möglichkeit, die kaum jemand nutzt: die Zustimmung für
        eine bestimmte Person und zu bestimmten Bedingungen. Das ist meist vernünftiger als eine Ablehnung —
        ein Mieter, der ausgezogen ist, wird die Wohnung so oder so irgendwie nutzen.
      </P>
      <Ramecek druh="vzor">
        <p>
          „Ich erteile die Zustimmung zur Überlassung der Wohnung zur Untermiete an Herrn Jan Novák, geb. …,
          und zwar bis zum Ende des Mietverhältnisses. Die Zustimmung gilt ausschließlich für die genannte
          Person; die Untervermietung an eine andere Person bedarf einer neuen Zustimmung. Der Mieter bleibt dem
          Vermieter für die Erfüllung aller Pflichten aus dem Mietvertrag verantwortlich, einschließlich der
          Zahlung der Miete und des Schadensersatzes. Der Mieter legt dem Vermieter innerhalb von 14 Tagen nach
          Abschluss eine Kopie des Untermietvertrags vor.“
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>Eine bestimmte Person.</strong> Eine allgemeine Zustimmung „zur Untermiete“ nimmt Ihnen die
          Kontrolle darüber, wer in der Wohnung ein- und auszieht.
        </Polozka>
        <Polozka>
          <strong>Begrenzung auf die Dauer des Mietverhältnisses.</strong> Die Untermiete endet
          nach <Zakon>§ 2277</Zakon> ohnehin mit dem Mietverhältnis, aber schriftlich ist es klarer — besonders
          für den Untermieter, der den Vertrag sieht.
        </Polozka>
        <Polozka>
          <strong>Vorlage des Untermietvertrags.</strong> Sie wissen dann, zu welchem Preis in Ihrer Wohnung
          gewohnt wird und wer dort ist.
        </Polozka>
      </Seznam>

      <H2 id="co-dal">Worauf Sie bei der Untermiete achten sollten</H2>
      <Seznam>
        <Polozka>
          <strong>Nebenkostenvorauszahlungen.</strong> Ändert sich die Personenzahl, passen sie nicht mehr.
          Wasser und Abfall
          <OdkazHeslo slug="rozuctovani"> legen Sie</OdkazHeslo> nach Personen um, und eine Nachzahlung ist
          schwerer einzutreiben als eine höhere Vorauszahlung.
        </Polozka>
        <Polozka>
          <strong>Die Kaution deckt die Schulden des Mieters.</strong> Der Untermieter schuldet Ihnen rechtlich
          nichts — er schuldet dem Mieter. Aus der <OdkazClanek slug="jistota-kauce">Kaution</OdkazClanek> behalten
          Sie also ein, was der Mieter schuldet, einschließlich eines vom Untermieter verursachten Schadens.
        </Polozka>
        <Polozka>
          <strong>Behandeln Sie den Untermieter nicht wie einen Mieter.</strong> Nehmen Sie von ihm keine
          Zahlungen direkt an und vereinbaren Sie mit ihm keine Nutzungsbedingungen. Sonst könnte der Eindruck
          entstehen, zwischen Ihnen sei ein Mietverhältnis entstanden.
        </Polozka>
        <Polozka>
          <strong>Kurzfristige Unterbringung ist keine Untermiete.</strong> Es ist eine
          Beherbergungsdienstleistung mit anderen Pflichten und wird im Mietvertrag gesondert ausgeschlossen —
          siehe <OdkazClanek slug="kratkodoby-pronajem">Artikel zur Kurzzeitvermietung</OdkazClanek>.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Legen Sie die Zustimmung zur Untervermietung und den Untermietvertrag in Housio beim Mietvertrag ab.
          In zwei Jahren, wenn es darum geht, wer eigentlich ab wann in der Wohnung gewohnt hat, ist das der
          einzige Ort, an dem Sie es finden.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7. Oktober 2026" zdroje={META.zdroje} />
    </>
  )
}
