import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'pojisteni-pronajimaneho-bytu',
  nadpis: 'Assicurare un appartamento in affitto in Repubblica Ceca: immobile, arredi, RC',
  perex: 'Cosa assicura l’associazione dei proprietari e cosa devi assicurare tu, perché dire all’assicurazione che affitti, come funziona la responsabilità civile del proprietario, cosa puoi chiedere all’inquilino, se si può assicurare il mancato pagamento del canone e come disdire la polizza in tempo.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'svj', nadpis: 'Cosa assicura l’edificio e cosa tu' },
    { id: 'byt', nadpis: 'Assicurazione dell’appartamento e degli arredi' },
    { id: 'odpovednost', nadpis: 'Responsabilità civile del locatore' },
    { id: 'najemnik', nadpis: 'L’assicurazione dell’inquilino nel contratto' },
    { id: 'najemne', nadpis: 'Si può assicurare il mancato pagamento del canone?' },
    { id: 'vypoved', nadpis: 'Anniversario, modifica e disdetta della polizza' },
    { id: 'dane', nadpis: 'Il premio assicurativo nelle tasse' },
  ],
  faq: [
    {
      otazka: 'Per un appartamento in affitto basta l’assicurazione dell’edificio pagata dall’associazione dei proprietari?',
      odpoved: 'Di solito no. La polizza dell’associazione dei proprietari (SVJ) protegge soprattutto l’edificio e le sue parti comuni. Ciò che è dentro l’appartamento, i tuoi arredi e la tua responsabilità per i danni ai vicini non sono necessariamente coperti in automatico. L’estensione la scopri dal contratto assicurativo dell’associazione, che puoi chiedere al comitato direttivo o all’amministratore.',
    },
    {
      otazka: 'Devo comunicare all’assicurazione che affitto l’appartamento?',
      odpoved: 'Se l’assicurazione te l’ha chiesto alla stipula, o se è scritto nel contratto, sì. Il codice civile impone di comunicare senza indebito ritardo una variazione delle circostanze che aumenta il rischio assicurato. Se non lo comunichi, l’assicurazione può disdire la polizza o ridurre l’indennizzo.',
    },
    {
      otazka: 'Posso chiedere all’inquilino di avere un’assicurazione di responsabilità civile?',
      odpoved: 'Puoi metterlo nel contratto e nella pratica si fa comunemente. La legge non lo disciplina espressamente e la giurisprudenza in materia non è consolidata, quindi consideralo un complemento. L’inquilino può in seguito annullare la polizza o non pagarla, perciò chiedi la prova non solo alla firma, ma per esempio una volta all’anno.',
    },
    {
      otazka: 'Come si disdice l’assicurazione dell’appartamento?',
      odpoved: 'Più spesso alla fine del periodo assicurativo, tipicamente all’anniversario. La disdetta deve arrivare all’assicurazione almeno sei settimane prima, altrimenti l’assicurazione dura ancora un altro periodo. Si può inoltre disdire entro due mesi dalla stipula del contratto con un preavviso di otto giorni ed entro tre mesi dalla denuncia di un sinistro con un preavviso di un mese.',
    },
    {
      otazka: 'L’assicurazione di un appartamento in affitto è una spesa fiscalmente deducibile?',
      odpoved: 'Sì, se applichi le spese effettive. Il premio per l’appartamento affittato e i suoi arredi rientra tra le normali spese della locazione. Con il forfait non si deduce nulla in più, perché il 30 % copre tutte le spese. Una polizza che copre anche la tua vita privata falla valutare dal commercialista.',
    },
  ],
  zdroje: [
    '§§ da 2790 a 2793 e §§ da 2803 a 2807 del codice civile (variazione del rischio assicurato, cessazione dell’assicurazione)',
    '§ 2854 del codice civile (sottoassicurazione)',
    '§ 10 comma 1 del regolamento governativo n. 366/2013 Racc., su alcune questioni connesse all’amministrazione dell’edificio e del terreno',
    '§ 9 della legge n. 586/1992 Racc., sulle imposte sui redditi',
  ],
}

export default function PojisteniPronajimanehoBytu() {
  return (
    <>
      <Perex>
        Per un appartamento in cui abiti tu bastano una polizza e un po’ di fortuna. In un appartamento in
        affitto abita qualcun altro, i tuoi arredi li usa un estraneo e quando dall’appartamento l’acqua
        cola dai vicini, chiedono a te. Qui l’assicurazione non si risolve con un solo contratto. Bisogna
        sapere cosa copre l’edificio, cosa tu e cosa l’inquilino, e dove restano i buchi tra l’uno e l’altro.
      </Perex>

      <Shrnuti>
        <li>La polizza dell’associazione dei proprietari protegge soprattutto l’edificio e le parti comuni. L’interno dell’appartamento, gli arredi e la responsabilità civile pensaci tu.</li>
        <li>Di’ all’assicurazione che affitti l’appartamento. Altrimenti rischi la disdetta o un indennizzo più basso.</li>
        <li>L’assicurazione di responsabilità civile del proprietario dell’immobile copre i danni che l’appartamento causa ad altri.</li>
        <li>Puoi chiedere all’inquilino un’assicurazione di responsabilità civile, ma controlla che l’abbia davvero.</li>
        <li>La polizza la disdici più spesso all’anniversario. La disdetta deve arrivare almeno sei settimane prima.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="svj">Cosa assicura l’edificio e cosa tu</H2>
      <P>
        In un condominio dell’assicurazione dell’edificio si occupa l’associazione dei proprietari
        (společenství vlastníků jednotek, SVJ). Il regolamento sull’amministrazione dell’edificio la indica
        espressamente tra i contratti che la persona responsabile dell’amministrazione stipula <Zakon>§ 10 comma 1 del regolamento governativo n. 366/2013 Racc.</Zakon>.
        La paghi nei tuoi contributi per l’amministrazione dell’edificio. Cosa copra esattamente lo
        stabilisce però il concreto contratto assicurativo, che varia da edificio a edificio.
      </P>
      <Tabulka
        hlavicka={['Cosa', 'Di solito lo assicura', 'Nota']}
        radky={[
          ['Tetto, facciata, corridoi, ascensore, impianti comuni', 'l’associazione dei proprietari (assicurazione dell’edificio)', 'lo paghi nei contributi per l’amministrazione'],
          ['L’interno dell’appartamento: pavimenti, rivestimenti, porte interne, elementi incassati', 'tu, con l’assicurazione dell’unità abitativa', 'dipende dalla polizza dell’associazione, verifica'],
          ['I tuoi arredi: cucina, elettrodomestici, mobili', 'tu, con l’assicurazione della casa o degli arredi', 'la polizza dell’associazione può non coprirli'],
          ['Danni che l’appartamento causa ai vicini', 'tu, con l’assicurazione RC del proprietario', 'allagamento, incendio, caduta di oggetti'],
          ['Le cose dell’inquilino e la sua responsabilità', 'l’inquilino', 'la tua polizza non arriva fin lì'],
        ]}
      />
      <P>
        Il contratto assicurativo dell’edificio chiedilo al comitato direttivo o all’amministratore. Cerca se
        assicura l’intero edificio comprese le unità o solo le parti comuni, per quale valore e qual è la
        franchigia. Solo allora sai cosa devi assicurare da solo. In una casa unifamiliare o in un
        appartamento fuori da un’associazione dei proprietari è tutto a carico tuo.
      </P>

      <H2 id="byt">Assicurazione dell’appartamento e degli arredi</H2>
      <P>
        L’assicurazione dell’unità abitativa copre le parti strutturali dell’appartamento: muri, pavimenti,
        finestre, porte, impianti nell’appartamento. L’assicurazione della casa o degli arredi copre i beni
        mobili. Nella locazione si tratta di ciò che il locatore lascia nell’appartamento: elettrodomestici,
        mobili, cucina. Dove passi esattamente il confine lo stabiliscono le condizioni di polizza. La cucina
        componibile a volte è parte strutturale, altre volte arredo.
      </P>
      <H3>Di’ che affitti</H3>
      <P>
        Le assicurazioni chiedono della locazione perché cambia il rischio. Un appartamento assicurato come
        abitazione propria e poi affittato è esattamente il caso in cui sono cambiate le circostanze
        indicate nel contratto. La legge impone di comunicare tale variazione senza indebito
        ritardo <Zakon>§ 2790 c.c.</Zakon> Se non lo fai, l’assicurazione può disdire la polizza e in caso
        di danno ridurre l’indennizzo{' '}
        <Zakon>§ 2793 c.c.</Zakon>
      </P>
      <Ramecek druh="pozor">
        <p>
          Esamina le condizioni di polizza anche dall’altro lato: alcune assicurazioni della casa presuppongono
          che nell’appartamento abiti tu. Un appartamento affittato a lungo termine può allora non soddisfare
          le condizioni su cui si basava il contratto. Chiedi all’assicurazione per iscritto e conserva la
          risposta.
        </p>
      </Ramecek>
      <H3>Sottoassicurazione</H3>
      <P>
        La somma assicurata deve corrispondere a quanto costerebbe riparare l’appartamento o ricomprare gli
        arredi. Se è più bassa, l’assicurazione riduce l’indennizzo nella stessa proporzione <Zakon>§ 2854 c.c.</Zakon>, salvo
        che il contratto disponga diversamente.
      </P>
      <Ramecek druh="priklad">
        <p>
          Gli arredi dell’appartamento valgono oggi 400.000 CZK, ma sono assicurati per 200.000 CZK, perché
          così era stato impostato dieci anni fa. In un incendio nasce un danno di 100.000 CZK.
          L’assicurazione copre metà del valore, quindi l’assicurazione paga 50.000 CZK. Il resto è a carico
          tuo, nonostante il danno fosse ben al di sotto della somma assicurata.
        </p>
      </Ramecek>
      <P>
        La somma assicurata controllala quindi a ogni anniversario, dopo una ristrutturazione e dopo un
        acquisto importante di arredi. Alcuni contratti hanno l’indicizzazione automatica o una clausola
        secondo cui la sottoassicurazione non si applica. Vale la pena sapere se il tuo ce l’ha.
      </P>

      <H2 id="odpovednost">Responsabilità civile del locatore</H2>
      <P>
        L’assicurazione di responsabilità civile del proprietario dell’immobile copre il danno che il tuo
        appartamento causa a qualcun altro. Tipicamente si rompe il tubo dell’acqua e l’acqua finisce al
        piano di sotto, il fuoco dall’appartamento si estende ai vicini o cade un pezzo di balcone. Come
        proprietario rispondi dello stato dell’appartamento, anche se non ci abiti.
      </P>
      <Seznam>
        <Polozka>
          <strong>Non è la responsabilità civile nella vita quotidiana.</strong> Quella copre ciò che causi
          tu come persona. Nella locazione ti serve la responsabilità civile come proprietario di quel
          concreto immobile. Spesso si stipula come parte dell’assicurazione dell’appartamento, ma non in
          automatico.
        </Polozka>
        <Polozka>
          <strong>Massimale.</strong> L’allagamento di più appartamenti o un danno alla salute arrivano in
          fretta ai milioni. Un massimale basso è un falso risparmio.
        </Polozka>
        <Polozka>
          <strong>Il danno causato dall’appartamento per colpa dell’inquilino</strong> lo copre in primo luogo
          la sua assicurazione di responsabilità civile. Se paga anche la tua dipende da chi risponde del
          danno. Per questo conviene che entrambe le parti siano assicurate.
        </Polozka>
      </Seznam>
      <P>
        In caso di danno l’assicurazione vuole spesso vedere che l’impianto era in ordine. Qui tornano utili
        i rapporti di revisione di gas e impianto elettrico. Quali sono obbligatori lo trovi nell’articolo
        sulle <OdkazClanek slug="povinne-revize">revisioni obbligatorie</OdkazClanek>.
      </P>

      <H2 id="najemnik">L’assicurazione dell’inquilino nel contratto</H2>
      <P>
        L’inquilino assicura le sue cose, cioè la casa, e la sua responsabilità civile. La tua polizza non
        arriva alle sue cose e la sua polizza non copre i tuoi arredi, a meno che non abbia stipulato a
        parte un’assicurazione di responsabilità civile per danni alle cose prese in locazione. Questa però
        la offre solo una parte delle assicurazioni.
      </P>
      <H3>Puoi chiedere all’inquilino di assicurarsi?</H3>
      <P>
        La legge non disciplina quest’obbligo. Una clausola nel contratto secondo cui l’inquilino stipula
        un’assicurazione di responsabilità civile e su richiesta la dimostra è comune nella pratica. Per
        esempio i giuristi di dTest (associazione ceca dei consumatori) la considerano adeguata, perché
        l’assicurazione è anche nell’interesse dell’inquilino. La giurisprudenza in materia non è
        consolidata e di una clausola che impone all’inquilino un obbligo palesemente sproporzionato non
        si tiene conto <Zakon>§ 2239 c.c.</Zakon> Perciò:
      </P>
      <Seznam>
        <Polozka>formulalo in modo concreto: assicurazione di responsabilità civile per danni con un massimale ragionevole e prova su richiesta,</Polozka>
        <Polozka>non collegarci sanzioni severe, la lite ruoterebbe poi proprio attorno alla proporzionalità,</Polozka>
        <Polozka>chiedi la prova alla firma e poi per esempio una volta all’anno, la polizza si può annullare o smettere di pagare in qualsiasi momento,</Polozka>
        <Polozka>metti in conto che la normale usura e i danni intenzionali l’assicurazione non li copre.</Polozka>
      </Seznam>
      <P>
        L’assicurazione dell’inquilino non sostituisce la <OdkazClanek slug="jistota-kauce">cauzione</OdkazClanek>{' '}
        né la tua assicurazione. È un ulteriore livello. Come costruire l’intero contratto lo trovi
        nell’articolo sul <OdkazClanek slug="najemni-smlouva">contratto di locazione</OdkazClanek>.
      </P>

      <H2 id="najemne">Si può assicurare il mancato pagamento del canone?</H2>
      <P>
        Sul mercato ceco trovi la garanzia aggiuntiva per la perdita del canone. Secondo le condizioni di
        polizza pubblicamente disponibili, però, copre la situazione in cui l’appartamento, dopo un danno
        assicurato come un incendio o un allagamento, non è utilizzabile e tu perdi il canone. Di solito
        paga per un numero limitato di mesi o fino a un massimale. All’inquilino che semplicemente smette
        di pagare, secondo tali condizioni, non si applica.
      </P>
      <P>
        Un’assicurazione contro i morosi comunemente disponibile per i piccoli locatori non l’abbiamo
        trovata. Se qualcuno te la offre, leggi le condizioni: cos’è il sinistro, dopo quanti mesi paga,
        qual è il periodo di carenza e cosa devi fare tu prima che l’assicurazione paghi. Contro il mancato
        pagamento ti proteggono in modo più affidabile la <OdkazClanek slug="provereni-najemnika">verifica dell’inquilino</OdkazClanek>,
        la cauzione e una reazione rapida. Cosa fare quando l’inquilino già non paga lo trovi nell’articolo
        sull’<OdkazClanek slug="neplatici-najemnik">inquilino moroso</OdkazClanek>.
      </P>

      <H2 id="vypoved">Anniversario, modifica e disdetta della polizza</H2>
      <P>
        Una polizza a tempo indeterminato con premio annuale non si può disdire in qualsiasi momento. La
        legge dà queste possibilità:
      </P>
      <Tabulka
        hlavicka={['Quando', 'Come', 'Quando termina l’assicurazione']}
        radky={[
          ['alla fine del periodo assicurativo (di solito l’anniversario)', 'disdetta consegnata almeno 6 settimane prima', 'alla fine del periodo; se consegnata tardi, solo alla fine del successivo'],
          ['entro 2 mesi dalla stipula del contratto', 'disdetta', 'dopo 8 giorni'],
          ['entro 3 mesi dalla denuncia di un sinistro', 'disdetta', 'dopo 1 mese'],
          ['in qualsiasi momento', 'accordo con l’assicurazione', 'secondo l’accordo'],
        ]}
      />
      <P>
        Deriva dai <Zakon>§ 2805 e 2807 c.c.</Zakon> Una polizza a tempo determinato con rinnovo automatico
        non si rinnova se la rifiuti almeno sei settimane prima della scadenza{' '}
        <Zakon>§ 2803 c.c.</Zakon> Il contratto concreto può prevedere altri motivi, per esempio in caso di
        variazione del premio.
      </P>
      <Ramecek druh="pozor">
        <p>
          La nuova polizza dovrebbe entrare in vigore al più tardi il giorno in cui termina la vecchia. Un
          appartamento senza assicurazione anche per una sola settimana è un rischio inutile. La scadenza per
          la disdetta mettila in calendario due mesi prima dell’anniversario, così hai tempo per confrontare
          le offerte.
        </p>
      </Ramecek>
      <P>
        Se non paghi il premio, l’assicurazione ti invia un sollecito e ti concede almeno un mese. Poi
        l’assicurazione cessa <Zakon>§ 2804 c.c.</Zakon> Non usarlo come modo per liberarti della polizza:
        il premio dovuto per il periodo trascorso resta e puoi ritrovarti con l’appartamento non assicurato
        prima di quanto pensi. L’anniversario riguarda anche la responsabilità civile e la casa, e ogni
        polizza può averne uno diverso.
      </P>

      <H2 id="dane">Il premio assicurativo nelle tasse</H2>
      <P>
        Se per i redditi da locazione applichi le
        <OdkazHeslo slug="skutecne-vydaje"> spese effettive</OdkazHeslo>, il premio per l’appartamento
        affittato, i suoi arredi e la responsabilità civile derivante dalla sua proprietà è una normale
        spesa. Conserva il contratto assicurativo e la ricevuta di pagamento. Con il
        <OdkazHeslo slug="vydajovy-pausal"> forfait del 30 %</OdkazHeslo> il premio non si deduce a parte,
        il forfait copre tutte le spese.
      </P>
      <Seznam>
        <Polozka>
          <strong>Una polizza per più cose insieme</strong>, per esempio l’appartamento in affitto e la tua
          abitazione o anche la responsabilità civile nella vita quotidiana: nelle spese rientra solo la
          parte relativa alla locazione. Come determinarla, fallo valutare al commercialista.
        </Polozka>
        <Polozka>
          <strong>Indennizzo assicurativo:</strong> se l’assicurazione ti ha pagato un danno
          all’appartamento, invia al commercialista oltre alla fattura della riparazione anche la ricevuta
          dell’indennizzo, così sa come trattarlo.
        </Polozka>
      </Seznam>
      <P>
        Di più sulle spese della locazione lo trovi negli articoli sulle <OdkazClanek slug="vydaje-z-pronajmu">spese
        effettive</OdkazClanek>, sulle <OdkazClanek slug="dane-z-pronajmu">tasse
        sull’affitto</OdkazClanek> e alla voce <OdkazHeslo slug="pojisteni-nemovitosti">assicurazione
        dell’immobile in affitto</OdkazHeslo>.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio registri per ogni appartamento le polizze: quale appartiene a quale appartamento, quanto
          costa all’anno e quando scade. Nell’esportazione in Excel l’assicurazione è su un foglio separato,
          così ce l’hai a portata di mano anche per il commercialista.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 dicembre 2026" zdroje={META.zdroje} />
    </>
  )
}
