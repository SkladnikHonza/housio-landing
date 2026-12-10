import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dan-pri-prodeji-bytu',
  nadpis: 'Tasse sulla vendita di un appartamento in Repubblica Ceca: cinque anni, dieci o niente',
  perex: 'Nel 2021 il test temporale è passato da cinque a dieci anni, ma solo per gli appartamenti acquisiti da allora. Per quelli più vecchi resta quello di cinque. Quando il ricavato della vendita è esente, cosa fare se non superi il test e come si calcola la base imponibile.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 9,
  sekce: [
    { id: 'tri-cesty', nadpis: 'Tre strade per l’esenzione' },
    { id: 'casovy-test', nadpis: 'Il test temporale: cinque o dieci anni' },
    { id: 'bydliste', nadpis: 'Due anni di residenza' },
    { id: 'bytova-potreba', nadpis: 'Soldi usati per la propria abitazione' },
    { id: 'zaklad', nadpis: 'Se non sei esente: come si calcola l’imposta' },
    { id: 'chyby', nadpis: 'Quattro errori che costano centinaia di migliaia' },
  ],
  faq: [
    {
      otazka: 'Per il mio appartamento vale il test di cinque o di dieci anni?',
      odpoved: 'Decide il giorno di acquisizione del diritto di proprietà. Per gli immobili acquisiti fino al 31 dicembre 2020 vale il test originario di cinque anni, per quelli acquisiti dal 1° gennaio 2021 quello di dieci. Lo stabilisce la disposizione transitoria della legge n. 386/2020 Racc.',
    },
    {
      otazka: 'Da quando si conta il periodo: dalla firma del contratto o dal catasto?',
      odpoved: 'Dall’acquisizione del diritto di proprietà, cioè dagli effetti giuridici dell’iscrizione nel catasto. Questi si producono dal giorno della presentazione della domanda di iscrizione, non dal giorno in cui il catasto ha deciso. Il giorno della firma del contratto di compravendita, di per sé, non conta.',
    },
    {
      otazka: 'Devo indicare la vendita nella dichiarazione anche se è esente?',
      odpoved: 'Il reddito esente non lo indichi nella dichiarazione. Attenzione però all’obbligo di comunicazione per i redditi esenti oltre 5 milioni di corone: lo adempi con una comunicazione separata all’ufficio delle imposte (finanční úřad), non con la dichiarazione.',
    },
    {
      otazka: 'Si paga ancora l’imposta sull’acquisto di immobili?',
      odpoved: 'No. È stata abolita dalla legge n. 386/2020 Racc. e sono venuti meno anche gli obblighi per i quali il termine di presentazione della dichiarazione è scaduto dal 31 marzo 2020. L’acquirente quindi non paga nulla di quel quattro per cento del prezzo.',
    },
    {
      otazka: 'E se vendo l’appartamento in perdita?',
      odpoved: 'La perdita dalla vendita di un immobile ai sensi del § 10 non può essere fatta valere contro altri tipi di reddito. Si può solo compensare con un altro reddito dello stesso tipo nello stesso anno, cioè con il guadagno di un’altra vendita.',
    },
    {
      otazka: 'Il test si accorcia se ho ereditato l’appartamento?',
      odpoved: 'In caso di eredità da un parente in linea retta o dal coniuge, il periodo si riduce del tempo durante il quale l’immobile è stato dimostrabilmente di proprietà del defunto. Per gli altri defunti non si riduce.',
    },
  ],
  zdroje: [
    '§ 4, comma 1, lettere a) e b), della legge sulle imposte sui redditi',
    'legge n. 386/2020 Racc. (abolizione dell’imposta sull’acquisto, disposizioni transitorie)',
    '§ 10 e § 38v della legge sulle imposte sui redditi',
  ],
}

export default function DanPriProdejiBytu() {
  return (
    <>
      <Perex>
        La maggior parte delle vendite di appartamenti è esente da imposta. Ma «la maggior parte» è una
        magra consolazione quando proprio tu non ci rientri: per un appartamento da cinque milioni di
        corone si parla di centinaia di migliaia.
      </Perex>

      <Shrnuti>
        <li>Acquisito entro la fine del 2020 → test temporale di 5 anni. Dal 2021 → 10 anni.</li>
        <li>Due anni di residenza nell’appartamento danno l’esenzione a prescindere dal test temporale.</li>
        <li>Usare i soldi per le proprie esigenze abitative dà l’esenzione anche se il test non è superato.</li>
        <li>L’imposta sull’acquisto di immobili è stata abolita, l’acquirente non paga nulla.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="tri-cesty">Tre strade per l’esenzione</H2>
      <P>
        La legge offre tre motivi distinti per cui non devi tassare il ricavato della vendita. Basta
        soddisfarne uno.
      </P>
      <Tabulka
        hlavicka={['Strada', 'Condizione', 'Dove nella legge']}
        radky={[
          ['Test temporale', 'l’hai posseduto per 5 o 10 anni, a seconda della data di acquisizione', '§ 4, comma 1, lett. b)'],
          ['Residenza', 'hai avuto la residenza nell’appartamento negli ultimi 2 anni prima della vendita', '§ 4, comma 1, lett. a)'],
          ['Esigenze abitative', 'usi i soldi per procurarti la tua abitazione', '§ 4, comma 1, lett. a) e b)'],
        ]}
      />
      <P>
        Per un appartamento da investimento in cui non hai mai abitato e i cui soldi vuoi usare altrove,
        ne resta una sola: il test temporale. Per questo è quello di cui si parla di più.
      </P>

      <H2 id="casovy-test">Il test temporale: cinque o dieci anni</H2>
      <P>
        Fino al 2020 il test temporale (časový test) era di cinque anni. La legge n. 386/2020 Racc. lo ha
        portato a dieci anni dal 1° gennaio 2021. Fondamentale è ciò che dice la sua disposizione
        transitoria: per un immobile acquisito
        <strong> prima</strong> dell’entrata in vigore della modifica si applica l’esenzione secondo la
        versione precedente.
      </P>
      <Ramecek druh="priklad">
        <p>
          Appartamento comprato a settembre 2019 → vale il test di cinque anni, da settembre 2024 la vendita è esente.<br />
          Appartamento comprato a febbraio 2021 → vale il test di dieci anni, sarà esente solo da febbraio 2031.<br />
          Due vicini, appartamenti quasi identici, cinque anni di differenza.
        </p>
      </Ramecek>
      <P>
        Il periodo si conta dall’<strong>acquisizione del diritto di proprietà</strong>, che per un
        immobile iscritto nel catasto è il giorno in cui si sono prodotti gli effetti giuridici
        dell’iscrizione, cioè il giorno di presentazione della domanda di iscrizione. Non il giorno della
        firma del contratto di compravendita e non il giorno in cui il catasto ha deciso.
      </P>
      <Ramecek druh="pozor">
        <p>
          Il <Zakon>§ 4</Zakon> prevede per entrambi i test un’eccezione che spesso si dimentica:
          l’esenzione non si applica agli immobili che sono o, nel periodo rilevante, sono stati inclusi nel
          patrimonio aziendale. Per il test di cinque anni sono 2 anni dall’esclusione, per quello di dieci
          10 anni prima della vendita. Se hai avuto l’appartamento nel patrimonio aziendale come lavoratore
          autonomo (OSVČ), tienine conto a parte.
        </p>
      </Ramecek>

      <H2 id="bydliste">Due anni di residenza</H2>
      <P>
        La seconda strada riguarda la propria abitazione: se nell’appartamento hai avuto la
        <strong> residenza per almeno 2 anni immediatamente prima della vendita</strong>, il ricavato è
        esente indipendentemente da quanto tempo possiedi l’appartamento.
      </P>
      <P>
        La residenza (bydliště) non è la stessa cosa della residenza anagrafica registrata in comune
        (trvalý pobyt). È il luogo in cui ti trattieni davvero con l’intenzione di viverci: la residenza
        anagrafica è solo una delle prove. L’ufficio delle imposte guarda anche dove ti arriva la posta,
        dove hai i contratti per le utenze e dove hai abitato realmente.
      </P>
      <P>
        Per un appartamento da investimento questa strada di regola non entra in gioco. La cito perché
        torna utile quando stai decidendo quale di due appartamenti vendere.
      </P>

      <H2 id="bytova-potreba">Soldi usati per la propria abitazione</H2>
      <P>
        La terza strada è il freno d’emergenza: anche se non superi il test, il ricavato è esente se i
        fondi ottenuti <strong>li usi per procurarti la tua abitazione</strong>.
      </P>
      <Seznam>
        <Polozka>
          <strong>Deve trattarsi delle tue esigenze abitative</strong>, non di un appartamento per figli o
          genitori, e non di un altro appartamento da investimento.
        </Polozka>
        <Polozka>
          <strong>L’utilizzo è vincolato a dei termini</strong> e va comunicato all’ufficio delle imposte.
          È il punto in cui conviene una consulenza con un consulente fiscale prima di firmare il contratto
          di compravendita, non a marzo al momento della dichiarazione.
        </Polozka>
        <Polozka>
          <strong>Estinguere il mutuo</strong> sulla propria abitazione conta come esigenza abitativa.
          Estinguere il mutuo su un appartamento in affitto no.
        </Polozka>
      </Seznam>

      <H2 id="zaklad">Se non sei esente: come si calcola l’imposta</H2>
      <P>
        Il ricavato non esente dalla vendita di un immobile rientra tra gli altri redditi
        ai sensi del <Zakon>§ 10</Zakon>. La base imponibile è la differenza tra ricavi e spese.
      </P>
      <Tabulka
        hlavicka={['Cosa si deduce', 'Nota']}
        radky={[
          ['Il prezzo d’acquisto a cui hai comprato l’appartamento', 'per quelli ereditati o ricevuti in dono si procede diversamente'],
          ['Costi dimostrabilmente sostenuti per riparazioni e manutenzione', 'servono i documenti'],
          ['Migliorie tecniche', 'una ristrutturazione che ne ha aumentato il valore'],
          ['Costi legati alla vendita', 'provvigione, perizia, servizi legali'],
          ['Gli ammortamenti, se hai ammortizzato l’appartamento', 'non sono una voce in più: al contrario, il costo d’acquisto si riduce degli ammortamenti dedotti'],
        ]}
      />
      <P>
        L’ultima riga è importante per gli appartamenti da investimento. Se
        hai <OdkazHeslo slug="odpis"> ammortizzato</OdkazHeslo> l’appartamento riducendo così l’imposta
        sull’affitto, alla vendita se ne vedono gli effetti: deduci solo il valore residuo, non l’intero
        costo d’acquisto. Il risparmio fiscale degli ammortamenti, così, in parte ritorna.
      </P>
      <P>
        Il risultato si tassa con l’aliquota corrispondente alla tua base imponibile complessiva: 15%,
        oltre il limite di legge 23%. Una vendita una tantum può spingere la base nell’aliquota più alta,
        ed è esattamente la situazione in cui conviene chiedere a un consulente in anticipo.
      </P>

      <H2 id="chyby">Quattro errori che costano centinaia di migliaia</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Contare il test dalla firma del contratto.</strong> Si conta dagli effetti giuridici
          dell’iscrizione. Poche settimane decidono se sei dentro o fuori.
        </Polozka>
        <Polozka>
          <strong>Non sapere della vendita futura.</strong> La legge disciplina anche il caso in cui la
          vendita avviene dopo la scadenza del test, ma il <strong>contratto preliminare di vendita</strong> è
          stato concluso prima. L’esenzione non si applica a questo ricavato. Spostare di due mesi la firma
          del contratto di prenotazione, quindi, potrebbe non bastare.
        </Polozka>
        <Polozka>
          <strong>Buttare i documenti della ristrutturazione.</strong> Le fatture del bagno nuovo riducono
          la base imponibile. Senza, paghi sull’intera differenza. Conservale per tutto il periodo di possesso.
        </Polozka>
        <Polozka>
          <strong>Dimenticare la comunicazione del reddito esente.</strong> Un reddito esente oltre
          5 milioni di corone va comunicato all’ufficio delle imposte ai sensi del <Zakon>§ 38v</Zakon>, anche
          se non si tassa. Se non lo fai, rischi una sanzione.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Una buona notizia per chiudere: <strong>l’imposta sull’acquisto di immobili non esiste più.</strong>{' '}
          L’ha abolita la legge n. 386/2020 Racc., e quindi l’acquirente non paga nulla di quel quattro per
          cento del prezzo. Se qualcuno te la ricorda durante una vendita, lavora con informazioni superate.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          In Housio hai per ogni appartamento il prezzo d’acquisto, il costo della ristrutturazione e le
          fatture delle riparazioni allegate, cioè esattamente ciò che alla vendita deduci dal ricavato.
          L’export in Excel ne ricava i dati per il consulente fiscale in pochi secondi, invece di una
          serata passata sui raccoglitori.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 ottobre 2026" zdroje={META.zdroje} />
    </>
  )
}
