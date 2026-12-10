import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'predavaci-protokol',
  nadpis: 'Verbale di consegna dell’appartamento in Repubblica Ceca: cosa scriverci',
  perex: 'Un documento facoltativo che decide le liti sul deposito cauzionale. Cosa annotare, come fotografare, perché le letture dei contatori contano più della descrizione delle pareti e come si fa il verbale alla riconsegna.',
  tema: 'smlouva',
  datum: '2026-10-01',
  minut: 7,
  sekce: [
    { id: 'proc', nadpis: 'Perché farlo, se non è obbligatorio' },
    { id: 'co', nadpis: 'Cosa deve contenere il verbale' },
    { id: 'meridla', nadpis: 'Contatori: la riga più importante del verbale' },
    { id: 'fotky', nadpis: 'Come fotografare perché serva a qualcosa' },
    { id: 'konec', nadpis: 'Il verbale alla riconsegna dell’appartamento' },
    { id: 'chyby', nadpis: 'Cosa evitare' },
  ],
  faq: [
    {
      otazka: 'Il verbale di consegna è obbligatorio?',
      odpoved: 'No, la legge non lo richiede. Nella pratica però decide le liti sul deposito cauzionale e sul rendiconto: senza verbale non puoi dimostrare in che stato fosse l’appartamento all’inizio né quali fossero le letture dei contatori.',
    },
    {
      otazka: 'E se l’inquilino si rifiuta di firmare il verbale?',
      odpoved: 'Senza firma il verbale ha meno peso, ma non zero: fai una documentazione fotografica con data e chiama un testimone. Il rifiuto di firmare è già di per sé un segnale che forse non vale la pena iniziare la locazione.',
    },
    {
      otazka: 'Il verbale deve far parte del contratto?',
      odpoved: 'Non è necessario, ma è pratico. Come allegato al contratto è chiaro a cosa si riferisce e l’inquilino lo firma insieme al contratto.',
    },
    {
      otazka: 'Per quanto tempo conservare verbale e foto?',
      odpoved: 'Almeno fino alla restituzione del deposito cauzionale e al rendiconto dopo la fine della locazione, meglio ancora più a lungo. Le liti per danni possono emergere anche a distanza di tempo, e un archivio digitale non costa nulla.',
    },
  ],
  zdroje: ['prassi secondo il § 2235 e segg. del codice civile'],
}

export default function PredavaciProtokol() {
  return (
    <>
      <Perex>
        Il verbale di consegna (předávací protokol) è un documento facoltativo che decide la maggior
        parte delle liti sul deposito cauzionale. Se ce l’hai, quasi non ti serve mai, perché non c’è
        niente su cui litigare. Se non ce l’hai, paghi tu.
      </Perex>

      <Shrnuti>
        <li>Senza verbale non dimostri che il danno è avvenuto durante la locazione e non puoi trattenere nulla dal deposito.</li>
        <li>Le letture dei contatori contano più della descrizione delle pareti: senza di esse il primo rendiconto è una stima.</li>
        <li>Fotografa con la data, sia l’insieme sia i dettagli, e allega le foto al verbale.</li>
        <li>Fai lo stesso verbale anche alla riconsegna dell’appartamento.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="proc">Perché farlo, se non è obbligatorio</H2>
      <P>
        A fine locazione le domande sono due: quanta acqua e quanto riscaldamento ha consumato
        l’inquilino e cosa ha rotto nell’appartamento. A entrambe risponde il verbale del primo giorno.
        Senza, è la tua parola contro la sua, e poiché l’onere della prova spetta a chi vuole trattenere
        qualcosa dal deposito cauzionale (jistota), perdi tu.
      </P>
      <P>
        Sono quindici minuti di lavoro alla consegna dell’appartamento. Non è una formalità da avvocati:
        è il documento su cui si calcolano i soldi.
      </P>

      <H2 id="co">Cosa deve contenere il verbale</H2>
      <Seznam>
        <Polozka><strong>Data e ora della consegna</strong> e chi era presente.</Polozka>
        <Polozka><strong>Identificazione dell’appartamento</strong> e del contratto a cui il verbale si riferisce.</Polozka>
        <Polozka><strong>Letture di tutti i contatori</strong>, con i numeri di matricola.</Polozka>
        <Polozka><strong>Numero di chiavi consegnate</strong>: appartamento, portone, cassetta postale, cantina ed eventuali badge.</Polozka>
        <Polozka><strong>Elenco degli arredi e delle dotazioni</strong>: elettrodomestici con il modello, mobili, illuminazione.</Polozka>
        <Polozka><strong>Stato delle stanze</strong>, in modo breve e concreto, compresi i difetti già presenti.</Polozka>
        <Polozka><strong>Pulizia e tinteggiatura</strong>: quando l’appartamento è stato imbiancato l’ultima volta, stato dei pavimenti.</Polozka>
        <Polozka><strong>Firme di entrambe le parti</strong> e la nota che le foto costituiscono allegato.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Anche i difetti già presenti vanno nel verbale. Se scrivi «piastrella crepata in bagno»,
          proteggi te stesso e l’inquilino, e a fine locazione non vi contenderete chi l’ha causata.
        </p>
      </Ramecek>

      <H2 id="meridla">Contatori: la riga più importante del verbale</H2>
      <Tabulka
        hlavicka={['Contatore', 'Cosa annotare', 'Perché']}
        radky={[
          ['Acqua fredda', 'lettura in m³ + numero di matricola', 'ripartizione dell’acqua e delle acque reflue'],
          ['Acqua calda', 'lettura in m³ + numero di matricola', 'l’acqua calda si ripartisce a parte'],
          ['Elettricità', 'lettura + numero del contatore + codice EAN', 'voltura del punto di fornitura'],
          ['Gas', 'lettura + numero del contatore + codice EIC', 'voltura del punto di fornitura'],
          ['Riscaldamento / ripartitori', 'lettura sui ripartitori', 'ripartizione proporzionale dei costi di riscaldamento'],
        ]}
      />
      <P>
        Se il punto di fornitura è intestato direttamente all’inquilino, fai la voltura presso il
        fornitore lo stesso giorno della consegna: altrimenti ti arriva la bolletta per energia
        consumata da qualcun altro.
      </P>

      <H2 id="fotky">Come fotografare perché serva a qualcosa</H2>
      <Seznam>
        <Polozka><strong>Ogni stanza da un angolo</strong>, così si vede l’insieme.</Polozka>
        <Polozka><strong>Il dettaglio di ogni difetto annotato</strong>, più una foto da lontano per capire dov’è.</Polozka>
        <Polozka><strong>I display dei contatori</strong>, in modo che si leggano sia le cifre sia il numero di matricola.</Polozka>
        <Polozka><strong>Gli elettrodomestici, comprese le targhette con il modello.</strong></Polozka>
        <Polozka><strong>Niente filtri e niente ritocchi</strong>: originali con la data di scatto.</Polozka>
      </Seznam>
      <P>
        Salva le foto dove le ritroverai anche fra tre anni. Il telefono si perde, le e-mail si cancellano.
      </P>

      <H2 id="konec">Il verbale alla riconsegna dell’appartamento</H2>
      <P>
        Stessa procedura, solo al contrario. Riprendi l’appartamento di persona e con verbale, annota le
        letture dei contatori e lo stato dell’appartamento, ritira tutte le chiavi e aggiungi cosa va
        riparato o addebitato.
      </P>
      <Seznam cislovany>
        <Polozka>Percorri l’appartamento seguendo il verbale d’ingresso, voce per voce.</Polozka>
        <Polozka>Fotografa gli stessi punti dell’inizio.</Polozka>
        <Polozka>Annota le letture finali dei contatori e comunicale ai fornitori.</Polozka>
        <Polozka>Metti per iscritto cosa va oltre la normale usura e fallo firmare all’inquilino.</Polozka>
        <Polozka>Indica nel verbale quando e come regolerai il <OdkazClanek slug="jistota-kauce">deposito cauzionale</OdkazClanek>.</Polozka>
      </Seznam>

      <H2 id="chyby">Cosa evitare</H2>
      <Seznam>
        <Polozka><strong>Formule generiche.</strong> «L’appartamento è in buono stato» non dimostra nulla.</Polozka>
        <Polozka><strong>Numeri di matricola mancanti.</strong> Senza di essi non si capisce se il contatore è stato sostituito.</Polozka>
        <Polozka><strong>Verbale senza firme.</strong> Un foglio non firmato in tribunale vale la metà.</Polozka>
        <Polozka><strong>Foto senza data.</strong> Si può sempre obiettare che sono state scattate dopo.</Polozka>
        <Polozka><strong>Una sola copia.</strong> Firmate entrambi, ve ne portate una copia a testa.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          In Housio carichi verbale e foto sull’immobile a cui si riferiscono, così non devi cercarli in
          un’e-mail di due anni fa. Le letture dei contatori si inseriscono come rilevazioni, da cui poi
          si calcola il <OdkazClanek slug="vyuctovani-sluzeb">rendiconto</OdkazClanek>, e tutto esce in un
          unico export quando bisogna documentare qualcosa.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 ottobre 2026" zdroje={META.zdroje} />
    </>
  )
}
