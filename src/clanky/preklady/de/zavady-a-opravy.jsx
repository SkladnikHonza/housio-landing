import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zavady-a-opravy',
  nadpis: 'Mieter meldet einen Mangel in Tschechien: was Sie reparieren müssen, bis wann und was er zahlt',
  perex: 'Der Boiler tropft, die Heizung geht nicht, eine Fliese ist gesprungen. Wer die Reparatur veranlasst, wer sie bezahlt und wie schnell Sie handeln müssen. Was das tschechische Bürgerliche Gesetzbuch zur Erhaltungspflicht, zur Mietminderung, zu Havarien und zum Betreten der Wohnung sagt und wie Sie alles dokumentieren.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kdo', nadpis: 'Wer was repariert' },
    { id: 'oznameni', nadpis: 'Wie und wann der Mieter einen Mangel melden muss' },
    { id: 'lhuta', nadpis: 'Bis wann Sie reparieren müssen' },
    { id: 'nekonas', nadpis: 'Wenn Sie nicht reparieren: Reparatur durch den Mieter und Minderung' },
    { id: 'havarie', nadpis: 'Havarie und Betreten der Wohnung' },
    { id: 'zavinil', nadpis: 'Wenn der Mieter den Mangel verursacht hat' },
    { id: 'dokumentace', nadpis: 'Kommunikation und Dokumentation' },
  ],
  faq: [
    {
      otazka: 'Bis wann muss der Vermieter einen Mangel in der Wohnung beheben?',
      odpoved: 'Eine feste Frist legt das Gesetz nicht fest. Der Vermieter beseitigt den Mangel „in angemessener Zeit“, nachdem der Mieter ihn gemeldet hat. Was angemessen ist, hängt vom Mangel ab: eine ausgefallene Heizung im Januar anders als eine gesprungene Fliese auf dem Balkon.',
    },
    {
      otazka: 'Darf der Mieter einen Mangel selbst reparieren und mir die Rechnung schicken?',
      odpoved: 'Ja, wenn der Vermieter ihn nach der Meldung nicht unverzüglich und ordnungsgemäß beseitigt hat. Dann kann der Mieter den Mangel selbst beheben und Ersatz der begründeten Kosten oder eine Mietminderung verlangen. Das gilt nicht für unwesentliche Mängel und für Mängel, die der Mieter nicht rechtzeitig gemeldet hat.',
    },
    {
      otazka: 'Darf der Mieter die Reparatur von der Miete abziehen?',
      odpoved: 'Er kann den Anspruch gegen die Miete aufrechnen, höchstens bis zur Höhe einer Monatsmiete. Den Anspruch muss er innerhalb von sechs Monaten ab dem Zeitpunkt geltend machen, zu dem er den Mangel festgestellt hat oder feststellen konnte, sonst spricht ihn das Gericht auf Einwand des Vermieters nicht zu.',
    },
    {
      otazka: 'Darf ich bei einer Havarie die Wohnung ohne den Mieter betreten?',
      odpoved: 'Das Gesetz sagt, dass eine vorherige Ankündigung nicht erforderlich ist, wenn es notwendig ist, einen Schaden abzuwenden, oder Gefahr im Verzug ist. Versuchen Sie trotzdem, den Mieter zu erreichen, und gehen Sie idealerweise mit einem Zeugen in die Wohnung. Bei einer ernsten Havarie rufen Sie die Feuerwehr.',
    },
    {
      otazka: 'Wer zahlt eine Reparatur, die der Mieter verursacht hat?',
      odpoved: 'Der Mieter. Eine Beschädigung, für die er verantwortlich ist, soll er selbst beseitigen. Tut er es nicht, beseitigt sie der Vermieter auf Kosten des Mieters. Den unbezahlten Betrag kann der Vermieter bei Mietende mit der Kaution verrechnen.',
    },
  ],
  zdroje: [
    '§ 2208, § 2210, § 2219, § 2235, § 2257, § 2264 bis § 2267 und § 2269 des Bürgerlichen Gesetzbuchs (Gesetz Nr. 89/2012 Slg.)',
    'Regierungsverordnung Nr. 308/2015 Slg., in der Fassung der Verordnung Nr. 493/2025 Slg.',
  ],
}

export default function ZavadyAOpravy() {
  return (
    <>
      <Perex>
        Anruf am Samstagabend: „Bei uns tropft der Boiler.“ Oder eine E-Mail am Montag: „Die Steckdose in der Küche geht
        nicht.“ Mängel gehören zum Vermieten dazu, und vermeiden lassen sie sich nicht. Man kann aber vorher wissen, was Ihre
        Sache ist und was die des Mieters, wie schnell Sie handeln müssen und was passiert, wenn Sie es nicht tun.
      </Perex>

      <Shrnuti>
        <li>Wohnung und Haus halten Sie in gebrauchsfähigem Zustand. Der Mieter zahlt nur die laufende Instandhaltung und Kleinreparaturen (drobné opravy).</li>
        <li>Der Mieter muss einen Mangel melden: einen dringenden sofort, andere unverzüglich.</li>
        <li>Reparieren müssen Sie in angemessener Zeit. Tun Sie es nicht, kann der Mieter selbst auf Ihre Kosten reparieren oder eine Minderung verlangen.</li>
        <li>Was der Mieter kaputt gemacht hat, repariert er selbst, oder Sie reparieren es auf seine Kosten.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Wer was repariert</H2>
      <P>
        Die Regel steht in <Zakon>§ 2257</Zakon> des Bürgerlichen Gesetzbuchs. Der Vermieter hält Wohnung und Haus während der
        Mietdauer in einem gebrauchsfähigen Zustand. Der Mieter führt <strong>nur</strong> die laufende Instandhaltung und
        Kleinreparaturen im Zusammenhang mit der Nutzung der Wohnung durch und bezahlt sie. Alles andere ist Ihre Sache.
      </P>
      <Tabulka
        hlavicka={['Wer', 'Was', 'Beispiele']}
        radky={[
          ['Mieter', 'laufende Instandhaltung', 'Streichen, Reinigen der Abflüsse, Batteriewechsel im Rauchmelder, Reinigen der Dunstabzugshaube'],
          ['Mieter', 'Kleinreparaturen laut Aufzählung in der Verordnung', 'Klinken, Schlösser, Schalter, Steckdosen, Siphons, Armaturen und Duschen'],
          ['Mieter', 'sonstige Reparaturen bis 1.500 CZK', 'Reparatur von Geschirrspüler oder Waschmaschine, sofern sie bis zur Grenze kostet'],
          ['Sie', 'alles darüber hinaus', 'Austausch des Boilers, Reparatur von Leitungen, Heizkörper, Fenster, Reparatur über 1.500 CZK'],
          ['Sie', 'Kleinreparaturen über der Jahresobergrenze', 'was 150 CZK pro m² Wohnfläche und Jahr übersteigt'],
        ]}
      />
      <P>
        Die Grenzen gelten seit 1. 1. 2026 nach der Regierungsverordnung Nr. 308/2015 Slg. in der Fassung der Novelle
        Nr. 493/2025 Slg. Was genau eine Kleinreparatur ist, wie die Jahresobergrenze berechnet wird und warum Heizkörper nie
        zulasten des Mieters gehen, behandeln wir im Artikel
        zu <OdkazClanek slug="drobne-opravy">Kleinreparaturen</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Per Vertrag können Sie dem Mieter nicht mehr aufbürden. Vereinbarungen, die die Rechte des Wohnungsmieters verkürzen,
          bleiben unberücksichtigt (<Zakon>§ 2235 Abs. 1</Zakon>). Der Satz „Der Mieter trägt sämtliche Reparaturen“ gilt also
          nicht, und Reparaturen über den gesetzlichen Rahmen hinaus zahlen weiterhin Sie.
        </p>
      </Ramecek>

      <H2 id="oznameni">Wie und wann der Mieter einen Mangel melden muss</H2>
      <P>
        Die Pflicht, Mängel zu melden, hat der Mieter von Gesetzes wegen (<Zakon>§ 2264 Abs. 1</Zakon>):
      </P>
      <Seznam>
        <Polozka>
          eine Beschädigung oder einen Mangel, der ohne Verzug beseitigt werden muss, meldet er <strong>sofort</strong>.
          Typischerweise läuft Wasser aus, tritt Gas aus, sprüht die Elektrik Funken,
        </Polozka>
        <Polozka>
          einen anderen Mangel, der das übliche Wohnen behindert, meldet er <strong>unverzüglich</strong>.
        </Polozka>
      </Seznam>
      <P>
        Bei einem dringenden Mangel soll der Mieter außerdem tun, was man vernünftigerweise von ihm erwarten kann, damit kein
        weiterer Schaden entsteht: das Wasser abdrehen, die Sicherung ausschalten. Zweckmäßig aufgewendete Kosten ersetzen Sie
        ihm, es sei denn, er hat den Mangel selbst verursacht (<Zakon>§ 2264 Abs. 2</Zakon>).
      </P>
      <P>
        Eine verspätete Meldung hat für den Mieter Folgen. Wer einen Mangel nicht unverzüglich meldet, nachdem er ihn bei
        ordentlicher Sorgfalt hätte feststellen können, hat keinen Anspruch auf Kostenersatz. Und wenn er ihn dann selbst
        repariert, hat er auch keinen Anspruch auf Mietminderung (<Zakon>§ 2265 Abs. 3</Zakon>).
      </P>
      <P>
        Das Gesetz schreibt nicht vor, in welcher Form der Mangel zu melden ist. Schreiben Sie deshalb in den Vertrag, wohin
        und wie: E-Mail mit Foto für gewöhnliche Mängel, Telefon für Havarien. So lässt sich später belegen, wann Sie von dem
        Mangel erfahren haben.
      </P>

      <H2 id="lhuta">Bis wann Sie reparieren müssen</H2>
      <P>
        Der Vermieter beseitigt die Beschädigung oder den Mangel „in angemessener Zeit“, nachdem der Mieter ihn gemeldet hat
        (<Zakon>§ 2265 Abs. 1</Zakon>). Eine feste Frist in Tagen gibt das Gesetz nicht. Die Angemessenheit wird danach
        beurteilt, wie stark der Mangel das Wohnen einschränkt und wie schnell er sich vernünftigerweise reparieren lässt.
      </P>
      <Tabulka
        hlavicka={['Mangel', 'Vernünftige Reaktion']}
        radky={[
          ['Wasser- oder Gasaustritt, kein Strom in der ganzen Wohnung', 'sofort, noch am selben Tag'],
          ['Heizung oder Warmwasser fällt im Winter aus', 'innerhalb von Tagen, nicht Wochen'],
          ['Kühlschrank, Waschmaschine kaputt, Herd funktioniert nicht', 'im Bereich von Tagen bis wenigen Wochen'],
          ['Kosmetischer Mangel, gesprungene Fliese, klemmendes Fenster', 'ruhig im Bereich von Wochen, nach Absprache'],
        ]}
      />
      <P>
        Die Tabelle ist eine praktische Orientierung, keine gesetzliche Norm. Wenn der Handwerker keinen Termin hat oder auf
        ein Ersatzteil gewartet wird, schreiben Sie das dem Mieter. Die Angemessenheit beurteilt das Gericht nach den
        Umständen, und ein nachweisliches Bemühen um eine schnelle Reparatur spricht für Sie.
      </P>
      <H3>Notwendige Reparaturen muss der Mieter dulden</H3>
      <P>
        Eine Reparatur, die sich nicht auf die Zeit nach Mietende verschieben lässt, muss der Mieter dulden, auch wenn sie ihm
        Unannehmlichkeiten bereitet (<Zakon>§ 2210 Abs. 1</Zakon>). Dauert sie aber unangemessen lange oder erschwert sie die
        Nutzung über das übliche Maß hinaus, hat der Mieter Anspruch auf eine Mietminderung je nach Dauer und Umfang der
        Reparatur (<Zakon>§ 2210 Abs. 2</Zakon>). Ein dreiwöchiger Badumbau geht also ohne Minderung meist nicht durch.
      </P>

      <H2 id="nekonas">Wenn Sie nicht reparieren: Reparatur durch den Mieter und Minderung</H2>
      <P>
        Beseitigen Sie den Mangel nicht unverzüglich und ordnungsgemäß, kann der Mieter ihn selbst beheben und Ersatz der
        begründeten Kosten oder eine Mietminderung (sleva z nájemného) verlangen. Das gilt nicht, wenn der Mangel unwesentlich
        ist (<Zakon>§ 2265 Abs. 2</Zakon>).
      </P>
      <Seznam>
        <Polozka>
          <strong>Aufrechnung gegen die Miete.</strong> Was der Mieter von Ihnen verlangt, kann er gegen die Miete aufrechnen,
          höchstens bis zur Höhe einer Monatsmiete (<Zakon>§ 2208 Abs. 2</Zakon>). Erwarten Sie also nicht, dass nach einem
          ignorierten Mangel die volle Miete eingeht.
        </Polozka>
        <Polozka>
          <strong>Sechsmonatsfrist.</strong> Den Anspruch muss der Mieter innerhalb von sechs Monaten ab dem Zeitpunkt geltend
          machen, zu dem er den Mangel festgestellt hat oder feststellen konnte. Macht er ihn später geltend und erheben Sie
          Einwand, spricht ihn das Gericht nicht zu (<Zakon>§ 2208 Abs. 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Kündigung ohne Kündigungsfrist.</strong> Beseitigen Sie den Mangel auch in einer Nachfrist nicht, hat der
          Mieter ihn nicht verursacht und handelt es sich um eine grobe Verletzung Ihrer Pflichten, kann er das Mietverhältnis
          ohne Kündigungsfrist kündigen (<Zakon>§ 2266</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Der Mieter meldet im November, dass der Boiler nicht funktioniert. Sie schieben es zwei Wochen auf. Der Mieter ruft
          einen Installateur, die Reparatur kostet 4.800 CZK, und von der Miete von 15.000 CZK zahlt er nur 10.200 CZK mit der
          Erklärung, er habe die Reparatur aufgerechnet. Die Reparatur liegt über 1.500 CZK, und der Boiler ist keine
          Kleinreparatur laut Aufzählung, also geht sie zu Ihren Lasten. Der Mieter hat rechtzeitig gemeldet, und Sie haben
          nicht gehandelt. Die Aufrechnung ist in Ordnung, und einen Streit würden Sie wohl verlieren.
        </p>
      </Ramecek>
      <P>
        Für die Mietminderung gibt es im Gesetz keinen festen Prozentsatz. Entscheidend ist, wie stark und wie lange der Mangel
        das Wohnen einschränkt. Am günstigsten ist es, sich selbst darauf zu einigen und die Vereinbarung schriftlich zu haben,
        etwa per E-Mail.
      </P>

      <H2 id="havarie">Havarie und Betreten der Wohnung</H2>
      <P>
        Normalerweise müssen Sie eine Besichtigung oder Reparatur dem Mieter vorher in angemessener Zeit ankündigen. Dann muss
        er Ihnen im notwendigen Umfang die Besichtigung und den Zugang für Reparatur oder Instandhaltung ermöglichen
        (<Zakon>§ 2219 Abs. 1</Zakon>). Eine vorherige Ankündigung ist nicht erforderlich, wenn es notwendig ist, einen Schaden
        abzuwenden, oder Gefahr im Verzug ist. Verursachen die Reparaturen dem Mieter mehr als unwesentliche
        Unannehmlichkeiten, hat er Anspruch auf eine Minderung (<Zakon>§ 2219 Abs. 2</Zakon>).
      </P>
      <Seznam cislovany>
        <Polozka>Rufen Sie den Mieter an. Auch wenn keine Ankündigung nötig ist, ist seine Anwesenheit für beide Seiten am sichersten.</Polozka>
        <Polozka>Ist er nicht erreichbar und läuft aus der Wohnung Wasser oder riecht es nach Gas, rufen Sie die Feuerwehr oder den Notdienst des Versorgers.</Polozka>
        <Polozka>Wenn Sie selbst in die Wohnung gehen, nehmen Sie einen Zeugen mit, etwa einen Nachbarn, und nur im notwendigen Umfang.</Polozka>
        <Polozka>Fotografieren Sie alles und schreiben Sie dem Mieter sofort, was passiert ist, wann Sie in der Wohnung waren und was Sie getan haben.</Polozka>
      </Seznam>
      <P>
        Außerhalb einer Havarie betreten Sie die Wohnung nicht ohne Zustimmung des Mieters, auch wenn Sie Schlüssel haben. Die
        Wohnung ist während der Mietdauer sein Zuhause. Hilfreich ist auch <Zakon>§ 2269</Zakon>: Wenn der Mieter länger als
        zwei Monate abwesend sein wird und die Wohnung schwer zugänglich ist, muss er Ihnen das mitteilen und eine Person
        bestimmen, die im Notfall den Zugang sicherstellt. Bestimmt er niemanden, ist diese Person der Vermieter.
      </P>
      <P>
        Bei einer Havarie lohnt sich ein Blick in die <OdkazHeslo slug="pojisteni-nemovitosti">Gebäudeversicherung</OdkazHeslo>.
        Die Überschwemmung beim Nachbarn oder ein geplatztes Rohr deckt sie oft ab, aber die Versicherung wird Fotos und eine
        schnelle Meldung verlangen.
      </P>

      <H2 id="zavinil">Wenn der Mieter den Mangel verursacht hat</H2>
      <P>
        Ein zerbrochenes Waschbecken nach einem heruntergefallenen Flakon, ein eingebranntes Loch in der Küchenzeile, ein
        durch Fett verstopfter Abfluss. Das sind keine Mängel, die Sie beheben müssen. Eine Beschädigung, für die der Mieter
        verantwortlich ist, soll er beseitigen. Tut er es nicht, beseitigen Sie sie auf seine Kosten (<Zakon>§ 2267</Zakon>).
      </P>
      <Seznam>
        <Polozka>Fordern Sie den Mieter zuerst schriftlich auf, die Beschädigung zu beseitigen, und geben Sie ihm eine vernünftige Frist.</Polozka>
        <Polozka>Wenn er nicht handelt, lassen Sie die Reparatur ausführen und schicken Sie ihm die Rechnung mit einer Zahlungsaufforderung.</Polozka>
        <Polozka>
          Was er nicht zahlt, können Sie bei Mietende mit
          der <OdkazHeslo slug="jistota">Kaution</OdkazHeslo> (jistota) verrechnen. Mehr im Artikel
          zur <OdkazClanek slug="jistota-kauce">Kaution und ihrer Rückzahlung</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Achten Sie auf den Unterschied zwischen Beschädigung und <OdkazHeslo slug="bezne-opotrebeni">gewöhnlicher Abnutzung</OdkazHeslo>.
        Gibt die Waschmaschine nach zehn Jahren den Geist auf, kann der Mieter nichts dafür, und die neue kaufen Sie. Wer den
        Mangel verschuldet hat, muss im Streit bewiesen werden. Ohne Fotos vom Zustand der Wohnung beim Einzug steht Aussage
        gegen Aussage.
      </P>

      <H2 id="dokumentace">Kommunikation und Dokumentation</H2>
      <P>
        Die meisten Streitigkeiten um Reparaturen entstehen nicht wegen des Geldes, sondern weil sich die Parteien
        unterschiedlich erinnern, wer wann was gesagt hat. Ein paar Gewohnheiten, die Ihnen Nerven sparen:
      </P>
      <Seznam>
        <Polozka>
          <strong>Antworten Sie sofort, auch wenn Sie noch keine Lösung haben.</strong> „Danke, ist notiert, morgen rufe ich
          den Installateur an“ belegt, dass Sie handeln.
        </Polozka>
        <Polozka>
          <strong>Vereinbaren Sie Termine schriftlich.</strong> Eine SMS oder E-Mail mit Datum und Uhrzeit des Handwerkerbesuchs
          erfüllt die Vorankündigung nach § 2219.
        </Polozka>
        <Polozka>
          <strong>Bewahren Sie Rechnungen und Fotos vor und nach der Reparatur auf.</strong> Sie helfen im Streit um die Kaution
          und bei den Steuern, denn Reparaturen, die Sie zahlen, sind bei Geltendmachung der tatsächlichen Ausgaben steuerlich
          absetzbar. Mehr im Artikel zu den <OdkazClanek slug="dane-z-pronajmu">Steuern auf Mieteinnahmen</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Behalten Sie bei Kleinreparaturen die Jahresobergrenze im Blick.</strong> Wenn der Mieter die dritte
          Kleinreparatur im Jahr zahlt, müssen Sie wissen, wie viel er schon gezahlt hat.
        </Polozka>
        <Polozka>
          <strong>Gehen Sie wiederkehrenden Mängeln auf den Grund.</strong> Die dritte Reparatur desselben Boilers in einem
          Jahr ist ein Signal zum Austausch, nicht zur nächsten Reparatur.
        </Polozka>
      </Seznam>
      <P>
        Das Vorgehen bei Mängelmeldungen, den Zugang zur Wohnung und die Kleinreparaturen regeln Sie im Vertrag. Was dort sonst
        nicht fehlen darf, finden Sie im Artikel zum <OdkazClanek slug="najemni-smlouva">Mietvertrag</OdkazClanek>.
        Ein eigenes Kapitel unter den Mängeln ist Schimmel, dem wir uns
        im Artikel <OdkazClanek slug="plisen-v-byte">Schimmel in der Mietwohnung</OdkazClanek> widmen.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio erfassen Sie für jede Wohnung Ausgaben mit Rechnung und Kategorie, sodass Sie wissen, wie viel Sie die
          Reparaturen gekostet haben. Zur Immobilie speichern Sie Dokumente und Notizen mit Aufgaben, etwa „Schornsteinfeger
          bestellen“, und im Reiter Revisionen sehen Sie, wann die nächste Prüfung fällig ist.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. Dezember 2026" zdroje={META.zdroje} />
    </>
  )
}
