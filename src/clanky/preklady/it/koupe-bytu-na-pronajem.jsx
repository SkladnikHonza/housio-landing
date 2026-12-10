import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'koupe-bytu-na-pronajem',
  nadpis: 'Comprare casa da affittare in Repubblica Ceca: cosa guardare prima del prezzo',
  perex: 'Un appartamento che si compra bene non è detto che si affitti bene. In cosa un acquisto da investimento differisce da un acquisto per sé, cosa verificare presso l’associazione dei proprietari, quali costi accessori calcolare e dove si perde più spesso.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 10,
  sekce: [
    { id: 'jinak', nadpis: 'Per l’inquilino, non per te' },
    { id: 'naklady', nadpis: 'Quanto costa davvero l’acquisto' },
    { id: 'svj', nadpis: 'Cosa verificare sull’edificio e sull’associazione dei proprietari' },
    { id: 'pravni', nadpis: 'Controllo legale prima della firma' },
    { id: 'stav', nadpis: 'Stato tecnico e cosa conviene' },
    { id: 'vypocet', nadpis: 'Fai i conti prima di firmare' },
  ],
  faq: [
    {
      otazka: 'Quale appartamento si affitta meglio?',
      odpoved: 'Gli appartamenti più piccoli vicini a trasporti e lavoro hanno di solito il rendimento più alto per ogni corona di prezzo e il tempo più breve per trovare un inquilino. Gli appartamenti grandi si affittano peggio e più lentamente, perché le famiglie che possono permetterseli sono di meno; in compenso gli inquilini ci restano a lungo.',
    },
    {
      otazka: 'Quanto mettere in conto per i costi accessori dell’acquisto?',
      odpoved: 'L’imposta sull’acquisto non la paghi più, ma il resto rimane: la tassa amministrativa per l’iscrizione al catasto, la perizia per la banca, i servizi legali e il deposito fiduciario, l’eventuale provvigione e soprattutto la messa in condizione di affittare l’appartamento. In un appartamento più vecchio si va spesso da decine a centinaia di migliaia di corone.',
    },
    {
      otazka: 'Qual è la cosa più importante da verificare sull’associazione dei proprietari?',
      odpoved: 'Lo stato del fondo riparazioni, i grandi investimenti previsti e i debiti degli altri proprietari. Una sostituzione dell’ascensore o un cappotto termico in programma significano o un contributo una tantum o un aumento della rata mensile, e questo va a carico del tuo rendimento, non dell’inquilino.',
    },
    {
      otazka: 'Conviene ristrutturare l’appartamento prima di affittarlo?',
      odpoved: 'Dipende se così aumenta il canone o si accorcia il tempo per trovare un inquilino. Tinteggiare e riparare ciò che non funziona conviene quasi sempre. Una cucina di lusso in un appartamento in un palazzo prefabbricato di regola non si ripaga con il canone: l’inquilino non la pagherà di più.',
    },
    {
      otazka: 'Devo comprare l’appartamento nel posto in cui abito?',
      odpoved: 'Se vuoi gestire l’appartamento da solo, è un grande vantaggio: visite, guasti e consegne sono questione di venti minuti, non di una giornata. Per un appartamento dall’altra parte del Paese metti in conto o i viaggi o una società di gestione, e includila nei costi.',
    },
  ],
  zdroje: [
    '§ 1166 e seguenti del codice civile (comproprietà di unità abitative)',
    'legge n. 256/2013 Racc., sul catasto immobiliare',
    'legge n. 634/2004 Racc., sulle tasse amministrative',
  ],
}

export default function KoupeBytuNaPronajem() {
  return (
    <>
      <Perex>
        Per un appartamento per te conta se ti ci troverai bene. Per un appartamento da affittare conta se
        piacerà a qualcuno che ancora non conosci, e se dopo tutti i costi ti resterà qualcosa.
      </Perex>

      <Shrnuti>
        <li>Decide la domanda di affitti, non il tuo gusto.</li>
        <li>I costi accessori dell’acquisto possono togliere mezzo punto percentuale al rendimento.</li>
        <li>Fondo riparazioni e investimenti previsti dall’associazione dei proprietari verificali prima della firma.</li>
        <li>Calcola il rendimento netto, non quello lordo, e prima del contratto di prenotazione.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="jinak">Per l’inquilino, non per te</H2>
      <P>
        L’errore più frequente al primo acquisto da investimento è comprare un appartamento in cui si
        vorrebbe abitare. L’inquilino però ha altre priorità, e soprattutto ne ha meno, perché
        nell’appartamento non resterà vent’anni.
      </P>
      <Tabulka
        hlavicka={['Cosa guarda chi compra per sé', 'Cosa guarda l’inquilino']}
        radky={[
          ['Esposizione delle finestre, vista', 'prezzo e tempo per arrivare al lavoro'],
          ['Vicini e tranquillità per anni', 'se l’appartamento è subito libero'],
          ['Il proprio gusto in cucina', 'se la cucina funziona'],
          ['Potenziale di rivalutazione', 'niente, non gli interessa'],
          ['Il balcone come plus', 'il parcheggio come plus'],
        ]}
      />
      <Seznam>
        <Polozka>
          <strong>L’accessibilità conta più di tutto.</strong> Una fermata entro dieci minuti a piedi
          accorcia il tempo per trovare un inquilino più di un bagno nuovo.
        </Polozka>
        <Polozka>
          <strong>Gli appartamenti più piccoli si affittano più in fretta.</strong> Le persone che cercano
          un bilocale con angolo cottura (2+kk) sono molte di più di quelle che cercano un quadrilocale con
          cucina separata (4+1). In compenso in un appartamento piccolo gli inquilini cambiano più spesso, e
          ogni cambio è un mese vuoto.
        </Polozka>
        <Polozka>
          <strong>Guarda chi abita nei dintorni.</strong> Quartiere di studenti, famiglie, anziani: da
          questo deriva quanto lunghe aspettarsi le locazioni e quanto spesso dovrai cercare.
        </Polozka>
      </Seznam>

      <H2 id="naklady">Quanto costa davvero l’acquisto</H2>
      <P>
        Il prezzo di compravendita non è il costo dell’acquisto. La buona notizia è che
        <strong> l’imposta sull’acquisto di immobili (daň z nabytí nemovitých věcí) non esiste più</strong>:
        è stata abolita e l’acquirente non paga nulla. Il resto però rimane.
      </P>
      <Tabulka
        hlavicka={['Voce', 'Chi paga', 'Nota']}
        radky={[
          ['Tassa amministrativa per l’iscrizione al catasto', 'di solito l’acquirente', 'secondo la tabella delle tasse amministrative'],
          ['Servizi legali e deposito fiduciario', 'spesso divisi', 'deposito presso avvocato, notaio o banca'],
          ['Perizia dell’immobile per la banca', 'l’acquirente', 'con il mutuo sempre'],
          ['Provvigione dell’agenzia immobiliare', 'secondo il contratto', 'verifica chi la paga prima di firmare la prenotazione'],
          ['Messa in condizione di affittare', 'l’acquirente', 'la voce più sottovalutata'],
          ['Arredamento', 'l’acquirente', 'lavatrice, frigorifero, letti per un appartamento arredato'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Le ultime due voci sono decisive. Un appartamento «subito abitabile» secondo l’annuncio lo è
          sempre, e dopo la consegna scopri che bisogna tinteggiare, cambiare i miscelatori e comprare gli
          elettrodomestici. In un appartamento più vecchio metti in conto più centinaia di migliaia di
          corone che decine.
        </p>
      </Ramecek>

      <H2 id="svj">Cosa verificare sull’edificio e sull’associazione dei proprietari</H2>
      <P>
        Con un’unità in un edificio non compri solo l’appartamento, ma anche una quota delle parti comuni,
        e con essa una quota di ciò che aspetta l’edificio. È la parte che chi compra per sé liquida in
        fretta e che nell’investimento si ritorce contro.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Lo stato del fondo riparazioni.</strong> Quanto c’è dentro e quanto si raccoglie ogni anno.
          Un fondo vuoto in un edificio degli anni Sessanta significa che qualcuno dovrà pagare, e quel
          qualcuno sarai tu.
        </Polozka>
        <Polozka>
          <strong>Gli investimenti previsti.</strong> I verbali delle assemblee degli ultimi due o tre anni.
          Sostituzione dell’ascensore, tetto, cappotto termico, impianti in programma. L’aumento del
          contributo al
          <OdkazHeslo slug="fond-oprav"> fondo riparazioni</OdkazHeslo> va a carico del tuo rendimento,
          all’inquilino non lo puoi riaddebitare.
        </Polozka>
        <Polozka>
          <strong>I debiti dei proprietari.</strong> Un edificio in cui un terzo dei proprietari non paga non
          ha soldi per le riparazioni e gli altri devono coprire. Chiedi direttamente al comitato direttivo.
        </Polozka>
        <Polozka>
          <strong>Il prestito dell’associazione.</strong> Molti edifici hanno un prestito per la
          ristrutturazione. La rata fa parte del pagamento mensile e durerà ancora per anni.
        </Polozka>
        <Polozka>
          <strong>Le regole sulla locazione.</strong> L’<OdkazHeslo slug="svj">associazione dei proprietari (SVJ)</OdkazHeslo> non
          può vietarti di affittare l’appartamento, ma il regolamento condominiale può limitare l’alloggio
          di breve durata o l’uso degli spazi comuni. Leggilo.
        </Polozka>
      </Seznam>

      <H2 id="pravni">Controllo legale prima della firma</H2>
      <P>
        L’estratto del catasto immobiliare (výpis z katastru nemovitostí) scaricalo da solo e leggilo tutto,
        in particolare le parti C e D del foglio di proprietà (list vlastnictví).
      </P>
      <Tabulka
        hlavicka={['Cosa cercare', 'Perché']}
        radky={[
          ['Ipoteca (zástavní právo)', 'deve essere cancellata o gestita tramite deposito fiduciario'],
          ['Pignoramento, insolvenza', 'la vendita può essere nulla'],
          ['Servitù (věcné břemeno)', 'diritto di abitazione vitalizio di un estraneo nell’appartamento'],
          ['Diritto di prelazione', 'un comproprietario può avere la precedenza'],
          ['Annotazione di un procedimento avviato', 'qualcosa sta succedendo e non è ancora concluso'],
          ['Corrispondenza di superficie e disposizione', 'ciò che è nell’annuncio non è detto che sia nel catasto'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Il prezzo di acquisto invialo solo a un <strong>deposito fiduciario</strong> (úschova), presso un
          avvocato, un notaio o una banca. Mai direttamente al venditore prima dell’iscrizione al catasto.
          La commissione per il deposito è una frazione del prezzo dell’appartamento e risolve proprio la
          situazione in cui tra la firma e l’iscrizione qualcosa va storto.
        </p>
      </Ramecek>

      <H2 id="stav">Stato tecnico e cosa conviene</H2>
      <P>
        Nella locazione vale una logica diversa rispetto all’abitazione propria: l’investimento deve
        ripagarsi con il canone o con un tempo più breve per trovare l’inquilino. Altrimenti è una spesa,
        non un investimento.
      </P>
      <Tabulka
        hlavicka={['Intervento', 'Si ripaga?']}
        radky={[
          ['Tinteggiare', 'quasi sempre: l’appartamento appare diverso in foto e alla visita'],
          ['Riparare ciò che non funziona', 'sempre: altrimenti lo risolvi al primo guasto, spendendo di più'],
          ['Sostituire i vecchi elettrodomestici', 'di solito sì, soprattutto nei risparmi sui reclami'],
          ['Bagno nuovo in un appartamento vecchio', 'a volte: alza il canone e la cerchia di interessati'],
          ['Cucina di lusso in un palazzo prefabbricato', 'piuttosto no: l’inquilino non la pagherà di più'],
          ['Riscaldamento a pavimento, casa smart', 'no: l’inquilino non lo apprezza'],
        ]}
      />
      <P>
        Non dimenticare le <OdkazClanek slug="povinne-revize">revisioni obbligatorie</OdkazClanek>. In un
        appartamento con il gas ti servono rapporti di revisione validi ancora prima che l’inquilino entri,
        e impianti vecchi possono significare una spesa imprevista già nel primo anno.
      </P>

      <H2 id="vypocet">Fai i conti prima di firmare</H2>
      <P>
        Il contratto di prenotazione si firma in fretta e spesso sotto pressione. Una tabella prima di
        firmarlo ti risparmia anni a spiegare perché i conti non tornano.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Scopri il canone reale</strong>, non quello degli annunci. L’annuncio è un’offerta, non un
          affare concluso. Come si determina lo spiega
          l’articolo <OdkazClanek slug="vyse-najemneho">sull’importo del canone</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Somma il prezzo d’acquisto comprensivo di tutto</strong> quanto visto nel capitolo sui costi.
        </Polozka>
        <Polozka>
          <strong>Somma i costi annui</strong>: imposta sugli immobili (daň z nemovitých věcí),
          assicurazione, fondo riparazioni, revisioni, riserva per le riparazioni, e aggiungi lo sfitto.
        </Polozka>
        <Polozka>
          <strong>Calcola il rendimento netto</strong> e confrontalo con quanto ti dà un conto deposito.
          Procedura e formule sono nell’articolo
          sul <OdkazClanek slug="vynos-z-pronajmu">rendimento della locazione</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Calcola l’imposta.</strong> Spese effettive contro forfait le calcola il
          <OdkazKalkulacka slug="dan-z-pronajmu"> calcolatore dell’imposta sull’affitto</OdkazKalkulacka>,
          gli ammortamenti il <OdkazKalkulacka slug="odpisy-nemovitosti">calcolatore degli ammortamenti</OdkazKalkulacka>.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Bilocale (2+kk) da 4.200.000 CZK, canone di 16.000 CZK. Sul prezzo di compravendita il rendimento
          lordo è del 4,6 %.<br />
          Aggiungendo 280.000 CZK di costi accessori e arredamento, il prezzo d’acquisto è di 4.480.000 CZK
          e il rendimento lordo scende al 4,3 %. Tolti 36.000 CZK di costi annui, un mese vuoto ogni tre anni
          e un’imposta di 22.608 CZK, restano 128.059 CZK.<br />
          Rendimento netto del <strong>2,9 %</strong>: può ancora convenire, ma è un numero diverso dal
          4,6 % con cui ci sei entrato.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Appena compri l’appartamento, inseriscilo in Housio con il prezzo d’acquisto e il costo della
          ristrutturazione. Sembra un dettaglio, ma sono esattamente i dati che ti serviranno per gli
          ammortamenti e un giorno alla vendita, e fra cinque anni non li troverai più da nessuna parte.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 ottobre 2026" zdroje={META.zdroje} />
    </>
  )
}
