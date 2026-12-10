import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'gdpr-pronajimatel',
  nadpis: 'DSGVO für Vermieter in Tschechien: was Sie über Mieter wissen dürfen',
  perex: 'Ein Vermieter ist Verantwortlicher für personenbezogene Daten, auch wenn er nur eine Wohnung hat. Was Sie erheben dürfen, auf welcher Grundlage, wie lange Sie es aufbewahren und was Sie tun, wenn der Mieter die Löschung verlangt.',
  tema: 'provoz',
  datum: '2026-10-05',
  minut: 8,
  sekce: [
    { id: 'spravce', nadpis: 'Ja, auch Sie sind Verantwortlicher' },
    { id: 'zaklad', nadpis: 'Auf welcher Grundlage Sie Daten verarbeiten' },
    { id: 'co', nadpis: 'Was Sie erheben dürfen und was zu viel ist' },
    { id: 'jak-dlouho', nadpis: 'Wie lange Sie was aufbewahren' },
    { id: 'prava', nadpis: 'Die Rechte des Mieters und wie Sie damit umgehen' },
    { id: 'prakticky', nadpis: 'Was Sie praktisch tun sollten' },
  ],
  faq: [
    {
      otazka: 'Gilt die DSGVO auch für Vermieter mit nur einer Wohnung?',
      odpoved: 'Ja. Die Ausnahme für rein persönliche Tätigkeiten greift bei der Vermietung nicht — es ist eine wirtschaftliche Tätigkeit. Der Umfang der Pflichten richtet sich aber danach, wie viele Daten Sie verarbeiten; bei einer Wohnung geht es um ein paar Seiten, nicht um ein Managementsystem.',
    },
    {
      otazka: 'Brauche ich vom Mieter eine Einwilligung zur Datenverarbeitung?',
      odpoved: 'In der Regel nicht. Die für den Vertrag nötigen Daten verarbeiten Sie zur Vertragserfüllung, Steuerbelege aufgrund einer rechtlichen Verpflichtung. Eine Einwilligung brauchen Sie nur für alles darüber hinaus — typischerweise für eine Kopie des Personalausweises oder für Marketing.',
    },
    {
      otazka: 'Brauche ich einen Auftragsverarbeitungsvertrag mit der Software, in der ich meine Mieter führe?',
      odpoved: 'Wenn der Anbieter für Sie personenbezogene Daten verarbeitet, ja. Ein seriöser Anbieter stellt ihn auf Anfrage bereit — bei Housio steht er auf der Website zum Download.',
    },
    {
      otazka: 'Was, wenn der Mieter die Löschung seiner Daten verlangt?',
      odpoved: 'Das Recht auf Löschung ist nicht absolut. Solange der Vertrag besteht oder Fristen für Steuerbelege und mögliche Ansprüche laufen, müssen Sie die Daten nicht löschen — Sie müssen aber antworten und erklären, warum.',
    },
    {
      otazka: 'Darf ich die Wohnung mit den Sachen des Mieters fotografieren und die Fotos ins Inserat stellen?',
      odpoved: 'Fotos der Wohnung mit persönlichen Gegenständen, Fotos oder Dokumenten des Mieters gehören nicht ins Inserat. Vereinbaren Sie das Fotografieren vorab und fotografieren Sie eine leere oder aufgeräumte Wohnung ohne persönliche Gegenstände.',
    },
  ],
  zdroje: ['Verordnung (EU) 2016/679 (DSGVO)', 'Gesetz Nr. 110/2019 Slg., über die Verarbeitung personenbezogener Daten'],
}

export default function GdprPronajimatel() {
  return (
    <>
      <Perex>
        Sobald Sie Namen, Geburtsnummer (rodné číslo) und Telefonnummer des Mieters notieren, verarbeiten Sie
        personenbezogene Daten und sind deren Verantwortlicher. Das bedeutet keine Woche Papierkram — bei einer
        Wohnung geht es um ein paar Entscheidungen, die Sie einmal treffen und an die Sie sich dann halten.
      </Perex>

      <Shrnuti>
        <li>Vermietung ist eine wirtschaftliche Tätigkeit, die Ausnahme für den persönlichen Gebrauch gilt also nicht.</li>
        <li>Für die Daten im Vertrag brauchen Sie keine Einwilligung — Vertragserfüllung und rechtliche Verpflichtung genügen.</li>
        <li>Eine Kopie des Personalausweises nicht ohne Einwilligung, und meist brauchen Sie sie auch gar nicht.</li>
        <li>Löschen Sie die Daten erfolgloser Interessenten, sobald die Wohnung vermietet ist.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="spravce">Ja, auch Sie sind Verantwortlicher</H2>
      <P>
        Die DSGVO (in Tschechien GDPR) gilt nicht für Tätigkeiten rein persönlicher Natur — aber die Vermietung einer
        Wohnung ist eine wirtschaftliche Tätigkeit, auf diese Ausnahme können Sie sich also nicht berufen.
        Verantwortlicher (správce) ist, wer über Zweck und Mittel der Verarbeitung entscheidet. Bei der Miete
        sind das Sie: Sie entscheiden, was Sie über den Mieter wissen und warum.
      </P>
      <P>
        Der Umfang der Pflichten richtet sich aber danach, was Sie verarbeiten. Ein Vermieter einer einzigen
        Wohnung braucht weder einen Datenschutzbeauftragten noch ein Verzeichnis von Verarbeitungstätigkeiten in
        der Form, wie es eine Bank führt. Er muss wissen,
        <strong> was</strong> er hat, <strong>warum</strong> er es hat und <strong>wie lange</strong> er es haben wird.
      </P>

      <H2 id="zaklad">Auf welcher Grundlage Sie Daten verarbeiten</H2>
      <Tabulka
        hlavicka={['Was', 'Rechtsgrundlage', 'Einwilligung nötig?']}
        radky={[
          ['Name, Geburtsdatum, Adresse im Vertrag', 'Vertragserfüllung', 'nein'],
          ['Kontonummer und Zahlungshistorie', 'Vertragserfüllung', 'nein'],
          ['Steuerbelege und Zahlungsbestätigungen', 'rechtliche Verpflichtung', 'nein'],
          ['Einkommensnachweis vor der Unterzeichnung', 'vorvertragliche Maßnahmen', 'nein'],
          ['Kopie des Personalausweises', 'Einwilligung (sonst gesetzlich verboten)', 'ja'],
          ['Zusendung von Angeboten und Neuigkeiten', 'Einwilligung', 'ja'],
        ]}
      />
      <P>
        Da Sie die meisten Daten aufgrund des Vertrags und des Gesetzes verarbeiten, <strong>verlangen Sie vom
        Mieter überhaupt keine Einwilligung</strong>. Das würde entgegenkommend wirken, würde Ihnen das Leben aber
        tatsächlich erschweren — eine Einwilligung lässt sich jederzeit widerrufen, und dann könnten Sie nicht
        einmal den Vertrag führen, den Sie unterschrieben haben.
      </P>

      <H2 id="co">Was Sie erheben dürfen und was zu viel ist</H2>
      <H3>Brauchen Sie</H3>
      <Seznam>
        <Polozka>Vor- und Nachname, Geburtsdatum, Adresse des ständigen Wohnsitzes — für den Vertrag.</Polozka>
        <Polozka>Telefon und E-Mail — für Kommunikation und Zustellung.</Polozka>
        <Polozka>Kontonummer — zum Zuordnen von Zahlungen und zur Rückzahlung der <OdkazHeslo slug="jistota">Kaution</OdkazHeslo>.</Polozka>
        <Polozka>Personenzahl in der Wohnung — wegen der Vorauszahlungen und der <OdkazHeslo slug="rozuctovani">Kostenumlage</OdkazHeslo>.</Polozka>
      </Seznam>
      <H3>Brauchen Sie nicht</H3>
      <Seznam>
        <Polozka>Die Geburtsnummer, sofern sie nicht eine bestimmte Vorschrift verlangt. In einen Mietvertrag gehört sie nicht.</Polozka>
        <Polozka>Eine Kopie des Personalausweises, Gesundheitsunterlagen oder einen Strafregisterauszug.</Polozka>
        <Polozka>Angaben zu Gesundheit, Religion oder politischen Ansichten — das sind besondere Kategorien von Daten mit strengeren Regeln.</Polozka>
        <Polozka>Fotos der Wohnung mit persönlichen Gegenständen des Mieters.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Eine Kamera, die auf Gemeinschaftsflächen oder die Wohnungstür gerichtet ist, ist ein eigenes Kapitel.
          Erfasst sie einen Bereich, in dem sich Menschen bewegen, handelt es sich um eine Verarbeitung
          personenbezogener Daten mit allem, was dazugehört — einschließlich Hinweisschild und Prüfung, ob sie
          überhaupt angemessen ist.
        </p>
      </Ramecek>

      <H2 id="jak-dlouho">Wie lange Sie was aufbewahren</H2>
      <Tabulka
        hlavicka={['Dokument', 'Wie lange', 'Warum']}
        radky={[
          ['Mietvertrag und Nachträge', 'für die Dauer des Mietverhältnisses und danach für die Verjährungsfristen', 'mögliche Ansprüche aus dem Mietverhältnis'],
          ['Abrechnungen und Belege dazu', 'einige Jahre nach der Abwicklung', 'Reklamationen und Streitigkeiten'],
          ['Steuerbelege', 'nach den Steuervorschriften, bei der Mehrwertsteuer 10 Jahre', 'rechtliche Verpflichtung'],
          ['Übergabeprotokoll und Fotos', 'bis zur Abrechnung der Kaution, besser länger', 'Nachweis von Schäden'],
          ['Unterlagen erfolgloser Interessenten', 'nach der Vermietung der Wohnung löschen', 'kein weiterer Grund, sie zu behalten'],
        ]}
      />
      <P>
        Die letzte Zeile wird am häufigsten vergessen. Ein Ordner mit zehn Lebensläufen und Einkommensnachweisen
        aus dem Inserat vom letzten Jahr ist ein unnötiges Risiko.
      </P>

      <H2 id="prava">Die Rechte des Mieters und wie Sie damit umgehen</H2>
      <Seznam>
        <Polozka><strong>Auskunft</strong> — auf Anfrage sagen Sie ihm, was Sie über ihn führen und warum.</Polozka>
        <Polozka><strong>Berichtigung</strong> falscher Angaben.</Polozka>
        <Polozka><strong>Löschung</strong> — aber nur dort, wo Sie keinen anderen Grund für die Aufbewahrung haben. Solange der Vertrag besteht oder Fristen für Steuerbelege laufen, müssen Sie nicht löschen.</Polozka>
        <Polozka><strong>Widerspruch</strong> gegen eine Verarbeitung, die auf berechtigtem Interesse beruht.</Polozka>
      </Seznam>
      <P>
        Auf eine Anfrage müssen Sie antworten, und zwar ohne unnötigen Aufschub, spätestens innerhalb eines
        Monats. Die Antwort kann auch eine Erklärung sein, warum eine Löschung jetzt nicht möglich ist — Schweigen
        aber nicht.
      </P>

      <H2 id="prakticky">Was Sie praktisch tun sollten</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Schreiben Sie eine einseitige Datenschutzinformation</strong> und legen Sie sie dem Vertrag bei:
          wer Verantwortlicher ist, welche Daten, warum, wie lange, an wen Sie sie weitergeben und welche Rechte
          der Mieter hat.
        </Polozka>
        <Polozka>
          <strong>Prüfen Sie, was Sie eigentlich haben.</strong> E-Mail, Telefon, Schublade, Cloud. Was keinen
          Grund hat, löschen Sie.
        </Polozka>
        <Polozka>
          <strong>Klären Sie, an wen Sie Daten weitergeben.</strong> Hausverwaltung, Buchhalter, Software — mit
          jedem, der für Sie Daten verarbeitet, sollten Sie einen <OdkazHeslo slug="svj">Auftragsverarbeitungsvertrag</OdkazHeslo> haben.
        </Polozka>
        <Polozka>
          <strong>Nutzen Sie für Verträge keinen öffentlichen Speicher ohne Passwort</strong> und schicken Sie
          Scans von Dokumenten nicht über ungeprüfte Kanäle.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio bietet einen Auftragsverarbeitungsvertrag zum Download und listet auf der Sicherheitsseite alle
          Auftragsverarbeiter auf und was wo läuft. Verlangt ein Mieter eine Übersicht seiner Daten, ziehen Sie
          sie per Export der Immobilie heraus; soll ein Konto gelöscht werden, geht das auch ohne Anmeldung über
          einen öffentlichen Antrag.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5. Oktober 2026" zdroje={META.zdroje} />
    </>
  )
}
