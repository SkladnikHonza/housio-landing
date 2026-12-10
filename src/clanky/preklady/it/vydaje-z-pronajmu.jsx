import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vydaje-z-pronajmu',
  nadpis: 'Spese effettive della locazione in Repubblica Ceca: cosa dedurre e quali documenti tenere',
  perex: 'Quando le spese effettive battono il forfait del 30 %, cosa esattamente puoi dedurre dal canone, come funzionano il fondo riparazioni e le migliorie tecniche, per quanto tempo conservare i documenti e cosa fare se hai più appartamenti o li possedete in due.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'kdy', nadpis: 'Quando conviene applicare le spese effettive' },
    { id: 'seznam', nadpis: 'Cosa puoi dedurre' },
    { id: 'fond-oprav', nadpis: 'Fondo riparazioni: spesa già al momento del pagamento' },
    { id: 'oprava', nadpis: 'Riparazione o miglioria tecnica' },
    { id: 'doklady', nadpis: 'Registrazioni e per quanto tempo conservare i documenti' },
    { id: 'vice-bytu', nadpis: 'Più appartamenti, coniugi e comproprietari' },
  ],
  faq: [
    {
      otazka: 'Posso applicare il forfait per un appartamento e le spese effettive per un altro?',
      odpoved: 'No. I redditi da locazione ai sensi del § 9 formano un’unica base imponibile parziale e il modo di applicare le spese lo scegli per tutti gli immobili affittati insieme. Puoi cambiarlo per l’anno successivo, ma non retroattivamente in una dichiarazione già presentata.',
    },
    {
      otazka: 'Il contributo al fondo riparazioni è una spesa deducibile?',
      odpoved: 'Sì. Secondo l’istruzione GFŘ D-59 i pagamenti del proprietario di un’unità per le spese di gestione, cioè al fondo riparazioni e sul conto del condominio, per chi non tiene la contabilità sono una spesa deducibile al momento del pagamento. La parte usata per una miglioria tecnica però si deduce solo tramite gli ammortamenti.',
    },
    {
      otazka: 'Dove passa il confine tra riparazione e miglioria tecnica?',
      odpoved: 'La riparazione riporta la cosa allo stato originario. La miglioria tecnica è una sopraelevazione, un ampliamento, una modifica edilizia, una ristrutturazione o un ammodernamento. Se le spese per essa su un singolo bene superano complessivamente 80.000 CZK, non vanno subito tra le spese, ma aumentano il prezzo di acquisto e si ammortizzano.',
    },
    {
      otazka: 'Per quanto tempo devo conservare le ricevute delle riparazioni?',
      odpoved: 'Almeno fino alla fine del termine per l’accertamento dell’imposta per quell’anno. Questo termine è di tre anni dalla scadenza del termine per presentare la dichiarazione e in certe circostanze si prolunga, al massimo fino a dieci anni. I documenti relativi all’acquisto dell’appartamento e alle migliorie tecniche conservali per tutta la durata dell’ammortamento.',
    },
    {
      otazka: 'Affittiamo un appartamento con mia moglie in comunione dei beni. Chi presenta la dichiarazione?',
      odpoved: 'I redditi da locazione dei beni in comunione tra coniugi, secondo il § 9 comma 2 della legge sulle imposte sui redditi, si tassano solo in capo a uno dei coniugi. Questi dichiara tutto il reddito e tutte le spese. Chi di voi sarà lo decidete voi, e l’altro coniuge allora la locazione non la dichiara.',
    },
  ],
  zdroje: [
    '§ 9, § 12, § 26 comma 8 e § 33 della legge n. 586/1992 Racc., sulle imposte sui redditi',
    'istruzione GFŘ D-59, parte relativa al § 9 comma 3',
    '§ 97 comma 5 e § 148 del codice di procedura tributaria (legge n. 280/2009 Racc.)',
  ],
}

export default function VydajeZPronajmu() {
  return (
    <>
      <Perex>
        Il forfait è comodo: deduci il 30 % e non documenti nulla. Ma chi ha un mutuo, ammortizza
        l’appartamento o quest’anno ha cambiato la caldaia, con il forfait paga inutilmente più tasse.
        Questo articolo approfondisce solo le spese. Le basi, cioè quando presentare la dichiarazione e
        come funziona il § 9, le trovi nell’articolo
        sulle <OdkazClanek slug="dane-z-pronajmu">imposte sulla locazione</OdkazClanek>.
      </Perex>

      <Shrnuti>
        <li>Le spese effettive (skutečné výdaje) convengono non appena superano il 30 % delle entrate. Con mutuo e ammortamenti succede quasi sempre.</li>
        <li>Il contributo al fondo riparazioni è una spesa nell’anno in cui lo paghi. Fa eccezione la parte destinata a una miglioria tecnica.</li>
        <li>I lavori oltre 80.000 CZK che valorizzano l’appartamento non si deducono subito, ma si ammortizzano.</li>
        <li>Conserva i documenti almeno tre anni dopo il termine per la dichiarazione. Quelli per gli ammortamenti per tutta la loro durata.</li>
        <li>Forfait e spese effettive non si possono combinare tra appartamenti diversi. Scegli una volta per tutti.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Quando conviene applicare le spese effettive</H2>
      <P>
        Secondo il <Zakon>§ 9 comma 4 della legge sulle imposte sui redditi</Zakon> al posto delle spese
        documentate puoi dedurre il 30 % dei redditi da locazione, al massimo 600.000 CZK all’anno. La
        regola è quindi semplice: se le tue spese effettive dell’anno superano il 30 % del canone, conviene
        applicarle.
      </P>
      <P>
        Il forfait ha due punti deboli di cui si parla poco:
      </P>
      <Seznam>
        <Polozka>
          <strong>Copre davvero tutto.</strong> Secondo il <Zakon>§ 9 comma 5 della legge sulle imposte sui redditi</Zakon> vi
          sono comprese tutte le spese legate alla locazione. Al forfait non puoi aggiungere né gli
          interessi né una grande riparazione.
        </Polozka>
        <Polozka>
          <strong>Gli ammortamenti negli anni a forfait vanno persi.</strong> Secondo
          il <Zakon>§ 26 comma 8 della legge sulle imposte sui redditi</Zakon> nell’anno con il forfait li
          tieni solo a fini di registrazione. Quell’anno di ammortamento lo perdi e l’ammortamento non si
          allunga di conseguenza.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          <strong>Bilocale con prezzo di acquisto di 2.000.000 CZK senza quota del terreno, canone di 15.000 CZK al mese, cioè 180.000 CZK all’anno.</strong>
        </p>
        <p>
          <strong>Forfait:</strong> spese 54.000 CZK, base imponibile 126.000 CZK, imposta 15 % = 18.900 CZK.
        </p>
        <p>
          <strong>Spese effettive:</strong> ammortamento (lineare, 3,4 % dal secondo anno in poi) 68.000 + interessi del mutuo 40.000 + fondo riparazioni
          18.000 + riparazioni 6.000 + assicurazione 3.000 + imposta sugli immobili 1.200 = 136.200 CZK.
          Base imponibile 43.800 CZK, imposta 15 % = 6.570 CZK.
        </p>
        <p>
          La differenza è di oltre 12.000 CZK in un solo anno. Senza mutuo e senza ammortamento però le
          spese effettive sarebbero solo 28.200 CZK e il forfait vincerebbe nettamente.
        </p>
      </Ramecek>
      <P>
        I tuoi numeri puoi verificarli nel <OdkazKalkulacka slug="dan-z-pronajmu">calcolatore dell’imposta
        sulla locazione</OdkazKalkulacka> e l’ammortamento calcolarlo nel <OdkazKalkulacka slug="odpisy-nemovitosti">calcolatore
        degli ammortamenti</OdkazKalkulacka>. Attenzione: il metodo scelto non si può più cambiare
        retroattivamente in una dichiarazione già presentata.
      </P>

      <H2 id="seznam">Cosa puoi dedurre</H2>
      <P>
        In generale è spesa ciò che hai sostenuto per ottenere, garantire e mantenere i redditi da
        locazione. Per un appartamento normale si tratta soprattutto di questo:
      </P>
      <Tabulka
        hlavicka={['Spesa', 'A cosa fare attenzione']}
        radky={[
          ['Interessi del mutuo o del finanziamento per l’appartamento affittato', 'Solo gli interessi, non la quota capitale. L’attestazione te la manda la banca ogni anno.'],
          ['Ammortamenti dell’appartamento', 'Quinto gruppo di ammortamento, 30 anni. Il terreno non si ammortizza.'],
          ['Contributi al fondo riparazioni e per la gestione del palazzo', 'Spesa al momento del pagamento, tranne la parte per le migliorie tecniche. Di più sotto.'],
          ['Riparazioni e manutenzione che paghi tu', 'Non le piccole riparazioni che paga l’inquilino.'],
          ['Assicurazione dell’appartamento e della responsabilità civile', 'Solo l’assicurazione relativa all’appartamento affittato.'],
          ['Imposta sugli immobili', 'Per l’appartamento affittato, nell’anno del pagamento.'],
          ['Compenso dell’amministratore, provvigione dell’agenzia, annunci', 'Se riguardano la locazione, non la vendita dell’appartamento.'],
          ['Spese del conto per la locazione, viaggi all’appartamento, spese postali', 'Devi saper dimostrare il collegamento con la locazione.'],
        ]}
      />
      <H3>Cosa non è una spesa</H3>
      <Seznam>
        <Polozka>
          <strong>I servizi riaddebitati all’inquilino.</strong> Se incassi acconti per acqua,
          riscaldamento o pulizie e li rendiconti in base ai costi effettivi, secondo l’istruzione GFŘ
          D-59 non sono né un tuo reddito né una tua spesa. Non metterli quindi tra le spese, anche se il
          condominio li addebita a te.
        </Polozka>
        <Polozka>
          <strong>Le quote capitale.</strong> I soldi per l’acquisto dell’appartamento entrano nelle spese
          tramite gli ammortamenti.
        </Polozka>
        <Polozka>
          <strong>Arredi e lavori per uso personale.</strong> Se nell’appartamento abiti tu per una parte
          dell’anno, le spese si riducono in proporzione.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Gli interessi del mutuo non puoi dedurli due volte. La deduzione degli interessi dalla base
          imponibile ai sensi del{' '}
          <Zakon>§ 15 della legge sulle imposte sui redditi</Zakon> è pensata per l’abitazione propria e,
          se usi l’appartamento per la locazione, per legge si può applicare solo in proporzione. Gli
          interessi per il periodo di locazione rientrano nelle spese della locazione, e solo con le spese
          effettive. Con il forfait non ne ricavi nulla.
        </p>
      </Ramecek>

      <H2 id="fond-oprav">Fondo riparazioni: spesa già al momento del pagamento</H2>
      <P>
        Intorno al <OdkazHeslo slug="fond-oprav">fondo riparazioni</OdkazHeslo> (fond oprav) girano ancora
        oggi molti consigli contraddittori. In passato si sosteneva davvero che la spesa fosse solo la
        riparazione pagata dal condominio con il fondo. Oggi vale l’istruzione della Direzione generale
        delle finanze (Generální finanční ředitelství) <strong>GFŘ D-59</strong>, in particolare la parte
        relativa al <Zakon>§ 9 comma 3</Zakon>:
      </P>
      <Seznam>
        <Polozka>
          I pagamenti del proprietario di un’unità per le spese di gestione, cioè al fondo riparazioni e
          sul conto del condominio, per il contribuente senza contabilità sono <strong>una spesa
          deducibile al momento del pagamento</strong>. Il fondo riparazioni pagato nel 2026 va nella
          dichiarazione per il 2026.
        </Polozka>
        <Polozka>
          Se i pagamenti o una loro parte sono destinati a una <strong>miglioria tecnica</strong> delle
          parti comuni, per esempio un cappotto termico o un nuovo ascensore, diventano spesa solo dopo il
          suo completamento, e tramite gli ammortamenti.
        </Polozka>
        <Polozka>
          Se i soldi che hai già dedotto come spesa di gestione vengono alla fine usati per una miglioria
          tecnica, riduci le spese nell’anno in cui la miglioria è stata completata. Della tua quota
          aumenta il prezzo di acquisto dell’appartamento.
        </Polozka>
      </Seznam>
      <P>
        In pratica significa seguire ciò che approva il condominio. Se l’assemblea vota un cappotto
        termico finanziato dal fondo, è il segnale che il punto sulla riduzione delle spese ti riguarda.
        L’amministratore di solito ti dice quale quota dell’intervento spetta alla tua unità.
      </P>
      <Ramecek druh="pozor">
        <p>
          La richiesta di pagamento del condominio mescola due cose diverse: i contributi per la gestione
          del palazzo, che sono un tuo costo da proprietario, e gli acconti per i servizi, che riaddebiti
          all’inquilino. Tra le spese va solo la prima parte. Perché il fondo riparazioni non va negli
          acconti dell’inquilino lo spiego nell’articolo su <OdkazClanek slug="co-nelze-uctovat-najemnikovi">cosa
          il locatore non può addebitare all’inquilino</OdkazClanek>.
        </p>
      </Ramecek>

      <H2 id="oprava">Riparazione o miglioria tecnica</H2>
      <P>
        Questo è il punto in cui nelle dichiarazioni si sbaglia più spesso. La riparazione la deduci per
        intero nell’anno in cui l’hai pagata. La <OdkazHeslo slug="technicke-zhodnoceni">miglioria tecnica</OdkazHeslo> (technické
        zhodnocení) si diluisce negli ammortamenti per decenni.
      </P>
      <Tabulka
        hlavicka={['', 'Riparazione', 'Miglioria tecnica']}
        radky={[
          ['Cosa succede', 'Si elimina usura o danno, la cosa torna allo stato originario.', 'Sopraelevazione, ampliamento, modifica edilizia, ristrutturazione o ammodernamento.'],
          ['Esempio', 'Sostituzione di un lavandino crepato con uno simile, nuovo intonaco, riparazione della copertura del tetto.', 'Rifacimento del bagno con cambio di disposizione, nuovi impianti, cappotto termico, climatizzazione.'],
          ['Fiscalmente', 'Spesa nell’anno del pagamento.', 'Oltre 80.000 CZK aumenta il prezzo di acquisto e si ammortizza.'],
        ]}
      />
      <P>
        Il <Zakon>§ 33 della legge sulle imposte sui redditi</Zakon> definisce la <strong>ristrutturazione</strong> come
        un intervento che modifica la destinazione o i parametri tecnici del bene e
        l’<strong>ammodernamento</strong> come un ampliamento della dotazione o dell’utilizzabilità. La
        soglia di 80.000 CZK si calcola complessivamente per il singolo bene, cioè per l’appartamento. Se
        le spese per la miglioria non superano 80.000 CZK, puoi scegliere: dedurle subito come spesa,
        oppure aggiungerle al prezzo di acquisto e ammortizzarle.
      </P>
      <Ramecek druh="priklad">
        <p>
          Tra un inquilino e l’altro sostituisci in bagno la vasca con una delle stesse dimensioni, metti
          nuove piastrelle al posto di quelle crepate e imbianchi. In totale 70.000 CZK. È una riparazione
          e la deduci quest’anno per intero.
        </p>
        <p>
          Se sostituissi la vasca con un box doccia, spostassi il lavandino e facessi nuovi impianti per
          150.000 CZK, cambierebbero i parametri tecnici e si tratterebbe di una miglioria tecnica. Tra le
          spese entrerebbe solo tramite gli ammortamenti, distribuiti sul resto del periodo di
          ammortamento dell’appartamento.
        </p>
      </Ramecek>
      <P>
        Nei lavori edilizi il confine è spesso controverso. Le fatture miste fattele quindi dettagliare
        per voce, così da poter separare cosa è riparazione e cosa miglioria. Per un intervento grande
        puoi chiedere all’ufficio delle imposte una <strong>valutazione vincolante</strong> (závazné
        posouzení) ai sensi del <Zakon>§ 33a della legge sulle imposte sui redditi</Zakon> sul fatto che si
        tratti di miglioria tecnica. Avrai così la certezza prima di inviare la dichiarazione.
      </P>

      <H2 id="doklady">Registrazioni e per quanto tempo conservare i documenti</H2>
      <P>
        Chi applica le spese effettive deve tenere, secondo il <Zakon>§ 9 comma 6 della legge sulle imposte sui redditi</Zakon>:
      </P>
      <Seznam>
        <Polozka>registrazioni delle entrate e delle spese in ordine cronologico,</Polozka>
        <Polozka>un registro dei beni che ammortizza,</Polozka>
        <Polozka>un registro della costituzione e dell’uso della riserva per riparazioni, se la costituisce,</Polozka>
        <Polozka>nell’anno in cui la locazione termina, un registro dei crediti e dei debiti.</Polozka>
      </Seznam>
      <P>
        Non deve essere nulla di complicato, basta una tabella chiara. Per ogni spesa però ti serve un
        documento da cui si veda cosa, quando, quanto e per quale appartamento.
      </P>
      <H3>Per quanto tempo conservare i documenti</H3>
      <P>
        Secondo il <Zakon>§ 97 comma 5 del codice di procedura tributaria</Zakon> registrazioni e documenti
        si conservano fino alla scadenza del termine per l’accertamento dell’imposta. Questo termine,
        secondo il <Zakon>§ 148 del codice di procedura tributaria</Zakon>, è di tre anni e inizia a
        decorrere dal giorno in cui è scaduto il termine per presentare la dichiarazione. In certe
        circostanze, per esempio dopo una dichiarazione integrativa o durante una verifica fiscale, si
        prolunga, ma al massimo fino a dieci anni.
      </P>
      <Tabulka
        hlavicka={['Documento', 'Per quanti anni conservarlo']}
        radky={[
          ['Fatture per riparazioni, assicurazione, imposta sugli immobili, fondo riparazioni', 'Almeno 3 anni dopo il termine per presentare la dichiarazione, meglio di più.'],
          ['Attestazione della banca sugli interessi', 'Come le altre spese di quell’anno.'],
          ['Contratto di acquisto, documenti sul prezzo di acquisto e sulle migliorie tecniche', 'Per tutta la durata dell’ammortamento e poi ancora fino alla fine del termine per l’ultimo anno di ammortamento.'],
          ['Contratti di locazione, estratti conto con i canoni', 'Almeno 3 anni dopo il termine per presentare la dichiarazione.'],
        ]}
      />
      <P>
        Per gli ammortamenti si tratta in pratica di decenni, perché l’appartamento si ammortizza in 30
        anni e il prezzo di acquisto devi poterlo dimostrare in qualsiasi momento in quel periodo. Le
        copie elettroniche bastano, se sono leggibili e complete.
      </P>

      <H2 id="vice-bytu">Più appartamenti, coniugi e comproprietari</H2>
      <H3>Più appartamenti</H3>
      <P>
        Tutti i redditi da locazione ai sensi del § 9 formano un’unica base imponibile parziale. Per questo
        <strong> non si può applicare il forfait a un appartamento e le spese effettive a un altro</strong>.
        Scegli una volta per tutto. Se un appartamento ha il mutuo e l’altro è estinto, decide la somma.
        Le spese però registrale per appartamento. Quando ne venderai uno o valuterai se conviene, ti
        servirà.
      </P>
      <H3>Coniugi in comunione dei beni</H3>
      <P>
        Se l’appartamento appartiene alla comunione dei beni tra coniugi, i redditi da locazione, secondo
        il{' '}
        <Zakon>§ 9 comma 2 della legge sulle imposte sui redditi</Zakon>, si tassano <strong>solo in capo a uno dei coniugi</strong>.
        Questi dichiara tutto il reddito e tutte le spese. La locazione tra i coniugi non si divide a metà.
      </P>
      <H3>Comproprietà per quote</H3>
      <P>
        Se possiedi l’appartamento per esempio con un fratello o con un partner non sposato, ognuno tassa
        la propria parte. Secondo il <Zakon>§ 12 comma 2 della legge sulle imposte sui redditi</Zakon> vale:
        se non dividete entrate e spese secondo le quote di comproprietà, potete applicare le spese solo
        nell’importo documentato, quindi non a forfait. La cosa più semplice è dividere tutto secondo le
        quote risultanti dalla visura catastale (list vlastnictví).
      </P>
      <Ramecek druh="priklad">
        <p>
          Due fratelli possiedono un appartamento a metà. Canone 200.000 CZK all’anno, spese effettive
          90.000 CZK. Ognuno dichiara 100.000 CZK di entrate e 45.000 CZK di spese. Se si accordassero
          perché il maggiore prenda il 60 % del canone, ma continuassero a dividere le spese a metà,
          perderebbero la possibilità del forfait.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          In Housio registri le spese per il singolo appartamento con fattura e categoria e a fine anno le
          scarichi in Excel insieme ai pagamenti ricevuti. È utile come base per la dichiarazione o per il
          commercialista, soprattutto se hai più appartamenti.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 dicembre 2026" zdroje={META.zdroje} />
    </>
  )
}
