import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'co-nelze-uctovat-najemnikovi',
  nadpis: 'Cosa non addebitare all’inquilino in Repubblica Ceca: fondo riparazioni e altri costi',
  perex: 'Il fondo riparazioni, il compenso dell’amministratore, l’assicurazione del palazzo e l’imposta sugli immobili non sono servizi e non vanno negli acconti dell’inquilino. Perché è così, come dividere la richiesta di pagamento del condominio, come far rientrare legalmente questi costi nel canone e cosa rischi se sbagli.',
  tema: 'najemne',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'sluzby', nadpis: 'Cosa sono i servizi e cosa i costi del proprietario' },
    { id: 'zakaz', nadpis: 'Perché non si può «aggiungere agli acconti»' },
    { id: 'predpis', nadpis: 'Come dividere la richiesta di pagamento del condominio' },
    { id: 'soud', nadpis: 'Cosa ha detto la Corte suprema sul fondo riparazioni' },
    { id: 'najemne', nadpis: 'Come farlo rientrare legalmente nel canone' },
    { id: 'hrozi', nadpis: 'Cosa rischi se lo addebiti come servizio' },
  ],
  faq: [
    {
      otazka: 'Il locatore può chiedere all’inquilino il fondo riparazioni?',
      odpoved: 'Come acconto per i servizi no. Il fondo riparazioni è un contributo del proprietario alla gestione del palazzo, non un servizio legato all’uso dell’appartamento. Il locatore può però tenere conto di questo suo costo nell’importo del canone che concorda con l’inquilino.',
    },
    {
      otazka: 'L’assicurazione del palazzo rientra nel rendiconto dei servizi?',
      odpoved: 'No. L’assicurazione del palazzo fa parte della gestione del palazzo, che paga il proprietario. La legge sui servizi non la annovera tra i servizi e non va nel rendiconto all’inquilino. Il locatore può solo farla rientrare nel canone.',
    },
    {
      otazka: 'Posso aumentare il canone all’inquilino se il condominio alza il fondo riparazioni?',
      odpoved: 'Unilateralmente solo secondo le regole sull’aumento del canone. O in base a una clausola di indicizzazione o di altro tipo nel contratto, oppure con una proposta ai sensi del § 2249 del codice civile, al massimo del 20 % in tre anni e fino al canone comparabile. Altrimenti serve un accordo.',
    },
    {
      otazka: 'L’inquilino può chiedere indietro il fondo riparazioni pagato negli acconti?',
      odpoved: 'Può provarci chiedendo la restituzione dell’arricchimento senza causa. Il termine generale di prescrizione è di tre anni da quando ne è venuto a conoscenza, al massimo dieci anni. Il giudice però esamina cosa le parti hanno davvero concordato, non solo come hanno chiamato il pagamento.',
    },
    {
      otazka: 'Chi paga le revisioni nel palazzo, l’inquilino o il locatore?',
      odpoved: 'La legge sui servizi dice espressamente che le revisioni degli impianti e delle parti del palazzo non sono un costo dei servizi. Quindi non le metti negli acconti per i servizi. Le revisioni sono un costo del proprietario e possono rientrare nella locazione solo tramite l’importo del canone.',
    },
  ],
  zdroje: [
    '§ 2247, § 2249, § 2251 e § 2257 del codice civile (legge n. 89/2012 Racc.)',
    '§ 2 e § 3 della legge n. 67/2013 Racc., sui servizi connessi all’uso degli appartamenti',
    '§ 10 del regolamento governativo n. 366/2013 Racc., sulla gestione del palazzo e del terreno',
    'sentenza della Corte suprema del 6 novembre 2025, n. di ruolo 26 Cdo 331/2025',
    '§ 629, § 638 e § 2991 del codice civile',
  ],
}

export default function CoNelzeUctovatNajemnikovi() {
  return (
    <>
      <Perex>
        Ogni mese il condominio ti manda una richiesta di pagamento da qualche migliaio di corone e viene
        voglia di girarla tutta all’inquilino come «servizi». Ma una parte di quei soldi sono costi che
        spettano al proprietario e negli acconti dell’inquilino non ci vanno. Non vuol dire che devi
        pagarli di tasca tua. Basta metterli nella casella giusta.
      </Perex>

      <Shrnuti>
        <li>L’inquilino paga solo due cose: il canone e gli acconti per i servizi. Nient’altro puoi chiedergli.</li>
        <li>Il fondo riparazioni, il compenso dell’amministratore, l’assicurazione del palazzo, l’imposta sugli immobili e le revisioni non sono servizi.</li>
        <li>Questi costi puoi includerli legalmente nell’importo del canone. Meglio subito alla firma del contratto.</li>
        <li>Nel 2025 la Corte suprema ha confermato che il fondo riparazioni non è un servizio, ma può far parte del canone (di sublocazione) concordato.</li>
        <li>Se lo addebiti come servizio, rischi una causa per la restituzione e un rendiconto sbagliato.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="sluzby">Cosa sono i servizi e cosa i costi del proprietario</H2>
      <P>
        I servizi connessi all’uso dell’appartamento li elenca il <Zakon>§ 3 della legge n. 67/2013 Racc.</Zakon> Sono
        soprattutto:
      </P>
      <Seznam>
        <Polozka>la fornitura di calore e la produzione centralizzata di acqua calda,</Polozka>
        <Polozka>la fornitura di acqua e lo scarico delle acque reflue,</Polozka>
        <Polozka>il funzionamento dell’ascensore,</Polozka>
        <Polozka>l’illuminazione e la pulizia delle parti comuni del palazzo,</Polozka>
        <Polozka>lo smaltimento delle acque reflue e la pulizia delle fosse settiche,</Polozka>
        <Polozka>la ricezione del segnale radio e televisivo,</Polozka>
        <Polozka>il funzionamento e la pulizia dei camini,</Polozka>
        <Polozka>la raccolta dei rifiuti urbani.</Polozka>
      </Seznam>
      <P>
        L’elenco è esemplificativo, quindi potete concordare anche altri servizi. Deve però trattarsi
        davvero di un servizio che l’inquilino consuma, non di un costo legato alla proprietà del palazzo.
        La legge lo dice espressamente al <Zakon>§ 2 lettera d)</Zakon>: non sono costi dei
        servizi <strong>le revisioni degli impianti e delle parti del palazzo, gli ammortamenti del
        palazzo e altre voci simili</strong>.
      </P>
      <Tabulka
        hlavicka={['Servizio, può andare negli acconti', 'Costo del proprietario, non va negli acconti']}
        radky={[
          ['Riscaldamento e acqua calda', 'Contributo al fondo riparazioni (per la gestione del palazzo)'],
          ['Acqua fredda e scarico', 'Compenso dell’amministratore, compensi del comitato del condominio'],
          ['Ascensore (funzionamento)', 'Assicurazione del palazzo'],
          ['Pulizia e illuminazione delle parti comuni', 'Imposta sugli immobili'],
          ['Raccolta rifiuti', 'Revisioni, ammortamenti, riparazioni del palazzo'],
          ['Antenna comune, camino', 'Costi di redazione e consegna del rendiconto'],
        ]}
      />
      <P>
        Anche l’ultima voce a destra viene dalla legge: ai sensi del <Zakon>§ 7 comma 4 della legge n. 67/2013 Racc.</Zakon> i
        costi di redazione e consegna del rendiconto non possono essere inclusi nei costi dei servizi. Se
        paghi una ditta per il rendiconto, è un costo tuo.
      </P>

      <H2 id="zakaz">Perché non si può «aggiungere agli acconti»</H2>
      <P>
        La norma decisiva è il <Zakon>§ 2251 del codice civile</Zakon>. L’inquilino paga il canone e,
        insieme, gli acconti o i costi dei servizi che fornisci tu. E il comma 2 aggiunge che
        <strong> il locatore non può chiedere all’inquilino altre prestazioni</strong>, né sotto forma di
        versamento né in altro modo.
      </P>
      <P>
        L’inquilino può quindi pagarti solo due categorie di soldi:
      </P>
      <Seznam>
        <Polozka>
          <strong><OdkazHeslo slug="najemne">Il canone</OdkazHeslo></strong> (nájemné), il cui importo
          concordate. Sono soldi tuoi, non li rendiconti e ci paghi le tasse.
        </Polozka>
        <Polozka>
          <strong><OdkazHeslo slug="zalohy-na-sluzby">Gli acconti per i servizi</OdkazHeslo></strong> (zálohy
          na služby), che una volta all’anno rendiconti in base ai costi effettivi. L’eccedenza la
          restituisci, il conguaglio lo incassi.
        </Polozka>
      </Seznam>
      <P>
        Il fondo riparazioni, la gestione del palazzo e l’assicurazione non sono consumi dell’inquilino,
        ma cura di un bene che possiedi tu. Ci rientra anche il tuo obbligo, ai sensi del <Zakon>§ 2257 c.c.</Zakon>,
        di mantenere l’appartamento e il palazzo in condizioni idonee all’uso. L’inquilino paga solo la
        manutenzione ordinaria e le <OdkazClanek slug="drobne-opravy">piccole riparazioni</OdkazClanek>.
      </P>
      <P>
        L’imposta sugli immobili per legge la paga il proprietario. Riaddebitarla all’inquilino come
        pagamento a parte non si può, per lo stesso motivo del fondo riparazioni.
      </P>

      <H2 id="predpis">Come dividere la richiesta di pagamento del condominio</H2>
      <P>
        La richiesta di pagamento degli acconti (předpis záloh) del condominio o dell’amministratore di
        solito contiene entrambe le cose insieme. Una parte sono contributi per
        la <OdkazHeslo slug="svj">gestione del palazzo</OdkazHeslo> ai sensi del <Zakon>§ 1180 c.c.</Zakon>, una
        parte acconti per i servizi. Il <Zakon>regolamento governativo n. 366/2013 Racc.</Zakon> annovera
        espressamente l’assicurazione del palazzo tra i contratti conclusi nell’ambito della gestione
        del palazzo.
      </P>
      <Ramecek druh="priklad">
        <p>
          <strong>Richiesta mensile del condominio: 4.200 CZK.</strong>
        </p>
        <p>
          <strong>Costi del proprietario:</strong> fondo riparazioni 1.800 + compenso dell’amministratore
          e del comitato 250 + assicurazione del palazzo 150 = <strong>2.200 CZK</strong>. Restano a
          carico tuo, 26.400 CZK all’anno.
        </p>
        <p>
          <strong>Servizi:</strong> riscaldamento 1.200 + acqua 500 + ascensore 100 + pulizia 120 +
          illuminazione e antenna 80 = <strong>2.000 CZK</strong>. Questi sono gli acconti che chiedi
          all’inquilino e che una volta all’anno gli rendiconti.
        </p>
        <p>
          Se l’inquilino paga 15.000 CZK di canone e 2.000 CZK di acconti, i conti tornano. Il fondo
          riparazioni e la gestione sono compresi nel canone come li hai calcolati tu. L’inquilino ha nel
          contratto scritto chiaramente cosa paga.
        </p>
      </Ramecek>
      <P>
        Se il condominio cambia gli acconti per i servizi, puoi cambiare gli acconti all’inquilino. Ai
        sensi del <Zakon>§ 4 comma 4 della legge n. 67/2013 Racc.</Zakon> lo puoi fare in misura
        corrispondente alla variazione del prezzo del servizio o per altri motivi legittimi, e non prima
        del mese successivo alla consegna di una comunicazione scritta e debitamente motivata. All’aumento
        del fondo riparazioni questa regola non si applica, perché non è un servizio. Come preparare il
        rendiconto lo spiega l’articolo sul <OdkazClanek slug="vyuctovani-sluzeb">rendiconto dei servizi</OdkazClanek>.
      </P>

      <H2 id="soud">Cosa ha detto la Corte suprema sul fondo riparazioni</H2>
      <P>
        La Corte suprema (Nejvyšší soud) si è occupata del tema nella sentenza del 6 novembre 2025,
        n. di ruolo <strong>26 Cdo 331/2025</strong>. Riguardava la sublocazione di un appartamento
        cooperativo. I subconduttori pagavano, oltre al canone di sublocazione, anche acconti in cui erano
        nascosti il fondo riparazioni e i pagamenti alla cooperativa per la gestione del palazzo. In
        seguito ne hanno chiesto la restituzione in giudizio e i tribunali di primo e secondo grado gli
        hanno dato ragione, sostenendo che non si trattava di servizi.
      </P>
      <P>
        La Corte suprema ha annullato quelle sentenze e rinviato la causa per un nuovo esame. Dalla
        motivazione:
      </P>
      <Seznam>
        <Polozka>
          I pagamenti al fondo riparazioni e per la gestione del palazzo <strong>non sono servizi</strong> ai
          sensi della legge n. 67/2013 Racc., anche se l’elenco dei servizi è esemplificativo.
        </Polozka>
        <Polozka>
          Se le parti lo concordano, possono essere <strong>parte del canone di sublocazione</strong>, non
          pagamenti per servizi.
        </Polozka>
        <Polozka>
          Una denominazione sbagliata nel contratto non rende di per sé nullo l’accordo. Conta la volontà
          effettiva delle parti, cioè se i subconduttori sapevano di pagare il fondo riparazioni.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          La sentenza riguarda la sublocazione di un appartamento cooperativo, dove le parti hanno più
          libertà contrattuale. Nella normale locazione di un appartamento dal proprietario vale in più il
          divieto di altri pagamenti del § 2251 c.c. Dalla sentenza quindi non trarre la conclusione che «se
          lo si chiama male, non succede niente». Trai invece che il fondo riparazioni non rientra nei
          servizi e che la strada sicura è averlo espressamente nel canone.
        </p>
      </Ramecek>

      <H2 id="najemne">Come farlo rientrare legalmente nel canone</H2>
      <H3>In un nuovo contratto</H3>
      <P>
        In un nuovo contratto l’importo del canone è oggetto di accordo. Calcola i costi annui del
        proprietario, cioè fondo riparazioni, amministrazione, assicurazione, imposta sugli immobili e
        riserva per le riparazioni, e falli rientrare nella cifra che chiedi. Come arrivare a un numero
        ragionevole lo spiega l’articolo sull’<OdkazClanek slug="vyse-najemneho">importo del canone</OdkazClanek> e
        il rendimento lo verifichi nel <OdkazKalkulacka slug="vynos-z-pronajmu">calcolatore del rendimento della locazione</OdkazKalkulacka>.
      </P>
      <Ramecek druh="vzor">
        <p>
          «Il canone ammonta a 15.000 CZK al mese. Il canone comprende anche i costi del locatore per la
          gestione del palazzo, in particolare il contributo al fondo riparazioni, il compenso
          dell’amministratore e l’assicurazione del palazzo. Oltre al canone il conduttore paga acconti
          mensili per i servizi pari a 2.000 CZK, che il locatore rendiconta ai sensi della legge
          n. 67/2013 Racc.»
        </p>
      </Ramecek>
      <P>
        Non sei obbligato a scomporre il canone nel contratto. Se lo fai, l’inquilino sa chiaramente per
        cosa paga ed eviti discussioni in seguito. Il fondo riparazioni però non metterlo mai nella
        tabella degli acconti per i servizi.
      </P>
      <H3>Durante la locazione</H3>
      <P>
        Se il condominio alza il fondo riparazioni mentre il contratto è in corso, non puoi
        semplicemente aggiungere la differenza agli acconti. Restano le vie per aumentare il canone:
      </P>
      <Seznam>
        <Polozka>
          <strong>Clausola nel contratto.</strong> Ai sensi del <Zakon>§ 2248 c.c.</Zakon> potete
          concordare un aumento annuo del canone, tipicamente in base all’inflazione. Per questo conviene
          averla.
        </Polozka>
        <Polozka>
          <strong>Proposta ai sensi del § 2249 c.c.</strong> Se l’aumento non è né concordato né escluso,
          puoi proporre per iscritto un aumento fino al canone comparabile della zona, ma al massimo del
          20 % in tre anni e non prima di 12 mesi dall’ultimo aumento.
        </Polozka>
        <Polozka>
          <strong>Dopo lavori edilizi ai sensi del § 2250 c.c.</strong> Se i lavori migliorano in modo
          duraturo l’appartamento o il palazzo o fanno risparmiare energia, potete accordarvi su un aumento
          al massimo del 10 % all’anno delle spese sostenute in modo opportuno.
        </Polozka>
        <Polozka>
          <strong>Accordo.</strong> Spiega all’inquilino cosa è cambiato e firmate
          <OdkazClanek slug="dodatek-ke-smlouve"> un’integrazione</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        La procedura dettagliata, termini compresi, la trovi nell’articolo
        sull’<OdkazClanek slug="zvyseni-najmu">aumento del canone</OdkazClanek>.
      </P>

      <H2 id="hrozi">Cosa rischi se lo addebiti come servizio</H2>
      <Seznam>
        <Polozka>
          <strong>Diritto alla restituzione.</strong> Ciò che l’inquilino ha pagato senza titolo giuridico
          può chiederlo indietro come arricchimento senza causa ai sensi del <Zakon>§ 2991 c.c.</Zakon> Il
          termine di prescrizione è di tre anni da quando ne è venuto o doveva venirne a conoscenza, ma al
          massimo dieci anni dall’arricchimento. In caso di arricchimento doloso fino a quindici anni
          (<Zakon>§ 629 e § 638 c.c.</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Rendiconto sbagliato.</strong> Il rendiconto dei servizi deve riportare i costi effettivi
          per singolo servizio. Il fondo riparazioni non c’entra e l’inquilino può contestare il rendiconto ai sensi del § 8 della legge n. 67/2013 Racc.
        </Polozka>
        <Polozka>
          <strong>Confusione con le tasse.</strong> I soldi per il fondo riparazioni sono un tuo reddito da
          locazione e il fondo riparazioni che paghi al condominio è una tua spesa. Se li hai tra gli
          acconti, nella dichiarazione è facile confondersi. Come si deduce il fondo riparazioni lo spiega
          l’articolo sulle <OdkazClanek slug="vydaje-z-pronajmu">spese effettive della locazione</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Se finora hai addebitato il fondo riparazioni negli acconti, correggi dal prossimo periodo di
        rendicontazione. Accordati con l’inquilino su un’integrazione in cui l’importo totale non cambia,
        solo il fondo riparazioni passa dagli acconti al canone. L’inquilino non paga nulla in più e tu
        hai il contratto in ordine.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio ogni pagamento mensile ha una richiesta con canone e acconti separati. Il rendiconto
          annuo dei servizi tiene poi conto solo degli acconti ed esce come documento per l’inquilino,
          compreso il nuovo acconto consigliato per l’anno successivo.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 dicembre 2026" zdroje={META.zdroje} />
    </>
  )
}
