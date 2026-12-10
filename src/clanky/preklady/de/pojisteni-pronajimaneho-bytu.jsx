import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'pojisteni-pronajimaneho-bytu',
  nadpis: 'Versicherung einer vermieteten Wohnung in Tschechien: Gebäude, Inventar, Haftung',
  perex: 'Was die Eigentümergemeinschaft versichert und was Sie selbst versichern müssen, warum Sie der Versicherung die Vermietung melden sollten, wie die Haftpflicht als Eigentümer funktioniert, was Sie vom Mieter verlangen können, ob sich Mietausfall versichern lässt und wie Sie die Police rechtzeitig kündigen.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'svj', nadpis: 'Was das Haus versichert und was Sie' },
    { id: 'byt', nadpis: 'Versicherung der Wohnung und des Inventars' },
    { id: 'odpovednost', nadpis: 'Haftung des Vermieters' },
    { id: 'najemnik', nadpis: 'Versicherung des Mieters im Vertrag' },
    { id: 'najemne', nadpis: 'Lässt sich Mietausfall versichern?' },
    { id: 'vypoved', nadpis: 'Jahrestag, Änderung und Kündigung der Police' },
    { id: 'dane', nadpis: 'Versicherungsprämien in der Steuer' },
  ],
  faq: [
    {
      otazka: 'Reicht für eine vermietete Wohnung die Gebäudeversicherung, die die Eigentümergemeinschaft zahlt?',
      odpoved: 'Meistens nicht. Die Police der Eigentümergemeinschaft schützt vor allem das Haus und seine Gemeinschaftsteile. Was sich in der Wohnung befindet, Ihr Inventar und Ihre Haftung für Schäden bei Nachbarn müssen dadurch nicht automatisch gedeckt sein. Den Umfang erfahren Sie aus dem Versicherungsvertrag der Eigentümergemeinschaft, den Sie beim Vorstand oder beim Verwalter anfordern können.',
    },
    {
      otazka: 'Muss ich der Versicherung melden, dass ich die Wohnung vermiete?',
      odpoved: 'Wenn die Versicherung beim Abschluss danach gefragt hat oder es im Vertrag steht, ja. Das Bürgerliche Gesetzbuch verpflichtet, eine Änderung der Umstände, die das versicherte Risiko erhöhen, unverzüglich zu melden. Melden Sie es nicht, kann die Versicherung den Vertrag kündigen oder die Leistung kürzen.',
    },
    {
      otazka: 'Kann ich vom Mieter verlangen, dass er eine Haftpflichtversicherung hat?',
      odpoved: 'In den Vertrag aufnehmen können Sie es, und in der Praxis ist das üblich. Das Gesetz regelt es nicht ausdrücklich, und die Rechtsprechung dazu ist nicht gefestigt, betrachten Sie es also als Ergänzung. Der Mieter kann die Police später kündigen oder nicht bezahlen, verlangen Sie deshalb einen Nachweis nicht nur bei der Unterschrift, sondern zum Beispiel einmal im Jahr.',
    },
    {
      otazka: 'Wie kündige ich die Versicherung einer Wohnung?',
      odpoved: 'Meistens zum Ende der Versicherungsperiode, typischerweise zum Jahrestag. Die Kündigung muss der Versicherung mindestens sechs Wochen vorher zugehen, sonst läuft die Versicherung noch eine weitere Periode. Außerdem kann man innerhalb von zwei Monaten nach Vertragsabschluss mit achttägiger Kündigungsfrist kündigen und innerhalb von drei Monaten nach Meldung eines Versicherungsfalls mit einmonatiger.',
    },
    {
      otazka: 'Ist die Versicherung einer vermieteten Wohnung steuerlich absetzbar?',
      odpoved: 'Ja, wenn Sie die tatsächlichen Ausgaben geltend machen. Die Prämie für die vermietete Wohnung und ihr Inventar gehört zu den üblichen Ausgaben der Vermietung. Bei der Pauschale wird nichts zusätzlich geltend gemacht, weil die 30 % alle Ausgaben abdecken. Eine Police, die auch Ihr Privatleben abdeckt, lassen Sie von Ihrer Buchhaltung beurteilen.',
    },
  ],
  zdroje: [
    '§ 2790 bis 2793 und § 2803 bis 2807 des Bürgerlichen Gesetzbuchs (Änderung des Versicherungsrisikos, Erlöschen der Versicherung)',
    '§ 2854 des Bürgerlichen Gesetzbuchs (Unterversicherung)',
    '§ 10 Abs. 1 der Regierungsverordnung Nr. 366/2013 Slg., über die Regelung einiger Angelegenheiten im Zusammenhang mit der Verwaltung von Haus und Grundstück',
    '§ 9 des Gesetzes Nr. 586/1992 Slg., über die Einkommensteuern',
  ],
}

export default function PojisteniPronajimanehoBytu() {
  return (
    <>
      <Perex>
        Bei der eigenen Wohnung reichen eine Police und etwas Glück. In einer vermieteten Wohnung wohnt jemand
        anderes, Ihr Inventar benutzt ein fremder Mensch, und wenn aus der Wohnung Wasser zu den Nachbarn
        läuft, fragt man Sie. Die Versicherung lässt sich hier nicht mit einem Vertrag lösen. Sie müssen wissen,
        was das Haus abdeckt, was Sie und was der Mieter, und wo dazwischen Lücken bleiben.
      </Perex>

      <Shrnuti>
        <li>Die Police der Eigentümergemeinschaft schützt vor allem das Haus und die Gemeinschaftsteile. Das Innere der Wohnung, das Inventar und die Haftung regeln Sie selbst.</li>
        <li>Sagen Sie der Versicherung, dass Sie die Wohnung vermieten. Sonst riskieren Sie eine Kündigung oder eine geringere Leistung.</li>
        <li>Die Haftpflichtversicherung als Immobilieneigentümer deckt Schäden, die die Wohnung anderen verursacht.</li>
        <li>Eine Haftpflichtversicherung können Sie vom Mieter verlangen, achten Sie aber darauf, dass er sie wirklich hat.</li>
        <li>Die Police kündigen Sie meistens zum Jahrestag. Die Kündigung muss mindestens sechs Wochen vorher zugehen.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="svj">Was das Haus versichert und was Sie</H2>
      <P>
        In einem Wohnhaus kümmert sich die Eigentümergemeinschaft (SVJ) um die Gebäudeversicherung. Die
        Verordnung über die Hausverwaltung nennt sie ausdrücklich unter den Verträgen, die die für die
        Hausverwaltung verantwortliche Person abschließt <Zakon>§ 10 Abs. 1 der Regierungsverordnung Nr. 366/2013 Slg.</Zakon>.
        Sie zahlen sie über Ihre Beiträge zur Hausverwaltung. Was sie genau abdeckt, bestimmt aber der konkrete
        Versicherungsvertrag, und der ist von Haus zu Haus verschieden.
      </P>
      <Tabulka
        hlavicka={['Was', 'Versichert in der Regel', 'Anmerkung']}
        radky={[
          ['Dach, Fassade, Flure, Aufzug, gemeinsame Leitungen', 'Eigentümergemeinschaft (Gebäudeversicherung)', 'zahlen Sie über die Verwaltungsbeiträge'],
          ['Wohnung innen: Böden, Fliesen, Innentüren, Einbauten', 'Sie, mit einer Versicherung der Wohneinheit', 'hängt von der Police der Eigentümergemeinschaft ab, prüfen Sie es'],
          ['Ihr Inventar: Küchenzeile, Geräte, Möbel', 'Sie, mit einer Hausrat- oder Inventarversicherung', 'die Police der Eigentümergemeinschaft muss es nicht abdecken'],
          ['Schäden, die die Wohnung Nachbarn verursacht', 'Sie, mit einer Haftpflichtversicherung als Eigentümer', 'Wasserschaden, Brand, herabfallender Gegenstand'],
          ['Sachen des Mieters und seine Haftung', 'der Mieter', 'Ihre Police reicht nicht bis dorthin'],
        ]}
      />
      <P>
        Fordern Sie den Versicherungsvertrag des Hauses beim Vorstand oder beim Verwalter an. Suchen Sie darin,
        ob er das ganze Haus einschließlich der Einheiten versichert oder nur die Gemeinschaftsteile, auf welchen
        Wert und wie hoch die Selbstbeteiligung ist. Erst dann wissen Sie, was Sie selbst versichern müssen. In
        einem Einfamilienhaus oder bei einer Wohnung außerhalb einer Eigentümergemeinschaft liegt alles bei Ihnen.
      </P>

      <H2 id="byt">Versicherung der Wohnung und des Inventars</H2>
      <P>
        Die Versicherung der Wohneinheit deckt die baulichen Bestandteile der Wohnung: Wände, Böden, Fenster,
        Türen, Leitungen in der Wohnung. Die Hausrat- oder Inventarversicherung deckt bewegliche Sachen. Bei der
        Vermietung geht es um das, was der Vermieter in der Wohnung lässt: Geräte, Möbel, Küche. Wo genau die
        Grenze liegt, bestimmen die Versicherungsbedingungen. Eine Küchenzeile kann einmal baulicher Bestandteil
        sein, ein andermal Inventar.
      </P>
      <H3>Sagen Sie, dass Sie vermieten</H3>
      <P>
        Versicherungen fragen nach der Vermietung, weil sie das Risiko verändert. Eine Wohnung, die als eigenes
        Zuhause versichert und dann vermietet wurde, ist genau der Fall, in dem sich die im Vertrag angegebenen
        Umstände geändert haben. Das Gesetz verlangt, eine solche Änderung unverzüglich zu melden{' '}
        <Zakon>§ 2790 des Bürgerlichen Gesetzbuchs</Zakon>. Tun Sie das nicht, kann die Versicherung den Vertrag
        kündigen und im Schadensfall die Leistung kürzen{' '}
        <Zakon>§ 2793</Zakon>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Lesen Sie die Versicherungsbedingungen auch von der anderen Seite: Manche Hausratversicherungen gehen
          davon aus, dass Sie selbst in der Wohnung wohnen. Eine langfristig vermietete Wohnung muss dann nicht
          die Bedingungen erfüllen, auf denen der Vertrag aufgebaut war. Fragen Sie die Versicherung schriftlich
          und heben Sie die Antwort auf.
        </p>
      </Ramecek>
      <H3>Unterversicherung</H3>
      <P>
        Die Versicherungssumme soll dem entsprechen, was es kosten würde, die Wohnung zu reparieren oder das
        Inventar neu zu kaufen. Ist sie niedriger, kürzt die Versicherung die Leistung im gleichen Verhältnis{' '}
        <Zakon>§ 2854</Zakon>, sofern der Vertrag nichts anderes sagt.
      </P>
      <Ramecek druh="priklad">
        <p>
          Das Inventar der Wohnung hat heute einen Wert von 400.000 CZK, ist aber auf 200.000 CZK versichert, weil
          es vor zehn Jahren so eingestellt wurde. Bei einem Brand entsteht ein Schaden von 100.000 CZK. Die
          Versicherung deckt die Hälfte des Werts, also zahlt die Versicherung 50.000 CZK. Den Rest tragen Sie,
          obwohl der Schaden weit unter der Versicherungssumme lag.
        </p>
      </Ramecek>
      <P>
        Prüfen Sie die Versicherungssumme deshalb bei jedem Jahrestag, nach einer Renovierung und nach einem
        größeren Kauf von Inventar. Manche Verträge haben eine automatische Indexierung oder eine Vereinbarung,
        dass keine Unterversicherung geltend gemacht wird. Es lohnt sich zu wissen, ob Ihrer das hat.
      </P>

      <H2 id="odpovednost">Haftung des Vermieters</H2>
      <P>
        Die Haftpflichtversicherung als Immobilieneigentümer deckt Schäden, die Ihre Wohnung jemand anderem
        verursacht. Typischerweise platzt eine Wasserzuleitung und es läuft ein Stockwerk tiefer, ein Feuer aus
        der Wohnung greift auf die Nachbarn über, oder ein Stück Balkon fällt herunter. Als Eigentümer haften Sie
        für den Zustand der Wohnung, auch wenn Sie nicht darin wohnen.
      </P>
      <Seznam>
        <Polozka>
          <strong>Es geht nicht um die private Haftpflicht.</strong> Die deckt, was Sie als Person verursachen.
          Bei der Vermietung brauchen Sie die Haftpflicht als Eigentümer genau dieser Immobilie. Oft wird sie als
          Teil der Wohnungsversicherung abgeschlossen, aber nicht automatisch.
        </Polozka>
        <Polozka>
          <strong>Deckungssumme.</strong> Ein Wasserschaden in mehreren Wohnungen oder ein Personenschaden geht
          schnell in die Millionen. Eine niedrige Deckungssumme ist falsche Sparsamkeit.
        </Polozka>
        <Polozka>
          <strong>Einen Schaden aus der Wohnung, den der Mieter verursacht hat,</strong> regelt in erster Linie
          seine Haftpflichtversicherung. Ob auch Ihre leistet, hängt davon ab, wer für den Schaden haftet. Deshalb
          lohnt es sich, beide Seiten versichert zu haben.
        </Polozka>
      </Seznam>
      <P>
        Im Schadensfall will die Versicherung oft sehen, dass die Anlagen in Ordnung waren. Revisionsberichte für
        Gas und Elektrik sind hier nützlich. Welche Pflicht sind, steht im Artikel
        über die <OdkazClanek slug="povinne-revize">Pflichtrevisionen</OdkazClanek>.
      </P>

      <H2 id="najemnik">Versicherung des Mieters im Vertrag</H2>
      <P>
        Der Mieter versichert seine Sachen, also den Hausrat, und seine Haftung. Ihre Police reicht nicht bis zu
        seinen Sachen, und seine Police deckt Ihr Inventar nicht, sofern er nicht eigens eine Haftpflicht für
        Schäden an gemieteten Sachen abgeschlossen hat. Die bietet aber nur ein Teil der Versicherer an.
      </P>
      <H3>Können Sie vom Mieter eine Versicherung verlangen?</H3>
      <P>
        Das Gesetz regelt diese Pflicht nicht. Eine Vereinbarung im Vertrag, dass der Mieter eine
        Haftpflichtversicherung abschließt und sie auf Verlangen nachweist, ist in der Praxis üblich. Zum Beispiel
        halten die Juristen der Verbraucherzeitschrift dTest sie für angemessen, weil die Versicherung auch im
        Interesse des Mieters liegt. Die Rechtsprechung dazu ist nicht gefestigt, und eine Vereinbarung, die dem
        Mieter eine offensichtlich unangemessene Pflicht auferlegt, ist unbeachtlich{' '}
        <Zakon>§ 2239</Zakon>. Deshalb:
      </P>
      <Seznam>
        <Polozka>formulieren Sie es sachlich: Haftpflichtversicherung mit vernünftiger Deckungssumme und Nachweis auf Verlangen,</Polozka>
        <Polozka>knüpfen Sie keine strengen Sanktionen daran, sonst würde sich ein Streit genau um die Angemessenheit drehen,</Polozka>
        <Polozka>verlangen Sie den Nachweis bei der Unterschrift und dann etwa einmal im Jahr, die Police kann jederzeit gekündigt oder nicht mehr bezahlt werden,</Polozka>
        <Polozka>rechnen Sie damit, dass die Versicherung weder übliche Abnutzung noch vorsätzliche Schäden deckt.</Polozka>
      </Seznam>
      <P>
        Die Versicherung des Mieters ersetzt weder die <OdkazClanek slug="jistota-kauce">Kaution</OdkazClanek>{' '}
        noch Ihre eigene Versicherung. Sie ist eine weitere Schicht. Wie Sie den ganzen Vertrag aufbauen, finden
        Sie im Artikel
        über den <OdkazClanek slug="najemni-smlouva">Mietvertrag</OdkazClanek>.
      </P>

      <H2 id="najemne">Lässt sich Mietausfall versichern?</H2>
      <P>
        Auf dem tschechischen Markt begegnen Sie einer Zusatzversicherung für Mietausfall. Nach den öffentlich
        zugänglichen Versicherungsbedingungen deckt sie aber die Situation, in der die Wohnung nach einem
        versicherten Schaden, etwa einem Brand oder Wasserschaden, nicht nutzbar ist und Ihnen die Miete entgeht.
        Sie leistet meist für eine begrenzte Zahl von Monaten oder bis zu einem Limit. Auf einen Mieter, der
        einfach aufhört zu zahlen, bezieht sie sich nach diesen Bedingungen nicht.
      </P>
      <P>
        Eine allgemein erhältliche Versicherung gegen zahlungsunwillige Mieter für kleine Vermieter haben wir nicht
        gefunden. Wenn Ihnen jemand eine anbietet, lesen Sie die Bedingungen: was ein Versicherungsfall ist, nach
        wie vielen Monaten sie leistet, wie lang die Wartezeit ist und was Sie selbst tun müssen, bevor die
        Versicherung zahlt. Vor ausbleibenden Zahlungen schützt Sie zuverlässiger
        die <OdkazClanek slug="provereni-najemnika">Überprüfung des Mieters</OdkazClanek>, die
        Kaution und eine schnelle Reaktion. Was zu tun ist, wenn der Mieter schon nicht zahlt, steht im Artikel
        über den <OdkazClanek slug="neplatici-najemnik">nicht zahlenden Mieter</OdkazClanek>.
      </P>

      <H2 id="vypoved">Jahrestag, Änderung und Kündigung der Police</H2>
      <P>
        Eine unbefristete Police mit jährlicher Prämie lässt sich nicht jederzeit kündigen. Das Gesetz bietet diese Möglichkeiten:
      </P>
      <Tabulka
        hlavicka={['Wann', 'Wie', 'Wann die Versicherung endet']}
        radky={[
          ['zum Ende der Versicherungsperiode (meist Jahrestag)', 'Kündigung, die mindestens 6 Wochen vorher zugeht', 'zum Ende der Periode; bei verspätetem Zugang erst zum Ende der nächsten'],
          ['innerhalb von 2 Monaten nach Vertragsabschluss', 'Kündigung', 'nach 8 Tagen'],
          ['innerhalb von 3 Monaten nach Meldung eines Versicherungsfalls', 'Kündigung', 'nach 1 Monat'],
          ['jederzeit', 'Vereinbarung mit der Versicherung', 'laut Vereinbarung'],
        ]}
      />
      <P>
        Das ergibt sich aus <Zakon>§ 2805 und 2807 des Bürgerlichen Gesetzbuchs</Zakon>. Eine befristete Police mit
        automatischer Verlängerung verlängert sich nicht, wenn Sie sie mindestens sechs Wochen vor dem Ende
        ablehnen{' '}
        <Zakon>§ 2803</Zakon>. Ein konkreter Vertrag kann weitere Gründe vorsehen, etwa bei einer Änderung der Prämie.
      </P>
      <Ramecek druh="pozor">
        <p>
          Die neue Police sollte spätestens an dem Tag beginnen, an dem die alte endet. Eine Wohnung auch nur eine
          Woche ohne Versicherung ist ein unnötiges Risiko. Tragen Sie sich den Kündigungstermin zwei Monate vor
          dem Jahrestag in den Kalender ein, damit Sie Zeit haben, Angebote zu vergleichen.
        </p>
      </Ramecek>
      <P>
        Zahlen Sie die Prämie nicht, mahnt Sie die Versicherung und gibt Ihnen mindestens einen Monat. Danach
        erlischt die Versicherung <Zakon>§ 2804</Zakon>. Nutzen Sie das nicht als Weg, eine Police loszuwerden:
        Die geschuldete Prämie für die abgelaufene Periode bleibt, und die Wohnung kann früher unversichert sein,
        als Sie erwarten. Der Jahrestag betrifft auch die Haftpflicht- und die Hausratversicherung, jede Police
        kann einen anderen haben.
      </P>

      <H2 id="dane">Versicherungsprämien in der Steuer</H2>
      <P>
        Wenn Sie bei den Mieteinnahmen die
        <OdkazHeslo slug="skutecne-vydaje"> tatsächlichen Ausgaben</OdkazHeslo> geltend machen, ist die Prämie für die
        vermietete Wohnung, ihr Inventar und die Haftung als ihr Eigentümer eine übliche Ausgabe. Heben Sie den
        Versicherungsvertrag und den Zahlungsnachweis auf. Bei der
        <OdkazHeslo slug="vydajovy-pausal"> 30-%-Pauschale</OdkazHeslo> wird die Prämie nicht gesondert geltend gemacht,
        die Pauschale deckt alle Ausgaben ab.
      </P>
      <Seznam>
        <Polozka>
          <strong>Eine Police für mehrere Dinge zugleich</strong>, etwa die Mietwohnung und das eigene Zuhause oder
          auch die private Haftpflicht: Zu den Ausgaben gehört nur der Teil, der die Vermietung betrifft. Wie er zu
          bestimmen ist, lassen Sie Ihre Buchhaltung beurteilen.
        </Polozka>
        <Polozka>
          <strong>Versicherungsleistung:</strong> Hat Ihnen die Versicherung einen Schaden an der Wohnung bezahlt,
          schicken Sie Ihrer Buchhaltung neben der Rechnung für die Reparatur auch den Leistungsnachweis, damit sie
          weiß, wie damit umzugehen ist.
        </Polozka>
      </Seznam>
      <P>
        Mehr zu den Ausgaben bei der Vermietung finden Sie im Artikel über die <OdkazClanek slug="vydaje-z-pronajmu">tatsächlichen
        Ausgaben</OdkazClanek>, über die <OdkazClanek slug="dane-z-pronajmu">Steuer auf
        Mieteinnahmen</OdkazClanek> und im Glossareintrag <OdkazHeslo slug="pojisteni-nemovitosti">Versicherung
        einer vermieteten Immobilie</OdkazHeslo>.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio erfassen Sie zu jeder Wohnung die Policen: welche zu welcher Wohnung gehört, was sie jährlich
          kostet und wann sie endet. Im Excel-Export steht die Versicherung auf einem eigenen Blatt, sodass Sie sie
          auch für die Buchhaltung zur Hand haben.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. Dezember 2026" zdroje={META.zdroje} />
    </>
  )
}
