import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vyse-najemneho',
  nadpis: 'Come fissare il canone di affitto in Repubblica Ceca senza sfitto né perdite',
  perex: 'Dove scoprire quanto si paga in zona, come passare dai prezzi degli annunci a quelli reali, cosa fa al rendimento un solo mese di sfitto e perché il canone più alto non sempre conviene.',
  tema: 'najemne',
  datum: '2026-10-05',
  minut: 8,
  sekce: [
    { id: 'zdroje', nadpis: 'Dove scoprire quanto si paga in zona' },
    { id: 'srovnani', nadpis: 'Come confrontare in modo sensato' },
    { id: 'vynos', nadpis: 'Calcola il rendimento, non solo il canone' },
    { id: 'prazdno', nadpis: 'Un mese di sfitto costa più di quanto pensi' },
    { id: 'rozhodnuti', nadpis: 'Quanto chiedere, allora' },
  ],
  faq: [
    {
      otazka: 'Dove scopro il canone abituale nella mia zona?',
      odpoved: 'La cosa più vicina alla realtà sono gli annunci attuali di appartamenti comparabili nello stesso quartiere, idealmente integrati con il prezzo a cui gli appartamenti sono stati davvero affittati. Le mappe pubbliche dei prezzi danno un quadro di massima, ma non tengono conto dello stato dell’appartamento né del piano.',
    },
    {
      otazka: 'Devo includere nel canone gli acconti per i servizi?',
      odpoved: 'No. Canone e acconti vanno separati nel contratto, e anche nell’annuncio è meglio indicarli a parte. Chi cerca casa ragiona comunque sull’importo totale, ma tu hai bisogno delle voci separate per il rendiconto e per le tasse.',
    },
    {
      otazka: 'Cos’è il rendimento lordo e quello netto?',
      odpoved: 'Il rendimento lordo è il canone annuo diviso per il prezzo dell’immobile. Quello netto tiene conto anche dei costi: fondo di riserva per le riparazioni, assicurazione, imposta, riparazioni e mesi senza inquilino. È proprio questa differenza a decidere se l’investimento conviene.',
    },
    {
      otazka: 'Conviene chiedere un canone più basso a un inquilino affidabile?',
      odpoved: 'Spesso sì. Un mese di sfitto si porta via circa l’otto per cento del rendimento annuo, e il cambio di inquilino aggiunge pulizie, annunci e tempo. Un inquilino stabile che paga qualche punto percentuale in meno di solito conviene più dell’importo massimo possibile.',
    },
    {
      otazka: 'Posso aumentare il canone già dopo un anno?',
      odpoved: 'Per via legale non prima di un anno dall’ultimo aumento e al massimo del 20% negli ultimi tre anni. Con una clausola di indicizzazione all’inflazione nel contratto vale ciò che vi è scritto.',
    },
  ],
  zdroje: ['§ 2249 del codice civile', 'regolamento governativo n. 453/2013 Racc.'],
}

export default function VyseNajemneho() {
  return (
    <>
      <Perex>
        Un canone troppo basso si vede subito, uno troppo alto solo dopo due mesi di appartamento vuoto.
        Questa guida spiega come arrivare a una cifra che regge, e come capire che un importo più alto
        non conviene, anche se qualcuno lo offre.
      </Perex>

      <Shrnuti>
        <li>Confrontati con le locazioni davvero concluse, non solo con i prezzi degli annunci.</li>
        <li>Tieni separati canone e acconti per i servizi già nell’annuncio.</li>
        <li>Calcola il rendimento netto dopo i costi, non solo il canone.</li>
        <li>Un mese di sfitto si mangia circa l’otto per cento del rendimento annuo.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="zdroje">Dove scoprire quanto si paga in zona</H2>
      <Seznam>
        <Polozka>
          <strong>Annunci attuali di appartamenti comparabili</strong> nello stesso quartiere. La fonte
          più precisa, ma attenzione: sono prezzi richiesti, non prezzi concordati.
        </Polozka>
        <Polozka>
          <strong>Annunci spariti.</strong> Se segui un appartamento e dopo una settimana non c’è più, il
          prezzo era ben calibrato. Se resta online per un mese e cala poco a poco, vedi il tetto del
          mercato.
        </Polozka>
        <Polozka>
          <strong>Mappe pubbliche dei canoni.</strong> Danno un quadro di massima per la zona, ma non
          tengono conto del piano, dello stato dell’appartamento né della vista.
        </Polozka>
        <Polozka>
          <strong>L’amministratore del condominio o i vicini</strong> che affittano anche loro. Il modo più
          rapido per sapere quanto si paga davvero in un determinato edificio.
        </Polozka>
      </Seznam>
      <P>
        Se <OdkazClanek slug="zvyseni-najmu">aumenti il canone per via legale</OdkazClanek>, devi
        inoltre documentare il <OdkazHeslo slug="srovnatelne-najemne">canone comparabile (srovnatelné nájemné)</OdkazHeslo>.
        Tre offerte stampate di appartamenti comparabili sono nella pratica una base sufficiente.
      </P>

      <H2 id="srovnani">Come confrontare in modo sensato</H2>
      <P>
        Due appartamenti 2+kk (due locali con angolo cottura) nella stessa via possono differire di un
        quinto del canone. Nel confronto tieni insieme questi elementi:
      </P>
      <Tabulka
        hlavicka={['Cosa confrontare', 'Perché conta']}
        radky={[
          ['Disposizione e superficie', 'Il prezzo al metro cala con la dimensione: il monolocale rende di più al metro'],
          ['Piano e ascensore', 'Un quarto piano senza ascensore abbassa il canone anche del dieci per cento'],
          ['Stato e arredamento', 'Un appartamento arredato e ristrutturato è un’altra categoria rispetto a uno vuoto'],
          ['Efficienza energetica', 'Acconti alti abbassano il canone, perché chi cerca casa calcola l’importo totale'],
          ['Parcheggio e cantina', 'In centro il posto auto è spesso una voce a parte'],
          ['Collegamenti', 'Cinque minuti dalla metro o dalla fermata contano di più per l’affitto che per la vendita'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Chi cerca casa non decide in base al canone, ma in base all’<strong>importo totale mensile</strong>.
          Un appartamento con canone di 18.000 CZK e acconti di 5.500 CZK per lui costa di più di uno da
          20.000 CZK con acconti di 3.000 CZK. Per questo ha senso fissare acconti realistici, non alti
          «per sicurezza».
        </p>
      </Ramecek>

      <H2 id="vynos">Calcola il rendimento, non solo il canone</H2>
      <P>
        Il rendimento lordo è semplice: canone annuo diviso per il prezzo dell’immobile. Il rendimento
        netto è quello su cui si possono prendere decisioni.
      </P>
      <Ramecek druh="priklad">
        <p>
          Appartamento da 4.100.000 CZK, canone di 20.000 CZK al mese, cioè 240.000 CZK all’anno.
          <strong> Rendimento lordo 5,9%.</strong>
        </p>
        <p>
          Costi annui: fondo di riserva e amministrazione 24.000, assicurazione 4.000, imposta sugli
          immobili 1.500, riparazioni e manutenzione in media 15.000, un mese senza inquilino 20.000.
          Totale 64.500 CZK.
        </p>
        <p>
          Reddito netto 175.500 CZK, <strong>rendimento netto 4,3%</strong>, e questo ancora prima delle
          tasse.
        </p>
      </Ramecek>
      <P>
        Ammortamento, interessi e altre voci che riducono la base imponibile li calcoli nel
        <OdkazClanek slug="dane-z-pronajmu"> calcolo delle tasse sull’affitto</OdkazClanek>.
      </P>

      <H2 id="prazdno">Un mese di sfitto costa più di quanto pensi</H2>
      <P>
        Un appartamento vuoto non è solo un canone che manca. Sono anche pulizie, foto, annunci, visite e
        il tempo passato a scegliere, mentre le spese condominiali continuano a correre.
      </P>
      <Tabulka
        hlavicka={['Canone', 'Quanto costa un mese di sfitto', 'Quota del canone annuo']}
        radky={[
          ['15.000 CZK', '15.000 CZK + spese condominiali', 'oltre l’8%'],
          ['20.000 CZK', '20.000 CZK + spese condominiali', 'oltre l’8%'],
          ['28.000 CZK', '28.000 CZK + spese condominiali', 'oltre l’8%'],
        ]}
      />
      <P>
        L’otto per cento è più o meno quello che otterresti aumentando il canone di 1.600 CZK al mese in un
        appartamento da ventimila. In altre parole: se per colpa del prezzo più alto l’appartamento resta
        vuoto un mese in più, quell’anno l’intero aumento si azzera.
      </P>

      <H2 id="rozhodnuti">Quanto chiedere, allora</H2>
      <Seznam cislovany>
        <Polozka><strong>Trova cinque appartamenti comparabili</strong> e ordinali per importo totale mensile.</Polozka>
        <Polozka><strong>Colloca il tuo appartamento</strong> tra questi in base a stato, piano e collegamenti: con onestà, non in base a quanto ci hai speso.</Polozka>
        <Polozka><strong>Fissa il prezzo sulla mediana</strong> se vuoi affittare in fretta, o nel terzo superiore se hai tempo per aspettare.</Polozka>
        <Polozka><strong>Concediti due settimane.</strong> Se non arriva nemmeno una richiesta di visita, il prezzo è fuori mercato, e abbassarlo dopo due settimane costa meno che aspettare due mesi.</Polozka>
        <Polozka><strong>Inserisci nel contratto una <OdkazHeslo slug="inflacni-dolozka">clausola di indicizzazione all’inflazione</OdkazHeslo></strong>, così il prezzo segue il mercato senza trattative.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio mostra per ogni immobile un riepilogo annuale di entrate e costi, così il rendimento netto
          non devi ricostruirlo dagli estratti conto. Se ci registri anche le spese e i mesi di sfitto, dopo
          un anno hai una base su cui decidere meglio che a sensazione.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5 ottobre 2026" zdroje={META.zdroje} />
    </>
  )
}
