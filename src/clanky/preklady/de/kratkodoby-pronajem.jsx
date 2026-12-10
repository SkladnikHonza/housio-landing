import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'kratkodoby-pronajem',
  nadpis: 'Kurzzeitvermietung und Airbnb in Tschechien: was Sie alles erfüllen müssen',
  perex: 'Warum die Kurzzeitvermietung anders besteuert wird als eine klassische Miete, was die Aufenthaltsgebühr bedeutet, wann Sie zur identifizierten Person für die Mehrwertsteuer werden und welche Aufzeichnungen Sie führen müssen.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 10,
  sekce: [
    { id: 'rozdil', nadpis: 'Miete oder Beherbergungsdienstleistung' },
    { id: 'zivnost', nadpis: 'Gewerbeberechtigung' },
    { id: 'dane', nadpis: 'Steuern und Sozialabgaben' },
    { id: 'dph', nadpis: 'Mehrwertsteuer und identifizierte Person' },
    { id: 'poplatek', nadpis: 'Aufenthaltsgebühr' },
    { id: 'evidence', nadpis: 'Gästeregistrierung und Ausländer' },
    { id: 'dum', nadpis: 'Eigentümergemeinschaft und Nachbarn' },
    { id: 'vyplati', nadpis: 'Lohnt es sich gegenüber der Langzeitmiete?' },
  ],
  faq: [
    {
      otazka: 'Kann ich Einnahmen aus Airbnb nach § 9 wie Mieteinnahmen versteuern?',
      odpoved: 'In der Regel nicht. Sobald Sie zur Unterkunft Leistungen wie Reinigung, Wäschewechsel oder Schlüsselübergabe an Gäste erbringen, handelt es sich um eine Beherbergungsdienstleistung nach § 7, also um Einkünfte aus selbständiger Tätigkeit mit allem, was dazugehört.',
    },
    {
      otazka: 'Wie hoch ist die Aufenthaltsgebühr?',
      odpoved: 'Die Obergrenze des Satzes beträgt 50 CZK pro Person und angefangenem Aufenthaltstag, ausgenommen der Anreisetag. Den konkreten Satz legt die Gemeinde per Verordnung fest, er kann also in jeder Stadt anders sein — und die Gebühr ist nicht Ihre Einnahme, Sie ziehen sie nur ein und führen sie ab.',
    },
    {
      otazka: 'Muss ich mehrwertsteuerpflichtig sein?',
      odpoved: 'Steuerpflichtiger Unternehmer (plátce DPH) werden Sie erst nach Überschreiten der Umsatzgrenze. Zur identifizierten Person werden Sie aber praktisch sofort, sobald Sie eine Leistung aus dem Ausland beziehen — etwa die Provision von Airbnb oder Booking.com. Dann geben Sie eine Mehrwertsteuererklärung für die bezogenen Leistungen ab, ohne steuerpflichtiger Unternehmer zu sein.',
    },
    {
      otazka: 'Muss ich Gäste bei der Fremdenpolizei melden?',
      odpoved: 'Der Beherberger führt ein Gästebuch und meldet Ausländer innerhalb der vorgeschriebenen Frist bei der Fremdenpolizei. Die Plattformen erledigen das nicht für Sie.',
    },
    {
      otazka: 'Kann mir die Eigentümergemeinschaft die Kurzzeitvermietung verbieten?',
      odpoved: 'Für sich allein kann sie sie nicht verbieten, aber sie kann Regeln für die Nutzung der Gemeinschaftsflächen beschließen und den Ersatz erhöhter Kosten verlangen. Streit um Kurzzeitvermietungen in Wohnhäusern ist häufig — schauen Sie in die Satzung, bevor Sie anfangen.',
    },
  ],
  zdroje: ['§ 7 des Einkommensteuergesetzes', 'Gesetz Nr. 565/1990 Slg., über örtliche Gebühren', 'Gesetz Nr. 326/1999 Slg., über den Aufenthalt von Ausländern'],
}

export default function KratkodobyPronajem() {
  return (
    <>
      <Perex>
        Kurzzeitvermietung sieht aus wie Vermietung, ist rechtlich und steuerlich aber etwas anderes — eine
        Beherbergungsdienstleistung (ubytovací služba). Der Unterschied zeigt sich im Gewerberegister, in der
        Steuererklärung, bei der Mehrwertsteuer (DPH) und darin, was Sie der Gemeinde und der Polizei melden müssen.
      </Perex>

      <Shrnuti>
        <li>Kurzzeitige Unterbringung wird nach § 7 als selbständige Tätigkeit besteuert, nicht nach § 9 als Miete.</li>
        <li>Darauf werden Sozial- und Krankenversicherungsbeiträge fällig, anders als bei der klassischen Miete.</li>
        <li>Die Aufenthaltsgebühr ziehen Sie von den Gästen ein und führen sie an die Gemeinde ab — der Höchstsatz beträgt 50 CZK pro Person und Nacht.</li>
        <li>Die Provision einer ausländischen Plattform macht Sie zur identifizierten Person für die Mehrwertsteuer.</li>
        <li>Sie führen ein Gästebuch und melden Ausländer bei der Fremdenpolizei.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="rozdil">Miete oder Beherbergungsdienstleistung</H2>
      <P>
        Entscheidend sind der Zweck und das, was Sie rund um das Wohnen bieten. Bei der Miete geht es um die
        Befriedigung des Wohnbedarfs — jemand wohnt dort. Eine Beherbergungsdienstleistung ist eine vorübergehende
        Unterbringung mit Leistungen.
      </P>
      <Tabulka
        hlavicka={['', 'Wohnungsmiete', 'Beherbergungsdienstleistung']}
        radky={[
          ['Zweck', 'Wohnen', 'vorübergehende Unterbringung'],
          ['Dauer', 'Monate und Jahre', 'Tage und Wochen'],
          ['Leistungen', 'nur Energie und Hausbetrieb', 'Reinigung, Wäsche, Schlüsselübergabe, Rezeption'],
          ['Besteuert nach', '§ 9', '§ 7'],
          ['Sozialabgaben', 'fallen nicht an', 'Sozial- und Krankenversicherung'],
          ['Gewerbe', 'nicht nötig', 'nötig'],
        ]}
      />

      <H2 id="zivnost">Gewerbeberechtigung</H2>
      <P>
        Für Beherbergungsdienstleistungen brauchen Sie eine Gewerbeberechtigung (živnostenské oprávnění). Sie wird
        beim Gewerbeamt angemeldet und ist ein freies Gewerbe, Sie brauchen also keinen Befähigungsnachweis — aber
        Sie müssen sie haben, bevor Sie Gäste aufnehmen.
      </P>

      <H2 id="dane">Steuern und Sozialabgaben</H2>
      <P>
        Einkünfte aus einer Beherbergungsdienstleistung sind Einkünfte aus selbständiger Tätigkeit
        nach <Zakon>§ 7</Zakon>. Das bedeutet:
      </P>
      <Seznam>
        <Polozka>Einkommensteuer auf den Gewinn, mit der Möglichkeit pauschaler Ausgaben je nach Art des Gewerbes,</Polozka>
        <Polozka><strong>Sozial- und Krankenversicherungsbeiträge</strong>, die bei der Miete nach § 9 nicht anfallen,</Polozka>
        <Polozka>Übersichten für die Sozialversicherungsverwaltung und die Krankenkasse,</Polozka>
        <Polozka>in manchen Fällen auch die Möglichkeit der Pauschalsteuer, wenn Sie die Voraussetzungen erfüllen.</Polozka>
      </Seznam>
      <P>
        Gerade die Sozialabgaben gleichen den Ertrag der Kurzzeitvermietung oft stärker an die Langzeitmiete an,
        als man erwartet. Einen Vergleich der Steuerregelungen bei der klassischen Miete finden Sie
        im Artikel <OdkazClanek slug="dane-z-pronajmu">zur Steuer auf Mieteinkünfte</OdkazClanek>.
      </P>

      <H2 id="dph">Mehrwertsteuer und identifizierte Person</H2>
      <P>
        Steuerpflichtiger Unternehmer für die Mehrwertsteuer werden Sie erst nach Überschreiten der Umsatzgrenze.
        Viel früher werden Sie aber zur
        <strong> identifizierten Person</strong> (identifikovaná osoba) — es genügt, eine Leistung von einem
        Steuerpflichtigen mit Sitz in einem anderen Staat zu beziehen. Die Provision von Airbnb oder Booking.com
        ist genau eine solche Leistung.
      </P>
      <Ramecek druh="pozor">
        <p>
          Eine identifizierte Person ist kein steuerpflichtiger Unternehmer: Aus der eigenen Unterbringung führt sie
          keine Mehrwertsteuer ab und hat keinen Anspruch auf Vorsteuerabzug. Sie muss sich aber registrieren und
          für bezogene ausländische Leistungen die Steuer erklären und abführen. Genau das wird am häufigsten
          vergessen und rückwirkend nachveranlagt.
        </p>
      </Ramecek>
      <P>
        Die Plattformen melden außerdem im Rahmen europäischer Regeln Angaben über Beherberger an die
        Steuerverwaltung. Rechnen Sie damit, dass Einnahmen aus der Plattform sichtbar sind.
      </P>

      <H2 id="poplatek">Aufenthaltsgebühr</H2>
      <P>
        Die Aufenthaltsgebühr (poplatek z pobytu) zahlt der Gast, Sie ziehen sie nur ein und führen sie an die
        Gemeinde ab. Die Obergrenze des Satzes beträgt
        <strong> 50 CZK pro Person und angefangenem Aufenthaltstag</strong>, ausgenommen der Anreisetag; die
        konkrete Höhe legt die Gemeinde per Verordnung fest, und sie kann niedriger sein.
      </P>
      <Seznam>
        <Polozka>Sie führen ein Registerbuch nach der Gemeindeverordnung,</Polozka>
        <Polozka>die Gebühr führen Sie innerhalb der Fristen ab, die die Verordnung festlegt,</Polozka>
        <Polozka>die Gebühr ist <strong>nicht Ihre Einnahme</strong> — sie gehört nicht in die Steuererklärung.</Polozka>
      </Seznam>
      <P>
        Bestimmte Gästegruppen sind von der Gebühr befreit. Prüfen Sie das in der Verordnung Ihrer Gemeinde,
        Sätze und Befreiungen unterscheiden sich von Stadt zu Stadt.
      </P>

      <H2 id="evidence">Gästeregistrierung und Ausländer</H2>
      <Seznam>
        <Polozka><strong>Gästebuch (domovní kniha)</strong> — Name, Geburtsdatum, Ausweisdokument, Aufenthaltsdauer, Adresse.</Polozka>
        <Polozka><strong>Meldung von Ausländern</strong> bei der Fremdenpolizei innerhalb der vorgeschriebenen Frist ab der Unterbringung.</Polozka>
        <Polozka><strong>Aufbewahrung der Aufzeichnungen</strong> für die Dauer, die die Vorschriften verlangen.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Die Plattform meldet für Sie nichts. Kontrollen bei Kurzzeitvermietungen richten sich oft gerade auf die
          Gästeregistrierung und die Aufenthaltsgebühr, weil sich das leicht mit dem öffentlichen Belegungskalender
          abgleichen lässt.
        </p>
      </Ramecek>

      <H2 id="dum">Eigentümergemeinschaft und Nachbarn</H2>
      <P>
        Kurzzeitvermietung belastet die Gemeinschaftsflächen des Hauses stärker als gewöhnliches Wohnen. Die
        Eigentümergemeinschaft (SVJ) kann sie Ihnen für sich allein nicht verbieten, aber sie kann Regeln für die
        Nutzung der Gemeinschaftsflächen beschließen und den Ersatz erhöhter Kosten verlangen — und die Nachbarn
        können sich gegen Belästigungen wehren, die über das den Verhältnissen angemessene Maß hinausgehen.
      </P>
      <P>
        Praktischer Rat: Lesen Sie Satzung und Hausordnung, bevor Sie ein Codeschloss kaufen.
      </P>

      <H2 id="vyplati">Lohnt es sich gegenüber der Langzeitmiete?</H2>
      <Ramecek druh="priklad">
        <p>
          Wohnung im Zentrum einer Kreisstadt. <strong>Langfristig</strong> 20.000 CZK monatlich, also
          240.000 CZK jährlich, mit minimalem Aufwand und ohne Sozialabgaben.
        </p>
        <p>
          <strong>Kurzfristig</strong> bei 60 % Auslastung und 1.800 CZK pro Nacht sind es rund 394.000 CZK brutto.
          Ziehen Sie die Provision der Plattform, die Reinigung zwischen den Gästen, Wäsche, Verbrauchsmaterial,
          höhere Abnutzung, Sozialabgaben und Ihre Zeit ab — und der Unterschied schrumpft meist auf einige
          Zehntausend, nicht auf das Doppelte.
        </p>
      </Ramecek>
      <P>
        Kurzzeitvermietung ist sinnvoll in einer attraktiven Lage, wo die Auslastung wirklich hoch ist, und für
        jemanden, der es als Vollzeitunternehmen betreibt. Als Weg, mit einer Wohnung „ein bisschen mehr zu
        verdienen“, ist sie meist unvorteilhaft.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio kann bei einer Immobilie in den Modus Kurzzeitvermietung umschalten und einzelne Aufenthalte
          führen — Anreise, Abreise, Gästezahl, Preis pro Nacht, Reinigung und örtliche Gebühr. Daraus sehen Sie
          dann Umsatz und Auslastung und laden beides mit einem Export herunter, wenn Sie Zahlen belegen müssen.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1. Oktober 2026" zdroje={META.zdroje} />
    </>
  )
}
