import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'souhlas-s-podnajmem',
  nadpis: 'Consenso alla sublocazione in Repubblica Ceca: se taci un mese, hai detto sì',
  perex: 'L’inquilino ti ha chiesto per iscritto il consenso alla sublocazione e tu hai rimandato. Dopo un mese il consenso vale, anche se non hai firmato nulla. Come funziona il termine, quando non decorre e cosa scrivere se vuoi dare il consenso, ma a certe condizioni.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 7,
  sekce: [
    { id: 'lhuta', nadpis: 'Un mese di silenzio vale come consenso' },
    { id: 'kdy-nebezi', nadpis: 'Quando il termine non decorre' },
    { id: 'odmitnout', nadpis: 'Come rifiutare il consenso' },
    { id: 'podminky', nadpis: 'Consenso a condizioni' },
    { id: 'co-dal', nadpis: 'Cosa tenere d’occhio con la sublocazione' },
  ],
  faq: [
    {
      otazka: 'Il consenso vale davvero se non rispondo alla richiesta?',
      odpoved: 'Sì. Secondo il § 2275, comma 2, del codice civile il consenso si considera dato se il locatore non si pronuncia sulla richiesta scritta entro il termine di un mese. Fa eccezione il caso in cui nel contratto di locazione sia stato pattuito il divieto di sublocazione.',
    },
    {
      otazka: 'La richiesta di consenso deve essere scritta?',
      odpoved: 'Sì, la legge richiede la forma scritta sia per la richiesta sia per il consenso. Una richiesta a voce quindi non fa partire il termine di un mese, ma contarci è rischioso, perché l’e-mail di solito è considerata forma scritta.',
    },
    {
      otazka: 'Posso vietare del tutto la sublocazione nel contratto?',
      odpoved: 'Il divieto di sublocazione si può pattuire e ha l’effetto di escludere la regola del consenso tacito. Non si applica però alla sublocazione di una parte dell’appartamento in cui l’inquilino abita stabilmente: questo diritto glielo dà direttamente la legge.',
    },
    {
      otazka: 'Da quando si conta il mese?',
      odpoved: 'Dalla consegna della richiesta, non dal suo invio. Se l’inquilino ti manda la richiesta per e-mail, il termine decorre dal momento in cui è entrata nella tua sfera, cioè in pratica dalla consegna nella casella, non dalla lettura.',
    },
    {
      otazka: 'E se do il consenso e il subconduttore distrugge l’appartamento?',
      odpoved: 'Ne risponde l’inquilino, non il subconduttore. Con il subconduttore non hai un rapporto contrattuale, quindi il danno lo risolvi con l’inquilino e puoi rivalerti sul deposito cauzionale. Questo vale indipendentemente dal fatto che tu abbia dato il consenso o no.',
    },
  ],
  zdroje: ['§ 2274–2278 del codice civile'],
}

export default function SouhlasSPodnajmem() {
  return (
    <>
      <Perex>
        La maggior parte dei locatori non sa di dover rispondere a una richiesta di sublocazione
        (podnájem). La legge risponde al posto loro, e risponde di sì.
      </Perex>

      <Shrnuti>
        <li>La richiesta e il consenso devono essere scritti.</li>
        <li>Se non rispondi entro un mese, il consenso si considera dato.</li>
        <li>Un divieto di sublocazione pattuito esclude questa regola.</li>
        <li>Per la sublocazione di una parte dell’appartamento in cui l’inquilino abita il consenso non serve affatto.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="lhuta">Un mese di silenzio vale come consenso</H2>
      <P>
        Il <Zakon>§ 2275</Zakon>, comma 2, è breve e ha un esito sgradevole per il locatore: la richiesta di
        consenso e il consenso stesso richiedono la forma scritta, e se il locatore non si pronuncia sulla
        richiesta entro il termine di un mese, <strong>il consenso si considera dato</strong>.
      </P>
      <P>
        Non è quindi che tu abbia il diritto di tacere. Il silenzio, in questo caso, è un consenso.
      </P>
      <Ramecek druh="priklad">
        <p>
          Il 3 marzo ti arriva un’e-mail: «Mi sono trasferito a Brno per lavoro, vorrei sublocare
          l’appartamento a un collega fino alla fine della locazione. Chiedo il consenso.» Non rispondi
          perché vuoi pensarci, e poi te ne dimentichi.<br />
          Il 4 aprile il consenso è dato. L’inquilino può sublocare l’appartamento e tu non puoi farci
          nulla: non puoi più contestargli una sublocazione senza consenso.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Il termine decorre dalla <strong>consegna</strong> della richiesta, non da quando la leggi.
          Un’e-mail consegnata in una casella che controlli ogni quindici giorni fa partire il termine
          lo stesso.
        </p>
      </Ramecek>

      <H2 id="kdy-nebezi">Quando il termine non decorre</H2>
      <Tabulka
        hlavicka={['Situazione', 'Decorre il termine di un mese?']}
        radky={[
          ['Richiesta di sublocazione dell’intero appartamento, senza divieto nel contratto', 'sì: silenzio = consenso'],
          ['Nel contratto è pattuito il divieto di sublocazione', 'no: il silenzio non vale come consenso'],
          ['Sublocazione di una parte dell’appartamento, l’inquilino ci abita', 'il consenso non è richiesto affatto'],
          ['Richiesta a voce', 'la legge richiede la forma scritta'],
        ]}
      />
      <P>
        La seconda riga è il motivo per cui conviene avere il divieto di sublocazione nel contratto,
        anche se sai che probabilmente darai il consenso. Non si tratta di impedire la sublocazione, ma di
        far sì che a decidere sia la tua risposta, non il calendario.
      </P>
      <P>
        La terza riga ricorda ciò che il divieto non copre mai: la sublocazione di una parte
        dell’appartamento in cui l’inquilino abita stabilmente gliela consente direttamente il
        <Zakon> § 2274</Zakon>. Le differenze tra le due situazioni le analizza
        l’<OdkazClanek slug="podnajem">articolo sulla sublocazione</OdkazClanek>.
      </P>

      <H2 id="odmitnout">Come rifiutare il consenso</H2>
      <P>
        La legge non ti impone di motivare il rifiuto. Basta pronunciarsi entro il termine, per iscritto.
        Dal punto di vista pratico però motivare conviene: riduce la probabilità che l’inquilino lo
        faccia comunque.
      </P>
      <Ramecek druh="vzor">
        <p>
          «In merito alla Sua richiesta del 3 marzo 2026 di consenso alla sublocazione dell’appartamento,
          Le comunico che non concedo il consenso. Il contratto di locazione è stato concluso in
          considerazione della Sua persona e non prevede la cessione dell’appartamento a terzi. Faccio
          presente che la sublocazione dell’appartamento senza il consenso del locatore costituisce,
          ai sensi del § 2276 del codice civile, una grave violazione degli obblighi del conduttore.»
        </p>
      </Ramecek>
      <P>
        Invialo in modo da poter dimostrare la consegna. Per l’e-mail conserva il messaggio inviato, per
        la lettera usa la raccomandata.
      </P>

      <H2 id="podminky">Consenso a condizioni</H2>
      <P>
        Tra «sì» e «no» c’è una terza possibilità che pochi sfruttano: il consenso per una persona
        precisa e a condizioni precise. Di solito è più ragionevole che rifiutare: un inquilino che si è
        trasferito userà comunque l’appartamento in qualche modo.
      </P>
      <Ramecek druh="vzor">
        <p>
          «Concedo il consenso alla sublocazione dell’appartamento al signor Jan Novák, nato il …, per il
          periodo fino alla cessazione della locazione. Il consenso si riferisce esclusivamente alla
          persona indicata; la sublocazione a un’altra persona richiede un nuovo consenso. Il conduttore
          resta responsabile nei confronti del locatore dell’adempimento di tutti gli obblighi derivanti
          dal contratto di locazione, compreso il pagamento del canone e il risarcimento dei danni. Il
          conduttore consegnerà al locatore copia del contratto di sublocazione entro 14 giorni dalla sua
          stipula.»
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>Una persona precisa.</strong> Un consenso generico «alla sublocazione» ti toglie il
          controllo su chi si alternerà nell’appartamento.
        </Polozka>
        <Polozka>
          <strong>Limite alla durata della locazione.</strong> La sublocazione secondo il
          <Zakon> § 2277</Zakon> finisce comunque con la locazione, ma scritto è più chiaro, soprattutto
          per il subconduttore, che vedrà il contratto.
        </Polozka>
        <Polozka>
          <strong>Copia del contratto di sublocazione.</strong> Saprai a quanto si abita nel tuo
          appartamento e chi c’è.
        </Polozka>
      </Seznam>

      <H2 id="co-dal">Cosa tenere d’occhio con la sublocazione</H2>
      <Seznam>
        <Polozka>
          <strong>Acconti per i servizi.</strong> Se cambia il numero di persone, non tornano più. Acqua e
          rifiuti li <OdkazHeslo slug="rozuctovani">ripartisci (rozúčtování)</OdkazHeslo> in base al numero
          di persone, e un conguaglio a debito si recupera peggio di un acconto più alto.
        </Polozka>
        <Polozka>
          <strong>Il deposito cauzionale copre i debiti dell’inquilino.</strong> Il subconduttore per legge
          non ti deve nulla: deve all’inquilino. Dal <OdkazClanek slug="jistota-kauce">deposito
          cauzionale</OdkazClanek> trattieni quindi ciò che deve l’inquilino, compresi i danni causati dal
          subconduttore.
        </Polozka>
        <Polozka>
          <strong>Non trattare il subconduttore come un inquilino.</strong> Non accettare pagamenti
          direttamente da lui e non concordare con lui le condizioni d’uso. Potrebbe sembrare che tra voi
          sia nato un rapporto di locazione.
        </Polozka>
        <Polozka>
          <strong>L’alloggio a breve termine non è una sublocazione.</strong> È un servizio ricettivo con
          obblighi diversi e nel contratto di locazione si esclude a parte: vedi
          l’<OdkazClanek slug="kratkodoby-pronajem">articolo sulla locazione a breve termine</OdkazClanek>.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Il consenso alla sublocazione e il contratto di sublocazione conservali insieme al contratto di
          locazione in Housio. Fra due anni, quando si dovrà chiarire chi abitava davvero
          nell’appartamento e da quando, sarà l’unico posto in cui li troverai.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 ottobre 2026" zdroje={META.zdroje} />
    </>
  )
}
