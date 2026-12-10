import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zalohy-na-sluzby',
  nadpis: 'Nebenkostenvorauszahlungen 2027 in Tschechien: richtig festlegen und anpassen',
  perex: 'Der regulierte Anteil bei Strom und Gas wird ab Januar 2027 leicht teurer, und die Abrechnung für 2026 zeigt, ob die Vorauszahlungen gereicht haben. Wann Sie die Vorauszahlungen ohne Unterschrift des Mieters ändern dürfen, wie Sie die neue Vorauszahlung berechnen und wie Sie die Änderung mitteilen, damit sie gilt.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'energie', nadpis: 'Was die Energiepreise 2027 machen' },
    { id: 'kdo-plati', nadpis: 'Strom und Gas: beim Mieter oder über Sie' },
    { id: 'zakon', nadpis: 'Wann Sie die Vorauszahlungen ändern dürfen' },
    { id: 'vypocet', nadpis: 'Wie Sie die neue Vorauszahlung berechnen' },
    { id: 'oznameni', nadpis: 'Mitteilung und Evidenzblatt' },
    { id: 'komunikace', nadpis: 'Wie Sie es dem Mieter vermitteln' },
  ],
  faq: [
    {
      otazka: 'Kann ich die Nebenkostenvorauszahlungen ohne Zustimmung des Mieters erhöhen?',
      odpoved: 'Ja. Nach § 4 Abs. 4 des Gesetzes Nr. 67/2013 Slg. kann der Erbringer der Leistungen die monatliche Vorauszahlung in dem Maß ändern, das der Änderung des Preises der Leistung entspricht, oder aus anderen berechtigten Gründen, etwa bei einer Änderung des Leistungsumfangs. Die Änderung müssen Sie dem Mieter schriftlich mitteilen und ordentlich begründen.',
    },
    {
      otazka: 'Ab wann gilt die neue Höhe der Vorauszahlung?',
      odpoved: 'Frühestens ab dem ersten Tag des Monats, der auf die Zustellung der schriftlichen Mitteilung folgt. Erhält der Mieter die Mitteilung am 20. Januar, kann die neue Vorauszahlung frühestens ab dem 1. Februar gelten. Rückwirkend lässt sich die Vorauszahlung nicht erhöhen.',
    },
    {
      otazka: 'Was, wenn ich die Änderung der Vorauszahlungen nicht begründe?',
      odpoved: 'Dann kommt es nicht zur Erhöhung, das sagt das Gesetz ausdrücklich. Der Mieter zahlt weiter die ursprüngliche Vorauszahlung. Schreiben Sie die Begründung deshalb konkret: um wie viel der Versorger teurer geworden ist oder was die Abrechnung gezeigt hat, am besten mit Zahlen.',
    },
    {
      otazka: 'Muss ich die Vorauszahlungen wegen der Verteuerung des regulierten Energieanteils ab Januar 2027 ändern?',
      odpoved: 'Nein. Der regulierte Anteil beim Strom steigt im Durchschnitt um 2,8 % und beim Gas um 3,6 %, den Gesamtpreis beeinflusst aber auch die Preisliste des Versorgers. Wenn die Vorauszahlungen für 2026 nur knapp gereicht haben, ist es vernünftig, sie anzupassen. Gab es ein Guthaben, genügt es oft, sie so zu lassen.',
    },
    {
      otazka: 'Kann ich die Vorauszahlungen auch senken?',
      odpoved: 'Ja, und wenn die Abrechnung ein großes Guthaben zeigt, ist das dem Mieter gegenüber fair. Die Vorauszahlungen sollen den voraussichtlichen Kosten entsprechen, sie sollen kein Zwangssparen sein. Eine Senkung teilen Sie genauso mit wie eine Erhöhung, schriftlich und mit Begründung.',
    },
  ],
  zdroje: [
    'Gesetz Nr. 67/2013 Slg., § 3, § 4, § 7, § 8 und § 12',
    'Tschechische Energieregulierungsbehörde (Energetický regulační úřad), Preisentscheidungen für 2027 (Pressemitteilung vom Dezember 2026)',
  ],
}

export default function ZalohyNaSluzby() {
  return (
    <>
      <Perex>
        Nebenkostenvorauszahlungen sind der am wenigsten unterhaltsame Teil der Vermietung. Niemand kümmert sich
        darum, bis im Frühjahr die Abrechnung mit einer Nachzahlung kommt, die der Mieter nicht bezahlen kann.
        Dabei ist der Jahreswechsel der ideale Moment, sie geradezurücken: Energie hat neue Preise, Sie haben die
        Zahlen für das ganze Jahr in der Hand, und das Gesetz erlaubt Ihnen, die Vorauszahlungen auch ohne
        Unterschrift des Mieters anzupassen. Sie müssen es nur richtig machen.
      </Perex>

      <Shrnuti>
        <li>Der regulierte Anteil beim Strom steigt ab Januar 2027 im Durchschnitt um 2,8 %, beim Gas um 3,6 %. Der Beitrag für erneuerbare Energien (POZE) bleibt bei null.</li>
        <li>Die Vorauszahlungen können Sie einseitig ändern, aber nur mit einer schriftlichen und begründeten Mitteilung.</li>
        <li>Die neue Vorauszahlung gilt frühestens ab dem ersten Tag des Monats nach Zustellung der Mitteilung. Niemals rückwirkend.</li>
        <li>Berechnen Sie die neue Vorauszahlung nach einzelnen Leistungen aus den tatsächlichen Kosten und der bekannten Verteuerung.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="energie">Was die Energiepreise 2027 machen</H2>
      <P>
        Der Preis für Strom und Gas hat zwei Teile. Den <strong>regulierten Anteil</strong> (Verteilung,
        Systemdienstleistungen und weitere Gebühren) legt die Tschechische Energieregulierungsbehörde
        (Energetický regulační úřad) fest, und jeder zahlt ihn gleich, je nach Verteilgebiet und Tarif.
        Der <strong>kommerzielle Anteil</strong> (Strom als Ware, Gas als Rohstoff) richtet sich nach der
        Preisliste oder dem Vertrag beim Versorger.
      </P>
      <Tabulka
        hlavicka={['', 'Was ab dem 1. 1. 2027 passiert']}
        radky={[
          ['Strom, regulierter Anteil für Haushalte', 'im Durchschnitt +2,8 % gegenüber dem Vorjahr'],
          ['Gas, regulierter Anteil für Haushalte', 'im Durchschnitt +3,6 % gegenüber dem Vorjahr'],
          ['Beitrag für erneuerbare Energien (POZE)', 'bleibt bei null, die Förderung zahlt weiterhin der Staat aus dem Haushalt'],
          ['Kommerzieller Anteil', 'je nach Versorger; bei einer Preisbindung unverändert bis zu deren Ende'],
        ]}
      />
      <P>
        Für die meisten Wohnungen ergibt sich daraus eine leichte Verteuerung, kein Sprung. Der regulierte Anteil
        ist aber nur ein Teil der Rechnung. Endet beim Mieter oder bei Ihnen 2027 eine Preisbindung, kann sich der
        Gesamtpreis um mehr als ein paar Prozent in beide Richtungen bewegen. Ebenso haben Fernwärme sowie Wasser
        und Abwasser eigene Preislisten, die sich je nach Versorger und Gemeinde ändern. Deshalb ist es nicht
        sinnvoll, alle Vorauszahlungen pauschal um die „Inflation“ zu erhöhen. Schauen Sie, was Sie in Ihrer
        Wohnung konkret zahlen und an wen.
      </P>

      <H2 id="kdo-plati">Strom und Gas: beim Mieter oder über Sie</H2>
      <P>
        Entscheidend ist, auf wen die <OdkazHeslo slug="odberne-misto">Abnahmestelle (odběrné místo)</OdkazHeslo> läuft.
      </P>
      <H3>Abnahmestelle auf den Mieter umgeschrieben</H3>
      <P>
        Der Mieter hat einen eigenen Vertrag mit dem Versorger, zahlt ihm die Vorauszahlungen direkt, und der
        Versorger passt sie selbst an. Sie haben damit nichts zu tun. Strom und Gas gehören dann weder in Ihre
        Vorauszahlungen noch in Ihre Abrechnung. Das ist die einfachste Variante, und bei langfristiger Miete
        empfehlen wir sie. Notieren Sie bei der Übergabe der Wohnung nur die Zählerstände im{' '}
        <OdkazClanek slug="predavaci-protokol">Übergabeprotokoll</OdkazClanek>.
      </P>
      <H3>Der Vertrag mit dem Versorger bleibt bei Ihnen</H3>
      <P>
        Dem Versorger zahlen Sie die Vorauszahlungen, und vom Mieter ziehen Sie sie ein. Strom nennt das Gesetz
        Nr. 67/2013 Slg. in der Aufzählung der Leistungen in <Zakon>§ 3</Zakon> nicht ausdrücklich, die Aufzählung
        ist aber nur beispielhaft („insbesondere“). Wenn Sie Strom oder Gas weiterberechnen, führen Sie sie im
        Vertrag als Leistung mit eigener Vorauszahlung auf und rechnen sie am Jahresende genauso ab wie Wasser oder
        Wärme. Berechnen Sie dem Mieter die tatsächlichen Kosten laut Rechnungen weiter, ohne Aufschlag.
      </P>
      <Ramecek druh="pozor">
        <p>
          Wenn die Energie auf Sie läuft und der Versorger Ihnen ab Januar die Vorauszahlungen erhöht, überträgt
          sich das nicht von selbst auf den Mieter. Sie müssen ihm die neue Vorauszahlung nach dem unten
          beschriebenen Verfahren mitteilen. Sonst zahlen Sie die Differenz das ganze Jahr selbst und gleichen sie
          erst in der Abrechnung aus, also frühestens im Frühjahr 2028.
        </p>
      </Ramecek>

      <H2 id="zakon">Wann Sie die Vorauszahlungen ändern dürfen</H2>
      <P>
        Die Regeln stehen in <Zakon>§ 4 des Gesetzes Nr. 67/2013 Slg.</Zakon> Die Höhe der Vorauszahlungen
        vereinbaren Sie mit dem Mieter zunächst im Vertrag. Einigen Sie sich nicht, legen Sie sie als monatlichen
        Anteil der voraussichtlichen Jahreskosten fest, nach dem vergangenen Jahr, dem letzten
        Abrechnungszeitraum oder nach den voraussichtlichen Preisen des laufenden Jahres.
      </P>
      <P>
        Während des Jahres dürfen Sie die monatliche Vorauszahlung dann ändern:
      </P>
      <Seznam>
        <Polozka>
          <strong>in dem Maß, das der Änderung des Preises der Leistung entspricht</strong>, zum Beispiel wenn das
          Fernwärmewerk oder das Wasserwerk teurer wird oder wenn Ihnen die Eigentümergemeinschaft (SVJ) die
          Vorauszahlungen für Wärme erhöht,
        </Polozka>
        <Polozka>
          <strong>aus anderen berechtigten Gründen</strong>, das Gesetz nennt als Beispiel eine Änderung des
          Umfangs oder der Qualität der Leistung.
        </Polozka>
      </Seznam>
      <P>
        Ein häufiger Grund in der Praxis ist eine Änderung der Personenzahl in der Wohnung, nach der einige
        Leistungen umgelegt werden. Der Mieter muss sie Ihnen nach <Zakon>§ 12</Zakon> schriftlich und
        unverzüglich mitteilen. Dasselbe gilt für einen höheren Verbrauch, den die Abrechnung gezeigt hat. Das
        Gesetz nennt ihn nicht ausdrücklich, belegen Sie ihn in der Mitteilung deshalb immer mit Zahlen.
      </P>
      <P>
        Zwei Sätze aus <Zakon>§ 4 Abs. 4</Zakon> sind für die Praxis entscheidend: Die geänderte Vorauszahlung kann
        <strong> frühestens ab dem ersten Tag des Monats verlangt werden, der auf die Zustellung der schriftlichen
        Mitteilung folgt</strong>. Und wenn die Änderung in der Mitteilung nicht ordentlich begründet ist,
        <strong> kommt es nicht zur Erhöhung</strong>.
      </P>
      <P>
        Daraus ergeben sich drei praktische Regeln. Die Mitteilung muss <strong>schriftlich</strong> sein, sie muss
        <strong> zugestellt</strong> sein (entscheidend ist der Tag, an dem der Mieter sie erhalten hat, nicht wann
        Sie sie abgeschickt haben), und sie muss einen <strong>konkreten Grund</strong> haben. Die Zustimmung des
        Mieters brauchen Sie nicht. Die Vorauszahlung nur zur Sicherheit zu erhöhen oder sie als versteckte
        Mieterhöhung zu nutzen, geht aber nicht. Die Miete hat <OdkazClanek slug="zvyseni-najmu">eigene Regeln</OdkazClanek>.
      </P>

      <H2 id="vypocet">Wie Sie die neue Vorauszahlung berechnen</H2>
      <P>
        Die beste Grundlage ist die frische <OdkazClanek slug="vyuctovani-sluzeb">Nebenkostenabrechnung
        (vyúčtování služeb)</OdkazClanek> für 2026. Ist der Abrechnungszeitraum das Kalenderjahr, müssen Sie sie
        dem Mieter bis zum 30. April 2027 zustellen.
        Vorgehen:
      </P>
      <Seznam cislovany>
        <Polozka>Nehmen Sie die tatsächlichen Jahreskosten <strong>nach einzelnen Leistungen</strong>, nicht als einen Betrag.</Polozka>
        <Polozka>Teilen Sie sie durch zwölf oder durch die Zahl der Monate, in denen der Mieter in der Wohnung gewohnt hat.</Polozka>
        <Polozka>Rechnen Sie die Verteuerung hinzu, von der Sie schon wissen: neue Preisliste, neue Vorauszahlungen der Eigentümergemeinschaft, Ende einer Preisbindung.</Polozka>
        <Polozka>Runden Sie vernünftig auf, etwa auf 50 Kronen.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Eine 2+1-Wohnung in der Stadt, Wärme und Wasser laufen über die Eigentümergemeinschaft, den Strom hat der
          Mieter auf sich umgeschrieben. Bisherige Vorauszahlungen 2.500 CZK monatlich (Wärme 1.400, Wasser 700,
          Aufzug und Reinigung 250, Müll 150), also 30.000 CZK pro Jahr. Die Abrechnung für 2026 zeigte Kosten von
          32.800 CZK und eine Nachzahlung von 2.800 CZK. Die Eigentümergemeinschaft erhöht ab Januar 2027 die
          Vorauszahlungen für Wärme um 5 %.
        </p>
      </Ramecek>
      <Tabulka
        hlavicka={['Leistung', 'Kosten 2026', 'Monatlich', 'Neue Vorauszahlung 2027']}
        radky={[
          ['Wärme und Warmwasser', '18.400 CZK', '1.533 CZK', '1.650 CZK (+5 % und Rundung)'],
          ['Kaltwasser und Abwasser', '9.600 CZK', '800 CZK', '800 CZK'],
          ['Aufzug, Reinigung, Beleuchtung', '3.000 CZK', '250 CZK', '250 CZK'],
          ['Müllabfuhr', '1.800 CZK', '150 CZK', '150 CZK'],
          ['Gesamt', '32.800 CZK', '2.733 CZK', '2.850 CZK'],
        ]}
      />
      <P>
        Die Differenz von 350 CZK monatlich wirkt unangenehm, aber der Mieter ist damit besser dran als mit einer
        weiteren Nachzahlung von dreitausend im Frühjahr. Ein grobes Ergebnis berechnet Ihnen auch der{' '}
        <OdkazKalkulacka slug="vyuctovani-sluzeb">Rechner für die Nebenkostenabrechnung</OdkazKalkulacka>,
        der aus der Abrechnung direkt eine neue Vorauszahlung vorschlägt. Einen Puffer für Verteuerungen fügen Sie
        selbst hinzu.
      </P>

      <H2 id="oznameni">Mitteilung und Evidenzblatt</H2>
      <P>
        Wie Sie die Änderung technisch umsetzen, hängt von Ihrem Vertrag ab. Steht im Vertrag, dass die Höhe der
        Vorauszahlungen im <OdkazHeslo slug="evidencni-list">Evidenzblatt (evidenční list)</OdkazHeslo> aufgeführt
        ist und dass Sie sie per schriftlicher Mitteilung ändern dürfen, schicken Sie dem Mieter ein neues
        Evidenzblatt mit Begleitschreiben. Wie das Blatt aussehen soll und welcher Satz im Vertrag entscheidet,
        steht im Artikel
        über das <OdkazClanek slug="evidencni-list">Evidenzblatt</OdkazClanek>.
      </P>
      <P>In der Mitteilung darf nicht fehlen:</P>
      <Seznam>
        <Polozka>die Bezeichnung der Wohnung und des Mietvertrags,</Polozka>
        <Polozka>die bisherige und die neue Höhe der Vorauszahlungen, aufgeschlüsselt nach Leistungen,</Polozka>
        <Polozka>das Datum, ab dem die neue Vorauszahlung gilt (erster Tag des Monats nach Zustellung oder später),</Polozka>
        <Polozka>der Grund der Änderung mit Zahlen, etwa „Abrechnung für 2026 und Erhöhung der Vorauszahlungen für Wärme durch die Eigentümergemeinschaft um 5 % ab 1. 1. 2027“,</Polozka>
        <Polozka>die neue monatliche Gesamtzahlung, damit der Mieter weiß, wie viel er überweisen soll.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          „Auf Grundlage der Nebenkostenabrechnung für 2026, die Sie am 15. 3. 2027 erhalten haben, und der Erhöhung
          der Vorauszahlungen für Wärme, die uns die Eigentümergemeinschaft ab 1. 1. 2027 vorgeschrieben hat, passe
          ich nach § 4 Abs. 4 des Gesetzes Nr. 67/2013 Slg. die monatlichen Nebenkostenvorauszahlungen wie folgt an:
          Wärme und Warmwasser 1.650 CZK (bisher 1.400 CZK), Kaltwasser und Abwasser 800 CZK (bisher 700 CZK),
          übrige Leistungen unverändert. Die neue Höhe gilt ab 1. 4. 2027. Die monatliche Gesamtzahlung
          einschließlich Miete beträgt ab diesem Datum … CZK.“
        </p>
      </Ramecek>
      <P>
        Achten Sie auf die Zustellung. Am sichersten ist es, die Mitteilung persönlich gegen Unterschrift zu
        übergeben, sie per Einschreiben zu schicken oder per E-Mail, wenn der Vertrag E-Mail als Zustellungsweg
        ausdrücklich zulässt. Erhält der Mieter die Mitteilung nicht, gilt die neue Vorauszahlung nicht.
      </P>

      <H2 id="komunikace">Wie Sie es dem Mieter vermitteln</H2>
      <P>
        Das Gesetz verlangt keine Zustimmung des Mieters, ein gutes Verhältnis aber schon. Ein paar Dinge, die
        funktionieren:
      </P>
      <Seznam>
        <Polozka>
          <strong>Schicken Sie die Änderung zusammen mit der Abrechnung.</strong> Der Mieter sieht die Zahlen und
          versteht, warum sich die Vorauszahlung ändert. Ohne Abrechnung wirkt es wie Willkür.
        </Polozka>
        <Polozka>
          <strong>Zeigen Sie, dass es in seinem Interesse ist.</strong> Vorauszahlungen sind nicht Ihre Einnahme,
          alles wird am Jahresende abgerechnet. Eine höhere Vorauszahlung verteilt die Nachzahlung nur auf die
          Monate.
        </Polozka>
        <Polozka>
          <strong>Geben Sie ihm Zeit.</strong> Auch wenn die neue Vorauszahlung ab dem nächsten Monat gelten könnte,
          kostet es nichts, sie um einen Monat zu verschieben, und der Mieter schafft es, seinen Dauerauftrag zu
          ändern.
        </Polozka>
        <Polozka>
          <strong>Senken Sie, wenn es angebracht ist.</strong> Nach einem großen Guthaben senken Sie die
          Vorauszahlungen. Der Mieter erinnert sich daran, wenn Sie das nächste Mal erhöhen.
        </Polozka>
        <Polozka>
          <strong>Bieten Sie Unterlagen an.</strong> Der Mieter hat das Recht, innerhalb von 30 Tagen nach Zustellung
          der Abrechnung den Nachweis der Kosten und der Art der Festlegung der Vorauszahlungen zu verlangen, und Sie
          müssen dem innerhalb von 30 Tagen nachkommen (<Zakon>§ 8</Zakon>). Wenn Sie ihm die Rechnungen von sich
          aus zeigen, erledigen sich die meisten Fragen.
        </Polozka>
      </Seznam>
      <P>
        Wenn sich der Mieter wehrt oder weiter den alten Betrag überweist, machen Sie nicht gleich einen Streit
        daraus. Prüfen Sie, ob die Mitteilung zugestellt und begründet war. Wenn ja, ist die Differenz eine
        geschuldete Vorauszahlung, und Sie behandeln sie wie jeden anderen Rückstand. Spätestens in der Abrechnung
        gleicht sie sich aus.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio haben Sie bei jedem Mietverhältnis eine Zahlungsvorschreibung mit Miete und Vorauszahlungen
          getrennt. Die neue Vorauszahlung stellen Sie im Vertrag ein, und bereits erfasste Monate bleiben beim
          ursprünglichen Betrag. Die jährliche Nebenkostenabrechnung aus Housio zeigt Ihnen direkt auch die
          empfohlene neue Vorauszahlung. Die Mitteilung an den Mieter schicken Sie aber selbst, Housio versendet
          nichts an Mieter.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. Dezember 2026" zdroje={META.zdroje} />
    </>
  )
}
