import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'uzaverka-roku-pronajimatele',
  nadpis: 'Chiusura d’anno per chi affitta in Repubblica Ceca: checklist 2026/2027',
  perex: 'Letture dei contatori al 31 dicembre, inflazione e aumento del canone, imposta sugli immobili, documenti per la dichiarazione dei redditi e rendiconto dei servizi entro fine aprile. Tutte le scadenze di fine anno in un unico posto.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 7,
  sekce: [
    { id: 'terminy', nadpis: 'Le scadenze del primo semestre 2027' },
    { id: 'prosinec', nadpis: 'Entro il 31 dicembre' },
    { id: 'leden', nadpis: 'A gennaio' },
    { id: 'jaro', nadpis: 'Da febbraio ad aprile' },
    { id: 'plan', nadpis: 'Pianifica il 2027' },
  ],
  faq: [
    {
      otazka: 'Entro quando devo consegnare all’inquilino il rendiconto dei servizi per il 2026?',
      odpoved: 'Al più tardi entro quattro mesi dalla fine del periodo di rendicontazione. Se il periodo di rendicontazione è l’anno solare, la scadenza è il 30 aprile 2027. Il conguaglio a credito o a debito si regola poi entro quattro mesi dalla consegna del rendiconto.',
    },
    {
      otazka: 'Quando si presenta la dichiarazione dei redditi per il 2026?',
      odpoved: 'In forma cartacea entro il 1° aprile 2027, in forma elettronica entro il 3 maggio 2027 (il 1° maggio è sabato e festivo, il 2 maggio domenica) e con un consulente fiscale entro il 1° luglio 2027. Per sicurezza verifica la scadenza nel calendario fiscale dell’Amministrazione finanziaria ceca (Finanční správa).',
    },
    {
      otazka: 'Devo presentare ogni anno la dichiarazione per l’imposta sugli immobili?',
      odpoved: 'No, solo se è cambiato qualcosa, tipicamente dopo l’acquisto o la vendita di un appartamento. Per il 2027 la scadenza è il 1° febbraio 2027, perché il 31 gennaio cade di domenica. L’imposta va pagata entro il 31 maggio 2027.',
    },
    {
      otazka: 'Quando posso aumentare il canone in base all’inflazione del 2026?',
      odpoved: 'Secondo la clausola di indicizzazione nel contratto, non appena l’Istituto statistico ceco (ČSÚ) pubblica a gennaio 2027 il tasso medio annuo di inflazione per il 2026, e dalla data stabilita dalla clausola. Senza clausola vale la procedura di legge, con una proposta all’inquilino e il tetto del 20% in tre anni.',
    },
  ],
  zdroje: [
    'legge n. 67/2013 Racc., § 7 e § 8',
    '§ 136 e § 33 della legge n. 280/2009 Racc., codice di procedura tributaria',
    'legge n. 338/1992 Racc., sull’imposta sugli immobili',
    '§ 2248 e § 2249 del codice civile',
  ],
}

export default function UzaverkaRokuPronajimatele() {
  return (
    <>
      <Perex>
        Il passaggio d’anno è il periodo più fitto per chi affitta. Nel giro di quattro mesi si
        accavallano letture dei contatori, inflazione, due imposte e il rendiconto dei servizi. Niente
        di tutto questo è complicato, basta non lasciarselo sfuggire. Ecco tutto, nell’ordine in cui
        arriva.
      </Perex>

      <Shrnuti>
        <li>31/12: letture dei contatori e riepilogo chiuso di entrate e spese del 2026.</li>
        <li>Gennaio: inflazione del 2026, comunicazione dell’aumento del canone, dichiarazione per l’imposta sugli immobili entro il 1/2.</li>
        <li>1/4 in forma cartacea, 3/5 in forma elettronica: dichiarazione dei redditi per il 2026.</li>
        <li>30/4: rendiconto dei servizi per il 2026 consegnato agli inquilini.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="terminy">Le scadenze del primo semestre 2027</H2>
      <Tabulka
        hlavicka={['Scadenza', 'Cosa', 'Chi riguarda']}
        radky={[
          ['31 dicembre 2026', 'letture dei contatori dell’acqua e del calore', 'chi rendiconta i servizi per anno solare'],
          ['metà gennaio', 'l’ČSÚ pubblica l’inflazione media del 2026', 'chi ha una clausola di indicizzazione'],
          ['1° febbraio 2027', 'dichiarazione per l’imposta sugli immobili', 'solo chi nel 2026 ha comprato, venduto o ristrutturato'],
          ['1° aprile 2027', 'dichiarazione dei redditi cartacea', 'i locatori sopra la soglia per la dichiarazione'],
          ['30 aprile 2027', 'consegnare il rendiconto dei servizi per il 2026', 'chi riscuote acconti per i servizi'],
          ['3 maggio 2027', 'dichiarazione dei redditi elettronica', 'chi la presenta tramite casella dati o portale'],
          ['31 maggio 2027', 'scadenza di pagamento dell’imposta sugli immobili', 'tutti i proprietari'],
          ['1° luglio 2027', 'dichiarazione con consulente fiscale', 'chi la presenta tramite consulente fiscale o avvocato'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Se la scadenza cade di sabato, di domenica o in un giorno festivo, slitta al primo giorno
          lavorativo successivo. Per questo quest’anno il 1° febbraio invece del 31 gennaio e il 3 maggio
          invece del 1° maggio. Per sicurezza verifica le scadenze nel calendario fiscale
          dell’Amministrazione finanziaria ceca (Finanční správa).
        </p>
      </Ramecek>

      <H2 id="prosinec">Entro il 31 dicembre</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Letture dei contatori.</strong> Se rendiconti i servizi per anno solare, leggi i
          contatori dell’acqua e del calore al 31 dicembre e fotografali con la data. Una foto ti
          risparmia la discussione su ogni metro cubo. Di più nella voce
          <OdkazHeslo slug="odecet-meridel"> lettura dei contatori</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Controlla i pagamenti dell’intero anno.</strong> Ogni mese, per ogni appartamento: il
          dovuto contro quanto è arrivato. Un arretrato di marzo ad aprile si recupera facilmente, a
          gennaio dell’anno dopo è già più difficile.
        </Polozka>
        <Polozka>
          <strong>Raccogli i giustificativi delle spese.</strong> Fatture per riparazioni, assicurazione,
          fondo di riserva, interessi del mutuo. Se deduci le spese effettive, senza giustificativo la
          spesa non c’è. Cosa si può includere lo trovi nell’articolo sulle
          <OdkazClanek slug="vydaje-z-pronajmu"> spese effettive</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Piccole riparazioni.</strong> Il tetto annuale si calcola per anno solare. Da gennaio
          per l’inquilino ripartono da zero. I limiti dal 2026 sono nell’articolo sulle
          <OdkazClanek slug="drobne-opravy"> piccole riparazioni</OdkazClanek>.
        </Polozka>
      </Seznam>

      <H2 id="leden">A gennaio</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Inflazione e aumento del canone.</strong> Se nel contratto hai una
          <OdkazHeslo slug="inflacni-dolozka"> clausola di indicizzazione all’inflazione (inflační doložka)</OdkazHeslo>,
          aspetta il tasso medio annuo di inflazione che l’Istituto statistico ceco (ČSÚ) pubblica a metà
          gennaio. Poi comunica per iscritto all’inquilino il nuovo importo e la data da cui vale,
          esattamente secondo la clausola. Senza clausola vale la procedura di legge. Analizzo entrambe le
          cose nell’articolo <OdkazClanek slug="zvyseni-najmu">sull’aumento del canone</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Imposta sugli immobili.</strong> La dichiarazione la presenti solo in caso di
          cambiamenti, per esempio se nel 2026 hai comprato un appartamento. La scadenza è il 1° febbraio
          2027. Se non è cambiato nulla, non presenti niente e paghi soltanto entro il 31 maggio. I comuni
          possono modificare il coefficiente locale, quindi l’importo può cambiare anche se non hai
          presentato nulla. Di più nell’articolo
          sull’<OdkazClanek slug="dan-z-nemovitych-veci">imposta sugli immobili</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Acconti per i servizi per il 2027.</strong> Da gennaio cambiano i prezzi dell’energia. Se
          sai che gli acconti non basteranno, adeguali subito, non dopo il rendiconto. Come calcolare e
          comunicare il nuovo acconto lo trovi nell’articolo sugli
          <OdkazClanek slug="zalohy-na-sluzby"> acconti per i servizi</OdkazClanek>.
        </Polozka>
      </Seznam>

      <H2 id="jaro">Da febbraio ad aprile</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Dichiarazione dei redditi per il 2026.</strong> Scegli tra la deduzione forfettaria del
          30% e le spese effettive, somma le entrate appartamento per appartamento e presenta la
          dichiarazione entro il 1° aprile, in forma elettronica entro il 3 maggio. La procedura è
          nell’articolo sulle <OdkazClanek slug="dane-z-pronajmu">tasse sull’affitto</OdkazClanek>, cosa
          consegnare al commercialista nell’articolo sui
          <OdkazClanek slug="podklady-pro-ucetni"> documenti per il commercialista</OdkazClanek>, e puoi fare
          i conti con il <OdkazKalkulacka slug="dan-z-pronajmu">calcolatore delle tasse sull’affitto</OdkazKalkulacka>.
        </Polozka>
        <Polozka>
          <strong>Rendiconto dei servizi entro il 30 aprile.</strong> Costi effettivi contro acconti,
          ripartiti in base ai contatori. L’inquilino ha 30 giorni per le contestazioni e il conguaglio a
          credito o a debito si regola entro quattro mesi dalla consegna. Ti aiuta il
          <OdkazKalkulacka slug="vyuctovani-sluzeb"> calcolatore del rendiconto</OdkazKalkulacka>.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Il rendiconto del condominio (SVJ) spesso ti arriva solo a marzo o ad aprile. Con gli inquilini
          non aspettare l’ultimo giorno. La scadenza del 30 aprile vale per te, anche se l’amministratore
          ti ha mandato i documenti in ritardo.
        </p>
      </Ramecek>

      <H2 id="plan">Pianifica il 2027</H2>
      <Seznam>
        <Polozka>
          <strong>Revisioni:</strong> controlla quali scadono nel 2027 e prenota il tecnico almeno due mesi
          prima. Il quadro completo è nell’articolo sulle
          <OdkazClanek slug="povinne-revize"> revisioni obbligatorie</OdkazClanek>.
        </Polozka>
        <Polozka><strong>Scadenze dei contratti a tempo determinato:</strong> per ognuno annota quando deciderai sulla proroga. Tre mesi di silenzio dopo la scadenza significano il rinnovo della locazione.</Polozka>
        <Polozka><strong>Anniversario delle polizze:</strong> l’assicurazione dell’appartamento o della responsabilità civile di solito si modifica o si disdice alla ricorrenza annuale. Cosa deve assicurare un locatore lo trovi nell’articolo sull’<OdkazClanek slug="pojisteni-pronajimaneho-bytu">assicurazione dell’appartamento in affitto</OdkazClanek>.</Polozka>
        <Polozka><strong>Cauzioni:</strong> verifica di avere registrati per ogni contratto l’importo e la data di ricezione.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio tiene per ogni appartamento il dovuto, i pagamenti, le spese, le revisioni, le
          assicurazioni e le scadenze dei contratti. A fine anno quindi non devi raccogliere nulla: il
          riepilogo dell’anno e i documenti per il commercialista li scarichi con un unico export. Per i
          contratti in scadenza e i canoni non pagati Housio ti avvisa via e-mail.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 dicembre 2026" zdroje={META.zdroje} />
    </>
  )
}
