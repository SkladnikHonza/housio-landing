import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'jistota-kauce',
  nadpis: 'Mietkaution in Tschechien: wie hoch, was Sie einbehalten dürfen, wann zurück',
  perex: 'Die Kaution ist der häufigste Streitpunkt am Ende des Mietverhältnisses. Wie hoch sie sein darf, wie die Zinsen berechnet werden, was übliche Abnutzung ist und wie Sie belegen, dass der Mieter den Schaden verursacht hat.',
  tema: 'smlouva',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kolik', nadpis: 'Wie hoch die Kaution sein darf' },
    { id: 'uroky', nadpis: 'Zinsen auf die Kaution' },
    { id: 'zcoho', nadpis: 'Was Sie einbehalten dürfen' },
    { id: 'opotrebeni', nadpis: 'Übliche Abnutzung oder Schaden' },
    { id: 'vraceni', nadpis: 'Wann und wie Sie die Kaution zurückzahlen' },
    { id: 'spor', nadpis: 'Wenn Sie sich nicht einigen' },
  ],
  faq: [
    {
      otazka: 'Wie hoch darf die Kaution bei der Wohnungsmiete sein?',
      odpoved: 'Kaution und eine etwaige Vertragsstrafe dürfen zusammen das Dreifache der Monatsmiete nicht übersteigen. Berechnet wird mit der Miete ohne Nebenkostenvorauszahlungen.',
    },
    {
      otazka: 'Muss ich Zinsen auf die Kaution zahlen?',
      odpoved: 'Ja. Der Mieter hat ab Leistung der Kaution Anspruch auf Zinsen, mindestens in Höhe des gesetzlichen Zinssatzes. Der Anspruch besteht kraft Gesetzes, auch wenn der Vertrag dazu schweigt.',
    },
    {
      otazka: 'Kann ich während des Mietverhältnisses unbezahlte Miete von der Kaution abziehen?',
      odpoved: 'Die Kaution dient der Sicherung von Schulden und wird in der Regel bei Ende des Mietverhältnisses verrechnet. Wenn Sie sie früher verwenden, vereinbaren Sie im Vertrag auch die Pflicht des Mieters, die Kaution wieder aufzufüllen — sonst bleiben Sie ohne Sicherheit.',
    },
    {
      otazka: 'Bis wann muss ich die Kaution zurückzahlen?',
      odpoved: 'Bei Ende des Mietverhältnisses, nach Verrechnung dessen, was der Mieter Ihnen schuldet. In der Praxis lohnt es sich, im Vertrag eine konkrete Frist zu vereinbaren — typischerweise 30 Tage ab Übergabe der Wohnung oder bis zur Nebenkostenabrechnung, wenn man auf die letzten Ablesungen wartet.',
    },
    {
      otazka: 'Kann ich das Streichen von der Kaution abziehen?',
      odpoved: 'Nur wenn es über die übliche Abnutzung hinausgeht — etwa nach Rauchen oder bei beschädigten Wänden. Das Streichen nach mehrjährigem Wohnen ist übliche Instandhaltung und lässt sich nicht pauschal abziehen.',
    },
  ],
  zdroje: ['§ 2254 des Bürgerlichen Gesetzbuchs', 'Regierungsverordnung Nr. 308/2015 Slg., in der Fassung der Verordnung Nr. 493/2025 Slg.'],
}

export default function JistotaKauce() {
  return (
    <>
      <Perex>
        Die Sicherheitsleistung (jistota) — umgangssprachlich Kaution (kauce) — ist der häufigste Streitpunkt
        am Ende des Mietverhältnisses. Das Gesetz hat dazu nur wenige Regeln, dafür klare: eine Obergrenze,
        Zinsen und die Pflicht, zurückzugeben, was Ihnen nicht zusteht.
      </Perex>

      <Shrnuti>
        <li>Kaution und Vertragsstrafe zusammen höchstens das Dreifache der Monatsmiete.</li>
        <li>Aus der Kaution decken Sie Mietschulden, Schulden bei den Nebenkosten und Schäden über die übliche Abnutzung hinaus.</li>
        <li>Der Mieter hat kraft Gesetzes Anspruch auf Zinsen ab Leistung der Kaution.</li>
        <li>Ohne Übergabeprotokoll können Sie nicht belegen, dass der Schaden während der Mietzeit entstand.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kolik">Wie hoch die Kaution sein darf</H2>
      <P>
        Nach <Zakon>§ 2254</Zakon> darf die Kaution zusammen mit einer etwaigen Vertragsstrafe höchstens
        <strong> das Dreifache der Monatsmiete</strong> erreichen. Gerechnet wird mit der Miete, nicht mit Miete
        plus Nebenkostenvorauszahlungen — ein Unterschied, der in der Praxis oft verwechselt wird.
      </P>
      <Tabulka
        hlavicka={['Miete', 'Vorauszahlungen', 'Maximale Kaution + Vertragsstrafe']}
        radky={[
          ['15.000 CZK', '3.500 CZK', '45.000 CZK'],
          ['20.000 CZK', '4.000 CZK', '60.000 CZK'],
          ['28.000 CZK', '5.000 CZK', '84.000 CZK'],
        ]}
      />
      <P>
        Die Möglichkeit, eine Vertragsstrafe zu vereinbaren, kehrte mit einer Novelle zum 1. Juli 2020 ins
        Gesetz zurück — eben mit dieser gemeinsamen Obergrenze. Wenn Sie also eine Kaution in voller Höhe von
        drei Monatsmieten nehmen, bleibt für eine Vertragsstrafe kein Raum mehr.
      </P>

      <H2 id="uroky">Zinsen auf die Kaution</H2>
      <P>
        Der Mieter hat ab Leistung der Kaution Anspruch auf Zinsen, mindestens in Höhe des gesetzlichen
        Zinssatzes. Der Anspruch besteht kraft Gesetzes — er muss nicht im Vertrag stehen und lässt sich nicht
        ausschließen.
      </P>
      <Ramecek druh="pozor">
        <p>
          Die Zinsen werden bei der Rückzahlung oft vergessen, und Mieter können sie heute selbst ausrechnen.
          Es lohnt sich, die Kaution auf einem separaten Konto zu halten und bei der Rückzahlung eine einfache
          Berechnung mitzuschicken: Betrag, Dauer, Zinssatz, Zinsen.
        </p>
      </Ramecek>

      <H2 id="zcoho">Was Sie einbehalten dürfen</H2>
      <Seznam>
        <Polozka><strong>rückständige Miete</strong> und rückständige Nebenkostenvorauszahlungen,</Polozka>
        <Polozka><strong>eine Nachzahlung aus der Abrechnung</strong> der Nebenkosten,</Polozka>
        <Polozka><strong>Schäden an Wohnung und Ausstattung</strong> über die übliche Abnutzung hinaus,</Polozka>
        <Polozka><strong>Kosten für den Abtransport von Sachen</strong>, die der Mieter in der Wohnung zurückgelassen hat,</Polozka>
        <Polozka><strong>eine Vertragsstrafe</strong>, sofern sie wirksam vereinbart ist.</Polozka>
      </Seznam>
      <P>
        Jeden Abzug müssen Sie belegen können — mit Rechnung, Foto, Zählerablesung. Die bloße Behauptung
        „die Wohnung war verwüstet“ hält vor Gericht nicht stand.
      </P>

      <H2 id="opotrebeni">Übliche Abnutzung oder Schaden</H2>
      <Tabulka
        hlavicka={['Übliche Abnutzung (tragen Sie)', 'Schaden (trägt der Mieter)']}
        radky={[
          ['Verblasster Anstrich nach einigen Jahren', 'Dübellöcher in großer Zahl, vom Rauch vergilbte Wände'],
          ['Abgenutzter Boden im Durchgangsbereich', 'Durchgetretener oder zerschnittener Boden, Wasserflecken'],
          ['Verschlissene Dichtung, tropfende Armatur', 'Abgebrochene Armatur, gesprungenes Waschbecken'],
          ['Natürliche Alterung der Küchenzeile', 'Herausgerissene Türen, durchgebrannte Arbeitsplatte'],
        ]}
      />
      <P>
        Die übliche Instandhaltung und kleine Reparaturen trägt kraft Gesetzes der Mieter — was genau das ist,
        regelt die Regierungsverordnung Nr. 308/2015 Slg. Seit dem 1. Januar 2026 gilt als kleine Reparatur eine
        bis 1.500 CZK, und pro Jahr zahlt der Mieter höchstens 150 CZK je Quadratmeter Wohnfläche. Größere
        Reparaturen und der Austausch am Ende der Lebensdauer sind Ihre Sache.
      </P>
      <P>
        Ohne <OdkazClanek slug="predavaci-protokol">Übergabeprotokoll</OdkazClanek> mit Fotos können Sie nicht
        belegen, in welchem Zustand die Wohnung zu Beginn war — und dann können Sie fast nichts einbehalten.
      </P>

      <H2 id="vraceni">Wann und wie Sie die Kaution zurückzahlen</H2>
      <Seznam cislovany>
        <Polozka><strong>Übernehmen Sie die Wohnung mit Protokoll</strong> und notieren Sie die Zählerstände.</Polozka>
        <Polozka><strong>Rechnen Sie die Schulden zusammen</strong> — Miete, Vorauszahlungen, Nachzahlung aus der Abrechnung, belegte Schäden.</Polozka>
        <Polozka><strong>Berechnen Sie die Zinsen</strong> auf die Kaution für die Zeit, in der Sie sie gehalten haben.</Polozka>
        <Polozka><strong>Schicken Sie eine schriftliche Kautionsabrechnung</strong> — was eingezahlt wurde, was abgezogen wurde und warum, wie viel zurückgeht.</Polozka>
        <Polozka><strong>Überweisen Sie den Rest</strong> innerhalb der im Vertrag vereinbarten Frist.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Kaution 50.000 CZK. Der Mieter schuldet die letzte Monatsmiete von 20.000 CZK und eine Nachzahlung
          aus der Abrechnung von 3.400 CZK. Das kaputte Waschbecken kostete laut Rechnung 4.200 CZK. Die Zinsen
          für drei Jahre betragen laut Berechnung 2.100 CZK.
        </p>
        <p>
          Sie zahlen 50.000 − 20.000 − 3.400 − 4.200 + 2.100 = <strong>24.500 CZK</strong> zurück
          und legen Rechnung und Abrechnung bei.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Wenn Sie auf die letzte Nebenkostenabrechnung warten, halten Sie nicht die ganze Kaution zurück.
          Sinnvoll ist es, den Teil zurückzuzahlen, der offensichtlich nicht gebraucht wird, und den Rest nach
          der Abrechnung zu verrechnen — und dieses Vorgehen im Vertrag festzuhalten.
        </p>
      </Ramecek>

      <H2 id="spor">Wenn Sie sich nicht einigen</H2>
      <P>
        Der Mieter kann eine einbehaltene Kaution wie jede andere Forderung einklagen. Die Beweislage ist in
        einem solchen Streit einfach: Es gewinnt, wer die Papiere hat. Protokoll beim Einzug, Protokoll beim
        Auszug, Fotos, Rechnungen und eine zugestellte Kautionsabrechnung.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio sind beim Vertrag die Höhe der Kaution und das Datum hinterlegt, an dem Sie sie erhalten
          haben, sodass Sie bei Ende des Mietverhältnisses nicht in alten E-Mails suchen müssen. Zusammen mit
          der Übersicht der tatsächlich eingegangenen Zahlungen erstellen Sie daraus die Kautionsabrechnung in
          wenigen Minuten.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          Sie wollen nicht von Hand rechnen? Nutzen Sie den <OdkazKalkulacka slug="urok-z-kauce">Rechner für Kautionszinsen</OdkazKalkulacka> —
          er rechnet direkt im Browser, nichts wird irgendwohin gesendet.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. Dezember 2026" zdroje={META.zdroje} />
    </>
  )
}
