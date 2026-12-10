import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vynos-z-pronajmu',
  nadpis: 'Mietrendite einer Wohnung in Tschechien: so rechnen Sie ehrlich',
  perex: 'Die Bruttorendite sagt Ihnen, dass die Wohnung fünf Prozent abwirft. Nach Abzug dessen, was wirklich gezahlt wird, bleibt oft die Hälfte. Wie Sie die Nettorendite berechnen, was zu den Kosten gehört und warum die Eigenkapitalrendite eine andere Zahl ist als die Rendite auf den Wohnungspreis.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 9,
  sekce: [
    { id: 'hruby', nadpis: 'Bruttorendite und warum sie allein nicht reicht' },
    { id: 'cisty', nadpis: 'Nettorendite: was abgezogen werden muss' },
    { id: 'kapital', nadpis: 'Rendite auf das Eigenkapital' },
    { id: 'neobsazenost', nadpis: 'Rechnen Sie damit, dass die Wohnung mal leer steht' },
    { id: 'zhodnoceni', nadpis: 'Wertsteigerung ist keine Rendite, solange Sie nicht verkaufen' },
    { id: 'srovnani', nadpis: 'Womit Sie die Rendite vergleichen sollten' },
  ],
  faq: [
    {
      otazka: 'Welche Rendite ist bei einer Wohnung gut?',
      odpoved: 'Eine universelle Zahl gibt es nicht, und wer eine behauptet, will etwas verkaufen. Sinnvoll ist der Vergleich mit einer risikolosen Alternative: Bringt Ihnen ein Sparkonto oder eine Staatsanleihe ähnlich viel wie die Nettorendite der Wohnung, bekommen Sie für Risiko und Arbeit nichts extra. Der Unterschied zwischen beiden ist das, was Ihnen die Vermietung für den Aufwand zahlt.',
    },
    {
      otazka: 'Soll ich die Hypothekenrate in die Rendite einrechnen?',
      odpoved: 'In die Nettorendite auf den Immobilienpreis nicht — sie soll die Immobilie messen, nicht die Art der Finanzierung. In die Eigenkapitalrendite ja, aber nur den Zinsanteil; die Tilgung ist kein Kostenfaktor, sondern nur eine Umschichtung von Geld vom Konto ins Vermögen.',
    },
    {
      otazka: 'Gehören auch Abschreibungen zu den Kosten?',
      odpoved: 'In die Steuerberechnung ja, in die Geldrechnung nicht. Die Abschreibung senkt die Steuer, aber es fließt kein Geld von Ihrem Konto ab. Um zu beurteilen, ob sich die Wohnung lohnt, rechnen Sie vor allem mit Geld; die Abschreibung zählen Sie dann als Steuerersparnis hinzu.',
    },
    {
      otazka: 'Wie berechne ich die Rendite, wenn ich die Wohnung erst kaufe?',
      odpoved: 'Rechnen Sie in den Anschaffungspreis auch die Nebenkosten ein — die Gebühr für die Eintragung ins Grundbuch (katastr), das Gutachten, Rechtsberatung, die Provision und vor allem die Kosten, um die Wohnung vermietbar zu machen. Ohne sie fällt die Rendite um ein ganzes Prozent zu optimistisch aus.',
    },
    {
      otazka: 'Ist es sinnvoll, die Rendite einer Wohnung zu berechnen, die ich schon seit Jahren besitze?',
      odpoved: 'Ja, aber nicht vom ursprünglichen Kaufpreis. Rechnen Sie mit dem heutigen Marktwert: Das ist der Betrag, den Sie tatsächlich in der Wohnung halten. Eine vor zehn Jahren gekaufte Wohnung kann vom damaligen Preis eine schöne Rendite zeigen und vom heutigen eher wenig — und genau die zweite Zahl entscheidet, ob Sie sie weiter halten.',
    },
  ],
  zdroje: ['Eigene Berechnung; die verwendeten Sätze und Fristen beruhen auf den zum Aktualisierungsdatum geltenden tschechischen Steuervorschriften.'],
}

export default function VynosZPronajmu() {
  return (
    <>
      <Perex>
        „Die Wohnung bringt sechs Prozent.“ Fast immer ist das die Bruttorendite, also die Jahresmiete geteilt
        durch den Preis. Die Zahlen, die nach Steuer, Versicherung, Reparaturfonds und einem leeren Monat
        übrig bleiben, sehen ganz anders aus.
      </Perex>

      <Shrnuti>
        <li>Bruttorendite = Jahresmiete ÷ Anschaffungspreis einschließlich Nebenkosten.</li>
        <li>Die Nettorendite zieht alles ab, was von Ihrem Konto abfließt.</li>
        <li>Leerstand ist kein Pech, sondern ein Posten im Budget.</li>
        <li>Wertsteigerung ist keine Einnahme, solange Sie nicht verkaufen.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="hruby">Bruttorendite und warum sie allein nicht reicht</H2>
      <P>
        Die Bruttorendite ist die einfachste Zahl, die Sie zu einer Wohnung haben können:
      </P>
      <Ramecek druh="priklad">
        <p>
          Wohnung für 4.500.000 CZK, Miete 18.000 CZK monatlich ohne Nebenkosten.<br />
          Jahresmiete 216.000 CZK ÷ 4.500.000 CZK = <strong>4,8 % Bruttorendite</strong>.
        </p>
      </Ramecek>
      <P>
        Zwei Dinge blähen diese Zahl am häufigsten auf. Erstens: In den Preis wird nur der Kaufpreis
        eingerechnet, nicht das, was der Kauf tatsächlich gekostet hat. Zweitens: In die Miete werden auch die
        Nebenkostenvorauszahlungen eingerechnet, die aber nicht Ihre Einnahme sind — Sie ziehen sie nur ein
        und <OdkazClanek slug="vyuctovani-sluzeb">rechnen sie am Jahresende ab</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Zum Anschaffungspreis gehören auch die Nebenkosten: die Gebühr für die Eintragung ins Grundbuch
          (katastr), das Gutachten für die Bank, Rechtsberatung, eine etwaige Provision und vor allem das,
          was Sie in die Wohnung stecken mussten, bevor sie vermietbar war. Bei einer älteren Wohnung sind das
          oft Hunderttausende, und sie verschieben die Rendite um ein halbes Prozent oder mehr.
        </p>
      </Ramecek>

      <H2 id="cisty">Nettorendite: was abgezogen werden muss</H2>
      <P>
        Die Nettorendite rechnet mit dem, was wirklich von Ihrem Konto abfließt. Die Liste ist nicht lang, aber
        kaum jemand hat sie vollständig:
      </P>
      <Tabulka
        hlavicka={['Posten', 'Typischerweise pro Jahr', 'Anmerkung']}
        radky={[
          ['Grundsteuer (daň z nemovitých věcí)', 'Hunderte bis einige Tausend', 'zahlt der Eigentümer, die Sätze sind seit 2024 gestiegen'],
          ['Immobilienversicherung', 'einige Tausend', 'steuerlich abzugsfähige Ausgabe'],
          ['Beitrag zum Reparaturfonds (fond oprav)', 'Tausende bis Zehntausende', 'bei einer Einheit in einer Eigentümergemeinschaft (SVJ), trägt der Eigentümer'],
          ['Reparaturen und Instandhaltung', 'schwer zu schätzen, bilden Sie Rücklagen', 'der am meisten unterschätzte Posten'],
          ['Revisionen', 'Hunderte bis Tausende', 'Gas, Elektrik, Schornstein'],
          ['Leerstand', 'siehe unten', 'rechnen Sie damit, auch wenn es dieses Jahr keinen gab'],
          ['Einkommensteuer', '15 % der Bemessungsgrundlage', 'nach Abzug der Ausgaben oder der Pauschale'],
        ]}
      />
      <P>
        Die Nettorendite berechnen Sie dann als <strong>(Jahresmiete − jährliche Kosten) ÷ Anschaffungspreis</strong>.
        Aus dem Beispiel oben: 216.000 CZK Miete, 38.000 CZK Kosten, Steuer 26.700 CZK auf die Differenz —
        übrig bleiben 151.300 CZK, also <strong>3,4 % Nettorendite</strong>. Von den 4,8 % ist fast ein Drittel
        verschwunden.
      </P>
      <P>
        Wie viel Steuer Sie genau zahlen, hängt davon ab, ob Sie die tatsächlichen Ausgaben oder die
        <OdkazHeslo slug="vydajovy-pausal"> Ausgabenpauschale</OdkazHeslo> geltend machen. Beide Varianten
        nebeneinander berechnet der <OdkazKalkulacka slug="dan-z-pronajmu">Rechner für die Steuer auf Mieteinnahmen</OdkazKalkulacka>,
        die Zusammenhänge erläutert der <OdkazClanek slug="dane-z-pronajmu">Artikel über die Steuer auf Mieteinnahmen</OdkazClanek>.
      </P>

      <H2 id="kapital">Rendite auf das Eigenkapital</H2>
      <P>
        Zwei verschiedene Fragen, zwei verschiedene Zahlen:
      </P>
      <Seznam>
        <Polozka>
          <strong>Lohnt sich die Wohnung?</strong> → Rendite auf den gesamten Anschaffungspreis, unabhängig
          davon, wie sie finanziert ist. Misst die Immobilie.
        </Polozka>
        <Polozka>
          <strong>Lohnt es sich für mich, mein Geld hineinzustecken?</strong> → Eigenkapitalrendite, also auf
          das, was Sie aus eigenen Mitteln in die Wohnung gesteckt haben. Misst Ihre Investition.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Dieselbe Wohnung für 4.500.000 CZK, Hypothek 3.000.000 CZK, eigenes Geld 1.500.000 CZK.
          Zinsen pro Jahr 135.000 CZK (4,5 %). Das Nettoeinkommen nach Kosten und Steuer betrug 151.300 CZK,
          nach Zinsen bleiben 16.300 CZK.<br />
          Eigenkapitalrendite: 16.300 ÷ 1.500.000 = <strong>1,1 %</strong>.<br />
          Gleichzeitig haben Ihnen die Mieter im Laufe des Jahres aber einen Teil der Hypothek getilgt — und
          der bleibt Ihnen als Vermögen.
        </p>
      </Ramecek>
      <P>
        Genau das macht der Hebel in beide Richtungen. Ist der Zins niedriger als die Nettorendite der
        Immobilie, hebt die Hypothek Ihre Rendite auf das eigene Geld. Ist er höher, senkt sie sie — und kann
        sie sogar unter null drücken. Grenzen und Bedingungen
        erläutert der <OdkazClanek slug="hypoteka-na-investicni-byt">Artikel über die Hypothek für eine Anlagewohnung</OdkazClanek>.
      </P>

      <H2 id="neobsazenost">Rechnen Sie damit, dass die Wohnung mal leer steht</H2>
      <P>
        Zwischen zwei Mietern gibt es fast immer eine Lücke: Kündigungsfrist, Reinigung, Streichen, Inserat,
        Besichtigungen, Unterschrift. Ein Monat ist eine optimistische Schätzung.
      </P>
      <P>
        Ein leerer Monat pro Jahr bedeutet, dass 11 Mieten statt 12 eingehen — also 8,3 % weniger Einnahmen.
        Aus der Nettorendite von 3,4 % werden im Beispiel oben 3,1 %. Und das ist der Fall, in dem nichts
        schiefgeht.
      </P>
      <Ramecek druh="pozor">
        <p>
          Rechnen Sie Leerstand nicht nach dem Motto „dieses Jahr ist es nicht passiert, also null“. Rechnen
          Sie ihn als Durchschnitt: Wechseln Ihre Mieter alle drei Jahre und dauert der Wechsel einen Monat,
          ist das ein Monat von 36 — also dauerhaft etwa 2,8 % pro Jahr.
        </p>
      </Ramecek>

      <H2 id="zhodnoceni">Wertsteigerung ist keine Rendite, solange Sie nicht verkaufen</H2>
      <P>
        Eine Wohnung, die Sie für 3.000.000 CZK gekauft haben und die heute 4.500.000 CZK wert ist, hat Ihnen
        1.500.000 CZK eingebracht. Auf dem Papier. Solange Sie nicht verkaufen, ist das keine Einnahme — davon
        kann man nicht leben und keine Dachreparatur bezahlen.
      </P>
      <P>
        Außerdem gehört nicht alles davon Ihnen. Ist der Verkaufserlös nicht steuerfrei, versteuern Sie
        ihn — und dabei entscheidet, wann Sie die Wohnung erworben haben.
        Das erläutert der <OdkazClanek slug="dan-pri-prodeji-bytu">Artikel über die Steuer beim Wohnungsverkauf</OdkazClanek>.
      </P>
      <P>
        Die Wertsteigerung in die Mietrendite einzurechnen heißt also, zwei verschiedene Dinge zu vermischen.
        Die Miete ist eine regelmäßige Einnahme mit regelmäßigen Kosten. Die Wertsteigerung ist ein einmaliger
        und unsicherer Posten, der sich einmal zeigt — oder auch nicht.
      </P>

      <H2 id="srovnani">Womit Sie die Rendite vergleichen sollten</H2>
      <P>
        Die Zahl allein sagt nichts. Sinn ergibt sie erst im Vergleich — und zwar nicht mit einer anderen
        Wohnung, sondern mit der Alternative, die Sie haben.
      </P>
      <Seznam>
        <Polozka>
          <strong>Mit dem risikolosen Zins.</strong> Ein Sparkonto oder eine Staatsanleihe kostet nichts und
          macht keine Arbeit. Der Unterschied zwischen ihnen und der Nettorendite der Wohnung ist das, was
          Ihnen die Vermietung für Risiko und Arbeit zahlt. Ist der Unterschied null, machen Sie es umsonst.
        </Polozka>
        <Polozka>
          <strong>Mit Ihrer eigenen Zeit.</strong> Vermietung ist kein passives Einkommen. Besichtigungen,
          Abrechnungen, Revisionen, Reparaturen, ab und zu ein Streit. Wenn Sie das selbst machen, sind es
          einige Dutzend Stunden pro Jahr — und die sind in der Rendite nicht eingerechnet.
        </Polozka>
        <Polozka>
          <strong>Mit dem Zustand der Wohnung.</strong> Eine Wohnung, die in fünf Jahren ein neues Bad und neue
          Fenster braucht, hat nicht die Rendite, die die Tabelle zeigt. Sie hat eine um diese Renovierung
          niedrigere — nur eben noch nicht bezahlte.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          In Housio sehen Sie bei jeder Wohnung die Einnahmen und Ausgaben des Jahres nebeneinander und dazu
          die Belegung — also genau die Zahlen, aus denen sich die Nettorendite berechnet. Sie müssen sie nicht
          in der Bank und im Rechnungsordner zusammensuchen und nicht schätzen, wie viele Monate die Wohnung
          leer stand.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7. Oktober 2026" zdroje={META.zdroje} />
    </>
  )
}
