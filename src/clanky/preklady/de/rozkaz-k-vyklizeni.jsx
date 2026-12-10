import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'rozkaz-k-vyklizeni',
  nadpis: 'Räumungsbefehl in Tschechien: Ex-Mieter in Wochen statt in einem Jahr raus',
  perex: 'Seit 2026 kann das Gericht die Räumung einer Wohnung ohne Verhandlung anordnen. Wann das geht, welche Aufforderung Sie 14 Tage vorher schicken, was Sie dem Antrag beilegen und was passiert, wenn der Mieter Einspruch einlegt.',
  tema: 'problemy',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-to-je', nadpis: 'Was der Räumungsbefehl ist' },
    { id: 'kdy', nadpis: 'Wann Sie ihn nutzen können und wann nicht' },
    { id: 'vyzva', nadpis: 'Schritt 1: Aufforderung zur Räumung' },
    { id: 'navrh', nadpis: 'Schritt 2: Antrag bei Gericht' },
    { id: 'lhuta', nadpis: 'Schritt 3: 15 Tage für den Mieter' },
    { id: 'odpor', nadpis: 'Wenn der Mieter Einspruch einlegt' },
    { id: 'chyby', nadpis: 'Fehler, an denen es scheitert' },
  ],
  faq: [
    {
      otazka: 'Seit wann gibt es den Räumungsbefehl?',
      odpoved: 'Seit dem 1. Januar 2026, als ihn eine Novelle in die Zivilprozessordnung eingeführt hat. Das Gericht erlässt ihn ohne Verhandlung, nur auf Grundlage der Urkunden, die Sie dem Antrag beilegen.',
    },
    {
      otazka: 'Wie viele Tage vorher muss ich die Aufforderung zur Räumung schicken?',
      odpoved: 'Die schriftliche Aufforderung müssen Sie dem Mieter mindestens 14 Tage vor Einreichung des Antrags bei Gericht schicken, an die Zustellanschrift oder an die letzte bekannte Adresse. Ohne sie erlässt das Gericht den Befehl nicht.',
    },
    {
      otazka: 'Was, wenn der Mieter Einspruch einlegt?',
      odpoved: 'Durch den Einspruch wird der Befehl vollständig aufgehoben, und das Gericht verhandelt die Sache regulär, mit mündlicher Verhandlung. Der Mieter muss den Einspruch nicht begründen. Das Verfahren zieht sich dadurch in die Länge, aber das Gericht hat für die Entscheidung eine Frist von sechs Monaten ab Verfahrensbeginn.',
    },
    {
      otazka: 'Kann ich den Räumungsbefehl nutzen, wenn der Mieter die Kündigung vor Gericht angefochten hat?',
      odpoved: 'Nein. Läuft ein Verfahren zur Überprüfung der Berechtigung der Kündigung, erlässt das Gericht den Befehl nicht, weil die Beendigung des Mietverhältnisses strittig ist. Sie müssen das Ergebnis abwarten oder eine reguläre Räumungsklage einreichen.',
    },
    {
      otazka: 'Kann ich mit dem Befehl auch die Mietschulden eintreiben?',
      odpoved: 'Nein, der Befehl regelt nur die Räumung der Wohnung. Mietrückstände und die Entschädigung für die Nutzung der Wohnung ohne Rechtsgrund treiben Sie gesondert ein, typischerweise mit einer Zahlungsklage und einem Zahlungsbefehl.',
    },
  ],
  zdroje: [
    'Gesetz Nr. 99/1963 Slg., Zivilprozessordnung, in der ab 1. 1. 2026 geltenden Fassung',
    '§ 2286 ff. des Bürgerlichen Gesetzbuchs',
  ],
}

export default function RozkazKVyklizeni() {
  return (
    <>
      <Perex>
        Das Mietverhältnis ist beendet, die Kündigungsfrist abgelaufen, und der Mieter wohnt immer noch da. Früher erwarteten Sie
        Klage, Verhandlung, Berufung und ein Jahr Warten, in dem Sie die Hypothek und den Reparaturfonds für eine Wohnung zahlten,
        in die Sie nicht hineinkamen. Seit Januar 2026 gibt es eine Abkürzung: den Räumungsbefehl (rozkaz k vyklizení).
      </Perex>

      <Shrnuti>
        <li>Den Räumungsbefehl erlässt das Gericht ohne Verhandlung, wenn das Mietverhältnis nachweislich beendet ist.</li>
        <li>Mindestens 14 Tage vor dem Antrag müssen Sie dem Mieter eine schriftliche Aufforderung zur Räumung schicken.</li>
        <li>Der Mieter hat 15 Tage ab Zustellung: ausziehen oder Einspruch einlegen.</li>
        <li>Ohne Einspruch wird der Befehl zum Vollstreckungstitel. Mit Einspruch geht es in eine reguläre Verhandlung.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">Was der Räumungsbefehl ist</H2>
      <P>
        Er ist das Gegenstück zum Zahlungsbefehl (platební rozkaz), nur ordnet er statt einer Zahlung an, die Wohnung zu verlassen. Das Gericht erlässt ihn
        allein auf Grundlage der Urkunden, die Sie beilegen, ohne mündliche Verhandlung und ohne Beweisaufnahme. Der Befehl wird
        dem Mieter zu eigenen Händen zugestellt und lässt ihm die Wahl: innerhalb von 15 Tagen ausziehen oder
        in derselben Frist Einspruch (odpor) einlegen.
      </P>
      <Tabulka
        hlavicka={['', 'Reguläre Räumungsklage', 'Räumungsbefehl']}
        radky={[
          ['Verhandlung vor Gericht', 'ja, oft mehrere', 'nein'],
          ['Beweisaufnahme', 'Zeugen, Urkunden, Vernehmungen', 'nur die beigelegten Urkunden'],
          ['Typische Dauer bis zur rechtskräftigen Entscheidung', 'Monate bis ein Jahr', 'Wochen, wenn kein Einspruch kommt'],
          ['Was vorausgehen muss', 'Aufforderung wegen der Verfahrenskosten', 'schriftliche Aufforderung mindestens 14 Tage vorher'],
        ]}
      />

      <H2 id="kdy">Wann Sie ihn nutzen können und wann nicht</H2>
      <P>Der Befehl ist nur für die Situation gedacht, in der <strong>das Mietverhältnis bereits wirksam beendet ist</strong> und der ehemalige Mieter trotzdem bleibt:</P>
      <Seznam>
        <Polozka>die Zeit, für die der Vertrag geschlossen wurde, ist abgelaufen, und Sie haben den Mieter zum Auszug aufgefordert,</Polozka>
        <Polozka>die Kündigungsfrist nach Ihrer Kündigung ist abgelaufen,</Polozka>
        <Polozka>die Frist nach einer fristlosen Kündigung wegen grober Pflichtverletzung, zum Beispiel Mietschulden für drei Monate, ist abgelaufen,</Polozka>
        <Polozka>das Mietverhältnis endete einvernehmlich, und der Mieter hat den Auszugstermin nicht eingehalten.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Das Gericht erlässt den Befehl <strong>nicht</strong>, wenn die Beendigung des Mietverhältnisses strittig ist. Typischerweise, wenn der Mieter
          die Berechtigung der Kündigung vor Gericht angefochten hat oder wenn aus den Urkunden nicht klar hervorgeht, dass das Mietverhältnis wirklich
          beendet ist. Deshalb hängt alles an einer fehlerfreien Kündigung. Die Anforderungen erläutere ich im Artikel
          über die <OdkazClanek slug="vypoved-z-najmu">Kündigung des Mietverhältnisses</OdkazClanek>.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Vorsicht bei befristeten Verträgen. Läuft die Zeit ab und der Mieter wohnt noch drei Monate weiter,
          ohne dass Sie ihn zum Auszug aufgefordert haben, verlängert sich das Mietverhältnis von selbst. Dann haben Sie kein beendetes Mietverhältnis
          und bekommen keinen Befehl.
        </p>
      </Ramecek>

      <H2 id="vyzva">Schritt 1: Aufforderung zur Räumung</H2>
      <P>
        Schicken Sie dem ehemaligen Mieter mindestens <strong>14 Tage vor Einreichung des Antrags</strong> eine schriftliche
        Aufforderung, die Wohnung zu räumen. Ohne sie erlässt das Gericht den Befehl nicht.
      </P>
      <Seznam>
        <Polozka>Schicken Sie sie an die <strong>Zustellanschrift</strong>, die Ihnen der Mieter mitgeteilt hat, oder an die letzte bekannte Adresse.</Polozka>
        <Polozka>Per Einschreiben mit Rückschein oder über die Datenbox (datová schránka). Sie brauchen einen Absendenachweis und das Datum.</Polozka>
        <Polozka>Nennen Sie die Wohnung, den Grund und das Datum der Beendigung des Mietverhältnisses, den Räumungstermin und die Schlüsselübergabe.</Polozka>
        <Polozka>Fügen Sie den Hinweis hinzu, dass Sie andernfalls einen Antrag auf Erlass eines Räumungsbefehls stellen.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          <em>„Das Mietverhältnis über die Wohnung Nr. 12 im Haus Dlouhá 8, Ostrava, endete am 31. 1. 2027 mit Ablauf
          der Kündigungsfrist. Ich fordere Sie auf, die Wohnung zu räumen und mir die Schlüssel spätestens bis zum
          15. 2. 2027 zu übergeben. Sollten Sie dies nicht tun, werde ich bei Gericht einen Antrag auf Erlass eines Räumungsbefehls stellen.“</em>
        </p>
      </Ramecek>

      <H2 id="navrh">Schritt 2: Antrag bei Gericht</H2>
      <P>
        Den Antrag reichen Sie beim <strong>Bezirksgericht (okresní soud) am Ort der Wohnung</strong> ein. Da das Gericht
        nur anhand der Urkunden entscheidet, darf nichts fehlen:
      </P>
      <Seznam cislovany>
        <Polozka><strong>Mietvertrag</strong> einschließlich Nachträgen.</Polozka>
        <Polozka><strong>Nachweis der Beendigung des Mietverhältnisses:</strong> Kündigung mit Rückschein, Aufhebungsvereinbarung oder befristeter Vertrag mit Aufforderung zum Auszug.</Polozka>
        <Polozka><strong>Aufforderung zur Räumung</strong> mit dem Nachweis, dass sie mindestens 14 Tage vor dem Antrag abgeschickt wurde.</Polozka>
        <Polozka><strong>Grundbuchauszug (výpis z katastru nemovitostí)</strong>, der belegt, dass Sie Eigentümer sind.</Polozka>
      </Seznam>
      <P>
        Das Gericht kann den Befehl auch dann erlassen, wenn Sie ihn in der Räumungsklage nicht ausdrücklich beantragen, sofern
        die Urkunden ausreichen. Trotzdem lohnt es sich, es in den Antrag zu schreiben.
      </P>

      <H2 id="lhuta">Schritt 3: 15 Tage für den Mieter</H2>
      <P>
        Der Befehl wird zu eigenen Händen zugestellt. Ab Zustellung hat der ehemalige Mieter 15 Tage, um die Wohnung
        zu räumen oder Einspruch einzulegen.
      </P>
      <Seznam>
        <Polozka>
          <strong>Er zieht aus:</strong> Übernehmen Sie die Wohnung mit Übergabeprotokoll und Fotos. Eine Vorlage
          finden Sie im Artikel über das <OdkazClanek slug="predavaci-protokol">Übergabeprotokoll</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Er reagiert nicht:</strong> Der Befehl wird rechtskräftig und ist ein Vollstreckungstitel. Sie stellen einen Antrag
          auf Zwangsvollstreckung durch Räumung, und die Wohnung räumt der Gerichtsvollzieher (soudní exekutor).
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Räumen Sie auch mit einem rechtskräftigen Befehl in der Hand nicht selbst. Schlösser auszutauschen oder Sachen hinauszutragen ist
          unerlaubte Selbsthilfe. Die Räumung führt der Gerichtsvollzieher durch.
        </p>
      </Ramecek>

      <H2 id="odpor">Wenn der Mieter Einspruch einlegt</H2>
      <P>
        Der Einspruch muss nicht begründet sein, und der Befehl fällt damit vollständig weg. Das Gericht verhandelt die Sache dann auf reguläre
        Weise mit mündlicher Verhandlung. Die Novelle hat aber auch das beschleunigt: Die Entscheidung in der Sache selbst soll
        innerhalb von sechs Monaten ab Verfahrensbeginn kommen, und auf Antrag der Beteiligten kann nur einmal vertagt werden.
      </P>
      <P>
        Verloren haben Sie nichts. Die Urkunden, die Sie beigelegt haben, dienen auch im regulären Verfahren. Deshalb lohnt es sich,
        den Antrag von Anfang an sorgfältig vorzubereiten.
      </P>

      <H2 id="chyby">Fehler, an denen es scheitert</H2>
      <Seznam>
        <Polozka>die Aufforderung ging später als 14 Tage vor dem Antrag hinaus, oder es lässt sich nicht belegen, wann sie abgeschickt wurde,</Polozka>
        <Polozka>die Kündigung enthält keine Belehrung über das Recht, Einwände zu erheben, und das Mietverhältnis ist deshalb nicht beendet,</Polozka>
        <Polozka>beim befristeten Mietverhältnis fehlt die Aufforderung zum Auszug, und es hat sich verlängert,</Polozka>
        <Polozka>es fehlt der Grundbuchauszug oder ein Nachtrag, der die Vertragsparteien geändert hat,</Polozka>
        <Polozka>der Mieter hat die Kündigung bereits vor Gericht angefochten.</Polozka>
      </Seznam>
      <P>
        Mietschulden regelt der Befehl nicht. Wie Sie bei Schulden ab der ersten Mahnung vorgehen, steht im Artikel
        über den <OdkazClanek slug="neplatici-najemnik">nicht zahlenden Mieter</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          Für den Antrag brauchen Sie Vertrag, Kündigung und eine Schuldenübersicht beisammen. In Housio haben Sie bei jeder
          Wohnung den Vertrag, die Dokumente und die Zahlungen Monat für Monat, sodass Sie die Unterlagen für das Gericht nicht
          in E-Mails suchen, sondern an einem Ort herunterladen.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. Dezember 2026" zdroje={META.zdroje} />
    </>
  )
}
