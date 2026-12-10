import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dodatek-ke-smlouve',
  nadpis: 'Integrazione al contratto d’affitto in Repubblica Ceca: quando serve e cosa scrivere',
  perex: 'Cosa si può cambiare con una semplice comunicazione, cosa solo con un’integrazione e cosa non si può cambiare nemmeno con la firma di entrambe le parti. Con un modello e un elenco delle modifiche per cui ci si dimentica più spesso dell’integrazione.',
  tema: 'smlouva',
  datum: '2026-10-05',
  minut: 7,
  sekce: [
    { id: 'kdy', nadpis: 'Quando ti serve un’integrazione e quando no' },
    { id: 'co-patri', nadpis: 'Cosa deve contenere l’integrazione' },
    { id: 'vzor', nadpis: 'Come si presenta un’integrazione' },
    { id: 'nejde', nadpis: 'Cosa non cambi nemmeno con la firma' },
    { id: 'chyby', nadpis: 'Gli errori più comuni' },
  ],
  faq: [
    {
      otazka: 'L’integrazione deve essere scritta?',
      odpoved: 'Sì. Il contratto di locazione di un appartamento deve avere forma scritta e la stessa forma deve avere anche la sua modifica. Un accordo verbale su un canone più alto in tribunale si dimostra molto male.',
    },
    {
      otazka: 'Mi serve un’integrazione per cambiare gli acconti per i servizi?',
      odpoved: 'Se il contratto rimanda alla scheda del canone e consente di modificare gli acconti con una comunicazione scritta, l’integrazione non ti serve. Senza quella clausola, sì.',
    },
    {
      otazka: 'Come si proroga una locazione a tempo determinato?',
      odpoved: 'Con un’integrazione che riporta la nuova data di scadenza, firmata prima che scada il periodo originario. Se il periodo scade e l’inquilino continua ad abitarci per tre mesi senza che tu lo inviti a lasciare l’appartamento, la locazione si rinnova da sola, per la stessa durata e al massimo per due anni.',
    },
    {
      otazka: 'Posso aumentare il canone con un’integrazione?',
      odpoved: 'Con l’accordo di entrambe le parti sì, ed è la strada più rapida. Se l’inquilino non è d’accordo, l’integrazione non nasce e resta la procedura di legge, con la proposta, il termine di due mesi e il tetto del venti per cento in tre anni.',
    },
    {
      otazka: 'Quante integrazioni può avere un contratto?',
      odpoved: 'Quante ne servono, ma dopo la terza conviene pensare a un nuovo contratto. Integrazioni numerate che si sovrascrivono a vicenda sono una fonte frequente di liti su cosa valga davvero.',
    },
  ],
  zdroje: ['§ 2235 e segg. del codice civile', '§ 564 del codice civile'],
}

export default function DodatekKeSmlouve() {
  return (
    <>
      <Perex>
        L’integrazione (dodatek) è il modo più semplice per modificare un contratto già firmato, ed è
        anche la cosa di cui ci si dimentica più spesso. Metà delle liti tra locatore e inquilino nasce
        dal fatto che le parti si sono accordate a voce su qualcosa e dopo un anno ognuna lo ricorda
        in modo diverso.
      </Perex>

      <Shrnuti>
        <li>L’integrazione deve essere scritta e firmata da entrambe le parti.</li>
        <li>Gli acconti per i servizi si possono cambiare senza integrazione, se il contratto lo prevede tramite la scheda del canone.</li>
        <li>Con un’integrazione aumenti il canone solo di comune accordo; senza consenso vale la procedura di legge.</li>
        <li>Dopo la terza integrazione è più pulito redigere un nuovo contratto.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Quando ti serve un’integrazione e quando no</H2>
      <Tabulka
        hlavicka={['Modifica', 'Basta una comunicazione?', 'Serve un’integrazione?']}
        radky={[
          ['Importo degli acconti per i servizi', 'sì, se il contratto lo prevede', 'altrimenti sì'],
          ['Importo del canone di comune accordo', 'no', 'sì'],
          ['Proroga del tempo determinato', 'no', 'sì'],
          ['Cambio del numero di persone nell’appartamento', 'lo comunica l’inquilino', 'no'],
          ['Cambio del conto bancario del locatore', 'sì, comunicazione scritta', 'no'],
          ['Ingresso di un altro inquilino', 'no', 'sì'],
          ['Modifica dell’importo del deposito cauzionale', 'no', 'sì'],
        ]}
      />
      <P>
        La prima riga è quella che ti fa risparmiare più lavoro. Se il contratto contiene una clausola
        secondo cui l’importo degli acconti è fissato dalla
        <OdkazHeslo slug="evidencni-list"> scheda del canone (evidenční list)</OdkazHeslo> e il locatore
        può modificarlo con una comunicazione scritta motivata, non devi andare a caccia di firme dopo
        ogni rendiconto.
      </P>

      <H2 id="co-patri">Cosa deve contenere l’integrazione</H2>
      <Seznam>
        <Polozka><strong>L’identificazione del contratto originario</strong>: data di stipula e parti, così è chiaro cosa si modifica.</Polozka>
        <Polozka><strong>Il numero progressivo dell’integrazione.</strong></Polozka>
        <Polozka><strong>L’articolo esatto che viene modificato</strong>, con il suo nuovo testo per intero, non solo «cambia l’importo».</Polozka>
        <Polozka><strong>La data di decorrenza</strong> della modifica.</Polozka>
        <Polozka><strong>La frase che le altre pattuizioni restano invariate.</strong></Polozka>
        <Polozka><strong>Le firme di entrambe le parti</strong> e la data della firma.</Polozka>
      </Seznam>

      <H2 id="vzor">Come si presenta un’integrazione</H2>
      <Ramecek druh="vzor">
        <p><strong>Integrazione n. 1 al contratto di locazione del 14 marzo 2025</strong></p>
        <p>
          Le parti contraenti, [locatore] e [conduttore], hanno stipulato in data 14 marzo 2025 un
          contratto di locazione relativo all’appartamento n. 4, Opavská 3, Krnov. Concordano la seguente
          modifica:
        </p>
        <p>
          L’articolo III, comma 1, del contratto è sostituito dal seguente testo: «Il canone ammonta a
          21.500 CZK mensili ed è dovuto sempre entro il 15° giorno del relativo mese di calendario sul
          conto del locatore n. 123456789/0800.»
        </p>
        <p>
          La presente modifica ha effetto dal 1° gennaio 2027. Le altre pattuizioni del contratto restano
          invariate. L’integrazione è redatta in due copie identiche, una per ciascuna parte.
        </p>
      </Ramecek>

      <H2 id="nejde">Cosa non cambi nemmeno con la firma</H2>
      <P>
        L’integrazione resta pur sempre un contratto, quindi non può aggirare ciò che la legge vieta
        nella locazione di un appartamento:
      </P>
      <Seznam>
        <Polozka>Accorciare il <OdkazHeslo slug="vypovedni-doba">periodo di preavviso</OdkazHeslo> previsto dalla legge o aggiungere motivi di disdetta oltre a quelli di legge.</Polozka>
        <Polozka>Aumentare il <OdkazHeslo slug="jistota">deposito cauzionale</OdkazHeslo>, sommato a un’eventuale penale contrattuale, oltre il triplo del canone mensile.</Polozka>
        <Polozka>Escludere il diritto dell’inquilino agli interessi sul deposito cauzionale.</Polozka>
        <Polozka>Vietare la registrazione della residenza permanente o l’accoglienza nel nucleo familiare di una persona vicina.</Polozka>
      </Seznam>
      <P>
        Di pattuizioni del genere non si tiene conto, anche se l’inquilino le firma. Il resto
        dell’integrazione però non decade: continua a valere.
      </P>

      <H2 id="chyby">Gli errori più comuni</H2>
      <Seznam cislovany>
        <Polozka><strong>Accordo verbale.</strong> «Ci siamo accordati al telefono» dopo un anno si dimostra malissimo.</Polozka>
        <Polozka><strong>Integrazione senza data di decorrenza.</strong> Poi le parti litigano su quando inizi a valere il nuovo importo.</Polozka>
        <Polozka><strong>Modifica descritta solo come differenza.</strong> Invece di «il canone aumenta di 1.500 CZK» scrivi il nuovo testo completo dell’articolo.</Polozka>
        <Polozka><strong>Proroga firmata dopo la scadenza.</strong> Se nel frattempo l’inquilino ha continuato ad abitarci e tu non l’hai invitato a liberare l’appartamento, dopo tre mesi la locazione può essersi rinnovata da sola (per la stessa durata, al massimo per due anni) e l’integrazione regola allora qualcosa di diverso da ciò che pensi.</Polozka>
        <Polozka><strong>Integrazione che modifica un articolo già modificato da un’altra integrazione.</strong> Fai sempre riferimento al testo vigente.</Polozka>
      </Seznam>
      <P>
        Per aumentare il canone senza il consenso dell’inquilino l’integrazione non nasce e bisogna
        seguire la via di legge, che spiego nell’articolo <OdkazClanek slug="zvyseni-najmu">Come aumentare il canone</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio gestisci il contratto sull’immobile specifico, con la sua validità e il prospetto
          dei pagamenti. Quando un’integrazione cambia il canone da una certa data, inserisci il nuovo
          importo e i pagamenti mensili si ricalcolano di conseguenza: i mesi precedenti restano
          all’importo originario, così i registri corrispondono a ciò che valeva davvero.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5 ottobre 2026" zdroje={META.zdroje} />
    </>
  )
}
