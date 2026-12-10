import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'povinne-revize',
  nadpis: 'Pflichtprüfungen in der Mietwohnung in Tschechien: Strom, Gas und Schornstein',
  perex: 'Welche Prüfungen stattfinden müssen, wie oft, wer sie bezahlt und was passiert, wenn das Papier fehlt und ein Schaden entsteht. Mit Intervallen und dem, was in den Vertrag gehört.',
  tema: 'provoz',
  datum: '2026-10-05',
  upraveno: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co', nadpis: 'Was in der Wohnung eigentlich geprüft wird' },
    { id: 'lhuty', nadpis: 'Intervalle, die Sie kennen sollten' },
    { id: 'kdo', nadpis: 'Wer die Prüfung veranlasst und wer sie bezahlt' },
    { id: 'smlouva', nadpis: 'Was zu Prüfungen in den Vertrag gehört' },
    { id: 'skoda', nadpis: 'Was passiert, wenn das Papier fehlt und ein Schaden entsteht' },
    { id: 'evidence', nadpis: 'Wie Sie den Überblick behalten, damit nichts abläuft' },
  ],
  faq: [
    {
      otazka: 'Braucht eine vermietete Wohnung eine Prüfung der Elektroinstallation?',
      odpoved: 'Die regelmäßige Prüfung der Elektroinstallation erfolgt bei Wohnungen in der Regel alle fünf Jahre. Verantwortlich ist der Eigentümer; für die gemeinsamen Leitungen im Haus sorgt die Eigentümergemeinschaft, für die Leitungen in der Wohnung der Eigentümer der Einheit.',
    },
    {
      otazka: 'Wie oft wird Gas geprüft?',
      odpoved: 'Bei der Gasverbrauchsleitung und den Gasgeräten erfolgt einmal jährlich eine Kontrolle und alle drei Jahre eine Betriebsprüfung. Das gilt auch für eine Wohnung, die Sie vermieten.',
    },
    {
      otazka: 'Kann der Mieter die Prüfung bezahlen?',
      odpoved: 'Die Kosten für die Prüfung einer Anlage, die Teil der Wohnung ist, trägt in der Regel der Eigentümer — es ist weder eine kleine Reparatur noch übliche Instandhaltung. Eine vertragliche Überwälzung der Kosten auf den Mieter ist nur in den Grenzen des Gesetzes möglich und bei Prüfungen meist umstritten.',
    },
    {
      otazka: 'Was, wenn mich der Mieter für die Prüfung nicht in die Wohnung lässt?',
      odpoved: 'Der Mieter muss die Besichtigung der Wohnung und den Zugang zu den Anlagen ermöglichen, wenn der Vermieter ihn rechtzeitig vorher darauf hinweist. Wiederholte Verweigerung ist eine Pflichtverletzung des Mieters.',
    },
    {
      otazka: 'Wie lange sollte ich Prüfberichte aufbewahren?',
      odpoved: 'Mindestens bis zur nächsten Prüfung, praktisch aber länger — bei einem Schaden wird auch mehrere Jahre zurück belegt. Ein digitales Archiv kostet nichts, und Papier geht verloren.',
    },
  ],
  zdroje: ['Regierungsverordnungen Nr. 190/2022 Slg. und Nr. 191/2022 Slg.', 'Regierungsverordnung Nr. 34/2016 Slg.'],
}

export default function PovinneRevize() {
  return (
    <>
      <Perex>
        Prüfungen (revize) sind eine stille Pflicht. Niemand interessiert sich dafür, bis etwas passiert — und
        in dem Moment, in dem eine Steckdose durchbrennt oder Gas austritt, ist der Prüfbericht das erste
        Papier, das Versicherung und Feuerwehr sehen wollen. Diese Anleitung sagt, was geprüft wird, wie oft und
        wer es bezahlt.
      </Perex>

      <Shrnuti>
        <li>Elektroinstallation in der Regel alle fünf Jahre, Gas jährlich eine Kontrolle und alle drei Jahre eine Prüfung.</li>
        <li>Verantwortlich ist der Eigentümer, auch wenn der Mieter die Anlage nutzt.</li>
        <li>Der Mieter muss den Zugang ermöglichen, wenn Sie ihn rechtzeitig vorher darauf hinweisen.</li>
        <li>Ohne Prüfbericht lässt sich nach einem Schaden kaum belegen, dass die Anlage in Ordnung war.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">Was in der Wohnung eigentlich geprüft wird</H2>
      <P>
        Unter den Begriff <OdkazHeslo slug="revize">Prüfung</OdkazHeslo> fallen mehrere verschiedene Kontrollen
        mit eigenen Vorschriften und Fristen. Bei einer gewöhnlichen Wohnung geht es vor allem darum:
      </P>
      <Seznam>
        <Polozka><strong>Elektroinstallation</strong> — Leitungen in der Wohnung, Steckdosen, Sicherungen, gegebenenfalls Elektroherd oder Boiler.</Polozka>
        <Polozka><strong>Gasanlage</strong> — Gasverbrauchsleitung und Geräte: Kessel, Durchlauferhitzer, Gasherd.</Polozka>
        <Polozka><strong>Abgasweg</strong> — Schornstein oder Abgasrohr bei jedem Gerät, das Abgase ableitet.</Polozka>
        <Polozka><strong>Blitzableiter</strong> und <strong>Aufzug</strong> — das ist Sache des Hauses, also der Eigentümergemeinschaft.</Polozka>
      </Seznam>
      <P>
        Die Grenze zwischen „Wohnung“ und „Haus“ sorgt in der Praxis für die meiste Verwirrung. Gemeinsame
        Leitungen und Anlagen des Hauses überwacht die <OdkazHeslo slug="svj">Eigentümergemeinschaft</OdkazHeslo> (SVJ),
        was innerhalb der Wohnung liegt, ist Sache des Eigentümers der Einheit — also Ihre.
      </P>

      <H2 id="lhuty">Intervalle, die Sie kennen sollten</H2>
      <Tabulka
        hlavicka={['Anlage', 'Wie oft', 'Wer sich in der Regel darum kümmert']}
        radky={[
          ['Elektroinstallation in der Wohnung', 'Prüfung alle 5 Jahre', 'Eigentümer der Einheit'],
          ['Gasgeräte und Gasleitung', 'Kontrolle 1× jährlich, Prüfung 1× in 3 Jahren', 'Eigentümer der Einheit'],
          ['Abgasweg', 'Kontrolle in der Regel 1× jährlich', 'Eigentümer der Einheit'],
          ['Blitzableiter', 'je nach Gebäudetyp, meist 2 bis 4 Jahre', 'Eigentümergemeinschaft'],
          ['Aufzug', 'regelmäßig nach Norm', 'Eigentümergemeinschaft'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Die Fristen unterscheiden sich je nach Art der Anlage, Brennstoff und Alter des Gebäudes, und die
          Vorschriften haben sich in den letzten Jahren geändert. Die Zahlen in der Tabelle sind für eine
          gewöhnliche Wohnung üblich — bei einer konkreten Anlage sind der Prüftechniker und die für sie geltende
          Vorschrift maßgeblich, nicht diese Tabelle.
        </p>
      </Ramecek>

      <H2 id="kdo">Wer die Prüfung veranlasst und wer sie bezahlt</H2>
      <P>
        Die Verantwortung für den Zustand der Anlage trägt der Eigentümer, auch wenn sie täglich jemand anderes
        nutzt. Der Mieter muss einen Mangel melden und seine Beseitigung ermöglichen; er muss keinen Prüftechniker
        organisieren.
      </P>
      <P>
        Die Kosten einer Prüfung sind weder eine kleine Reparatur noch übliche Instandhaltung — diese trägt der
        Mieter nach der Regierungsverordnung Nr. 308/2015 Slg. (seit dem 1. Januar 2026 mit Grenzen von 1.500 CZK
        je Reparatur und 150 CZK je m² pro Jahr). Die Prüfung geht darüber hinaus, also zahlt sie der Eigentümer.
        Eine Ausnahme ist meist eine Anlage, die der Mieter selbst in die Wohnung gebracht hat.
      </P>
      <Ramecek druh="priklad">
        <p>
          Der Gaskessel in der Wohnung gehört Ihnen: Die jährliche Kontrolle und die dreijährliche Prüfung
          bezahlen Sie. Der Mieter hat einen eigenen Gasgrill für den Balkon mitgebracht — der ist seine Sache,
          und Ihre Verantwortung reicht nicht so weit.
        </p>
      </Ramecek>

      <H2 id="smlouva">Was zu Prüfungen in den Vertrag gehört</H2>
      <P>
        Es muss kein halbseitiger Absatz sein. Drei Sätze genügen, um Diskussionen vorzubeugen:
      </P>
      <Ramecek druh="vzor">
        <p>
          „Der Vermieter sorgt auf eigene Kosten für die regelmäßigen Prüfungen und Kontrollen der technischen
          Anlagen, die Teil der Wohnung sind. Der Mieter verpflichtet sich, den Zugang zur Wohnung zur
          Durchführung einer Prüfung, Kontrolle oder Ablesung zu ermöglichen, wenn ihm dies mindestens fünf Tage
          vorher mitgeteilt wird. Der Mieter ist verpflichtet, dem Vermieter einen Mangel an einer technischen
          Anlage der Wohnung ohne unnötigen Aufschub mitzuteilen.“
        </p>
      </Ramecek>
      <P>
        Am Zugang zur Wohnung scheitert eine Prüfung am häufigsten. Das Gesetz verpflichtet den Mieter, die
        Besichtigung und den Zugang zu den Anlagen zu ermöglichen, wenn Sie ihn rechtzeitig vorher darauf
        hinweisen — aber eine konkrete Frist im Vertrag erspart Ihnen den Streit darüber, was rechtzeitig ist.
      </P>

      <H2 id="skoda">Was passiert, wenn das Papier fehlt und ein Schaden entsteht</H2>
      <Seznam>
        <Polozka>
          <strong>Die Versicherung</strong> kann die Leistung kürzen oder verweigern, wenn nachgewiesen wird, dass
          der Schaden mit einer vernachlässigten Pflicht zusammenhängt. Den Prüfbericht wird sie sehen wollen.
        </Polozka>
        <Polozka>
          <strong>Die Haftung für Schäden</strong> an Gesundheit oder Eigentum Dritter trifft den Eigentümer der
          Anlage. Bei einem Brand oder einer Kohlenmonoxidvergiftung kann das sehr teuer werden.
        </Polozka>
        <Polozka>
          <strong>Die Beweisführung</strong> ohne Prüfbericht ist nahezu aussichtslos. Eine gültige Prüfung zeigt
          dagegen, dass Sie Ihre Pflicht erfüllt haben.
        </Polozka>
      </Seznam>
      <P>
        Die Versicherung einer vermieteten Wohnung hat zudem eigene Tücken — darüber schreibe ich im
        Stichwort <OdkazHeslo slug="pojisteni-nemovitosti">Versicherung einer vermieteten Immobilie</OdkazHeslo>.
      </P>

      <H2 id="evidence">Wie Sie den Überblick behalten, damit nichts abläuft</H2>
      <P>
        Prüfungen haben eine unangenehme Eigenschaft: Sie melden sich erst dadurch, dass sie abgelaufen sind. Bei
        einer Wohnung behält man das noch im Kopf, bei fünf nicht mehr.
      </P>
      <Seznam cislovany>
        <Polozka>Notieren Sie bei jeder Anlage das Datum der letzten Prüfung und das Intervall.</Polozka>
        <Polozka>Berechnen Sie das nächste Datum und stellen Sie sich eine Erinnerung mindestens zwei Monate vorher — Techniker sind oft ausgebucht.</Polozka>
        <Polozka>Speichern Sie den Prüfbericht digital bei der jeweiligen Immobilie, nicht im E-Mail-Postfach.</Polozka>
        <Polozka>Prüfen Sie beim Mieterwechsel, ob während des neuen Mietverhältnisses eine Prüfung abläuft.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio hat bei jeder Immobilie den Reiter Prüfungen: Art, Datum der Durchführung, gültig bis und
          Intervall. Was sich dem Ablauf nähert, meldet es rechtzeitig, und was bereits abgelaufen ist, leuchtet
          rot. Den Prüfbericht laden Sie an derselben Stelle hoch, sodass Sie bei einem Schaden nicht in alten
          E-Mails suchen müssen.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. Dezember 2026" zdroje={META.zdroje} />
    </>
  )
}
