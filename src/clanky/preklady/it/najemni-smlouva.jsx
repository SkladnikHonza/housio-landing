import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'najemni-smlouva',
  nadpis: 'Contratto di locazione in Repubblica Ceca: cosa deve contenere e cosa è vietato',
  perex: 'Elementi obbligatori, tetto per deposito cauzionale e penale contrattuale, clausole che non producono effetti e ciò che conviene aggiungere al contratto. Con una struttura che ti permette di controllarlo in dieci minuti.',
  tema: 'smlouva',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 10,
  sekce: [
    { id: 'povinne', nadpis: 'Cosa deve esserci nel contratto' },
    { id: 'navic', nadpis: 'Cosa la legge non richiede, ma tu vuoi' },
    { id: 'jistota', nadpis: 'Deposito cauzionale e penale contrattuale: un tetto comune' },
    { id: 'nesmi', nadpis: 'Clausole che non producono effetti' },
    { id: 'doba', nadpis: 'Durata determinata, indeterminata e rinnovo automatico' },
    { id: 'predani', nadpis: 'Consegna dell’appartamento e contatori' },
    { id: 'kontrola', nadpis: 'Lista di controllo prima della firma' },
  ],
  faq: [
    {
      otazka: 'Il contratto di locazione deve essere scritto?',
      odpoved: 'Sì, per la locazione di un appartamento la legge richiede la forma scritta. Se il contratto non è scritto, ma l’inquilino usa l’appartamento in buona fede da almeno tre anni, il locatore non può eccepire la nullità per difetto di forma. Nella pratica, con un accordo verbale ci rimette sempre chi non ha nulla da dimostrare.',
    },
    {
      otazka: 'Posso vietare all’inquilino di registrare la residenza nell’appartamento?',
      odpoved: 'No. La residenza (trvalý pobyt) è un dato anagrafico e il divieto nel contratto di locazione non produce effetti. La registrazione della residenza non fonda alcun diritto sull’appartamento e alla fine della locazione l’indirizzo si cambia indipendentemente da ciò che dice il contratto.',
    },
    {
      otazka: 'Posso limitare il numero di persone nell’appartamento?',
      odpoved: 'Sì, puoi concordare un numero di persone adeguato alle dimensioni dell’appartamento. Non puoi però vietare all’inquilino di accogliere presso di sé una persona vicina (osoba blízká): dell’ingresso di un nuovo membro del nucleo familiare deve informarti senza indebito ritardo.',
    },
    {
      otazka: 'E se l’inquilino firma qualcosa che la legge vieta?',
      odpoved: 'Di una clausola del genere non si tiene conto: la firma non cambia nulla. Il resto del contratto però rimane valido, quindi una frase sbagliata non fa cadere l’intero contratto.',
    },
    {
      otazka: 'Posso concordare nel contratto che le piccole riparazioni le paghi l’inquilino?',
      odpoved: 'La manutenzione ordinaria e le piccole riparazioni sono per legge a carico dell’inquilino anche senza accordo. Cosa siano piccola riparazione e manutenzione ordinaria lo definisce il regolamento governativo n. 308/2015 Racc. Dal 1° gennaio 2026 valgono nuovi limiti: una singola piccola riparazione fino a 1.500 CZK e ogni anno al massimo 150 CZK per m² di appartamento. Nel contratto rimanda al regolamento «nel testo vigente», non a un importo fisso: nei vecchi contratti con scritte mille corone è controverso se non continui a valere quell’importo.',
    },
  ],
  zdroje: ['§ 2235 e seguenti del codice civile', 'regolamento governativo n. 308/2015 Racc., nel testo del regolamento n. 493/2025 Racc.'],
}

export default function NajemniSmlouva() {
  return (
    <>
      <Perex>
        Il contratto di locazione (nájemní smlouva) di un appartamento non deve essere complicato. Deve
        però contenere alcune cose senza le quali l’accordo si dimostra a fatica, e non deve contenere
        clausole di cui la legge semplicemente non tiene conto, anche se l’inquilino le firma.
      </Perex>

      <Shrnuti>
        <li>Il contratto deve essere scritto e deve chiarire chi, cosa, per quanto e per quanto tempo.</li>
        <li>Deposito cauzionale e penale contrattuale insieme non possono superare il triplo del canone mensile.</li>
        <li>Il divieto di residenza, la rinuncia ai diritti dell’inquilino e motivi di disdetta oltre la legge sono inefficaci.</li>
        <li>La locazione a tempo determinato si rinnova automaticamente dopo tre mesi di silenzio.</li>
        <li>Il verbale di consegna non è obbligatorio, ma è l’assicurazione più economica che hai.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="povinne">Cosa deve esserci nel contratto</H2>
      <P>
        La locazione di un appartamento è disciplinata dai <Zakon>§ 2235 e seguenti del codice civile</Zakon> (legge n. 89/2012 Racc.)
        e il contratto deve essere scritto. Il minimo di cui non puoi fare a meno:
      </P>
      <Seznam>
        <Polozka>
          <strong>Le parti contraenti.</strong> Nome, data di nascita e indirizzo per entrambe le parti. Se
          il locatore è una società, ragione sociale, numero di identificazione (IČO) e sede. Se ci sono più
          comproprietari, tutti oppure chi è stato delegato.
        </Polozka>
        <Polozka>
          <strong>L’oggetto della locazione.</strong> L’identificazione esatta dell’appartamento: numero
          dell’unità, indirizzo, piano, disposizione dei locali, superficie e cosa appartiene
          all’appartamento (cantina, posto auto, box in cantina, arredi).
        </Polozka>
        <Polozka>
          <strong>Il canone.</strong> Un importo concreto, o almeno il modo in cui si determina. Canone e
          acconti per i servizi (zálohy na služby) indicali separatamente: ti serve per il rendiconto e per
          le tasse.
        </Polozka>
        <Polozka>
          <strong>Servizi e acconti.</strong> Quali servizi fornisci, quali sono gli acconti e come se ne
          farà il rendiconto. Ciò che non è nel contratto non potrai addebitarlo all’inquilino in seguito.
        </Polozka>
        <Polozka>
          <strong>La durata della locazione.</strong> A tempo determinato con una data concreta, oppure a
          tempo indeterminato. Se nel contratto manca, la locazione vale a tempo indeterminato.
        </Polozka>
        <Polozka>
          <strong>Scadenza e modalità di pagamento.</strong> Entro quale giorno, su quale conto e con quale
          simbolo variabile (variabilní symbol). Senza simbolo variabile, con più appartamenti è difficile
          abbinare chi ha pagato cosa.
        </Polozka>
      </Seznam>

      <H2 id="navic">Cosa la legge non richiede, ma tu vuoi</H2>
      <Tabulka
        hlavicka={['Clausola', 'Perché conviene']}
        radky={[
          ['Numero di persone nell’appartamento', 'Determina gli acconti per acqua e rifiuti e ti dà il quadro di chi abita nell’appartamento'],
          ['Letture dei contatori alla consegna', 'Senza di esse il primo rendiconto si fa a occhio'],
          ['Regole per gli animali domestici', 'Vietare di tenere un animale non si può, ma puoi concordare condizioni e pulizia'],
          ['Consenso alla sublocazione', 'Senza di esso l’inquilino può sublocare una parte dell’appartamento anche a tua insaputa, se ci abita lui stesso'],
          ['Contatto per le emergenze', 'Evita danni quando la colonna montante scoppia la domenica sera'],
          ['Rimando alla scheda di registrazione', 'Permette di cambiare gli acconti senza un’integrazione al contratto'],
        ]}
      />
      <P>
        L’ultima riga è più importante di quanto sembri. Senza la frase secondo cui l’importo degli acconti
        è stabilito dalla scheda di registrazione (evidenční list), ogni modifica degli acconti devi farla
        con un’integrazione al contratto. I dettagli li spiego
        nell’articolo <OdkazClanek slug="evidencni-list">sulla scheda di registrazione</OdkazClanek>.
      </P>

      <H2 id="jistota">Deposito cauzionale e penale contrattuale: un tetto comune</H2>
      <P>
        Il deposito cauzionale (jistota, nel linguaggio comune kauce) la legge lo permette, ma ne limita
        l’importo. Secondo il <Zakon>§ 2254</Zakon> il deposito, <em>insieme alla penale contrattuale</em>,
        può arrivare al massimo al triplo del canone mensile. La possibilità di concordare una penale
        contrattuale è tornata nella legge con la riforma in vigore dal 1° luglio 2020, proprio con questo
        tetto comune.
      </P>
      <Ramecek druh="priklad">
        <p>
          Canone di 20.000 CZK. Deposito cauzionale e penale contrattuale insieme non possono superare
          <strong> 60.000 CZK</strong>. Se prendi un deposito di 50.000 CZK, per le penali contrattuali
          resta uno spazio di 10.000 CZK.
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>Con il deposito copri i debiti per canone e servizi e i danni oltre la normale usura.</Polozka>
        <Polozka>Alla fine della locazione lo restituisci, ridotto di ciò che l’inquilino ti deve legittimamente.</Polozka>
        <Polozka>L’inquilino ha per legge diritto agli interessi sul deposito dal momento in cui l’ha versato, anche se il contratto non ne parla.</Polozka>
      </Seznam>
      <P>
        Di più su cosa puoi trattenere e quando devi restituirlo lo trovi
        nell’articolo <OdkazClanek slug="jistota-kauce">sul deposito cauzionale</OdkazClanek>.
      </P>

      <H2 id="nesmi">Clausole che non producono effetti</H2>
      <P>
        L’inquilino non può rinunciare in anticipo ai diritti che gli dà la legge. Una clausola del genere
        è inefficace indipendentemente dalla firma. Nella pratica si tratta più spesso di queste:
      </P>
      <Seznam>
        <Polozka><strong>Divieto di registrare la residenza nell’appartamento.</strong></Polozka>
        <Polozka><strong>Divieto di accogliere nel nucleo familiare una persona vicina.</strong> Un numero di persone adeguato lo puoi concordare, il divieto per le persone vicine no.</Polozka>
        <Polozka><strong>Rinuncia al rimborso delle spese</strong> sostenute dall’inquilino per riparazioni necessarie che non hai fatto nemmeno dopo un sollecito.</Polozka>
        <Polozka><strong>Motivi di disdetta oltre quelli previsti dalla legge</strong> o un periodo di preavviso più breve di quanto la legge consenta.</Polozka>
        <Polozka><strong>Penali contrattuali oltre il tetto comune</strong> con il deposito cauzionale.</Polozka>
        <Polozka><strong>Obbligo dell’inquilino di pagare tutte le riparazioni</strong>, comprese quelle che per legge spettano al locatore.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Una clausola inefficace non fa cadere l’intero contratto: il resto continua a valere. Il problema
          nasce solo nel momento in cui su quella clausola fai affidamento. Tipicamente quando disdici la
          locazione per un motivo che è sì nel contratto, ma che la legge non conosce.
        </p>
      </Ramecek>

      <H2 id="doba">Durata determinata, indeterminata e rinnovo automatico</H2>
      <H3>Locazione a tempo determinato</H3>
      <P>
        Termina alla scadenza. Attenzione al rinnovo automatico: se l’inquilino continua a usare
        l’appartamento per almeno tre mesi dopo il giorno in cui la locazione doveva terminare e tu non lo
        inviti per iscritto a lasciarlo, la locazione si rinnova per la stessa durata, ma al massimo per
        due anni.
      </P>
      <H3>Locazione a tempo indeterminato</H3>
      <P>
        L’inquilino può dare disdetta senza indicare un motivo con un preavviso di tre mesi. Tu hai bisogno
        di un motivo previsto dalla legge e la disdetta deve contenere l’informazione sul diritto di
        proporre opposizione in tribunale, altrimenti è nulla. Tutta la procedura la spiego
        nell’articolo <OdkazClanek slug="vypoved-z-najmu">sulla disdetta della locazione</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Il contratto a tempo determinato non è una protezione contro un cattivo inquilino: durante il
          periodo concordato non puoi nemmeno disdirlo così, senza motivo. L’unico vantaggio è che prima o
          poi finisce da solo.
        </p>
      </Ramecek>

      <H2 id="predani">Consegna dell’appartamento e contatori</H2>
      <P>
        Il verbale di consegna (předávací protokol) non è un obbligo di legge, ma è l’assicurazione più
        economica che hai. Annota la data, le letture di tutti i contatori, il numero di chiavi consegnate,
        lo stato degli arredi e allega le foto. Senza di esso dopo un anno è difficile dimostrare che il
        graffio sulla porta non c’era. La guida dettagliata è
        nell’articolo <OdkazClanek slug="predavaci-protokol">sul verbale di consegna</OdkazClanek>.
      </P>

      <H2 id="kontrola">Lista di controllo prima della firma</H2>
      <Seznam>
        <Polozka>Nome, data di nascita e indirizzo sono corretti per entrambe le parti?</Polozka>
        <Polozka>L’appartamento è descritto in modo da non poter essere confuso con un altro?</Polozka>
        <Polozka>Il canone è separato dagli acconti per i servizi?</Polozka>
        <Polozka>Per gli acconti è scritto quali servizi coprono?</Polozka>
        <Polozka>È chiaro da quando a quando dura la locazione?</Polozka>
        <Polozka>Deposito cauzionale e penale contrattuale non superano il triplo del canone?</Polozka>
        <Polozka>Il contratto rimanda alla scheda di registrazione e alle piccole riparazioni?</Polozka>
        <Polozka>Il contratto ha in allegato il verbale di consegna con le letture dei contatori?</Polozka>
        <Polozka>L’hanno firmato tutti i comproprietari e tutti gli inquilini?</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          In Housio registri i contratti presso il singolo immobile e il singolo inquilino: data della
          firma, validità, deposito cauzionale e ripartizione tra canone e acconti. La bacheca ti avvisa in
          anticipo dei contratti in scadenza, così la locazione a tempo determinato non passa al rinnovo
          automatico solo perché ce ne si è dimenticati. Il file del contratto lo carichi nello stesso
          posto, così non devi cercarlo nelle e-mail.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 dicembre 2026" zdroje={META.zdroje} />
    </>
  )
}
