import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'najemni-smlouva',
  nadpis: 'Mietvertrag für eine Wohnung in Tschechien: was rein muss und was nicht gilt',
  perex: 'Pflichtangaben, die Obergrenze für Kaution und Vertragsstrafe, Vereinbarungen, die unbeachtlich sind, und was Sie zusätzlich in den Vertrag aufnehmen sollten. Mit einer Struktur, nach der Sie den Vertrag in zehn Minuten prüfen.',
  tema: 'smlouva',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 10,
  sekce: [
    { id: 'povinne', nadpis: 'Was im Vertrag stehen muss' },
    { id: 'navic', nadpis: 'Was das Gesetz nicht verlangt, Sie aber wollen' },
    { id: 'jistota', nadpis: 'Kaution und Vertragsstrafe: gemeinsame Obergrenze' },
    { id: 'nesmi', nadpis: 'Vereinbarungen, die unbeachtlich sind' },
    { id: 'doba', nadpis: 'Befristet, unbefristet und automatische Verlängerung' },
    { id: 'predani', nadpis: 'Übergabe der Wohnung und Zähler' },
    { id: 'kontrola', nadpis: 'Checkliste vor der Unterschrift' },
  ],
  faq: [
    {
      otazka: 'Muss der Mietvertrag schriftlich sein?',
      odpoved: 'Ja, für die Wohnungsmiete verlangt das Gesetz die Schriftform. Ist der Vertrag nicht schriftlich, nutzt der Mieter die Wohnung aber gutgläubig mindestens drei Jahre, kann der Vermieter die Unwirksamkeit wegen Formmangels nicht geltend machen. In der Praxis verliert bei einer mündlichen Vereinbarung immer derjenige, der nichts belegen kann.',
    },
    {
      otazka: 'Kann ich dem Mieter verbieten, in der Wohnung seinen ständigen Wohnsitz anzumelden?',
      odpoved: 'Nein. Der ständige Wohnsitz (trvalý pobyt) ist eine Meldeangabe, und ein Verbot im Mietvertrag hat keine Wirkung. Die Anmeldung begründet keinerlei Recht an der Wohnung, und nach Ende des Mietverhältnisses wird die Adresse unabhängig davon umgemeldet, was im Vertrag steht.',
    },
    {
      otazka: 'Kann ich die Zahl der Personen in der Wohnung begrenzen?',
      odpoved: 'Ja, eine im Verhältnis zur Wohnungsgröße angemessene Personenzahl können Sie vereinbaren. Sie können dem Mieter aber nicht verbieten, eine nahestehende Person bei sich aufzunehmen — über die Aufnahme eines weiteren Haushaltsmitglieds muss er Sie unverzüglich informieren.',
    },
    {
      otazka: 'Was, wenn der Mieter etwas unterschreibt, das das Gesetz verbietet?',
      odpoved: 'Eine solche Vereinbarung ist unbeachtlich — die Unterschrift ändert daran nichts. Der Rest des Vertrags bleibt aber gültig, ein fehlerhafter Satz bringt also nicht den ganzen Vertrag zu Fall.',
    },
    {
      otazka: 'Kann ich im Vertrag vereinbaren, dass der Mieter kleine Reparaturen selbst zahlt?',
      odpoved: 'Übliche Instandhaltung und kleine Reparaturen trägt der Mieter kraft Gesetzes, auch ohne Vereinbarung. Was eine kleine Reparatur und übliche Instandhaltung ist, regelt die Regierungsverordnung Nr. 308/2015 Slg. Seit dem 1. 1. 2026 gelten neue Grenzen: eine einzelne kleine Reparatur bis 1.500 CZK und jährlich höchstens 150 CZK pro m² Wohnfläche. Verweisen Sie im Vertrag auf die Verordnung „in der jeweils geltenden Fassung“, nicht auf einen festen Betrag — bei alten Verträgen mit festgeschriebenen tausend Kronen ist umstritten, ob nicht weiterhin dieser Betrag gilt.',
    },
  ],
  zdroje: ['§ 2235 ff. des Bürgerlichen Gesetzbuchs', 'Regierungsverordnung Nr. 308/2015 Slg., in der Fassung der Verordnung Nr. 493/2025 Slg.'],
}

export default function NajemniSmlouva() {
  return (
    <>
      <Perex>
        Ein Mietvertrag für eine Wohnung muss nicht kompliziert sein. Er muss aber einige Dinge enthalten, ohne
        die sich die Vereinbarung schwer beweisen lässt — und er darf keine Vereinbarungen enthalten, die das
        Gesetz schlicht nicht beachtet, auch wenn der Mieter sie unterschreibt.
      </Perex>

      <Shrnuti>
        <li>Der Vertrag muss schriftlich sein, und aus ihm muss klar hervorgehen, wer, was, zu welchem Preis und wie lange.</li>
        <li>Kaution und Vertragsstrafe dürfen zusammen das Dreifache der Monatsmiete nicht übersteigen.</li>
        <li>Ein Verbot des ständigen Wohnsitzes, ein Verzicht auf Mieterrechte und Kündigungsgründe über das Gesetz hinaus sind unwirksam.</li>
        <li>Ein befristeter Mietvertrag verlängert sich nach drei Monaten Schweigen automatisch.</li>
        <li>Ein Übergabeprotokoll ist nicht Pflicht, aber die günstigste Absicherung, die Sie haben.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="povinne">Was im Vertrag stehen muss</H2>
      <P>
        Die Wohnungsmiete regelt <Zakon>§ 2235 ff. des Bürgerlichen Gesetzbuchs (Gesetz Nr. 89/2012 Slg.)</Zakon>, und der Vertrag muss
        schriftlich sein. Das Minimum, ohne das Sie nicht auskommen:
      </P>
      <Seznam>
        <Polozka>
          <strong>Vertragsparteien.</strong> Name, Geburtsdatum und Adresse beider Parteien. Ist der Vermieter
          eine Firma, Name, Identifikationsnummer (IČO) und Sitz. Bei mehreren Miteigentümern alle oder
          derjenige, der bevollmächtigt ist.
        </Polozka>
        <Polozka>
          <strong>Mietgegenstand.</strong> Genaue Bezeichnung der Wohnung — Nummer der Einheit, Adresse,
          Stockwerk, Raumaufteilung, Wohnfläche und was zur Wohnung gehört (Keller, Stellplatz, Kellerabteil,
          Ausstattung).
        </Polozka>
        <Polozka>
          <strong>Miete.</strong> Ein konkreter Betrag oder zumindest die Art, wie er bestimmt wird. Führen Sie
          Miete und Nebenkostenvorauszahlungen getrennt auf — das brauchen Sie bei der Abrechnung und bei
          den Steuern.
        </Polozka>
        <Polozka>
          <strong>Leistungen und Vorauszahlungen.</strong> Welche Leistungen Sie erbringen, wie hoch die
          Vorauszahlungen sind und wie abgerechnet wird. Was nicht im Vertrag steht, können Sie dem Mieter
          später nicht in Rechnung stellen.
        </Polozka>
        <Polozka>
          <strong>Mietdauer.</strong> Befristet mit konkretem Datum oder unbefristet. Fehlt das im Vertrag,
          gilt die Miete als unbefristet.
        </Polozka>
        <Polozka>
          <strong>Fälligkeit und Zahlungsweise.</strong> Zu welchem Tag, auf welches Konto und mit welchem
          Verwendungszweck (variabilní symbol). Ohne Verwendungszweck lässt sich bei mehreren Wohnungen schwer
          zuordnen, wer was bezahlt hat.
        </Polozka>
      </Seznam>

      <H2 id="navic">Was das Gesetz nicht verlangt, Sie aber wollen</H2>
      <Tabulka
        hlavicka={['Vereinbarung', 'Warum sie sich lohnt']}
        radky={[
          ['Zahl der Personen in der Wohnung', 'Bestimmt die Vorauszahlungen für Wasser und Müll und gibt Ihnen einen Überblick, wer in der Wohnung wohnt'],
          ['Zählerstände bei der Übergabe', 'Ohne sie wird die erste Abrechnung nach Augenmaß gemacht'],
          ['Regeln für Haustiere', 'Die Tierhaltung lässt sich nicht verbieten, aber Sie können Bedingungen und Reinigung vereinbaren'],
          ['Zustimmung zur Untervermietung', 'Ohne sie kann der Mieter einen Teil der Wohnung auch ohne Ihr Wissen untervermieten, wenn er selbst in der Wohnung wohnt'],
          ['Kontakt für Havarien', 'Erspart Schaden, wenn am Sonntagabend der Steigstrang platzt'],
          ['Verweis auf das Evidenzblatt (evidenční list)', 'Ermöglicht es, Vorauszahlungen ohne Vertragsnachtrag zu ändern'],
        ]}
      />
      <P>
        Die letzte Zeile ist wichtiger, als sie aussieht. Ohne den Satz, dass die Höhe der Vorauszahlungen
        durch das Evidenzblatt festgelegt wird, müssen Sie jede Änderung der Vorauszahlungen per Nachtrag
        machen. Details erläutere ich
        im Artikel <OdkazClanek slug="evidencni-list">über das Evidenzblatt</OdkazClanek>.
      </P>

      <H2 id="jistota">Kaution und Vertragsstrafe: gemeinsame Obergrenze</H2>
      <P>
        Die Sicherheitsleistung (jistota, umgangssprachlich Kaution) erlaubt das Gesetz, begrenzt aber ihre
        Höhe. Nach <Zakon>§ 2254</Zakon> darf die Kaution <em>zusammen mit der Vertragsstrafe</em> höchstens das
        Dreifache der Monatsmiete erreichen. Die Möglichkeit, eine Vertragsstrafe zu vereinbaren, kehrte mit
        einer zum 1. Juli 2020 wirksamen Novelle ins Gesetz zurück — eben mit dieser gemeinsamen Obergrenze.
      </P>
      <Ramecek druh="priklad">
        <p>
          Miete 20.000 CZK. Kaution und Vertragsstrafe zusammen dürfen
          <strong> 60.000 CZK</strong> nicht übersteigen. Nehmen Sie eine Kaution von 50.000 CZK, bleibt für
          Vertragsstrafen Raum von 10.000 CZK.
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>Aus der Kaution decken Sie Mietschulden, Schulden bei den Nebenkosten und Schäden über die übliche Abnutzung hinaus.</Polozka>
        <Polozka>Bei Ende des Mietverhältnisses zahlen Sie sie zurück — vermindert um das, was der Mieter Ihnen rechtmäßig schuldet.</Polozka>
        <Polozka>Der Mieter hat kraft Gesetzes Anspruch auf Zinsen auf die Kaution ab ihrer Leistung, auch wenn der Vertrag dazu schweigt.</Polozka>
      </Seznam>
      <P>
        Mehr dazu, was Sie einbehalten dürfen und wann Sie zurückzahlen müssen, finden Sie
        im Artikel <OdkazClanek slug="jistota-kauce">über die Kaution</OdkazClanek>.
      </P>

      <H2 id="nesmi">Vereinbarungen, die unbeachtlich sind</H2>
      <P>
        Der Mieter kann nicht im Voraus auf Rechte verzichten, die ihm das Gesetz gibt. Eine solche
        Vereinbarung ist unwirksam, egal ob unterschrieben. In der Praxis geht es meistens um Folgendes:
      </P>
      <Seznam>
        <Polozka><strong>Verbot, in der Wohnung den ständigen Wohnsitz anzumelden.</strong></Polozka>
        <Polozka><strong>Verbot, eine nahestehende Person in den Haushalt aufzunehmen.</strong> Eine angemessene Personenzahl können Sie vereinbaren, ein Verbot nahestehender Personen nicht.</Polozka>
        <Polozka><strong>Verzicht auf Kostenersatz</strong> für notwendige Reparaturen, die der Mieter bezahlt hat, weil Sie sie nicht einmal nach Aufforderung erledigt haben.</Polozka>
        <Polozka><strong>Kündigungsgründe über das Gesetz hinaus</strong> oder eine kürzere Kündigungsfrist, als das Gesetz erlaubt.</Polozka>
        <Polozka><strong>Vertragsstrafen über die gemeinsame Obergrenze</strong> mit der Kaution hinaus.</Polozka>
        <Polozka><strong>Pflicht des Mieters, alle Reparaturen zu bezahlen</strong>, einschließlich derer, die kraft Gesetzes der Vermieter trägt.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Eine unwirksame Vereinbarung bringt nicht den ganzen Vertrag zu Fall — der Rest gilt weiter. Ein
          Problem entsteht erst, wenn Sie sich auf eine solche Vereinbarung verlassen. Typischerweise wenn Sie
          aus einem Grund kündigen, der zwar im Vertrag steht, den das Gesetz aber nicht kennt.
        </p>
      </Ramecek>

      <H2 id="doba">Befristet, unbefristet und automatische Verlängerung</H2>
      <H3>Befristeter Mietvertrag</H3>
      <P>
        Er endet mit Ablauf der Zeit. Vorsicht vor der automatischen Verlängerung: Nutzt der Mieter die Wohnung
        nach dem Tag, an dem das Mietverhältnis enden sollte, noch mindestens drei Monate weiter und fordern
        Sie ihn nicht schriftlich auf, die Wohnung zu verlassen, erneuert sich das Mietverhältnis für dieselbe
        Dauer — höchstens jedoch für zwei Jahre.
      </P>
      <H3>Unbefristeter Mietvertrag</H3>
      <P>
        Der Mieter kann ohne Angabe von Gründen mit dreimonatiger Kündigungsfrist kündigen. Sie brauchen einen
        gesetzlichen Grund, und die Kündigung muss eine Belehrung über das Recht enthalten, Einwendungen beim
        Gericht zu erheben — sonst ist sie unwirksam. Das ganze Vorgehen erläutere ich
        im Artikel <OdkazClanek slug="vypoved-z-najmu">über die Kündigung des Mietverhältnisses</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Ein befristeter Vertrag ist kein Schutz vor einem schlechten Mieter — während der vereinbarten Dauer
          können Sie ihn auch nicht einfach kündigen. Der Vorteil ist nur, dass er irgendwann von selbst endet.
        </p>
      </Ramecek>

      <H2 id="predani">Übergabe der Wohnung und Zähler</H2>
      <P>
        Ein Übergabeprotokoll (předávací protokol) ist keine gesetzliche Pflicht, aber die günstigste
        Absicherung, die Sie haben. Notieren Sie darin das Datum, die Stände aller Zähler, die Zahl der
        übergebenen Schlüssel, den Zustand der Ausstattung und legen Sie Fotos bei. Ohne es lässt sich nach
        einem Jahr schwer beweisen, dass der Kratzer an der Tür vorher nicht da war. Eine ausführliche Anleitung
        finden Sie im Artikel <OdkazClanek slug="predavaci-protokol">über das Übergabeprotokoll</OdkazClanek>.
      </P>

      <H2 id="kontrola">Checkliste vor der Unterschrift</H2>
      <Seznam>
        <Polozka>Stimmen Name, Geburtsdatum und Adresse beider Parteien?</Polozka>
        <Polozka>Ist die Wohnung so beschrieben, dass sie nicht verwechselt werden kann?</Polozka>
        <Polozka>Ist die Miete von den Nebenkostenvorauszahlungen getrennt?</Polozka>
        <Polozka>Steht bei den Vorauszahlungen, welche Leistungen sie abdecken?</Polozka>
        <Polozka>Ist klar, von wann bis wann das Mietverhältnis dauert?</Polozka>
        <Polozka>Übersteigen Kaution und Vertragsstrafe nicht das Dreifache der Miete?</Polozka>
        <Polozka>Enthält der Vertrag einen Verweis auf das Evidenzblatt und auf kleine Reparaturen?</Polozka>
        <Polozka>Hat der Vertrag eine Anlage mit Übergabeprotokoll und Zählerständen?</Polozka>
        <Polozka>Haben alle Miteigentümer und alle Mieter unterschrieben?</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          In Housio führen Sie Verträge bei der konkreten Immobilie und beim Mieter — Datum der Unterschrift,
          Laufzeit, Kaution und die Aufteilung von Miete und Vorauszahlungen. Auf auslaufende Verträge weist
          das Dashboard im Voraus hin, sodass ein befristetes Mietverhältnis nicht in die automatische
          Verlängerung rutscht, nur weil es vergessen wurde. Die Vertragsdatei laden Sie an derselben Stelle
          hoch, sodass Sie sie nicht in E-Mails suchen müssen.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. Dezember 2026" zdroje={META.zdroje} />
    </>
  )
}
