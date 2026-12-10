import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'jistota-kauce',
  nadpis: 'Deposito cauzionale in Repubblica Ceca: quanto, cosa trattenere e quando restituirlo',
  perex: 'Il deposito cauzionale è la fonte più frequente di liti a fine locazione. Quanto può essere, come si calcolano gli interessi, cos’è la normale usura e come dimostrare che il danno l’ha causato l’inquilino.',
  tema: 'smlouva',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kolik', nadpis: 'A quanto può ammontare il deposito cauzionale' },
    { id: 'uroky', nadpis: 'Interessi sul deposito cauzionale' },
    { id: 'zcoho', nadpis: 'Cosa puoi trattenere' },
    { id: 'opotrebeni', nadpis: 'Normale usura o danno' },
    { id: 'vraceni', nadpis: 'Quando e come restituire il deposito' },
    { id: 'spor', nadpis: 'Se non trovate un accordo' },
  ],
  faq: [
    {
      otazka: 'A quanto può ammontare la cauzione per la locazione di un appartamento?',
      odpoved: 'Il deposito cauzionale, sommato a un’eventuale penale contrattuale, non può superare complessivamente il triplo del canone mensile. Nel calcolo si considera il canone senza gli acconti per i servizi.',
    },
    {
      otazka: 'Devo pagare gli interessi sulla cauzione?',
      odpoved: 'Sì. L’inquilino ha diritto agli interessi sul deposito cauzionale dal momento in cui l’ha versato, almeno nella misura del tasso legale. Il diritto nasce dalla legge, anche se il contratto non ne parla.',
    },
    {
      otazka: 'Posso trattenere dalla cauzione il canone non pagato durante la locazione?',
      odpoved: 'Il deposito cauzionale serve a garantire i debiti e di regola si compensa alla fine della locazione. Se lo usi prima, prevedi nel contratto anche l’obbligo dell’inquilino di reintegrarlo, altrimenti resti senza garanzia.',
    },
    {
      otazka: 'Entro quando devo restituire la cauzione?',
      odpoved: 'Alla fine della locazione, dopo aver compensato quanto l’inquilino ti deve. Nella pratica conviene fissare nel contratto un termine preciso: tipicamente entro 30 giorni dalla riconsegna dell’appartamento, oppure fino al rendiconto dei servizi, se si attendono le ultime letture.',
    },
    {
      otazka: 'Posso trattenere dalla cauzione la tinteggiatura?',
      odpoved: 'Solo se va oltre la normale usura, per esempio dopo il fumo o se le pareti sono danneggiate. Ridipingere dopo diversi anni di abitazione è normale manutenzione e non si può trattenere in modo forfettario.',
    },
  ],
  zdroje: ['§ 2254 del codice civile', 'regolamento governativo n. 308/2015 Racc., nel testo del regolamento n. 493/2025 Racc.'],
}

export default function JistotaKauce() {
  return (
    <>
      <Perex>
        Il deposito cauzionale (jistota, nel linguaggio comune kauce) è la fonte più frequente di liti a
        fine locazione. La legge prevede poche regole, ma chiare: un tetto massimo, gli interessi e
        l’obbligo di restituire ciò che non ti spetta.
      </Perex>

      <Shrnuti>
        <li>Deposito cauzionale e penale contrattuale insieme non oltre il triplo del canone mensile.</li>
        <li>Con il deposito copri i debiti per canone e servizi e i danni oltre la normale usura.</li>
        <li>L’inquilino ha per legge diritto agli interessi dal momento in cui ha versato il deposito.</li>
        <li>Senza verbale di consegna non dimostri che il danno è avvenuto durante la locazione.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kolik">A quanto può ammontare il deposito cauzionale</H2>
      <P>
        Secondo il <Zakon>§ 2254</Zakon> il deposito cauzionale, insieme a un’eventuale penale
        contrattuale, può arrivare al massimo al
        <strong> triplo del canone mensile</strong>. Si conta il canone, non il canone più gli acconti
        per i servizi: una differenza che nella pratica si confonde spesso.
      </P>
      <Tabulka
        hlavicka={['Canone', 'Acconti', 'Deposito + penale massimi']}
        radky={[
          ['15.000 CZK', '3.500 CZK', '45.000 CZK'],
          ['20.000 CZK', '4.000 CZK', '60.000 CZK'],
          ['28.000 CZK', '5.000 CZK', '84.000 CZK'],
        ]}
      />
      <P>
        La possibilità di concordare una penale contrattuale è tornata nella legge con la riforma in
        vigore dal 1° luglio 2020, proprio con questo tetto comune. Se quindi prendi un deposito pari a
        tre canoni pieni, per la penale contrattuale non ti resta più spazio.
      </P>

      <H2 id="uroky">Interessi sul deposito cauzionale</H2>
      <P>
        L’inquilino ha diritto agli interessi sul deposito cauzionale dal momento in cui l’ha versato,
        almeno nella misura del tasso legale. Il diritto nasce dalla legge: non deve essere scritto nel
        contratto e non si può escludere.
      </P>
      <Ramecek druh="pozor">
        <p>
          Al momento della restituzione gli interessi vengono spesso dimenticati, e oggi gli inquilini
          sanno calcolarli. Conviene tenere il deposito su un conto separato e, alla restituzione,
          inviare un calcolo semplice: importo, durata, tasso, interessi.
        </p>
      </Ramecek>

      <H2 id="zcoho">Cosa puoi trattenere</H2>
      <Seznam>
        <Polozka><strong>il canone non pagato</strong> e gli acconti per i servizi non pagati,</Polozka>
        <Polozka><strong>il conguaglio a debito del rendiconto</strong> dei servizi,</Polozka>
        <Polozka><strong>i danni all’appartamento e agli arredi</strong> oltre la normale usura,</Polozka>
        <Polozka><strong>i costi per lo sgombero degli oggetti</strong> che l’inquilino ha lasciato nell’appartamento,</Polozka>
        <Polozka><strong>la penale contrattuale</strong>, se validamente concordata.</Polozka>
      </Seznam>
      <P>
        Ogni trattenuta devi saperla documentare, con una fattura, una foto, una lettura dei contatori.
        La semplice affermazione «l’appartamento era devastato» in tribunale non regge.
      </P>

      <H2 id="opotrebeni">Normale usura o danno</H2>
      <Tabulka
        hlavicka={['Normale usura (a carico tuo)', 'Danno (a carico dell’inquilino)']}
        radky={[
          ['Pittura sbiadita dopo qualche anno', 'Molti buchi di tasselli, pareti ingiallite dal fumo'],
          ['Pavimento consumato nelle zone di passaggio', 'Pavimento sfondato o tagliato, macchie d’acqua'],
          ['Guarnizioni esaurite, rubinetto che gocciola', 'Rubinetto spezzato, lavandino crepato'],
          ['Invecchiamento naturale della cucina', 'Ante strappate, piano di lavoro bruciato'],
        ]}
      />
      <P>
        La manutenzione ordinaria e le piccole riparazioni sono per legge a carico dell’inquilino: cosa
        rientri esattamente in queste categorie lo definisce il regolamento governativo n. 308/2015 Racc.
        Dal 1° gennaio 2026 è piccola riparazione quella fino a 1.500 CZK e ogni anno l’inquilino paga al
        massimo 150 CZK per metro quadrato di appartamento. Le grandi riparazioni e le sostituzioni a fine
        vita utile spettano a te.
      </P>
      <P>
        Senza un <OdkazClanek slug="predavaci-protokol">verbale di consegna</OdkazClanek> con le foto non
        dimostri in che stato fosse l’appartamento all’inizio, e a quel punto non puoi trattenere quasi
        nulla.
      </P>

      <H2 id="vraceni">Quando e come restituire il deposito</H2>
      <Seznam cislovany>
        <Polozka><strong>Riprendi l’appartamento con un verbale</strong> e annota le letture dei contatori.</Polozka>
        <Polozka><strong>Calcola i debiti</strong>: canone, acconti, conguaglio del rendiconto, danni documentati.</Polozka>
        <Polozka><strong>Calcola gli interessi</strong> sul deposito per il periodo in cui l’hai tenuto.</Polozka>
        <Polozka><strong>Invia un rendiconto scritto del deposito</strong>: quanto c’era, cosa è stato trattenuto e perché, quanto si restituisce.</Polozka>
        <Polozka><strong>Bonifica il resto</strong> entro il termine previsto dal contratto.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Deposito 50.000 CZK. L’inquilino deve l’ultimo mese di canone, 20.000 CZK, e un conguaglio del
          rendiconto di 3.400 CZK. Il lavandino rotto è costato 4.200 CZK secondo la fattura. Gli
          interessi per tre anni ammontano, secondo il calcolo, a 2.100 CZK.
        </p>
        <p>
          Restituisci 50.000 − 20.000 − 3.400 − 4.200 + 2.100 = <strong>24.500 CZK</strong>,
          allegando la fattura e il rendiconto.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Se aspetti l’ultimo rendiconto dei servizi, non trattenere tutto il deposito. È ragionevole
          restituire la parte che chiaramente non servirà e regolare il resto dopo il rendiconto, e avere
          questa procedura descritta nel contratto.
        </p>
      </Ramecek>

      <H2 id="spor">Se non trovate un accordo</H2>
      <P>
        L’inquilino può chiedere la restituzione del deposito trattenuto come qualsiasi altro credito. In
        una lite del genere la questione delle prove è semplice: vince chi ha i documenti. Verbale
        d’ingresso, verbale d’uscita, foto, fatture e il rendiconto del deposito consegnato.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio hai registrati sul contratto l’importo del deposito cauzionale e la data in cui l’hai
          ricevuto, così alla fine della locazione non devi cercarli in vecchie e-mail. Insieme al
          riepilogo dei pagamenti effettivamente ricevuti, il rendiconto del deposito lo prepari in pochi
          minuti.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          Non vuoi fare i conti a mano? Usa il <OdkazKalkulacka slug="urok-z-kauce">calcolatore degli interessi sulla cauzione</OdkazKalkulacka>:
          calcola direttamente nel browser, non invia nulla da nessuna parte.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 dicembre 2026" zdroje={META.zdroje} />
    </>
  )
}
