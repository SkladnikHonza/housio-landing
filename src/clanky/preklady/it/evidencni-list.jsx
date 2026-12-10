import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'evidencni-list',
  nadpis: 'Scheda del canone (evidenční list) in Repubblica Ceca: a cosa serve e cosa scriverci',
  perex: 'L’unico allegato al contratto che puoi modificare senza un’integrazione, purché il contratto vi faccia riferimento nel modo giusto. Cosa contiene, quando emetterne una nuova e quale clausola del contratto fa la differenza.',
  tema: 'najemne',
  datum: '2026-10-01',
  minut: 6,
  sekce: [
    { id: 'co', nadpis: 'Che cos’è e perché tenerla' },
    { id: 'veta', nadpis: 'La clausola senza la quale è solo carta' },
    { id: 'obsah', nadpis: 'Cosa deve contenere la scheda del canone' },
    { id: 'kdy', nadpis: 'Quando emetterne una nuova' },
    { id: 'doruceni', nadpis: 'Come consegnarla' },
  ],
  faq: [
    {
      otazka: 'La scheda del canone è obbligatoria?',
      odpoved: 'No. Per le locazioni regolate dal codice civile non ha base nella legge: risale ai tempi del canone regolamentato. È un allegato volontario al contratto, ma nella pratica torna molto utile.',
    },
    {
      otazka: 'Posso usarla per aumentare il canone?',
      odpoved: 'La scheda si limita a riportare l’importo che hai validamente concordato o fatto valere. L’aumento del canone ha regole proprie e non lo ottieni semplicemente emettendo una nuova scheda.',
    },
    {
      otazka: 'L’inquilino deve firmarla?',
      odpoved: 'Per la prima scheda conviene la firma di entrambe le parti, perché fa parte del contratto. Per le successive modifiche degli acconti basta una comunicazione scritta con la motivazione, se il contratto lo consente.',
    },
    {
      otazka: 'Che differenza c’è tra la scheda del canone e il prospetto dei pagamenti?',
      odpoved: 'La scheda è un documento concordato per l’appartamento. Il prospetto dei pagamenti (předpis plateb) è ciò che ne deriva per un mese specifico. Nei tuoi registri conviene avere entrambi: la scheda come documento e il prospetto come cifra con cui confrontare i pagamenti effettivi.',
    },
  ],
  zdroje: ['prassi secondo la legge n. 67/2013 Racc. e il § 2235 e segg. del codice civile'],
}

export default function EvidencniList() {
  return (
    <>
      <Perex>
        La scheda del canone (evidenční list nájemného) oggi non ha più base nella legge: risale ai
        tempi del canone regolamentato. Eppure molti locatori continuano a usarla, e per un buon motivo:
        è l’unico allegato al contratto che puoi modificare senza un’integrazione.
      </Perex>

      <Shrnuti>
        <li>Non è obbligatoria, ma ti risparmia un’integrazione al contratto a ogni cambio degli acconti.</li>
        <li>Funziona solo se il contratto vi fa riferimento in modo esplicito.</li>
        <li>Gli acconti devono essere suddivisi per singolo servizio, non indicati con un unico importo.</li>
        <li>Non serve ad aumentare il canone: per quello c’è una procedura a parte.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">Che cos’è e perché tenerla</H2>
      <P>
        La scheda del canone è un prospetto di una pagina che, per un appartamento specifico, riporta il
        canone, i singoli acconti per i servizi (zálohy na služby) e il numero di persone su cui gli
        acconti sono calcolati. Il contratto di locazione vi fa riferimento e così la scheda ne diventa
        parte integrante.
      </P>
      <P>
        Il vantaggio è puramente pratico. Se cambia il prezzo dell’acqua o nell’appartamento si trasferisce
        un’altra persona, non devi firmare un’integrazione al contratto: emetti una nuova scheda con la
        data di decorrenza, la mandi all’inquilino e hai la prova di quali acconti valgono e da quando.
      </P>

      <H2 id="veta">La clausola senza la quale è solo carta</H2>
      <Ramecek druh="vzor">
        <p>
          «L’importo del canone e degli acconti per i servizi è indicato nella scheda del canone, che
          costituisce allegato al presente contratto. Il locatore ha facoltà di modificare l’importo degli
          acconti per i servizi in caso di variazione del prezzo del servizio, dell’entità dei consumi o del
          numero di persone che utilizzano l’appartamento; comunica il nuovo importo al conduttore per
          iscritto, indicandone il motivo, almeno un mese di calendario prima della sua decorrenza.»
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Senza una clausola del genere, la nuova scheda è solo carta e la modifica degli acconti va fatta
          con un’integrazione firmata dall’inquilino. Se si rifiuta di firmarla, restano validi gli acconti
          originari.
        </p>
      </Ramecek>

      <H2 id="obsah">Cosa deve contenere la scheda del canone</H2>
      <Tabulka
        hlavicka={['Voce', 'Perché c’è']}
        radky={[
          ['Identificazione dell’appartamento', 'Indirizzo, numero dell’unità, superficie: serve per ripartire i costi in base alla superficie'],
          ['Inquilino e numero di persone', 'Acqua e rifiuti si ripartiscono in base al numero di persone'],
          ['Canone a parte', 'Separato dagli acconti, per le tasse e per il rendiconto'],
          ['Acconti per ogni singolo servizio', 'Un unico importo complessivo non permette di fare il rendiconto'],
          ['Pagamento mensile totale', 'Quanto deve versare l’inquilino'],
          ['Data di decorrenza', 'Da quando valgono i nuovi importi'],
        ]}
      />
      <Ramecek druh="priklad">
        <p><strong>Scheda del canone al 1° gennaio 2026 — appartamento 2+kk (due locali con angolo cottura), Opavská 3, Krnov, 2 persone, 54 m²</strong></p>
        <p>
          Canone 20.000 · riscaldamento 1.800 · acqua calda 800 · acqua fredda 600 · elettricità parti
          comuni 150 · rifiuti 200 · ascensore e pulizie 450
        </p>
        <p>
          Totale mensile <strong>24.000 CZK</strong>, da pagare entro il 15 del mese.
          Gli acconti corrispondono al rendiconto del 2025 maggiorato dell’8%.
        </p>
      </Ramecek>
      <P>
        Gli acconti suddivisi contano più di quanto sembri. Se nella scheda c’è solo «acconti 4.000 CZK»,
        non hai una base da cui partire per il <OdkazClanek slug="vyuctovani-sluzeb">rendiconto dei servizi</OdkazClanek> e
        l’inquilino ha tutto il diritto di chiedere quanto di quella cifra sia andato al riscaldamento.
      </P>

      <H2 id="kdy">Quando emetterne una nuova</H2>
      <Seznam>
        <Polozka>dopo il rendiconto annuale, se gli acconti sono chiaramente insufficienti o inutilmente alti,</Polozka>
        <Polozka>quando cambia il numero di persone nell’appartamento,</Polozka>
        <Polozka>quando cambia il prezzo del fornitore o gli acconti richiesti dal condominio (SVJ),</Polozka>
        <Polozka>quando cambia il canone; qui però attenzione, <OdkazClanek slug="zvyseni-najmu">l’aumento ha regole proprie</OdkazClanek> e la scheda si limita a riportarlo.</Polozka>
      </Seznam>

      <H2 id="doruceni">Come consegnarla</H2>
      <P>
        Per iscritto e in modo da poter dimostrare la consegna: con raccomandata, tramite casella dati
        (datová schránka) o con firma per ricevuta sulla seconda copia. Lascia all’inquilino un tempo
        ragionevole, di solito dall’inizio del mese successivo, mai con effetto retroattivo. E indica
        sempre il motivo della modifica: «perché sì» non è un motivo, «dal rendiconto del 2025 è emerso
        un conguaglio a debito di 7.600 CZK» lo è.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio inserisci il canone e i singoli acconti dell’immobile come modello di locazione. Da
          questo si compone il prospetto dei pagamenti di ogni mese, così la scheda del canone e il
          rendiconto poggiano sugli stessi numeri dei pagamenti mensili. Quando modifichi gli acconti, i
          nuovi valgono dalla data che inserisci: i mesi precedenti restano com’erano davvero.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 ottobre 2026" zdroje={META.zdroje} />
    </>
  )
}
