import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'hypoteka-na-investicni-byt',
  nadpis: 'Mutuo per un appartamento da investimento in Repubblica Ceca: cosa cambia da aprile 2026',
  perex: 'La Banca nazionale ceca ha raccomandato alle banche limiti più severi per i mutui da investimento: LTV 70% e DTI 7. Cosa significa per il terzo appartamento, cosa conta come mutuo da investimento e perché, fiscalmente, l’interesse è una cosa diversa dalla rata.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'limity', nadpis: 'Quali limiti valgono oggi' },
    { id: 'investicni', nadpis: 'Che cos’è un mutuo da investimento' },
    { id: 'doporuceni', nadpis: 'Una raccomandazione non è un divieto' },
    { id: 'prijem', nadpis: 'La banca conta il canone come reddito?' },
    { id: 'dane', nadpis: 'Gli interessi sì, la rata no' },
    { id: 'rizika', nadpis: 'Cosa temere con la leva' },
  ],
  faq: [
    {
      otazka: 'Quali limiti per i mutui sono vincolanti oggi?',
      odpoved: 'È vincolante solo il tetto dell’LTV: 80% del valore dell’immobile ipotecato, 90% per i richiedenti sotto i 36 anni che finanziano la propria abitazione. Gli indicatori DTI e DSTI restano disattivati per decisione del consiglio della Banca nazionale ceca, cioè senza un tetto vincolante.',
    },
    {
      otazka: 'Cosa ha raccomandato esattamente la Banca nazionale ceca per i mutui da investimento?',
      odpoved: 'Nel comunicato stampa del 27 novembre 2025 ha raccomandato ai finanziatori di applicare dal 1° aprile 2026, per i mutui ipotecari da investimento, un livello più prudente di LTV al 70% e DTI a 7. È una raccomandazione, non un regolamento vincolante, ma nella pratica le banche la seguono.',
    },
    {
      otazka: 'Quando un mutuo è da investimento secondo la Banca nazionale ceca?',
      odpoved: 'Secondo la definizione dello stesso comunicato, è un credito concesso per l’acquisto del terzo immobile residenziale o dei successivi, oppure per l’acquisto di un immobile residenziale destinato alla locazione. Quindi non conta solo la tua intenzione, ma anche quanti immobili possiedi già.',
    },
    {
      otazka: 'Posso dedurre gli interessi del mutuo dal reddito da locazione?',
      odpoved: 'Se applichi le spese effettive, sì: gli interessi del credito per l’acquisto dell’immobile locato sono una spesa fiscalmente deducibile. Il rimborso del capitale non è una spesa, riduce solo il debito. Con la deduzione forfettaria non puoi dedurre nulla in più, perché il forfait copre tutto.',
    },
    {
      otazka: 'La banca terrà conto del canone che riceverò dall’appartamento?',
      odpoved: 'Di solito in parte: le banche tipicamente riconoscono solo una quota del canone atteso, e spesso solo dopo aver visto un contratto di locazione firmato. Non contare sull’intero reddito di un appartamento non ancora affittato; per il primo appartamento da investimento metti in conto che dovrai sostenere il mutuo con gli altri redditi.',
    },
    {
      otazka: 'Devo prendere un mutuo se ho l’intera somma per l’appartamento?',
      odpoved: 'È una questione di confronto tra tasso d’interesse e rendimento, non c’è una risposta universale. Se il tasso è più basso del rendimento netto dell’appartamento, la leva aumenta il rendimento del tuo capitale. Se è più alto, lo riduce. E per ogni leva vale che amplifica anche le perdite.',
    },
  ],
  zdroje: [
    'Banca nazionale ceca (ČNB), comunicato stampa del 27 novembre 2025 (raccomandazione sui mutui ipotecari da investimento)',
    'Banca nazionale ceca (ČNB), fissazione dei limiti massimi degli indicatori di credito LTV, DTI e DSTI',
    '§ 24 della legge sulle imposte sui redditi',
  ],
}

export default function HypotekaNaInvesticniByt() {
  return (
    <>
      <Perex>
        Da aprile 2026 le banche sono più severe con i mutui da investimento. Non è una legge né un
        regolamento, ma una raccomandazione della Banca nazionale ceca (ČNB): nella pratica, però, è
        su questa base che i mutui vengono approvati.
      </Perex>

      <Shrnuti>
        <li>È vincolante solo l’LTV all’80% (90% sotto i 36 anni per la propria abitazione).</li>
        <li>DTI e DSTI restano disattivati, senza un tetto vincolante.</li>
        <li>Per i mutui da investimento la ČNB raccomanda LTV 70% e DTI 7 dal 1° aprile 2026.</li>
        <li>Da investimento = terzo appartamento o successivi, oppure appartamento destinato alla locazione.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="limity">Quali limiti valgono oggi</H2>
      <Tabulka
        hlavicka={['Indicatore', 'Cosa misura', 'Tetto vincolante']}
        radky={[
          ['LTV', 'credito ÷ valore dell’immobile ipotecato', '80%, per i richiedenti sotto i 36 anni per la propria abitazione 90%'],
          ['DTI', 'debito totale ÷ reddito netto annuo', 'disattivato, senza tetto vincolante'],
          ['DSTI', 'rate mensili ÷ reddito netto mensile', 'disattivato, senza tetto vincolante'],
        ]}
      />
      <P>
        Il fatto che DTI e DSTI non abbiano un tetto vincolante non significa che la banca non li
        calcoli. Li calcola, ma secondo regole proprie. La disattivazione significa solo che non è la
        ČNB a imporglieli.
      </P>

      <H2 id="investicni">Che cos’è un mutuo da investimento</H2>
      <P>
        La definizione della raccomandazione della ČNB è concreta e vale la pena leggerla, perché non
        riguarda solo chi si definisce «investitore». Un mutuo da investimento è un credito concesso:
      </P>
      <Seznam>
        <Polozka><strong>per l’acquisto del terzo immobile residenziale o dei successivi</strong>, oppure</Polozka>
        <Polozka><strong>per l’acquisto di un immobile residenziale destinato alla locazione.</strong></Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          È la prima condizione quella che sorprende. Hai l’appartamento in cui vivi, la casetta di
          campagna ereditata dalla nonna e compri un piccolo appartamento per tua figlia che va a
          studiare? È il terzo immobile residenziale, e secondo la raccomandazione la banca applicherà
          il limite più severo, anche se non si tratta di alcun investimento.
        </p>
      </Ramecek>
      <P>
        La differenza in pratica: con un mutuo normale metti il 20% del prezzo, con uno da investimento
        il 30%. Per un appartamento da 4.500.000 CZK sono 900.000 CZK contro 1.350.000 CZK: 450.000 CZK
        di capitale proprio in più.
      </P>

      <H2 id="doporuceni">Una raccomandazione non è un divieto</H2>
      <P>
        Nello stesso comunicato del 27 novembre 2025 la ČNB ha lasciato invariate le riserve di capitale
        e ha emesso i limiti per i mutui da investimento come <strong>raccomandazione</strong>, non come
        tetto vincolante. Lei stessa ha osservato che la vincolatività giuridica sarebbe fondamentale per
        condizioni di mercato uguali per tutti, cioè che la preferirebbe.
      </P>
      <P>
        Per te ne deriva una cosa pratica: <strong>le banche sono diverse</strong>. Ognuna applica la
        raccomandazione a modo suo e qualcuna può essere più disponibile. Ha quindi senso chiedere a più
        di una, e chiedere in modo concreto: «Considerate questo credito da investimento secondo la
        raccomandazione della ČNB?»
      </P>

      <H2 id="prijem">La banca conta il canone come reddito?</H2>
      <P>
        In parte e con cautela. Di solito la banca riconosce solo una quota del canone atteso e tiene il
        resto come riserva per i periodi sfitti e i costi. E spesso vuole vedere un contratto di locazione
        firmato, non una stima basata sugli annunci.
      </P>
      <P>
        Per il primo appartamento da investimento metti quindi in conto che dovrai sostenere il mutuo con
        i tuoi altri redditi. Solo per il successivo ti aiuterà lo storico dei pagamenti del primo, e lì
        conviene avere redditi documentati, non solo dichiarati.
      </P>
      <Ramecek druh="priklad">
        <p>
          Appartamento da 4.500.000 CZK, canone di 18.000 CZK al mese. La banca riconosce il 70% del
          canone, cioè 12.600 CZK. La rata di un mutuo di 3.150.000 CZK (LTV 70%) a 25 anni al 4,5% è di
          circa 17.500 CZK. La differenza di 4.900 CZK al mese devi sostenerla con i tuoi redditi, e
          questo con l’appartamento affittato.
        </p>
      </Ramecek>

      <H2 id="dane">Gli interessi sì, la rata no</H2>
      <P>
        È l’errore più frequente nella dichiarazione dei redditi da locazione. La rata del mutuo ha due
        componenti che, fiscalmente, si comportano in modo del tutto diverso.
      </P>
      <Tabulka
        hlavicka={['Componente della rata', 'Fiscalmente', 'Perché']}
        radky={[
          ['Interessi', 'spesa deducibile', 'sono il prezzo del denaro preso in prestito'],
          ['Capitale', 'non è una spesa', 'stai solo rimborsando un debito, il patrimonio resta tuo'],
          ['Commissioni di gestione del credito', 'spesa deducibile', 'sono legate al conseguimento del reddito'],
          ['Assicurazione dell’immobile', 'spesa deducibile', 'è legata al bene locato'],
        ]}
      />
      <P>
        Gli interessi puoi dedurli solo con le <OdkazHeslo slug="skutecne-vydaje">spese effettive</OdkazHeslo>.
        Con la <OdkazHeslo slug="vydajovy-pausal">deduzione forfettaria (výdajový paušál)</OdkazHeslo> il
        forfait comprende tutto e non deduci nulla in più, il che per un appartamento con mutuo di solito
        significa che il forfait non conviene. Le due varianti le confronta
        l’articolo <OdkazClanek slug="dane-z-pronajmu">sulle imposte sulla locazione</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Non confonderla con la deduzione degli interessi sul credito per le <strong>proprie esigenze
          abitative</strong> ai sensi del <Zakon>§ 15</Zakon>, che si sottraggono dalla base imponibile per
          la casa in cui si vive. Per un appartamento che affitti è un’altra cosa: gli interessi sono una
          spesa per il conseguimento del reddito ai sensi del <Zakon>§ 24</Zakon>.
        </p>
      </Ramecek>

      <H2 id="rizika">Cosa temere con la leva</H2>
      <P>
        Il mutuo amplifica il risultato in entrambe le direzioni. Ecco cosa succede quando qualcosa va storto:
      </P>
      <Seznam>
        <Polozka>
          <strong>Appartamento vuoto.</strong> Il canone non arriva, la rata sì. Tre mesi senza inquilino
          in un appartamento la cui rata supera il canone significano prendere soldi da altre parti.
        </Polozka>
        <Polozka>
          <strong>Fine del periodo a tasso fisso.</strong> Il tasso cambia, la rata pure. Un appartamento
          che al 2,5% rendeva, al 5,5% va in perdita, e fino alla fine del periodo a tasso fisso non puoi
          farci nulla.
        </Polozka>
        <Polozka>
          <strong>Inquilino che non paga.</strong> Il recupero dura mesi e la rata corre per tutto il tempo.
          La procedura la descrive <OdkazClanek slug="neplatici-najemnik">l’articolo sull’inquilino che non paga</OdkazClanek>,
          ma nemmeno la procedura più rapida ti restituisce i soldi subito.
        </Polozka>
        <Polozka>
          <strong>Calo del prezzo.</strong> Con un LTV al 70% basta un calo del 30% e il debito è pari al
          valore. Al momento della rinegoziazione la banca lo vedrà.
        </Polozka>
      </Seznam>
      <P>
        Niente di tutto questo è un motivo per non prendere un mutuo. È un motivo per avere una riserva:
        per un appartamento a credito si considera ragionevole avere da parte almeno sei mesi di rate, più
        una riserva per le riparazioni.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio registri per ogni appartamento entrate e uscite, compresi interessi e premi
          assicurativi, così a fine anno hai i dati per le spese effettive tutti insieme e non devi
          ricostruirli dagli estratti conto. Dal riepilogo annuale vedi anche per quanti mesi
          l’appartamento è stato occupato.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 ottobre 2026" zdroje={META.zdroje} />
    </>
  )
}
