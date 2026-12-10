import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vyuctovani-sluzeb',
  nadpis: 'Rendiconto dei servizi in Repubblica Ceca: termini, documenti e penale di 50 CZK al giorno',
  perex: 'Entro quando va consegnato il rendiconto, cosa deve contenere, quanto tempo ha l’inquilino per le contestazioni e quanto costa se sei in ritardo. Secondo la legge n. 67/2013 Racc., con un esempio di calcolo.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 9,
  sekce: [
    { id: 'co', nadpis: 'Cosa si rendiconta e cosa no' },
    { id: 'lhuty', nadpis: 'Quattro termini da conoscere' },
    { id: 'jak', nadpis: 'Come preparare il rendiconto passo dopo passo' },
    { id: 'obsah', nadpis: 'Cosa deve contenere il rendiconto' },
    { id: 'namitky', nadpis: 'Contestazioni e accesso ai documenti' },
    { id: 'pokuta', nadpis: 'Penale di 50 CZK per ogni giorno' },
    { id: 'zalohy', nadpis: 'Modificare gli acconti per l’anno successivo' },
  ],
  faq: [
    {
      otazka: 'E se non riesco a fare il rendiconto entro quattro mesi?',
      odpoved: 'L’obbligo non si estingue: il rendiconto devi farlo anche in ritardo. All’inquilino però nasce il diritto a una penale di 50 CZK per ogni giorno di ritardo iniziato, salvo che nel contratto abbiate concordato un importo diverso. Può compensarla con il conguaglio a debito.',
    },
    {
      otazka: 'Devo mostrare all’inquilino le fatture dei fornitori?',
      odpoved: 'Sì, se lo chiede per iscritto entro 30 giorni dalla consegna del rendiconto. Devi documentare i costi dei singoli servizi, il criterio di ripartizione e il modo in cui sono stati fissati gli acconti, e consentirgli di farne copia. Per rispondere alla richiesta hai 30 giorni.',
    },
    {
      otazka: 'E se l’inquilino non paga il conguaglio?',
      odpoved: 'Il conguaglio a debito scade nel termine indicato nel rendiconto, al più tardi entro quattro mesi dalla sua consegna. Dopo è un debito come un altro: puoi compensarlo con il deposito cauzionale e recuperarlo. Il debito sui servizi conta inoltre nel valutare se l’inquilino viola i suoi obblighi in modo particolarmente grave.',
    },
    {
      otazka: 'Posso aumentare gli acconti senza il consenso dell’inquilino?',
      odpoved: 'Sì, se cambia il prezzo del servizio, il consumo o il numero di persone. Devi comunicare la modifica per iscritto e motivarla, di solito con l’ultimo rendiconto. Non serve un’integrazione al contratto, se il contratto consente di fissare gli acconti.',
    },
    {
      otazka: 'Ci si può accordare su un forfait invece del rendiconto?',
      odpoved: 'La legge ammette un pagamento forfettario per i servizi, ma solo con accordo scritto e con dei limiti, in particolare per riscaldamento e acqua calda, che di regola vanno ripartiti in base ai contatori. Prima di accettare un forfait fatti verificare le condizioni: un forfait concordato in modo errato non ti libera dall’obbligo del rendiconto.',
    },
  ],
  zdroje: ['legge n. 67/2013 Racc., §§ da 6 a 13'],
}

export default function VyuctovaniSluzeb() {
  return (
    <>
      <Perex>
        Il rendiconto dei servizi (vyúčtování služeb) ha termini fissi e, se li manchi, rischi una
        penale per ogni giorno di ritardo. Le regole le trovi nella <Zakon>legge n. 67/2013 Racc.</Zakon> Le
        liti sul rendiconto sono tra le più frequenti tra locatore e inquilino, e quasi sempre il problema
        è che mancano i documenti o che un termine è stato superato.
      </Perex>

      <Shrnuti>
        <li>Devi consegnare il rendiconto entro 4 mesi dalla fine del periodo di riferimento.</li>
        <li>L’inquilino ha 30 giorni per contestare e per chiedere i documenti; tu hai 30 giorni per entrambe le cose.</li>
        <li>Il conguaglio, a credito o a debito, si regola entro 4 mesi dalla consegna del rendiconto.</li>
        <li>Per il ritardo nasce il diritto a 50 CZK per ogni giorno iniziato.</li>
        <li>Il canone non si rendiconta: solo gli acconti per i servizi.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">Cosa si rendiconta e cosa no</H2>
      <P>
        Per servizi si intendono le prestazioni legate all’uso dell’appartamento: fornitura di
        riscaldamento e acqua calda, acqua fredda, scarico delle acque reflue, illuminazione e pulizia
        delle parti comuni, raccolta dei rifiuti, funzionamento dell’ascensore, canne fumarie ed
        eventualmente altri servizi su cui vi accordate.
      </P>
      <Tabulka
        hlavicka={['Si rendiconta', 'Non si rendiconta']}
        radky={[
          ['Acconti per riscaldamento e acqua calda', 'Il canone: è un importo fisso'],
          ['Acconti per acqua fredda e scarico', 'Il deposito cauzionale (jistota): si restituisce a parte'],
          ['Pulizia, ascensore, illuminazione delle parti comuni', 'Le utenze intestate direttamente all’inquilino'],
          ['Raccolta dei rifiuti', 'Il fondo di riparazione, se è un tuo costo da proprietario'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Ciò che nel contratto non è concordato come servizio non puoi addebitarlo all’inquilino
          nemmeno nel rendiconto. Per questo l’elenco dei servizi va direttamente nel <OdkazClanek slug="najemni-smlouva">contratto di locazione</OdkazClanek>,
          non solo nel rendiconto.
        </p>
      </Ramecek>

      <H2 id="lhuty">Quattro termini da conoscere</H2>
      <Tabulka
        hlavicka={['Termine', 'Cosa va fatto', 'Da quando decorre']}
        radky={[
          ['4 mesi', 'consegnare il rendiconto all’inquilino', 'dalla fine del periodo di riferimento'],
          ['30 giorni', 'l’inquilino può chiedere i documenti e presentare contestazioni', 'dalla consegna del rendiconto'],
          ['30 giorni', 'tu devi fornire i documenti e rispondere alle contestazioni', 'dalla consegna della richiesta o delle contestazioni'],
          ['4 mesi', 'regolare il conguaglio a credito o a debito', 'dalla consegna del rendiconto'],
        ]}
      />
      <P>
        Con l’anno solare come periodo di riferimento significa: il rendiconto per il 2026 deve arrivare
        all’inquilino al più tardi <strong>entro la fine di aprile 2027</strong> e i soldi si regolano al
        più tardi entro la fine di agosto 2027.
      </P>
      <Ramecek druh="pozor">
        <p>
          Il termine si calcola dalla <strong>consegna</strong>, non dall’invio. Invia il rendiconto in
          modo da poter dimostrare la consegna: con raccomandata, tramite casella dati (datová schránka)
          o con firma per ricevuta. Se l’inquilino sostiene di non aver ricevuto nulla, l’onere della
          prova spetta a chi doveva consegnare.
        </p>
      </Ramecek>

      <H2 id="jak">Come preparare il rendiconto passo dopo passo</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Raccogli le fatture</strong> dei fornitori per l’intero periodo e il rendiconto del
          condominio (SVJ) o della cooperativa, se l’appartamento si trova in uno stabile di questo tipo.
        </Polozka>
        <Polozka>
          <strong>Ripartisci i costi.</strong> Ciò che si misura, ripartiscilo in base ai contatori. Ciò
          che non si misura, secondo il criterio concordato: il più delle volte il numero di persone o la
          superficie. Per il riscaldamento e l’acqua calda prodotta in modo centralizzato la legge ha
          regole proprie sul rapporto tra quota fissa e quota a consumo.
        </Polozka>
        <Polozka>
          <strong>Sottrai gli acconti pagati</strong> per il periodo. Attenzione: quelli che l’inquilino
          <em> ha pagato davvero</em>, non quelli che avrebbe dovuto pagare.
        </Polozka>
        <Polozka>
          <strong>Calcola il conguaglio a credito o a debito</strong> e scrivi entro quando e come si regola.
        </Polozka>
        <Polozka>
          <strong>Consegnalo in modo dimostrabile</strong> e annota la data di consegna: da quella
          decorrono tutti gli altri termini.
        </Polozka>
      </Seznam>

      <H2 id="obsah">Cosa deve contenere il rendiconto</H2>
      <Seznam>
        <Polozka>l’indicazione dell’appartamento, dell’inquilino e del periodo di riferimento,</Polozka>
        <Polozka>per ogni servizio l’importo effettivo del costo e il criterio di ripartizione,</Polozka>
        <Polozka>i consumi secondo i contatori, dove la ripartizione si basa su di essi,</Polozka>
        <Polozka>la somma degli acconti che l’inquilino ha pagato nel periodo,</Polozka>
        <Polozka>il conguaglio finale a credito o a debito,</Polozka>
        <Polozka>il termine e le modalità di regolazione.</Polozka>
      </Seznam>
      <P>
        Un unico importo complessivo «servizi 55.600 CZK» non è un rendiconto. Si deve vedere quanto è
        costato il riscaldamento, quanto l’acqua e in base a cosa sono stati ripartiti.
      </P>

      <Ramecek druh="priklad">
        <p>
          Acconti di 4.000 CZK al mese, cioè 48.000 CZK all’anno. Costi effettivi 55.600 CZK:
          riscaldamento 31.000, acqua fredda 9.800, acqua calda 8.300, parti comuni e rifiuti 6.500.
        </p>
        <p>
          Il conguaglio a debito è di <strong>7.600 CZK</strong>. Consegni il rendiconto il 20 aprile,
          quindi la regolazione va fatta al più tardi entro il 20 agosto. È anche il segnale per alzare
          l’acconto a circa
          <strong> 4.650 CZK</strong>, così l’anno prossimo non si ripete.
        </p>
      </Ramecek>

      <H2 id="namitky">Contestazioni e accesso ai documenti</H2>
      <P>
        Entro 30 giorni dalla consegna del rendiconto l’inquilino può chiederti per iscritto di
        documentare i costi dei singoli servizi, il criterio di ripartizione, il modo in cui sono stati
        fissati gli acconti e come è stato eseguito il rendiconto, e di consentirgli di fare copia dei
        documenti. Devi soddisfare questa richiesta entro 30 giorni dalla sua consegna.
      </P>
      <P>
        Anche le contestazioni sul metodo e sul contenuto del rendiconto l’inquilino le presenta entro
        30 giorni dalla consegna del rendiconto, oppure dalla consegna dei documenti. <strong>Se non le
        presenta entro questo termine, si considera che accetti il rendiconto.</strong> Alle contestazioni
        presentate in tempo devi rispondere entro 30 giorni.
      </P>

      <H2 id="pokuta">Penale di 50 CZK per ogni giorno</H2>
      <P>
        Se non adempi a un obbligo di legge, tipicamente non consegni il rendiconto in tempo o non
        fornisci i documenti, all’altra parte nasce il diritto a una penale di <strong>50 CZK per ogni
        giorno di ritardo iniziato</strong>, salvo che nel contratto abbiate concordato un importo diverso.
      </P>
      <Ramecek druh="priklad">
        <p>
          Il rendiconto andava consegnato il 30 aprile, lo hai inviato il 31 luglio. Sono 92 giorni di
          ritardo, cioè <strong>4.600 CZK</strong>. L’inquilino può compensarli con il conguaglio a debito
          di 7.600 CZK: ti pagherà quindi solo 3.000 CZK.
        </p>
      </Ramecek>
      <P>
        La penale vale in entrambe le direzioni: la paga allo stesso modo l’inquilino, se non comunica
        il cambio del numero di persone o non documenta ciò che deve.
      </P>

      <H2 id="zalohy">Modificare gli acconti per l’anno successivo</H2>
      <P>
        Il rendiconto è il momento migliore per allineare gli acconti alla realtà. Puoi modificarli se
        cambia il prezzo del servizio, il consumo o il numero di persone nell’appartamento. Comunica la
        modifica per iscritto e motivala: basta un riferimento all’ultimo rendiconto. Il nuovo importo
        scrivilo nella <OdkazClanek slug="evidencni-list">scheda del canone (evidenční list)</OdkazClanek>, se
        il contratto vi fa riferimento; così non ti serve un’integrazione. Come calcolare il nuovo acconto
        lo spiega l’articolo
        sugli <OdkazClanek slug="zalohy-na-sluzby">acconti per i servizi</OdkazClanek>.
      </P>
      <P>
        Il canone è un’altra cosa e si modifica con una procedura propria: vedi
        l’articolo <OdkazClanek slug="zvyseni-najmu">sull’aumento del canone</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio registra per ogni appartamento gli acconti e i pagamenti effettivamente ricevuti mese
          per mese, così i dati per il rendiconto si accumulano strada facendo invece che in un solo
          pomeriggio di aprile. La differenza tra prospetto e pagato la vedi per ogni mese, e se l’acconto
          non basta a lungo termine, te ne accorgi prima della fine dell’anno.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          Non vuoi fare i conti a mano? Usa il <OdkazKalkulacka slug="vyuctovani-sluzeb">calcolatore del rendiconto dei servizi</OdkazKalkulacka>:
          calcola direttamente nel browser, non invia nulla da nessuna parte.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 ottobre 2026" zdroje={META.zdroje} />
    </>
  )
}
