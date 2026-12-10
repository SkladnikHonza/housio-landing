import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'plisen-v-byte',
  nadpis: 'Schimmel in der Mietwohnung in Tschechien: wer schuld ist und was zu tun ist',
  perex: 'Schimmel ist einer der häufigsten Streitpunkte zwischen Vermieter und Mieter. Mal ist das Haus schuld, mal die Art zu wohnen. Wie Sie erkennen, welcher Fall vorliegt, was das Gesetz sagt, wie Sie den Schimmel dokumentieren und wie Sie einen Streit um die Kaution vermeiden.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'pricina', nadpis: 'Woher Schimmel kommt' },
    { id: 'kdo', nadpis: 'Wer dafür verantwortlich ist' },
    { id: 'oznameni', nadpis: 'Der Mieter muss Schimmel melden' },
    { id: 'dokumentace', nadpis: 'Wie Sie Schimmel dokumentieren' },
    { id: 'sleva', nadpis: 'Mietminderung und Reparatur auf Ihre Kosten' },
    { id: 'kauce', nadpis: 'Schimmel und der Streit um die Kaution' },
    { id: 'prevence', nadpis: 'Vorbeugung und was in den Vertrag gehört' },
  ],
  faq: [
    {
      otazka: 'Wer zahlt die Schimmelbeseitigung in einer Mietwohnung?',
      odpoved: 'Das hängt von der Ursache ab. Ist der Schimmel wegen eines Mangels der Wohnung oder des Hauses entstanden, etwa durch eindringendes Wasser, undichte Fenster oder eine Wärmebrücke, beseitigt ihn der Vermieter. Ist er durch falsche Nutzung entstanden, typischerweise durch eine zu wenig gelüftete und zu wenig beheizte Wohnung, trägt der Mieter die Folgen.',
    },
    {
      otazka: 'Kann der Mieter wegen Schimmel eine Mietminderung verlangen?',
      odpoved: 'Ja, wenn es sich um einen wesentlichen Mangel handelt, den der Vermieter beseitigen muss, der Mieter ihn rechtzeitig gemeldet hat und der Vermieter ihn nicht unverzüglich und ordnungsgemäß beseitigt hat. Hat der Mieter den Mangel nicht unverzüglich gemeldet, verliert er den Anspruch auf Kostenersatz.',
    },
    {
      otazka: 'Kann ich für Schimmel Geld von der Kaution einbehalten?',
      odpoved: 'Nur wenn der Mieter für den Schimmel verantwortlich ist und dadurch ein Schaden über die gewöhnliche Abnutzung hinaus entstanden ist. Das müssen Sie belegen können, idealerweise mit einem Übergabeprotokoll mit Fotos vom Ein- und Auszug. Schimmel aus einem Mangel des Hauses dürfen Sie nicht von der Kaution abziehen.',
    },
    {
      otazka: 'Was, wenn ein Mangel in den gemeinschaftlichen Teilen des Hauses den Schimmel verursacht?',
      odpoved: 'Gegenüber dem Mieter regeln Sie das, denn Sie haften ihm für den Zustand der Wohnung. Die Reparatur von Dach, Fassade oder Steigleitungen müssen Sie aber bei der Eigentümergemeinschaft oder der Hausverwaltung durchsetzen. Weisen Sie sie schriftlich darauf hin und legen Sie Fotos bei.',
    },
    {
      otazka: 'Reicht es, den Schimmel mit Anti-Schimmel-Farbe zu überstreichen?',
      odpoved: 'Als Erste Hilfe ja, als Lösung nein. Besteht die Ursache fort, kommt der Schimmel zurück. Finden Sie zuerst heraus, woher die Feuchtigkeit kommt, und reparieren und streichen Sie erst danach. Bei wiederkehrendem Schimmel lohnt es sich, ihn von einem Fachmann begutachten zu lassen.',
    },
  ],
  zdroje: [
    '§ 2208, § 2219, § 2254, § 2257, § 2264, § 2265, § 2267 und § 2293 des Bürgerlichen Gesetzbuchs (Gesetz Nr. 89/2012 Slg.)',
    'Merkblatt des Öffentlichen Bürgerbeauftragten „Schimmel in der Wohnung und andere (bauliche) Mängel“ (Plíseň v bytě a jiné (stavební) závady)',
  ],
}

export default function PlisenVByte() {
  return (
    <>
      <Perex>
        Der Mieter schickt ein Foto einer schwarzen Ecke im Schlafzimmer und fragt, wann Sie zum Reparieren kommen. Sie denken
        sich, dass mehr Lüften reichen würde. Wer hat recht? Manchmal er, manchmal Sie und oft ein bisschen beide. Schimmel ist
        keine Ansichtssache, sondern eine Frage der Ursache. Und die muss man herausfinden, bevor man anfängt, über Geld zu
        streiten.
      </Perex>

      <Shrnuti>
        <li>Schimmel aus einem Mangel der Wohnung oder des Hauses (eindringendes Wasser, undichte Fenster, Wärmebrücke) geht zu Ihren Lasten.</li>
        <li>Schimmel aus falscher Nutzung (zu wenig Lüften und Heizen, Wäschetrocknen) geht zulasten des Mieters.</li>
        <li>Der Mieter muss den Mangel unverzüglich melden, sonst verliert er den Kostenersatz und gegebenenfalls auch die Minderung.</li>
        <li>Ohne Fotos und Übergabeprotokoll verlieren Sie jeden Streit um die Kaution.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="pricina">Woher Schimmel kommt</H2>
      <P>
        Schimmel braucht Feuchtigkeit. Die gelangt auf zwei Wegen in die Wohnung: von außen, wegen des Zustands des Hauses,
        oder von innen, wegen der Art, wie in der Wohnung gelebt wird. Der Öffentliche Bürgerbeauftragte (veřejný ochránce
        práv) fasst es in seinem Merkblatt genauso zusammen: Ursache sind sowohl bauliche Mängel als auch eine falsche
        Nutzung der Wohnung.
      </P>
      <Tabulka
        hlavicka={['Mangel der Wohnung oder des Hauses', 'Art der Nutzung']}
        radky={[
          ['Wassereintritt durch Dach, Balkon oder vom Nachbarn', 'zu wenig Lüften, vor allem im Winter'],
          ['Undichtigkeiten an den Fenstern, undichte Leitungen', 'unzureichendes Heizen, abgeschaltete Heizung in einem Teil der Wohnung'],
          ['Wärmebrücken, schlechte Dämmung des Hauses', 'Wäschetrocknen in der Wohnung ohne Lüften'],
          ['feuchtes Mauerwerk, beschädigte Fundamentabdichtung', 'Möbel dicht an der kalten Außenwand'],
          ['nicht funktionierende Badentlüftung', 'Kochen und Duschen ohne Lüftung'],
        ]}
      />
      <P>
        Ein paar Anhaltspunkte, die helfen, die Ursache noch vor dem Fachmann einzuschätzen:
      </P>
      <Seznam>
        <Polozka>
          <strong>Wo der Schimmel ist.</strong> Eine Ecke der Außenwand, Fensterlaibungen oder eine Stelle unter der Decke im
          obersten Stockwerk deuten eher auf eine Wärmebrücke oder Wassereintritt. Schimmel hinter einem Schrank oder dort, wo
          Wäsche getrocknet wird, deutet eher auf die Nutzung.
        </Polozka>
        <Polozka>
          <strong>Ob er schon früher in der Wohnung war.</strong> Taucht er bei jedem Mieter an derselben Stelle auf, liegt das
          Problem wahrscheinlich im Haus.
        </Polozka>
        <Polozka>
          <strong>Ob sich in der Wohnung etwas geändert hat.</strong> Neue Kunststofffenster ohne Lüften oder abgedichtete
          Lüftungsgitter können eine früher trockene Wohnung feucht machen.
        </Polozka>
        <Polozka>
          <strong>Wie in der Wohnung gewohnt wird.</strong> Vier Personen in einer Einzimmerwohnung mit Wäscheständer im
          Wohnzimmer erzeugen mehr Feuchtigkeit als eine Person, die nur zum Schlafen kommt.
        </Polozka>
      </Seznam>

      <H2 id="kdo">Wer dafür verantwortlich ist</H2>
      <P>
        Die Grundlage steht in <Zakon>§ 2257</Zakon> des Bürgerlichen Gesetzbuchs. Der Vermieter hält Wohnung und Haus während
        der Mietdauer in einem gebrauchsfähigen Zustand. Der Mieter führt nur die laufende Instandhaltung und Kleinreparaturen
        im Zusammenhang mit der Nutzung der Wohnung durch und bezahlt sie.
      </P>
      <H3>Schimmel aus einem Mangel der Wohnung oder des Hauses</H3>
      <P>
        Verursacht eindringendes Wasser, eine Wärmebrücke oder ein undichtes Fenster den Schimmel, ist das ein Mangel, den Sie
        beseitigen müssen, und zwar in angemessener Zeit, nachdem der Mieter ihn gemeldet hat (<Zakon>§ 2265 Abs. 1</Zakon>).
        Liegt die Ursache in den gemeinschaftlichen Teilen des Hauses, etwa im Dach oder in der Fassade, haften gegenüber dem
        Mieter trotzdem Sie. Die Reparatur müssen Sie aber bei der{' '}
        <OdkazHeslo slug="svj">Eigentümergemeinschaft</OdkazHeslo> (SVJ) oder der Hausverwaltung durchsetzen.
      </P>
      <H3>Schimmel aus falscher Nutzung</H3>
      <P>
        Der Mieter muss die Wohnung ordnungsgemäß und vertragsgemäß nutzen (<Zakon>§ 2255</Zakon>). Ist der Schimmel dadurch
        entstanden, dass er die Wohnung nicht gelüftet und nicht geheizt hat, ist das eine Beschädigung, für die er
        verantwortlich ist. Er soll sie selbst beseitigen. Tut er es nicht, beseitigen Sie sie auf seine Kosten
        (<Zakon>§ 2267</Zakon>).
      </P>
      <Ramecek druh="pozor">
        <p>
          Viele Fälle liegen in der Mitte. Die Wohnung hat eine Schwachstelle am Fenster, und der Mieter lüftet zu wenig. Ohne
          das eine oder das andere wäre kein Schimmel entstanden. Hier lohnt sich eher eine Einigung als ein Streit: Sie
          beheben die Schwachstelle, der Mieter passt das Lüften an, und die Kosten für das Streichen teilen Sie sich.
        </p>
      </Ramecek>

      <H2 id="oznameni">Der Mieter muss Schimmel melden</H2>
      <P>
        Die Pflicht, einen Mangel zu melden, hat der Mieter direkt von Gesetzes wegen (<Zakon>§ 2264 Abs. 1</Zakon>):
      </P>
      <Seznam>
        <Polozka>
          einen Mangel, der ohne Verzug beseitigt werden muss, etwa eindringendes Wasser, meldet er <strong>sofort</strong>,
        </Polozka>
        <Polozka>
          einen anderen Mangel, der das übliche Wohnen behindert, meldet er <strong>unverzüglich</strong>.
        </Polozka>
      </Seznam>
      <P>
        Bei eindringendem Wasser soll er außerdem tun, was man vernünftigerweise erwarten kann, damit kein weiterer Schaden
        entsteht. Etwa einen Eimer unter die tropfende Decke stellen und Sie anrufen. Die Kosten dafür ersetzen Sie ihm, sofern
        er den Mangel nicht selbst verursacht hat (<Zakon>§ 2264 Abs. 2</Zakon>).
      </P>
      <P>
        Was, wenn der Mieter schweigt? Hat er den Mangel nicht unverzüglich gemeldet, nachdem er ihn bei ordentlicher Sorgfalt
        hätte feststellen können, hat er keinen Anspruch auf Kostenersatz. Und beseitigt er ihn dann selbst, hat er auch keinen
        Anspruch auf Mietminderung (<Zakon>§ 2265 Abs. 3</Zakon>). Schimmel, der sich ein Jahr lang still über die Wand
        ausgebreitet hat, geht so zumindest teilweise zu seinen Lasten, auch wenn ein Mangel des Hauses die Ursache war.
      </P>

      <H2 id="dokumentace">Wie Sie Schimmel dokumentieren</H2>
      <P>
        Ein Streit um Schimmel entscheidet sich danach, wer die besseren Unterlagen hat. Sobald Sie von dem Schimmel erfahren:
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Vereinbaren Sie eine Besichtigung.</strong> Wenn Sie sie vorher in angemessener Zeit ankündigen, muss der
          Mieter sie Ihnen im notwendigen Umfang ermöglichen, ebenso den Zugang zur Reparatur
          (<Zakon>§ 2219 Abs. 1</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Fotografieren Sie mit Datum.</strong> Den ganzen Raum, damit zu sehen ist, wo der Schimmel ist, und ein Detail
          mit etwas als Maßstab. Fotografieren Sie auch die Umgebung: Wäscheständer, Möbel an der Wand, Zustand der Fenster,
          Lüftungsgitter.
        </Polozka>
        <Polozka>
          <strong>Messen Sie die Luftfeuchtigkeit.</strong> Ein gewöhnliches Raumhygrometer beweist für sich genommen nichts,
          aber wiederholte Messungen zur selben Zeit geben ein Bild davon, wie in der Wohnung gelebt wird.
        </Polozka>
        <Polozka>
          <strong>Halten Sie fest, was Sie besprochen haben.</strong> Eine kurze E-Mail nach der Besichtigung: was Sie gesehen
          haben, was Sie tun, was der Mieter tun soll und bis wann. Eine schriftliche Spur ist mehr wert als die beste
          Erinnerung.
        </Polozka>
        <Polozka>
          <strong>Ziehen Sie bei wiederkehrendem Schimmel einen Fachmann hinzu.</strong> Eine bautechnische Untersuchung oder
          eine Wärmebildaufnahme zeigt Wärmebrücken und Wassereintritt. Das kostet Geld, hat im Streit aber mehr Gewicht als
          Ihr Foto und die Behauptung des Mieters.
        </Polozka>
      </Seznam>
      <P>
        Das wertvollste Dokument entsteht aber, bevor es überhaupt Schimmel gibt. Es ist
        das <OdkazClanek slug="predavaci-protokol">Übergabeprotokoll</OdkazClanek> mit Fotos vom Einzug. Wenn darauf saubere
        Ecken und trockene Laibungen zu sehen sind, haben Sie einen Beweis, in welchem Zustand der Mieter die Wohnung übernommen
        hat.
      </P>

      <H2 id="sleva">Mietminderung und Reparatur auf Ihre Kosten</H2>
      <P>
        Handelt es sich um einen Mangel, den Sie beseitigen müssen, und beseitigen Sie ihn nicht unverzüglich und
        ordnungsgemäß, kann der Mieter ihn selbst beseitigen und Ersatz der begründeten Kosten oder eine Mietminderung
        verlangen. Das gilt nicht, wenn der Mangel unwesentlich ist (<Zakon>§ 2265 Abs. 2</Zakon>). Das allgemeine Vorgehen bei
        gemeldeten Mängeln steht im Artikel zu <OdkazClanek slug="zavady-a-opravy">Mängeln und Reparaturen</OdkazClanek>.
      </P>
      <Seznam>
        <Polozka>
          <strong>Aufrechnung.</strong> Der Mieter kann das, was er von Ihnen verlangt, gegen die Miete aufrechnen, höchstens
          bis zur Höhe einer Monatsmiete (<Zakon>§ 2208 Abs. 2</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Sechs Monate.</strong> Den Anspruch muss der Mieter innerhalb von sechs Monaten ab dem Zeitpunkt geltend
          machen, zu dem er den Mangel festgestellt hat oder feststellen konnte. Schafft er das nicht und erheben Sie Einwand
          gegen die verspätete Geltendmachung, spricht ihn das Gericht nicht zu (<Zakon>§ 2208 Abs. 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Höhe der Minderung.</strong> Einen festen Prozentsatz legt das Gesetz für Wohnungen nicht fest. Es kommt
          darauf an, wie stark der Mangel das Wohnen einschränkt: Schimmel in der Badezimmerecke ist etwas anderes als ein
          unbewohnbares Schlafzimmer.
        </Polozka>
        <Polozka>
          <strong>Extremfall.</strong> Beseitigen Sie den Mangel auch in einer Nachfrist nicht und handelt es sich um eine grobe
          Verletzung Ihrer Pflichten, kann der Mieter das Mietverhältnis ohne Kündigungsfrist kündigen
          (<Zakon>§ 2266</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Die Miete beträgt 16.000 CZK. Im Januar meldet der Mieter Schimmel im Schlafzimmer unter dem Dach, weil Wasser
          eindringt. Auf die Dachreparatur warten Sie drei Monate auf die Eigentümergemeinschaft, und das Schlafzimmer ist
          inzwischen kaum nutzbar. Eine vernünftige Einigung wäre etwa eine Minderung von 2.000 CZK monatlich bis zur Reparatur,
          also 6.000 CZK. Sich zu einigen und es per E-Mail festzuhalten, kommt günstiger, als abzuwarten, ob der Mieter nicht
          selbst anfängt, von der Miete abzuziehen.
        </p>
      </Ramecek>

      <H2 id="kauce">Schimmel und der Streit um die Kaution</H2>
      <P>
        Bei Mietende zahlen Sie die <OdkazHeslo slug="jistota">Kaution</OdkazHeslo> (jistota) zurück und verrechnen damit, was
        der Mieter Ihnen aus dem Mietverhältnis schuldet (<Zakon>§ 2254 Abs. 2</Zakon>). Der Mieter muss Ihnen die Wohnung in
        dem Zustand zurückgeben, in dem er sie übernommen hat, mit Ausnahme der gewöhnlichen Abnutzung und der Mängel, die Sie
        hätten beseitigen müssen (<Zakon>§ 2293 Abs. 1</Zakon>).
      </P>
      <P>
        Daraus folgen zwei Regeln:
      </P>
      <Seznam>
        <Polozka>
          <strong>Schimmel aus einem Mangel des Hauses ziehen Sie nicht von der Kaution ab.</strong> Das ist ein Mangel, den Sie
          beseitigen müssen, und das Gesetz nimmt ihn ausdrücklich aus.
        </Polozka>
        <Polozka>
          <strong>Schimmel aus vernachlässigtem Lüften können Sie abziehen,</strong> aber nur, wenn Sie drei Dinge belegen
          können: dass er beim Einzug nicht da war, dass er durch die Nutzung entstanden ist und wie viel seine Beseitigung
          gekostet hat. Also Protokoll mit Fotos, Besichtigungsnotiz und Rechnung.
        </Polozka>
      </Seznam>
      <P>
        Ein vergilbter Anstrich nach Jahren des Wohnens ist <OdkazHeslo slug="bezne-opotrebeni">gewöhnliche Abnutzung</OdkazHeslo>.
        Schimmel, den der Mieter jahrelang nicht angegangen und nicht gemeldet hat, nicht mehr. Ausführlich darüber, was und wie
        Sie von der Kaution abziehen, schreiben wir im Artikel zur <OdkazClanek slug="jistota-kauce">Kaution</OdkazClanek>.
      </P>

      <H2 id="prevence">Vorbeugung und was in den Vertrag gehört</H2>
      <H3>Was Sie tun können</H3>
      <Seznam>
        <Polozka>Lassen Sie bekannte Schwachstellen prüfen und beheben, bevor der nächste Mieter einzieht.</Polozka>
        <Polozka>Achten Sie auf die Entlüftung von Bad und Küche. Ein funktionierender Ventilator ist billiger als ein neuer Anstrich.</Polozka>
        <Polozka>Rechnen Sie bei neuen Fenstern damit, dass die Wohnung mehr Lüften braucht, und sagen Sie das dem Mieter.</Polozka>
        <Polozka>Zeigen Sie dem Mieter bei der Übergabe, wo die Risikoecken sind, und geben Sie ihm einfache Hinweise zum Lüften und Heizen.</Polozka>
      </Seznam>
      <H3>Was in den Vertrag gehört</H3>
      <Seznam>
        <Polozka>
          <strong>Wie die Wohnung zu nutzen ist.</strong> Regelmäßiges Lüften, Beheizen aller Räume in der Heizsaison, keine
          Wäsche ohne Lüften trocknen. Das ist eine Konkretisierung der ordnungsgemäßen Nutzung, keine zusätzliche neue Pflicht.
        </Polozka>
        <Polozka>
          <strong>Wie und wohin Mängel zu melden sind.</strong> Etwa per E-Mail mit Foto. Die gesetzliche Meldepflicht gilt auch
          ohne das, aber ein vereinbarter Kanal hilft im Streit zu belegen, wann über den Mangel gesprochen wurde.
        </Polozka>
        <Polozka>
          <strong>Zugang zur Kontrolle.</strong> Wie lange im Voraus Sie eine Besichtigung ankündigen. Die gesetzliche Regel „in
          angemessener Zeit“ präzisieren Sie damit.
        </Polozka>
      </Seznam>
      <P>
        Per Vertrag übertragen Sie dem Mieter aber nicht die Verantwortung für Mängel des Hauses. Vereinbarungen, die die
        Rechte des Wohnungsmieters verkürzen, bleiben unberücksichtigt (<Zakon>§ 2235 Abs. 1</Zakon>). Der Satz „Für Schimmel
        haftet immer der Mieter“ hilft Ihnen vor Gericht also nicht. Was sonst in den Vertrag gehört, finden Sie im Artikel
        zum <OdkazClanek slug="najemni-smlouva">Mietvertrag</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio speichern Sie zur Immobilie Dokumente und Notizen, sodass Sie Übergabeprotokoll, Fotos von der Besichtigung
          und Gutachten an einem Ort haben. Rechnungen für die Schimmelbeseitigung tragen Sie als Ausgaben zur konkreten Wohnung
          ein, und bei Mietende bereiten Sie in Housio die Abrechnung der Kaution vor.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. Dezember 2026" zdroje={META.zdroje} />
    </>
  )
}
