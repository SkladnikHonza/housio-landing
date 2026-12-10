import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dan-z-nemovitych-veci',
  nadpis: 'Imposta sugli immobili in Repubblica Ceca per l’appartamento in affitto: scadenze e importi',
  perex: 'La dichiarazione la presenti solo dopo un cambiamento, nel 2027 entro il 1° febbraio. Devi pagare entro il 31 maggio, l’imposta più alta in due rate. Come si calcola l’imposta su un appartamento, perché dal 2024 la paghi quasi doppia e perché non puoi metterla nel rendiconto dell’inquilino.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kdo', nadpis: 'Chi paga l’imposta e in base a quale situazione' },
    { id: 'priznani', nadpis: 'Quando presentare la dichiarazione e quando no' },
    { id: 'terminy', nadpis: 'Le scadenze del 2027' },
    { id: 'vypocet', nadpis: 'Come si calcola l’imposta su un appartamento' },
    { id: 'zmeny', nadpis: 'Cosa è cambiato dal 2024 e cosa aspettarsi nel 2027' },
    { id: 'najemnik', nadpis: 'L’imposta e l’inquilino' },
    { id: 'vydaj', nadpis: 'L’imposta come spesa nella dichiarazione dei redditi' },
  ],
  faq: [
    {
      otazka: 'Devo presentare ogni anno la dichiarazione dell’imposta sugli immobili?',
      odpoved: 'No. La dichiarazione la presenti solo quando cambiano le circostanze rilevanti per l’imposta, tipicamente quando compri o vendi l’appartamento o lo ricevi in donazione o in eredità. Se cambiano solo l’aliquota, il coefficiente comunale o il coefficiente di inflazione, la dichiarazione non si presenta e l’ufficio ricalcola l’imposta da solo.',
    },
    {
      otazka: 'Entro quando presentare la dichiarazione dell’imposta sugli immobili per il 2027?',
      odpoved: 'Il termine di legge è il 31 gennaio. Nel 2027 il 31 gennaio cade di domenica, quindi secondo il § 33 comma 4 del codice di procedura tributaria il termine slitta al primo giorno lavorativo successivo, cioè a lunedì 1° febbraio 2027.',
    },
    {
      otazka: 'Quando scade il pagamento dell’imposta sugli immobili per il 2027?',
      odpoved: 'Se l’imposta annua non supera 5.000 CZK, la paghi in un’unica soluzione entro il 31 maggio 2027. Un’imposta più alta è dovuta in due rate uguali entro il 31 maggio e il 30 novembre 2027, ma puoi anche pagarla tutta insieme a maggio.',
    },
    {
      otazka: 'Posso riaddebitare l’imposta sugli immobili all’inquilino?',
      odpoved: 'Non come servizio. L’imposta non è un servizio connesso all’uso dell’appartamento, non va negli acconti né nel rendiconto e il contribuente è sempre il proprietario. Puoi solo farla rientrare nell’importo del canone. Ma allora è canone, su cui paghi le tasse e il cui aumento ha regole proprie.',
    },
    {
      otazka: 'L’imposta sugli immobili è una spesa deducibile per la locazione?',
      odpoved: 'Sì, se per i redditi da locazione applichi le spese effettive. L’imposta pagata per l’appartamento in affitto la inserisci tra le spese. Se usi la deduzione forfettaria del 30 %, l’imposta è già compresa nel forfait e non la deduci a parte.',
    },
    {
      otazka: 'Ho venduto l’appartamento durante l’anno. Chi paga l’imposta per quell’anno?',
      odpoved: 'Tu. L’imposta si determina in base alla situazione al 1° gennaio, quindi chi era proprietario a quella data paga l’imposta per tutto l’anno. L’acquirente paga solo dall’anno successivo e presenta la dichiarazione entro il 31 gennaio.',
    },
  ],
  zdroje: [
    'legge n. 338/1992 Racc., sull’imposta sugli immobili, § 8, § 10, § 11, § 11f, § 12, § 13a, § 13b e § 15',
    '§ 33 comma 4 della legge n. 280/2009 Racc., codice di procedura tributaria',
    'legge n. 349/2023 Racc. (pacchetto di consolidamento)',
    'Ministero delle finanze: coefficiente di inflazione per il 2027 (luglio 2026)',
  ],
}

export default function DanZNemovitychVeci() {
  return (
    <>
      <Perex>
        L’imposta sugli immobili (daň z nemovitých věcí) è la tassa più piccola che paghi come locatore, e
        forse proprio per questo ce ne si dimentica. La dichiarazione si presenta una volta sola, poi per
        anni niente, e quando arriva un nuovo appartamento o una vendita nessuno si ricorda come funziona.
        Dal 2024, inoltre, l’imposta non è più trascurabile. Per un appartamento in una grande città oggi
        si parla tranquillamente di centinaia o di poche migliaia di corone all’anno per ogni appartamento.
      </Perex>

      <Shrnuti>
        <li>La paga il proprietario in base alla situazione al 1° gennaio, anche se affitta l’appartamento.</li>
        <li>Dichiarazione solo dopo un cambiamento: acquisto, vendita, donazione, eredità. Per il 2027 entro il 1° febbraio 2027.</li>
        <li>Scadenza del pagamento il 31 maggio 2027, l’imposta oltre 5.000 CZK in due rate (31 maggio e 30 novembre).</li>
        <li>Il coefficiente di inflazione per il 2027 resta 1,0. L’importo però lo cambiano i comuni con i coefficienti locali.</li>
        <li>All’inquilino non la addebiti come servizio. Con le spese effettive la deduci dall’imposta sul reddito.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Chi paga l’imposta e in base a quale situazione</H2>
      <P>
        Il contribuente dell’imposta su edifici e unità è il <strong>proprietario</strong> (<Zakon>§ 8 della legge
        n. 338/1992 Racc.</Zakon>). Il fatto che tu affitti l’appartamento non cambia nulla. All’ufficio
        delle imposte (finanční úřad) interessi tu, non l’inquilino.
      </P>
      <P>
        L’imposta si determina <strong>in base alla situazione al 1° gennaio</strong> dell’anno (<Zakon>§ 13b</Zakon>).
        Ne derivano due cose che spesso sorprendono i locatori:
      </P>
      <Seznam>
        <Polozka>
          Se vendi l’appartamento a marzo, l’imposta <strong>per tutto l’anno</strong> la paghi tu.
          L’acquirente comincia a pagare solo dall’anno successivo. A volte nel contratto di compravendita
          ci si mette d’accordo per compensare, ma per legge no.
        </Polozka>
        <Polozka>
          Se compri l’appartamento durante l’anno, per quell’anno l’imposta non la paghi. La dichiarazione
          la presenti entro la fine di gennaio dell’anno successivo.
        </Polozka>
      </Seznam>
      <P>
        Chi sia il proprietario lo decide il catasto. In caso di acquisto, quindi, conta l’iscrizione
        dell’<OdkazHeslo slug="vklad-do-katastru">intavolazione nel catasto</OdkazHeslo> (vklad do
        katastru), non la firma del contratto di compravendita. Più in dettaglio c’è la
        voce <OdkazHeslo slug="dan-z-nemovitych-veci">imposta sugli immobili</OdkazHeslo> nell’enciclopedia.
      </P>

      <H2 id="priznani">Quando presentare la dichiarazione e quando no</H2>
      <P>
        La dichiarazione si presenta <strong>solo quando cambia qualcosa</strong>. Una volta presentata,
        negli anni successivi l’imposta si determina nell’importo dell’ultima imposta nota e non devi fare
        nulla tranne pagare (<Zakon>§ 13a</Zakon>).
      </P>
      <Tabulka
        hlavicka={['Situazione', 'Presentare la dichiarazione?']}
        radky={[
          ['Hai comprato un appartamento (intavolazione iscritta nel 2026)', 'sì, entro il 1° febbraio 2027'],
          ['Hai venduto un appartamento e nella regione ti restano altri immobili', 'sì, se cambia l’imposta — verifica presso il tuo ufficio delle imposte'],
          ['Hai ricevuto un appartamento in donazione o in eredità', 'sì, entro il 31 gennaio dell’anno successivo all’acquisizione'],
          ['Il comune ha cambiato il coefficiente locale', 'no, l’ufficio ricalcola l’imposta da solo'],
          ['È cambiata l’aliquota di legge o il coefficiente di inflazione', 'no'],
          ['Non è cambiato nulla', 'no'],
        ]}
      />
      <P>
        Se nella stessa circoscrizione dell’ufficio delle imposte cambia solo qualcosa, presenti
        una <strong>dichiarazione parziale</strong> solo per la parte cambiata, non tutto da capo. La
        dichiarazione la presenti sul modulo cartaceo oppure elettronicamente tramite il portale Moje
        daně.
      </P>
      <Ramecek druh="pozor">
        <p>
          <strong>Acquisto a cavallo d’anno.</strong> Se hai presentato la domanda di intavolazione a
          dicembre, ma il catasto l’ha iscritta solo a gennaio, vale un termine speciale: la dichiarazione
          la presenti entro la fine del terzo mese successivo al mese in cui è stata iscritta
          l’intavolazione (<Zakon>§ 13a comma 11</Zakon>). Le condizioni esatte verificale presso il tuo
          ufficio delle imposte.
        </p>
      </Ramecek>
      <P>
        In caso di comproprietà basta che la dichiarazione la presenti uno dei comproprietari. Se però
        qualcuno presenta la dichiarazione solo per la propria quota, deve presentarla ogni
        comproprietario separatamente.
      </P>

      <H2 id="terminy">Le scadenze del 2027</H2>
      <Tabulka
        hlavicka={['Scadenza', 'Cosa', 'Perché proprio questo giorno']}
        radky={[
          ['1° febbraio 2027', 'dichiarazione per il 2027', 'il 31 gennaio di legge è domenica, il termine slitta a lunedì'],
          ['31 maggio 2027', 'imposta fino a 5.000 CZK per intero, imposta più alta prima metà', '§ 15 della legge sull’imposta sugli immobili'],
          ['30 novembre 2027', 'seconda metà dell’imposta oltre 5.000 CZK', '§ 15 della legge sull’imposta sugli immobili'],
        ]}
      />
      <P>
        Lo slittamento del termine deriva dal <Zakon>§ 33 comma 4 del codice di procedura tributaria</Zakon>:
        se l’ultimo giorno del termine cade di sabato, domenica o in un giorno festivo, l’ultimo giorno è
        il primo giorno lavorativo successivo. L’imposta oltre 5.000 CZK puoi anche pagarla tutta insieme
        entro il 31 maggio.
      </P>
      <P>
        L’obbligo di pagare in tempo ce l’hai anche se dall’ufficio delle imposte non ti arriva nessun
        bollettino. Le altre scadenze di fine e inizio anno, dalle letture dei contatori alla
        dichiarazione dei redditi, le trovi nell’articolo{' '}
        <OdkazClanek slug="uzaverka-roku-pronajimatele">chiusura dell’anno del locatore</OdkazClanek>.
      </P>

      <H2 id="vypocet">Come si calcola l’imposta su un appartamento</H2>
      <P>
        Per un appartamento in proprietà individuale (la legge parla di unità) l’imposta è composta da
        cinque numeri:
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Superficie calpestabile rettificata</strong>: la superficie calpestabile
          dell’appartamento per 1,22, se all’appartamento appartiene una quota del terreno, altrimenti per
          1,20 (<Zakon>§ 10 comma 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Aliquota</strong>: per gli appartamenti 3,50 CZK al m² (<Zakon>§ 11 comma 1</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Coefficiente secondo la dimensione del comune</strong>: da 1,0 nei comuni fino a 1.000
          abitanti, passando per 3,5 nelle città oltre 50.000 abitanti e nelle città statutarie, fino a
          4,5 a Praga. Il comune può aumentarlo con un’ordinanza di una categoria, Praga fino a 5,0
          (<Zakon>§ 11 commi 4 e 5</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Coefficiente locale</strong>: il comune può fissarlo da 0,5 a 5,0. Se non lo fissa, è
          1,0 (<Zakon>§ 12</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Coefficiente di inflazione</strong>: per il 2027 è 1,0 (<Zakon>§ 11f</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Bilocale con superficie calpestabile di 55 m² e quota del terreno. La superficie rettificata è
          55 × 1,22 = 67,1 m². La base è 67,1 × 3,50 CZK = 234,85 CZK e poi si moltiplica per i
          coefficienti.
        </p>
      </Ramecek>
      <Tabulka
        hlavicka={['Dove si trova l’appartamento', 'Coefficienti', 'Imposta annua (circa)']}
        radky={[
          ['Comune con 8.000 abitanti, senza coefficiente locale', '1,6 × 1,0', '376 CZK'],
          ['Città statutaria, senza coefficiente locale', '3,5 × 1,0', '822 CZK'],
          ['Praga, senza coefficiente locale', '4,5 × 1,0', '1.057 CZK'],
          ['Praga, coefficiente locale 2,0', '4,5 × 2,0', '2.114 CZK'],
        ]}
      />
      <P>
        Sono comuni modello. Quale coefficiente vale nel tuo lo scopri dall’ordinanza comunale
        (la trovi nella Raccolta degli atti normativi degli enti territoriali autonomi su
        sbirkapp.gov.cz) oppure chiedi all’ufficio delle imposte. Se hai più appartamenti, ognuno si
        calcola separatamente e poi le imposte si sommano.
      </P>

      <H2 id="zmeny">Cosa è cambiato dal 2024 e cosa aspettarsi nel 2027</H2>
      <H3>Il pacchetto di consolidamento: quasi il doppio</H3>
      <P>
        La legge n. 349/2023 Racc., nota come pacchetto di consolidamento (konsolidační balíček), ha
        aumentato dal 2024 le aliquote dell’imposta sugli immobili in media di 1,8 volte. Per gli
        appartamenti l’aliquota è passata da 2 CZK a 3,50 CZK al m². Lo stesso appartamento a Praga che
        prima costava 600 CZK all’anno, oggi con gli stessi coefficienti costa oltre 1.050 CZK. Il gettito
        dell’imposta tra il 2023 e il 2024 è grosso modo raddoppiato.
      </P>
      <H3>Coefficiente di inflazione: per ora 1,0</H3>
      <P>
        Il pacchetto ha introdotto anche un coefficiente di inflazione, che deve aumentare
        automaticamente l’imposta in base alla crescita dei prezzi. Si calcola dall’indice dei prezzi al
        consumo di maggio rispetto a maggio 2023, si arrotonda per difetto a un decimale e non può
        scendere. Per il 2024 era per legge 1,0 e il Ministero delle finanze a luglio 2026 ha annunciato
        che <strong>anche per il 2027 resta 1,0</strong>. Per effetto dell’inflazione, quindi, nel 2027
        l’imposta non aumenta. Ma non appena l’inflazione cumulata da maggio 2023 raggiungerà il 10 %, il
        coefficiente salirà a 1,1 e l’imposta crescerà di un decimo tutta in una volta.
      </P>
      <H3>I comuni: qui quest’anno si muove qualcosa</H3>
      <P>
        Sull’imposta finale oggi decide soprattutto il comune. Le ordinanze con i coefficienti locali per
        il 2027 i comuni le hanno adottate nel corso del 2026, quindi per l’anno prossimo è già tutto
        chiaro. Alcuni comuni aumentano l’imposta, altri la riducono.
        Per esempio Říčany riduce il coefficiente per gli appartamenti da 5,0 a 0,8, spiegando di
        correggere un errore dell’ordinanza per il 2026. La variazione del coefficiente locale non devi
        comunicarla, l’ufficio ricalcola l’imposta da solo. Controllala però quando arriva l’informazione
        sul pagamento. Chi affitta in un comune che ha alzato il coefficiente lo vedrà sul rendimento.
      </P>

      <H2 id="najemnik">L’imposta e l’inquilino</H2>
      <P>
        Domanda frequente: posso mettere l’imposta nel rendiconto dei servizi dell’inquilino? <strong>No.</strong>{' '}
        Gli acconti e il rendiconto riguardano solo i servizi connessi all’uso dell’appartamento secondo la
        legge n. 67/2013 Racc., cioè riscaldamento, acqua, ascensore, pulizie, rifiuti e simili. L’imposta
        sugli immobili non ne fa parte, è un obbligo del proprietario. Lo stesso vale per il fondo
        riparazioni del condominio o per l’assicurazione dell’appartamento.
      </P>
      <P>
        Quello che puoi fare è <strong>includere l’imposta nel canone</strong>. Quando stabilisci
        l’<OdkazClanek slug="vyse-najemneho">importo del canone</OdkazClanek>, l’imposta è uno dei costi
        che il canone deve coprire. Tieni però a mente due cose:
      </P>
      <Seznam>
        <Polozka>
          A quel punto è semplicemente canone. Valgono per esso le{' '}
          <OdkazClanek slug="zvyseni-najmu">regole sull’aumento</OdkazClanek> e non puoi alzarlo durante
          il contratto solo perché il comune ha aumentato il coefficiente.
        </Polozka>
        <Polozka>
          Se l’inquilino «paga l’imposta», si tratta di un tuo reddito da locazione e devi tassarlo per
          intero.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Il comune ha aumentato il coefficiente locale e l’imposta sul tuo appartamento è salita da 800 a
          2.400 CZK all’anno. Sono 133 CZK in più al mese. In un contratto in corso non puoi trasferirli,
          a meno che non te lo consenta una clausola di indicizzazione o la procedura legale di aumento
          del canone. In un nuovo contratto o in un rinnovo però puoi includerli nel canone.
        </p>
      </Ramecek>

      <H2 id="vydaj">L’imposta come spesa nella dichiarazione dei redditi</H2>
      <P>
        L’imposta sugli immobili per l’appartamento in affitto è una spesa sostenuta per ottenere il
        reddito da locazione. Come si riflette nella dichiarazione dei redditi dipende da quali spese
        applichi:
      </P>
      <Seznam>
        <Polozka>
          <strong>Spese effettive:</strong> l’imposta pagata la inserisci tra le spese insieme a
          riparazioni, assicurazione, interessi del mutuo o{' '}
          <OdkazHeslo slug="odpis">ammortamenti</OdkazHeslo>. Conserva la ricevuta di pagamento.
          Vedi <OdkazHeslo slug="skutecne-vydaje">spese effettive</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Deduzione forfettaria del 30 %:</strong> l’imposta è già «nascosta» nel forfait e non la
          deduci a parte. Vedi <OdkazHeslo slug="vydajovy-pausal">deduzione forfettaria</OdkazHeslo>.
        </Polozka>
      </Seznam>
      <P>
        Per un solo appartamento l’imposta sugli immobili nella dichiarazione è una piccolezza. Con più
        appartamenti e le spese effettive, però, è un peccato perderla. Cosa si può dedurre e come
        scegliere tra forfait e spese effettive lo spiega l’articolo{' '}
        <OdkazClanek slug="dane-z-pronajmu">imposte sulla locazione</OdkazClanek>. Un confronto rapido lo
        fa il <OdkazKalkulacka slug="dan-z-pronajmu">calcolatore dell’imposta sulla locazione</OdkazKalkulacka>.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio registri l’imposta sugli immobili pagata come spesa dell’appartamento, con categoria e
          ricevuta. A fine anno ce l’hai insieme alle altre spese nell’export in Excel, che fa da base per
          la dichiarazione dei redditi.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 dicembre 2026" zdroje={META.zdroje} />
    </>
  )
}
