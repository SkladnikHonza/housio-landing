import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'prehled-v-pronajmech',
  nadpis: 'Come tenere sotto controllo i tuoi affitti quando gli appartamenti aumentano',
  perex: 'Per un appartamento basta la testa, per tre non più. Cosa bisogna tenere sotto controllo, dove si perde più spesso il quadro, quale sistema minimo funziona anche in Excel e quando Excel smette di bastare.',
  tema: 'provoz',
  datum: '2026-10-08',
  minut: 9,
  sekce: [
    { id: 'co-hlidat', nadpis: 'Quattro cose che devi tenere sotto controllo' },
    { id: 'kde-se-ztrati', nadpis: 'Dove si perde più spesso il quadro' },
    { id: 'minimum', nadpis: 'Un sistema minimo che funziona anche in Excel' },
    { id: 'kdy-nestaci', nadpis: 'Quando Excel smette di bastare' },
    { id: 'housio', nadpis: 'Come lo risolve Housio' },
    { id: 'nedela', nadpis: 'Cosa Housio non fa' },
  ],
  faq: [
    {
      otazka: 'Da quanti appartamenti conviene un’app?',
      odpoved: 'La svolta di solito arriva tra il terzo e il quinto appartamento: lì la memoria smette di bastare e si cominciano a sbagliare le scadenze. Con un solo appartamento un’app è più una comodità che una necessità, con dieci Excel è un rischio. Conta però anche se affitti da solo o con qualcuno.',
    },
    {
      otazka: 'Cosa si dimentica più spesso?',
      odpoved: 'La fine di un contratto di locazione a tempo determinato e la validità della revisione del gas. Entrambe hanno strascichi da tre mesi a un anno ed entrambe ci si accorge di loro quando è troppo tardi. La seconda più frequente è il termine per consegnare il rendiconto dei servizi (vyúčtování služeb): se lo manchi, nasce il diritto a una penale di cinquanta corone per ogni giorno.',
    },
    {
      otazka: 'Basta tenere la contabilità in Excel?',
      odpoved: 'Con uno o due appartamenti sì, se hai un solo file e una sola cartella per i documenti. Il problema nasce con più appartamenti, con più anni e soprattutto quando ci lavorano più persone: lì cominciano le versioni e nessuno sa quale file sia quello valido.',
    },
    {
      otazka: 'Housio è gratis?',
      odpoved: 'Un immobile con un inquilino è gratuito senza limiti di tempo e senza carta, compresi contratti, assicurazioni e spese. Per più immobili ci sono i piani a pagamento: Basic copre fino a 15 immobili, Pro fino a 25. I prezzi aggiornati sono nel listino sul sito.',
    },
    {
      otazka: 'Se me ne andassi, posso esportare i dati da Housio?',
      odpoved: 'Sì, l’intero portafoglio o un singolo immobile li esporti in Excel: pagamenti, spese, contratti, inquilini, assicurazioni e revisioni, ciascuno nel proprio foglio. Nessun periodo di preavviso sui dati.',
    },
  ],
  zdroje: ['Esperienza diretta dalla gestione di Housio e dalla locazione; i termini di legge nel testo rimandano ai rispettivi articoli della guida.'],
}

export default function PrehledVPronajmech() {
  return (
    <>
      <Perex>
        Affittare un appartamento è un hobby. Tre appartamenti sono un lavoro part-time e dieci sono una
        piccola azienda. Il passaggio tra queste fasi nessuno lo annuncia: te ne accorgi solo quando ti
        sfugge qualcosa.
      </Perex>

      <Shrnuti>
        <li>Vanno controllati scadenze, denaro, documenti e stato dell’appartamento.</li>
        <li>Costano di più le scadenze dimenticate, non i canoni non pagati.</li>
        <li>Un sistema minimo lo gestisci anche in Excel, ma deve essere uno solo.</li>
        <li>Excel crolla con più anni, più appartamenti e più persone.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-hlidat">Quattro cose che devi tenere sotto controllo</H2>
      <P>
        Ovunque tu lo gestisca, si tratta sempre delle stesse cose. Quando manca uno dei quattro pilastri,
        te ne accorgi sempre nel momento sbagliato.
      </P>
      <Tabulka
        hlavicka={['Cosa', 'Nel concreto', 'Cosa succede se non lo controlli']}
        radky={[
          ['Scadenze', 'fine del contratto, revisioni, assicurazione, rendiconto', 'termini scaduti, penali, locazione rinnovata'],
          ['Denaro', 'importi dovuti, cosa è arrivato, spese con giustificativi', 'non sai se l’appartamento rende e paghi tasse su più del dovuto'],
          ['Documenti', 'contratto, verbale, fatture, rapporti di revisione', 'in una lite o in un controllo resti a mani vuote'],
          ['Stato dell’appartamento', 'foto alla consegna, letture dei contatori', 'non riesci a distinguere l’usura dal danno'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          La voce più costosa di questa tabella non è il denaro, ma le scadenze. Un canone non pagato si può
          recuperare; un termine di disdetta mancato per un contratto a tempo determinato significa che la
          locazione continua e tu aspetti altri mesi.
        </p>
      </Ramecek>

      <H2 id="kde-se-ztrati">Dove si perde più spesso il quadro</H2>
      <Seznam>
        <Polozka>
          <strong>Nella testa.</strong> Con un appartamento funziona benissimo. L’errore arriva nel momento
          in cui se ne aggiunge un secondo, perché il cervello ricorda <em>una</em> data di fine contratto,
          non due.
        </Polozka>
        <Polozka>
          <strong>Nelle e-mail.</strong> Il contratto è in un allegato da qualche parte del 2023, il verbale
          di consegna l’inquilino l’ha mandato su WhatsApp e la fattura della riparazione sta tra le foto.
          Niente di tutto questo si trova quando ti serve entro un’ora.
        </Polozka>
        <Polozka>
          <strong>Nelle versioni di Excel.</strong> Il classico <em>appartamenti_2026_finale_corretto_v3.xlsx</em>.
          Finché ci lavori da solo e su un solo computer, va. Appena entra in gioco un partner o il
          commercialista, nessuno sa quale file valga.
        </Polozka>
        <Polozka>
          <strong>Tra un anno e l’altro.</strong> La tabella di quest’anno ce l’hai, quella dell’anno scorso
          da qualche parte, quella di due anni fa non la trovi. Eppure proprio alla vendita
          dell’appartamento o in un controllo dell’ufficio delle imposte (finanční úřad) ti servono gli anni
          passati.
        </Polozka>
      </Seznam>

      <H2 id="minimum">Un sistema minimo che funziona anche in Excel</H2>
      <P>
        Prima di pensare allo strumento, chiarisci il sistema. Questo funziona e si costruisce in un’ora con
        qualsiasi cosa:
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Un posto solo, non cinque.</strong> Un file e una cartella per i documenti, suddivisa per
          immobile. Non per anno, non per tipo: per appartamento. Le domande che ti arrivano riguardano
          sempre un appartamento concreto.
        </Polozka>
        <Polozka>
          <strong>Canone e acconti separati.</strong> Non un unico importo. Gli acconti per i servizi
          (zálohy na služby) non sono un tuo reddito, li incassi soltanto e a fine anno ne
          <OdkazClanek slug="vyuctovani-sluzeb"> fai il rendiconto</OdkazClanek>. Uniti non si possono né
          rendicontare né tassare correttamente.
        </Polozka>
        <Polozka>
          <strong>Per ogni spesa un giustificativo.</strong> La foto della fattura subito, non la sera.
          Senza giustificativo la spesa non la deduci e in un controllo non la difendi.
        </Polozka>
        <Polozka>
          <strong>Un elenco di scadenze con la data, non a sensazione.</strong> La fine di ogni contratto,
          la validità di ogni <OdkazClanek slug="povinne-revize">revisione</OdkazClanek> e assicurazione. E
          imposta il promemoria tre mesi prima: per la disdetta il termine è di tre mesi e un avviso più
          breve non serve a nulla.
        </Polozka>
        <Polozka>
          <strong>Foto a ogni consegna.</strong> All’ingresso e alla riconsegna, con le letture dei
          contatori. È l’assicurazione più economica che hai nella locazione e decide le liti
          sulla <OdkazClanek slug="jistota-kauce">cauzione</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Se hai questo, sei più avanti della maggior parte dei locatori, a prescindere da dove lo gestisci.
      </P>

      <H2 id="kdy-nestaci">Quando Excel smette di bastare</H2>
      <P>
        Excel è un buon inizio e chiunque affermi il contrario ti mentirebbe. Smette di bastare in momenti
        concreti, non «in generale»:
      </P>
      <Tabulka
        hlavicka={['Situazione', 'Perché Excel non regge']}
        radky={[
          ['Più di cinque appartamenti', 'la tabella non è più leggibile e ci si mette più a cercare che a scrivere'],
          ['Ci lavorano più persone', 'versioni dei file; nessuno sa cosa sia valido'],
          ['Vuoi i documenti accanto ai record', 'Excel non contiene file, restano nella cartella accanto'],
          ['Devi tenere d’occhio le scadenze', 'la tabella da sola non ti ricorda nulla'],
          ['Vuoi emettere una ricevuta o una fattura', 'si scrive a mano e ogni volta si può sbagliare'],
          ['Anni precedenti', 'o hai dieci file, o uno illeggibile'],
        ]}
      />
      <P>
        Se non ti ritrovi in nessuna riga, resta su Excel. Davvero. Cambiare strumento senza motivo è solo
        lavoro in più.
      </P>

      <H2 id="housio">Come lo risolve Housio</H2>
      <P>
        Housio è l’app che stiamo costruendo attorno a questo problema: ecco quali dei quattro pilastri
        copre e come.
      </P>
      <Seznam>
        <Polozka>
          <strong>Tutto presso l’appartamento, non per tipo di record.</strong> Ogni immobile ha una scheda
          con le schede interne: inquilini, contratti, pagamenti, spese, energia, assicurazioni, revisioni,
          documenti. Alla domanda «quanto mi è costato l’anno scorso l’appartamento a Michálkovice» si
          risponde da un unico posto.
        </Polozka>
        <Polozka>
          <strong>Le scadenze si vedono da sole.</strong> I contratti in scadenza e le revisioni scadute o
          imminenti sono evidenziati nella panoramica, senza che tu debba cliccarci.
        </Polozka>
        <Polozka>
          <strong>Canone e acconti separati fin dall’inizio.</strong> L’importo dovuto deriva dal contratto
          e a fronte di esso si registra ciò che è arrivato davvero. La differenza si vede a colpo d’occhio.
        </Polozka>
        <Polozka>
          <strong>I documenti si stampano dai dati che hai già.</strong> Ricevuta di pagamento del canone,
          fattura, rendiconto annuale dei servizi, ricevuta di incasso e di restituzione
          della <OdkazClanek slug="jistota-kauce">cauzione</OdkazClanek> con il dettaglio delle detrazioni e
          degli interessi. Non si ricopia nulla, quindi il documento non può dire qualcosa di diverso dalla
          registrazione.
        </Polozka>
        <Polozka>
          <strong>Esportazione in Excel in qualsiasi momento.</strong> L’intero portafoglio o un singolo
          immobile, per fogli. Per il commercialista, per il comproprietario o semplicemente perché vuoi
          avere i tuoi dati.
        </Polozka>
        <Polozka>
          <strong>Accesso per il proprietario e per il team.</strong> Il proprietario che ti ha affidato
          l’appartamento può vedere da solo l’occupazione e il risultato, senza vedere gli altri tuoi
          appartamenti.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Lo scenario più frequente per cui le persone aprono un account Housio non è «voglio un’app
          moderna». È questo: a marzo sono alle prese con la dichiarazione dei redditi, hanno le entrate in
          banca, le spese in tre cartelle e parte delle fatture tra le foto del telefono, e si promettono che
          l’anno prossimo non andrà così.
        </p>
      </Ramecek>

      <H2 id="nedela">Cosa Housio non fa</H2>
      <P>
        Questa è la parte che la maggior parte dei testi sui prodotti tralascia, eppure decide se lo
        strumento ha senso per te.
      </P>
      <Seznam>
        <Polozka>
          <strong>Non abbina i pagamenti dalla banca.</strong> Il collegamento con la banca non c’è, i
          pagamenti si registrano. Finché non lo avremo davvero, non lo prometteremo.
        </Polozka>
        <Polozka>
          <strong>Non offre modelli di contratto.</strong> Un modello che non è passato da un avvocato in
          tribunale è più un rischio che un aiuto. Housio registra i contratti e lavora con i loro numeri,
          non sostituisce il legale.
        </Polozka>
        <Polozka>
          <strong>Non gestisce le prenotazioni.</strong> Per la locazione breve registra i soggiorni e sa
          importare l’occupazione dal calendario di Airbnb o Booking.com, ma non è un sistema di
          prenotazione.
        </Polozka>
        <Polozka>
          <strong>Non prende decisioni al posto tuo.</strong> Se una riparazione è un
          <OdkazHeslo slug="technicke-zhodnoceni"> miglioramento tecnico</OdkazHeslo>, se dare disdetta e
          quale tasso d’interesse usare per la cauzione: questo resta a te e al tuo consulente. Housio ti dà
          la base.
        </Polozka>
        <Polozka>
          <strong>Non è un programma di contabilità.</strong> Non lavora con l’IVA e non tiene la partita
          doppia. Se affitti locali non residenziali come soggetto IVA, ti serve qualcos’altro.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Un immobile in Housio è gratuito per sempre e senza carta: abbastanza per capire se fa per te
          prima di trasferirci l’intero portafoglio. E se non fa per te, esporti tutto in Excel e te ne vai.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="8 ottobre 2026" zdroje={META.zdroje} />
    </>
  )
}
