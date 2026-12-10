import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'trvaly-pobyt-najemnika',
  nadpis: 'Residenza dell’inquilino in Repubblica Ceca: è permessa, come verificarla e cancellarla',
  perex: 'L’inquilino può registrare la residenza anche senza il tuo consenso, gli basta il contratto di locazione. Cosa significa per te, come scoprire chi risulta residente all’indirizzo e come cancellare la residenza di un ex inquilino che si è trasferito senza cambiarla.',
  tema: 'kdo-bydli',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-znamena', nadpis: 'Cosa significa la residenza e cosa no' },
    { id: 'prihlaseni', nadpis: 'Registrazione: basta il contratto di locazione' },
    { id: 'kdo-je-hlasen', nadpis: 'Come scoprire chi risulta residente all’indirizzo' },
    { id: 'zruseni', nadpis: 'Cancellazione della residenza dopo la fine della locazione' },
    { id: 'posta-exekutor', nadpis: 'Posta e ufficiale giudiziario all’indirizzo dell’ex inquilino' },
    { id: 'smlouva', nadpis: 'Cosa concordare nel contratto' },
  ],
  faq: [
    {
      otazka: 'L’inquilino può registrare la residenza senza il consenso del locatore?',
      odpoved: 'Sì. All’ufficio anagrafe basta che presenti un documento che attesti il diritto di usare l’appartamento, tipicamente il contratto di locazione. Il tuo consenso serve solo a chi non ha un tale documento, per esempio il partner dell’inquilino che non è nel contratto.',
    },
    {
      otazka: 'La residenza dà all’inquilino il diritto di abitare nell’appartamento?',
      odpoved: 'No. La legge sull’anagrafe della popolazione dice espressamente che dalla registrazione della residenza non derivano diritti sull’immobile né nei confronti del suo proprietario. Se può abitare nell’appartamento lo decide il contratto di locazione, non un dato nell’anagrafe.',
    },
    {
      otazka: 'Come scopro chi ha la residenza nel mio appartamento?',
      odpoved: 'Con una richiesta scritta all’ufficio anagrafe, cioè all’ufficio comunale competente per l’indirizzo del palazzo. L’ufficio comunica al proprietario dell’immobile nome e data di nascita dei cittadini cechi residenti all’indirizzo. La tassa è di 30 CZK per la prima pagina dell’estratto e 10 CZK per ogni pagina successiva. L’anagrafe però registra la residenza per palazzo, non per singolo appartamento.',
    },
    {
      otazka: 'Quanto costa cancellare la residenza di un ex inquilino?',
      odpoved: 'La tassa amministrativa è di 100 CZK per ogni persona indicata nella richiesta. La richiesta la presenti all’ufficio anagrafe e devi dimostrare che la locazione è finita e che la persona non usa davvero l’appartamento.',
    },
    {
      otazka: 'L’ufficiale giudiziario può pignorare le mie cose nell’appartamento dove il debitore ha la residenza?',
      odpoved: 'L’ufficiale giudiziario può inventariare i beni mobili nel luogo in cui il debitore si trattiene. Se inventaria le tue cose, hai 30 giorni da quando hai saputo dell’inventario per chiedere che vengano escluse. La proprietà la dimostri per esempio con un contratto di acquisto o una fattura.',
    },
    {
      otazka: 'Posso vietare all’inquilino nel contratto di registrare la residenza?',
      odpoved: 'In modo efficace no. All’ufficio anagrafe per la registrazione basta un documento che attesti il diritto di usare l’appartamento, e il contratto di locazione lo è. È più sensato concordare che, finita la locazione, l’inquilino trasferisca la residenza altrove senza indugio.',
    },
  ],
  zdroje: [
    '§ 10 e § 12 della legge n. 133/2000 Racc., sull’anagrafe della popolazione',
    'legge n. 634/2004 Racc., sulle tasse amministrative (tassa per la cancellazione del dato sul luogo di residenza)',
    'Portale della pubblica amministrazione (Portál veřejné správy): Comunicazione dei dati su richiesta del proprietario dell’immobile; Cancellazione del dato sul luogo di residenza su richiesta',
    '§ 68 della legge n. 120/2001 Racc., codice dell’esecuzione forzata',
  ],
}

export default function TrvalyPobytNajemnika() {
  return (
    <>
      <Perex>
        L’inquilino si è trasferito un anno fa, ma all’indirizzo dell’appartamento continuano ad arrivargli
        buste dalla banca e una volta ha suonato l’ufficiale giudiziario. La residenza è una delle cose
        più fraintese nella locazione: i locatori la temono più del necessario e intanto, finita la
        locazione, si dimenticano di occuparsene. Cosa significa davvero la residenza, chi può averla e
        come liberarsene.
      </Perex>

      <Shrnuti>
        <li>La residenza (trvalý pobyt) è un dato anagrafico. Non dà all’inquilino alcun diritto di restare nell’appartamento.</li>
        <li>Per registrarla gli basta il contratto di locazione, il tuo consenso non serve.</li>
        <li>Chi risulta residente all’indirizzo te lo comunica, su richiesta scritta, l’ufficio anagrafe. L’anagrafe però è tenuta per palazzo, non per appartamento.</li>
        <li>Finita la locazione puoi chiedere la cancellazione della residenza. La tassa è di 100 CZK a persona.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-znamena">Cosa significa la residenza e cosa no</H2>
      <P>
        La residenza è l’indirizzo che un cittadino ha registrato nell’anagrafe della popolazione (evidence
        obyvatel). Gli uffici vi recapitano la posta e in base a essa si stabiliscono per esempio
        l’ufficio territorialmente competente o il seggio elettorale. Ognuno può avere un solo luogo di
        residenza, in un edificio con numero civico (číslo popisné o evidenční) destinato ad abitazione,
        alloggio o villeggiatura.
      </P>
      <P>
        Per il locatore la cosa più importante è una frase della legge. Il <Zakon>§ 10 comma 2</Zakon> della
        legge sull’anagrafe della popolazione dice che dalla registrazione della residenza <strong>non
        derivano diritti sull’immobile né nei confronti del suo proprietario</strong>.
      </P>
      <Tabulka
        hlavicka={['La residenza dell’inquilino…', 'Sì o no']}
        radky={[
          ['gli dà il diritto di abitare nell’appartamento dopo la fine della locazione', 'no, lo stabilisce solo il contratto di locazione'],
          ['ti impedisce di vendere o riaffittare l’appartamento', 'no'],
          ['significa che rispondi dei suoi debiti', 'no'],
          ['attira all’indirizzo la sua posta, le buste degli uffici ed eventualmente l’ufficiale giudiziario', 'sì'],
          ['sparisce da sola quando l’inquilino si trasferisce', 'no, finché non si registra altrove o non la cancelli tu'],
        ]}
      />
      <P>
        La paura che un inquilino con la residenza «non si possa sfrattare» è quindi infondata. Se la
        locazione finisce e l’inquilino non se ne va, procedi come con chiunque altro, per esempio con
        un’<OdkazClanek slug="rozkaz-k-vyklizeni">ingiunzione di rilascio</OdkazClanek>. La residenza non
        cambia nulla.
      </P>

      <H2 id="prihlaseni">Registrazione: basta il contratto di locazione</H2>
      <P>
        Chi registra la residenza all’ufficio anagrafe (ohlašovna) deve dimostrare di avere titolo
        sull’appartamento. Secondo il <Zakon>§ 10 comma 6</Zakon> le possibilità sono tre:
      </P>
      <Seznam>
        <Polozka><strong>è il proprietario</strong>, cosa che l’ufficio può verificare nel catasto,</Polozka>
        <Polozka>
          <strong>ha un documento che attesta il diritto di usare l’appartamento</strong>, per l’inquilino
          è un <OdkazHeslo slug="najemni-smlouva">contratto di locazione</OdkazHeslo> valido,
        </Polozka>
        <Polozka>
          <strong>ha il consenso della persona avente diritto</strong>, con firma autenticata oppure
          confermato direttamente sul modulo di registrazione davanti al funzionario.
        </Polozka>
      </Seznam>
      <P>
        L’inquilino nel contratto quindi si registra da solo e non deve chiederti nulla. Il tuo consenso
        non serve. Diverso è per le persone che non sono nel contratto, per esempio la partner o un
        figlio adulto dell’inquilino. A loro serve il consenso della «persona avente diritto», e a
        questo scopo lo è anche l’inquilino stesso, perché usa legittimamente l’appartamento.
      </P>
      <Ramecek druh="pozor">
        <p>
          Per questo può capitare che all’indirizzo del tuo appartamento risulti residente una persona di
          cui non sai nulla. La legge impone sì all’ufficio anagrafe di comunicare al proprietario
          dell’immobile entro 15 giorni la variazione del numero di persone registrate con il consenso
          della persona avente diritto. Ma l’anagrafe registra la residenza per palazzo, non per
          appartamento, e chi in un condominio possiede solo un’unità, in pratica spesso della
          registrazione non viene a sapere nulla.
        </p>
      </Ramecek>
      <P>
        Chi può abitare nell’appartamento con l’inquilino e quando deve comunicartelo lo spiega
        l’articolo <OdkazClanek slug="clenove-domacnosti">Chi può abitare nell’appartamento</OdkazClanek>.
        L’obbligo di comunicazione previsto dal codice civile vale indipendentemente dal fatto che quella
        persona abbia registrato la residenza.
      </P>

      <H2 id="kdo-je-hlasen">Come scoprire chi risulta residente all’indirizzo</H2>
      <P>
        Il proprietario dell’immobile può chiedere per iscritto all’ufficio anagrafe chi risulta residente
        all’indirizzo dell’immobile (<Zakon>§ 10 comma 8</Zakon>). L’ufficio anagrafe è l’ufficio comunale
        competente per l’indirizzo del palazzo, nelle città più grandi l’ufficio del quartiere o del
        distretto.
      </P>
      <Seznam>
        <Polozka><strong>Forma:</strong> richiesta scritta libera con nome, data di nascita e indirizzo del richiedente e indicazione dell’ufficio anagrafe.</Polozka>
        <Polozka><strong>Presentazione:</strong> di persona, per posta, tramite casella dati (datová schránka) o per e-mail con firma elettronica riconosciuta.</Polozka>
        <Polozka><strong>Prova della proprietà:</strong> non serve, se l’ufficio la verifica gratis nel catasto.</Polozka>
        <Polozka><strong>Cosa ricevi:</strong> nome, cognome e data di nascita di ogni cittadino ceco residente.</Polozka>
        <Polozka><strong>Tassa:</strong> 30 CZK per la prima pagina dell’estratto, 10 CZK per ogni pagina successiva iniziata.</Polozka>
        <Polozka><strong>Recapito:</strong> l’estratto inviato per posta arriva con consegna in mani proprie.</Polozka>
      </Seznam>
      <H3>Il punto debole: l’anagrafe conosce il palazzo, non l’appartamento</H3>
      <P>
        Oggi la residenza si registra all’indirizzo del palazzo, non alla singola unità abitativa. Per una
        casa unifamiliare è semplice. Per un appartamento in un condominio però l’estratto mostra tutti i
        residenti dell’intero palazzo e, secondo il Difensore civico (ombudsman), che ha segnalato il
        problema a gennaio 2026, in pratica l’estratto per un condominio può chiederlo solo un
        rappresentante del <OdkazHeslo slug="svj">condominio (SVJ)</OdkazHeslo>. Il proprietario di
        un’unità spesso non riesce ad accedere da solo ai propri dati.
      </P>
      <P>
        Il Ministero delle finanze e il Ministero dello sviluppo regionale stanno preparando
        l’introduzione di un’unità di registrazione separata «appartamento» nel registro degli indirizzi,
        grazie alla quale la residenza si potrebbe registrare al singolo appartamento. A fine 2026 però
        non è operativa e una data non è nota. Fino ad allora la strada migliore è accordarsi con il
        comitato del condominio, oppure chiedere direttamente all’ufficio anagrafe come procedono per il
        vostro palazzo.
      </P>
      <Ramecek druh="pozor">
        <p>
          L’estratto contiene solo <strong>cittadini cechi</strong>. Se all’indirizzo risultano registrati
          stranieri, l’ufficio anagrafe non lo sa. Per questo ti rivolgi al Dipartimento per la politica di
          asilo e migrazione del Ministero dell’interno (odbor azylové a migrační politiky MV).
        </p>
      </Ramecek>

      <H2 id="zruseni">Cancellazione della residenza dopo la fine della locazione</H2>
      <P>
        La residenza non si «disdice». Si estingue quando la persona si registra a un altro indirizzo. Se
        l’ex inquilino non lo fa, resta registrato da te anche per anni. A quel punto puoi presentare una
        richiesta di cancellazione del dato sul luogo di residenza ai sensi
        del <Zakon>§ 12 della legge sull’anagrafe della popolazione</Zakon>.
      </P>
      <H3>Devono valere entrambe le condizioni insieme</H3>
      <Seznam cislovany>
        <Polozka><strong>Il diritto d’uso si è estinto</strong>, cioè la locazione è finita (per scadenza, disdetta, accordo).</Polozka>
        <Polozka><strong>La persona non usa davvero l’appartamento</strong>, non ci abita, non ci ha le sue cose.</Polozka>
      </Seznam>
      <P>
        La richiesta può presentarla il proprietario dell’appartamento o del palazzo. Entrambe le
        condizioni devi <strong>dimostrarle tu</strong>, l’ufficio anagrafe non le accerta da solo. Decide
        con un procedimento amministrativo e l’ex inquilino ne è parte.
      </P>
      <H3>Cosa allegare</H3>
      <Seznam>
        <Polozka>
          un documento sulla fine della locazione: un contratto a tempo determinato scaduto, una
          <OdkazClanek slug="vypoved-z-najmu"> disdetta</OdkazClanek> recapitata o un accordo di
          cessazione della locazione,
        </Polozka>
        <Polozka>
          un documento che provi che non usa l’appartamento: un <OdkazClanek slug="predavaci-protokol">verbale
          di consegna</OdkazClanek> firmato con le chiavi restituite, un nuovo contratto di locazione con
          un’altra persona, eventualmente dichiarazioni sostitutive dei vicini o del nuovo inquilino,
        </Polozka>
        <Polozka>un documento di proprietà, se l’ufficio non può verificarla gratis nel catasto,</Polozka>
        <Polozka>la tassa amministrativa di <strong>100 CZK per ogni persona</strong> indicata nella richiesta.</Polozka>
      </Seznam>
      <P>
        Se l’ufficio anagrafe accoglie la richiesta, sposta la residenza della persona all’indirizzo della
        sede dell’ufficio, con l’indicazione «indirizzo dell’ufficio» (adresa úřadu). Gli atti ufficiali
        li ritira poi lì. La richiesta si può presentare in qualsiasi momento, non c’è un termine.
      </P>
      <Ramecek druh="priklad">
        <p>
          La locazione è finita il 31 maggio, l’inquilino e la sua partner hanno consegnato le chiavi e
          firmato il verbale di consegna. A settembre scopri che risultano ancora entrambi residenti
          all’indirizzo. Presenti un’unica richiesta per le due persone, alleghi il contratto a tempo
          determinato fino al 31 maggio, il verbale di consegna e il nuovo contratto di locazione da
          giugno. Paghi una tassa di 200 CZK.
        </p>
      </Ramecek>

      <H2 id="posta-exekutor">Posta e ufficiale giudiziario all’indirizzo dell’ex inquilino</H2>
      <P>
        Finché non cancelli la residenza, l’indirizzo del tuo appartamento è per uffici, banche e
        creditori l’indirizzo di quella persona. In pratica significa:
      </P>
      <Seznam>
        <Polozka>
          <strong>Buste nella cassetta.</strong> La posta altrui non aprirla e non buttarla. Restituiscila
          con la nota «destinatario trasferito» o «destinatario sconosciuto».
        </Polozka>
        <Polozka>
          <strong>Ufficiale giudiziario (exekutor).</strong> Può inventariare i beni mobili dove il debitore
          si trattiene e la residenza è per lui la prima traccia. L’appartamento non te lo toglie, ma
          mobili ed elettrodomestici che appartengono a te può inventariarli.
        </Polozka>
        <Polozka>
          <strong>Difesa:</strong> se l’ufficiale giudiziario inventaria le tue cose, gli presenti una
          richiesta di esclusione dei beni dall’inventario entro <strong>30 giorni</strong> dal giorno in
          cui hai saputo dell’inventario (<Zakon>§ 68 del codice dell’esecuzione forzata</Zakon>). La
          proprietà la dimostri con fatture, contratto di acquisto o l’elenco dell’arredamento nel verbale
          di consegna. Se l’ufficiale giudiziario non accoglie la richiesta, resta l’azione di
          opposizione di terzo davanti al giudice.
        </Polozka>
      </Seznam>
      <P>
        La difesa migliore è però rapida: cancellare la residenza subito dopo la fine della locazione e
        conservare i documenti su ciò che nell’appartamento appartiene a te.
      </P>

      <H2 id="smlouva">Cosa concordare nel contratto</H2>
      <P>
        Vietare all’inquilino di registrare la residenza non ha senso. All’ufficio anagrafe basta il
        contratto di locazione e il divieto nel contratto non gli interessa. Ha senso invece regolare cosa
        succede alla fine della locazione e avere i documenti per un’eventuale richiesta di
        cancellazione.
      </P>
      <Ramecek druh="vzor">
        <p>
          «Il conduttore è tenuto a comunicare per iscritto al locatore ogni persona che registri la
          residenza all’indirizzo dell’appartamento. Entro 30 giorni dalla fine della locazione il
          conduttore è tenuto a provvedere al cambio del luogo di residenza proprio e di tutte le persone
          che hanno registrato la residenza all’indirizzo dell’appartamento con il suo consenso. In caso
          contrario rimborserà al locatore le tasse amministrative connesse alla richiesta di
          cancellazione del dato sul luogo di residenza.»
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>Elenco dell’arredamento.</strong> Nel verbale di consegna all’inizio della locazione
          elenca l’arredamento che appartiene a te. Torna utile anche contro l’ufficiale giudiziario.
        </Polozka>
        <Polozka>
          <strong>Contatto dopo la fine della locazione.</strong> Fatti dare dall’inquilino che se ne va il
          nuovo indirizzo o almeno l’e-mail. Ti semplifica il rendiconto dei servizi e la restituzione
          del <OdkazHeslo slug="jistota"> deposito cauzionale</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Accordo di cessazione della locazione.</strong> Se la locazione finisce per accordo,
          scrivici la data di consegna dell’appartamento ed espressamente che a quella data l’inquilino
          ha smesso di usarlo. Così l’ufficio anagrafe ha entrambe le condizioni su un unico foglio.
        </Polozka>
      </Seznam>
      <P>
        Una penale per il mancato cambio di residenza valutala con cautela: il contratto con l’inquilino è
        un contratto con il consumatore e una penale sproporzionata non regge. Il rimborso delle tasse
        effettivamente pagate è più sicuro.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio hai per ogni inquilino i contatti e l’indirizzo di residenza, e gli ex inquilini alla
          fine della locazione non vengono cancellati. Quando dopo un anno ti occupi della cancellazione
          della residenza o di una lettera dell’ufficiale giudiziario, trovi nell’appartamento lo storico
          degli inquilini, i contratti e i documenti che ti servono per la richiesta.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 dicembre 2026" zdroje={META.zdroje} />
    </>
  )
}
