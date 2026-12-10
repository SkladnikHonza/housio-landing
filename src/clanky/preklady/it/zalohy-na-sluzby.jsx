import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zalohy-na-sluzby',
  nadpis: 'Acconti per i servizi in Repubblica Ceca nel 2027: come fissarli e quando cambiarli',
  perex: 'Da gennaio 2027 la componente regolata di elettricità e gas aumenta leggermente e il rendiconto del 2026 mostrerà se gli acconti sono bastati. Quando puoi cambiare gli acconti senza la firma dell’inquilino, come calcolare il nuovo acconto e come comunicare la modifica perché sia valida.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'energie', nadpis: 'Cosa fanno i prezzi dell’energia nel 2027' },
    { id: 'kdo-plati', nadpis: 'Elettricità e gas: a carico dell’inquilino o tramite te' },
    { id: 'zakon', nadpis: 'Quando puoi cambiare gli acconti' },
    { id: 'vypocet', nadpis: 'Come calcolare il nuovo acconto' },
    { id: 'oznameni', nadpis: 'Comunicazione e scheda di registrazione' },
    { id: 'komunikace', nadpis: 'Come presentarlo all’inquilino' },
  ],
  faq: [
    {
      otazka: 'Posso aumentare gli acconti per i servizi senza il consenso dell’inquilino?',
      odpoved: 'Sì. Secondo il § 4 comma 4 della legge n. 67/2013 Racc. il fornitore dei servizi può modificare l’acconto mensile in misura corrispondente alla variazione del prezzo del servizio o per altri motivi legittimi, per esempio quando cambia l’entità del servizio. La modifica devi comunicarla all’inquilino per iscritto e motivarla adeguatamente.',
    },
    {
      otazka: 'Da quando vale il nuovo importo dell’acconto?',
      odpoved: 'Al più presto dal primo giorno del mese successivo alla consegna della comunicazione scritta. Se l’inquilino riceve la comunicazione il 20 gennaio, il nuovo acconto può valere al più presto dal 1° febbraio. Aumentare l’acconto retroattivamente non si può.',
    },
    {
      otazka: 'E se non motivo la modifica degli acconti?',
      odpoved: 'Allora l’aumento non avviene, la legge lo dice espressamente. L’inquilino continua a pagare l’acconto originale. La motivazione scrivila quindi in modo concreto: di quanto ha aumentato il fornitore o cosa ha mostrato il rendiconto, meglio con i numeri.',
    },
    {
      otazka: 'Devo cambiare gli acconti per l’aumento della componente regolata dell’energia da gennaio 2027?',
      odpoved: 'Non devi. La componente regolata dell’elettricità cresce in media del 2,8 % e quella del gas del 3,6 %, ma sul prezzo complessivo incide anche il listino del fornitore. Se gli acconti del 2026 sono bastati a malapena, è ragionevole adeguarli. Se è risultata un’eccedenza, spesso basta lasciarli come sono.',
    },
    {
      otazka: 'Posso anche ridurre gli acconti?',
      odpoved: 'Sì, e quando il rendiconto mostra una grossa eccedenza è corretto verso l’inquilino. Gli acconti devono corrispondere ai costi previsti, non essere un risparmio forzato. La riduzione comunicala come l’aumento, per iscritto e con il motivo.',
    },
  ],
  zdroje: [
    'legge n. 67/2013 Racc., § 3, § 4, § 7, § 8 e § 12',
    'Autorità di regolazione per l’energia (Energetický regulační úřad), decisioni tariffarie per il 2027 (comunicato stampa di dicembre 2026)',
  ],
}

export default function ZalohyNaSluzby() {
  return (
    <>
      <Perex>
        Gli acconti per i servizi (zálohy na služby) sono la parte meno divertente della locazione. Nessuno
        se ne occupa finché in primavera non arriva il rendiconto con un conguaglio a debito che l’inquilino
        non ha i soldi per pagare. Eppure il passaggio d’anno è il momento ideale per sistemarli: l’energia
        ha nuovi prezzi, hai in mano i numeri dell’intero anno e la legge ti permette di adeguare gli acconti
        anche senza la firma dell’inquilino. Solo che devi farlo nel modo giusto.
      </Perex>

      <Shrnuti>
        <li>Da gennaio 2027 la componente regolata dell’elettricità cresce in media del 2,8 %, quella del gas del 3,6 %. Il contributo per le fonti rinnovabili (POZE) resta a zero.</li>
        <li>Gli acconti puoi cambiarli unilateralmente, ma solo con una comunicazione scritta e motivata.</li>
        <li>Il nuovo acconto vale al più presto dal primo giorno del mese dopo la consegna della comunicazione. Mai retroattivamente.</li>
        <li>Il nuovo acconto calcolalo servizio per servizio, dai costi effettivi e dagli aumenti noti.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="energie">Cosa fanno i prezzi dell’energia nel 2027</H2>
      <P>
        Il prezzo dell’elettricità e del gas ha due parti. La <strong>componente regolata</strong>{' '}
        (distribuzione, servizi di sistema e altri oneri) la stabilisce l’Autorità di regolazione per
        l’energia (Energetický regulační úřad) e la pagano tutti allo stesso modo in base all’area di
        distribuzione e alla tariffa. La <strong>componente commerciale</strong> (energia elettrica, materia
        prima gas) dipende dal listino o dal contratto con il fornitore.
      </P>
      <Tabulka
        hlavicka={['', 'Cosa succede dal 1° gennaio 2027']}
        radky={[
          ['Elettricità, componente regolata per le famiglie', 'in media +2,8 % su base annua'],
          ['Gas, componente regolata per le famiglie', 'in media +3,6 % su base annua'],
          ['Contributo POZE (fonti rinnovabili)', 'resta a zero, il sostegno continua a pagarlo lo Stato dal bilancio'],
          ['Componente commerciale', 'secondo il fornitore; con prezzo fisso invariata fino alla sua scadenza'],
        ]}
      />
      <P>
        Per la maggior parte degli appartamenti ne deriva un lieve rincaro, nessun salto. Però la componente
        regolata è solo una parte della bolletta. Se a te o all’inquilino nel 2027 scade il prezzo fisso, il
        prezzo complessivo può muoversi di più di qualche punto percentuale, in entrambe le direzioni. Allo
        stesso modo il calore del teleriscaldamento e l’acqua con la depurazione hanno listini propri, che
        cambiano secondo il fornitore e il comune. Per questo non ha senso alzare tutti gli acconti in modo
        uniforme «dell’inflazione». Guarda cosa paghi concretamente nel tuo appartamento e a chi.
      </P>

      <H2 id="kdo-plati">Elettricità e gas: a carico dell’inquilino o tramite te</H2>
      <P>
        Decide a chi è intestato il <OdkazHeslo slug="odberne-misto">punto di prelievo</OdkazHeslo> (odběrné místo).
      </P>
      <H3>Punto di prelievo intestato all’inquilino</H3>
      <P>
        L’inquilino ha un proprio contratto con il fornitore, gli paga gli acconti direttamente e il
        fornitore glieli adegua da solo. Tu non c’entri nulla. Elettricità e gas allora non rientrano né nei
        tuoi acconti né nel rendiconto. È la variante più semplice e per la locazione a lungo termine la
        consigliamo. Alla consegna dell’appartamento annota solo le letture dei contatori nel{' '}
        <OdkazClanek slug="predavaci-protokol">verbale di consegna</OdkazClanek>.
      </P>
      <H3>Il contratto con il fornitore resta a te</H3>
      <P>
        Gli acconti al fornitore li paghi tu e li incassi dall’inquilino. La legge n. 67/2013 Racc.
        nell’elenco dei servizi del <Zakon>§ 3</Zakon> non nomina espressamente l’elettricità, ma l’elenco è
        solo esemplificativo («in particolare»). Se riaddebiti elettricità o gas, indicali nel contratto
        come servizio con un acconto separato e a fine anno fanne il rendiconto come per l’acqua o il
        riscaldamento. All’inquilino riaddebita i costi effettivi secondo le fatture, senza alcun ricarico.
      </P>
      <Ramecek druh="pozor">
        <p>
          Se l’energia è intestata a te e il fornitore da gennaio ti alza gli acconti, la cosa non passa
          all’inquilino da sola. Devi comunicargli il nuovo acconto con la procedura descritta sotto.
          Altrimenti la differenza la paghi tu per tutto l’anno e la conguagli solo nel rendiconto, cioè al
          più presto nella primavera del 2028.
        </p>
      </Ramecek>

      <H2 id="zakon">Quando puoi cambiare gli acconti</H2>
      <P>
        Le regole sono nel <Zakon>§ 4 della legge n. 67/2013 Racc.</Zakon> L’importo degli acconti lo
        concordate prima con l’inquilino nel contratto. Se non vi accordate, lo stabilisci come quota mensile
        dei costi annui previsti in base all’anno trascorso, all’ultimo periodo di rendicontazione o ai
        prezzi previsti dell’anno in corso.
      </P>
      <P>
        Durante l’anno puoi poi cambiare l’acconto mensile:
      </P>
      <Seznam>
        <Polozka>
          <strong>in misura corrispondente alla variazione del prezzo del servizio</strong>, per esempio
          quando il teleriscaldamento o l’acquedotto aumentano i prezzi o quando l’associazione dei
          proprietari (SVJ) ti alza gli acconti per il riscaldamento,
        </Polozka>
        <Polozka>
          <strong>per altri motivi legittimi</strong>: la legge cita come esempio la variazione dell’entità
          o della qualità del servizio.
        </Polozka>
      </Seznam>
      <P>
        Un motivo frequente nella pratica è la variazione del numero di persone nell’appartamento, in base
        al quale si ripartiscono alcuni servizi. L’inquilino deve comunicartela secondo il <Zakon>§ 12</Zakon> per
        iscritto e senza indebito ritardo. Lo stesso vale per un consumo più alto emerso dal rendiconto. La
        legge non lo nomina espressamente, quindi nella comunicazione documentalo sempre con i numeri.
      </P>
      <P>
        Due frasi del <Zakon>§ 4 comma 4</Zakon> sono decisive nella pratica: l’acconto modificato si può
        richiedere <strong>al più presto dal primo giorno del mese successivo alla consegna della
        comunicazione scritta</strong>. E se la modifica non è adeguatamente motivata nella comunicazione,
        <strong> l’aumento non avviene</strong>.
      </P>
      <P>
        Ne derivano tre regole pratiche. La comunicazione deve essere <strong>scritta</strong>, deve essere
        <strong> consegnata</strong> (conta il giorno in cui l’inquilino l’ha ricevuta, non quando l’hai
        spedita) e deve avere un <strong>motivo concreto</strong>. Il consenso dell’inquilino non ti serve.
        Aumentare l’acconto solo per stare tranquillo, o usarlo come aumento nascosto del canone, però non
        si può. Il canone ha <OdkazClanek slug="zvyseni-najmu">regole proprie</OdkazClanek>.
      </P>

      <H2 id="vypocet">Come calcolare il nuovo acconto</H2>
      <P>
        La base migliore è il <OdkazClanek slug="vyuctovani-sluzeb">rendiconto dei
        servizi</OdkazClanek> (vyúčtování služeb) fresco del 2026. Se il periodo di rendicontazione è
        l’anno solare, devi consegnarlo all’inquilino entro il 30 aprile 2027.
        Procedura:
      </P>
      <Seznam cislovany>
        <Polozka>Prendi i costi effettivi dell’anno <strong>servizio per servizio</strong>, non in un unico importo.</Polozka>
        <Polozka>Dividili per dodici, o per il numero di mesi in cui l’inquilino ha abitato nell’appartamento.</Polozka>
        <Polozka>Aggiungi gli aumenti che già conosci: nuovo listino, nuovi acconti dell’associazione dei proprietari, fine del prezzo fisso.</Polozka>
        <Polozka>Arrotonda ragionevolmente per eccesso, per esempio ai cinquanta corone.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Trilocale con cucina separata (2+1) in città, riscaldamento e acqua passano tramite l’associazione
          dei proprietari, l’elettricità l’inquilino l’ha intestata a sé. Acconti finora di 2.500 CZK al mese
          (riscaldamento 1.400, acqua 700, ascensore e pulizie 250, rifiuti 150), cioè 30.000 CZK all’anno.
          Il rendiconto del 2026 ha mostrato costi per 32.800 CZK e un conguaglio a debito di 2.800 CZK.
          L’associazione dei proprietari da gennaio 2027 alza gli acconti per il riscaldamento del 5 %.
        </p>
      </Ramecek>
      <Tabulka
        hlavicka={['Servizio', 'Costi 2026', 'Al mese', 'Nuovo acconto 2027']}
        radky={[
          ['Riscaldamento e acqua calda', '18.400 CZK', '1.533 CZK', '1.650 CZK (+5 % e arrotondamento)'],
          ['Acqua fredda e depurazione', '9.600 CZK', '800 CZK', '800 CZK'],
          ['Ascensore, pulizie, illuminazione', '3.000 CZK', '250 CZK', '250 CZK'],
          ['Raccolta dei rifiuti', '1.800 CZK', '150 CZK', '150 CZK'],
          ['Totale', '32.800 CZK', '2.733 CZK', '2.850 CZK'],
        ]}
      />
      <P>
        Una differenza di 350 CZK al mese sembra spiacevole, ma per l’inquilino è meglio che un altro
        conguaglio di tremila corone in primavera. Il risultato approssimativo te lo calcola anche il{' '}
        <OdkazKalkulacka slug="vyuctovani-sluzeb">calcolatore del rendiconto dei servizi</OdkazKalkulacka>,
        che dal rendiconto propone direttamente un nuovo acconto. La riserva per i rincari aggiungila tu.
      </P>

      <H2 id="oznameni">Comunicazione e scheda di registrazione</H2>
      <P>
        Come eseguire tecnicamente la modifica dipende dal tuo contratto. Se il contratto dice che l’importo
        degli acconti è indicato nella <OdkazHeslo slug="evidencni-list">scheda di registrazione</OdkazHeslo> (evidenční list)
        e che puoi cambiarlo con una comunicazione scritta, invii all’inquilino una nuova scheda di
        registrazione con una lettera di accompagnamento. Come deve essere la scheda e quale frase nel
        contratto è decisiva lo trovi nell’articolo
        sulla <OdkazClanek slug="evidencni-list">scheda di registrazione</OdkazClanek>.
      </P>
      <P>Nella comunicazione non devono mancare:</P>
      <Seznam>
        <Polozka>l’identificazione dell’appartamento e del contratto di locazione,</Polozka>
        <Polozka>l’importo attuale e quello nuovo degli acconti, suddivisi per servizio,</Polozka>
        <Polozka>la data da cui vale il nuovo acconto (il primo giorno del mese dopo la consegna o più tardi),</Polozka>
        <Polozka>il motivo della modifica con i numeri, per esempio «rendiconto del 2026 e aumento del 5 % degli acconti per il riscaldamento da parte dell’associazione dei proprietari dal 1° gennaio 2027»,</Polozka>
        <Polozka>il nuovo pagamento mensile complessivo, perché l’inquilino sappia quanto inviare.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          «Sulla base del rendiconto dei servizi per il 2026, da Lei ricevuto il 15 marzo 2027, e
          dell’aumento degli acconti per il riscaldamento disposto nei nostri confronti dall’associazione dei
          proprietari dal 1° gennaio 2027, ai sensi del § 4 comma 4 della legge n. 67/2013 Racc. modifico
          gli acconti mensili per i servizi come segue: riscaldamento e acqua calda 1.650 CZK (finora
          1.400 CZK), acqua fredda e depurazione 800 CZK (finora 700 CZK), altri servizi invariati. Il nuovo
          importo vale dal 1° aprile 2027. Il pagamento mensile complessivo, canone incluso, ammonta da tale
          data a … CZK.»
        </p>
      </Ramecek>
      <P>
        Fai attenzione alla consegna. La cosa più sicura è consegnare la comunicazione di persona contro
        firma, inviarla con raccomandata o per e-mail, se il contratto ammette espressamente l’e-mail come
        modalità di consegna. Se l’inquilino non riceve la comunicazione, il nuovo acconto non vale.
      </P>

      <H2 id="komunikace">Come presentarlo all’inquilino</H2>
      <P>
        La legge non richiede il consenso dell’inquilino, un buon rapporto sì. Alcune cose che funzionano:
      </P>
      <Seznam>
        <Polozka>
          <strong>Invia la modifica insieme al rendiconto.</strong> L’inquilino vede i numeri e capisce
          perché l’acconto cambia. Senza rendiconto sembra un capriccio.
        </Polozka>
        <Polozka>
          <strong>Mostragli che è nel suo interesse.</strong> Gli acconti non sono un tuo reddito, a fine
          anno si rendiconta tutto. Un acconto più alto spalma solo il conguaglio sui mesi.
        </Polozka>
        <Polozka>
          <strong>Dagli tempo.</strong> Anche se il nuovo acconto potrebbe valere dal mese prossimo,
          spostarlo di un mese non costa nulla e l’inquilino fa in tempo a cambiare il bonifico permanente.
        </Polozka>
        <Polozka>
          <strong>Riduci, quando è il caso.</strong> Dopo una grossa eccedenza riduci gli acconti.
          L’inquilino se lo ricorderà la prossima volta che aumenterai.
        </Polozka>
        <Polozka>
          <strong>Offri la documentazione.</strong> L’inquilino ha diritto, entro 30 giorni dalla consegna
          del rendiconto, di chiedere la documentazione dei costi e del modo in cui sono stati fissati gli
          acconti, e tu devi soddisfarlo entro 30 giorni
          (<Zakon>§ 8</Zakon>). Se gli mostri le fatture di tua iniziativa, la maggior parte delle domande
          cade.
        </Polozka>
      </Seznam>
      <P>
        Se l’inquilino si oppone o continua a inviare il vecchio importo, non farne subito una lite.
        Controlla che la comunicazione sia stata consegnata e motivata. Se sì, la differenza è un acconto
        dovuto e la gestisci come qualsiasi altro arretrato. Al più tardi si sistema nel rendiconto.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio hai per ogni locazione il piano dei pagamenti con canone e acconti separati. Il nuovo
          acconto lo imposti nel contratto e i mesi già registrati restano sull’importo originale. Il
          rendiconto annuale dei servizi di Housio ti mostra direttamente anche il nuovo acconto consigliato.
          La comunicazione all’inquilino però la invii tu, Housio non manda nulla agli inquilini.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 dicembre 2026" zdroje={META.zdroje} />
    </>
  )
}
