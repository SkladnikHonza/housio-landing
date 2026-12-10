import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'trvaly-pobyt-najemnika',
  nadpis: 'Ständiger Wohnsitz des Mieters in Tschechien: Anmeldung, Auskunft und Löschung',
  perex: 'Der Mieter kann sich auch ohne Ihre Zustimmung mit ständigem Wohnsitz anmelden, ihm genügt der Mietvertrag. Was das für Sie bedeutet, wie Sie herausfinden, wer unter der Adresse gemeldet ist, und wie Sie den ständigen Wohnsitz eines früheren Mieters löschen lassen, der ausgezogen ist und sich nicht umgemeldet hat.',
  tema: 'kdo-bydli',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-znamena', nadpis: 'Was der ständige Wohnsitz bedeutet und was nicht' },
    { id: 'prihlaseni', nadpis: 'Anmeldung: der Mietvertrag genügt' },
    { id: 'kdo-je-hlasen', nadpis: 'Wie Sie herausfinden, wer unter der Adresse gemeldet ist' },
    { id: 'zruseni', nadpis: 'Löschung des ständigen Wohnsitzes nach Mietende' },
    { id: 'posta-exekutor', nadpis: 'Post und Gerichtsvollzieher an der Adresse des früheren Mieters' },
    { id: 'smlouva', nadpis: 'Was Sie im Vertrag vereinbaren sollten' },
  ],
  faq: [
    {
      otazka: 'Kann sich der Mieter ohne Zustimmung des Vermieters mit ständigem Wohnsitz anmelden?',
      odpoved: 'Ja. Bei der Meldestelle genügt es, wenn er einen Nachweis der Berechtigung zur Nutzung der Wohnung vorlegt, typischerweise den Mietvertrag. Ihre Zustimmung braucht nur, wer einen solchen Nachweis nicht hat, etwa der Partner des Mieters, der nicht im Vertrag steht.',
    },
    {
      otazka: 'Gibt der ständige Wohnsitz dem Mieter das Recht, in der Wohnung zu wohnen?',
      odpoved: 'Nein. Das Gesetz über das Melderegister sagt ausdrücklich, dass sich aus der Anmeldung des ständigen Wohnsitzes keinerlei Rechte am Objekt oder gegenüber seinem Eigentümer ergeben. Ob jemand in der Wohnung wohnen darf, entscheidet der Mietvertrag, nicht die Angabe im Melderegister.',
    },
    {
      otazka: 'Wie finde ich heraus, wer in meiner Wohnung den ständigen Wohnsitz hat?',
      odpoved: 'Per schriftlichem Antrag bei der Meldestelle, also beim Gemeindeamt nach der Adresse des Hauses. Die Meldestelle teilt dem Eigentümer des Objekts Name und Geburtsdatum der unter der Adresse gemeldeten tschechischen Staatsbürger mit. Die Gebühr beträgt 30 CZK für die erste Seite des Auszugs und 10 CZK für jede weitere. Das Register führt den Wohnsitz aber zum Haus, nicht zur konkreten Wohnung.',
    },
    {
      otazka: 'Was kostet die Löschung des ständigen Wohnsitzes eines früheren Mieters?',
      odpoved: 'Die Verwaltungsgebühr beträgt 100 CZK für jede im Antrag genannte Person. Den Antrag stellen Sie bei der Meldestelle und müssen nachweisen, dass das Mietverhältnis beendet ist und dass die betreffende Person die Wohnung tatsächlich nicht nutzt.',
    },
    {
      otazka: 'Kann der Gerichtsvollzieher meine Sachen in einer Wohnung pfänden, in der der Schuldner den ständigen Wohnsitz hat?',
      odpoved: 'Der Gerichtsvollzieher kann bewegliche Sachen an dem Ort aufnehmen, an dem sich der Schuldner aufhält. Nimmt er Ihre Sachen auf, haben Sie 30 Tage ab dem Zeitpunkt, zu dem Sie von der Aufnahme erfahren haben, um die Streichung der Sache aus dem Verzeichnis zu beantragen. Das Eigentum belegen Sie etwa mit einem Kaufvertrag oder einer Rechnung.',
    },
    {
      otazka: 'Kann ich dem Mieter im Vertrag verbieten, sich mit ständigem Wohnsitz anzumelden?',
      odpoved: 'Wirksam nicht. Die Meldestelle braucht für die Anmeldung nur einen Nachweis der Berechtigung zur Nutzung der Wohnung, und das ist der Mietvertrag. Sinnvoller ist es zu vereinbaren, dass sich der Mieter nach Mietende unverzüglich anderswo anmeldet.',
    },
  ],
  zdroje: [
    '§ 10 und § 12 des Gesetzes Nr. 133/2000 Slg., über das Melderegister der Bevölkerung',
    'Gesetz Nr. 634/2004 Slg., über Verwaltungsgebühren (Gebühr für die Löschung der Angabe zum Ort des ständigen Wohnsitzes)',
    'Portal der öffentlichen Verwaltung (Portál veřejné správy): Auskunft auf Antrag des Eigentümers des Objekts; Löschung der Angabe zum Ort des ständigen Wohnsitzes auf Antrag',
    '§ 68 des Gesetzes Nr. 120/2001 Slg., Vollstreckungsordnung',
  ],
}

export default function TrvalyPobytNajemnika() {
  return (
    <>
      <Perex>
        Der Mieter ist vor einem Jahr ausgezogen, aber an die Adresse der Wohnung kommen weiter Briefe von der Bank, und einmal
        hat ein Gerichtsvollzieher geklingelt. Der ständige Wohnsitz ist eines der am meisten missverstandenen Themen bei der
        Miete: Vermieter fürchten ihn mehr als nötig und vergessen dabei, sich nach Mietende darum zu kümmern. Was der ständige
        Wohnsitz wirklich bedeutet, wer ihn haben darf und wie man ihn loswird.
      </Perex>

      <Shrnuti>
        <li>Der ständige Wohnsitz (trvalý pobyt) ist eine Registerangabe. Er gibt dem Mieter kein Recht, in der Wohnung zu bleiben.</li>
        <li>Zur Anmeldung genügt ihm der Mietvertrag, Ihre Zustimmung braucht er nicht.</li>
        <li>Wer unter der Adresse gemeldet ist, teilt Ihnen die Meldestelle auf schriftlichen Antrag mit. Das Register wird aber zum Haus geführt, nicht zur Wohnung.</li>
        <li>Nach Mietende können Sie die Löschung des ständigen Wohnsitzes beantragen. Die Gebühr beträgt 100 CZK pro Person.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-znamena">Was der ständige Wohnsitz bedeutet und was nicht</H2>
      <P>
        Der ständige Wohnsitz ist die Adresse, die ein Bürger im Melderegister der Bevölkerung (evidence obyvatel) führt.
        Behörden stellen dorthin zu, danach richtet sich etwa die örtlich zuständige Behörde oder der Wahlbezirk. Jeder kann nur
        einen Ort des ständigen Wohnsitzes haben, und zwar in einem Gebäude mit Konskriptions- oder Registriernummer, das zum
        Wohnen, zur Unterkunft oder zur Erholung bestimmt ist.
      </P>
      <P>
        Für Vermieter ist ein Satz des Gesetzes am wichtigsten. <Zakon>§ 10 Abs. 2</Zakon> des Gesetzes über das Melderegister
        sagt, dass sich aus der Anmeldung des ständigen Wohnsitzes <strong>keinerlei Rechte am Objekt oder gegenüber seinem
        Eigentümer ergeben</strong>.
      </P>
      <Tabulka
        hlavicka={['Der ständige Wohnsitz des Mieters …', 'Ja oder nein']}
        radky={[
          ['gibt ihm das Recht, nach Mietende in der Wohnung zu wohnen', 'nein, das bestimmt nur der Mietvertrag'],
          ['hindert Sie, die Wohnung zu verkaufen oder neu zu vermieten', 'nein'],
          ['bedeutet, dass Sie für seine Schulden haften', 'nein'],
          ['zieht seine Post, behördliche Briefe und gegebenenfalls den Gerichtsvollzieher an die Adresse', 'ja'],
          ['verschwindet von selbst, wenn der Mieter auszieht', 'nein, solange er sich nicht anderswo anmeldet oder Sie ihn löschen lassen'],
        ]}
      />
      <P>
        Die Angst, ein Mieter mit ständigem Wohnsitz „lasse sich nicht hinaussetzen“, ist also unbegründet. Wenn das
        Mietverhältnis endet und der Mieter nicht auszieht, gehen Sie genauso vor wie bei jedem anderen, etwa
        über einen <OdkazClanek slug="rozkaz-k-vyklizeni">Räumungsbefehl</OdkazClanek>. Der ständige Wohnsitz ändert daran
        nichts.
      </P>

      <H2 id="prihlaseni">Anmeldung: der Mietvertrag genügt</H2>
      <P>
        Wer sich bei der Meldestelle (ohlašovna) mit ständigem Wohnsitz anmeldet, muss nachweisen, dass er zur Wohnung
        berechtigt ist. Dafür gibt es nach <Zakon>§ 10 Abs. 6</Zakon> drei Möglichkeiten:
      </P>
      <Seznam>
        <Polozka><strong>er ist Eigentümer</strong>, was die Behörde im Kataster prüfen kann,</Polozka>
        <Polozka>
          <strong>er hat einen Nachweis der Berechtigung zur Nutzung der Wohnung</strong>, beim Mieter ist das ein
          gültiger <OdkazHeslo slug="najemni-smlouva">Mietvertrag</OdkazHeslo>,
        </Polozka>
        <Polozka>
          <strong>er hat die Zustimmung der berechtigten Person</strong>, entweder mit amtlich beglaubigter Unterschrift oder
          direkt auf dem Anmeldeformular vor dem Beamten bestätigt.
        </Polozka>
      </Seznam>
      <P>
        Ein Mieter aus dem Vertrag meldet sich also selbst an und muss Sie nicht fragen. Ihre Zustimmung ist nicht nötig. Anders
        ist es bei Personen, die nicht im Vertrag stehen, etwa bei der Partnerin oder einem erwachsenen Kind des Mieters. Sie
        brauchen die Zustimmung einer „berechtigten Person“, und das ist für diesen Zweck auch der Mieter selbst, weil er die
        Wohnung berechtigt nutzt.
      </P>
      <Ramecek druh="pozor">
        <p>
          Deshalb kann es passieren, dass unter der Adresse Ihrer Wohnung jemand gemeldet ist, von dem Sie nichts wissen. Das
          Gesetz verpflichtet die Meldestelle zwar, dem Eigentümer des Objekts innerhalb von 15 Tagen eine Änderung der Zahl der
          mit Zustimmung der berechtigten Person angemeldeten Personen mitzuteilen. Das Register führt den Wohnsitz aber zum
          Haus, nicht zur Wohnung, und wer im Mehrfamilienhaus nur eine Einheit besitzt, erfährt von der Anmeldung in der
          Praxis oft nichts.
        </p>
      </Ramecek>
      <P>
        Wer alles mit dem Mieter in der Wohnung wohnen darf und wann er Ihnen das mitteilen muss, behandelt der
        Artikel <OdkazClanek slug="clenove-domacnosti">Wer alles in der Wohnung wohnen darf</OdkazClanek>. Die Mitteilungspflicht
        nach dem Bürgerlichen Gesetzbuch gilt unabhängig davon, ob sich die Person mit ständigem Wohnsitz angemeldet hat.
      </P>

      <H2 id="kdo-je-hlasen">Wie Sie herausfinden, wer unter der Adresse gemeldet ist</H2>
      <P>
        Der Eigentümer des Objekts kann bei der Meldestelle schriftlich die Auskunft beantragen, wer unter der Adresse des
        Objekts mit ständigem Wohnsitz gemeldet ist (<Zakon>§ 10 Abs. 8</Zakon>). Meldestelle ist das Gemeindeamt nach der
        Adresse des Hauses, in größeren Städten das Amt des Stadtteils oder Bezirks.
      </P>
      <Seznam>
        <Polozka><strong>Form:</strong> formloser schriftlicher Antrag mit Name, Geburtsdatum und Adresse des Antragstellers und Bezeichnung der Meldestelle.</Polozka>
        <Polozka><strong>Einreichung:</strong> persönlich, per Post, per Datenbox (datová schránka) oder per E-Mail mit anerkannter elektronischer Signatur.</Polozka>
        <Polozka><strong>Eigentumsnachweis:</strong> nicht nötig, wenn die Behörde ihn kostenlos im Kataster prüft.</Polozka>
        <Polozka><strong>Was Sie erhalten:</strong> Vorname, Nachname und Geburtsdatum jedes gemeldeten tschechischen Staatsbürgers.</Polozka>
        <Polozka><strong>Gebühr:</strong> 30 CZK für die erste Seite des Auszugs, 10 CZK für jede weitere angefangene.</Polozka>
        <Polozka><strong>Zustellung:</strong> ein per Post versandter Auszug wird zu eigenen Händen zugestellt.</Polozka>
      </Seznam>
      <H3>Der Haken: das Register kennt das Haus, nicht die Wohnung</H3>
      <P>
        Der ständige Wohnsitz wird heute zur Adresse des Hauses geführt, nicht zur konkreten Wohneinheit. Beim Einfamilienhaus
        ist das einfach. Bei einer Wohnung im Mietshaus zeigt der Auszug aber alle Gemeldeten im ganzen Haus, und laut dem
        Bürgerbeauftragten, der im Januar 2026 auf das Problem hingewiesen hat, darf in der Praxis nur ein Vertreter
        der <OdkazHeslo slug="svj">Eigentümergemeinschaft</OdkazHeslo> (SVJ) einen Auszug für das Mehrfamilienhaus beantragen.
        Der Eigentümer einer Einheit kommt an seine Daten oft selbst nicht heran.
      </P>
      <P>
        Das Finanzministerium und das Ministerium für Regionalentwicklung bereiten die Einführung einer eigenen Registereinheit
        „Wohnung“ im Adressregister vor, mit der sich der Wohnsitz zur konkreten Wohnung führen ließe. Ende 2026 ist sie aber
        nicht in Betrieb, und ein Termin ist nicht bekannt. Bis dahin ist der beste Weg eine Absprache mit dem Vorstand der
        Eigentümergemeinschaft oder eine Nachfrage direkt bei der Meldestelle, wie sie bei Ihrem Haus vorgeht.
      </P>
      <Ramecek druh="pozor">
        <p>
          Der Auszug enthält nur <strong>tschechische Staatsbürger</strong>. Ob unter der Adresse Ausländer gemeldet sind, weiß
          die Meldestelle nicht. Dafür wenden Sie sich an die Abteilung für Asyl- und Migrationspolitik des Innenministeriums.
        </p>
      </Ramecek>

      <H2 id="zruseni">Löschung des ständigen Wohnsitzes nach Mietende</H2>
      <P>
        Den ständigen Wohnsitz „meldet man nicht ab“. Er erlischt dadurch, dass sich die Person an einer anderen Adresse
        anmeldet. Tut der frühere Mieter das nicht, bleibt er ruhig jahrelang bei Ihnen gemeldet. Dann können Sie einen Antrag
        auf Löschung der Angabe zum Ort des ständigen Wohnsitzes nach <Zakon>§ 12 des Gesetzes über das Melderegister</Zakon> stellen.
      </P>
      <H3>Beide Bedingungen müssen gleichzeitig erfüllt sein</H3>
      <Seznam cislovany>
        <Polozka><strong>Das Nutzungsrecht ist erloschen</strong>, also das Mietverhältnis ist beendet (durch Zeitablauf, Kündigung, Vereinbarung).</Polozka>
        <Polozka><strong>Die Person nutzt die Wohnung tatsächlich nicht</strong>, wohnt nicht dort, hat dort keine Sachen.</Polozka>
      </Seznam>
      <P>
        Den Antrag kann der Eigentümer der Wohnung oder des Hauses stellen. Beide Bedingungen müssen <strong>Sie
        nachweisen</strong>, die Meldestelle ermittelt sie nicht selbst. Sie entscheidet im Verwaltungsverfahren, und der
        frühere Mieter ist daran beteiligt.
      </P>
      <H3>Was Sie beilegen</H3>
      <Seznam>
        <Polozka>
          einen Nachweis über das Mietende: einen befristeten Vertrag, der abgelaufen ist, eine zugestellte
          <OdkazClanek slug="vypoved-z-najmu"> Kündigung</OdkazClanek> oder eine Vereinbarung über die Beendigung des
          Mietverhältnisses,
        </Polozka>
        <Polozka>
          einen Nachweis, dass die Person die Wohnung nicht nutzt: ein unterschriebenes <OdkazClanek slug="predavaci-protokol">Übergabeprotokoll</OdkazClanek> mit
          zurückgegebenen Schlüsseln, einen neuen Mietvertrag mit jemand anderem oder gegebenenfalls eidesstattliche
          Erklärungen von Nachbarn oder dem neuen Mieter,
        </Polozka>
        <Polozka>einen Eigentumsnachweis, wenn die Behörde ihn nicht kostenlos im Kataster prüfen kann,</Polozka>
        <Polozka>die Verwaltungsgebühr von <strong>100 CZK für jede Person</strong>, die im Antrag genannt ist.</Polozka>
      </Seznam>
      <P>
        Gibt die Meldestelle dem Antrag statt, verlegt sie den ständigen Wohnsitz der Person an die Adresse des Sitzes der
        Meldestelle mit dem Vermerk „Adresse des Amtes“. Behördliche Schriftstücke holt die Person dann dort ab. Der Antrag kann
        jederzeit gestellt werden, eine Frist gibt es nicht.
      </P>
      <Ramecek druh="priklad">
        <p>
          Das Mietverhältnis endete am 31. Mai, der Mieter und seine Partnerin haben die Schlüssel übergeben und das
          Übergabeprotokoll unterschrieben. Im September stellen Sie fest, dass beide noch unter der Adresse gemeldet sind. Sie
          stellen einen Antrag für beide Personen, legen den bis 31. 5. befristeten Vertrag, das Übergabeprotokoll und den
          neuen Mietvertrag ab Juni bei. An Gebühr zahlen Sie 200 CZK.
        </p>
      </Ramecek>

      <H2 id="posta-exekutor">Post und Gerichtsvollzieher an der Adresse des früheren Mieters</H2>
      <P>
        Solange Sie den ständigen Wohnsitz nicht löschen lassen, ist die Adresse Ihrer Wohnung für Behörden, Banken und
        Gläubiger die Adresse dieser Person. Praktisch bedeutet das:
      </P>
      <Seznam>
        <Polozka>
          <strong>Briefe im Briefkasten.</strong> Öffnen Sie fremde Post nicht und werfen Sie sie nicht weg. Schicken Sie sie
          mit dem Vermerk „Empfänger verzogen“ oder „Empfänger unbekannt“ zurück.
        </Polozka>
        <Polozka>
          <strong>Gerichtsvollzieher.</strong> Bewegliche Sachen kann er dort aufnehmen, wo sich der Schuldner aufhält, und der
          ständige Wohnsitz ist für ihn die erste Spur. Die Wohnung nimmt er Ihnen nicht, Möbel und Geräte, die Ihnen gehören,
          kann er aber aufnehmen.
        </Polozka>
        <Polozka>
          <strong>Abwehr:</strong> Nimmt der Gerichtsvollzieher Ihre Sachen auf, stellen Sie bei ihm einen Antrag auf Streichung
          der Sache aus dem Verzeichnis innerhalb von <strong>30 Tagen</strong> ab dem Tag, an dem Sie von der Aufnahme erfahren
          haben (<Zakon>§ 68 der Vollstreckungsordnung</Zakon>). Das Eigentum belegen Sie mit Rechnungen, einem Kaufvertrag
          oder dem Ausstattungsverzeichnis im Übergabeprotokoll. Gibt der Gerichtsvollzieher nicht statt, bleibt die
          Drittwiderspruchsklage beim Gericht.
        </Polozka>
      </Seznam>
      <P>
        Die beste Abwehr ist dabei schnell: den ständigen Wohnsitz gleich nach Mietende löschen lassen und Belege darüber
        aufbewahren, was in der Wohnung Ihnen gehört.
      </P>

      <H2 id="smlouva">Was Sie im Vertrag vereinbaren sollten</H2>
      <P>
        Dem Mieter die Anmeldung mit ständigem Wohnsitz zu verbieten, ist sinnlos. Die Meldestelle braucht dafür nur den
        Mietvertrag, und ein Verbot im Vertrag interessiert sie nicht. Sinnvoll ist es, zu regeln, was am Ende des
        Mietverhältnisses passiert, und Unterlagen für einen möglichen Löschungsantrag zu haben.
      </P>
      <Ramecek druh="vzor">
        <p>
          „Der Mieter ist verpflichtet, dem Vermieter jede Person schriftlich mitzuteilen, die sich unter der Adresse der
          Wohnung mit ständigem Wohnsitz anmeldet. Spätestens 30 Tage nach Ende des Mietverhältnisses ist der Mieter
          verpflichtet, die Änderung des Ortes des ständigen Wohnsitzes für sich und für alle Personen sicherzustellen, die sich
          mit seiner Zustimmung unter der Adresse der Wohnung angemeldet haben. Tut er dies nicht, erstattet er dem Vermieter
          die Verwaltungsgebühren im Zusammenhang mit dem Antrag auf Löschung der Angabe zum Ort des ständigen Wohnsitzes.“
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>Ausstattungsverzeichnis.</strong> Listen Sie im Übergabeprotokoll zu Beginn des Mietverhältnisses die
          Ausstattung auf, die Ihnen gehört. Das hilft auch gegen den Gerichtsvollzieher.
        </Polozka>
        <Polozka>
          <strong>Kontakt nach Mietende.</strong> Lassen Sie sich vom ausziehenden Mieter die neue Adresse oder zumindest eine
          E-Mail geben. Das erleichtert die Nebenkostenabrechnung und die Rückzahlung der
          <OdkazHeslo slug="jistota"> Kaution</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Vereinbarung über die Beendigung des Mietverhältnisses.</strong> Endet das Mietverhältnis einvernehmlich,
          schreiben Sie das Übergabedatum hinein und ausdrücklich, dass der Mieter die Wohnung zum Übergabetag nicht mehr
          nutzt. Die Meldestelle hat dann beide Bedingungen auf einem Blatt.
        </Polozka>
      </Seznam>
      <P>
        Eine Vertragsstrafe für die unterlassene Ummeldung sollten Sie vorsichtig abwägen: Der Vertrag mit dem Mieter ist ein
        Verbrauchervertrag, und eine unangemessene Strafe hält nicht. Der Ersatz tatsächlich gezahlter Gebühren ist sicherer.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio haben Sie bei jedem Mieter die Kontakte und die ständige Adresse, und frühere Mieter werden nach Mietende
          nicht gelöscht. Wenn Sie ein Jahr später die Löschung des ständigen Wohnsitzes oder einen Brief vom
          Gerichtsvollzieher klären, finden Sie bei der Wohnung die Mieterhistorie, die Verträge und die Dokumente, die Sie für
          den Antrag brauchen.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. Dezember 2026" zdroje={META.zdroje} />
    </>
  )
}
