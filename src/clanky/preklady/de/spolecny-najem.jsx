import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'spolecny-najem',
  nadpis: 'Gemeinsame Miete in Tschechien: mehrere Mieter im Vertrag, und einer zieht aus',
  perex: 'Drei Studierende in einem Vertrag wirken wie eine Sicherheit — sie zahlen füreinander. Bis einer auszieht und die beiden anderen sagen, dass sie für ihn nicht zahlen. Was das Gesetz wirklich sagt und wie Sie das vorab regeln.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'co-to-je', nadpis: 'Was gemeinsame Miete bedeutet' },
    { id: 'dluh', nadpis: 'Wer Ihnen schuldet, wenn einer nicht zahlt' },
    { id: 'odchod', nadpis: 'Einer der Mieter will ausziehen' },
    { id: 'vypoved', nadpis: 'Kündigung bei gemeinsamer Miete' },
    { id: 'manzele', nadpis: 'Ehepaare sind ein Sonderfall' },
    { id: 'smlouva', nadpis: 'Was Sie vorab vereinbaren sollten' },
  ],
  faq: [
    {
      otazka: 'Kann ich die gesamte Miete von einem der gemeinsamen Mieter verlangen?',
      odpoved: 'Nur wenn Sie im Vertrag eine gesamtschuldnerische Haftung vereinbart haben. Das Gesetz sagt, dass gemeinsame Mieter die gleichen Rechte und Pflichten haben und dass die Bestimmungen über die Gesellschaft entsprechend angewendet werden — daraus wird eher eine geteilte Schuld abgeleitet. Ohne ausdrückliche Vereinbarung verlangen Sie von einem Mieter also seinen Anteil, nicht das Ganze.',
    },
    {
      otazka: 'Wie scheidet einer der gemeinsamen Mieter aus dem Vertrag aus?',
      odpoved: 'Durch Vereinbarung aller Parteien, also durch einen Nachtrag, den Sie und alle Mieter unterschreiben. Von sich aus kann er aus der gemeinsamen Miete nicht ausscheiden — das Mietverhältnis ist eines und gilt für alle. Eine einseitige Kündigung beendet das ganze Mietverhältnis, nicht nur einen Teil davon.',
    },
    {
      otazka: 'Kann ein neuer Mitbewohner dem Vertrag beitreten?',
      odpoved: 'Ja. Das Gesetz sieht das ausdrücklich vor: Gemeinsamer Mieter wird auch, wer mit Zustimmung der Parteien dem Vertrag beitritt. Praktisch heißt das: ein Nachtrag, unterschrieben von Ihnen und allen bisherigen Mietern.',
    },
    {
      otazka: 'Wem zahle ich die Kaution zurück, wenn die Mieter nacheinander ausziehen?',
      odpoved: 'Die Kaution (jistota) haben Sie einmal erhalten und zahlen sie einmal zurück, am Ende des Mietverhältnisses. Wem genau, vereinbaren Sie schon im Vertrag — sonst entscheiden Sie am Ende einen Streit zwischen Leuten, mit dem Sie nichts zu tun haben. Am einfachsten ist es, ein Konto für die Rückzahlung festzulegen.',
    },
    {
      otazka: 'Muss ich allen gemeinsamen Mietern kündigen?',
      odpoved: 'Ja. Das Mietverhältnis ist eines, also muss die Kündigung jedem von ihnen zugestellt werden. Wird sie einem nicht zugestellt, ist die Kündigung unwirksam — und die dreimonatige Frist beginnt erst nach ordnungsgemäßer Zustellung an alle neu.',
    },
    {
      otazka: 'Ist gemeinsame Miete günstiger als ein Mieter mit Untermietern?',
      odpoved: 'Für Sie in der Regel ja: Sie haben ein Vertragsverhältnis mit jedem, der in der Wohnung wohnt, und jeder von ihnen haftet für das, was er nutzt. Bei einem Mieter mit Untermietern haben Sie nur zu ihm ein Verhältnis und regeln alles über ihn.',
    },
  ],
  zdroje: ['§ 2270 und § 2271 des Bürgerlichen Gesetzbuchs', '§ 745 und § 2272 des Bürgerlichen Gesetzbuchs'],
}

export default function SpolecnyNajem() {
  return (
    <>
      <Perex>
        Gemeinsame Miete (společný nájem) wirkt wie eine Versicherung — zahlt einer nicht, zahlen die anderen. Nur ergibt sich das
        nicht von selbst aus dem Gesetz. Sie müssen es vereinbaren, und die meisten Verträge regeln es nicht.
      </Perex>

      <Shrnuti>
        <li>Gemeinsame Miete entsteht, wenn mehrere Personen den Vertrag unterschreiben.</li>
        <li>Eine gesamtschuldnerische Haftung ergibt sich nicht aus dem Gesetz — sie muss im Vertrag stehen.</li>
        <li>Ein Mieter kann nur durch Vereinbarung ausscheiden, nicht allein.</li>
        <li>Die Kündigung muss jeder von ihnen erhalten, sonst ist sie unwirksam.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">Was gemeinsame Miete bedeutet</H2>
      <P>
        Nach <Zakon>§ 2270</Zakon> werden alle, die mit dem Vermieter einen Mietvertrag schließen, gemeinsame
        Mieter. Dasselbe gilt für jemanden, der dem Vertrag später mit Zustimmung der Parteien
        beitritt. <Zakon>§ 2271</Zakon> fügt hinzu, dass gemeinsame Mieter die gleichen Rechte
        und Pflichten haben und dass die Bestimmungen über die Gesellschaft entsprechend angewendet werden.
      </P>
      <P>
        Entscheidend ist, was daraus <strong>nicht</strong> folgt: dass Ihnen jeder von ihnen die gesamte
        Miete schuldet. Aus der entsprechenden Anwendung der Regeln über die Gesellschaft wird eher abgeleitet, dass sie sich
        zu gleichen Teilen beteiligen. Wenn also drei Studierende 21.000 CZK zahlen und einer seine
        7.000 CZK nicht mehr überweist, haben Sie ohne Weiteres keinen Anspruch, von den beiden anderen die Nachzahlung zu verlangen.
      </P>
      <Ramecek druh="pozor">
        <p>
          Das ist der häufigste Irrtum bei Studentenwohnungen. Der Vermieter glaubt, er habe drei Schuldner
          für den vollen Betrag, und in Wirklichkeit hat er drei Schuldner für je ein Drittel. Beheben lässt sich das mit einem einzigen
          Satz im Vertrag — siehe letztes Kapitel.
        </p>
      </Ramecek>

      <H2 id="dluh">Wer Ihnen schuldet, wenn einer nicht zahlt</H2>
      <Tabulka
        hlavicka={['', 'Ohne Vereinbarung im Vertrag', 'Mit gesamtschuldnerischer Haftung']}
        radky={[
          ['Von wem Sie fordern', 'von jedem seinen Anteil', 'von jedem beliebigen den ganzen Schuldbetrag'],
          ['Wenn einer verschwindet', 'seinen Anteil fordern Sie von ihm', 'die anderen zahlen, wer, ist nicht Ihr Problem'],
          ['Ausgleich zwischen den Mietern', 'betrifft Sie nicht', 'betrifft Sie nicht'],
          ['Kaution', 'deckt die Schulden aller zusammen', 'deckt die Schulden aller zusammen'],
        ]}
      />
      <P>
        Der praktische Unterschied ist enorm und zeigt sich genau in dem Moment, in dem einer der Mieter
        nicht mehr erreichbar ist. Das Vorgehen bei Schulden beschreibt
        der Artikel <OdkazClanek slug="neplatici-najemnik">über den nicht zahlenden Mieter</OdkazClanek> —
        bei gemeinsamer Miete prüfen Sie nur doppelt, an wen genau Sie die Aufforderung schicken.
      </P>

      <H2 id="odchod">Einer der Mieter will ausziehen</H2>
      <P>
        Das betrifft fast jede Wohngemeinschaft. Und das Gesetz hat darauf keine Antwort — das Mietverhältnis ist eines,
        und man kann sich daraus nicht „abmelden“.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Vereinbarung aller Parteien.</strong> Der einzige saubere Weg. Ein Nachtrag, in dem der ausziehende
          Mieter aus dem Vertrag ausscheidet und die übrigen das Mietverhältnis fortsetzen, unterschrieben von Ihnen und allen.
          Was der Nachtrag enthalten sollte, erläutert der <OdkazClanek slug="dodatek-ke-smlouve">Artikel über Nachträge</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Beitritt eines Nachfolgers.</strong> Der neue Mitbewohner wird gemeinsamer Mieter,
          wenn sich alle einigen. Es ist derselbe Nachtrag, nur um eine Unterschrift länger. Denken Sie daran,
          den neuen Mieter genauso zu <OdkazClanek slug="provereni-najemnika">prüfen</OdkazClanek> wie
          den ersten — das ist keine Formalität.
        </Polozka>
        <Polozka>
          <strong>Sie unterschreiben nichts.</strong> Dann bleibt der ausziehende Mieter Mieter mit allem Drum und Dran:
          Er muss weiter zahlen und hat weiter das Recht, die Wohnung zu nutzen. Das ist meist unangenehm für alle
          und endet gewöhnlich mit der Kündigung des gesamten Mietverhältnisses.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Drei Mieter, Vertrag auf zwei Jahre. Nach einem Jahr geht einer zum Erasmus und will aus dem Vertrag raus.
          Richtig: ein Nachtrag, in dem er ausscheidet und ein vierter eintritt, und alle vier plus Sie
          unterschreiben ihn. Falsch: Der Ausziehende schickt Ihnen eine E-Mail „ab September wohne ich nicht mehr dort“. Damit
          passiert nichts — er ist weiterhin Mieter, und seine Pflichten aus dem Vertrag laufen weiter.
        </p>
      </Ramecek>

      <H2 id="vypoved">Kündigung bei gemeinsamer Miete</H2>
      <P>
        Das Mietverhältnis ist eines, also betrifft die Kündigung alle. Daraus folgen zwei Dinge, an denen
        Kündigungen vor Gericht scheitern:
      </P>
      <Seznam>
        <Polozka>
          <strong>Sie müssen jedem zustellen.</strong> Es reicht nicht, einen Umschlag in den Briefkasten der Wohnung zu werfen.
          Jeder gemeinsame Mieter muss die Kündigung erhalten — und Sie müssen das belegen können.
          Stellen Sie einem nicht zu, entfaltet die Kündigung überhaupt keine Wirkung.
        </Polozka>
        <Polozka>
          <strong>Auch die Aufforderung zur Abhilfe an jeden.</strong> Bei einer Kündigung wegen Pflichtverletzung
          ist eine vorherige schriftliche Aufforderung Voraussetzung. Für sie gilt dasselbe.
          Einzelheiten im Artikel <OdkazClanek slug="vypoved-z-najmu">über die Kündigung des Mietverhältnisses</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Die Kündigungsfrist beträgt auch hier drei Monate und läuft ab dem ersten Tag des Monats, der auf die Zustellung folgt
        — auf die Zustellung an den <strong>letzten</strong> der Mieter.
      </P>

      <H2 id="manzele">Ehepaare sind ein Sonderfall</H2>
      <P>
        Bei Ehepaaren wird die gemeinsame Miete an anderer Stelle geregelt. Schließt einer der Ehegatten während
        der Ehe einen Mietvertrag, entsteht nach <Zakon>§ 745</Zakon> ein gemeinsames Mietrecht beider —
        auch wenn nur einer den Vertrag unterschrieben hat.
      </P>
      <P>
        Für Sie bedeutet das, dass der andere Ehegatte Mieter ist, auch wenn Sie ihn nie gesehen haben: Kündigung
        und Aufforderungen müssen Sie beiden zustellen. Ehegatten können etwas anderes vereinbaren, aber eine solche Vereinbarung müssen Sie
        belegt haben, sonst sollten Sie davon ausgehen, dass es zwei Mieter gibt.
      </P>

      <H2 id="smlouva">Was Sie vorab vereinbaren sollten</H2>
      <P>
        Gemeinsame Miete ist für Sie besser als ein Mieter mit Untermietern — Sie haben ein Verhältnis zu jedem,
        der in der Wohnung wohnt. Sie steht und fällt aber mit drei Sätzen im Vertrag.
      </P>
      <Ramecek druh="vzor">
        <p>
          „Die Mieter haften gesamtschuldnerisch; der Vermieter ist berechtigt, die Erfüllung
          der gesamten Schuld von jedem von ihnen zu verlangen. Eine Änderung in der Person der Mieter, einschließlich des Beitritts eines weiteren
          Mieters und des Ausscheidens eines von ihnen, ist nur durch einen schriftlichen Nachtrag möglich, der von allen
          Vertragsparteien unterzeichnet wird. Die Kaution wird nach Beendigung des Mietverhältnisses auf das Konto Nr. … zurückgezahlt, unabhängig davon,
          wer sie geleistet hat.“
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>Die gesamtschuldnerische Haftung</strong> ist der wichtigste Satz. Ohne ihn fordern Sie von jedem nur
          seinen Anteil.
        </Polozka>
        <Polozka>
          <strong>Änderung nur per Nachtrag</strong> gibt Ihnen den Hebel, einen neuen Mitbewohner zu prüfen,
          bevor er Mieter wird.
        </Polozka>
        <Polozka>
          <strong>Ein Konto für die Rückzahlung der Kaution.</strong> Sonst entscheiden Sie am Ende des Mietverhältnisses einen Streit,
          der Sie nichts angeht. Wie die Kaution zurückgezahlt wird und was davon abgezogen werden darf, erläutert
          der Artikel <OdkazClanek slug="jistota-kauce">über die Kaution</OdkazClanek>; die Zinsen, die am Ende
          des Mietverhältnisses hinzukommen, berechnet der <OdkazKalkulacka slug="urok-z-kauce">Rechner für
          Kautionszinsen</OdkazKalkulacka>.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          In Housio führen Sie bei einem Vertrag alle Mieter samt Kontakten, sodass Sie bei einer Aufforderung oder
          Kündigung wissen, an wen überall zugestellt werden muss. Zahlungen und Kaution bleiben beim Vertrag, nicht bei einer
          Person — und wenn sich die Zusammensetzung der Mitbewohner ändert, bleibt die Historie nachvollziehbar.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7. Oktober 2026" zdroje={META.zdroje} />
    </>
  )
}
