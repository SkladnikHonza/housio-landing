import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dane-z-pronajmu',
  nadpis: 'Tasse sull’affitto in Repubblica Ceca: forfait del 30 % o spese effettive?',
  perex: 'Calcolato su un appartamento concreto: quando conviene il forfait, quando vincono ammortamenti e interessi del mutuo, quali sono i termini per la dichiarazione e cosa conservare tutto l’anno.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 11,
  sekce: [
    { id: 'kdy', nadpis: 'Quando devi presentare la dichiarazione e entro quando' },
    { id: 'paragraf', nadpis: 'Locazione ai sensi del § 9, non attività d’impresa' },
    { id: 'pausal', nadpis: 'Forfait del 30 % con tetto di 600.000 CZK' },
    { id: 'skutecne', nadpis: 'Spese effettive: cosa puoi dedurre' },
    { id: 'odpisy', nadpis: 'Ammortamenti: la voce che il forfait non raggiunge mai' },
    { id: 'srovnani', nadpis: 'Confronto su un solo appartamento' },
    { id: 'omyly', nadpis: 'Quattro errori che costano denaro' },
    { id: 'doklady', nadpis: 'Cosa conservare tutto l’anno' },
  ],
  faq: [
    {
      otazka: 'Sull’affitto si pagano contributi previdenziali e sanitari?',
      odpoved: 'No. I redditi da locazione ai sensi del § 9 non entrano nelle basi imponibili per i contributi previdenziali né per quelli sanitari. Proprio per questo di solito non conviene gestire la locazione come attività d’impresa: lì i contributi si potrebbero dover pagare.',
    },
    {
      otazka: 'Posso alternare ogni anno forfait e spese effettive?',
      odpoved: 'Il metodo lo scegli per l’intero periodo d’imposta e non si può cambiare durante l’anno. Tra un anno e l’altro puoi passare dall’uno all’altro, ma il passaggio ha effetti fiscali, tipicamente una rettifica della base imponibile. Calcolalo in anticipo, idealmente con un consulente fiscale.',
    },
    {
      otazka: 'In quanti anni si ammortizza un appartamento?',
      odpoved: 'L’appartamento e il condominio rientrano nel quinto gruppo di ammortamento, cioè 30 anni. Con l’ammortamento lineare il primo anno si applica una percentuale più bassa del prezzo d’acquisto e negli anni successivi un importo fisso.',
    },
    {
      otazka: 'Si paga la tassa sul canone che l’inquilino non ha pagato?',
      odpoved: 'Per la persona fisica con redditi ai sensi del § 9 si tassa ciò che ti è effettivamente arrivato nell’anno. Il canone dovuto ma non pagato non lo tassi. Se l’inquilino lo salda più tardi, lo tassi nell’anno in cui è arrivato il pagamento.',
    },
    {
      otazka: 'Per affittare un appartamento mi serve una licenza commerciale?',
      odpoved: 'Per una normale locazione a lungo termine no. Ma appena all’abitazione aggiungi servizi come pulizie, cambio della biancheria o reception, tipicamente nella locazione breve tramite piattaforme, si tratta di un servizio di alloggio che richiede l’autorizzazione commerciale (živnostenské oprávnění).',
    },
  ],
  zdroje: ['§ 9 e § 38g della legge sulle imposte sui redditi', 'informazioni dell’Amministrazione finanziaria ceca (Finanční správa)'],
}

export default function DaneZPronajmu() {
  return (
    <>
      <Perex>
        Il reddito dalla locazione di un appartamento si tassa ai sensi del <Zakon>§ 9 della legge sulle imposte sui redditi</Zakon> (zákon o daních z příjmů).
        La decisione che ti costa più denaro è una sola: se applicare il forfait del 30 % o le spese
        effettive. Per un appartamento con mutuo la differenza può essere tranquillamente di decine di
        migliaia di corone all’anno.
      </Perex>

      <Shrnuti>
        <li>Sull’affitto ai sensi del § 9 non si pagano contributi previdenziali né sanitari.</li>
        <li>Il forfait è il 30 % dei redditi, al massimo 600.000 CZK: si sfrutta per intero fino a un reddito di 2 milioni all’anno.</li>
        <li>Le spese effettive vincono quasi sempre, se hai un mutuo o ammortizzi.</li>
        <li>Si tassa ciò che ti è davvero arrivato, non ciò che hai richiesto.</li>
        <li>Il termine è di tre mesi dalla fine dell’anno, quattro per via elettronica, sei con un consulente.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Quando devi presentare la dichiarazione e entro quando</H2>
      <P>
        Due soglie da cui lo capisci:
      </P>
      <Seznam>
        <Polozka>
          <strong>Sei lavoratore dipendente</strong> e in più hai redditi da locazione superiori a <strong>20.000 CZK</strong> all’anno?
          Presenti la dichiarazione dei redditi e il datore di lavoro non ti farà il conguaglio annuale.
        </Polozka>
        <Polozka>
          <strong>Non sei lavoratore dipendente</strong>? Conta il reddito annuo complessivo: la
          dichiarazione si presenta quando supera <strong>50.000 CZK</strong>.
        </Polozka>
      </Seznam>
      <Tabulka
        hlavicka={['Come presenti', 'Termine', 'Per chi']}
        radky={[
          ['Su carta', '3 mesi dalla fine dell’anno (di regola 1° aprile)', 'Chi non ha la casella dati (datová schránka)'],
          ['Per via elettronica', '4 mesi (di regola inizio maggio)', 'Tramite casella dati o portale'],
          ['Tramite consulente fiscale', '6 mesi (di regola 1° luglio)', 'La procura va depositata in tempo'],
        ]}
      />
      <P>
        Se il termine cade di sabato, domenica o in un giorno festivo, slitta al primo giorno
        lavorativo successivo: per questo la scadenza elettronica a volte è il 2 e altre volte il 4 maggio.
      </P>

      <H2 id="paragraf">Locazione ai sensi del § 9, non attività d’impresa</H2>
      <P>
        La normale locazione a lungo termine di un appartamento è reddito da locazione ai sensi del § 9.
        Non è attività d’impresa, non ti serve l’autorizzazione commerciale e non paghi contributi. Il
        confine si sposta nel momento in cui all’abitazione aggiungi servizi: pulizie, cambio della
        biancheria, reception, soggiorni brevi di ospiti. Allora si tratta a tutti gli effetti di un
        servizio di alloggio ai sensi del § 7, come spiego
        nell’articolo <OdkazClanek slug="kratkodoby-pronajem">sulla locazione breve</OdkazClanek>.
      </P>

      <H2 id="pausal">Forfait del 30 % con tetto di 600.000 CZK</H2>
      <P>
        Dai redditi deduci il 30 %, ma al massimo 600.000 CZK all’anno. Il tetto si sfrutta per intero
        con un reddito di 2 milioni di corone all’anno; oltre questa soglia il forfait non cresce più. Non
        devi documentare nulla né conservare scontrini e tieni solo la registrazione dei redditi.
      </P>
      <P>
        Il forfait ha senso per un appartamento senza mutuo, che hai ereditato o estinto da tempo e in
        cui l’anno scorso non hai fatto riparazioni. Ma appena hai un ammortamento o degli interessi, di
        solito perde.
      </P>

      <H2 id="skutecne">Spese effettive: cosa puoi dedurre</H2>
      <Seznam>
        <Polozka><strong>Ammortamenti</strong> dell’appartamento: la voce più grande, vedi sotto.</Polozka>
        <Polozka><strong>Interessi del mutuo</strong> per l’acquisto dell’appartamento affittato (non il capitale, solo gli interessi).</Polozka>
        <Polozka><strong>Riparazioni e manutenzione</strong>: tinteggiatura, riparazione della caldaia, sostituzione del miscelatore.</Polozka>
        <Polozka><strong>Assicurazione</strong> dell’immobile e della responsabilità civile.</Polozka>
        <Polozka><strong>Imposta sugli immobili</strong> (daň z nemovitých věcí) per l’appartamento affittato.</Polozka>
        <Polozka><strong>Contributi al fondo riparazioni</strong> (fond oprav) nella misura in cui coprono costi di riparazione e gestione.</Polozka>
        <Polozka><strong>Compenso dell’amministratore</strong>, provvigione dell’agenzia per la mediazione della locazione, inserzioni.</Polozka>
        <Polozka><strong>Commissioni bancarie</strong> per il conto dedicato alla locazione, spese postali, spese di viaggio verso l’appartamento.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Un miglioramento tecnico (technické zhodnocení) non è una riparazione.</strong> Una
          cucina nuova, il cappotto termico o la ristrutturazione del bagno non si mettono in spesa tutti
          in una volta: aumentano il prezzo d’acquisto e si ammortizzano. La soglia è di 80.000 CZK per
          periodo d’imposta su un singolo bene.
        </p>
      </Ramecek>
      <P>
        L’analisi dettagliata delle singole voci e dei giustificativi è nell’articolo
        sulle <OdkazClanek slug="vydaje-z-pronajmu">spese effettive della locazione</OdkazClanek>.
      </P>

      <H2 id="odpisy">Ammortamenti: la voce che il forfait non raggiunge mai</H2>
      <P>
        L’appartamento rientra nel quinto gruppo di ammortamento, quindi si ammortizza in 30 anni. Il
        valore di partenza è il prezzo d’acquisto dell’appartamento; il valore del terreno non si
        ammortizza, quindi per una casa unifamiliare il prezzo va suddiviso.
      </P>
      <Ramecek druh="priklad">
        <p>
          Appartamento acquistato per 2.400.000 CZK. Con l’ammortamento lineare la quota annua negli
          anni successivi è di circa <strong>80.000 CZK</strong>. Di tanto ti si riduce ogni anno la base
          imponibile senza che tu paghi nulla: i soldi li hai spesi all’acquisto.
        </p>
      </Ramecek>
      <P>
        Se hai acquistato l’appartamento molto prima di iniziare ad affittarlo, esistono regole
        particolari per determinare il valore di partenza. È esattamente una domanda da fare al
        commercialista: la differenza nell’ammortamento può essere notevole e un valore di partenza
        sbagliato te lo porti dietro per trent’anni.
      </P>

      <H2 id="srovnani">Confronto su un solo appartamento</H2>
      <Ramecek druh="priklad">
        <p>
          <strong>Canone di 20.000 CZK al mese, quindi 240.000 CZK all’anno.</strong>
        </p>
        <p>
          <strong>Forfait:</strong> spese 72.000 CZK, base imponibile 168.000 CZK, imposta 15 % =
          <strong> 25.200 CZK</strong>.
        </p>
        <p>
          <strong>Spese effettive:</strong> ammortamento 80.000 + interessi del mutuo 48.000 + riparazioni 25.000
          + assicurazione 4.000 + imposta sugli immobili 1.500 = 158.500 CZK. Base imponibile 81.500 CZK,
          imposta 15 % = <strong>12.225 CZK</strong>.
        </p>
        <p>
          Differenza di <strong>12.975 CZK all’anno</strong>, cioè quasi sette canoni mensili in dieci anni.
        </p>
      </Ramecek>
      <P>
        L’aliquota è del 15 % per la parte della base imponibile fino a 36 volte il salario medio e del
        23 % oltre questa soglia. Con un solo appartamento in affitto di solito all’aliquota più alta non
        arrivi, a meno che tu non abbia anche un reddito elevato da lavoro dipendente.
      </P>

      <H2 id="omyly">Quattro errori che costano denaro</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Gli acconti per i servizi (zálohy na služby) non sono un tuo reddito</strong>, se li
          incassi soltanto, con essi paghi i fornitori e a fine anno fai il rendiconto. Il reddito è il canone.
        </Polozka>
        <Polozka>
          <strong>Il deposito cauzionale (jistota) non è un reddito</strong>: è un anticipo restituibile.
          Diventa reddito solo nel momento in cui ne trattieni legittimamente una parte.
        </Polozka>
        <Polozka>
          <strong>Il canone non pagato non lo tassi.</strong> Si tassa ciò che ti è effettivamente arrivato nell’anno.
        </Polozka>
        <Polozka>
          <strong>Forfait non significa nessuna registrazione.</strong> L’importo dei redditi devi comunque
          saperlo dimostrare, tipicamente con l’estratto conto.
        </Polozka>
      </Seznam>

      <H2 id="doklady">Cosa conservare tutto l’anno</H2>
      <Seznam>
        <Polozka>il riepilogo dei pagamenti ricevuti per mese e per appartamento,</Polozka>
        <Polozka>le fatture per riparazioni e manutenzione con data e fornitore,</Polozka>
        <Polozka>il rendiconto annuale dei servizi e il rendiconto dell’associazione dei proprietari (společenství vlastníků),</Polozka>
        <Polozka>la certificazione della banca sugli interessi pagati,</Polozka>
        <Polozka>le polizze assicurative e la ricevuta di pagamento dell’imposta sugli immobili,</Polozka>
        <Polozka>il contratto di compravendita e i documenti sui miglioramenti tecnici, per gli ammortamenti.</Polozka>
      </Seznam>
      <P>
        I documenti si conservano a lungo: per i pagamenti legati all’IVA si tratta di dieci anni dalla
        fine del periodo d’imposta in cui è avvenuto il pagamento. In pratica significa non cancellare nulla.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio sa scaricare un unico foglio di calcolo con tutto ciò che hai sull’immobile per l’intero
          periodo: pagamenti ricevuti per mese, spese con fornitori e categorie, contratti, assicurazioni
          e revisioni. Il commercialista riceve così la base per la dichiarazione con un clic, invece di
          ricomporla da e-mail ed estratti conto. E poiché si registra ciò che è arrivato davvero, i numeri
          corrispondono a ciò che va tassato.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          Non vuoi fare i conti a mano? Usa il <OdkazKalkulacka slug="dan-z-pronajmu">calcolatore dell’imposta sull’affitto</OdkazKalkulacka>:
          calcola direttamente nel browser, non invia nulla da nessuna parte.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 ottobre 2026" zdroje={META.zdroje} />
    </>
  )
}
