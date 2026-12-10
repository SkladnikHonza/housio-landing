import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'kratkodoby-pronajem',
  nadpis: 'Affitti brevi e Airbnb in Repubblica Ceca: tutti gli obblighi da rispettare',
  perex: 'Perché l’affitto breve si tassa in modo diverso dalla locazione classica, cosa significa l’imposta di soggiorno, quando diventi soggetto identificato ai fini IVA e quali registri devi tenere.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 10,
  sekce: [
    { id: 'rozdil', nadpis: 'Locazione o servizio ricettivo' },
    { id: 'zivnost', nadpis: 'Licenza commerciale' },
    { id: 'dane', nadpis: 'Imposte e contributi' },
    { id: 'dph', nadpis: 'IVA e soggetto identificato' },
    { id: 'poplatek', nadpis: 'Imposta di soggiorno' },
    { id: 'evidence', nadpis: 'Registro degli ospiti e stranieri' },
    { id: 'dum', nadpis: 'Condominio e vicini' },
    { id: 'vyplati', nadpis: 'Conviene rispetto alla locazione a lungo termine?' },
  ],
  faq: [
    {
      otazka: 'Posso tassare i redditi da Airbnb secondo il § 9 come locazione?',
      odpoved: 'Di regola no. Non appena insieme all’alloggio fornisci servizi come pulizie, cambio della biancheria o consegna delle chiavi agli ospiti, si tratta di un servizio ricettivo secondo il § 7, cioè di un reddito da attività autonoma con tutto ciò che ne consegue.',
    },
    {
      otazka: 'A quanto ammonta l’imposta di soggiorno?',
      odpoved: 'Il tetto massimo della tariffa è di 50 CZK per persona e per ogni giorno di soggiorno iniziato, escluso il giorno di arrivo. La tariffa concreta la stabilisce il comune con un’ordinanza, quindi può essere diversa in ogni città, e l’imposta non è un tuo reddito: la riscuoti e la versi soltanto.',
    },
    {
      otazka: 'Devo essere soggetto passivo IVA?',
      odpoved: 'Diventi soggetto passivo IVA solo dopo aver superato la soglia di fatturato. Soggetto identificato però lo diventi praticamente subito, appena ricevi un servizio dall’estero, per esempio la commissione di Airbnb o Booking.com. A quel punto presenti la dichiarazione IVA sui servizi ricevuti, senza essere soggetto passivo.',
    },
    {
      otazka: 'Devo comunicare gli ospiti alla polizia per gli stranieri?',
      odpoved: 'Chi offre alloggio tiene il registro degli ospiti e comunica gli stranieri alla polizia per gli stranieri entro il termine stabilito. Le piattaforme non lo fanno al posto tuo.',
    },
    {
      otazka: 'Il condominio può vietarmi l’affitto breve?',
      odpoved: 'Di per sé non può vietarlo, ma può adottare regole per l’uso delle parti comuni e chiedere il rimborso dei maggiori costi. Le liti sugli affitti brevi nei condomini sono frequenti: dai un’occhiata allo statuto prima di iniziare.',
    },
  ],
  zdroje: ['§ 7 della legge sulle imposte sul reddito', 'legge n. 565/1990 Racc., sui tributi locali', 'legge n. 326/1999 Racc., sul soggiorno degli stranieri'],
}

export default function KratkodobyPronajem() {
  return (
    <>
      <Perex>
        L’affitto breve (krátkodobý pronájem) sembra una locazione, ma dal punto di vista giuridico e
        fiscale è un’altra cosa: un servizio ricettivo (ubytovací služba). La differenza si vede nel
        registro delle imprese, nella dichiarazione dei redditi, nell’IVA e in ciò che devi comunicare al
        comune e alla polizia.
      </Perex>

      <Shrnuti>
        <li>L’alloggio a breve termine si tassa secondo il § 7 come attività autonoma, non secondo il § 9 come locazione.</li>
        <li>Si pagano i contributi previdenziali e sanitari, a differenza della locazione classica.</li>
        <li>L’imposta di soggiorno la riscuoti dagli ospiti e la versi al comune: la tariffa massima è di 50 CZK per persona a notte.</li>
        <li>La commissione di una piattaforma estera ti rende soggetto identificato ai fini IVA.</li>
        <li>Tieni il registro degli ospiti e comunichi gli stranieri alla polizia per gli stranieri.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="rozdil">Locazione o servizio ricettivo</H2>
      <P>
        Decidono lo scopo e ciò che offri oltre all’alloggio. La locazione serve a soddisfare un bisogno
        abitativo: la persona ci vive. Il servizio ricettivo è un alloggio temporaneo con servizi.
      </P>
      <Tabulka
        hlavicka={['', 'Locazione di appartamento', 'Servizio ricettivo']}
        radky={[
          ['Scopo', 'abitazione', 'alloggio temporaneo'],
          ['Durata', 'mesi e anni', 'giorni e settimane'],
          ['Servizi', 'solo utenze e gestione dell’edificio', 'pulizie, biancheria, consegna delle chiavi, reception'],
          ['Si tassa secondo', '§ 9', '§ 7'],
          ['Contributi', 'non si pagano', 'previdenziali e sanitari'],
          ['Licenza commerciale', 'non serve', 'serve'],
        ]}
      />

      <H2 id="zivnost">Licenza commerciale</H2>
      <P>
        Per i servizi ricettivi ti serve una licenza commerciale (živnostenské oprávnění). Si notifica
        all’ufficio delle licenze commerciali (živnostenský úřad) ed è un’attività libera, quindi non ti
        serve una qualifica professionale, ma devi averla prima di iniziare a ospitare.
      </P>

      <H2 id="dane">Imposte e contributi</H2>
      <P>
        Il reddito da servizio ricettivo è reddito da attività autonoma secondo il <Zakon>§ 7</Zakon>.
        Questo significa:
      </P>
      <Seznam>
        <Polozka>imposta sul reddito calcolata sull’utile, con la possibilità di spese forfettarie secondo il tipo di attività,</Polozka>
        <Polozka><strong>contributi previdenziali e sanitari</strong>, che nella locazione secondo il § 9 non si pagano,</Polozka>
        <Polozka>i prospetti per l’amministrazione della previdenza sociale e per la cassa sanitaria,</Polozka>
        <Polozka>in alcuni casi anche la possibilità dell’imposta forfettaria, se soddisfi le condizioni.</Polozka>
      </Seznam>
      <P>
        Sono proprio i contributi a ridurre il vantaggio dell’affitto breve rispetto alla locazione a lungo
        termine più di quanto ci si aspetti. Il confronto dei regimi fiscali per la locazione classica lo
        analizzo nell’articolo <OdkazClanek slug="dane-z-pronajmu">sulle tasse sull’affitto</OdkazClanek>.
      </P>

      <H2 id="dph">IVA e soggetto identificato</H2>
      <P>
        Diventi soggetto passivo IVA (plátce DPH) solo dopo aver superato la soglia di fatturato. Molto
        prima però diventi un
        <strong> soggetto identificato (identifikovaná osoba)</strong>: basta ricevere un servizio da un
        soggetto passivo con sede in un altro Stato. La commissione di Airbnb o Booking.com è esattamente
        un servizio di questo tipo.
      </P>
      <Ramecek druh="pozor">
        <p>
          Il soggetto identificato non è un soggetto passivo: sui propri alloggi non versa l’IVA e non ha
          diritto alla detrazione. Deve però registrarsi e dichiarare e versare l’imposta sui servizi
          ricevuti dall’estero. È la cosa di cui ci si dimentica più spesso, e viene accertata a posteriori.
        </p>
      </Ramecek>
      <P>
        Le piattaforme inoltre, secondo le regole europee, comunicano all’amministrazione fiscale i dati di
        chi offre alloggio. Metti in conto che il reddito dalla piattaforma è visibile.
      </P>

      <H2 id="poplatek">Imposta di soggiorno</H2>
      <P>
        L’imposta di soggiorno (poplatek z pobytu) la paga l’ospite, tu la riscuoti e la versi al comune.
        Il tetto massimo della tariffa è di
        <strong> 50 CZK per persona e per ogni giorno di soggiorno iniziato</strong>, escluso il giorno di
        arrivo; l’importo concreto lo stabilisce il comune con un’ordinanza e può essere più basso.
      </P>
      <Seznam>
        <Polozka>tieni il registro previsto dall’ordinanza comunale,</Polozka>
        <Polozka>versi l’imposta entro i termini stabiliti dall’ordinanza,</Polozka>
        <Polozka>l’imposta <strong>non è un tuo reddito</strong>: non va nella dichiarazione dei redditi.</Polozka>
      </Seznam>
      <P>
        Alcune categorie di ospiti sono esenti dall’imposta. Verificalo nell’ordinanza del tuo comune:
        tariffe ed esenzioni cambiano da città a città.
      </P>

      <H2 id="evidence">Registro degli ospiti e stranieri</H2>
      <Seznam>
        <Polozka><strong>Registro degli ospiti (domovní kniha)</strong>: nome, data di nascita, documento, durata del soggiorno, indirizzo.</Polozka>
        <Polozka><strong>Comunicazione degli stranieri</strong> alla polizia per gli stranieri entro il termine stabilito dall’arrivo.</Polozka>
        <Polozka><strong>Conservazione dei registri</strong> per il periodo previsto dalle norme.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          La piattaforma non comunica nulla al posto tuo. I controlli sugli affitti brevi si concentrano
          proprio sul registro degli ospiti e sull’imposta di soggiorno, perché è facile verificarli
          confrontandoli con il calendario pubblico delle prenotazioni.
        </p>
      </Ramecek>

      <H2 id="dum">Condominio e vicini</H2>
      <P>
        L’affitto breve pesa sulle parti comuni dell’edificio più della normale abitazione. Il condominio
        (společenství vlastníků) di per sé non può vietartelo, ma può adottare regole per l’uso delle parti
        comuni e chiedere il rimborso dei maggiori costi, e i vicini possono difendersi dai disturbi che
        superano la misura ragionevole per le circostanze.
      </P>
      <P>
        Consiglio pratico: leggi lo statuto e il regolamento condominiale prima di comprare una serratura
        a codice.
      </P>

      <H2 id="vyplati">Conviene rispetto alla locazione a lungo termine?</H2>
      <Ramecek druh="priklad">
        <p>
          Appartamento nel centro di un capoluogo regionale. <strong>A lungo termine</strong> 20.000 CZK al
          mese, cioè 240.000 CZK all’anno, con un minimo di lavoro e senza contributi.
        </p>
        <p>
          <strong>A breve termine</strong>, con un’occupazione del 60% e 1.800 CZK a notte, si arriva a
          circa 394.000 CZK lordi. Togli la commissione della piattaforma, le pulizie tra un ospite e
          l’altro, la biancheria, i materiali di consumo, l’usura maggiore, i contributi e il tuo tempo, e
          la differenza di solito si riduce a qualche decina di migliaia, non al doppio.
        </p>
      </Ramecek>
      <P>
        L’affitto breve ha senso in una zona attraente, dove l’occupazione è davvero alta, e per chi lo
        considera un’attività a tempo pieno. Come modo per «guadagnare un po’ di più» con un appartamento,
        di solito non conviene.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio permette di impostare un immobile in modalità affitto breve e di registrare i singoli
          soggiorni: arrivo, partenza, numero di ospiti, prezzo a notte, pulizie e tassa locale. Da qui
          vedi incassi e occupazione e li scarichi con un unico export quando serve documentare i numeri.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 ottobre 2026" zdroje={META.zdroje} />
    </>
  )
}
