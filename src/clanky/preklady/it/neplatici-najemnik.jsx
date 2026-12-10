import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'neplatici-najemnik',
  nadpis: 'L’inquilino non paga in Repubblica Ceca: dal primo sollecito all’esecuzione',
  perex: 'Cosa fare già la prima settimana, quando pensare alla disdetta, come si calcola il debito di tre mesi e cosa evitare per non passare da parte lesa a chi viola la legge.',
  tema: 'problemy',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'tyden', nadpis: 'Prima settimana: un sollecito, non il silenzio' },
    { id: 'mesic', nadpis: 'Secondo mese: diffida scritta e piano di rientro' },
    { id: 'tri', nadpis: 'Tre mesi di debito: la disdetta' },
    { id: 'jistota', nadpis: 'Quando attingere al deposito cauzionale' },
    { id: 'soud', nadpis: 'Azione legale, decreto ingiuntivo ed esecuzione' },
    { id: 'vyklizeni', nadpis: 'La nuova ingiunzione di sgombero (dal 2026)' },
    { id: 'nesmis', nadpis: 'Cosa non devi fare mai' },
    { id: 'prevence', nadpis: 'Come evitarlo con il prossimo inquilino' },
  ],
  faq: [
    {
      otazka: 'Dopo quanti mesi di debito posso dare disdetta senza preavviso?',
      odpoved: 'Il mancato pagamento del canone e delle spese per i servizi per almeno tre mesi è qualificato espressamente dalla legge come violazione particolarmente grave degli obblighi. Il debito non deve riguardare tre mesi consecutivi: conta il suo importo complessivo, pari a tre pagamenti.',
    },
    {
      otazka: 'Prima della disdetta devo inviare una diffida?',
      odpoved: 'Per la disdetta senza preavviso sì: devi invitare l’inquilino a eliminare la situazione illecita, cioè a pagare il debito. Senza una diffida documentata il tribunale di regola annulla la disdetta.',
    },
    {
      otazka: 'Posso compensare il debito con il deposito cauzionale già durante la locazione?',
      odpoved: 'Il deposito cauzionale garantisce in primo luogo i debiti al termine della locazione. Se vuoi usarlo prima, nel contratto deve essere previsto anche che l’inquilino lo reintegri: altrimenti resti senza garanzia fino alla fine della locazione.',
    },
    {
      otazka: 'Conviene recuperare il debito in tribunale?',
      odpoved: 'Per un debito nell’ordine delle decine di migliaia di corone di solito sì: in caso di successo, il contributo unificato e le spese legali li paga il debitore. Il problema non è la sentenza, ma la sua esecuzione: con un debitore nullatenente finisci con una sentenza definitiva e senza soldi.',
    },
    {
      otazka: 'Posso far sgomberare l’inquilino da solo quando la locazione è finita?',
      odpoved: 'No. Anche dopo la fine della locazione lo sgombero spetta al tribunale e all’ufficiale giudiziario. Lo sgombero fai-da-te, il cambio della serratura o il distacco delle utenze sono illeciti e ti espongono al risarcimento dei danni.',
    },
    {
      otazka: 'Quanto in fretta faccio uscire l’inquilino se la locazione è finita e lui non se ne va?',
      odpoved: 'Dal 1° gennaio 2026 il tribunale può emettere un’ingiunzione di sgombero senza udienza. Almeno 14 giorni prima di presentare il ricorso devi inviare all’inquilino una diffida scritta a sgomberare. Dopo la notifica dell’ingiunzione l’inquilino ha 15 giorni per andarsene o fare opposizione. Se non fa opposizione, l’ingiunzione vale come una sentenza e si passa direttamente all’esecuzione. Se la fa, l’ingiunzione decade e il tribunale esamina la causa in via ordinaria.',
    },
  ],
  zdroje: ['§ 2288, § 2291 del codice civile', 'legge n. 99/1963 Racc., codice di procedura civile, nella versione in vigore dal 1° gennaio 2026 (ingiunzione di sgombero)'],
}

export default function NeplaticiNajemnik() {
  return (
    <>
      <Perex>
        Un canone non pagato non si risolve da solo, e ogni mese di attesa costa denaro. La buona notizia
        è che la procedura è piuttosto lineare: bisogna solo rispettare l’ordine dei passi, altrimenti la
        disdetta cade in tribunale e ricominci da capo.
      </Perex>

      <Shrnuti>
        <li>Fatti sentire già la prima settimana, non dopo un mese. La maggior parte dei debiti nasce dal disordine, non dalla cattiva volontà.</li>
        <li>Tutto per iscritto e con la prova della consegna: senza, in tribunale non hai nulla da presentare.</li>
        <li>Un debito pari a tre pagamenti mensili è una violazione particolarmente grave, ma la diffida a porre rimedio deve arrivare prima.</li>
        <li>Lo sgombero fai-da-te o il distacco delle utenze fanno di te chi viola la legge.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="tyden">Prima settimana: un sollecito, non il silenzio</H2>
      <P>
        Il pagamento non è arrivato entro tre giorni dalla scadenza? Scrivi. Non una minaccia, solo una
        frase: il pagamento di ottobre non è arrivato, ti mando numero di conto e causale. La maggior parte
        dei primi mancati pagamenti è un ordine permanente dimenticato o un cambio di lavoro, e si risolve
        con un solo messaggio.
      </P>
      <Ramecek druh="pozor">
        <p>
          Un inizio morbido non significa informale. Anche questo sollecito va mandato via e-mail o SMS,
          non solo al telefono. Più avanti dovrai dimostrare di aver segnalato il debito più volte.
        </p>
      </Ramecek>

      <H2 id="mesic">Secondo mese: diffida scritta e piano di rientro</H2>
      <P>
        Quando il debito sconfina nel secondo mese, irrigidisci la forma. Invia con raccomandata o tramite
        casella dati (datová schránka) una diffida di pagamento che contenga:
      </P>
      <Seznam>
        <Polozka>il dettaglio del debito per mese e per voce (canone, acconti),</Polozka>
        <Polozka>l’importo totale e il numero di conto,</Polozka>
        <Polozka>un termine per il pagamento: ragionevoli da 10 a 15 giorni,</Polozka>
        <Polozka>l’avvertenza che, in caso di mancato pagamento, procederai alla cessazione della locazione e al recupero.</Polozka>
      </Seznam>
      <P>
        Se l’inquilino comunica e ha un piano realistico, un piano di rientro conviene: per iscritto, con
        scadenze precise e con il patto che, se non viene rispettato, l’intero debito diventa esigibile in
        una volta. Tribunale ed esecuzione costano tempo che non hai.
      </P>

      <H2 id="tri">Tre mesi di debito: la disdetta</H2>
      <Tabulka
        hlavicka={['Situazione', 'Cosa puoi fare', 'Cosa deve precedere']}
        radky={[
          ['Debito di 1–2 mesi', 'diffida, piano di rientro', 'nulla'],
          ['Debito di 3 mesi o più', 'disdetta senza preavviso', 'una diffida a porre rimedio dimostrabile'],
          ['Ritardi ripetuti nei pagamenti', 'disdetta con preavviso di tre mesi per grave violazione', 'solleciti documentati'],
        ]}
      />
      <P>
        Un debito pari a tre pagamenti mensili di canone e servizi è qualificato espressamente dalla legge
        come violazione particolarmente grave degli obblighi. Anche così, però, prima deve arrivare una
        diffida a eliminare la situazione illecita. I requisiti della disdetta, soprattutto l’avvertenza
        senza la quale è invalida, li spiego
        nell’articolo <OdkazClanek slug="vypoved-z-najmu">sulla disdetta della locazione</OdkazClanek>.
      </P>

      <H2 id="jistota">Quando attingere al deposito cauzionale</H2>
      <P>
        Il deposito cauzionale (jistota) di regola si compensa al termine della locazione. Usarlo prima è
        possibile solo se nel contratto è previsto, compreso l’obbligo dell’inquilino di reintegrarlo.
        Altrimenti consumi la garanzia a metà del problema e fino alla fine della locazione non hai più nulla.
      </P>
      <P>
        Come si rendiconta il deposito e cosa puoi trattenerne lo trovi
        nell’articolo <OdkazClanek slug="jistota-kauce">sulla cauzione</OdkazClanek>.
      </P>

      <H2 id="soud">Azione legale, decreto ingiuntivo ed esecuzione</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Diffida precontenziosa.</strong> Si invia almeno 7 giorni prima di presentare l’azione.
          Senza, rischi che il tribunale non ti riconosca il rimborso delle spese processuali.
        </Polozka>
        <Polozka>
          <strong>Azione di pagamento.</strong> Per un debito chiaro, documentato da contratto ed estratti
          conto, il tribunale spesso emette un decreto ingiuntivo (platební rozkaz) senza udienza.
        </Polozka>
        <Polozka>
          <strong>Ricorso per lo sgombero</strong>, se l’inquilino non se n’è andato dopo la fine della
          locazione. Dal 2026 esiste per questo una più rapida ingiunzione di sgombero: vedi la sezione successiva.
        </Polozka>
        <Polozka>
          <strong>Esecuzione</strong> dopo il passaggio in giudicato: trattenute sullo stipendio, conto,
          beni mobili, eventualmente lo sgombero dell’appartamento.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          I soldi si recuperano comunque lentamente: dal primo pagamento mancato al pagamento effettivo
          passano spesso mesi. Per questo conviene reagire subito e non lasciar crescere il debito fino a
          un importo che l’inquilino non pagherà mai.
        </p>
      </Ramecek>

      <H2 id="vyklizeni">La nuova ingiunzione di sgombero (dal 2026)</H2>
      <P>
        Prima, far uscire l’inquilino dopo la fine della locazione poteva richiedere anche un anno. Dal 1°
        gennaio 2026 il tribunale può emettere un’<strong>ingiunzione di sgombero (rozkaz k vyklizení)</strong>:
        senza udienza e senza una lunga istruttoria, come il decreto ingiuntivo per un debito. Vale solo per
        il caso in cui la locazione <strong>è già validamente terminata</strong> (con disdetta, accordo o
        scadenza del periodo) e l’inquilino resta comunque.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Diffida scritta a sgomberare</strong> almeno 14 giorni prima di presentare il ricorso.
          Inviala all’indirizzo per le notifiche o all’ultimo indirizzo conosciuto, con raccomandata o
          tramite casella dati.
        </Polozka>
        <Polozka>
          <strong>Ricorso al tribunale distrettuale (okresní soud)</strong> del luogo dell’appartamento.
          Allega il contratto di locazione, la prova della fine della locazione (disdetta con ricevuta di
          ritorno, accordo), la diffida a sgomberare e l’estratto del catasto.
        </Polozka>
        <Polozka>
          <strong>15 giorni per l’inquilino.</strong> L’ingiunzione gli viene notificata a mani proprie ed
          entro 15 giorni deve andarsene o fare opposizione.
        </Polozka>
        <Polozka>
          <strong>Senza opposizione</strong> l’ingiunzione passa in giudicato e diventa titolo esecutivo:
          l’ufficiale giudiziario può sgomberare l’appartamento. <strong>Con l’opposizione</strong>{' '}
          l’ingiunzione decade e il tribunale esamina la causa con un procedimento ordinario.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Il tribunale non emette l’ingiunzione se la fine della locazione è contestata, tipicamente quando
          l’inquilino ha impugnato in tribunale la legittimità della disdetta. Per questo la disdetta conta
          così tanto: senza errori nei requisiti e con la consegna documentata. Come fare lo trovi
          nell’articolo <OdkazClanek slug="vypoved-z-najmu">sulla disdetta della locazione</OdkazClanek>.
        </p>
      </Ramecek>

      <H2 id="nesmis">Cosa non devi fare mai</H2>
      <Seznam>
        <Polozka><strong>Cambiare la serratura</strong> o impedire in altro modo all’inquilino di entrare.</Polozka>
        <Polozka><strong>Staccare acqua, riscaldamento o elettricità.</strong></Polozka>
        <Polozka><strong>Portare fuori le sue cose</strong> o trattenerle come «pegno».</Polozka>
        <Polozka><strong>Entrare nell’appartamento senza consenso</strong>, salvo un guasto urgente.</Polozka>
        <Polozka><strong>Rendere pubblico il debito</strong> ai vicini o al datore di lavoro.</Polozka>
      </Seznam>
      <P>
        Ognuno di questi passi fa di te chi viola la legge, e il debitore che avrebbe dovuto perdere
        all’improvviso ha diritto al risarcimento dei danni.
      </P>

      <H2 id="prevence">Come evitarlo con il prossimo inquilino</H2>
      <Seznam>
        <Polozka><strong>Deposito cauzionale nell’importo massimo</strong> consentito dalla legge.</Polozka>
        <Polozka><strong>Scadenza a inizio mese</strong>, non a fine mese: guadagni un mese di vantaggio.</Polozka>
        <Polozka><strong>Una causale (variabilní symbol) per ogni appartamento</strong>, così è chiaro chi ha pagato.</Polozka>
        <Polozka><strong>Controllo del pagamento nello stesso giorno ogni mese</strong>, non una volta a trimestre.</Polozka>
        <Polozka><strong>Documenti sul reddito</strong> prima della firma e verifica nel registro delle insolvenze, che è pubblico e gratuito.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio mostra per ogni mese la differenza tra il prospetto e ciò che è arrivato davvero, così vedi
          subito un mese non pagato, non solo quando vai a cercare in banca. Quando si arriva alla diffida o
          all’azione legale, estrai il debito suddiviso mese per mese con un unico export.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 dicembre 2026" zdroje={META.zdroje} />
    </>
  )
}
