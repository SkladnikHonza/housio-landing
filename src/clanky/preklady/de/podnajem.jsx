import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'podnajem',
  nadpis: 'Untervermietung in Tschechien: Unterschied zur Miete, wann Zustimmung nötig ist',
  perex: 'Wann der Mieter die Wohnung ohne Ihre Erlaubnis untervermieten darf, wann nicht, was Sie bei einer Untervermietung ohne Zustimmung riskieren und wie Sie das im Vertrag regeln.',
  tema: 'kdo-bydli',
  datum: '2026-10-05',
  minut: 7,
  sekce: [
    { id: 'rozdil', nadpis: 'Miete und Untermiete sind nicht dasselbe' },
    { id: 'souhlas', nadpis: 'Wann Ihre Zustimmung nötig ist' },
    { id: 'bez-souhlasu', nadpis: 'Was tun, wenn der Mieter ohne Erlaubnis untervermietet hat' },
    { id: 'rizika', nadpis: 'Was sich bei Untermiete in der Praxis ändert' },
    { id: 'smlouva', nadpis: 'Was in den Mietvertrag gehört' },
  ],
  faq: [
    {
      otazka: 'Darf der Mieter einen Teil der Wohnung ohne meine Zustimmung untervermieten?',
      odpoved: 'Ja, wenn er selbst dauerhaft in der Wohnung wohnt. Das Gesetz erlaubt es ihm — er muss Ihnen nur die Erhöhung der Personenzahl in der Wohnung mitteilen. Die ganze Wohnung oder eine Wohnung, in der er selbst nicht wohnt, darf er ohne schriftliche Zustimmung nicht untervermieten.',
    },
    {
      otazka: 'Kann ich die Untervermietung im Vertrag komplett verbieten?',
      odpoved: 'Das Recht, einen Teil der Wohnung unterzuvermieten, in der der Mieter selbst wohnt, gibt ihm das Gesetz, und es lässt sich vertraglich nicht ausschließen. Sie können aber eine angemessene Höchstzahl von Personen in der Wohnung und die Pflicht zur Mitteilung von Änderungen vereinbaren.',
    },
    {
      otazka: 'Habe ich eine direkte Beziehung zum Untermieter?',
      odpoved: 'Nein. Ihr Vertrag besteht mit dem Mieter, der Untermieter ist dessen Vertragspartner. Die Miete zahlt Ihnen der Mieter, und für Schäden in der Wohnung haftet ebenfalls er — auch wenn der Untermieter sie verursacht hat.',
    },
    {
      otazka: 'Was passiert mit der Untermiete, wenn das Mietverhältnis endet?',
      odpoved: 'Sie endet automatisch mit ihm. Die Untermiete ist vom Mietverhältnis abgeleitet und kann es nicht überdauern. Der Untermieter nutzt die Wohnung dann ohne Rechtsgrund.',
    },
    {
      otazka: 'Ist eine kurzfristige Unterbringung über eine Plattform eine Untervermietung?',
      odpoved: 'In der Regel nicht — es handelt sich um eine Beherbergungsdienstleistung, nicht um Untermiete. Für den Mieter bedeutet das Gewerbe, Aufenthaltsgebühr und Gästeregistrierung, und im Mietvertrag ist es meist ausgeschlossen.',
    },
  ],
  zdroje: ['§ 2274 bis § 2278 des Bürgerlichen Gesetzbuchs'],
}

export default function Podnajem() {
  return (
    <>
      <Perex>
        Die Untermiete (podnájem) ist für Vermieter vor allem deshalb unangenehm, weil sie oft nichts davon
        wissen. Das Gesetz unterscheidet dabei zwei völlig verschiedene Situationen: einen Mieter, der in der
        Wohnung wohnt und ein Zimmer vermietet, und einen Mieter, der ausgezogen ist und die Wohnung weiter
        an jemand anderen vermietet.
      </Perex>

      <Shrnuti>
        <li>Einen Teil der Wohnung, in der er selbst wohnt, darf der Mieter auch ohne Ihre Zustimmung untervermieten.</li>
        <li>Die ganze Wohnung oder eine Wohnung, in der er nicht wohnt, nur mit Ihrer schriftlichen Zustimmung.</li>
        <li>Der Untermieter hat keine direkte Beziehung zu Ihnen — alles klären Sie mit dem Mieter.</li>
        <li>Eine Untervermietung ohne die nötige Zustimmung ist eine grobe Pflichtverletzung des Mieters.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="rozdil">Miete und Untermiete sind nicht dasselbe</H2>
      <Tabulka
        hlavicka={['', 'Miete', 'Untermiete']}
        radky={[
          ['Wer überlässt die Wohnung', 'Eigentümer', 'Mieter'],
          ['Wer zahlt wem die Miete', 'Mieter an den Eigentümer', 'Untermieter an den Mieter'],
          ['Beziehung zum Eigentümer', 'direkt', 'keine'],
          ['Gesetzlicher Schutz', 'stark (Wohnungsmiete)', 'schwächer, vom Mietverhältnis abgeleitet'],
          ['Ende', 'durch Kündigung oder Fristablauf', 'automatisch mit dem Ende des Mietverhältnisses'],
        ]}
      />
      <P>
        Die wichtigste Zeile ist die letzte. Die Untermiete kann das Mietverhältnis, auf dem sie beruht,
        nicht überdauern. Wenn Sie <OdkazClanek slug="vypoved-z-najmu">das Mietverhältnis kündigen</OdkazClanek>,
        endet auch die Untermiete — und ein Untermieter, der von nichts wusste, wohnt plötzlich ohne
        Rechtsgrund in der Wohnung.
      </P>

      <H2 id="souhlas">Wann Ihre Zustimmung nötig ist</H2>
      <P>
        Nach <Zakon>§ 2274</Zakon> darf der Mieter <strong>einen Teil der Wohnung</strong> auch ohne
        Zustimmung des Vermieters an einen Dritten untervermieten, wenn er selbst dauerhaft in der Wohnung
        wohnt. Typisch ist ein Mitbewohner im zweiten Zimmer.
      </P>
      <P>
        Will er <strong>die ganze Wohnung</strong> untervermieten oder wohnt er selbst nicht darin, braucht
        er Ihre Zustimmung — und die muss schriftlich sein. Ohne sie liegt eine Pflichtverletzung vor.
      </P>
      <Ramecek druh="pozor">
        <p>
          Auch bei der Untervermietung eines Teils der Wohnung muss der Mieter Ihnen die Erhöhung der
          Personenzahl in der Wohnung mitteilen, und zwar ohne unnötigen Aufschub. Das wirkt sich praktisch
          auf die
          <OdkazHeslo slug="zalohy-na-sluzby"> Nebenkostenvorauszahlungen</OdkazHeslo> aus, denn Wasser und
          Abfall werden nach Personen umgelegt.
        </p>
      </Ramecek>

      <H2 id="bez-souhlasu">Was tun, wenn der Mieter ohne Erlaubnis untervermietet hat</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Klären Sie die Lage.</strong> Wohnt der Mieter weiterhin in der Wohnung? Wenn ja und es
          geht um ein Zimmer, braucht er keine Zustimmung, und Sie klären nur die Mitteilung der Personenzahl.
        </Polozka>
        <Polozka>
          <strong>Schicken Sie eine schriftliche Aufforderung</strong> zur Abhilfe mit angemessener Frist.
          Ohne sie können Sie nicht weiter vorgehen und hätten vor Gericht keinen Erfolg.
        </Polozka>
        <Polozka>
          <strong>Schafft der Mieter keine Abhilfe</strong>, ist die Untervermietung ohne Zustimmung eine
          grobe Pflichtverletzung — also ein Kündigungsgrund mit dreimonatiger Kündigungsfrist.
        </Polozka>
        <Polozka>
          <strong>Behandeln Sie den Untermieter nicht wie einen Mieter.</strong> Nehmen Sie von ihm keine
          Zahlungen an und treffen Sie mit ihm keine Absprachen über die Nutzung der Wohnung; sonst könnte
          der Eindruck entstehen, Sie hätten die Untermiete genehmigt.
        </Polozka>
      </Seznam>

      <H2 id="rizika">Was sich bei Untermiete in der Praxis ändert</H2>
      <Seznam>
        <Polozka><strong>Mehr Personen, höherer Verbrauch.</strong> Vorauszahlungen für eine Person passen bei dreien nicht, und am Jahresende entsteht eine Nachzahlung.</Polozka>
        <Polozka><strong>Höhere Abnutzung.</strong> Was bei zwei Personen übliche Abnutzung ist, ist bei fünf oft schon ein Schaden.</Polozka>
        <Polozka><strong>Schlechterer Überblick, wer in der Wohnung ist.</strong> Bei einem Havariefall oder einer Revision wissen Sie nicht, mit wem Sie sprechen sollen.</Polozka>
        <Polozka><strong>Die Kaution deckt Schulden des Mieters, nicht des Untermieters.</strong> Dieser schuldet Ihnen rechtlich nichts — er schuldet dem Mieter.</Polozka>
      </Seznam>

      <H2 id="smlouva">Was in den Mietvertrag gehört</H2>
      <P>
        Die Untervermietung eines Teils der Wohnung, in der der Mieter wohnt, lässt sich nicht verbieten.
        Man kann aber vernünftig festlegen, was die Seiten voneinander erwarten:
      </P>
      <Ramecek druh="vzor">
        <p>
          „Die Wohnung ist für das Wohnen von höchstens drei Personen bestimmt. Der Mieter ist verpflichtet,
          dem Vermieter eine Änderung der Zahl der in der Wohnung lebenden Personen ohne unnötigen Aufschub
          schriftlich mitzuteilen. Die Überlassung der gesamten Wohnung zur Untermiete bedarf der vorherigen
          schriftlichen Zustimmung des Vermieters. Die Erbringung von Beherbergungsdienstleistungen in der
          Wohnung, einschließlich kurzfristiger, über Internetplattformen vermittelter Unterbringung, ist
          nicht gestattet.“
        </p>
      </Ramecek>
      <P>
        Der letzte Satz ist heute wichtiger als der über die Untermiete. Kurzfristige Unterbringung ist eine
        <OdkazHeslo slug="ubytovaci-sluzba"> Beherbergungsdienstleistung</OdkazHeslo> (ubytovací služba), keine
        Untermiete, und die Folgen für das Haus und die Nachbarn sind ganz andere — ich beschreibe sie im Artikel
        über <OdkazClanek slug="kratkodoby-pronajem">Kurzzeitvermietung</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio führen Sie bei der Wohnung die Personenzahl und die einzelnen Mieter einschließlich
          Partnern und Kindern. Ändert sich die Zahl, wirkt sich das auf die Vorauszahlungen und die
          Wasserumlage aus — und Sie können belegen, seit wann wie viele Personen in der Wohnung wohnen.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5. Oktober 2026" zdroje={META.zdroje} />
    </>
  )
}
