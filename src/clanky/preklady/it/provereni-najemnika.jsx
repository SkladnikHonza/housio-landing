import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'provereni-najemnika',
  nadpis: 'Come verificare un inquilino in Repubblica Ceca prima della firma (e cosa non puoi fare)',
  perex: 'Cosa puoi controllare gratis, cosa puoi chiedere di documentare, perché non puoi fotocopiare la carta d’identità senza consenso e come si fa una verifica corretta che non allontani i candidati validi.',
  tema: 'smlouva',
  datum: '2026-10-05',
  upraveno: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'proc', nadpis: 'Perché farlo anche se la persona ti sembra a posto' },
    { id: 'zdarma', nadpis: 'Cosa controlli gratis in dieci minuti' },
    { id: 'doklady', nadpis: 'Cosa puoi chiedere di documentare' },
    { id: 'obcanka', nadpis: 'Carta d’identità: guardarla sì, copiarla senza consenso no' },
    { id: 'gdpr', nadpis: 'Cosa fare con i dati di chi non scegli' },
    { id: 'signaly', nadpis: 'Segnali d’allarme durante la visita' },
    { id: 'postup', nadpis: 'Una procedura che non scoraggia i candidati seri' },
  ],
  faq: [
    {
      otazka: 'Posso chiedere al candidato un’attestazione del reddito?',
      odpoved: 'Sì, documentare il reddito è una richiesta legittima: ti serve sapere se può permettersi il canone. Non puoi però imporla a chi ha già un contratto con te, e non devi conservare l’attestazione più a lungo del necessario.',
    },
    {
      otazka: 'Posso fotocopiare la carta d’identità?',
      odpoved: 'Solo con il consenso dimostrabile del titolare. La legge sulle carte d’identità vieta la copia senza consenso. Un’eccezione vale per esempio per gli intermediari immobiliari in base alle norme antiriciclaggio: il normale locatore non ce l’ha.',
    },
    {
      otazka: 'Dove scopro se il candidato ha pignoramenti in corso?',
      odpoved: 'Il registro delle insolvenze è pubblico e gratuito. Il registro centrale delle esecuzioni è a pagamento e una ricerca su una persona costa poche corone. Entrambi però ti mostrano solo ciò che è già nel sistema.',
    },
    {
      otazka: 'Posso rifiutare un candidato senza dare motivazioni?',
      odpoved: 'Puoi scegliere il tuo inquilino. Non puoi però rifiutare qualcuno per un motivo vietato dalla legge antidiscriminazione, cioè per razza, origine etnica, sesso, età, disabilità, religione o orientamento sessuale.',
    },
    {
      otazka: 'Conviene chiedere un garante?',
      odpoved: 'Con candidati giovani senza storico di reddito è spesso più sensato di un deposito cauzionale più alto, che la legge comunque limita al triplo del canone mensile. La dichiarazione di garanzia deve essere scritta e il garante deve sapere a cosa si impegna.',
    },
  ],
  zdroje: ['legge n. 328/1999 Racc., sulle carte d’identità', 'regolamento GDPR', 'legge n. 198/2009 Racc., legge antidiscriminazione'],
}

export default function ProvereniNajemnika() {
  return (
    <>
      <Perex>
        Il modo più economico per evitare un <OdkazClanek slug="neplatici-najemnik">inquilino
        che non paga</OdkazClanek> è non firmare il contratto con lui. E verificarlo non è un lavoro
        da detective: quasi tutto lo controlli gratis in dieci minuti. Bisogna solo sapere dov’è il
        confine oltre il quale da locatore prudente diventi qualcuno che viola la legge.
      </Perex>

      <Shrnuti>
        <li>Il registro delle insolvenze è pubblico e gratuito, quello delle esecuzioni costa poche corone.</li>
        <li>Puoi chiedere di documentare il reddito, ma non copiare la carta d’identità senza consenso.</li>
        <li>Cancella i dati dei candidati scartati appena l’appartamento è affittato.</li>
        <li>Scegliere puoi, discriminare no.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="proc">Perché farlo anche se la persona ti sembra a posto</H2>
      <P>
        Dal primo pagamento mancato allo sgombero passano mesi, anche con la nuova ingiunzione di sgombero. Per tutto quel tempo paghi il fondo di riparazione,
        le utenze e il mutuo, mentre nell’appartamento vive qualcuno che non ti manda nulla. Dieci minuti
        sui registri sono, al confronto, un’assicurazione a buon mercato.
      </P>
      <P>
        Poi c’è un secondo aspetto: la verifica tutela anche l’altra parte. Se il candidato sa in
        anticipo che con canone e utenze ci arriverebbe a malapena, si risparmia il trasloco e tu i mesi scoperti.
      </P>

      <H2 id="zdarma">Cosa controlli gratis in dieci minuti</H2>
      <Tabulka
        hlavicka={['Dove', 'Cosa scopri', 'Quanto costa']}
        radky={[
          ['Registro delle insolvenze (Insolvenční rejstřík, justice.cz)', 'Procedure di insolvenza in corso o concluse', 'gratis'],
          ['Registro centrale delle esecuzioni (Centrální evidence exekucí)', 'Esecuzioni in corso a carico della persona', 'poche corone a ricerca'],
          ['Catasto (Katastr nemovitostí)', 'Se il candidato possiede l’immobile che dichiara', 'gratis (consultazione)'],
          ['Registro delle imprese (Obchodní rejstřík)', 'Per un imprenditore: società, cariche e bilanci', 'gratis'],
          ['Motore di ricerca', 'Informazioni pubbliche che ha pubblicato lui stesso', 'gratis'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Un registro pulito non significa che vada tutto bene: mostra solo ciò che ha già fatto in
          tempo a entrare nel sistema. Un debito con il locatore dell’anno scorso non compare in nessun registro.
        </p>
      </Ramecek>

      <H2 id="doklady">Cosa puoi chiedere di documentare</H2>
      <Seznam>
        <Polozka><strong>Attestazione del reddito</strong> del datore di lavoro, o la dichiarazione dei redditi per un lavoratore autonomo. Richiesta legittima: ti serve sapere se può permettersi il canone.</Polozka>
        <Polozka><strong>Estratto conto</strong> con lo stipendio in entrata. Il candidato può oscurare tutto il resto; a te interessa solo l’entrata regolare.</Polozka>
        <Polozka><strong>Referenze del locatore precedente</strong>: un contatto e il consenso a chiedergli informazioni.</Polozka>
        <Polozka><strong>Un garante</strong> per i candidati senza storico di reddito, tipicamente studenti.</Polozka>
      </Seznam>
      <P>
        Una regola pratica per il rapporto tra reddito e canone: il costo mensile complessivo
        dell’abitazione, compresi gli
        <OdkazHeslo slug="zalohy-na-sluzby"> acconti per i servizi</OdkazHeslo>, non dovrebbe superare
        all’incirca un terzo, al massimo il quaranta per cento, del reddito netto del nucleo familiare.
        Non è una regola di legge, solo esperienza: oltre quella soglia basta un’ondata di spese
        impreviste e il canone passa in secondo piano.
      </P>

      <H2 id="obcanka">Carta d’identità: guardarla sì, copiarla senza consenso no</H2>
      <P>
        Per il contratto ti servono nome, data di nascita e indirizzo. Questi dati puoi trascriverli dal
        documento e verificare l’identità a vista. <strong>Fare una copia o una foto della carta
        d’identità (občanský průkaz) puoi invece solo con il consenso dimostrabile del titolare</strong>:
        altrimenti la legge sulle carte d’identità lo vieta.
      </P>
      <P>
        L’eccezione vale per i soggetti a cui si applicano le norme antiriciclaggio, per esempio gli
        intermediari immobiliari. Il locatore che affitta il proprio appartamento non rientra tra questi.
      </P>
      <Ramecek druh="pozor">
        <p>
          Un consenso «con una spunta in un’e-mail» non è un consenso dimostrabile. E anche se lo
          avessi, resta il fatto che puoi conservare la copia solo finché ti serve a qualcosa, cosa
          che dopo la firma del contratto di regola non è più vera.
        </p>
      </Ramecek>

      <H2 id="gdpr">Cosa fare con i dati di chi non scegli</H2>
      <P>
        Appena raccogli nomi, numeri di telefono, redditi e referenze, tratti dati personali e ne sei
        il titolare del trattamento. Per l’inquilino scelto hai una base giuridica nel contratto. Per i
        candidati scartati, invece, non hai alcun motivo di tenere ancora i loro documenti.
      </P>
      <Seznam>
        <Polozka>Una volta affittato l’appartamento, <strong>cancella</strong> curriculum, attestazioni del reddito e foto dei documenti dei candidati scartati.</Polozka>
        <Polozka>Tieni al massimo nome e contatto, e solo se il candidato ti ha detto che puoi ricontattarlo la prossima volta.</Polozka>
        <Polozka>Non condividere i dati dei candidati con nessun altro, nemmeno in un gruppo immobiliare sui social.</Polozka>
      </Seznam>
      <P>
        Ne parlo più in dettaglio nell’articolo <OdkazClanek slug="gdpr-pronajimatel">GDPR per i locatori</OdkazClanek>.
      </P>

      <H2 id="signaly">Segnali d’allarme durante la visita</H2>
      <Seznam>
        <Polozka><strong>La fretta.</strong> «Devo entrare domani e pago in contanti sei mesi in anticipo» è un classico che finisce male.</Polozka>
        <Polozka><strong>Il rifiuto di qualsiasi documento</strong> senza spiegazioni. Documentare il reddito non è un’offesa.</Polozka>
        <Polozka><strong>Incongruenze nel racconto</strong>: un lavoro nell’e-mail e un altro alla visita.</Polozka>
        <Polozka><strong>Risposte evasive su quante persone vivranno nell’appartamento.</strong> Il numero di persone incide sugli acconti e sull’usura.</Polozka>
        <Polozka><strong>Pressioni per un contratto senza verbale di consegna</strong> o per «le carte dopo».</Polozka>
      </Seznam>
      <P>
        Nessuno di questi, da solo, è un problema. Due o più insieme meritano già attenzione.
      </P>

      <H2 id="postup">Una procedura che non scoraggia i candidati seri</H2>
      <Seznam cislovany>
        <Polozka><strong>Scrivi nell’annuncio cosa chiederai.</strong> Chi ha un problema con questo non verrà, e farete risparmiare tempo a entrambi.</Polozka>
        <Polozka><strong>Alla visita fai domande pratiche</strong>: chi abiterà nell’appartamento, da quando, per quanto tempo, dove lavora.</Polozka>
        <Polozka><strong>Dopo la visita controlla i registri</strong> per il candidato con cui vuoi andare avanti. Non per tutti: non ne hai motivo.</Polozka>
        <Polozka><strong>Chiedi i documenti solo quando hai deciso.</strong> Non raccogliere carte da dieci persone.</Polozka>
        <Polozka><strong>Prepara il <OdkazClanek slug="predavaci-protokol">verbale di consegna</OdkazClanek></strong> e il contratto secondo la <OdkazClanek slug="najemni-smlouva">checklist</OdkazClanek>.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Scegliere l’inquilino puoi farlo liberamente. Non puoi però rifiutare qualcuno per razza,
          origine etnica, sesso, età, disabilità, religione o orientamento sessuale: lo vieta la
          legge antidiscriminazione.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Appena l’inquilino firma, in Housio hai in un unico posto il suo contatto, il contratto, il
          deposito cauzionale e il prospetto dei pagamenti, e dal primo mese vedi se paga puntuale.
          È proprio questo controllo regolare, non la verifica prima della firma, a scoprire per primo un problema.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 dicembre 2026" zdroje={META.zdroje} />
    </>
  )
}
