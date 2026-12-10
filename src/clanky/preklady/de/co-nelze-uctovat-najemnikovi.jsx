import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'co-nelze-uctovat-najemnikovi',
  nadpis: 'Was der Vermieter in Tschechien dem Mieter nicht berechnen darf: Reparaturfonds, Verwaltung, Versicherung',
  perex: 'Reparaturfonds, Verwaltervergütung, Gebäudeversicherung und Grundsteuer sind keine Nebenleistungen und gehören nicht in die Vorauszahlungen des Mieters. Warum das so ist, wie Sie die Vorschreibung der Eigentümergemeinschaft aufteilen, wie Sie diese Kosten legal in die Miete einrechnen und was droht, wenn Sie es falsch machen.',
  tema: 'najemne',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'sluzby', nadpis: 'Was Nebenleistungen sind und was Eigentümerkosten' },
    { id: 'zakaz', nadpis: 'Warum man es nicht „zu den Vorauszahlungen packen“ kann' },
    { id: 'predpis', nadpis: 'Wie Sie die Vorschreibung der Eigentümergemeinschaft aufteilen' },
    { id: 'soud', nadpis: 'Was das Oberste Gericht zum Reparaturfonds gesagt hat' },
    { id: 'najemne', nadpis: 'Wie Sie die Kosten legal in die Miete einrechnen' },
    { id: 'hrozi', nadpis: 'Was droht, wenn Sie es als Nebenleistung abrechnen' },
  ],
  faq: [
    {
      otazka: 'Darf der Vermieter vom Mieter den Reparaturfonds verlangen?',
      odpoved: 'Als Vorauszahlung auf Nebenleistungen nicht. Der Reparaturfonds ist ein Beitrag des Eigentümers zur Verwaltung des Hauses, keine mit der Nutzung der Wohnung verbundene Leistung. Der Vermieter kann diese Kosten aber bei der Höhe der Miete berücksichtigen, die er mit dem Mieter vereinbart.',
    },
    {
      otazka: 'Gehört die Gebäudeversicherung in die Nebenkostenabrechnung?',
      odpoved: 'Nein. Die Gebäudeversicherung ist Teil der Hausverwaltung, die der Eigentümer zahlt. Das Gesetz über Nebenleistungen zählt sie nicht zu den Leistungen, und in die Abrechnung für den Mieter gehört sie nicht. Der Vermieter kann sie nur in die Miete einrechnen.',
    },
    {
      otazka: 'Kann ich dem Mieter die Miete erhöhen, wenn die Eigentümergemeinschaft den Reparaturfonds anhebt?',
      odpoved: 'Einseitig nur nach den Regeln für Mieterhöhungen. Entweder nach einer Inflations- oder anderen Klausel im Vertrag oder per Vorschlag nach § 2249 des Bürgerlichen Gesetzbuchs, höchstens um 20 % in drei Jahren und bis zur Höhe der Vergleichsmiete. Ansonsten geht es nur einvernehmlich.',
    },
    {
      otazka: 'Kann der Mieter den Reparaturfonds zurückverlangen, den er in den Vorauszahlungen gezahlt hat?',
      odpoved: 'Er kann es als Herausgabe einer ungerechtfertigten Bereicherung versuchen. Die allgemeine Verjährungsfrist beträgt drei Jahre ab dem Zeitpunkt, zu dem er davon erfahren hat, höchstens zehn Jahre. Das Gericht prüft aber, was die Parteien tatsächlich vereinbart haben, nicht nur, wie sie die Zahlung genannt haben.',
    },
    {
      otazka: 'Wer zahlt die Revisionen im Haus, der Mieter oder der Vermieter?',
      odpoved: 'Das Gesetz über Nebenleistungen sagt ausdrücklich, dass Revisionen von Anlagen und Bestandteilen des Hauses keine Kosten für Nebenleistungen sind. In die Vorauszahlungen gehören sie also nicht. Revisionen sind Kosten des Eigentümers und können nur über die Höhe der Miete in die Miete einfließen.',
    },
  ],
  zdroje: [
    '§ 2247, § 2249, § 2251 und § 2257 des Bürgerlichen Gesetzbuchs (Gesetz Nr. 89/2012 Slg.)',
    '§ 2 und § 3 des Gesetzes Nr. 67/2013 Slg., über die mit der Nutzung von Wohnungen verbundenen Leistungen',
    '§ 10 der Regierungsverordnung Nr. 366/2013 Slg., über die Verwaltung von Haus und Grundstück',
    'Urteil des Obersten Gerichts vom 6. 11. 2025, Az. 26 Cdo 331/2025',
    '§ 629, § 638 und § 2991 des Bürgerlichen Gesetzbuchs',
  ],
}

export default function CoNelzeUctovatNajemnikovi() {
  return (
    <>
      <Perex>
        Jeden Monat schickt Ihnen die Eigentümergemeinschaft (SVJ) eine Vorschreibung über ein paar Tausend, und es liegt nahe, sie
        komplett als „Nebenleistungen“ an den Mieter weiterzureichen. Ein Teil dieses Geldes sind jedoch Kosten, die der Eigentümer
        trägt, und sie gehören nicht in die Vorauszahlungen des Mieters. Das heißt nicht, dass Sie sie aus eigener Tasche zahlen
        müssen. Sie müssen sie nur in der richtigen Spalte haben.
      </Perex>

      <Shrnuti>
        <li>Der Mieter zahlt nur zwei Dinge: die Miete und die Vorauszahlungen auf Nebenleistungen. Mehr dürfen Sie nicht verlangen.</li>
        <li>Reparaturfonds (fond oprav), Verwaltervergütung, Gebäudeversicherung, Grundsteuer (daň z nemovitých věcí) und Revisionen sind keine Nebenleistungen.</li>
        <li>Diese Kosten dürfen Sie legal in die Höhe der Miete einrechnen. Am besten gleich bei Vertragsschluss.</li>
        <li>Das Oberste Gericht hat 2025 bestätigt, dass der Reparaturfonds keine Nebenleistung ist, aber Teil der vereinbarten (Unter-)Miete sein kann.</li>
        <li>Wenn Sie ihn als Nebenleistung abrechnen, riskieren Sie einen Rückforderungsstreit und eine fehlerhafte Abrechnung.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="sluzby">Was Nebenleistungen sind und was Eigentümerkosten</H2>
      <P>
        Die mit der Nutzung der Wohnung verbundenen Leistungen (služby) zählt <Zakon>§ 3 des Gesetzes Nr. 67/2013 Slg.</Zakon> auf.
        Das sind vor allem:
      </P>
      <Seznam>
        <Polozka>Wärmelieferung und zentrale Warmwasserversorgung,</Polozka>
        <Polozka>Wasserversorgung und Abwasserableitung,</Polozka>
        <Polozka>Betrieb des Aufzugs,</Polozka>
        <Polozka>Beleuchtung und Reinigung der Gemeinschaftsflächen im Haus,</Polozka>
        <Polozka>Abfuhr von Abwasser und Reinigung von Sammelgruben,</Polozka>
        <Polozka>Empfang von Rundfunk- und Fernsehsignal,</Polozka>
        <Polozka>Betrieb und Reinigung von Schornsteinen,</Polozka>
        <Polozka>Abfuhr des Hausmülls.</Polozka>
      </Seznam>
      <P>
        Die Aufzählung ist beispielhaft, Sie können also auch weitere Leistungen vereinbaren. Es muss sich aber wirklich um eine
        Leistung handeln, die der Mieter verbraucht, nicht um Kosten für das Eigentum am Haus. Das Gesetz sagt dazu
        in <Zakon>§ 2 Buchst. d)</Zakon> ausdrücklich, dass <strong>Revisionen von Anlagen und Bestandteilen des Hauses,
        Abschreibungen des Hauses und ähnliche Posten</strong> keine Kosten für Nebenleistungen sind.
      </P>
      <Tabulka
        hlavicka={['Nebenleistung, darf in die Vorauszahlungen', 'Eigentümerkosten, gehören nicht in die Vorauszahlungen']}
        radky={[
          ['Wärme und Warmwasser', 'Beitrag zum Reparaturfonds (für die Hausverwaltung)'],
          ['Kaltwasser und Abwasser', 'Verwaltervergütung, Vergütung des SVJ-Vorstands'],
          ['Aufzug (Betrieb)', 'Gebäudeversicherung'],
          ['Reinigung und Beleuchtung der Gemeinschaftsflächen', 'Grundsteuer'],
          ['Müllabfuhr', 'Revisionen, Abschreibungen, Reparaturen des Hauses'],
          ['Gemeinschaftsantenne, Schornstein', 'Kosten für Erstellung und Zustellung der Abrechnung'],
        ]}
      />
      <P>
        Auch der letzte Posten rechts folgt aus dem Gesetz: Nach <Zakon>§ 7 Abs. 4 des Gesetzes Nr. 67/2013 Slg.</Zakon> dürfen
        die Kosten für Erstellung und Zustellung der Abrechnung nicht in die Kosten der Nebenleistungen einfließen. Wenn Sie für
        die Abrechnung eine Firma bezahlen, sind das Ihre Kosten.
      </P>

      <H2 id="zakaz">Warum man es nicht „zu den Vorauszahlungen packen“ kann</H2>
      <P>
        Entscheidend ist <Zakon>§ 2251 des Bürgerlichen Gesetzbuchs</Zakon>. Der Mieter zahlt die Miete und zusammen damit die
        Vorauszahlungen oder Kosten für Nebenleistungen, die Sie bereitstellen. Und Absatz 2 ergänzt, dass
        <strong> der Vermieter vom Mieter keine anderen Leistungen verlangen darf</strong>, weder in Form einer Einlage noch auf
        andere Weise.
      </P>
      <P>
        Der Mieter darf Ihnen also nur zwei Arten von Geld zahlen:
      </P>
      <Seznam>
        <Polozka>
          <strong><OdkazHeslo slug="najemne">Die Miete</OdkazHeslo></strong> (nájemné), deren Höhe Sie vereinbaren.
          Das ist Ihr Geld, Sie rechnen davon nichts ab und versteuern es.
        </Polozka>
        <Polozka>
          <strong><OdkazHeslo slug="zalohy-na-sluzby">Vorauszahlungen auf Nebenleistungen</OdkazHeslo></strong> (zálohy na služby),
          die Sie einmal jährlich nach den tatsächlichen Kosten abrechnen. Ein Guthaben zahlen Sie zurück, eine Nachzahlung
          fordern Sie ein.
        </Polozka>
      </Seznam>
      <P>
        Reparaturfonds, Hausverwaltung und Versicherung sind kein Verbrauch des Mieters, sondern Pflege des Eigentums, das Ihnen
        gehört. Dazu gehört auch Ihre Pflicht nach <Zakon>§ 2257 des Bürgerlichen Gesetzbuchs</Zakon>, Wohnung und Haus in einem
        gebrauchsfähigen Zustand zu erhalten. Der Mieter zahlt nur die laufende Instandhaltung
        und <OdkazClanek slug="drobne-opravy">Kleinreparaturen</OdkazClanek>.
      </P>
      <P>
        Die Grundsteuer (daň z nemovitých věcí) zahlt laut Gesetz der Eigentümer. Sie dem Mieter als gesonderte Zahlung
        weiterzuberechnen, geht aus demselben Grund nicht wie beim Reparaturfonds.
      </P>

      <H2 id="predpis">Wie Sie die Vorschreibung der Eigentümergemeinschaft aufteilen</H2>
      <P>
        Die Vorschreibung (předpis) der Gemeinschaft oder des Verwalters enthält meist beides auf einmal. Ein Teil sind Beiträge
        zur <OdkazHeslo slug="svj">Hausverwaltung</OdkazHeslo> nach <Zakon>§ 1180 des Bürgerlichen Gesetzbuchs</Zakon>, ein Teil
        Vorauszahlungen auf Nebenleistungen. Die <Zakon>Regierungsverordnung Nr. 366/2013 Slg.</Zakon> zählt dabei auch die
        Gebäudeversicherung ausdrücklich zu den Verträgen, die im Rahmen der Hausverwaltung geschlossen werden.
      </P>
      <Ramecek druh="priklad">
        <p>
          <strong>Monatliche Vorschreibung der Eigentümergemeinschaft: 4.200 CZK.</strong>
        </p>
        <p>
          <strong>Eigentümerkosten:</strong> Reparaturfonds 1.800 + Vergütung von Verwalter und Vorstand 250
          + Gebäudeversicherung 150 = <strong>2.200 CZK</strong>. Die bleiben bei Ihnen, jährlich 26.400 CZK.
        </p>
        <p>
          <strong>Nebenleistungen:</strong> Wärme 1.200 + Wasser 500 + Aufzug 100 + Reinigung 120 + Beleuchtung
          und Antenne 80 = <strong>2.000 CZK</strong>. Das sind die Vorauszahlungen, die Sie vom Mieter verlangen
          und ihm einmal jährlich abrechnen.
        </p>
        <p>
          Zahlt der Mieter 15.000 CZK Miete und 2.000 CZK Vorauszahlungen, geht die Rechnung sauber auf. Reparaturfonds
          und Verwaltung stecken so in der Miete, wie Sie sie kalkulieren. Der Mieter weiß aus dem Vertrag genau, wofür
          er zahlt.
        </p>
      </Ramecek>
      <P>
        Ändert die Eigentümergemeinschaft die Vorauszahlungen auf Nebenleistungen, können Sie die Vorauszahlungen des Mieters
        ändern. Nach <Zakon>§ 4 Abs. 4 des Gesetzes Nr. 67/2013 Slg.</Zakon> geht das in dem Umfang, der der Preisänderung der
        Leistung entspricht, oder aus anderen berechtigten Gründen, und zwar frühestens ab dem Monat nach Zustellung einer
        schriftlichen, ordentlich begründeten Mitteilung. Für eine Erhöhung des Reparaturfonds gilt diese Regel nicht, weil er
        keine Nebenleistung ist. Wie Sie die Abrechnung erstellen, beschreibt der Artikel
        zur <OdkazClanek slug="vyuctovani-sluzeb">Nebenkostenabrechnung</OdkazClanek>.
      </P>

      <H2 id="soud">Was das Oberste Gericht zum Reparaturfonds gesagt hat</H2>
      <P>
        Das Oberste Gericht (Nejvyšší soud) hat sich mit dem Thema im Urteil vom 6. 11. 2025,
        Az. <strong>26 Cdo 331/2025</strong>, befasst. Es ging um die Untermiete einer Genossenschaftswohnung. Die Untermieter
        zahlten neben der Untermiete auch Vorauszahlungen, in denen der Reparaturfonds und Zahlungen an die Genossenschaft
        für den Hausbetrieb versteckt waren. Später klagten sie das Geld zurück, und die Gerichte erster und zweiter Instanz
        gaben ihnen mit der Begründung recht, dass es sich nicht um Nebenleistungen handle.
      </P>
      <P>
        Das Oberste Gericht hob diese Urteile auf und verwies die Sache zur erneuten Verhandlung zurück. Aus der Begründung:
      </P>
      <Seznam>
        <Polozka>
          Zahlungen in den Reparaturfonds und für den Hausbetrieb <strong>sind keine Nebenleistungen</strong> im Sinne des
          Gesetzes Nr. 67/2013 Slg., obwohl die Aufzählung der Leistungen beispielhaft ist.
        </Polozka>
        <Polozka>
          Wenn die Parteien es vereinbaren, können sie <strong>Teil der Untermiete</strong> sein, nicht Zahlungen für
          Nebenleistungen.
        </Polozka>
        <Polozka>
          Eine falsche Bezeichnung im Vertrag bedeutet für sich genommen nicht, dass die Vereinbarung unwirksam ist. Entscheidend
          ist der tatsächliche Wille der Parteien, also ob die Untermieter wussten, dass sie den Reparaturfonds zahlen.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Das Urteil betrifft die Untermiete einer Genossenschaftswohnung, bei der die Parteien mehr Vertragsfreiheit haben. Bei
          einer gewöhnlichen Wohnungsmiete vom Eigentümer gilt zusätzlich das Verbot anderer Zahlungen nach § 2251 des
          Bürgerlichen Gesetzbuchs. Nehmen Sie aus dem Urteil deshalb nicht mit, dass „nichts passiert, wenn man es falsch
          benennt“. Nehmen Sie mit, dass der Reparaturfonds nicht zu den Nebenleistungen gehört und dass der sichere Weg ist,
          ihn ausdrücklich in der Miete zu haben.
        </p>
      </Ramecek>

      <H2 id="najemne">Wie Sie die Kosten legal in die Miete einrechnen</H2>
      <H3>Bei einem neuen Vertrag</H3>
      <P>
        Bei einem neuen Vertrag ist die Höhe der Miete Verhandlungssache. Rechnen Sie Ihre jährlichen Eigentümerkosten zusammen,
        also Reparaturfonds, Verwaltung, Versicherung, Grundsteuer und eine Rücklage für Reparaturen, und lassen Sie sie in den
        Betrag einfließen, den Sie verlangen. Wie Sie zu einer vernünftigen Zahl kommen, behandelt der Artikel
        zur <OdkazClanek slug="vyse-najemneho">Höhe der Miete</OdkazClanek>, und die Rendite prüfen Sie
        im <OdkazKalkulacka slug="vynos-z-pronajmu">Mietrendite-Rechner</OdkazKalkulacka>.
      </P>
      <Ramecek druh="vzor">
        <p>
          „Die Miete beträgt 15.000 CZK monatlich. Die Miete umfasst auch die Kosten des Vermieters für die Hausverwaltung,
          insbesondere den Beitrag zum Reparaturfonds, die Verwaltervergütung und die Gebäudeversicherung. Neben der Miete zahlt
          der Mieter monatliche Vorauszahlungen auf Nebenleistungen in Höhe von 2.000 CZK, die der Vermieter nach dem Gesetz
          Nr. 67/2013 Slg. abrechnet.“
        </p>
      </Ramecek>
      <P>
        Die Bestandteile der Miete müssen Sie im Vertrag nicht aufschlüsseln. Tun Sie es doch, weiß der Mieter genau, wofür er
        zahlt, und Sie beugen späteren Diskussionen vor. Den Reparaturfonds setzen Sie aber nie in die Tabelle der
        Vorauszahlungen auf Nebenleistungen.
      </P>
      <H3>Während des Mietverhältnisses</H3>
      <P>
        Hebt die Eigentümergemeinschaft den Reparaturfonds während eines laufenden Vertrags an, können Sie die Differenz nicht
        einfach den Vorauszahlungen zuschlagen. Es bleiben die Wege zur Mieterhöhung:
      </P>
      <Seznam>
        <Polozka>
          <strong>Klausel im Vertrag.</strong> Nach <Zakon>§ 2248 des Bürgerlichen Gesetzbuchs</Zakon> können Sie eine jährliche
          Mieterhöhung vereinbaren, typischerweise um die Inflation. Deshalb lohnt es sich, sie zu haben.
        </Polozka>
        <Polozka>
          <strong>Vorschlag nach § 2249 des Bürgerlichen Gesetzbuchs.</strong> Wenn eine Erhöhung weder vereinbart noch
          ausgeschlossen ist, können Sie schriftlich eine Erhöhung bis zur ortsüblichen Vergleichsmiete vorschlagen, höchstens
          jedoch um 20 % in drei Jahren und frühestens 12 Monate nach der letzten Erhöhung.
        </Polozka>
        <Polozka>
          <strong>Nach baulichen Maßnahmen nach § 2250 des Bürgerlichen Gesetzbuchs.</strong> Wenn Maßnahmen die Wohnung oder
          das Haus dauerhaft verbessern oder Energie sparen, können Sie eine Erhöhung um höchstens 10 % der zweckmäßig
          aufgewendeten Kosten pro Jahr vereinbaren.
        </Polozka>
        <Polozka>
          <strong>Vereinbarung.</strong> Erklären Sie dem Mieter, was sich geändert hat, und setzen Sie einen
          <OdkazClanek slug="dodatek-ke-smlouve"> Nachtrag</OdkazClanek> auf.
        </Polozka>
      </Seznam>
      <P>
        Das genaue Vorgehen samt Fristen finden Sie im Artikel
        zur <OdkazClanek slug="zvyseni-najmu">Mieterhöhung</OdkazClanek>.
      </P>

      <H2 id="hrozi">Was droht, wenn Sie es als Nebenleistung abrechnen</H2>
      <Seznam>
        <Polozka>
          <strong>Rückforderungsanspruch.</strong> Was der Mieter ohne Rechtsgrund gezahlt hat, kann er als ungerechtfertigte
          Bereicherung nach <Zakon>§ 2991 des Bürgerlichen Gesetzbuchs</Zakon> zurückverlangen. Die Verjährungsfrist beträgt
          drei Jahre ab dem Zeitpunkt, zu dem er davon erfahren hat oder hätte erfahren müssen, höchstens jedoch zehn Jahre ab
          der Bereicherung. Bei vorsätzlicher Bereicherung bis zu fünfzehn Jahre (<Zakon>§ 629 und § 638 des Bürgerlichen
          Gesetzbuchs</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Fehlerhafte Abrechnung.</strong> Die Nebenkostenabrechnung muss die tatsächlichen Kosten nach den einzelnen
          Leistungen enthalten. Der Reparaturfonds hat darin nichts zu suchen, und der Mieter kann gegen die Abrechnung
          Einwände nach § 8 des Gesetzes Nr. 67/2013 Slg. erheben.
        </Polozka>
        <Polozka>
          <strong>Durcheinander bei den Steuern.</strong> Das Geld für den Reparaturfonds ist Ihre Mieteinnahme, und der
          Reparaturfonds, den Sie an die Eigentümergemeinschaft zahlen, ist Ihre Ausgabe. Haben Sie ihn unter den
          Vorauszahlungen, gerät das in der Steuererklärung leicht durcheinander. Wie man den Reparaturfonds geltend macht,
          erklärt der Artikel zu den <OdkazClanek slug="vydaje-z-pronajmu">tatsächlichen Ausgaben bei der Vermietung</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Wenn Sie den Reparaturfonds bisher in den Vorauszahlungen abgerechnet haben, korrigieren Sie das ab dem nächsten
        Abrechnungszeitraum. Vereinbaren Sie mit dem Mieter einen Nachtrag, in dem sich der Gesamtbetrag nicht ändert, nur der
        Reparaturfonds wandert aus den Vorauszahlungen in die Miete. Der Mieter zahlt nichts drauf, und Ihr Vertrag ist in
        Ordnung.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio hat jede monatliche Zahlung eine Vorschreibung mit Miete und Vorauszahlungen getrennt. Die jährliche
          Nebenkostenabrechnung rechnet dann nur mit den Vorauszahlungen und wird als Beleg für den Mieter erstellt,
          einschließlich einer empfohlenen neuen Vorauszahlung für das nächste Jahr.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. Dezember 2026" zdroje={META.zdroje} />
    </>
  )
}
