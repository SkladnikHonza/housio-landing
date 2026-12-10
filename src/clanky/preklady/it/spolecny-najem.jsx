import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'spolecny-najem',
  nadpis: 'Locazione congiunta in Repubblica Ceca: più inquilini sul contratto e uno se ne va',
  perex: 'Tre studenti sullo stesso contratto sembrano una garanzia: pagano l’uno per l’altro. Finché uno non se ne va e gli altri due non dicono che per lui non pagheranno. Cosa dice davvero la legge e come tutelarti in anticipo.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'co-to-je', nadpis: 'Cosa significa locazione congiunta' },
    { id: 'dluh', nadpis: 'Chi ti deve i soldi se uno non paga' },
    { id: 'odchod', nadpis: 'Uno degli inquilini vuole andarsene' },
    { id: 'vypoved', nadpis: 'La disdetta nella locazione congiunta' },
    { id: 'manzele', nadpis: 'I coniugi sono un caso a parte' },
    { id: 'smlouva', nadpis: 'Cosa concordare in anticipo' },
  ],
  faq: [
    {
      otazka: 'Posso pretendere l’intero canone da uno solo dei coconduttori?',
      odpoved: 'Solo se nel contratto avete pattuito un’obbligazione solidale. La legge dice che i coconduttori hanno gli stessi diritti e obblighi e che si applicano per analogia le norme sulla società: da qui si deduce piuttosto un’obbligazione divisa. Senza un patto esplicito, quindi, da un singolo inquilino recuperi la sua quota, non il totale.',
    },
    {
      otazka: 'Come esce dal contratto uno dei coconduttori?',
      odpoved: 'Con l’accordo di tutte le parti, cioè con un’integrazione firmata da te e da tutti gli inquilini. Da solo non può uscire dalla locazione congiunta: la locazione è una sola e riguarda tutti. Una disdetta unilaterale pone fine all’intera locazione, non solo a una sua parte.',
    },
    {
      otazka: 'Un nuovo coinquilino può aderire al contratto?',
      odpoved: 'Sì. La legge lo prevede espressamente: diventa coconduttore anche chi aderisce al contratto con il consenso delle parti. In pratica significa un’integrazione firmata da te e da tutti gli inquilini attuali.',
    },
    {
      otazka: 'A chi restituisco la cauzione se gli inquilini se ne vanno uno alla volta?',
      odpoved: 'Il deposito cauzionale lo hai ricevuto una volta e lo restituisci una volta, alla fine della locazione. A chi esattamente, stabiliscilo già nel contratto: altrimenti alla fine dovrai dirimere una lite tra persone con cui non hai niente a che fare. La cosa più semplice è indicare un unico conto per la restituzione.',
    },
    {
      otazka: 'Devo dare la disdetta a tutti i coconduttori?',
      odpoved: 'Sì. La locazione è una sola, quindi la disdetta deve essere consegnata a ciascuno di loro. Se a uno non viene consegnata, la disdetta non è valida, e il termine di tre mesi ricomincia solo dopo la regolare consegna a tutti.',
    },
    {
      otazka: 'La locazione congiunta conviene più di un unico inquilino con subinquilini?',
      odpoved: 'Per te di regola sì: hai un rapporto contrattuale con ognuno di quelli che abitano nell’appartamento, e ognuno risponde di ciò che usa. Con un unico inquilino e dei subinquilini hai un rapporto solo con lui e risolvi tutto tramite lui.',
    },
  ],
  zdroje: ['§ 2270 e § 2271 del codice civile', '§ 745 e § 2272 del codice civile'],
}

export default function SpolecnyNajem() {
  return (
    <>
      <Perex>
        La locazione congiunta (společný nájem) sembra un’assicurazione: se uno non paga, pagano gli
        altri. Ma dalla legge questo non deriva automaticamente. Devi concordarlo, e la maggior parte
        dei contratti non lo prevede.
      </Perex>

      <Shrnuti>
        <li>La locazione congiunta nasce quando il contratto lo firmano più persone.</li>
        <li>L’obbligazione solidale non deriva dalla legge: deve essere nel contratto.</li>
        <li>Un inquilino può andarsene solo con un accordo, non da solo.</li>
        <li>La disdetta deve riceverla ciascuno di loro, altrimenti non è valida.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">Cosa significa locazione congiunta</H2>
      <P>
        Secondo il <Zakon>§ 2270</Zakon> diventano coconduttori tutti coloro che concludono il contratto
        di locazione con il locatore. Lo stesso vale per chi aderisce al contratto in seguito, con il
        consenso delle parti. Il <Zakon>§ 2271</Zakon> aggiunge che i coconduttori hanno gli stessi
        diritti e obblighi e che si applicano per analogia le norme sulla società.
      </P>
      <P>
        L’importante è ciò che <strong>non</strong> ne deriva: che ciascuno di loro ti debba l’intero
        canone. Dall’applicazione per analogia delle regole sulla società si deduce piuttosto che
        contribuiscano in parti uguali. Se quindi tre studenti pagano 21.000 CZK e uno smette di mandare
        i suoi 7.000 CZK, senza altro non hai diritto di chiedere agli altri due di coprire la differenza.
      </P>
      <Ramecek druh="pozor">
        <p>
          È l’errore più comune negli appartamenti per studenti. Il locatore pensa di avere tre debitori
          per l’intera somma, e in realtà ha tre debitori per un terzo ciascuno. Si corregge con una sola
          frase nel contratto: vedi l’ultimo capitolo.
        </p>
      </Ramecek>

      <H2 id="dluh">Chi ti deve i soldi se uno non paga</H2>
      <Tabulka
        hlavicka={['', 'Senza patto nel contratto', 'Con obbligazione solidale']}
        radky={[
          ['Da chi recuperi', 'da ciascuno la sua quota', 'da chiunque di loro l’intero debito'],
          ['Se uno sparisce', 'la sua quota la recuperi da lui', 'pagano gli altri, a te non interessa chi'],
          ['Regolamento dei conti tra inquilini', 'non ti riguarda', 'non ti riguarda'],
          ['Deposito cauzionale', 'copre il debito di tutti insieme', 'copre il debito di tutti insieme'],
        ]}
      />
      <P>
        La differenza pratica è enorme e si manifesta proprio nel momento in cui uno degli inquilini
        diventa irreperibile. La procedura in caso di debito la descrive
        l’articolo <OdkazClanek slug="neplatici-najemnik">sull’inquilino che non paga</OdkazClanek>:
        nella locazione congiunta controlla due volte a chi esattamente invii la diffida.
      </P>

      <H2 id="odchod">Uno degli inquilini vuole andarsene</H2>
      <P>
        Quasi chiunque condivida un appartamento ci si trova prima o poi. E la legge non ha una risposta:
        la locazione è una sola e non ci si può «disiscrivere».
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Accordo di tutte le parti.</strong> L’unica strada pulita. Un’integrazione in cui
          l’inquilino che se ne va esce dal contratto e gli altri proseguono la locazione, firmata da te
          e da tutti. Cosa deve contenere l’integrazione lo spiega <OdkazClanek slug="dodatek-ke-smlouve">l’articolo sulle integrazioni al contratto</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Adesione di un sostituto.</strong> Il nuovo coinquilino diventa coconduttore se tutti
          sono d’accordo. È la stessa integrazione, solo con una firma in più. Attenzione: il nuovo
          inquilino devi <OdkazClanek slug="provereni-najemnika">verificarlo</OdkazClanek> esattamente
          come il primo, non è una formalità.
        </Polozka>
        <Polozka>
          <strong>Non firmi nulla.</strong> Allora l’inquilino che se ne va resta inquilino a tutti gli
          effetti: continua ad avere l’obbligo di pagare e il diritto di usare l’appartamento. Di solito
          è sgradevole per tutti e finisce con la disdetta dell’intera locazione.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Tre inquilini, contratto di due anni. Dopo un anno uno parte per l’Erasmus e vuole uscire dal
          contratto. Corretto: un’integrazione in cui lui esce, entra un quarto, e la firmano tutti e
          quattro più te. Sbagliato: chi se ne va ti manda un’e-mail «da settembre non abito più lì».
          Con questo non succede nulla: è ancora inquilino e gli obblighi del contratto continuano a correre.
        </p>
      </Ramecek>

      <H2 id="vypoved">La disdetta nella locazione congiunta</H2>
      <P>
        La locazione è una sola, quindi la disdetta riguarda tutti. Ne derivano due cose su cui le
        disdette cadono in tribunale:
      </P>
      <Seznam>
        <Polozka>
          <strong>Devi consegnarla a ciascuno.</strong> Non basta infilare una busta nella cassetta
          dell’appartamento. Ogni coconduttore deve ricevere la disdetta, e tu devi poterlo dimostrare.
          Se non la consegni a uno, la disdetta non produce alcun effetto.
        </Polozka>
        <Polozka>
          <strong>Anche la diffida a porre rimedio va a ciascuno.</strong> Per la disdetta per violazione
          degli obblighi, la previa diffida scritta è una condizione. Per essa vale lo stesso.
          Dettagli nell’articolo <OdkazClanek slug="vypoved-z-najmu">sulla disdetta della locazione</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Anche qui il periodo di preavviso è di tre mesi e decorre dal primo giorno del mese successivo
        alla consegna, cioè alla consegna all’<strong>ultimo</strong> degli inquilini.
      </P>

      <H2 id="manzele">I coniugi sono un caso a parte</H2>
      <P>
        Per i coniugi la locazione congiunta è regolata altrove. Se uno dei coniugi conclude un contratto
        di locazione durante il matrimonio, secondo il <Zakon>§ 745</Zakon> nasce un diritto di locazione
        comune a entrambi, anche se sul contratto ha firmato solo uno.
      </P>
      <P>
        Per te significa che l’altro coniuge è inquilino anche se non l’hai mai visto: disdetta e diffide
        devi consegnarle a entrambi. I coniugi possono accordarsi diversamente, ma un tale accordo devi
        averlo documentato, altrimenti metti in conto che gli inquilini sono due.
      </P>

      <H2 id="smlouva">Cosa concordare in anticipo</H2>
      <P>
        Per te la locazione congiunta è meglio di un unico inquilino con subinquilini: hai un rapporto con
        ognuno di quelli che abitano nell’appartamento. Ma tutto si regge su tre frasi nel contratto.
      </P>
      <Ramecek druh="vzor">
        <p>
          «I conduttori sono obbligati in solido; il locatore ha diritto di esigere l’adempimento
          dell’intero debito da ciascuno di essi. Qualsiasi modifica nelle persone dei conduttori,
          compresa l’adesione di un ulteriore conduttore e l’uscita di uno di essi, è possibile solo
          mediante integrazione scritta firmata da tutte le parti contrattuali. Al termine della locazione
          il deposito cauzionale sarà restituito sul conto n. … indipendentemente da chi lo abbia versato.»
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>L’obbligazione solidale</strong> è la più importante. Senza di essa recuperi da
          ciascuno solo la sua quota.
        </Polozka>
        <Polozka>
          <strong>Modifiche solo con integrazione</strong>: ti dà la leva per verificare il nuovo
          coinquilino prima che diventi inquilino.
        </Polozka>
        <Polozka>
          <strong>Un unico conto per la restituzione del deposito.</strong> Altrimenti alla fine della
          locazione dovrai decidere una lite che non ti riguarda. Come si restituisce il deposito e cosa
          se ne può trattenere lo spiega
          l’articolo <OdkazClanek slug="jistota-kauce">sul deposito cauzionale (jistota)</OdkazClanek>; gli
          interessi che maturano fino alla fine della locazione li calcola il <OdkazKalkulacka slug="urok-z-kauce">calcolatore
          degli interessi sulla cauzione</OdkazKalkulacka>.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          In Housio registri sotto un unico contratto tutti gli inquilini e i loro contatti, così per una
          diffida o una disdetta sai a chi va consegnata. Pagamenti e deposito cauzionale restano legati al
          contratto, non a una singola persona, e quando la composizione dei coinquilini cambia, lo storico
          resta consultabile.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 ottobre 2026" zdroje={META.zdroje} />
    </>
  )
}
