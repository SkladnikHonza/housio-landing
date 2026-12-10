import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'rozkaz-k-vyklizeni',
  nadpis: 'Ingiunzione di sgombero in Repubblica Ceca: liberare l’appartamento in settimane, non in un anno',
  perex: 'Dal 2026 il tribunale può ordinare lo sgombero di un appartamento senza udienza. Quando è possibile, quale diffida inviare 14 giorni prima, cosa allegare al ricorso e cosa succede se l’inquilino fa opposizione.',
  tema: 'problemy',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-to-je', nadpis: 'Che cos’è l’ingiunzione di sgombero' },
    { id: 'kdy', nadpis: 'Quando puoi usarla e quando no' },
    { id: 'vyzva', nadpis: 'Passo 1: la diffida a sgomberare' },
    { id: 'navrh', nadpis: 'Passo 2: il ricorso al tribunale' },
    { id: 'lhuta', nadpis: 'Passo 3: 15 giorni per l’inquilino' },
    { id: 'odpor', nadpis: 'Se l’inquilino fa opposizione' },
    { id: 'chyby', nadpis: 'Errori che fanno fallire tutto' },
  ],
  faq: [
    {
      otazka: 'Da quando esiste l’ingiunzione di sgombero?',
      odpoved: 'Dal 1° gennaio 2026, quando una riforma l’ha introdotta nel codice di procedura civile. Il tribunale la emette senza udienza, solo sulla base dei documenti che alleghi al ricorso.',
    },
    {
      otazka: 'Con quanti giorni di anticipo devo inviare la diffida a sgomberare?',
      odpoved: 'Devi inviare all’inquilino una diffida scritta almeno 14 giorni prima di presentare il ricorso al tribunale, all’indirizzo per le notifiche o all’ultimo indirizzo conosciuto. Senza diffida il tribunale non emette l’ingiunzione.',
    },
    {
      otazka: 'E se l’inquilino fa opposizione?',
      odpoved: 'Con l’opposizione l’ingiunzione decade per intero e il tribunale esamina la causa in via ordinaria, con udienza orale. L’inquilino non deve motivare l’opposizione in alcun modo. Il procedimento si allunga, ma il tribunale ha sei mesi dall’avvio per decidere.',
    },
    {
      otazka: 'Posso usare l’ingiunzione di sgombero se l’inquilino ha impugnato la disdetta in tribunale?',
      odpoved: 'No. Se è in corso un procedimento sulla legittimità della disdetta, il tribunale non emette l’ingiunzione, perché la fine della locazione è contestata. Devi aspettare l’esito oppure presentare una normale azione di sgombero.',
    },
    {
      otazka: 'Con l’ingiunzione recupero anche i canoni arretrati?',
      odpoved: 'No, l’ingiunzione riguarda solo lo sgombero dell’appartamento. I canoni arretrati e l’indennità per l’uso dell’appartamento senza titolo li recuperi a parte, di solito con un’azione di pagamento e un decreto ingiuntivo (platební rozkaz).',
    },
  ],
  zdroje: [
    'legge n. 99/1963 Racc., codice di procedura civile, nella versione in vigore dal 1° gennaio 2026',
    '§ 2286 e segg. del codice civile',
  ],
}

export default function RozkazKVyklizeni() {
  return (
    <>
      <Perex>
        La locazione è finita, il periodo di preavviso è scaduto e l’inquilino abita ancora lì. Prima
        ti aspettavano azione legale, udienze, appello e un anno di attesa, durante il quale pagavi il
        mutuo e il fondo di riparazione per un appartamento in cui non potevi entrare. Da gennaio 2026
        esiste una scorciatoia: l’ingiunzione di sgombero (rozkaz k vyklizení).
      </Perex>

      <Shrnuti>
        <li>Il tribunale emette l’ingiunzione di sgombero senza udienza, se la locazione è finita in modo dimostrabile.</li>
        <li>Almeno 14 giorni prima del ricorso devi inviare all’inquilino una diffida scritta a sgomberare.</li>
        <li>L’inquilino ha 15 giorni dalla notifica: andarsene o fare opposizione.</li>
        <li>Senza opposizione l’ingiunzione diventa titolo esecutivo. Con l’opposizione si va a un’udienza ordinaria.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">Che cos’è l’ingiunzione di sgombero</H2>
      <P>
        È l’equivalente del decreto ingiuntivo di pagamento, solo che invece del denaro ordina di
        lasciare l’appartamento. Il tribunale la emette solo sulla base dei documenti che alleghi,
        senza udienza orale e senza istruttoria. L’ingiunzione viene notificata all’inquilino a mani
        proprie e gli lascia la scelta: andarsene entro 15 giorni, oppure fare opposizione nello stesso termine.
      </P>
      <Tabulka
        hlavicka={['', 'Normale azione di sgombero', 'Ingiunzione di sgombero']}
        radky={[
          ['Udienza in tribunale', 'sì, spesso più di una', 'no'],
          ['Istruttoria', 'testimoni, documenti, interrogatori', 'solo i documenti allegati'],
          ['Tempo tipico fino alla decisione definitiva', 'da mesi a un anno', 'settimane, se non arriva opposizione'],
          ['Cosa deve precedere', 'diffida, per via delle spese processuali', 'diffida scritta almeno 14 giorni prima'],
        ]}
      />

      <H2 id="kdy">Quando puoi usarla e quando no</H2>
      <P>L’ingiunzione è solo per il caso in cui <strong>la locazione è già validamente terminata</strong> e l’ex inquilino resta comunque:</P>
      <Seznam>
        <Polozka>è scaduto il periodo per cui era stato concluso il contratto e tu hai invitato l’inquilino ad andarsene,</Polozka>
        <Polozka>è terminato il periodo di preavviso dopo la tua disdetta,</Polozka>
        <Polozka>è scaduto il termine dopo una disdetta senza preavviso per grave violazione, per esempio un debito di tre mesi,</Polozka>
        <Polozka>la locazione è finita di comune accordo e l’inquilino non ha rispettato la data del trasloco.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Il tribunale <strong>non emette</strong> l’ingiunzione se la fine della locazione è
          contestata. Tipicamente quando l’inquilino ha impugnato in tribunale la legittimità della
          disdetta, o quando dai documenti non risulta chiaro che la locazione sia davvero finita.
          Per questo tutto si regge su una disdetta impeccabile. I requisiti li spiego nell’articolo
          sulla <OdkazClanek slug="vypoved-z-najmu">disdetta della locazione</OdkazClanek>.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Attenzione ai contratti a tempo determinato. Se il periodo scade e l’inquilino continua ad
          abitare lì per tre mesi senza che tu lo abbia invitato ad andarsene, la locazione si rinnova
          da sola. A quel punto non hai nessuna locazione terminata e l’ingiunzione non la ottieni.
        </p>
      </Ramecek>

      <H2 id="vyzva">Passo 1: la diffida a sgomberare</H2>
      <P>
        Almeno <strong>14 giorni prima di presentare il ricorso</strong> invia all’ex inquilino una
        diffida scritta a liberare l’appartamento. Senza di essa il tribunale non emette l’ingiunzione.
      </P>
      <Seznam>
        <Polozka>Inviala all’<strong>indirizzo per le notifiche</strong> che l’inquilino ti ha comunicato, oppure all’ultimo indirizzo conosciuto.</Polozka>
        <Polozka>Con raccomandata con ricevuta di ritorno o tramite casella dati (datová schránka). Ti serve la prova dell’invio e la data.</Polozka>
        <Polozka>Indica l’appartamento, il motivo e la data di fine della locazione, il termine per lo sgombero e la riconsegna delle chiavi.</Polozka>
        <Polozka>Aggiungi l’avvertenza che altrimenti presenterai ricorso per l’emissione di un’ingiunzione di sgombero.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          <em>«La locazione dell’appartamento n. 12 nello stabile di via Dlouhá 8, Ostrava, è terminata
          il 31 gennaio 2027 per scadenza del periodo di preavviso. La invito a liberare l’appartamento e
          a riconsegnarmi le chiavi entro e non oltre il 15 febbraio 2027. In caso contrario presenterò al
          tribunale ricorso per l’emissione di un’ingiunzione di sgombero.»</em>
        </p>
      </Ramecek>

      <H2 id="navrh">Passo 2: il ricorso al tribunale</H2>
      <P>
        Il ricorso si presenta al <strong>tribunale distrettuale (okresní soud) del luogo in cui si trova
        l’appartamento</strong>. Poiché il tribunale decide solo sui documenti, non deve mancare nulla:
      </P>
      <Seznam cislovany>
        <Polozka><strong>Il contratto di locazione</strong>, comprese le integrazioni.</Polozka>
        <Polozka><strong>La prova della fine della locazione:</strong> disdetta con ricevuta di ritorno, accordo di risoluzione, oppure contratto a tempo determinato con l’invito ad andarsene.</Polozka>
        <Polozka><strong>La diffida a sgomberare</strong>, con la prova che è partita almeno 14 giorni prima del ricorso.</Polozka>
        <Polozka><strong>Un estratto del catasto (výpis z katastru nemovitostí)</strong> che dimostra che sei il proprietario.</Polozka>
      </Seznam>
      <P>
        Il tribunale può emettere l’ingiunzione anche se nell’azione di sgombero non la chiedi
        espressamente, purché i documenti siano sufficienti. Conviene comunque scriverlo nel ricorso.
      </P>

      <H2 id="lhuta">Passo 3: 15 giorni per l’inquilino</H2>
      <P>
        L’ingiunzione si notifica a mani proprie. Dalla notifica l’ex inquilino ha 15 giorni per
        liberare l’appartamento o fare opposizione.
      </P>
      <Seznam>
        <Polozka>
          <strong>Se ne va:</strong> riprendi l’appartamento con un verbale di consegna e delle foto. Un
          modello lo trovi nell’articolo sul <OdkazClanek slug="predavaci-protokol">verbale di consegna</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Non reagisce:</strong> l’ingiunzione passa in giudicato ed è titolo esecutivo. Presenti
          istanza di esecuzione tramite sgombero e l’appartamento lo libera l’ufficiale giudiziario (soudní exekutor).
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Nemmeno con un’ingiunzione definitiva in mano devi sgomberare da solo. Cambiare la serratura
          o portare fuori le cose è un’autotutela illecita. Lo sgombero lo esegue l’ufficiale giudiziario.
        </p>
      </Ramecek>

      <H2 id="odpor">Se l’inquilino fa opposizione</H2>
      <P>
        L’opposizione non deve essere motivata e l’ingiunzione decade per intero. Il tribunale esamina
        poi la causa in modo ordinario, con udienza orale. La riforma però ha accelerato anche questo:
        la decisione nel merito deve arrivare entro sei mesi dall’avvio del procedimento e il rinvio su
        richiesta delle parti è possibile una sola volta.
      </P>
      <P>
        Non hai perso nulla. I documenti che hai allegato serviranno anche nel procedimento ordinario.
        Per questo conviene preparare il ricorso con cura fin dall’inizio.
      </P>

      <H2 id="chyby">Errori che fanno fallire tutto</H2>
      <Seznam>
        <Polozka>la diffida è partita meno di 14 giorni prima del ricorso, o non si riesce a dimostrare quando è partita,</Polozka>
        <Polozka>la disdetta non contiene l’avvertenza sul diritto di presentare opposizione, e quindi la locazione non è finita,</Polozka>
        <Polozka>per una locazione a tempo determinato manca l’invito ad andarsene e la locazione si è rinnovata,</Polozka>
        <Polozka>manca l’estratto del catasto o un’integrazione che ha cambiato le parti del contratto,</Polozka>
        <Polozka>l’inquilino ha già impugnato la disdetta in tribunale.</Polozka>
      </Seznam>
      <P>
        L’ingiunzione non risolve i canoni arretrati. Come gestire il debito dal primo sollecito lo trovi
        nell’articolo sull’<OdkazClanek slug="neplatici-najemnik">inquilino che non paga</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          Per il ricorso ti servono contratto, disdetta e riepilogo del debito tutti insieme. In Housio
          hai per ogni appartamento il contratto, i documenti e i pagamenti mese per mese, così i
          documenti per il tribunale non li cerchi tra le e-mail, ma li scarichi da un unico posto.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 dicembre 2026" zdroje={META.zdroje} />
    </>
  )
}
