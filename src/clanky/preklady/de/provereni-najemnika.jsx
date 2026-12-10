import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'provereni-najemnika',
  nadpis: 'Mieter vor der Unterschrift prüfen in Tschechien — und wo die Grenzen liegen',
  perex: 'Was Sie kostenlos prüfen können, welche Nachweise Sie verlangen dürfen, warum Sie den Personalausweis nicht ohne Zustimmung kopieren dürfen und wie eine faire Prüfung aussieht, die gute Interessenten nicht abschreckt.',
  tema: 'smlouva',
  datum: '2026-10-05',
  upraveno: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'proc', nadpis: 'Warum es sich lohnt, auch wenn der Mensch einen guten Eindruck macht' },
    { id: 'zdarma', nadpis: 'Was Sie in zehn Minuten kostenlos prüfen' },
    { id: 'doklady', nadpis: 'Welche Nachweise Sie verlangen dürfen' },
    { id: 'obcanka', nadpis: 'Personalausweis: ansehen ja, ohne Zustimmung kopieren nein' },
    { id: 'gdpr', nadpis: 'Was mit den Daten der Abgelehnten geschieht' },
    { id: 'signaly', nadpis: 'Warnsignale bei der Besichtigung' },
    { id: 'postup', nadpis: 'Ein Vorgehen, das seriöse Interessenten nicht abschreckt' },
  ],
  faq: [
    {
      otazka: 'Darf ich vom Interessenten einen Einkommensnachweis verlangen?',
      odpoved: 'Ja, der Einkommensnachweis ist eine legitime Forderung — Sie müssen wissen, ob er sich die Miete leisten kann. Sie können ihn aber nicht von jemandem erzwingen, mit dem Sie bereits einen Vertrag haben, und Sie dürfen den Nachweis nicht länger aufbewahren als nötig.',
    },
    {
      otazka: 'Darf ich den Personalausweis kopieren?',
      odpoved: 'Nur mit nachweisbarer Zustimmung des Inhabers. Das Gesetz über Personalausweise verbietet das Kopieren ohne Zustimmung. Eine Ausnahme gilt zum Beispiel für Immobilienmakler nach den Vorschriften gegen Geldwäsche — ein gewöhnlicher Vermieter hat sie nicht.',
    },
    {
      otazka: 'Wo finde ich heraus, ob gegen den Interessenten eine Zwangsvollstreckung läuft?',
      odpoved: 'Das Insolvenzregister ist öffentlich und kostenlos. Das Zentrale Vollstreckungsregister ist kostenpflichtig, eine Abfrage zu einer bestimmten Person kostet einige Kronen. Beides zeigt Ihnen aber nur, was bereits im System ist.',
    },
    {
      otazka: 'Kann ich einen Interessenten ohne Angabe von Gründen ablehnen?',
      odpoved: 'Sie dürfen sich Ihren Mieter aussuchen. Sie dürfen aber niemanden aus einem Grund ablehnen, den das Antidiskriminierungsgesetz verbietet — also wegen Rasse, ethnischer Herkunft, Geschlecht, Alter, Behinderung, Religion oder sexueller Orientierung.',
    },
    {
      otazka: 'Lohnt es sich, einen Bürgen zu verlangen?',
      odpoved: 'Bei jungen Interessenten ohne Einkommenshistorie ist das meist sinnvoller als eine höhere Kaution, die das Gesetz ohnehin auf das Dreifache der Monatsmiete begrenzt. Die Bürgschaftserklärung muss schriftlich sein, und der Bürge muss wissen, wozu er sich verpflichtet.',
    },
  ],
  zdroje: ['Gesetz Nr. 328/1999 Slg., über Personalausweise', 'Datenschutz-Grundverordnung (DSGVO)', 'Gesetz Nr. 198/2009 Slg., Antidiskriminierungsgesetz'],
}

export default function ProvereniNajemnika() {
  return (
    <>
      <Perex>
        Der billigste Weg, einen <OdkazClanek slug="neplatici-najemnik">nicht zahlenden
        Mieter</OdkazClanek> zu vermeiden, ist, gar nicht erst mit ihm zu unterschreiben. Die Prüfung ist dabei
        keine Detektivarbeit — das meiste prüfen Sie in zehn Minuten kostenlos. Sie müssen nur wissen,
        wo die Grenze liegt, ab der aus einem vorsichtigen Vermieter jemand wird, der gegen das Recht verstößt.
      </Perex>

      <Shrnuti>
        <li>Das Insolvenzregister ist öffentlich und kostenlos, das Vollstreckungsregister kostet ein paar Kronen.</li>
        <li>Einen Einkommensnachweis dürfen Sie verlangen, den Personalausweis ohne Zustimmung kopieren nicht.</li>
        <li>Löschen Sie die Daten erfolgloser Interessenten, sobald die Wohnung vermietet ist.</li>
        <li>Auswählen dürfen Sie, diskriminieren nicht.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="proc">Warum es sich lohnt, auch wenn der Mensch einen guten Eindruck macht</H2>
      <P>
        Von der ersten ausbleibenden Zahlung bis zur Räumung vergehen selbst mit dem neuen Räumungsbefehl (rozkaz k vyklizení) Monate. Die ganze Zeit zahlen Sie den Reparaturfonds,
        die Energie und die Hypothek, während in der Wohnung jemand wohnt, der Ihnen nichts überweist. Zehn Minuten
        mit den Registern sind dagegen eine günstige Versicherung.
      </P>
      <P>
        Zweitens schützt die Prüfung auch die andere Seite. Wenn der Interessent vorher weiß, dass er die Miete
        samt Energie nur knapp stemmen kann, erspart er sich einen Umzug und Ihnen einen Ausfall.
      </P>

      <H2 id="zdarma">Was Sie in zehn Minuten kostenlos prüfen</H2>
      <Tabulka
        hlavicka={['Wo', 'Was Sie erfahren', 'Was es kostet']}
        radky={[
          ['Insolvenzregister (Insolvenční rejstřík, justice.cz)', 'Laufende oder abgeschlossene Insolvenzverfahren', 'kostenlos'],
          ['Zentrales Vollstreckungsregister (Centrální evidence exekucí)', 'Laufende Zwangsvollstreckungen gegen die Person', 'einige Kronen pro Abfrage'],
          ['Grundbuch (Katastr nemovitostí)', 'Ob der Interessent die Immobilie besitzt, die er angibt', 'kostenlos (Einsichtnahme)'],
          ['Handelsregister (Obchodní rejstřík)', 'Bei Unternehmern Firma, Funktionen und Jahresabschlüsse', 'kostenlos'],
          ['Suchmaschine', 'Öffentlich zugängliche Informationen, die er selbst veröffentlicht hat', 'kostenlos'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Ein sauberes Register heißt nicht, dass alles in Ordnung ist — es zeigt nur, was bereits
          im System angekommen ist. Schulden beim Vermieter vom letzten Jahr stehen in keinem Register.
        </p>
      </Ramecek>

      <H2 id="doklady">Welche Nachweise Sie verlangen dürfen</H2>
      <Seznam>
        <Polozka><strong>Einkommensbestätigung</strong> vom Arbeitgeber oder bei Selbstständigen die Steuererklärung. Eine legitime Forderung — Sie müssen wissen, ob er sich die Miete leisten kann.</Polozka>
        <Polozka><strong>Kontoauszug</strong> mit dem eingehenden Gehalt. Alles andere darf der Interessent schwärzen; Sie interessiert nur das regelmäßige Einkommen.</Polozka>
        <Polozka><strong>Referenz des vorherigen Vermieters</strong> — Kontakt und Einverständnis, dass Sie nachfragen.</Polozka>
        <Polozka><strong>Einen Bürgen</strong> bei Interessenten ohne Einkommenshistorie, typischerweise Studierenden.</Polozka>
      </Seznam>
      <P>
        Eine Faustregel für das Verhältnis von Einkommen und Miete: Die gesamten monatlichen Wohnkosten einschließlich
        <OdkazHeslo slug="zalohy-na-sluzby"> Nebenkostenvorauszahlungen</OdkazHeslo> sollten etwa
        ein Drittel bis vierzig Prozent des Nettoeinkommens des Haushalts nicht übersteigen. Das ist keine gesetzliche Regel,
        nur Erfahrung — oberhalb dieser Grenze genügt eine unerwartete Ausgabenwelle, und die Miete bleibt liegen.
      </P>

      <H2 id="obcanka">Personalausweis: ansehen ja, ohne Zustimmung kopieren nein</H2>
      <P>
        Für den Vertrag brauchen Sie Name, Geburtsdatum und Adresse. Diese Angaben dürfen Sie vom Ausweis abschreiben
        und die Identität durch Ansehen überprüfen. <strong>Eine Kopie oder ein Foto des Personalausweises
        (občanský průkaz) dürfen Sie aber nur mit nachweisbarer Zustimmung des Inhabers anfertigen</strong> — das Gesetz über
        Personalausweise verbietet es sonst.
      </P>
      <P>
        Eine Ausnahme gilt für Stellen, die unter die Vorschriften gegen Geldwäsche fallen, also zum Beispiel
        Immobilienmakler. Ein Vermieter, der seine eigene Wohnung vermietet, gehört nicht dazu.
      </P>
      <Ramecek druh="pozor">
        <p>
          Eine Zustimmung „per Häkchen in der E-Mail“ ist keine nachweisbare Zustimmung. Und selbst wenn Sie sie haben,
          gilt weiterhin: Die Kopie dürfen Sie nur so lange aufbewahren, wie Sie sie für etwas brauchen — was nach
          der Vertragsunterzeichnung in der Regel nicht mehr der Fall ist.
        </p>
      </Ramecek>

      <H2 id="gdpr">Was mit den Daten der Abgelehnten geschieht</H2>
      <P>
        Sobald Sie Namen, Telefonnummern, Einkommen und Referenzen sammeln, verarbeiten Sie personenbezogene Daten und sind
        deren Verantwortlicher. Beim ausgewählten Mieter haben Sie die Rechtsgrundlage im Vertrag. Bei erfolglosen
        Interessenten haben Sie aber keinen Grund, deren Unterlagen weiter aufzubewahren.
      </P>
      <Seznam>
        <Polozka>Nach der Vermietung der Wohnung <strong>löschen</strong> Sie Lebensläufe, Einkommensnachweise und Ausweisfotos der erfolglosen Interessenten.</Polozka>
        <Polozka>Behalten Sie höchstens Name und Kontakt, und das nur, wenn der Interessent gesagt hat, dass Sie ihn beim nächsten Mal ansprechen dürfen.</Polozka>
        <Polozka>Geben Sie die Daten der Interessenten an niemanden weiter — auch nicht in einer Immobiliengruppe in sozialen Netzwerken.</Polozka>
      </Seznam>
      <P>
        Ausführlicher gehe ich darauf im Artikel <OdkazClanek slug="gdpr-pronajimatel">DSGVO für Vermieter</OdkazClanek> ein.
      </P>

      <H2 id="signaly">Warnsignale bei der Besichtigung</H2>
      <Seznam>
        <Polozka><strong>Eile.</strong> „Ich muss morgen einziehen und zahle bar ein halbes Jahr im Voraus“ ist ein Klassiker, der schlecht endet.</Polozka>
        <Polozka><strong>Verweigerung jeglicher Nachweise</strong> ohne Erklärung. Einen Einkommensnachweis vorzulegen ist keine Beleidigung.</Polozka>
        <Polozka><strong>Widersprüche in der Geschichte</strong> — ein anderer Job in der E-Mail als bei der Besichtigung.</Polozka>
        <Polozka><strong>Ausweichende Antwort darauf, wie viele Personen in der Wohnung leben werden.</strong> Die Personenzahl beeinflusst die Vorauszahlungen und die Abnutzung.</Polozka>
        <Polozka><strong>Druck auf einen Vertrag ohne Übergabeprotokoll</strong> oder auf „Papierkram später“.</Polozka>
      </Seznam>
      <P>
        Keines davon bedeutet für sich allein ein Problem. Zwei oder mehr zusammen verdienen aber Aufmerksamkeit.
      </P>

      <H2 id="postup">Ein Vorgehen, das seriöse Interessenten nicht abschreckt</H2>
      <Seznam cislovany>
        <Polozka><strong>Schreiben Sie schon in die Anzeige, was Sie verlangen werden.</strong> Wer damit ein Problem hat, kommt nicht — und spart beiden Zeit.</Polozka>
        <Polozka><strong>Fragen Sie bei der Besichtigung nach praktischen Dingen</strong>: wer in der Wohnung wohnen wird, ab wann, wie lange, wo er arbeitet.</Polozka>
        <Polozka><strong>Prüfen Sie die Register nach der Besichtigung</strong> bei dem Interessenten, mit dem Sie weitermachen wollen. Nicht bei allen — dafür haben Sie keinen Grund.</Polozka>
        <Polozka><strong>Fordern Sie Nachweise erst an, wenn Sie sich entschieden haben.</strong> Sammeln Sie keine Dokumente von zehn Leuten.</Polozka>
        <Polozka><strong>Erstellen Sie ein <OdkazClanek slug="predavaci-protokol">Übergabeprotokoll</OdkazClanek></strong> und den Vertrag nach der <OdkazClanek slug="najemni-smlouva">Checkliste</OdkazClanek>.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Ihren Mieter dürfen Sie frei wählen. Sie dürfen aber niemanden wegen Rasse, ethnischer
          Herkunft, Geschlecht, Alter, Behinderung, Religion oder sexueller Orientierung ablehnen —
          das verbietet das Antidiskriminierungsgesetz.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Sobald der Mieter unterschrieben hat, haben Sie in Housio an einem Ort seinen Kontakt, den Vertrag, die Kaution
          und den Zahlungsplan — und sehen ab dem ersten Monat, ob er pünktlich zahlt. Genau diese regelmäßige
          Kontrolle, nicht die Prüfung vor der Unterschrift, deckt ein Problem am frühesten auf.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. Dezember 2026" zdroje={META.zdroje} />
    </>
  )
}
