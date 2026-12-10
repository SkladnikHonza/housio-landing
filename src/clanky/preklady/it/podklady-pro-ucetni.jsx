import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'podklady-pro-ucetni',
  nadpis: 'Documenti per il commercialista in Repubblica Ceca: le locazioni dell’anno senza caos',
  perex: 'Entrate per appartamento e per mese, canone separato dagli acconti, spese con documenti, ammortamenti, interessi del mutuo e quote di comproprietà. Cosa serve al commercialista per la dichiarazione sulla locazione, come metterlo in un’unica tabella ed entro quando inviarlo.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-potrebuje', nadpis: 'Cosa deve sapere il commercialista' },
    { id: 'prijmy', nadpis: 'Entrate: canone da una parte, acconti dall’altra' },
    { id: 'vydaje', nadpis: 'Spese, ammortamenti e interessi' },
    { id: 'vlastnici', nadpis: 'Comproprietari e coniugi' },
    { id: 'tabulka', nadpis: 'Come costruire la tabella' },
    { id: 'chyby', nadpis: 'Gli errori più frequenti' },
    { id: 'terminy', nadpis: 'Scadenze ed e-mail al commercialista' },
  ],
  faq: [
    {
      otazka: 'Gli acconti per i servizi rientrano nei redditi da locazione?',
      odpoved: 'Di regola no. Secondo l’interpretazione dell’Amministrazione finanziaria ceca (istruzione GFŘ D-59) gli acconti che il locatore si limita a girare ai fornitori e dopo un anno rendiconta con i costi effettivi non si includono nei redditi, e i costi di questi servizi non sono una spesa. Diverso è il caso di un forfait per i servizi senza rendiconto o dei servizi che fornisci tu stesso.',
    },
    {
      otazka: 'Entro quando devo dare i documenti al commercialista, se la dichiarazione la presenta un consulente fiscale?',
      odpoved: 'Con un consulente il termine di legge è di sei mesi dalla fine dell’anno, per il 2026 quindi entro il 1° luglio 2027. La dichiarazione però deve presentarla davvero il consulente a cui hai dato la procura. La data per i documenti concordala con lui, di solito vuole avere tutto al più tardi a maggio.',
    },
    {
      otazka: 'La procura per il consulente deve essere all’ufficio delle imposte entro il 1° aprile?',
      odpoved: 'Dal 2021 non più. Il termine prolungato vale se non presenti la dichiarazione nel termine ordinario e poi la presenta il consulente a cui hai dato la procura. La procura però firmala per tempo e non lasciarla all’ultimo momento, il consulente deve poterci contare.',
    },
    {
      otazka: 'Come si tassa la locazione di un appartamento in comunione dei beni tra coniugi?',
      odpoved: 'I redditi da locazione dei beni in comunione tra coniugi, secondo il § 9 comma 2 della legge sulle imposte sui redditi, si tassano solo in capo a uno dei due. I coniugi scelgono chi sarà, e questi dichiara tutte le entrate e le spese. In caso di comproprietà per quote, entrate e spese si dividono secondo le quote.',
    },
    {
      otazka: 'Basta mandare al commercialista gli estratti conto della banca?',
      odpoved: 'Come documento sì, come base di lavoro no. Dall’estratto non capisce quale pagamento appartiene a quale appartamento, quanto è canone e quanto acconti e se non si tratta di un deposito restituito. Il commercialista deve poi ricostruirlo da solo e tu lo paghi per questo.',
    },
  ],
  zdroje: [
    '§ 9 e § 12 della legge n. 586/1992 Racc., sulle imposte sui redditi',
    '§ 136 della legge n. 280/2009 Racc., codice di procedura tributaria',
    'istruzione della Direzione generale delle finanze GFŘ D-59 (interpretazione sugli acconti per i servizi nella locazione)',
  ],
}

export default function PodkladyProUcetni() {
  return (
    <>
      <Perex>
        Il commercialista (účetní) ti fa la dichiarazione sulla locazione in un’ora, oppure in tre. La
        differenza non sta in quanto è bravo, ma in cosa gli mandi. Una scatola di scontrini e un estratto
        conto significano che dovrà cercare, fare domande e fartelo pagare. Una tabella per appartamento e
        per mese con i documenti allegati significa che deve solo controllare e compilare.
      </Perex>

      <Shrnuti>
        <li>Metti le entrate per appartamento e per mese e separa il canone dagli acconti per i servizi.</li>
        <li>Spese con documenti, prezzo di acquisto dell’appartamento per gli ammortamenti e attestazione della banca sugli interessi.</li>
        <li>Scrivi chi è il proprietario e con quale quota. Per i coniugi, chi dei due tasserà la locazione.</li>
        <li>Con un consulente fiscale hai tempo per la dichiarazione del 2026 fino al 1° luglio 2027, ma i documenti li vuole prima.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-potrebuje">Cosa deve sapere il commercialista</H2>
      <P>
        I redditi da locazione di un appartamento sono <OdkazHeslo slug="prijem-podle-paragrafu-9">redditi ai sensi del § 9</OdkazHeslo> della
        legge sulle imposte sui redditi. Il commercialista deve calcolarne la base imponibile parziale e
        per farlo deve conoscere le risposte ad alcune domande. Più ne riceve subito, meno domande farà:
      </P>
      <Seznam cislovany>
        <Polozka><strong>Quali appartamenti</strong> hai affittato nell’anno, da quando e fino a quando. Anche i mesi vuoti.</Polozka>
        <Polozka><strong>Quanto ti è arrivato davvero</strong> di canone, per appartamento e per mese.</Polozka>
        <Polozka><strong>Come gestisci i servizi:</strong> acconti con rendiconto annuo, forfait, oppure l’inquilino paga le utenze da solo.</Polozka>
        <Polozka><strong>Quali spese</strong> hai e con cosa le documenti.</Polozka>
        <Polozka><strong>Quando e a quanto</strong> hai acquistato l’appartamento e se si ammortizza. Per un appartamento nuovo il contratto di acquisto.</Polozka>
        <Polozka><strong>Gli interessi del mutuo</strong> per l’acquisto dell’appartamento, con l’attestazione della banca.</Polozka>
        <Polozka><strong>Chi è il proprietario</strong> e se hai un comproprietario.</Polozka>
        <Polozka><strong>Cosa è cambiato</strong> rispetto all’anno scorso: nuovo appartamento, vendita, ristrutturazione, nuovo inquilino.</Polozka>
      </Seznam>
      <P>
        Da questo il commercialista decide anche se quest’anno ti conviene di più la
        <OdkazHeslo slug="vydajovy-pausal"> deduzione forfettaria</OdkazHeslo> (výdajový paušál) del 30 %
        o le <OdkazHeslo slug="skutecne-vydaje">spese effettive</OdkazHeslo> (skutečné výdaje). Senza
        numeri non lo sa nemmeno lui.
      </P>

      <H2 id="prijmy">Entrate: canone da una parte, acconti dall’altra</H2>
      <P>
        Si tassa ciò che ti è davvero arrivato nell’anno, non ciò che l’inquilino ti doveva. Il canone
        pagato a gennaio 2027 per dicembre 2026 rientra nei redditi del 2027. Il commercialista deve
        quindi vedere quando il pagamento è arrivato davvero, non solo quanto era dovuto.
      </P>
      <H3>Gli acconti per i servizi</H3>
      <P>
        Qui nascono più dubbi. L’Amministrazione finanziaria ceca (Finanční správa) nella sua
        interpretazione (istruzione GFŘ D-59) dice che gli
        <OdkazHeslo slug="zalohy-na-sluzby"> acconti per i servizi</OdkazHeslo> che incassi, con cui paghi i
        fornitori e che dopo un anno rendiconti con i costi effettivi, non li includi nei redditi. I costi
        di questi servizi allora non sono nemmeno una tua spesa. Entrambi restano fuori dalla
        dichiarazione.
      </P>
      <Seznam>
        <Polozka>
          <strong>Acconti con rendiconto annuo:</strong> non rientrano nei redditi, ma il commercialista
          vuole vedere che li tieni separati dal canone. L’eccedenza che restituisci all’inquilino e il
          conguaglio che lui paga riguardano i servizi, non il canone.
        </Polozka>
        <Polozka>
          <strong>Forfait per i servizi senza rendiconto:</strong> non si tratta più di acconti. Di solito
          si considera parte del reddito e i costi dei servizi come spesa. Come farlo esattamente nel tuo
          caso lo decide il commercialista.
        </Polozka>
        <Polozka>
          <strong>Servizi che fornisci tu stesso</strong> (per esempio pulizie o internet a un prezzo che
          stabilisci tu): secondo la stessa istruzione gli acconti per questi sono un tuo reddito.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Se in tabella hai solo «arrivati 18.500 CZK», il commercialista non sa quanto di questo è
          canone. Manda il dettaglio: canone 13.000 CZK, acconti 5.500 CZK. Il dettaglio risulta dalla
          richiesta di pagamento nel contratto o dalla <OdkazHeslo slug="evidencni-list">scheda di registrazione</OdkazHeslo> (evidenční list).
        </p>
      </Ramecek>
      <H3>Cosa non rientra nei redditi</H3>
      <Seznam>
        <Polozka><strong>Il deposito.</strong> È un <OdkazHeslo slug="jistota">deposito cauzionale</OdkazHeslo> (jistota) da restituire. Diventa reddito solo la parte che trattieni legittimamente, per esempio per canoni non pagati.</Polozka>
        <Polozka><strong>Le eccedenze restituite</strong> dal condominio o dai fornitori che spettano all’inquilino.</Polozka>
        <Polozka><strong>Il pagamento di un debito dell’anno precedente</strong> rientra nei redditi, ma dell’anno in cui è arrivato. Annotalo accanto, così il commercialista non si chiede perché a gennaio ti sono arrivati due pagamenti.</Polozka>
      </Seznam>

      <H2 id="vydaje">Spese, ammortamenti e interessi</H2>
      <P>
        Se applichi le spese effettive, una spesa senza documento non esiste. Per ognuna il commercialista
        ha bisogno di data, importo, appartamento a cui si riferisce e di cosa si trattava. Tipicamente:
      </P>
      <Seznam>
        <Polozka>riparazioni e manutenzione con fattura o scontrino,</Polozka>
        <Polozka>assicurazione dell’appartamento e della responsabilità civile del proprietario,</Polozka>
        <Polozka>imposta sugli immobili,</Polozka>
        <Polozka>pagamenti al condominio e compenso dell’amministratore (quali pagamenti al condominio siano spese lo valuta il commercialista),</Polozka>
        <Polozka>revisioni, annunci, spese di tenuta del conto dedicato alla locazione,</Polozka>
        <Polozka>arredamento dell’appartamento (lavatrice, frigorifero) con fattura.</Polozka>
      </Seznam>
      <P>
        I grandi lavori edilizi sono un caso a parte. Ciò che è una
        <OdkazHeslo slug="technicke-zhodnoceni"> miglioria tecnica</OdkazHeslo> (technické zhodnocení) non va
        tra le spese tutto in una volta, ma aumenta il prezzo di acquisto e si ammortizza. Dove passa il
        confine tra riparazione e miglioria lascialo valutare al commercialista. Mandagli quindi la
        fattura completa, non solo il totale.
      </P>
      <H3>Ammortamenti</H3>
      <P>
        L’<OdkazHeslo slug="odpis">ammortamento</OdkazHeslo> (odpis) è spesso la spesa più grande, e il
        forfait non ne tiene conto. Il commercialista ha bisogno del prezzo di acquisto
        dell’appartamento: contratto di acquisto, costi connessi all’acquisto e documenti di eventuali
        migliorie tecniche successive. Negli anni seguenti basta l’informazione che non è cambiato nulla e
        il valore residuo dell’anno precedente. Se affitti per il primo anno, scrivi da quando. Se avevi
        l’appartamento già prima di iniziare ad affittarlo, faglielo presente, perché il prezzo di
        partenza si determina allora in un altro modo. Una stima la fai nel <OdkazKalkulacka slug="odpisy-nemovitosti">calcolatore degli ammortamenti</OdkazKalkulacka>.
      </P>
      <H3>Interessi del mutuo</H3>
      <P>
        Sono spesa solo gli interessi del finanziamento per l’acquisto dell’appartamento affittato, non la
        quota capitale. La banca rilascia un’attestazione degli interessi pagati nell’anno solare, di
        solito a inizio anno e spesso solo nell’internet banking. Scaricala e allegala. Se un mutuo ha
        finanziato due appartamenti o anche la tua abitazione, scrivilo, perché gli interessi vanno poi
        divisi.
      </P>

      <H2 id="vlastnici">Comproprietari e coniugi</H2>
      <P>
        Chi è il proprietario cambia chi paga le tasse e quanto. Scrivilo al commercialista già nella
        prima frase, non quando te lo chiede.
      </P>
      <Tabulka
        hlavicka={['Situazione', 'Chi paga le tasse', 'Cosa serve al commercialista']}
        radky={[
          ['Appartamento in comunione dei beni tra coniugi', 'solo uno dei coniugi, tutte le entrate e le spese', 'chi di voi sarà'],
          ['Comproprietà per quote (per esempio fratelli)', 'ognuno per la sua quota', 'l’entità delle quote e se entrate e spese si dividono secondo esse'],
          ['L’appartamento è solo tuo', 'tu', 'niente in più'],
        ]}
      />
      <P>
        Per i coniugi lo dice il <Zakon>§ 9 comma 2 della legge sulle imposte sui redditi</Zakon>: i redditi
        da locazione dei beni in comunione si tassano solo in capo a uno dei due. Per i comproprietari
        vale il <Zakon>§ 12 comma 2 della legge sulle imposte sui redditi</Zakon>: se non dividono entrate e
        spese secondo le quote di comproprietà, possono applicare solo spese documentate, non il forfait.
        Se quindi tuo fratello incassa tutto il canone e tu paghi le riparazioni, dillo al commercialista
        in anticipo.
      </P>

      <H2 id="tabulka">Come costruire la tabella</H2>
      <P>
        Funziona meglio un’unica cartella di lavoro con tre fogli. Non deve essere bella, deve essere
        completa.
      </P>
      <H3>Foglio 1: entrate</H3>
      <Tabulka
        hlavicka={['Appartamento', 'Mese', 'Giorno di pagamento', 'Canone', 'Acconti per i servizi', 'Nota']}
        radky={[
          ['Bilocale Brno', 'gennaio 2026', '3 gennaio', '13.000', '5.500', ''],
          ['Bilocale Brno', 'febbraio 2026', '4 febbraio', '13.000', '5.500', ''],
          ['Bilocale Brno', 'gennaio 2026', '8 gennaio', '13.000', '5.500', 'saldo per dicembre 2025, rientra nei redditi 2026'],
          ['Monolocale Praga', 'marzo 2026', '5 marzo', '11.500', '3.000', 'primo mese di locazione'],
        ]}
      />
      <H3>Foglio 2: spese</H3>
      <Tabulka
        hlavicka={['Appartamento', 'Data', 'Fornitore', 'Cosa', 'Categoria', 'Importo', 'Documento']}
        radky={[
          ['Bilocale Brno', '14 marzo 2026', 'idraulico', 'sostituzione rubinetto', 'riparazione', '2.800', 'F2026-031.pdf'],
          ['Bilocale Brno', '20 maggio 2026', 'ufficio delle imposte', 'imposta sugli immobili', 'imposta', '1.940', 'estratto conto'],
          ['Monolocale Praga', '1 giugno 2026', 'assicurazione', 'assicurazione dell’appartamento', 'assicurazione', '3.200', 'polizza.pdf'],
        ]}
      />
      <H3>Foglio 3: una volta nella vita</H3>
      <P>
        Prezzo di acquisto e data di messa in uso di ogni appartamento, valore residuo dell’anno scorso,
        mutuo e quote dei proprietari. Questo foglio cambia di rado, ma il commercialista deve vederlo
        ogni volta.
      </P>
      <Ramecek druh="priklad">
        <p>
          Dai ai documenti un nome che permetta di trovarli in base alla tabella: <em>2026-03-14 Brno idraulico 2800.pdf</em>.
          Il commercialista non dovrà così aprire venti file chiamati <em>scan0001.pdf</em> per trovare una
          sola fattura.
        </p>
      </Ramecek>

      <H2 id="chyby">Gli errori più frequenti</H2>
      <Seznam cislovany>
        <Polozka><strong>Canone e acconti in un unico numero.</strong> Il commercialista allora o va a stima, o tassa anche gli acconti.</Polozka>
        <Polozka><strong>L’importo dovuto al posto dei pagamenti effettivi.</strong> Un inquilino che per tre mesi non ha pagato non ti ha portato canone e non si tassa.</Polozka>
        <Polozka><strong>Il deposito tra le entrate.</strong> Il deposito ricevuto non è reddito, quello restituito non è spesa.</Polozka>
        <Polozka><strong>L’intera rata del mutuo come spesa.</strong> La spesa è solo l’interesse.</Polozka>
        <Polozka><strong>Acquisti privati tra le spese.</strong> Il frigorifero per la tua cucina non va tra le spese solo perché è sulla stessa fattura.</Polozka>
        <Polozka><strong>Cambiamenti non comunicati.</strong> Un appartamento venduto, un nuovo inquilino o una ristrutturazione di cui il commercialista viene a sapere solo a giugno.</Polozka>
        <Polozka><strong>Documenti all’ultimo momento.</strong> Il consulente ha tempo fino a luglio, ma la sua scadenza la decide lui e a giugno nuovi clienti non ne prende più.</Polozka>
      </Seznam>

      <H2 id="terminy">Scadenze ed e-mail al commercialista</H2>
      <P>
        La dichiarazione per il 2026 si presenta entro il 1° aprile 2027 su carta ed entro il 3 maggio 2027
        elettronicamente. Se la presenta un consulente fiscale (daňový poradce), il termine si prolunga ai
        sensi del <Zakon>§ 136 comma 2 del codice di procedura tributaria</Zakon> a sei mesi dalla fine
        dell’anno, cioè fino al 1° luglio 2027.
      </P>
      <Seznam>
        <Polozka>
          <strong>Deve presentarla il consulente.</strong> Il termine prolungato vale solo per la
          dichiarazione presentata dal consulente a cui hai dato la procura. Per consulente qui si intende
          un consulente fiscale o un avvocato. Un commercialista senza questa abilitazione non te lo garantisce.
          Se chi ti prepara la dichiarazione si limita a prepararla e la presenti tu, il termine è il 1°
          aprile, oppure il 3 maggio in via elettronica.
        </Polozka>
        <Polozka>
          <strong>La procura non deve più essere all’ufficio entro il 1° aprile.</strong> Questa regola
          valeva fino al 2020. Oggi basta che tu non presenti la dichiarazione nel termine ordinario e che
          la presenti il consulente. La procura firmala comunque in primavera, così il consulente conta su
          di te.
        </Polozka>
        <Polozka>
          <strong>Manda i documenti prima di giugno.</strong> Un termine ragionevole è tra marzo e aprile.
          Non aspettare il rendiconto dei servizi del condominio. Gli acconti che rendiconti agli inquilini nella dichiarazione comunque non entrano.
        </Polozka>
      </Seznam>
      <P>
        Per sicurezza verifica i termini nel calendario fiscale dell’Amministrazione finanziaria. Cosa
        arriva quando a cavallo d’anno è nell’articolo sulla <OdkazClanek slug="uzaverka-roku-pronajimatele">chiusura
        dell’anno del locatore</OdkazClanek>, il confronto tra forfait e spese effettive nell’articolo
        sulle <OdkazClanek slug="dane-z-pronajmu">imposte sulla locazione</OdkazClanek> e nel
        <OdkazKalkulacka slug="dan-z-pronajmu"> calcolatore dell’imposta sulla locazione</OdkazKalkulacka>.
        Quali spese puoi dedurre lo spiega l’articolo
        sulle <OdkazClanek slug="vydaje-z-pronajmu">spese effettive</OdkazClanek>, come impostare gli
        acconti per l’anno successivo l’articolo sugli <OdkazClanek slug="zalohy-na-sluzby">acconti per i servizi</OdkazClanek>.
      </P>
      <Ramecek druh="vzor">
        <p>
          <strong>Oggetto:</strong> Documenti per la dichiarazione 2026 – locazione di appartamenti
        </p>
        <p>
          Buongiorno, le invio i documenti relativi ai redditi da locazione per il 2026. In allegato trova
          una tabella con tre fogli (entrate per appartamento e per mese, spese con riferimento ai
          documenti, prezzi di acquisto e mutuo), una cartella con i documenti e l’attestazione della banca
          sugli interessi.
        </p>
        <p>
          Affitto due appartamenti: bilocale a Brno tutto l’anno, monolocale a Praga dal 1° marzo 2026
          (acquistato a febbraio, contratto di acquisto in allegato). Per entrambi incasso acconti per i
          servizi e li rendiconto, in tabella sono separati dal canone. L’appartamento di Brno lo abbiamo
          con mia moglie in comunione dei beni, lo dichiarerò io. Altri cambiamenti rispetto all’anno
          scorso non ce ne sono.
        </p>
        <p>
          La prego di confrontare il forfait e le spese effettive. Le invio la procura firmata. Se manca
          qualcosa, mi faccia sapere. Grazie.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Housio tiene per ogni appartamento i pagamenti mensili con una richiesta in cui canone e acconti
          sono separati, e le spese con fattura, fornitore e categoria. L’export in Excel mette pagamenti,
          spese, contratti, inquilini e assicurazioni in fogli separati, per l’intero portafoglio o per un
          solo appartamento. La tabella per il commercialista non devi quindi comporla a mano.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 dicembre 2026" zdroje={META.zdroje} />
    </>
  )
}
