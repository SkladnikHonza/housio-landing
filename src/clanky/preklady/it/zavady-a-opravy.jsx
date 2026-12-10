import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zavady-a-opravy',
  nadpis: 'L’inquilino segnala un guasto: cosa devi riparare, entro quando e cosa paga lui',
  perex: 'Il boiler perde, il riscaldamento non va, si è crepata una piastrella. Chi organizza la riparazione, chi la paga e quanto in fretta devi agire. Cosa dice il codice civile ceco sull’obbligo di manutenzione, sulla riduzione del canone, sui guasti urgenti e sull’accesso all’appartamento, e come documentare tutto.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kdo', nadpis: 'Chi ripara cosa' },
    { id: 'oznameni', nadpis: 'Come e quando l’inquilino deve segnalare il guasto' },
    { id: 'lhuta', nadpis: 'Entro quando devi riparare' },
    { id: 'nekonas', nadpis: 'Se non ripari: riparazione da parte dell’inquilino e riduzione' },
    { id: 'havarie', nadpis: 'Guasti urgenti e accesso all’appartamento' },
    { id: 'zavinil', nadpis: 'Se il guasto l’ha causato l’inquilino' },
    { id: 'dokumentace', nadpis: 'Comunicazione e documentazione' },
  ],
  faq: [
    {
      otazka: 'Entro quando il locatore deve riparare un guasto nell’appartamento?',
      odpoved: 'La legge non fissa un termine preciso. Il locatore elimina il difetto «in un tempo adeguato» dopo che l’inquilino glielo ha comunicato. Cosa sia adeguato dipende dal guasto: un riscaldamento fuori uso a gennaio è diverso da una piastrella crepata sul balcone.',
    },
    {
      otazka: 'L’inquilino può riparare il guasto da solo e mandarmi la fattura?',
      odpoved: 'Sì, se dopo la segnalazione il locatore non ha eliminato il difetto senza indebito ritardo e a regola d’arte. Allora può eliminarlo da solo e chiedere il rimborso delle spese giustificate o una riduzione del canone. Non vale per i difetti non sostanziali e per quelli che l’inquilino non ha segnalato in tempo.',
    },
    {
      otazka: 'L’inquilino può trattenere la riparazione dal canone?',
      odpoved: 'Può compensare il suo credito con il canone, al massimo fino all’importo di un mese di canone. Deve far valere il credito entro sei mesi da quando ha scoperto o poteva scoprire il difetto, altrimenti, su eccezione del locatore, il giudice non glielo riconosce.',
    },
    {
      otazka: 'In caso di guasto urgente posso entrare nell’appartamento senza l’inquilino?',
      odpoved: 'La legge dice che il preavviso non è richiesto quando è necessario evitare un danno o c’è pericolo nel ritardo. Anche così cerca di raggiungere l’inquilino ed entra nell’appartamento possibilmente con un testimone. In caso di guasto grave chiama i vigili del fuoco.',
    },
    {
      otazka: 'Chi paga una riparazione causata dall’inquilino?',
      odpoved: 'L’inquilino. Il danno di cui è responsabile deve eliminarlo lui. Se non lo fa, lo elimina il locatore a spese dell’inquilino. L’importo non pagato il locatore può trattenerlo dal deposito cauzionale alla fine della locazione.',
    },
  ],
  zdroje: [
    '§ 2208, § 2210, § 2219, § 2235, § 2257, §§ da 2264 a 2267 e § 2269 del codice civile (legge n. 89/2012 Racc.)',
    'regolamento governativo n. 308/2015 Racc., come modificato dal regolamento n. 493/2025 Racc.',
  ],
}

export default function ZavadyAOpravy() {
  return (
    <>
      <Perex>
        Telefonata il sabato sera: «Ci perde il boiler.» Oppure un’e-mail il lunedì: «Non funziona la
        presa in cucina.» I guasti fanno parte dell’affitto e non si possono evitare. Si può però sapere
        in anticipo cosa spetta a te e cosa all’inquilino, quanto in fretta devi agire e cosa succede se
        non lo fai.
      </Perex>

      <Shrnuti>
        <li>L’appartamento e il palazzo li mantieni tu in condizioni idonee all’uso. L’inquilino paga solo la manutenzione ordinaria e le piccole riparazioni.</li>
        <li>L’inquilino deve segnalare il guasto: quello urgente subito, gli altri senza indebito ritardo.</li>
        <li>Devi riparare in un tempo adeguato. Se non lo fai, l’inquilino può riparare da solo a spese tue o chiedere una riduzione.</li>
        <li>Ciò che l’inquilino ha rotto lo ripara lui, oppure lo ripari tu a sue spese.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Chi ripara cosa</H2>
      <P>
        La regola è nel <Zakon>§ 2257</Zakon> del codice civile. Durante la locazione il locatore mantiene
        l’appartamento e il palazzo in condizioni idonee all’uso. L’inquilino esegue e paga <strong>solo</strong> la
        manutenzione ordinaria e le piccole riparazioni legate all’uso dell’appartamento. Tutto il resto
        spetta a te.
      </P>
      <Tabulka
        hlavicka={['Chi', 'Cosa', 'Esempi']}
        radky={[
          ['Inquilino', 'manutenzione ordinaria', 'imbiancatura, pulizia degli scarichi, cambio della batteria del rilevatore di fumo, pulizia della cappa'],
          ['Inquilino', 'piccole riparazioni secondo l’elenco del regolamento', 'maniglie, serrature, interruttori, prese, sifoni, rubinetti e docce'],
          ['Inquilino', 'altre riparazioni fino a 1.500 CZK', 'riparazione della lavastoviglie o della lavatrice, se costa entro il limite'],
          ['Tu', 'tutto ciò che va oltre', 'sostituzione del boiler, riparazione degli impianti, termosifoni, finestre, riparazioni oltre 1.500 CZK'],
          ['Tu', 'piccole riparazioni oltre il tetto annuo', 'ciò che supera 150 CZK per m² di superficie all’anno'],
        ]}
      />
      <P>
        I limiti valgono dal 1° gennaio 2026 secondo il regolamento governativo n. 308/2015 Racc. come
        modificato dal n. 493/2025 Racc. Cosa sia esattamente una piccola riparazione (drobná oprava),
        come si calcola il tetto annuo e perché i termosifoni non vanno mai a carico dell’inquilino lo
        spieghiamo nell’articolo sulle <OdkazClanek slug="drobne-opravy">piccole riparazioni</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Con il contratto non puoi scaricare di più sull’inquilino. Le clausole che limitano i diritti
          del conduttore di un appartamento non si considerano (<Zakon>§ 2235 comma 1</Zakon>). La frase
          «il conduttore paga tutte le riparazioni» quindi non vale e le riparazioni oltre il quadro
          legale continui a pagarle tu.
        </p>
      </Ramecek>

      <H2 id="oznameni">Come e quando l’inquilino deve segnalare il guasto</H2>
      <P>
        L’obbligo di segnalare i guasti l’inquilino ce l’ha per legge (<Zakon>§ 2264 comma 1</Zakon>):
      </P>
      <Seznam>
        <Polozka>
          un danno o un difetto da eliminare senza ritardo lo comunica <strong>subito</strong>.
          Tipicamente perde acqua, c’è una fuga di gas, l’impianto elettrico fa scintille,
        </Polozka>
        <Polozka>
          un altro difetto che impedisce il normale uso abitativo lo comunica <strong>senza indebito
          ritardo</strong>.
        </Polozka>
      </Seznam>
      <P>
        Con un difetto urgente l’inquilino deve inoltre fare ciò che ci si può ragionevolmente aspettare
        da lui per evitare altri danni: chiudere l’acqua, abbassare l’interruttore. Le spese sostenute in
        modo opportuno gliele rimborsi, a meno che il guasto non l’abbia causato lui stesso
        (<Zakon>§ 2264 comma 2</Zakon>).
      </P>
      <P>
        Una segnalazione tardiva ha conseguenze per l’inquilino. Chi non comunica il difetto senza
        indebito ritardo dopo che, con la dovuta diligenza, poteva scoprirlo, non ha diritto al rimborso
        delle spese. E se poi lo ripara da solo, non ha diritto nemmeno alla riduzione del canone
        (<Zakon>§ 2265 comma 3</Zakon>).
      </P>
      <P>
        La legge non prescrive in che forma segnalare il difetto. Scrivi quindi nel contratto dove e
        come: e-mail con foto per i guasti normali, telefono per quelli urgenti. Così in seguito potrai
        dimostrare quando hai saputo del guasto.
      </P>

      <H2 id="lhuta">Entro quando devi riparare</H2>
      <P>
        Il locatore elimina il danno o il difetto «in un tempo adeguato» dopo che l’inquilino glielo ha
        comunicato (<Zakon>§ 2265 comma 1</Zakon>). Un termine fisso in giorni la legge non lo dà.
        L’adeguatezza si valuta in base a quanto il guasto limita l’abitare e a quanto rapidamente si può
        ragionevolmente riparare.
      </P>
      <Tabulka
        hlavicka={['Guasto', 'Reazione ragionevole']}
        radky={[
          ['Perdita d’acqua, fuga di gas, corrente assente in tutto l’appartamento', 'subito, il giorno stesso'],
          ['Riscaldamento o acqua calda fuori uso d’inverno', 'nel giro di giorni, non di settimane'],
          ['Frigorifero o lavatrice rotti, fornello che non funziona', 'da qualche giorno a poche settimane'],
          ['Difetto estetico, piastrella crepata, finestra che si incastra', 'anche qualche settimana, previo accordo'],
        ]}
      />
      <P>
        La tabella è un’indicazione pratica, non una norma di legge. Se l’artigiano non ha date libere o
        si aspetta un pezzo, scrivilo all’inquilino. L’adeguatezza la valuta il giudice secondo le
        circostanze e un impegno documentato per una riparazione rapida gioca a tuo favore.
      </P>
      <H3>Le riparazioni necessarie l’inquilino deve tollerarle</H3>
      <P>
        Una riparazione che non si può rimandare a dopo la fine della locazione l’inquilino deve
        tollerarla, anche se gli crea disagi (<Zakon>§ 2210 comma 1</Zakon>). Se però dura in modo
        sproporzionato o rende l’uso più difficile oltre la misura normale, l’inquilino ha diritto a una
        riduzione del canone secondo la durata e l’entità della riparazione (<Zakon>§ 2210 comma 2</Zakon>).
        Rifare il bagno per tre settimane di solito non passa senza riduzione.
      </P>

      <H2 id="nekonas">Se non ripari: riparazione da parte dell’inquilino e riduzione</H2>
      <P>
        Se non elimini il difetto senza indebito ritardo e a regola d’arte, l’inquilino può eliminarlo da
        solo e chiedere il rimborso delle spese giustificate oppure una riduzione del canone. Non vale se
        il difetto non è sostanziale (<Zakon>§ 2265 comma 2</Zakon>).
      </P>
      <Seznam>
        <Polozka>
          <strong>Compensazione con il canone.</strong> Ciò che l’inquilino ti chiede può compensarlo con
          il canone, al massimo fino all’importo del canone di un mese (<Zakon>§ 2208 comma 2</Zakon>).
          Dopo un guasto non risolto, quindi, non aspettarti di ricevere il canone intero.
        </Polozka>
        <Polozka>
          <strong>Termine di sei mesi.</strong> L’inquilino deve far valere il credito entro sei mesi da
          quando ha scoperto o poteva scoprire il difetto. Se lo fa più tardi e tu lo eccepisci, il
          giudice non glielo riconosce (<Zakon>§ 2208 comma 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Disdetta senza preavviso.</strong> Se non elimini il difetto nemmeno entro un termine
          supplementare, l’inquilino non l’ha causato e si tratta di una grave violazione dei tuoi
          obblighi, può disdire la locazione senza preavviso (<Zakon>§ 2266</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          A novembre l’inquilino segnala che il boiler non funziona. Tu rimandi per due settimane.
          L’inquilino chiama l’idraulico, la riparazione costa 4.800 CZK e su un canone di 15.000 CZK
          paga solo 10.200 CZK, spiegando di aver compensato la riparazione. La riparazione supera
          1.500 CZK e il boiler non è una piccola riparazione dell’elenco, quindi spetta a te. L’inquilino
          ha segnalato in tempo e tu non hai fatto nulla. La compensazione è corretta e una causa la
          perderesti molto probabilmente.
        </p>
      </Ramecek>
      <P>
        La riduzione del canone non ha nella legge una percentuale fissa. Conta quanto e per quanto tempo
        il difetto limita l’abitare. La cosa più economica è accordarsi direttamente e avere l’accordo
        per iscritto, anche via e-mail.
      </P>

      <H2 id="havarie">Guasti urgenti e accesso all’appartamento</H2>
      <P>
        Di norma devi comunicare in anticipo all’inquilino, con un preavviso adeguato, un sopralluogo o
        una riparazione. A quel punto lui deve consentirti, nella misura necessaria, il sopralluogo e
        l’accesso per la riparazione o la manutenzione (<Zakon>§ 2219 comma 1</Zakon>). Il preavviso non
        è richiesto quando è necessario evitare un danno o c’è pericolo nel ritardo. Se le riparazioni
        causano all’inquilino disagi più che trascurabili, ha diritto a una riduzione
        (<Zakon>§ 2219 comma 2</Zakon>).
      </P>
      <Seznam cislovany>
        <Polozka>Chiama l’inquilino. Anche se il preavviso non serve, la sua presenza è la cosa più sicura per entrambi.</Polozka>
        <Polozka>Se non riesci a raggiungerlo e dall’appartamento esce acqua o si sente odore di gas, chiama i vigili del fuoco o il pronto intervento del fornitore.</Polozka>
        <Polozka>Se entri da solo, porta con te un testimone, per esempio un vicino, e solo nella misura necessaria.</Polozka>
        <Polozka>Fotografa tutto e scrivi subito all’inquilino cosa è successo, quando sei stato nell’appartamento e cosa hai fatto.</Polozka>
      </Seznam>
      <P>
        Fuori dai casi urgenti non entrare nell’appartamento senza il consenso dell’inquilino, nemmeno se
        hai le chiavi. Durante la locazione l’appartamento è casa sua. Aiuta anche il <Zakon>§ 2269</Zakon>:
        se l’inquilino starà via più di due mesi e l’appartamento sarà difficilmente accessibile, deve
        comunicartelo e indicare una persona che in caso di necessità garantisca l’accesso. Se non
        indica nessuno, questa persona è il locatore.
      </P>
      <P>
        In caso di guasto conviene dare un’occhiata all’<OdkazHeslo slug="pojisteni-nemovitosti">assicurazione
        dell’immobile</OdkazHeslo>. L’allagamento del vicino o un tubo scoppiato spesso sono coperti, ma
        l’assicurazione vorrà foto e una denuncia rapida.
      </P>

      <H2 id="zavinil">Se il guasto l’ha causato l’inquilino</H2>
      <P>
        Un lavandino rotto per la caduta di un flacone, un buco bruciato nel piano della cucina, uno
        scarico intasato dal grasso. Questi non sono difetti che devi riparare tu. Il danno di cui è
        responsabile l’inquilino deve eliminarlo lui. Se non lo fa, lo elimini tu a sue spese
        (<Zakon>§ 2267</Zakon>).
      </P>
      <Seznam>
        <Polozka>Prima invita per iscritto l’inquilino a eliminare il danno e dagli un termine ragionevole.</Polozka>
        <Polozka>Se non fa nulla, fai eseguire la riparazione e mandagli la fattura con la richiesta di pagamento.</Polozka>
        <Polozka>
          Ciò che non paga puoi trattenerlo alla fine della locazione
          dal <OdkazHeslo slug="jistota">deposito cauzionale</OdkazHeslo> (jistota). Di più nell’articolo
          sul <OdkazClanek slug="jistota-kauce">deposito cauzionale e la sua restituzione</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Attenzione alla differenza tra danno e <OdkazHeslo slug="bezne-opotrebeni">normale usura</OdkazHeslo>.
        Se la lavatrice finisce la sua vita dopo dieci anni, l’inquilino non ne ha colpa e quella nuova la
        compri tu. Chi è responsabile del guasto, in una causa va dimostrato. Senza foto dello stato
        dell’appartamento all’ingresso è la parola dell’uno contro quella dell’altro.
      </P>

      <H2 id="dokumentace">Comunicazione e documentazione</H2>
      <P>
        La maggior parte delle liti sulle riparazioni non nasce per i soldi, ma perché le parti ricordano
        diversamente chi ha detto cosa e quando. Qualche abitudine che ti risparmia i nervi:
      </P>
      <Seznam>
        <Polozka>
          <strong>Rispondi subito, anche se non hai ancora una soluzione.</strong> «Grazie, ricevuto,
          domani chiamo l’idraulico» è la prova che ti stai muovendo.
        </Polozka>
        <Polozka>
          <strong>Concorda gli appuntamenti per iscritto.</strong> Un SMS o un’e-mail con data e ora
          dell’arrivo dell’artigiano vale come preavviso ai sensi del § 2219.
        </Polozka>
        <Polozka>
          <strong>Conserva fatture e foto prima e dopo la riparazione.</strong> Servono in una lite sul
          deposito e anche per le tasse, perché le riparazioni che paghi tu, se applichi le spese
          effettive, sono fiscalmente deducibili. Di più nell’articolo sulle <OdkazClanek slug="dane-z-pronajmu">imposte sulla locazione</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Per le piccole riparazioni tieni d’occhio il tetto annuo.</strong> Quando l’inquilino
          paga la terza piccola riparazione dell’anno, devi sapere quanto ha già pagato.
        </Polozka>
        <Polozka>
          <strong>Un guasto che si ripete va risolto alla radice.</strong> La terza riparazione dello
          stesso boiler in un anno è un segnale per sostituirlo, non per ripararlo ancora.
        </Polozka>
      </Seznam>
      <P>
        La procedura per segnalare i difetti, l’accesso all’appartamento e le piccole riparazioni
        mettili nel contratto. Cos’altro non deve mancarci lo trovi nell’articolo sul <OdkazClanek slug="najemni-smlouva">contratto di locazione</OdkazClanek>.
        Un capitolo a parte tra i guasti è la muffa, a cui dedichiamo
        l’articolo <OdkazClanek slug="plisen-v-byte">Muffa nell’appartamento in affitto</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio registri per ogni appartamento le spese con fattura e categoria, così sai quanto ti
          sono costate le riparazioni. All’immobile associ documenti e note con attività, per esempio
          «prenotare lo spazzacamino», e nella scheda revisioni vedi quando serve il prossimo controllo.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 dicembre 2026" zdroje={META.zdroje} />
    </>
  )
}
