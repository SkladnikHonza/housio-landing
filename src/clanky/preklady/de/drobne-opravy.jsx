import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'drobne-opravy',
  nadpis: 'Kleinreparaturen in der Mietwohnung in Tschechien ab 2026: neue Grenzen',
  perex: 'Seit Januar 2026 zahlt der Mieter Kleinreparaturen bis 1.500 CZK und jährlich höchstens 150 CZK pro Quadratmeter Wohnfläche. Was als Kleinreparatur zählt, wie Sie die Jahresobergrenze im Blick behalten und wann Sie selbst zahlen.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'zmena', nadpis: 'Was sich seit dem 1. 1. 2026 geändert hat' },
    { id: 'udrzba', nadpis: 'Laufende Instandhaltung: immer der Mieter' },
    { id: 'vycet', nadpis: 'Kleinreparaturen laut Aufzählung' },
    { id: 'castka', nadpis: 'Kleinreparaturen nach Betrag' },
    { id: 'strop', nadpis: 'Die Jahresobergrenze und wie man sie berechnet' },
    { id: 'smlouva', nadpis: 'Was das für den Vertrag bedeutet' },
    { id: 'pronajimatel', nadpis: 'Was bei Ihnen bleibt' },
  ],
  faq: [
    {
      otazka: 'Wie hoch ist ab 2026 die Grenze für eine Kleinreparatur?',
      odpoved: 'Eine Reparatur, die die Verordnung nicht ausdrücklich aufzählt, ist eine Kleinreparatur, wenn ihre Kosten 1.500 CZK nicht übersteigen. Bis 2025 waren es 1.000 CZK. Zusammenhängende Reparaturen derselben Sache, die zeitlich aufeinander folgen, werden addiert.',
    },
    {
      otazka: 'Wie hoch ist die jährliche Grenze für Kleinreparaturen pro Wohnung?',
      odpoved: 'Höchstens 150 CZK pro Quadratmeter Wohnfläche und Kalenderjahr, früher 100 CZK. Bei einer Wohnung mit 60 m² sind das 9.000 CZK im Jahr. Was über der Obergrenze liegt, ist keine Kleinreparatur mehr und wird vom Vermieter bezahlt.',
    },
    {
      otazka: 'Zahlt der Mieter auch die Anfahrt des Handwerkers?',
      odpoved: 'Ja. Die Anfahrtskosten werden nicht auf die Grenze angerechnet, und der Mieter zahlt sie zusätzlich. Seit 2026 sagt die Verordnung das ausdrücklich auch für die Jahresobergrenze.',
    },
    {
      otazka: 'Gelten die neuen Grenzen auch für Verträge, die vor 2026 geschlossen wurden?',
      odpoved: 'Verweist der Vertrag auf die Regierungsverordnung, gelten die neuen Grenzen automatisch. Steht darin ein fester Betrag, etwa „Kleinreparaturen bis 1.000 CZK“, ist strittig, ob weiterhin dieser gilt. Die Novelle hat keine Übergangsbestimmungen, daher lohnt es sich, das per Nachtrag zu klären.',
    },
    {
      otazka: 'Wer zahlt die Reparatur eines Heizkörpers oder der Heizungsleitungen?',
      odpoved: 'Der Vermieter. Die Verordnung nimmt Reparaturen von Heizkörpern und Leitungen der Zentralheizung ausdrücklich von den Kleinreparaturen aus, sodass der Mieter sie unabhängig vom Betrag nicht zahlt.',
    },
  ],
  zdroje: [
    '§ 2257 des Bürgerlichen Gesetzbuchs',
    'Regierungsverordnung Nr. 308/2015 Slg., in der Fassung der Verordnung Nr. 493/2025 Slg. (gültig ab 1. 1. 2026)',
  ],
}

export default function DrobneOpravy() {
  return (
    <>
      <Perex>
        Die Armatur tropft, die Steckdose funktioniert nicht, die Türklinke ist kaputt. Wer zahlt das? Bei der Wohnungsmiete regelt das
        keine Absprache beim Kaffee, sondern eine Regierungsverordnung — und die hat sich zum 1. Januar 2026 zum ersten Mal seit zehn Jahren
        geändert. Die Grenzen sind um die Hälfte gestiegen, und wer im Vertrag noch die alten Beträge stehen hat, sollte aufhorchen.
      </Perex>

      <Shrnuti>
        <li>Eine Kleinreparatur (drobná oprava) ist seit 2026 jede Reparatur bis 1.500 CZK und zusätzlich die aufgezählten Reparaturen unabhängig vom Preis.</li>
        <li>Jährlich zahlt der Mieter Kleinreparaturen höchstens bis 150 CZK pro m² Wohnung. Was darüber liegt, zahlen Sie.</li>
        <li>Die Anfahrt des Handwerkers zahlt der Mieter zusätzlich, sie zählt nicht zur Grenze.</li>
        <li>Verweisen Sie im Vertrag auf die Verordnung in der geltenden Fassung, nicht auf einen festen Betrag.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="zmena">Was sich seit dem 1. 1. 2026 geändert hat</H2>
      <Tabulka
        hlavicka={['', 'Bis Ende 2025', 'Ab 1. 1. 2026']}
        radky={[
          ['Grenze für eine Reparatur', '1.000 CZK', '1.500 CZK'],
          ['Jahresobergrenze pro Wohnung', '100 CZK/m²', '150 CZK/m²'],
          ['Wohnung 50 m² — Jahresobergrenze', '5.000 CZK', '7.500 CZK'],
          ['Anfahrt des Handwerkers', 'Mieter, außerhalb der Grenze', 'Mieter, außerhalb der Grenze (neu ausdrücklich auch bei der Obergrenze)'],
        ]}
      />
      <P>
        Die Novelle trägt die Nummer 493/2025 Slg. und ändert die ursprüngliche Verordnung Nr. 308/2015 Slg. Die Aufzählung der Kleinreparaturen
        ist gleich geblieben. Geändert haben sich nur die Beträge und einige Formulierungen. Übergangsbestimmungen hat die Novelle nicht,
        die neuen Grenzen gelten also ab Januar für alle Reparaturen.
      </P>

      <H2 id="udrzba">Laufende Instandhaltung: immer der Mieter</H2>
      <P>
        Bevor Sie zu den Reparaturen kommen: Die laufende Instandhaltung (běžná údržba) zahlt der Mieter immer und ohne Grenze.
        Dazu gehören Malerarbeiten, Putzausbesserungen, Tapezieren, Reinigung von Böden und Fliesen, Reinigung
        verstopfter Abflüsse bis zu den Fallsträngen, die Kontrolle des Rauchmelders einschließlich Batteriewechsel
        oder die regelmäßige Reinigung von Herd, Dunstabzugshaube oder Heizkessel.
      </P>
      <Ramecek druh="priklad">
        <p>
          Der Mieter zieht nach vier Jahren aus, und die Wände sind vergilbt. Malern ist laufende Instandhaltung,
          aber ein nach Jahren vergilbter Anstrich ist zugleich <OdkazHeslo slug="bezne-opotrebeni">gewöhnliche
          Abnutzung</OdkazHeslo>, die Sie nicht von der Kaution abziehen dürfen. Abziehen können Sie erst Schäden über
          den gewöhnlichen Gebrauch hinaus: Löcher von Dutzenden Dübeln, Kritzeleien, Schimmel durch vernachlässigtes Lüften.
        </p>
      </Ramecek>

      <H2 id="vycet">Kleinreparaturen laut Aufzählung</H2>
      <P>
        Diese Reparaturen zahlt der Mieter <strong>unabhängig davon, was sie kosten</strong>. Sie müssen aber
        in die Jahresobergrenze passen. Die Aufzählung steht in § 4 der Verordnung, verkürzt:
      </P>
      <Seznam>
        <Polozka><strong>Böden:</strong> Reparaturen der oberen Schichten und Bodenbeläge, Austausch von Schwellen und Leisten.</Polozka>
        <Polozka><strong>Türen und Fenster:</strong> einzelne Teile, Beschläge, Klinken, Schlösser einschließlich elektronischer Öffnung, Rollos und Jalousien innerhalb der Wohnung.</Polozka>
        <Polozka><strong>Elektrik:</strong> Schalter, Steckdosen, Sicherungsautomaten, Klingeln, Gegensprechanlagen, Daten- und TV-Dosen, Glühbirnen und Leuchtmittel.</Polozka>
        <Polozka><strong>Wasser und Gas:</strong> Absperrventile und Armaturen (außer dem Hauptabsperrventil der Wohnung), Siphons, Fettabscheider.</Polozka>
        <Polozka><strong>Messgeräte:</strong> Reparaturen und Eichung von Wohnungswasserzählern und Wärmemengenzählern, Rauchmeldern und Thermostaten.</Polozka>
        <Polozka><strong>Küche und Bad:</strong> Armaturen, Duschen, Warmwasserbereiter, Waschbecken, Badewannen, Spülen, Spülkästen, Herde, Backöfen, Dunstabzugshauben, Küchenzeile und Einbauschränke.</Polozka>
        <Polozka><strong>Heizung in der Wohnung:</strong> Öfen, Etagenkessel, Rauchrohre, Regelarmaturen und Thermostate der Etagenheizung.</Polozka>
        <Polozka><strong>Kleinteile</strong> aller Dinge aus den letzten beiden Punkten.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Heizkörper und Leitungen der Zentralheizung sind keine Kleinreparatur</strong>, auch wenn
          sie nur ein paar Hundert kosten. Sie zahlt immer der Vermieter bzw. die Eigentümergemeinschaft (SVJ).
        </p>
      </Ramecek>

      <H2 id="castka">Kleinreparaturen nach Betrag</H2>
      <P>
        Alles, was nicht in der Aufzählung steht, ist dann eine Kleinreparatur, wenn die Kosten 1.500 CZK nicht übersteigen.
        Achten Sie auf zwei Regeln:
      </P>
      <Seznam>
        <Polozka>
          <strong>Zusammenhängende Reparaturen werden addiert.</strong> Wird dieselbe Sache mehrmals hintereinander repariert
          und hängen die Reparaturen zusammen, entscheidet ihre Summe. Eine Reparatur für 2.400 CZK lässt sich also nicht
          auf zwei Rechnungen zu je 1.200 CZK aufteilen.
        </Polozka>
        <Polozka>
          <strong>Die Anfahrt zählt nicht.</strong> Eine Reparatur für 1.400 CZK plus 500 CZK Anfahrt ist immer noch
          eine Kleinreparatur. Die Anfahrt zahlt der Mieter zusätzlich.
        </Polozka>
      </Seznam>
      <H3>Beispiel</H3>
      <Ramecek druh="priklad">
        <p>
          Die Spülmaschine in einer 55-m²-Wohnung pumpt nicht mehr ab. Spülmaschinen stehen nicht in der Aufzählung von § 4, es entscheidet also der Betrag.
          Der Austausch der Pumpe kostet 1.300 CZK und die Anfahrt 450 CZK. Das ist eine Kleinreparatur, und der Mieter zahlt
          1.750 CZK. Hätte die Reparatur 1.900 CZK gekostet, zahlen Sie sie komplett selbst. Sie wird nicht in 1.500 CZK für den
          Mieter und den Rest für Sie aufgeteilt.
        </p>
      </Ramecek>

      <H2 id="strop">Die Jahresobergrenze und wie man sie berechnet</H2>
      <P>
        Die Summe aller Kleinreparaturen in einem Kalenderjahr darf 150 CZK pro Quadratmeter
        Wohnfläche nicht übersteigen. Was über der Obergrenze liegt, ist keine Kleinreparatur mehr und wird vom Vermieter bezahlt.
      </P>
      <Zakon>
        Zur Wohnfläche zählen die Wohnung und Räume, die nur der Mieter nutzt, etwa ein Keller.
        Kellerabteile, die kein Raum sind, sowie Balkone, Loggien und Terrassen zählen nur zur Hälfte.
      </Zakon>
      <Tabulka
        hlavicka={['Wohnung', 'Anrechenbare Fläche', 'Jahresobergrenze 2026']}
        radky={[
          ['1 Zimmer mit Kochnische (1+kk), 30 m²', '30 m²', '4.500 CZK'],
          ['2 Zimmer mit Küche (2+1), 55 m² + Balkon 6 m²', '58 m²', '8.700 CZK'],
          ['3 Zimmer mit Küche (3+1), 75 m² + Keller 4 m² (kein Raum)', '77 m²', '11.550 CZK'],
        ]}
      />
      <P>
        In der Praxis wird die Obergrenze selten überschritten. Meldet der Mieter aber die dritte Reparatur im Jahr, lohnt es sich,
        griffbereit zu haben, wie viel er dieses Jahr schon gezahlt hat. Sonst landen Sie in einem Streit, in dem keiner Zahlen hat.
      </P>

      <H2 id="smlouva">Was das für den Vertrag bedeutet</H2>
      <Seznam>
        <Polozka>
          <strong>Verweisen Sie auf die Verordnung „in der geltenden Fassung“.</strong> Die Grenzen verschieben sich dann
          mit jeder Novelle von selbst, und Sie müssen den Vertrag nicht ändern.
        </Polozka>
        <Polozka>
          <strong>Ein fester Betrag im alten Vertrag ist ein Risiko.</strong> Steht bei Ihnen „Kleinreparaturen
          bis 1.000 CZK“, ist strittig, ob nicht weiterhin dieser Betrag gilt. Die Novelle regelt das nicht. Sicherer ist ein
          <OdkazClanek slug="dodatek-ke-smlouve"> Nachtrag</OdkazClanek> mit Verweis auf die Verordnung.
        </Polozka>
        <Polozka>
          <strong>Auf den Mieter können Sie nicht mehr abwälzen, als das Gesetz erlaubt.</strong> Eine Vereinbarung, dass der Mieter
          alle Reparaturen bis 5.000 CZK zahlt, ist zu seinem Nachteil und wird nicht angewendet.
        </Polozka>
        <Polozka>
          <strong>Vereinbaren Sie, wie Reparaturen gemeldet werden.</strong> Der Mieter ist verpflichtet, einen Mangel unverzüglich
          zu melden. Der Vertrag kann festlegen, wohin und wie, etwa per E-Mail mit Foto.
        </Polozka>
      </Seznam>
      <P>
        Eine vollständige Liste dessen, was in den Vertrag gehört, finden Sie im Artikel
        über den <OdkazClanek slug="najemni-smlouva">Mietvertrag</OdkazClanek>.
      </P>

      <H2 id="pronajimatel">Was bei Ihnen bleibt</H2>
      <Seznam>
        <Polozka>Reparaturen über 1.500 CZK, die nicht in der Aufzählung stehen,</Polozka>
        <Polozka>alles über der Jahresobergrenze,</Polozka>
        <Polozka>Heizkörper und Leitungen der Zentralheizung,</Polozka>
        <Polozka>der Austausch von Dingen am Ende ihrer Lebensdauer, etwa eines alten Boilers oder Kühlschranks,</Polozka>
        <Polozka>
          <OdkazClanek slug="povinne-revize">Pflichtprüfungen</OdkazClanek> von Gas, Elektrik
          und Abgasanlagen.
        </Polozka>
      </Seznam>
      <P>
        Reparaturen, die Sie zahlen, sind bei der Vermietung steuerlich abzugsfähige Ausgaben, wenn Sie die tatsächlichen
        Ausgaben geltend machen. Heben Sie die Rechnungen deshalb auf. Mehr im Artikel
        über <OdkazClanek slug="dane-z-pronajmu">Steuern auf Mieteinnahmen</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio erfassen Sie zu jeder Wohnung die Ausgaben einschließlich Reparaturen mit Rechnung. Am Jahresende sehen Sie,
          was auf Sie und was auf den Mieter ging, und die Unterlagen für die Steuererklärung kommen mit einem einzigen Export heraus.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9. Dezember 2026" zdroje={META.zdroje} />
    </>
  )
}
