import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'garance-najemneho',
  nadpis: 'Canone garantito dallo Stato in Repubblica Ceca: conviene affittare con la garanzia?',
  perex: 'Dal 2026 è in vigore la legge sul sostegno all’abitazione e con essa l’abitazione con garanzia: un fornitore incaricato ti garantisce canone, servizi e danni se affitti a un nucleo in emergenza abitativa. Come funziona davvero, quanto copre la garanzia, quali sono i punti deboli e come iniziare.',
  tema: 'najemne',
  datum: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'co-to-je', nadpis: 'Cos’è l’abitazione con garanzia' },
    { id: 'kdo-ruci', nadpis: 'Chi ti garantisce: non il punto di contatto, ma il fornitore' },
    { id: 'rozsah', nadpis: 'Cosa copre la garanzia e quanto' },
    { id: 'podminky', nadpis: 'Condizioni: tetto del canone e durata dei contratti' },
    { id: 'postup', nadpis: 'La procedura passo per passo' },
    { id: 'plusy-minusy', nadpis: 'Pro e contro per un piccolo locatore' },
  ],
  faq: [
    {
      otazka: 'Il canone me lo garantisce direttamente lo Stato?',
      odpoved: 'Non direttamente. Ti garantisce un fornitore incaricato, con cui concludi un contratto di collaborazione. Può essere un comune, un fornitore di servizi sociali oppure un’agenzia immobiliare o una società di gestione incaricata dalla regione. Lo Stato finanzia i fornitori con contributi tramite la regione.',
    },
    {
      otazka: 'Quanto copre la garanzia?',
      odpoved: 'La legge fissa un minimo: in totale almeno il doppio del canone massimo ammesso in vigore alla firma del contratto di collaborazione. Con il fornitore potete concordare di più. La garanzia copre solo la parte del debito che non coprono il deposito cauzionale o l’assicurazione.',
    },
    {
      otazka: 'Posso chiedere per l’appartamento il canone di mercato?',
      odpoved: 'Solo fino al canone massimo ammesso. Lo calcola il Ministero dello sviluppo regionale dai prezzi delle offerte o dalla mappa dei canoni almeno una volta all’anno e lo pubblica sul suo sito. Nel primo anno di locazione non puoi aumentare il canone e per la durata del contratto di collaborazione non può salire oltre il tetto.',
    },
    {
      otazka: 'Per quanto tempo mi impegno?',
      odpoved: 'Nell’abitazione con garanzia il contratto di collaborazione si conclude per almeno due anni o a tempo indeterminato e il contratto di locazione a tempo determinato per almeno un anno. Nell’abitazione in sublocazione affitti l’appartamento al fornitore a tempo determinato per almeno due anni.',
    },
    {
      otazka: 'E se l’inquilino non paga e io non lo segnalo al fornitore?',
      odpoved: 'Il contratto di collaborazione deve obbligarti a segnalare i ritardi di pagamento e i reclami entro 15 giorni al massimo. Se non ce la fai, la garanzia si riduce dell’importo per cui l’inquilino era in ritardo. Controllare i pagamenti è quindi una condizione, non un consiglio.',
    },
    {
      otazka: 'Dove scopro chi offre l’abitazione con garanzia nel mio distretto?',
      odpoved: 'Al punto di contatto per l’abitazione, che da settembre 2026 si trova presso l’ufficio comunale di ogni comune con competenze estese, a Praga presso gli uffici dei quartieri. L’incarico ai fornitori lo rilascia l’ufficio regionale, quindi l’informazione ce l’ha anche la regione.',
    },
  ],
  zdroje: [
    'legge n. 175/2025 Racc., sul sostegno all’abitazione, in particolare § 9 e §§ da 41 a 53',
    'legge n. 129/2026 Racc., modifica della legge sul sostegno all’abitazione (in vigore dal 1° settembre 2026)',
    'Ministero dello sviluppo regionale (MMR): guida passo per passo «Bydlení s garancí»; pagina sulla legge sul sostegno all’abitazione su mmr.gov.cz',
    '§ 2295 del codice civile',
  ],
}

export default function GaranceNajemneho() {
  return (
    <>
      <Perex>
        «Lo Stato ti garantirà il canone.» Così si scriveva della legge sul sostegno all’abitazione fin
        dalla sua prima bozza. La verità è un po’ più complicata. La garanzia esiste, ma non la dà un
        ufficio e non la ottieni per qualsiasi inquilino. Ecco come funziona l’abitazione con garanzia
        dal 2026, cosa ci guadagni e quando conviene.
      </Perex>

      <Shrnuti>
        <li>La legge sul sostegno all’abitazione n. 175/2025 Racc. è in vigore dal 1° gennaio 2026, la grande modifica n. 129/2026 Racc. dal 1° settembre 2026.</li>
        <li>La garanzia non la dà il punto di contatto, ma un fornitore incaricato: un comune, un servizio sociale oppure un’agenzia immobiliare o una società di gestione.</li>
        <li>La garanzia copre canone, servizi, danni e l’indennità per l’appartamento non liberato, in totale almeno il doppio del canone massimo ammesso.</li>
        <li>In cambio accetti un canone più basso (il tetto), un vincolo più lungo e l’obbligo di segnalare i debiti entro 15 giorni.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">Cos’è l’abitazione con garanzia</H2>
      <P>
        La legge sul sostegno all’abitazione (zákon o podpoře bydlení) introduce diverse «misure di
        sostegno abitativo» per i nuclei familiari in emergenza abitativa (bytová nouze). Due di queste,
        che il Ministero dello sviluppo regionale (Ministerstvo pro místní rozvoj, MMR) chiama nel loro
        insieme <strong>abitazione con garanzia</strong> (bydlení s garancí), prevedono appartamenti
        privati:
      </P>
      <Tabulka
        hlavicka={['', 'Abitazione con garanzia', 'Abitazione in sublocazione']}
        radky={[
          ['A chi affitti', 'direttamente al nucleo iscritto nel registro', 'al fornitore, che dà l’appartamento in sublocazione al nucleo'],
          ['I tuoi contratti', 'contratto di collaborazione con il fornitore + contratto di locazione con il nucleo', 'contratto di locazione con il fornitore'],
          ['Chi ti paga il canone', 'l’inquilino direttamente o tramite il fornitore (secondo accordo)', 'il fornitore'],
          ['Durata minima', 'collaborazione 2 anni, locazione a tempo determinato almeno 1 anno', 'locazione al fornitore a tempo determinato almeno 2 anni'],
          ['La tua sicurezza', 'la garanzia del fornitore', 'il conduttore è il fornitore, non il nucleo'],
        ]}
      />
      <P>
        L’inquilino non è chiunque. È un nucleo familiare che ha iscritto nel registro il bisogno di una
        misura di sostegno abitativo. Da settembre 2026 sull’iscrizione decide l’Ufficio del lavoro ceco
        (Úřad práce ČR) e la precede una consulenza al punto di contatto per l’abitazione. Al nucleo
        spesso si affianca anche l’assistenza abitativa: un assistente sociale che lavora con loro nel
        lungo periodo perché mantengano l’alloggio.
      </P>

      <H2 id="kdo-ruci">Chi ti garantisce: non il punto di contatto, ma il fornitore</H2>
      <P>
        Qui si fa più confusione. Il <strong>punto di contatto per l’abitazione</strong> (kontaktní místo
        pro bydlení) è l’ufficio comunale di un comune con competenze estese (obec s rozšířenou
        působností), dal 1° settembre 2026 di tutti, a Praga 22 uffici dei quartieri. Dà consigli a
        chiunque abbia un problema con l’abitazione e coordina le misure di sostegno. Ma non gestisce
        appartamenti e non ti garantisce il canone.
      </P>
      <P>
        Ti garantisce il <strong>fornitore</strong> (poskytovatel), cioè un soggetto incaricato
        dall’ufficio regionale. Per legge può essere un fornitore registrato di servizi sociali,
        un’agenzia immobiliare o una società di gestione con almeno tre anni di esperienza nel settore,
        un comune, un quartiere o una regione. Gli incarichi di maggiore portata (da 11 appartamenti) li
        hanno comuni, regioni e fornitori esperti.
      </P>
      <P>
        Per questo il fornitore riceve dalla regione <strong>contributi</strong> da fondi statali e con
        questi copre anche mancati pagamenti e danni. La «garanzia dello Stato» è quindi una garanzia del
        fornitore, finanziata dallo Stato. Per te ne deriva una cosa pratica: la garanzia è solida
        quanto il fornitore con cui firmi.
      </P>
      <Ramecek druh="pozor">
        <p>
          Come locatore privato non puoi iscriverti al sistema da solo. L’appartamento nel registro degli
          appartamenti lo iscrive il fornitore, con il tuo consenso scritto. Senza un fornitore nel tuo
          distretto non c’è nessuna garanzia.
        </p>
      </Ramecek>

      <H2 id="rozsah">Cosa copre la garanzia e quanto</H2>
      <P>
        Il contratto di collaborazione obbliga il fornitore a pagarti i debiti della persona sostenuta
        (<Zakon>§ 42 della legge sul sostegno all’abitazione</Zakon>):
      </P>
      <Seznam>
        <Polozka><strong>il canone,</strong></Polozka>
        <Polozka><strong>i costi dei servizi</strong> (acconti, conguaglio del rendiconto),</Polozka>
        <Polozka>
          <strong>l’indennità ai sensi del § 2295 del codice civile</strong>, cioè un importo pari al
          canone per il periodo in cui l’inquilino, finita la locazione, non ha riconsegnato
          l’appartamento,
        </Polozka>
        <Polozka><strong>i danni all’appartamento o all’arredamento.</strong></Polozka>
      </Seznam>
      <H3>Importo della garanzia</H3>
      <P>
        La legge fissa solo un minimo: in totale <strong>almeno il doppio del canone massimo
        ammesso</strong> in vigore il giorno della conclusione del contratto di collaborazione. Con il
        fornitore puoi concordare di più, dipende dalle sue condizioni. La garanzia inoltre si applica
        solo alla parte del debito che non coprono il <OdkazClanek slug="jistota-kauce">deposito cauzionale</OdkazClanek> o
        l’assicurazione. Il fornitore garantisce anche i debiti sorti durante il contratto, quando questo
        è già terminato.
      </P>
      <Ramecek druh="priklad">
        <p>
          Appartamento di 50 m² in un distretto dove il canone massimo ammesso risulta di 260 CZK/m² (la
          cifra è solo illustrativa, quella reale la pubblica il MMR). Il tetto del canone è
          13.000 CZK. Il minimo legale della garanzia è 26.000 CZK. L’inquilino smette di pagare, il
          debito per tre mesi è di 39.000 CZK e hai un deposito di 26.000 CZK. Prima si compensa il
          deposito, i restanti 13.000 CZK li paga il fornitore.
        </p>
      </Ramecek>
      <H3>Attenzione ai 15 giorni</H3>
      <P>
        Se l’inquilino paga direttamente a te, il contratto di collaborazione deve obbligarti a
        comunicare al fornitore ogni ritardo di pagamento e ogni reclamo <strong>entro 15 giorni al
        massimo</strong> (<Zakon>§ 43</Zakon>). Se non ce la fai, la garanzia si riduce dell’importo per
        cui l’inquilino era in ritardo. Entro 15 giorni devi segnalare anche la variazione del canone.
        Chi controlla i pagamenti una volta ogni tre mesi, perde una parte della garanzia.
      </P>

      <H2 id="podminky">Condizioni: tetto del canone e durata dei contratti</H2>
      <H3>Canone massimo ammesso</H3>
      <P>
        Il canone alla firma del contratto non può superare il <strong>canone massimo ammesso</strong>{' '}
        (<Zakon>§ 9</Zakon>). Si calcola come superficie calpestabile dell’appartamento per il valore del
        canone che il Ministero dello sviluppo regionale fissa almeno una volta all’anno dai prezzi delle
        offerte di locazione o dalla mappa dei canoni del Ministero delle finanze. I valori sono per i
        singoli distretti dei comuni con competenze estese e per categorie di dimensione degli
        appartamenti, Praga ha un unico valore. Li pubblica il MMR sul suo sito.
      </P>
      <P>
        Il tetto dovrebbe avvicinarsi al canone usuale in zona. Per un appartamento sopra la media del
        mercato, però, otterrai meno di quanto otterresti liberamente. Confrontalo con quanto mostra
        l’articolo sull’<OdkazClanek slug="vyse-najemneho">importo del canone</OdkazClanek>.
      </P>
      <H3>Aumento del canone</H3>
      <Seznam>
        <Polozka>nel <strong>primo anno di locazione</strong> non puoi aumentare il canone,</Polozka>
        <Polozka>per tutta la durata del contratto di collaborazione il canone non può salire oltre il canone massimo ammesso,</Polozka>
        <Polozka>
          per il resto valgono le normali regole sull’<OdkazClanek slug="zvyseni-najmu">aumento del canone</OdkazClanek> secondo
          il codice civile.
        </Polozka>
      </Seznam>
      <H3>Appartamento e durata dei contratti</H3>
      <Seznam>
        <Polozka>l’appartamento deve rispettare gli standard funzionali di base e superare un sopralluogo,</Polozka>
        <Polozka>non puoi avere debiti per il fondo riparazioni e i servizi verso il condominio (SVJ) o l’amministratore,</Polozka>
        <Polozka>la posizione dell’appartamento non deve aggravare l’esclusione sociale nella zona,</Polozka>
        <Polozka>
          contratto di collaborazione per almeno 2 anni o a tempo indeterminato, locazione
          a <OdkazHeslo slug="doba-urcita">tempo determinato</OdkazHeslo> per almeno 1 anno,
        </Polozka>
        <Polozka>nell’abitazione in sublocazione, locazione al fornitore a tempo determinato per almeno 2 anni.</Polozka>
      </Seznam>

      <H2 id="postup">La procedura passo per passo</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Scopri chi offre l’abitazione con garanzia nel tuo distretto.</strong> Chiedi al punto
          di contatto per l’abitazione presso l’ufficio del comune con competenze estese o all’ufficio
          regionale, che rilascia gli incarichi.
        </Polozka>
        <Polozka>
          <strong>Concorda le condizioni.</strong> Abitazione con garanzia o in sublocazione? Quale importo
          della garanzia, chi si occupa delle riparazioni, l’inquilino paga direttamente a te o tramite il
          fornitore? Tutto questo deve regolarlo il contratto di collaborazione.
        </Polozka>
        <Polozka>
          <strong>Iscrizione dell’appartamento nel registro.</strong> La presenta il fornitore con il tuo
          consenso scritto, foto e dati dell’appartamento. Dimostri di non avere debiti verso il
          condominio. Segue il controllo dei documenti e un sopralluogo. In quel momento l’appartamento
          non deve essere per forza vuoto.
        </Polozka>
        <Polozka>
          <strong>Scelta del nucleo.</strong> Il fornitore ti procura gratuitamente un inquilino dal
          registro, in collaborazione con il punto di contatto e l’assistenza.
        </Polozka>
        <Polozka>
          <strong>Firma dei contratti.</strong> Contratto di collaborazione con il fornitore e contratto di
          locazione con il nucleo, oppure, nell’abitazione in sublocazione, contratto di locazione con il
          fornitore. Controlla anche i normali requisiti del <OdkazClanek slug="najemni-smlouva">contratto di locazione</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>La locazione è in corso.</strong> Controlli i pagamenti e segnali entro 15 giorni ritardi
          e reclami. Il fornitore ti informa entro 15 giorni dei problemi di cui viene a sapere per altre
          vie e della gestione dei reclami entro 5 giorni lavorativi.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Il sistema è nuovo. I fornitori chiedono l’incarico da gennaio 2026 e il ministero stesso
          prevedeva che i primi nuclei si sarebbero trasferiti negli appartamenti non prima di settembre
          2026. In molti distretti quindi il fornitore sta appena iniziando, o ancora non c’è. Le
          condizioni concrete, che oltre alla legge variano da fornitore a fornitore, fattele confermare
          per iscritto.
        </p>
      </Ramecek>

      <H2 id="plusy-minusy">Pro e contro per un piccolo locatore</H2>
      <Tabulka
        hlavicka={['Cosa ottieni', 'Cosa dai in cambio']}
        radky={[
          ['garanzia per canone, servizi, danni e appartamento non liberato', 'canone al massimo fino al tetto, primo anno senza aumenti'],
          ['l’inquilino te lo trova gratis il fornitore', 'l’inquilino non lo scegli del tutto liberamente, è un nucleo in emergenza abitativa'],
          ['assistenza che affronta i problemi con il nucleo prima che diventino debiti', 'vincolo di almeno 1–2 anni'],
          ['nell’abitazione in sublocazione tratti solo con il fornitore', 'obbligo di segnalare ritardi e reclami entro 15 giorni, altrimenti la garanzia si riduce'],
          ['locazione stabile senza cercare nuovi inquilini', 'la garanzia ha un tetto, per un danno grande potrebbe non bastare'],
        ]}
      />
      <H3>Quando ha senso</H3>
      <Seznam>
        <Polozka>l’appartamento è piuttosto nella media e il canone di mercato non si discosta molto dal tetto,</Polozka>
        <Polozka>resta vuoto o gli inquilini cambiano spesso,</Polozka>
        <Polozka>vuoi una locazione stabile per anni e non ti pesa collaborare con un assistente sociale,</Polozka>
        <Polozka>nel distretto opera un fornitore di cui ti fidi.</Polozka>
      </Seznam>
      <H3>Quando meglio di no</H3>
      <Seznam>
        <Polozka>appartamento di livello superiore, per cui il tetto abbassa molto il canone,</Polozka>
        <Polozka>appartamento che entro due anni ti servirà per te o per venderlo,</Polozka>
        <Polozka>non hai modo di controllare i pagamenti e segnalare i debiti in tempo.</Polozka>
      </Seznam>
      <P>
        Comunque tu decida, la base resta la stessa: <OdkazClanek slug="provereni-najemnika">verificare
        l’inquilino</OdkazClanek>, avere un deposito ragionevole e sapere cosa fare
        quando <OdkazClanek slug="neplatici-najemnik">l’inquilino non paga</OdkazClanek>. La garanzia
        riduce il rischio, ma non gestisce l’appartamento al posto tuo.
      </P>

      <Ramecek druh="housio">
        <p>
          Il termine di 15 giorni per segnalare il debito è proprio il punto in cui la garanzia si perde.
          Housio tiene per ogni locazione la richiesta dei pagamenti e lo storico del debito mese per
          mese e, nei piani a pagamento, ti avvisa via e-mail quando il canone non arriva. Per la
          segnalazione al fornitore hai così i numeri a portata di mano.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 dicembre 2026" zdroje={META.zdroje} />
    </>
  )
}
