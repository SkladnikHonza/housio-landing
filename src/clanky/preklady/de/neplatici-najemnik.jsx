import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'neplatici-najemnik',
  nadpis: 'Mieter zahlt nicht (Tschechien): Schritt für Schritt von der Mahnung zur Vollstreckung',
  perex: 'Was Sie gleich in der ersten Woche tun, wann Sie sich um die Kündigung kümmern, wie die Schuld von drei Monatsmieten berechnet wird und was Sie vermeiden sollten, damit Sie vom Geschädigten nicht zu demjenigen werden, der gegen das Recht verstößt.',
  tema: 'problemy',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'tyden', nadpis: 'Erste Woche: Erinnerung statt Schweigen' },
    { id: 'mesic', nadpis: 'Zweiter Monat: schriftliche Aufforderung und Ratenplan' },
    { id: 'tri', nadpis: 'Drei Monate Schulden: Kündigung' },
    { id: 'jistota', nadpis: 'Wann Sie auf die Kaution zugreifen' },
    { id: 'soud', nadpis: 'Klage, Zahlungsbefehl und Vollstreckung' },
    { id: 'vyklizeni', nadpis: 'Der neue Räumungsbefehl (seit 2026)' },
    { id: 'nesmis', nadpis: 'Was Sie niemals tun dürfen' },
    { id: 'prevence', nadpis: 'Wie Sie es beim nächsten Mieter verhindern' },
  ],
  faq: [
    {
      otazka: 'Ab wie vielen Monaten Schulden kann ich ohne Kündigungsfrist kündigen?',
      odpoved: 'Die Nichtzahlung der Miete und der Nebenkosten für mindestens drei Monate bezeichnet das Gesetz ausdrücklich als besonders schwerwiegende Pflichtverletzung. Die Schuld muss nicht aus drei aufeinanderfolgenden Monaten stammen — entscheidend ist ihre Gesamthöhe, die drei Zahlungen entspricht.',
    },
    {
      otazka: 'Muss ich vor der Kündigung eine Aufforderung schicken?',
      odpoved: 'Bei einer Kündigung ohne Kündigungsfrist ja — Sie müssen den Mieter auffordern, den rechtswidrigen Zustand zu beseitigen, also die Schuld zu bezahlen. Ohne belegte Aufforderung hebt das Gericht die Kündigung in der Regel auf.',
    },
    {
      otazka: 'Kann ich die Schuld schon während des Mietverhältnisses mit der Kaution verrechnen?',
      odpoved: 'Die Kaution sichert in erster Linie Schulden bei Beendigung des Mietverhältnisses. Wenn Sie sie früher verwenden wollen, müssen Sie im Vertrag auch vereinbart haben, dass der Mieter sie wieder auffüllt — sonst stehen Sie bis zum Ende des Mietverhältnisses ohne Sicherheit da.',
    },
    {
      otazka: 'Lohnt es sich, die Schuld gerichtlich einzutreiben?',
      odpoved: 'Bei Schulden im Bereich von Zehntausenden meist ja — die Gerichtsgebühr und die Anwaltskosten trägt im Erfolgsfall der Schuldner. Das Problem ist nicht das Urteil, sondern die Durchsetzbarkeit: Bei einem vermögenslosen Schuldner enden Sie mit einem rechtskräftigen Urteil und ohne Geld.',
    },
    {
      otazka: 'Kann ich den Mieter selbst hinaussetzen, wenn sein Mietverhältnis beendet ist?',
      odpoved: 'Nein. Auch nach Beendigung des Mietverhältnisses ist die Räumung Sache des Gerichts und des Gerichtsvollziehers. Eigenmächtige Räumung, Austausch der Schlösser oder Abschalten der Energie sind rechtswidrig und machen Sie schadensersatzpflichtig.',
    },
    {
      otazka: 'Wie schnell bekomme ich den Mieter aus der Wohnung, wenn das Mietverhältnis beendet ist und er nicht auszieht?',
      odpoved: 'Seit dem 1. 1. 2026 kann das Gericht einen Räumungsbefehl ohne Verhandlung erlassen. Mindestens 14 Tage vor Einreichung des Antrags müssen Sie dem Mieter eine schriftliche Aufforderung zur Räumung schicken. Der Mieter hat nach Zustellung des Befehls 15 Tage, um auszuziehen oder Einspruch einzulegen. Legt er keinen Einspruch ein, gilt der Befehl wie ein Urteil und geht direkt in die Vollstreckung. Legt er ihn ein, fällt der Befehl weg und das Gericht verhandelt die Sache regulär.',
    },
  ],
  zdroje: ['§ 2288, § 2291 des Bürgerlichen Gesetzbuchs', 'Gesetz Nr. 99/1963 Slg., Zivilprozessordnung, in der ab 1. 1. 2026 geltenden Fassung (Räumungsbefehl)'],
}

export default function NeplaticiNajemnik() {
  return (
    <>
      <Perex>
        Eine unbezahlte Miete erledigt sich nicht von selbst, und jeder Monat Warten kostet Geld. Die gute Nachricht:
        Das Vorgehen ist recht geradlinig — nur muss die Reihenfolge der Schritte eingehalten werden, sonst scheitert Ihre Kündigung
        vor Gericht und Sie fangen von vorne an.
      </Perex>

      <Shrnuti>
        <li>Melden Sie sich gleich in der ersten Woche, nicht nach einem Monat. Die meisten Schulden entstehen aus Unordnung, nicht aus bösem Willen.</li>
        <li>Alles schriftlich und mit Zustellnachweis — ohne das haben Sie vor Gericht nichts vorzulegen.</li>
        <li>Schulden in Höhe von drei Monatszahlungen sind eine besonders schwerwiegende Verletzung, aber die Aufforderung zur Abhilfe muss vorher kommen.</li>
        <li>Eigenmächtige Räumung oder das Abschalten der Energie macht Sie zu demjenigen, der gegen das Recht verstößt.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="tyden">Erste Woche: Erinnerung statt Schweigen</H2>
      <P>
        Die Zahlung ist drei Tage nach Fälligkeit nicht eingegangen? Schreiben Sie. Keine Drohung, nur ein Satz: Die Zahlung für Oktober
        ist nicht angekommen, hier Kontonummer und Verwendungszweck (variabilní symbol). Die meisten ersten Ausfälle sind ein vergessener
        Dauerauftrag oder ein Jobwechsel — und lassen sich mit einer einzigen Nachricht lösen.
      </P>
      <Ramecek druh="pozor">
        <p>
          Ein sanfter Anfang heißt nicht informell. Auch diese Erinnerung gehört in eine E-Mail oder SMS, nicht nur
          ins Telefonat. Sie müssen später belegen können, dass Sie wiederholt auf die Schuld hingewiesen haben.
        </p>
      </Ramecek>

      <H2 id="mesic">Zweiter Monat: schriftliche Aufforderung und Ratenplan</H2>
      <P>
        Wenn die Schuld in den zweiten Monat übergeht, verschärfen Sie die Form. Schicken Sie per Einschreiben oder über die Datenbox (datová schránka)
        eine Zahlungsaufforderung, die Folgendes enthält:
      </P>
      <Seznam>
        <Polozka>eine Aufstellung der Schuld nach Monaten und Posten (Miete, Vorauszahlungen),</Polozka>
        <Polozka>den Gesamtbetrag und die Kontonummer,</Polozka>
        <Polozka>eine Zahlungsfrist — vernünftig sind 10 bis 15 Tage,</Polozka>
        <Polozka>den Hinweis, dass Sie bei Nichtzahlung das Mietverhältnis beenden und die Schuld eintreiben werden.</Polozka>
      </Seznam>
      <P>
        Wenn der Mieter kommuniziert und einen realistischen Plan hat, lohnt sich ein Ratenplan (splátkový kalendář) — schriftlich,
        mit genauen Terminen und mit der Vereinbarung, dass bei Nichteinhaltung die gesamte Schuld auf einmal fällig wird.
        Gericht und Vollstreckung kosten Zeit, die Sie nicht haben.
      </P>

      <H2 id="tri">Drei Monate Schulden: Kündigung</H2>
      <Tabulka
        hlavicka={['Situation', 'Was Sie tun können', 'Was vorausgehen muss']}
        radky={[
          ['Schulden 1–2 Monate', 'Aufforderung, Ratenplan', 'nichts'],
          ['Schulden 3 Monate und mehr', 'Kündigung ohne Kündigungsfrist', 'nachweisbare Aufforderung zur Abhilfe'],
          ['Wiederholt verspätete Zahlungen', 'Kündigung mit dreimonatiger Frist wegen grober Verletzung', 'belegte Mahnungen'],
        ]}
      />
      <P>
        Eine Schuld in Höhe von drei Monatszahlungen für Miete und Nebenkosten bezeichnet das Gesetz ausdrücklich als
        besonders schwerwiegende Pflichtverletzung. Trotzdem muss zuerst eine Aufforderung kommen, damit der Mieter
        den rechtswidrigen Zustand beseitigt. Die Anforderungen an die Kündigung — vor allem die Belehrung, ohne die sie
        unwirksam ist — erläutere ich
        im Artikel <OdkazClanek slug="vypoved-z-najmu">über die Kündigung des Mietverhältnisses</OdkazClanek>.
      </P>

      <H2 id="jistota">Wann Sie auf die Kaution zugreifen</H2>
      <P>
        Die Kaution (jistota) wird in der Regel bei Beendigung des Mietverhältnisses verrechnet. Früher verwenden können Sie sie nur, wenn Sie das
        im Vertrag vereinbart haben, einschließlich der Pflicht des Mieters, die Kaution wieder aufzufüllen. Sonst verbrauchen Sie Ihre Sicherheit
        mitten im Problem und haben bis zum Ende des Mietverhältnisses nichts mehr.
      </P>
      <P>
        Wie die Kaution abgerechnet wird und was Sie davon abziehen dürfen, finden Sie
        im Artikel <OdkazClanek slug="jistota-kauce">über die Kaution</OdkazClanek>.
      </P>

      <H2 id="soud">Klage, Zahlungsbefehl und Vollstreckung</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Vorgerichtliche Aufforderung.</strong> Sie wird mindestens 7 Tage vor Einreichung der Klage verschickt. Ohne sie
          riskieren Sie, dass Ihnen das Gericht keinen Ersatz der Verfahrenskosten zuspricht.
        </Polozka>
        <Polozka>
          <strong>Zahlungsklage.</strong> Bei einer klaren Schuld, belegt durch Vertrag und Kontoauszüge, erlässt das Gericht
          oft einen Zahlungsbefehl (platební rozkaz) ohne Verhandlung.
        </Polozka>
        <Polozka>
          <strong>Räumungsantrag</strong>, wenn der Mieter nach Beendigung des Mietverhältnisses nicht ausgezogen ist.
          Seit 2026 gibt es dafür den schnelleren Räumungsbefehl — siehe nächster Abschnitt.
        </Polozka>
        <Polozka>
          <strong>Zwangsvollstreckung (exekuce)</strong> nach Eintritt der Rechtskraft — Lohnpfändung, Konto, bewegliche Sachen,
          gegebenenfalls Räumung der Wohnung.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Geld wird weiterhin genauso langsam eingetrieben — von der ersten unbezahlten Zahlung bis zur tatsächlichen Bezahlung
          vergehen oft Monate. Deshalb lohnt es sich, sofort zu reagieren und die Schuld nicht auf eine Höhe anwachsen zu lassen,
          die der Mieter nie mehr abzahlen wird.
        </p>
      </Ramecek>

      <H2 id="vyklizeni">Der neue Räumungsbefehl (seit 2026)</H2>
      <P>
        Früher dauerte es nach Beendigung des Mietverhältnisses gut und gern ein Jahr, einen Mieter hinauszubekommen. Seit dem 1. 1. 2026 kann das Gericht
        einen <strong>Räumungsbefehl (rozkaz k vyklizení)</strong> erlassen — ohne Verhandlung und ohne lange Beweisaufnahme, ähnlich wie
        einen Zahlungsbefehl bei Schulden. Er gilt nur für die Situation, in der das Mietverhältnis <strong>bereits wirksam beendet ist</strong>{' '}
        (durch Kündigung, Vereinbarung oder Zeitablauf) und der Mieter trotzdem bleibt.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Schriftliche Aufforderung zur Räumung</strong> mindestens 14 Tage vor Einreichung des Antrags. Schicken Sie sie
          an die Zustellanschrift oder an die letzte bekannte Adresse, per Einschreiben oder über die Datenbox.
        </Polozka>
        <Polozka>
          <strong>Antrag beim Bezirksgericht (okresní soud)</strong> am Ort der Wohnung. Legen Sie den Mietvertrag bei, einen Nachweis
          der Beendigung des Mietverhältnisses (Kündigung mit Rückschein, Vereinbarung), die Aufforderung zur Räumung und einen Grundbuchauszug.
        </Polozka>
        <Polozka>
          <strong>15 Tage für den Mieter.</strong> Der Befehl wird ihm zu eigenen Händen zugestellt, und innerhalb von 15 Tagen
          muss er ausziehen oder Einspruch einlegen.
        </Polozka>
        <Polozka>
          <strong>Ohne Einspruch</strong> wird der Befehl rechtskräftig und ist ein Vollstreckungstitel — der Gerichtsvollzieher
          kann die Wohnung räumen. <strong>Mit Einspruch</strong> wird der Befehl aufgehoben, und das Gericht verhandelt die Sache im regulären
          Verfahren.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Das Gericht erlässt den Befehl nicht, wenn die Beendigung des Mietverhältnisses strittig ist — typischerweise, wenn der Mieter vor Gericht
          die Berechtigung der Kündigung angefochten hat. Deshalb kommt es so sehr auf die Kündigung an: ohne Formfehler und mit belegter
          Zustellung. Wie das geht, steht im Artikel <OdkazClanek slug="vypoved-z-najmu">über die Kündigung des Mietverhältnisses</OdkazClanek>.
        </p>
      </Ramecek>

      <H2 id="nesmis">Was Sie niemals tun dürfen</H2>
      <Seznam>
        <Polozka><strong>Das Schloss austauschen</strong> oder den Mieter auf andere Weise am Betreten hindern.</Polozka>
        <Polozka><strong>Wasser, Heizung oder Strom abschalten.</strong></Polozka>
        <Polozka><strong>Sachen hinausräumen</strong> oder sie als „Pfand“ zurückhalten.</Polozka>
        <Polozka><strong>Die Wohnung ohne Zustimmung betreten</strong>, außer bei einem Notfall.</Polozka>
        <Polozka><strong>Die Schuld öffentlich machen</strong> gegenüber Nachbarn oder dem Arbeitgeber.</Polozka>
      </Seznam>
      <P>
        Jeder dieser Schritte macht Sie zu demjenigen, der gegen das Recht verstößt — und der Schuldner, der hätte verlieren sollen,
        hat plötzlich Anspruch auf Schadensersatz.
      </P>

      <H2 id="prevence">Wie Sie es beim nächsten Mieter verhindern</H2>
      <Seznam>
        <Polozka><strong>Kaution in voller Höhe</strong>, die das Gesetz erlaubt.</Polozka>
        <Polozka><strong>Fälligkeit am Monatsanfang</strong>, nicht am Monatsende — so gewinnen Sie einen Monat Vorsprung.</Polozka>
        <Polozka><strong>Ein eigener Verwendungszweck für jede Wohnung</strong>, damit klar ist, wer gezahlt hat.</Polozka>
        <Polozka><strong>Zahlungskontrolle jeden Monat am selben Tag</strong> — nicht einmal im Quartal.</Polozka>
        <Polozka><strong>Einkommensnachweise</strong> vor der Unterschrift und eine Prüfung im Insolvenzregister (insolvenční rejstřík), das öffentlich und kostenlos ist.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio zeigt bei jedem Monat die Differenz zwischen Soll und dem, was tatsächlich eingegangen ist, sodass Sie
          einen unbezahlten Monat sofort sehen, nicht erst bei der Suche im Bankkonto. Kommt es zu einer Aufforderung oder Klage,
          ziehen Sie die Schuld Monat für Monat aufgeschlüsselt mit einem einzigen Export heraus.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. Dezember 2026" zdroje={META.zdroje} />
    </>
  )
}
