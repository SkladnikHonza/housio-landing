import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'plisen-v-byte',
  nadpis: 'Muffa nell’appartamento in affitto in Repubblica Ceca: di chi è la colpa e cosa fare',
  perex: 'La muffa è una delle liti più frequenti tra locatore e inquilino. A volte la colpa è del palazzo, altre volte del modo di abitare. Come capire di quale caso si tratta, cosa dice la legge, come documentare la muffa e come evitare una lite sul deposito cauzionale.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'pricina', nadpis: 'Da dove viene la muffa' },
    { id: 'kdo', nadpis: 'Chi ne risponde' },
    { id: 'oznameni', nadpis: 'L’inquilino deve segnalare la muffa' },
    { id: 'dokumentace', nadpis: 'Come documentare la muffa' },
    { id: 'sleva', nadpis: 'Riduzione del canone e riparazione a tue spese' },
    { id: 'kauce', nadpis: 'La muffa e la lite sul deposito' },
    { id: 'prevence', nadpis: 'Prevenzione e cosa scrivere nel contratto' },
  ],
  faq: [
    {
      otazka: 'Chi paga la rimozione della muffa in un appartamento in affitto?',
      odpoved: 'Dipende dalla causa. Se la muffa è nata da un difetto dell’appartamento o del palazzo, per esempio infiltrazioni, finestre che non chiudono bene o un ponte termico, la elimina il locatore. Se è nata da un uso scorretto, tipicamente un appartamento poco arieggiato e poco riscaldato, le conseguenze le sopporta l’inquilino.',
    },
    {
      otazka: 'L’inquilino può chiedere una riduzione del canone per la muffa?',
      odpoved: 'Sì, se si tratta di un difetto sostanziale che deve eliminare il locatore, l’inquilino l’ha segnalato in tempo e il locatore non l’ha eliminato senza indebito ritardo e a regola d’arte. Se l’inquilino non ha segnalato il difetto senza indebito ritardo, perde il diritto al rimborso delle spese.',
    },
    {
      otazka: 'Posso trattenere soldi dal deposito per la muffa?',
      odpoved: 'Solo se della muffa risponde l’inquilino e ne è derivato un danno oltre la normale usura. Devi saperlo dimostrare, idealmente con un verbale di consegna con foto all’ingresso e all’uscita. La muffa dovuta a un difetto del palazzo non si può trattenere dal deposito.',
    },
    {
      otazka: 'E se la muffa è causata da un difetto nelle parti comuni del palazzo?',
      odpoved: 'Nei confronti dell’inquilino la gestisci tu, perché sei tu a rispondergli dello stato dell’appartamento. La riparazione del tetto, della facciata o delle colonne montanti però devi ottenerla dal condominio o dall’amministratore del palazzo. Avvisali per iscritto e allega le foto.',
    },
    {
      otazka: 'Basta ridipingere la muffa con una vernice antimuffa?',
      odpoved: 'Come primo intervento sì, come soluzione no. Se la causa persiste, la muffa torna. Prima scopri da dove viene l’umidità e solo dopo ripara e imbianca. Con una muffa ricorrente conviene farla valutare da un esperto.',
    },
  ],
  zdroje: [
    '§ 2208, § 2219, § 2254, § 2257, § 2264, § 2265, § 2267 e § 2293 del codice civile (legge n. 89/2012 Racc.)',
    'opuscolo del Difensore civico ceco (veřejný ochránce práv) «Plíseň v bytě a jiné (stavební) závady» (Muffa nell’appartamento e altri difetti (edilizi))',
  ],
}

export default function PlisenVByte() {
  return (
    <>
      <Perex>
        L’inquilino ti manda la foto di un angolo nero in camera da letto e chiede quando vieni a
        sistemarlo. Tu pensi che basterebbe arieggiare di più. Chi ha ragione? A volte lui, a volte tu e
        spesso un po’ entrambi. La muffa non è una questione di opinioni, ma di cause. E la causa va
        scoperta prima di cominciare a litigare sui soldi.
      </Perex>

      <Shrnuti>
        <li>La muffa dovuta a un difetto dell’appartamento o del palazzo (infiltrazioni, finestre che non chiudono bene, ponte termico) è a carico tuo.</li>
        <li>La muffa dovuta a un uso scorretto (poca aerazione e poco riscaldamento, bucato steso in casa) è a carico dell’inquilino.</li>
        <li>L’inquilino deve segnalare il difetto senza indebito ritardo, altrimenti perde il rimborso delle spese ed eventualmente anche la riduzione.</li>
        <li>Senza foto e verbale di consegna perderai qualsiasi lite sul deposito.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="pricina">Da dove viene la muffa</H2>
      <P>
        La muffa ha bisogno di umidità. E l’umidità entra nell’appartamento per due vie: da fuori, per lo
        stato del palazzo, oppure da dentro, per come si vive nell’appartamento. Il Difensore civico
        ceco (veřejný ochránce práv) nel suo opuscolo lo riassume allo stesso modo: la causa sono sia i
        difetti edilizi sia l’uso scorretto dell’appartamento.
      </P>
      <Tabulka
        hlavicka={['Difetto dell’appartamento o del palazzo', 'Modo di abitare']}
        radky={[
          ['infiltrazioni dal tetto, dal balcone o dal vicino', 'poca aerazione, soprattutto d’inverno'],
          ['spifferi intorno alle finestre, tubature che perdono', 'riscaldamento insufficiente, riscaldamento spento in parte dell’appartamento'],
          ['ponti termici, cattivo isolamento del palazzo', 'bucato steso in casa senza arieggiare'],
          ['muri umidi, isolamento delle fondamenta danneggiato', 'mobili appoggiati a un muro perimetrale freddo'],
          ['aspirazione del bagno che non funziona', 'cucinare e fare la doccia senza aspirazione'],
        ]}
      />
      <P>
        Qualche indizio che aiuta a stimare la causa ancora prima dell’esperto:
      </P>
      <Seznam>
        <Polozka>
          <strong>Dove si trova la muffa.</strong> L’angolo di un muro perimetrale, gli sguinci delle
          finestre o il punto sotto il soffitto all’ultimo piano fanno pensare piuttosto a un ponte
          termico o a infiltrazioni. La muffa dietro un armadio o nei punti dove si stende il bucato fa
          pensare piuttosto all’uso.
        </Polozka>
        <Polozka>
          <strong>Se c’era già prima.</strong> Se compare con ogni inquilino nello stesso punto, il
          problema è molto probabilmente nel palazzo.
        </Polozka>
        <Polozka>
          <strong>Se è cambiato qualcosa nell’appartamento.</strong> Nuove finestre in PVC senza
          aerazione o griglie di ventilazione sigillate possono rendere umido un appartamento prima
          asciutto.
        </Polozka>
        <Polozka>
          <strong>Come ci si vive.</strong> Quattro persone in un monolocale con lo stendino in soggiorno
          producono più umidità di una persona che ci va solo a dormire.
        </Polozka>
      </Seznam>

      <H2 id="kdo">Chi ne risponde</H2>
      <P>
        La base è il <Zakon>§ 2257</Zakon> del codice civile. Durante la locazione il locatore mantiene
        l’appartamento e il palazzo in condizioni idonee all’uso. L’inquilino esegue e paga solo la
        manutenzione ordinaria e le piccole riparazioni legate all’uso dell’appartamento.
      </P>
      <H3>Muffa da difetto dell’appartamento o del palazzo</H3>
      <P>
        Se la muffa è causata da infiltrazioni, da un ponte termico o da una finestra che non chiude
        bene, si tratta di un difetto che devi eliminare tu, in un tempo adeguato dopo che l’inquilino
        te l’ha comunicato (<Zakon>§ 2265 comma 1</Zakon>). Se la causa è nelle parti comuni del palazzo,
        per esempio nel tetto o nella facciata, nei confronti dell’inquilino ne rispondi comunque tu. La
        riparazione però devi ottenerla dal{' '}
        <OdkazHeslo slug="svj">condominio</OdkazHeslo> (SVJ) o dall’amministratore del palazzo.
      </P>
      <H3>Muffa da uso scorretto</H3>
      <P>
        L’inquilino deve usare l’appartamento in modo corretto e conforme al contratto (<Zakon>§ 2255</Zakon>).
        Se la muffa è nata perché non arieggiava e non riscaldava, si tratta di un danno di cui risponde
        lui. Deve eliminarlo da solo. Se non lo fa, lo elimini tu a sue spese (<Zakon>§ 2267</Zakon>).
      </P>
      <Ramecek druh="pozor">
        <p>
          Molti casi stanno a metà. L’appartamento ha un punto debole vicino alla finestra e in più
          l’inquilino arieggia poco. Senza l’una o l’altra cosa la muffa non sarebbe nata. Qui conviene
          più un accordo che una lite: tu ripari il punto debole, l’inquilino cambia il modo di
          arieggiare e i costi dell’imbiancatura ve li dividete.
        </p>
      </Ramecek>

      <H2 id="oznameni">L’inquilino deve segnalare la muffa</H2>
      <P>
        L’obbligo di comunicare il difetto l’inquilino ce l’ha direttamente per legge (<Zakon>§ 2264 comma 1</Zakon>):
      </P>
      <Seznam>
        <Polozka>
          un difetto da eliminare senza ritardo, per esempio un’infiltrazione, lo comunica <strong>subito</strong>,
        </Polozka>
        <Polozka>
          un altro difetto che impedisce il normale uso abitativo lo comunica <strong>senza indebito ritardo</strong>.
        </Polozka>
      </Seznam>
      <P>
        In caso di infiltrazioni deve inoltre fare ciò che ci si può ragionevolmente aspettare per evitare
        altri danni. Per esempio mettere un secchio sotto il soffitto che gocciola e chiamarti. Queste
        spese gliele rimborsi, se il difetto non l’ha causato lui (<Zakon>§ 2264 comma 2</Zakon>).
      </P>
      <P>
        E se l’inquilino tace? Se non ha comunicato il difetto senza indebito ritardo dopo che, con la
        dovuta diligenza, poteva scoprirlo, non ha diritto al rimborso delle spese. E se poi lo elimina da
        solo, non ha diritto nemmeno alla riduzione del canone (<Zakon>§ 2265 comma 3</Zakon>). Una muffa
        che per un anno si è allargata in silenzio sulla parete è quindi almeno in parte a carico suo,
        anche se la causa era un difetto del palazzo.
      </P>

      <H2 id="dokumentace">Come documentare la muffa</H2>
      <P>
        Una lite sulla muffa la vince chi ha la documentazione migliore. Appena vieni a sapere della muffa:
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Fissa un sopralluogo.</strong> Se lo comunichi in anticipo con un preavviso adeguato,
          l’inquilino deve consentirtelo nella misura necessaria, così come l’accesso per la riparazione
          (<Zakon>§ 2219 comma 1</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Fotografa con la data.</strong> L’intera stanza, per vedere dove si trova la muffa, e un
          dettaglio con qualcosa che dia la scala. Fotografa anche i dintorni: stendino, mobili contro il
          muro, stato delle finestre, griglie di ventilazione.
        </Polozka>
        <Polozka>
          <strong>Misura l’umidità.</strong> Un semplice igrometro da camera di per sé non dimostra
          nulla, ma misurazioni ripetute alla stessa ora danno un’idea di come si vive nell’appartamento.
        </Polozka>
        <Polozka>
          <strong>Metti per iscritto cosa vi siete detti.</strong> Una breve e-mail dopo il sopralluogo:
          cosa hai visto, cosa farai tu, cosa deve fare l’inquilino ed entro quando. Una traccia scritta
          vale più del miglior ricordo.
        </Polozka>
        <Polozka>
          <strong>Con una muffa ricorrente chiama un esperto.</strong> Un’indagine tecnica sull’edificio o
          una termografia mostrano ponti termici e infiltrazioni. Costa, ma in una lite pesa più della tua
          foto e di quanto sostiene l’inquilino.
        </Polozka>
      </Seznam>
      <P>
        Il documento più prezioso però nasce prima che ci sia qualsiasi muffa. È
        il <OdkazClanek slug="predavaci-protokol">verbale di consegna</OdkazClanek> con le foto
        dell’ingresso. Se lì hai angoli puliti e sguinci asciutti, hai la prova dello stato in cui
        l’inquilino ha ricevuto l’appartamento.
      </P>

      <H2 id="sleva">Riduzione del canone e riparazione a tue spese</H2>
      <P>
        Se si tratta di un difetto che devi eliminare tu e non lo elimini senza indebito ritardo e a
        regola d’arte, l’inquilino può eliminarlo da solo e chiedere il rimborso delle spese giustificate
        oppure una riduzione del canone. Non vale se il difetto non è sostanziale (<Zakon>§ 2265 comma 2</Zakon>).
        La procedura generale per i difetti segnalati è nell’articolo
        su <OdkazClanek slug="zavady-a-opravy">guasti e riparazioni</OdkazClanek>.
      </P>
      <Seznam>
        <Polozka>
          <strong>Compensazione.</strong> Ciò che ti chiede, l’inquilino può compensarlo con il canone, al
          massimo fino all’importo di un mese di canone (<Zakon>§ 2208 comma 2</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Sei mesi.</strong> L’inquilino deve far valere il credito entro sei mesi da quando ha
          scoperto o poteva scoprire il difetto. Se non ce la fa e tu eccepisci il ritardo, il giudice non
          glielo riconosce (<Zakon>§ 2208 comma 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Importo della riduzione.</strong> Per gli appartamenti la legge non fissa una
          percentuale. Dipende da quanto il difetto limita l’abitare: la muffa in un angolo del bagno è
          diversa da una camera da letto inabitabile.
        </Polozka>
        <Polozka>
          <strong>Caso estremo.</strong> Se non elimini il difetto nemmeno entro un termine supplementare
          e si tratta di una grave violazione dei tuoi obblighi, l’inquilino può disdire la locazione
          senza preavviso (<Zakon>§ 2266</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Il canone è di 16.000 CZK. A gennaio l’inquilino segnala la muffa nella camera da letto
          sottotetto, perché ci sono infiltrazioni. Per la riparazione del tetto aspetti il condominio per
          tre mesi e nel frattempo la camera è quasi inutilizzabile. Un accordo ragionevole è per esempio
          una riduzione di 2.000 CZK al mese fino alla riparazione, cioè 6.000 CZK. Accordarsi e averlo
          per e-mail costa meno che aspettare di vedere se l’inquilino comincia a trattenere da solo dal
          canone.
        </p>
      </Ramecek>

      <H2 id="kauce">La muffa e la lite sul deposito</H2>
      <P>
        Alla fine della locazione restituisci il <OdkazHeslo slug="jistota">deposito cauzionale</OdkazHeslo> (jistota)
        e ne trattieni ciò che l’inquilino ti deve per la locazione (<Zakon>§ 2254 comma 2</Zakon>).
        L’inquilino deve restituirti l’appartamento nello stato in cui l’ha ricevuto, salvo la normale
        usura e i difetti che dovevi eliminare tu (<Zakon>§ 2293 comma 1</Zakon>).
      </P>
      <P>
        Ne derivano due regole:
      </P>
      <Seznam>
        <Polozka>
          <strong>La muffa da difetto del palazzo non la trattieni dal deposito.</strong> È un difetto che
          dovevi eliminare tu e la legge lo esclude espressamente.
        </Polozka>
        <Polozka>
          <strong>La muffa da aerazione trascurata puoi trattenerla,</strong> ma solo se sai dimostrare
          tre cose: che all’ingresso non c’era, che è nata dall’uso e quanto è costata la sua rimozione.
          Cioè verbale con foto, resoconto del sopralluogo e fattura.
        </Polozka>
      </Seznam>
      <P>
        Un’imbiancatura ingiallita dopo anni di abitazione è <OdkazHeslo slug="bezne-opotrebeni">normale usura</OdkazHeslo>.
        Una muffa che l’inquilino per anni non ha affrontato né segnalato, no. Nel dettaglio cosa e come
        trattenere dal deposito lo spieghiamo nell’articolo sul <OdkazClanek slug="jistota-kauce">deposito cauzionale</OdkazClanek>.
      </P>

      <H2 id="prevence">Prevenzione e cosa scrivere nel contratto</H2>
      <H3>Cosa puoi fare tu</H3>
      <Seznam>
        <Polozka>Fai controllare e riparare i punti deboli noti prima che entri il prossimo inquilino.</Polozka>
        <Polozka>Tieni d’occhio l’aspirazione di bagno e cucina. Un aspiratore funzionante costa meno di una nuova imbiancatura.</Polozka>
        <Polozka>Con finestre nuove tieni conto che l’appartamento avrà bisogno di più aerazione, e dillo all’inquilino.</Polozka>
        <Polozka>Alla consegna dell’appartamento mostra all’inquilino gli angoli a rischio e dagli semplici istruzioni su aerazione e riscaldamento.</Polozka>
      </Seznam>
      <H3>Cosa mettere nel contratto</H3>
      <Seznam>
        <Polozka>
          <strong>Come usare l’appartamento.</strong> Aerazione regolare, riscaldamento di tutte le stanze
          nella stagione fredda, niente bucato steso senza arieggiare. È una precisazione dell’uso
          corretto, non un nuovo obbligo in più.
        </Polozka>
        <Polozka>
          <strong>Come e dove segnalare i difetti.</strong> Per esempio via e-mail con foto. L’obbligo
          legale di comunicare il difetto vale anche senza, ma un canale concordato aiuta in una lite a
          dimostrare quando se n’è parlato.
        </Polozka>
        <Polozka>
          <strong>Accesso per i controlli.</strong> Con quanto anticipo annunci il sopralluogo. Così
          precisate la regola legale del «preavviso adeguato».
        </Polozka>
      </Seznam>
      <P>
        Con il contratto però non trasferisci all’inquilino la responsabilità per i difetti del palazzo.
        Le clausole che limitano i diritti del conduttore di un appartamento non si considerano
        (<Zakon>§ 2235 comma 1</Zakon>). La frase «della muffa risponde sempre il conduttore» davanti al
        giudice quindi non ti aiuta. Cos’altro va nel contratto lo trovi nell’articolo
        sul <OdkazClanek slug="najemni-smlouva">contratto di locazione</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio associ all’immobile documenti e note, così verbale di consegna, foto del sopralluogo e
          perizia li hai in un unico posto. Le fatture per la rimozione della muffa le registri tra le
          spese del singolo appartamento e alla fine della locazione in Housio prepari il rendiconto del
          deposito.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 dicembre 2026" zdroje={META.zdroje} />
    </>
  )
}
