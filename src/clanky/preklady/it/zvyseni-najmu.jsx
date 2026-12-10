import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zvyseni-najmu',
  nadpis: 'Aumentare il canone in Repubblica Ceca nel 2026: clausola ISTAT e procedura di legge',
  perex: 'Quando basta una comunicazione, quando ti serve il consenso dell’inquilino, perché esiste un tetto del venti per cento in tre anni e quanto dura l’intero aumento. Con un modello di proposta e cinque errori che fanno saltare l’aumento.',
  tema: 'najemne',
  datum: '2026-10-01',
  minut: 9,
  sekce: [
    { id: 'kdy', nadpis: 'Quando posso aumentare il canone' },
    { id: 'dolozka', nadpis: 'Clausola di indicizzazione: come scriverla e come calcolare' },
    { id: 'postup', nadpis: 'La procedura del § 2249 passo dopo passo' },
    { id: 'strop', nadpis: 'Tetto del 20 % in tre anni e regola di una volta all’anno' },
    { id: 'soud', nadpis: 'Se l’inquilino non è d’accordo o tace' },
    { id: 'zalohy', nadpis: 'Gli acconti per i servizi cambiano in tutt’altro modo' },
    { id: 'chyby', nadpis: 'Cinque errori che rendono l’aumento non valido' },
  ],
  faq: [
    {
      otazka: 'Posso aumentare il canone in un contratto a tempo determinato?',
      odpoved: 'Sì. La procedura del § 2249 e la clausola di indicizzazione funzionano allo stesso modo per la locazione a tempo determinato e indeterminato. La differenza è solo che con un contratto breve di un anno di solito conviene aspettare e concordare il nuovo importo direttamente nel contratto successivo.',
    },
    {
      otazka: 'L’inquilino deve essere d’accordo con l’aumento?',
      odpoved: 'Unilateralmente non puoi aumentargli il canone. Ma se alla proposta scritta non risponde con il suo consenso entro due mesi, hai altri tre mesi per chiedere al tribunale di determinare lui l’importo del canone. Il tribunale fissa allora il canone fino al livello usuale nella zona.',
    },
    {
      otazka: 'Quanto spesso posso aumentare il canone?',
      odpoved: 'Di una proposta presentata prima che sia trascorso un anno dall’ultimo aumento non si tiene conto. In pratica quindi una volta ogni dodici mesi, e sempre solo fino al tetto del venti per cento complessivo negli ultimi tre anni.',
    },
    {
      otazka: 'E se l’inquilino non reagisce affatto alla proposta?',
      odpoved: 'Il silenzio vale come dissenso, non come consenso. Trascorsi i due mesi, ti decorre un termine di tre mesi per presentare la domanda al tribunale. Se lo lasci scadere, devi ricominciare con una nuova proposta.',
    },
    {
      otazka: 'Il tetto del 20 % vale anche con la clausola di indicizzazione?',
      odpoved: 'No. Il tetto è legato alla procedura di legge. Se nel contratto avete concordato come cambia il canone, si procede secondo il contratto e il § 2249 non si applica. Per questo una clausola ben scritta è più vantaggiosa per il locatore.',
    },
  ],
  zdroje: ['§ 2249 e § 2250 del codice civile', 'regolamento governativo n. 453/2013 Racc.'],
}

export default function ZvyseniNajmu() {
  return (
    <>
      <Perex>
        Il canone non si aumenta scrivendo all’inquilino un importo più alto nella prossima richiesta di
        pagamento. Conta una sola cosa: se nel contratto hai una clausola di indicizzazione all’inflazione
        (inflační doložka). Se non ce l’hai, vale una procedura precisa del codice civile, che ha i suoi
        termini, un tetto e conseguenze se la violi.
      </Perex>

      <Shrnuti>
        <li>La clausola di indicizzazione nel contratto prevale sulla legge e non ha il tetto del venti per cento.</li>
        <li>Senza clausola ti servono una proposta scritta, due mesi per la risposta e pazienza: il nuovo canone vale al più presto dal terzo mese.</li>
        <li>L’aumento, insieme agli aumenti degli ultimi tre anni, non può superare il 20 %.</li>
        <li>Una nuova proposta puoi presentarla al più presto un anno dopo la precedente.</li>
        <li>Gli acconti per i servizi non c’entrano con il canone e cambiano separatamente.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Quando posso aumentare il canone</H2>
      <P>
        Tutto dipende da ciò che hai nel contratto. Ci sono tre possibilità e ognuna porta altrove.
      </P>
      <Tabulka
        hlavicka={['Cosa c’è nel contratto', 'Cosa vale', 'Quanto dura']}
        radky={[
          ['Clausola di indicizzazione', 'Si procede secondo la clausola, la procedura di legge non si applica', 'Una comunicazione e basta'],
          ['Niente sugli aumenti', 'Vale il § 2249: proposta, termini, tetto del 20 %', 'Almeno 3 mesi'],
          ['L’aumento è escluso', 'Unilateralmente non aumenti, solo di comune accordo', 'Secondo l’accordo'],
        ]}
      />
      <P>
        Attenzione a una cosa che molti locatori trascurano: la clausola sugli aumenti non deve per forza
        essere intitolata «clausola di indicizzazione». Basta una qualsiasi frase su come il canone cambia
        nel tempo, e si procede già secondo quella.
      </P>

      <H2 id="dolozka">Clausola di indicizzazione: come scriverla e come calcolare</H2>
      <P>
        La clausola di indicizzazione è la via più pulita. L’inquilino sa in anticipo cosa lo aspetta, tu
        non devi negoziare nulla e per te non vale il tetto del venti per cento. Una clausola ben scritta
        nomina sempre quattro cose.
      </P>
      <Seznam>
        <Polozka><strong>In base a cosa</strong> si aumenta: più spesso in base all’indice dei prezzi al consumo pubblicato dall’Ufficio statistico ceco (Český statistický úřad, ČSÚ).</Polozka>
        <Polozka><strong>Per quale periodo</strong> si prende l’indice: tipicamente il tasso d’inflazione dell’anno solare precedente.</Polozka>
        <Polozka><strong>Da quando</strong> vale il nuovo importo: da gennaio o dall’anniversario del contratto.</Polozka>
        <Polozka><strong>Come lo si comunica all’inquilino</strong>: per iscritto, indicando il calcolo.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          «Il canone viene aumentato ogni anno al 1° gennaio in misura pari al tasso d’inflazione espresso
          dall’incremento dell’indice medio dei prezzi al consumo dell’anno solare precedente, pubblicato
          dall’Ufficio statistico ceco. Il locatore comunica per iscritto al conduttore il nuovo importo del
          canone entro il 31 gennaio, includendo il calcolo. In mancanza di comunicazione, il canone resta
          invariato.»
        </p>
      </Ramecek>
      <Ramecek druh="priklad">
        <p>
          Canone di 20.000 CZK, inflazione dell’anno precedente 3,1 % (il numero è solo illustrativo, quello
          reale lo pubblica il ČSÚ). Il nuovo canone è 20.000 × 1,031 = <strong>20.620 CZK</strong>.
        </p>
        <p>
          Gli acconti per i servizi non cambiano: seguono il consumo effettivo, non l’inflazione.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Una clausola che dice soltanto «il canone aumenta ogni anno dell’inflazione» nella pratica è spesso
          fonte di liti: non è chiaro di quale inflazione si tratti, per quale periodo né da quando valga il
          nuovo canone. In caso di lite, una clausola poco chiara si interpreta piuttosto a favore
          dell’inquilino come parte più debole.
        </p>
      </Ramecek>

      <H2 id="postup">La procedura del § 2249 passo dopo passo</H2>
      <P>
        Non hai la clausola? La legge non ti permette di alzare il canone unilateralmente, ma ti dà una via
        per arrivare a un canone più alto anche senza il consenso dell’inquilino. Solo che richiede tempo e
        ha le sue regole.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Verifica il canone comparabile.</strong> Puoi proporre al massimo l’importo usuale nel
          luogo e nel momento per appartamenti comparabili. Il criterio di comparabilità lo descrive il
          regolamento governativo n. 453/2013 Racc.: nella pratica basta stampare tre offerte attuali nella
          stessa zona, con dimensioni e stato simili, e allegarle alla proposta.
        </Polozka>
        <Polozka>
          <strong>Scrivi una proposta scritta.</strong> Deve indicare chiaramente l’<em>importo concreto</em> del
          nuovo canone e deve documentare il rispetto delle condizioni. Di una proposta che non contiene
          l’importo o non documenta le condizioni non si tiene conto: non fa quindi decorrere nessun termine.
        </Polozka>
        <Polozka>
          <strong>Consegnala in modo dimostrabile.</strong> Con raccomandata, tramite casella dati (datová
          schránka) o contro firma. Dalla consegna decorrono tutti i termini, quindi devi sapere esattamente
          quando è arrivata.
        </Polozka>
        <Polozka>
          <strong>Aspetta due mesi.</strong> È il tempo che ha l’inquilino per rispondere per iscritto. Se è
          d’accordo, il nuovo canone vale a partire dal terzo mese di calendario dopo la ricezione della
          proposta.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          La proposta arriva all’inquilino il 10 febbraio. Il termine per rispondere scade il 10 aprile.
          Se è d’accordo, il nuovo canone vale <strong>dal 1° maggio</strong>, cioè dal terzo mese di
          calendario dopo la ricezione della proposta. Dalla proposta al primo pagamento più alto passa
          quasi un trimestre.
        </p>
      </Ramecek>

      <H2 id="strop">Tetto del 20 % in tre anni e regola di una volta all’anno</H2>
      <P>
        Due limiti che si trascurano più spesso:
      </P>
      <Seznam>
        <Polozka>
          <strong>L’aumento proposto, insieme agli aumenti degli ultimi tre anni, non può superare il 20 %.</strong>{' '}
          Lo scopo è evitare che l’inquilino venga attirato con un canone basso che poi cresce di colpo.
        </Polozka>
        <Polozka>
          <strong>Di una proposta presentata prima di un anno dall’ultimo aumento non si tiene conto.</strong>{' '}
          Puoi quindi aumentare al massimo una volta ogni dodici mesi.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Il canone è di 20.000 CZK. Due anni fa l’hai alzato da 18.000 CZK. Per sicurezza calcola il tetto
          del 20 % sul canone precedente a quell’aumento: 18.000 × 1,2 = 21.600 CZK. Quest’anno puoi quindi
          proporre al massimo <strong>21.600 CZK</strong>, e solo se tanto chiedono appartamenti comparabili nei dintorni.
        </p>
        <p>
          Fra un anno quel vecchio aumento uscirà dalla finestra di tre anni e lo spazio si riaprirà.
        </p>
      </Ramecek>

      <H2 id="soud">Se l’inquilino non è d’accordo o tace</H2>
      <P>
        Il silenzio non è consenso. Se entro due mesi l’inquilino non ti comunica per iscritto di essere
        d’accordo, hai
        <strong> altri tre mesi</strong> per chiedere al tribunale di determinare l’importo del canone. Il
        tribunale lo fissa fino al livello usuale nella zona e la sua decisione ha effetto retroattivo.
      </P>
      <P>
        Il termine di tre mesi è perentorio. Se lo lasci scadere, l’intera procedura ricomincia da una
        nuova proposta, e nel frattempo decorre anche la regola dell’anno.
      </P>
      <Ramecek druh="pozor">
        <p>
          Non aumentare mai il canone semplicemente inviando una richiesta di pagamento più alta.
          L’inquilino continuerà legittimamente a pagarti l’importo originale e la differenza non potrai
          pretenderla. Peggio ancora, nasce l’impressione di un debito in base al quale potresti dare una
          disdetta non valida.
        </p>
      </Ramecek>

      <H2 id="zalohy">Gli acconti per i servizi cambiano in tutt’altro modo</H2>
      <P>
        Gli acconti (zálohy) per acqua, riscaldamento o elettricità non c’entrano con l’aumento del canone.
        Puoi cambiarli separatamente quando cambia il prezzo del servizio, il consumo o il numero di persone
        nell’appartamento, tipicamente dopo un rendiconto che mostra che l’acconto finora non bastava. Basta
        comunicare la modifica per iscritto e motivarla, più spesso proprio con un rimando all’ultimo
        rendiconto.
      </P>
      <P>
        Lo spiego in dettaglio nell’articolo <OdkazClanek slug="vyuctovani-sluzeb">Rendiconto dei servizi</OdkazClanek>,
        dove trovi anche i termini e la penale per il ritardo. In pratica conviene registrare il nuovo
        importo degli acconti nella <OdkazClanek slug="evidencni-list">scheda di registrazione</OdkazClanek> (evidenční list),
        che si può cambiare senza un’integrazione al contratto.
      </P>

      <H2 id="chyby">Cinque errori che rendono l’aumento non valido</H2>
      <Seznam cislovany>
        <Polozka><strong>Proposta senza importo concreto.</strong> «Aumento dell’inflazione» non basta, ci deve essere un numero.</Polozka>
        <Polozka><strong>Canone comparabile non documentato.</strong> Senza documenti della proposta non si tiene conto.</Polozka>
        <Polozka><strong>Aumento oltre il tetto.</strong> Il venti per cento si calcola sui tre anni precedenti, non su uno.</Polozka>
        <Polozka><strong>Due proposte a breve distanza.</strong> Prima di un anno dall’aumento precedente della proposta non si tiene conto.</Polozka>
        <Polozka><strong>Consegna non documentata.</strong> Un’e-mail senza conferma in tribunale non regge e i termini non ti decorrono.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio tiene per ogni immobile la cronologia del canone secondo i contratti. Quando registri un
          nuovo importo da una data concreta, i pagamenti mensili si ricalcolano da soli: i mesi precedenti
          restano sull’importo originale e quelli nuovi si calcolano sul nuovo. Non devi riscrivere nulla a
          ritroso né ricordare da quando vale cosa. Dallo stesso posto ricavi poi anche la base per il
          rendiconto o per il commercialista.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 ottobre 2026" zdroje={META.zdroje} />
    </>
  )
}
