import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vypoved-z-najmu',
  nadpis: 'Disdetta della locazione in Repubblica Ceca: motivi, termini e requisiti',
  perex: 'Quando basta il preavviso di tre mesi, quando si può chiudere la locazione subito e perché la maggior parte delle disdette è invalida per colpa di una sola frase mancante. Con la procedura e un modello.',
  tema: 'problemy',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 10,
  sekce: [
    { id: 'kdo', nadpis: 'Chi può dare disdetta e a quali condizioni' },
    { id: 'duvody', nadpis: 'Motivi di disdetta con preavviso di tre mesi' },
    { id: 'okamzita', nadpis: 'Disdetta senza preavviso' },
    { id: 'nalezitosti', nadpis: 'Cosa deve contenere la disdetta' },
    { id: 'namitky', nadpis: 'Le obiezioni dell’inquilino e il tribunale' },
    { id: 'vyklizeni', nadpis: 'E se l’inquilino non se ne va' },
    { id: 'chyby', nadpis: 'Gli errori più comuni' },
  ],
  faq: [
    {
      otazka: 'Posso dare disdetta a una locazione a tempo determinato?',
      odpoved: 'Solo per i motivi previsti dalla legge, come per la locazione a tempo indeterminato. Il motivo «mi serve l’appartamento per me o per un parente» però non si applica al tempo determinato: è riservato alla locazione a tempo indeterminato.',
    },
    {
      otazka: 'Prima della disdetta devo avvertire l’inquilino?',
      odpoved: 'In caso di violazione degli obblighi sì. Prima della disdetta senza preavviso devi invitare l’inquilino a far cessare il comportamento scorretto o la situazione illecita. Senza diffida, il tribunale di regola annulla la disdetta.',
    },
    {
      otazka: 'Da quando decorre il periodo di preavviso?',
      odpoved: 'Il preavviso di tre mesi decorre dal primo giorno del mese di calendario successivo a quello in cui la disdetta è pervenuta all’altra parte. Una disdetta consegnata il 20 maggio significa quindi la fine della locazione al 31 agosto.',
    },
    {
      otazka: 'E se l’inquilino non ritira la disdetta?',
      odpoved: 'Conta il pervenire, non il ritiro. Un invio recapitato all’indirizzo dell’appartamento di regola si considera pervenuto, anche se il destinatario non lo ritira. Per questo è importante spedire all’indirizzo giusto e documentare la consegna.',
    },
    {
      otazka: 'Posso cambiare la serratura all’inquilino o staccare l’acqua?',
      odpoved: 'No. È autotutela che la legge non consente, e ti metti nella posizione di chi viola la legge, compreso il risarcimento dei danni. Lo sgombero lo dispone il tribunale e poi lo esegue l’ufficiale giudiziario.',
    },
  ],
  zdroje: ['§ 2286–2296 del codice civile'],
}

export default function VypovedZNajmu() {
  return (
    <>
      <Perex>
        La disdetta (výpověď) della locazione di un appartamento è una delle poche cose in cui un errore
        formale costa tre mesi di tempo. La legge tutela l’inquilino come parte più debole e gli dà il
        diritto di far esaminare la disdetta da un tribunale: per questo motivi e requisiti sono fissati
        con precisione.
      </Perex>

      <Shrnuti>
        <li>L’inquilino può disdire una locazione a tempo indeterminato senza motivo, tu hai sempre bisogno di un motivo previsto dalla legge.</li>
        <li>La disdetta deve essere scritta, indicare il motivo e contenere l’avviso sul diritto di presentare obiezioni, altrimenti è invalida.</li>
        <li>Il periodo di preavviso è di tre mesi e decorre dal primo giorno del mese successivo.</li>
        <li>Con un debito pari ad almeno tre mesi si può dare disdetta senza preavviso, ma solo dopo una diffida.</li>
        <li>L’inquilino ha due mesi per chiedere al tribunale di esaminarla.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Chi può dare disdetta e a quali condizioni</H2>
      <Tabulka
        hlavicka={['', 'Inquilino', 'Locatore']}
        radky={[
          ['Tempo indeterminato', 'senza motivo, 3 mesi', 'solo per un motivo di legge, 3 mesi'],
          ['Tempo determinato', 'in caso di mutamento sostanziale delle circostanze', 'solo per un motivo di legge'],
          ['Violazione particolarmente grave', '—', 'senza preavviso, dopo una diffida'],
        ]}
      />
      <P>
        La disdetta deve sempre pervenire all’altra parte per iscritto. Vale il principio del pervenire:
        conta il momento in cui l’invio è entrato nella sfera del destinatario, non quando lo ha ritirato.
      </P>

      <H2 id="duvody">Motivi di disdetta con preavviso di tre mesi</H2>
      <P>
        Secondo il <Zakon>§ 2288</Zakon> puoi dare disdetta alla locazione se:
      </P>
      <Seznam>
        <Polozka><strong>l’inquilino ha violato gravemente un suo obbligo</strong>: tipicamente debito per canone o servizi, mancata comunicazione della sublocazione, danni all’appartamento;</Polozka>
        <Polozka><strong>è stato condannato per un reato doloso</strong> commesso ai danni del locatore, di un membro del suo nucleo familiare, di una persona che abita nell’edificio o di beni altrui nell’edificio;</Polozka>
        <Polozka><strong>l’appartamento deve essere sgomberato</strong> perché, per motivi di interesse pubblico, bisogna disporne in modo tale che non possa più essere usato;</Polozka>
        <Polozka><strong>sussiste un altro motivo di analoga gravità</strong> per la disdetta della locazione.</Polozka>
      </Seznam>
      <P>
        Nella locazione <strong>a tempo indeterminato</strong> puoi inoltre dare disdetta se l’appartamento
        ti serve per te, per il tuo coniuge che ha divorziato, oppure per un parente in linea retta o un
        fratello o una sorella. Attenzione: l’appartamento poi devi davvero usarlo per lo scopo indicato,
        altrimenti l’inquilino ha diritto a un indennizzo.
      </P>

      <H2 id="okamzita">Disdetta senza preavviso</H2>
      <P>
        Secondo il <Zakon>§ 2291</Zakon> puoi dare disdetta alla locazione senza preavviso se l’inquilino
        viola i suoi obblighi <strong>in modo particolarmente grave</strong>. La legge stessa elenca:
      </P>
      <Seznam>
        <Polozka>il mancato pagamento del canone e dei costi per i servizi per un periodo di <strong>almeno tre mesi</strong>,</Polozka>
        <Polozka>il danneggiamento dell’appartamento o dell’edificio in modo grave o irreparabile,</Polozka>
        <Polozka>il causare altri danni o disagi gravi al locatore o alle persone che abitano nell’edificio,</Polozka>
        <Polozka>l’uso non autorizzato dell’appartamento in modo diverso o per uno scopo diverso da quello concordato.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Prima la diffida, poi la disdetta.</strong> Prima della disdetta senza preavviso devi
          invitare l’inquilino a far cessare il comportamento scorretto o la situazione illecita. Senza una
          diffida dimostrabile il tribunale di regola annulla la disdetta, anche se il debito esiste
          davvero.
        </p>
      </Ramecek>
      <P>
        I tre mesi di debito non devono essere consecutivi: conta il debito complessivo pari a tre
        pagamenti mensili. La procedura pratica con chi non paga la descrivo
        nell’articolo <OdkazClanek slug="neplatici-najemnik">sull’inquilino moroso</OdkazClanek>.
      </P>

      <H2 id="nalezitosti">Cosa deve contenere la disdetta</H2>
      <Seznam cislovany>
        <Polozka><strong>La forma scritta</strong> e l’identificazione di entrambe le parti e dell’appartamento.</Polozka>
        <Polozka><strong>Un motivo di disdetta concreto</strong>, descritto nei fatti, non solo con il rimando a un paragrafo. «Debito per il canone da giugno ad agosto 2026 pari a 60.000 CZK» è una descrizione dei fatti, «grave violazione degli obblighi» no.</Polozka>
        <Polozka><strong>L’avviso sul diritto di presentare obiezioni</strong> e di chiedere al tribunale di esaminare la fondatezza della disdetta. <strong>Senza questo avviso la disdetta è invalida</strong>: è il motivo più frequente per cui le disdette cadono.</Polozka>
        <Polozka><strong>La firma</strong> e una consegna dimostrabile.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          «Avviso: ha il diritto di presentare obiezioni contro la presente disdetta e di chiedere al
          tribunale di esaminarne la fondatezza, entro il termine di due mesi dal giorno in cui la
          disdetta Le è stata consegnata.»
        </p>
      </Ramecek>

      <H2 id="namitky">Le obiezioni dell’inquilino e il tribunale</H2>
      <P>
        L’inquilino ha il diritto, entro due mesi dalla consegna della disdetta, di chiedere al tribunale
        di esaminare se la disdetta sia fondata. Fino alla decisione del tribunale la locazione prosegue
        secondo il periodo di preavviso: la disdetta quindi non viene sospesa, ma se il tribunale decide a
        favore dell’inquilino, la locazione continua.
      </P>
      <P>
        In pratica significa che non conviene contare su una data di sgombero prima che sia trascorso quel
        termine di due mesi.
      </P>

      <H2 id="vyklizeni">E se l’inquilino non se ne va</H2>
      <Seznam cislovany>
        <Polozka><strong>Diffida scritta a lasciare l’appartamento</strong>, con una data e l’avvertimento sul risarcimento dei danni per l’uso dell’appartamento senza titolo. Inviala almeno 14 giorni prima di presentare il ricorso in tribunale.</Polozka>
        <Polozka><strong>Ricorso per lo sgombero</strong> al tribunale distrettuale del luogo in cui si trova l’appartamento. Dal 1° gennaio 2026 il tribunale può emettere un’ingiunzione di sgombero senza udienza: l’inquilino ha poi 15 giorni per andarsene o fare opposizione. Analizzo la procedura nell’articolo <OdkazClanek slug="neplatici-najemnik">sull’inquilino moroso</OdkazClanek>.</Polozka>
        <Polozka><strong>Esecuzione dello sgombero</strong>, effettuata dall’ufficiale giudiziario (soudní exekutor) dopo l’ingiunzione o la sentenza definitiva.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Cambiare le serrature, staccare l’acqua o portare fuori le cose è autotutela non consentita. Ti
          metti nella posizione di chi viola la legge e al debito dell’inquilino aggiungi una tua
          responsabilità per danni.
        </p>
      </Ramecek>

      <H2 id="chyby">Gli errori più comuni</H2>
      <Seznam>
        <Polozka>manca l’avviso sul diritto di presentare obiezioni,</Polozka>
        <Polozka>motivo formulato in modo generico, senza descrizione dei fatti,</Polozka>
        <Polozka>disdetta senza previa diffida,</Polozka>
        <Polozka>motivo di disdetta previsto dal contratto ma non dalla legge,</Polozka>
        <Polozka>consegna non documentata: un’e-mail senza conferma in tribunale non regge,</Polozka>
        <Polozka>calcolo del preavviso dal giorno della consegna invece che dal primo giorno del mese successivo.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio tiene per ogni contratto il dovuto e i pagamenti effettivamente ricevuti, mese per mese.
          Quando si arriva alla disdetta, hai il debito documentato mese per mese invece di ricostruirlo
          dagli estratti conto, e la bacheca ti segnala i mesi non pagati prima che diventino tre.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 dicembre 2026" zdroje={META.zdroje} />
    </>
  )
}
