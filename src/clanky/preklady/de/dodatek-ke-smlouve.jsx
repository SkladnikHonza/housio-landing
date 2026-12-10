import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dodatek-ke-smlouve',
  nadpis: 'Nachtrag zum Mietvertrag in Tschechien: wann nötig und was hineingehört',
  perex: 'Was sich per Mitteilung ändern lässt, was nur per Nachtrag und was nicht einmal mit der Unterschrift beider Seiten. Mit Muster und einer Liste von Änderungen, bei denen der Nachtrag am häufigsten vergessen wird.',
  tema: 'smlouva',
  datum: '2026-10-05',
  minut: 7,
  sekce: [
    { id: 'kdy', nadpis: 'Wann Sie einen Nachtrag brauchen und wann nicht' },
    { id: 'co-patri', nadpis: 'Was in den Nachtrag gehört' },
    { id: 'vzor', nadpis: 'Wie ein Nachtrag aussieht' },
    { id: 'nejde', nadpis: 'Was Sie per Nachtrag nicht ändern können, selbst mit Unterschrift' },
    { id: 'chyby', nadpis: 'Die häufigsten Fehler' },
  ],
  faq: [
    {
      otazka: 'Muss der Nachtrag schriftlich sein?',
      odpoved: 'Ja. Ein Mietvertrag über eine Wohnung muss schriftlich geschlossen werden, und dieselbe Form sollte auch seine Änderung haben. Eine mündliche Vereinbarung über eine höhere Miete lässt sich vor Gericht nur sehr schwer beweisen.',
    },
    {
      otazka: 'Brauche ich einen Nachtrag für die Änderung der Nebenkostenvorauszahlungen?',
      odpoved: 'Wenn der Vertrag auf das Mieterfassungsblatt verweist und eine Änderung der Vorauszahlungen per schriftlicher Mitteilung erlaubt, brauchen Sie keinen Nachtrag. Ohne diesen Satz schon.',
    },
    {
      otazka: 'Wie verlängere ich ein befristetes Mietverhältnis?',
      odpoved: 'Per Nachtrag mit neuem Enddatum, unterschrieben vor Ablauf der ursprünglichen Frist. Läuft die Frist ab und wohnt der Mieter drei Monate weiter, ohne dass Sie ihn zur Räumung auffordern, erneuert sich das Mietverhältnis von selbst — für dieselbe Dauer, höchstens für zwei Jahre.',
    },
    {
      otazka: 'Kann ich per Nachtrag die Miete erhöhen?',
      odpoved: 'Im Einvernehmen beider Seiten ja, und das ist der schnellste Weg. Stimmt der Mieter nicht zu, kommt kein Nachtrag zustande, und es bleibt das gesetzliche Verfahren mit Vorschlag, zweimonatiger Frist und einer Obergrenze von zwanzig Prozent in drei Jahren.',
    },
    {
      otazka: 'Wie viele Nachträge darf ein Vertrag haben?',
      odpoved: 'So viele wie nötig, aber nach dem dritten lohnt es sich, über einen neuen Vertrag nachzudenken. Nummerierte Nachträge, die sich gegenseitig überschreiben, sind eine häufige Quelle von Streit darüber, was eigentlich gilt.',
    },
  ],
  zdroje: ['§ 2235 ff. des Bürgerlichen Gesetzbuchs', '§ 564 des Bürgerlichen Gesetzbuchs'],
}

export default function DodatekKeSmlouve() {
  return (
    <>
      <Perex>
        Der Nachtrag (dodatek) ist der einfachste Weg, einen unterschriebenen Vertrag zu ändern — und
        zugleich das, was am häufigsten vergessen wird. Die Hälfte aller Streitigkeiten zwischen Vermieter
        und Mieter beruht darauf, dass man sich mündlich auf etwas geeinigt hat und sich nach einem Jahr
        jeder anders erinnert.
      </Perex>

      <Shrnuti>
        <li>Der Nachtrag muss schriftlich sein und von beiden Seiten unterschrieben werden.</li>
        <li>Nebenkostenvorauszahlungen lassen sich ohne Nachtrag ändern, wenn der Vertrag dies über ein Mieterfassungsblatt vorsieht.</li>
        <li>Die Miete erhöhen Sie per Nachtrag nur im Einvernehmen; ohne Zustimmung gilt das gesetzliche Verfahren.</li>
        <li>Nach dem dritten Nachtrag ist ein neuer Vertrag die sauberere Lösung.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Wann Sie einen Nachtrag brauchen und wann nicht</H2>
      <Tabulka
        hlavicka={['Änderung', 'Genügt eine Mitteilung?', 'Nachtrag nötig?']}
        radky={[
          ['Höhe der Nebenkostenvorauszahlungen', 'ja, wenn der Vertrag es vorsieht', 'sonst ja'],
          ['Höhe der Miete im Einvernehmen', 'nein', 'ja'],
          ['Verlängerung einer Befristung', 'nein', 'ja'],
          ['Änderung der Personenzahl in der Wohnung', 'teilt der Mieter mit', 'nein'],
          ['Änderung der Kontonummer des Vermieters', 'ja, schriftliche Mitteilung', 'nein'],
          ['Beitritt eines weiteren Mieters', 'nein', 'ja'],
          ['Änderung der Höhe der Kaution', 'nein', 'ja'],
        ]}
      />
      <P>
        Am meisten Arbeit spart die erste Zeile. Enthält der Vertrag den Satz, dass die Höhe der
        Vorauszahlungen im
        <OdkazHeslo slug="evidencni-list"> Mieterfassungsblatt</OdkazHeslo> festgelegt wird und der Vermieter
        sie per schriftlicher Mitteilung mit Begründung ändern kann, müssen Sie nicht nach jeder Abrechnung
        einer Unterschrift hinterherlaufen.
      </P>

      <H2 id="co-patri">Was in den Nachtrag gehört</H2>
      <Seznam>
        <Polozka><strong>Bezeichnung des ursprünglichen Vertrags</strong> — Abschlussdatum und Vertragsparteien, damit klar ist, was geändert wird.</Polozka>
        <Polozka><strong>Laufende Nummer des Nachtrags.</strong></Polozka>
        <Polozka><strong>Genau bezeichneter Artikel, der geändert wird</strong>, und sein vollständiger neuer Wortlaut — nicht nur „der Betrag ändert sich“.</Polozka>
        <Polozka><strong>Datum des Inkrafttretens</strong> der Änderung.</Polozka>
        <Polozka><strong>Ein Satz, dass die übrigen Vereinbarungen unverändert bleiben.</strong></Polozka>
        <Polozka><strong>Unterschriften beider Seiten</strong> und Datum der Unterzeichnung.</Polozka>
      </Seznam>

      <H2 id="vzor">Wie ein Nachtrag aussieht</H2>
      <Ramecek druh="vzor">
        <p><strong>Nachtrag Nr. 1 zum Mietvertrag vom 14. März 2025</strong></p>
        <p>
          Die Vertragsparteien [Vermieter] und [Mieter] haben am 14. März 2025 einen Mietvertrag über die
          Wohnung Nr. 4, Opavská 3, Krnov, geschlossen. Sie haben folgende Änderung vereinbart:
        </p>
        <p>
          Artikel III Abs. 1 des Vertrags erhält folgenden Wortlaut: „Die Miete beträgt 21.500 CZK monatlich
          und ist jeweils bis zum 15. Tag des betreffenden Kalendermonats auf das Konto des Vermieters
          Nr. 123456789/0800 zu zahlen.“
        </p>
        <p>
          Diese Änderung tritt am 1. Januar 2027 in Kraft. Die übrigen Vereinbarungen des Vertrags bleiben
          unverändert. Der Nachtrag wird in zwei gleichlautenden Ausfertigungen erstellt, jede Seite erhält eine.
        </p>
      </Ramecek>

      <H2 id="nejde">Was Sie per Nachtrag nicht ändern können, selbst mit Unterschrift</H2>
      <P>
        Ein Nachtrag ist immer noch nur ein Vertrag und kann daher nicht umgehen, was das Gesetz bei der
        Wohnungsmiete verbietet:
      </P>
      <Seznam>
        <Polozka>Die gesetzliche <OdkazHeslo slug="vypovedni-doba">Kündigungsfrist</OdkazHeslo> verkürzen oder Kündigungsgründe über das Gesetz hinaus hinzufügen.</Polozka>
        <Polozka>Die <OdkazHeslo slug="jistota">Kaution</OdkazHeslo> zusammen mit einer Vertragsstrafe über das Dreifache der Monatsmiete anheben.</Polozka>
        <Polozka>Den Anspruch des Mieters auf Zinsen aus der Kaution ausschließen.</Polozka>
        <Polozka>Die Anmeldung des ständigen Wohnsitzes oder die Aufnahme einer nahestehenden Person in den Haushalt verbieten.</Polozka>
      </Seznam>
      <P>
        Solche Vereinbarungen bleiben unberücksichtigt, selbst wenn der Mieter sie unterschreibt. Der Rest des
        Nachtrags fällt dadurch aber nicht — er gilt weiter.
      </P>

      <H2 id="chyby">Die häufigsten Fehler</H2>
      <Seznam cislovany>
        <Polozka><strong>Mündliche Vereinbarung.</strong> „Wir haben das am Telefon ausgemacht“ lässt sich nach einem Jahr kaum beweisen.</Polozka>
        <Polozka><strong>Nachtrag ohne Datum des Inkrafttretens.</strong> Dann streiten die Parteien, ab wann der neue Betrag gilt.</Polozka>
        <Polozka><strong>Änderung nur als Differenz beschrieben.</strong> Statt „die Miete erhöht sich um 1.500 CZK“ schreiben Sie den vollständigen neuen Wortlaut des Artikels.</Polozka>
        <Polozka><strong>Verlängerung nach Ablauf der Frist unterschrieben.</strong> Wenn der Mieter in der Zwischenzeit weiter dort gewohnt hat und Sie ihn nicht zur Räumung aufgefordert haben, kann sich das Mietverhältnis nach drei Monaten von selbst erneuert haben (für dieselbe Dauer, höchstens für zwei Jahre), und der Nachtrag regelt dann etwas anderes, als Sie denken.</Polozka>
        <Polozka><strong>Nachtrag, der einen Artikel ändert, den bereits ein anderer Nachtrag geändert hat.</strong> Verweisen Sie immer auf den aktuellen Wortlaut.</Polozka>
      </Seznam>
      <P>
        Bei einer Mieterhöhung ohne Zustimmung des Mieters kommt kein Nachtrag zustande, und Sie müssen den
        gesetzlichen Weg gehen — den beschreibe ich im Artikel <OdkazClanek slug="zvyseni-najmu">Wie Sie die Miete erhöhen</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio führen Sie den Vertrag bei der jeweiligen Immobilie samt Laufzeit und Zahlungsaufstellung.
          Ändert ein Nachtrag die Miete ab einem bestimmten Datum, tragen Sie die neue Höhe ein, und die
          monatlichen Zahlungen werden danach neu berechnet — ältere Monate bleiben beim ursprünglichen Betrag,
          sodass Ihre Unterlagen dem entsprechen, was tatsächlich galt.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5. Oktober 2026" zdroje={META.zdroje} />
    </>
  )
}
