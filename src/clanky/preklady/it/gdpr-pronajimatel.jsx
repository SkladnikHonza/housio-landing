import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'gdpr-pronajimatel',
  nadpis: 'GDPR per locatori in Repubblica Ceca: quali dati dell’inquilino e per quanto',
  perex: 'Il locatore è titolare del trattamento dei dati personali, anche se ha un solo appartamento. Cosa puoi raccogliere, su quale base, per quanto tempo conservarlo e cosa fare se l’inquilino chiede la cancellazione.',
  tema: 'provoz',
  datum: '2026-10-05',
  minut: 8,
  sekce: [
    { id: 'spravce', nadpis: 'Sì, anche tu sei titolare del trattamento' },
    { id: 'zaklad', nadpis: 'Su quale base tratti i dati' },
    { id: 'co', nadpis: 'Cosa puoi raccogliere e cosa è già troppo' },
    { id: 'jak-dlouho', nadpis: 'Per quanto tempo conservare cosa' },
    { id: 'prava', nadpis: 'I diritti dell’inquilino e come gestirli' },
    { id: 'prakticky', nadpis: 'Cosa fare in pratica' },
  ],
  faq: [
    {
      otazka: 'Il GDPR vale anche per chi affitta un solo appartamento?',
      odpoved: 'Sì. L’esenzione per le attività a carattere esclusivamente personale non si applica all’affitto: è un’attività economica. La portata degli obblighi però è proporzionata a quanti dati tratti; per un solo appartamento si tratta di poche pagine, non di un sistema di gestione.',
    },
    {
      otazka: 'Mi serve il consenso dell’inquilino al trattamento dei dati?',
      odpoved: 'Di regola no. I dati necessari al contratto li tratti per l’esecuzione del contratto, i documenti fiscali per un obbligo di legge. Il consenso ti serve solo per ciò che va oltre: tipicamente la copia della carta d’identità o il marketing.',
    },
    {
      otazka: 'Devo avere un contratto di trattamento dati con il software in cui gestisco gli inquilini?',
      odpoved: 'Se il fornitore tratta dati personali per tuo conto, sì. Un fornitore serio te lo fornisce su richiesta: per Housio è scaricabile dal sito.',
    },
    {
      otazka: 'E se l’inquilino chiede la cancellazione dei suoi dati?',
      odpoved: 'Il diritto alla cancellazione non è assoluto. Finché dura il contratto o decorrono i termini per i documenti fiscali e per eventuali pretese, non devi cancellare i dati, ma devi rispondere e spiegare perché.',
    },
    {
      otazka: 'Posso fotografare l’appartamento con le cose dell’inquilino e metterlo nell’annuncio?',
      odpoved: 'Le foto dell’appartamento con oggetti personali, fotografie o documenti dell’inquilino non vanno nell’annuncio. Accordati in anticipo sulle foto e fotografa l’appartamento vuoto o in ordine, senza oggetti personali.',
    },
  ],
  zdroje: ['regolamento (UE) 2016/679 (GDPR)', 'legge n. 110/2019 Racc., sul trattamento dei dati personali'],
}

export default function GdprPronajimatel() {
  return (
    <>
      <Perex>
        Appena annoti nome, codice di identificazione personale (rodné číslo) e telefono dell’inquilino,
        stai trattando dati personali e ne sei il titolare. Non significa una settimana di scartoffie:
        per un solo appartamento si tratta di poche decisioni, che prendi una volta e poi rispetti.
      </Perex>

      <Shrnuti>
        <li>L’affitto è un’attività economica, quindi l’esenzione per l’uso personale non vale.</li>
        <li>Per i dati del contratto non ti serve il consenso: bastano l’esecuzione del contratto e l’obbligo di legge.</li>
        <li>Niente copia della carta d’identità senza consenso, e di solito non ti serve nemmeno.</li>
        <li>Cancella i dati dei candidati scartati appena l’appartamento è affittato.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="spravce">Sì, anche tu sei titolare del trattamento</H2>
      <P>
        Il GDPR non si applica alle attività a carattere esclusivamente personale, ma l’affitto di un
        appartamento è un’attività economica, quindi non puoi appellarti a quell’esenzione. Il titolare è
        chi determina le finalità e i mezzi del trattamento. Nella locazione sei tu: decidi cosa sai
        dell’inquilino e perché.
      </P>
      <P>
        La portata degli obblighi però è proporzionata a ciò che tratti. Chi affitta un solo appartamento
        non ha bisogno di un responsabile della protezione dei dati né di registri delle attività di
        trattamento come quelli di una banca. Deve sapere
        <strong> cosa</strong> ha, <strong>perché</strong> ce l’ha e <strong>per quanto tempo</strong> lo terrà.
      </P>

      <H2 id="zaklad">Su quale base tratti i dati</H2>
      <Tabulka
        hlavicka={['Cosa', 'Base giuridica', 'Serve il consenso?']}
        radky={[
          ['Nome, data di nascita, indirizzo nel contratto', 'esecuzione del contratto', 'no'],
          ['Numero di conto e storico dei pagamenti', 'esecuzione del contratto', 'no'],
          ['Documenti fiscali e ricevute di pagamento', 'obbligo di legge', 'no'],
          ['Prova del reddito prima della firma', 'misure precontrattuali', 'no'],
          ['Copia della carta d’identità', 'consenso (altrimenti la legge la vieta)', 'sì'],
          ['Invio di offerte e novità', 'consenso', 'sì'],
        ]}
      />
      <P>
        Poiché la maggior parte dei dati la tratti in base al contratto e alla legge, <strong>non chiedere
        affatto il consenso all’inquilino</strong>. Sembrerebbe un gesto di cortesia, ma in realtà ti
        complicheresti la vita: il consenso si può revocare in qualsiasi momento, e a quel punto non
        potresti gestire nemmeno il contratto che hai firmato.
      </P>

      <H2 id="co">Cosa puoi raccogliere e cosa è già troppo</H2>
      <H3>Ti serve</H3>
      <Seznam>
        <Polozka>Nome e cognome, data di nascita, indirizzo di residenza permanente: per il contratto.</Polozka>
        <Polozka>Telefono ed e-mail: per comunicare e per le notifiche.</Polozka>
        <Polozka>Numero di conto: per abbinare i pagamenti e restituire il <OdkazHeslo slug="jistota">deposito cauzionale (jistota)</OdkazHeslo>.</Polozka>
        <Polozka>Numero di persone nell’appartamento: per gli acconti e la <OdkazHeslo slug="rozuctovani">ripartizione dei costi (rozúčtování)</OdkazHeslo>.</Polozka>
      </Seznam>
      <H3>Non ti serve</H3>
      <Seznam>
        <Polozka>Il codice di identificazione personale, se non lo richiede una norma specifica. Nel contratto di locazione non ha posto.</Polozka>
        <Polozka>Copia della carta d’identità, documentazione sanitaria o certificato del casellario giudiziale.</Polozka>
        <Polozka>Dati su salute, religione od opinioni politiche: sono categorie particolari di dati con un regime più severo.</Polozka>
        <Polozka>Foto dell’appartamento con gli oggetti personali dell’inquilino.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Una telecamera puntata sulle parti comuni o sulla porta dell’appartamento è un capitolo a sé. Se
          riprende uno spazio in cui passano persone, si tratta a tutti gli effetti di trattamento di dati
          personali, compreso il cartello informativo e la valutazione se sia davvero proporzionato.
        </p>
      </Ramecek>

      <H2 id="jak-dlouho">Per quanto tempo conservare cosa</H2>
      <Tabulka
        hlavicka={['Documento', 'Per quanto', 'Perché']}
        radky={[
          ['Contratto di locazione e integrazioni', 'per la durata della locazione e poi per i termini di prescrizione', 'possibili pretese derivanti dalla locazione'],
          ['Rendiconti e relativi documenti', 'alcuni anni dopo la regolazione', 'contestazioni e liti'],
          ['Documenti fiscali', 'secondo le norme fiscali, per l’IVA 10 anni', 'obbligo di legge'],
          ['Verbale di consegna e foto', 'fino alla regolazione del deposito, meglio più a lungo', 'prova dei danni'],
          ['Documenti dei candidati scartati', 'cancellare dopo aver affittato', 'nessun altro motivo per tenerli'],
        ]}
      />
      <P>
        L’ultima riga è quella che si dimentica più spesso. Una cartella con dieci curriculum e attestazioni
        di reddito dell’annuncio dell’anno scorso è un rischio inutile.
      </P>

      <H2 id="prava">I diritti dell’inquilino e come gestirli</H2>
      <Seznam>
        <Polozka><strong>Accesso ai dati</strong>: su richiesta gli dici cosa tieni su di lui e perché.</Polozka>
        <Polozka><strong>Rettifica</strong> di un dato inesatto.</Polozka>
        <Polozka><strong>Cancellazione</strong>, ma solo dove non hai un altro motivo per conservare i dati. Finché dura il contratto o decorrono i termini per i documenti fiscali, non devi cancellare.</Polozka>
        <Polozka><strong>Opposizione</strong> al trattamento basato sul legittimo interesse.</Polozka>
      </Seznam>
      <P>
        Alla richiesta bisogna rispondere senza indebito ritardo, al più tardi entro un mese. La risposta
        può anche essere la spiegazione del perché la cancellazione ora non è possibile, ma il silenzio no.
      </P>

      <H2 id="prakticky">Cosa fare in pratica</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Scrivi un’informativa di una pagina</strong> e allegala al contratto: chi è il titolare,
          quali dati, perché, per quanto tempo, a chi li trasmetti e quali diritti ha l’inquilino.
        </Polozka>
        <Polozka>
          <strong>Verifica cosa hai davvero.</strong> E-mail, telefono, cassetto, cloud. Ciò che non ha un
          motivo, cancellalo.
        </Polozka>
        <Polozka>
          <strong>Scopri a chi trasmetti i dati.</strong> Amministratore del condominio, commercialista,
          software: con chiunque tratti dati per tuo conto dovresti avere un <OdkazHeslo slug="svj">contratto
          di trattamento dati</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Non usare per i contratti uno spazio di archiviazione pubblico senza password</strong> e
          non inviare scansioni di documenti attraverso canali non verificati.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio ha il contratto di trattamento dati scaricabile e, nella pagina sulla sicurezza, l’elenco
          di tutti i responsabili del trattamento e di cosa gira dove. Se l’inquilino chiede un riepilogo
          dei suoi dati, lo estrai con l’export dell’immobile; se l’account va cancellato, si può fare
          anche senza accedere, tramite una richiesta pubblica.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5 ottobre 2026" zdroje={META.zdroje} />
    </>
  )
}
