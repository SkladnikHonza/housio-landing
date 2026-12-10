import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'clenove-domacnosti',
  nadpis: 'Chi può abitare nell’appartamento in affitto in Repubblica Ceca: familiari, coinquilini e ospiti',
  perex: 'L’inquilino è entrato da solo e oggi nell’appartamento sono in cinque. Cosa dice la legge, quando puoi riservarti il consenso, dov’è il confine tra un ospite e un membro del nucleo familiare e cosa c’entra il rendiconto.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'pravo', nadpis: 'L’inquilino ha diritto di accogliere chiunque' },
    { id: 'souhlas', nadpis: 'Quando puoi riservarti il consenso' },
    { id: 'pocet', nadpis: 'Quante persone sono ancora adeguate' },
    { id: 'navsteva', nadpis: 'Ospite, coinquilino o subinquilino' },
    { id: 'zalohy', nadpis: 'Perché non è solo una formalità: acconti e usura' },
    { id: 'smlouva', nadpis: 'Cosa concordare nel contratto' },
  ],
  faq: [
    {
      otazka: 'L’inquilino può trasferirsi con la compagna senza chiedermelo?',
      odpoved: 'Sì. La legge dà all’inquilino il diritto di accogliere nel proprio nucleo familiare chiunque, e per una persona vicina non puoi riservarti il consenso. Deve però comunicarti senza indebito ritardo che il numero di persone nell’appartamento è aumentato: se non lo fa entro due mesi, si presume che abbia violato gravemente il suo obbligo.',
    },
    {
      otazka: 'Posso vietare nel contratto che nell’appartamento abiti qualcun altro?',
      odpoved: 'Vietarlo del tutto no. Puoi però riservarti nel contratto il consenso all’ingresso di un nuovo membro del nucleo familiare: non vale per le persone vicine e per i casi meritevoli di particolare considerazione. Il consenso all’ingresso di una persona che non sia vicina deve essere scritto.',
    },
    {
      otazka: 'Quante persone possono abitare nell’appartamento?',
      odpoved: 'La legge non indica un numero. Hai diritto di pretendere che il numero di persone sia adeguato alla grandezza dell’appartamento e che tutti possano viverci in condizioni normalmente confortevoli e igienicamente adeguate. Quattro adulti in un monolocale non soddisfano questa condizione, due adulti e due bambini in un 3+1 sì.',
    },
    {
      otazka: 'Il coinquilino è un subinquilino?',
      odpoved: 'Dipende se paga l’inquilino per abitarci. Se paga, si tratta di sublocazione di una parte dell’appartamento: l’inquilino può costituirla senza il tuo consenso, se lui stesso abita stabilmente nell’appartamento. Se non paga e ci abita soltanto, è un membro del nucleo familiare. Per te la differenza sta soprattutto in cosa puoi chiedere di documentare.',
    },
    {
      otazka: 'L’inquilino deve comunicarmi quando qualcuno se ne va?',
      odpoved: 'Sì, la diminuzione dei membri del nucleo familiare va comunicata senza indebito ritardo, come l’aumento. Nella pratica la si dimentica più spesso, ed è a favore dell’inquilino, perché gli acconti per acqua e rifiuti si calcolano in base alle persone.',
    },
    {
      otazka: 'Cosa succede se l’inquilino muore?',
      odpoved: 'La locazione passa al membro del nucleo familiare che viveva nell’appartamento al giorno della morte e non ha un proprio appartamento. Per i parenti stretti automaticamente, per gli altri solo con il tuo consenso. La locazione così trasferita termina al più tardi dopo due anni; questo non vale se la persona, al giorno del trasferimento, aveva almeno settant’anni.',
    },
  ],
  zdroje: ['§ 2272 e § 2273 del codice civile', '§ 2279 del codice civile', '§ 22, comma 1, del codice civile'],
}

export default function CleneDomacnosti() {
  return (
    <>
      <Perex>
        Hai affittato l’appartamento a una persona e dopo un anno ci abitano in cinque. È una violazione
        del contratto o è sfortuna tua? La risposta è entrambe le cose, a seconda di chi siano queste
        persone e se l’inquilino te ne abbia parlato.
      </Perex>

      <Shrnuti>
        <li>L’inquilino ha diritto di accogliere nel suo nucleo familiare chiunque, e di comunicartelo.</li>
        <li>Puoi riservarti il consenso, ma mai per le persone vicine.</li>
        <li>Puoi limitare il numero di persone a uno adeguato alla grandezza dell’appartamento, non a piacere.</li>
        <li>La mancata comunicazione entro due mesi è una grave violazione dell’obbligo.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="pravo">L’inquilino ha diritto di accogliere chiunque</H2>
      <P>
        Il <Zakon>§ 2272</Zakon> comincia con una frase che sorprende quasi ogni locatore: «Il conduttore
        ha diritto di accogliere nel proprio nucleo familiare chiunque.» L’appartamento non l’ha preso in
        affitto solo per sé, l’ha preso per abitarci, e con chi abita è affar suo.
      </P>
      <P>
        La legge però aggiunge un obbligo: l’aumento del numero di persone che vivono nell’appartamento
        l’inquilino deve comunicartelo <strong>senza indebito ritardo</strong>. Se non lo fa nemmeno entro
        due mesi dal cambiamento, si presume che abbia violato gravemente il suo obbligo, e questo è già un
        motivo di disdetta.
      </P>
      <Ramecek druh="pozor">
        <p>
          Nota cosa è una violazione e cosa no. Non è una violazione che qualcuno si sia trasferito lì. La
          violazione è che nessuno te lo abbia detto. Quando scrivi una diffida, quindi, non rimproverare
          all’inquilino la presenza della compagna: rimproveragli l’obbligo di comunicazione non adempiuto.
        </p>
      </Ramecek>

      <H2 id="souhlas">Quando puoi riservarti il consenso</H2>
      <P>
        Il secondo comma del § 2272 ti dà uno strumento: nel contratto puoi riservarti il consenso
        all’ingresso di un nuovo membro nel nucleo familiare dell’inquilino. Ha però due limiti fissi.
      </P>
      <Seznam>
        <Polozka>
          <strong>Non vale per una persona vicina (osoba blízká).</strong> Partner, genitore, fratello o
          sorella, figlio, nipote: per loro non puoi chiedere il consenso, nemmeno se fosse scritto nel
          contratto. La cerchia delle persone vicine la definisce il <Zakon>§ 22</Zakon>: parente in linea
          retta, fratello o sorella, coniuge o partner, e inoltre le persone che vivono stabilmente insieme.
        </Polozka>
        <Polozka>
          <strong>Non vale nei casi meritevoli di particolare considerazione.</strong> La legge non li
          elenca. Nella pratica si tratta di situazioni come l’accoglienza di una persona bisognosa di
          assistenza o l’accoglienza temporanea di qualcuno in difficoltà.
        </Polozka>
      </Seznam>
      <P>
        Per chiunque altro (un compagno di studi, un amico, un collega) il consenso puoi chiederlo. E deve
        avere <strong>forma scritta</strong>. Un consenso al telefono o tacito, per una persona che non sia
        vicina, non ha alcun valore giuridico.
      </P>

      <H2 id="pocet">Quante persone sono ancora adeguate</H2>
      <P>
        Il terzo comma è quello su cui si litiga. Hai diritto di pretendere che nell’appartamento viva
        solo un numero di persone <strong>adeguato alla grandezza dell’appartamento</strong>, che non
        impedisca a tutti di vivere in condizioni normalmente confortevoli e igienicamente adeguate.
      </P>
      <P>
        Nella legge non c’è e non ci sarà alcun numero: si valuta caso per caso. Cosa ne deriva in pratica:
      </P>
      <Tabulka
        hlavicka={['Situazione', 'Come andrà probabilmente']}
        radky={[
          ['2 adulti + 2 bambini in un 3+1', 'nessun problema'],
          ['4 adulti non parenti in un 2+1', 'controverso, dipende da superficie e disposizione'],
          ['3 adulti in un monolocale', 'probabilmente inadeguato'],
          ['Nel contratto «al massimo 1 persona» per un 3+1', 'nullo: il limite non è adeguato alla grandezza dell’appartamento'],
        ]}
      />
      <P>
        L’ultima riga è importante. Un patto che limita il numero di persone molto al di sotto della
        capacità dell’appartamento il tribunale non lo riconosce: aggira infatti il diritto dell’inquilino
        di accogliere nel nucleo familiare chiunque.
      </P>

      <H2 id="navsteva">Ospite, coinquilino o subinquilino</H2>
      <P>
        Tre situazioni diverse, tre regole diverse. Se le confondi, scriverai una diffida sbagliata.
      </P>
      <Tabulka
        hlavicka={['', 'Ospite', 'Membro del nucleo familiare', 'Subinquilino']}
        radky={[
          ['Per quanto tempo', 'da giorni a settimane', 'stabilmente', 'stabilmente'],
          ['Paga per abitarci', 'no', 'no', 'sì, all’inquilino'],
          ['Il tuo consenso', 'mai', 'puoi riservartelo (non per le persone vicine)', 'per una parte dell’appartamento no, per l’intero sì'],
          ['Comunicare il numero di persone', 'no', 'sì', 'sì'],
        ]}
      />
      <P>
        Il confine tra una lunga visita e un membro del nucleo familiare non è nella legge e nella pratica
        si valuta in base al fatto che quella persona lì <strong>abiti</strong>: ci tiene le sue cose, ci
        riceve la posta, ci dorme regolarmente. I dettagli sulla sublocazione li spiega
        un <OdkazClanek slug="podnajem">articolo dedicato alla sublocazione</OdkazClanek>.
      </P>

      <H2 id="zalohy">Perché non è solo una formalità: acconti e usura</H2>
      <P>
        L’obbligo di comunicazione non è burocrazia fine a sé stessa. Ci sono in gioco dei soldi.
      </P>
      <Seznam>
        <Polozka>
          <strong>Acqua, scarico e rifiuti si ripartiscono in base alle persone.</strong> Se nell’appartamento
          il numero di persone raddoppia senza che nessuno lo dica, gli acconti calcolati per una non bastano
          più e a fine anno ne esce un conguaglio a debito, più difficile da recuperare di un acconto più alto.
          La procedura la spiega <OdkazClanek slug="vyuctovani-sluzeb">l’articolo sul rendiconto dei servizi</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>L’usura cresce più che in proporzione.</strong> Ciò che con due persone è
          <OdkazHeslo slug="bezne-opotrebeni"> normale usura</OdkazHeslo>, con cinque spesso è già un danno
          che si può trattenere dal deposito cauzionale.
        </Polozka>
        <Polozka>
          <strong>In caso di guasto devi sapere con chi trattare.</strong> E per la revisione del gas devi
          entrare nell’appartamento: con qualcuno che non ha mai sentito parlare di te ci si accorda peggio.
        </Polozka>
      </Seznam>

      <H2 id="smlouva">Cosa concordare nel contratto</H2>
      <P>
        Ha senso una cosa sola: riservarti il consenso dove la legge lo consente, fissare un numero adeguato
        di persone e ricordare l’obbligo di comunicazione. Di più non si ottiene.
      </P>
      <Ramecek druh="vzor">
        <p>
          «L’appartamento è destinato ad abitazione di non più di tre persone. Il conduttore è tenuto a
          comunicare per iscritto al locatore, senza indebito ritardo, ogni variazione del numero di persone
          che vivono nell’appartamento, anche in diminuzione. Per l’ingresso nel nucleo familiare del conduttore
          di un nuovo membro che non sia persona vicina al conduttore è richiesto il previo consenso scritto
          del locatore.»
        </p>
      </Ramecek>
      <Ramecek druh="priklad">
        <p>
          L’inquilino abita da solo in un 2+kk. A maggio si trasferisce da lui la fidanzata, a luglio la
          sorella di lei. Della fidanzata l’inquilino ti ha scritto il giorno dopo: lì non c’è nulla da
          discutere, è una persona vicina ed è stata comunicata in tempo. Della sorella ha taciuto. Ad agosto
          lo scopri durante una revisione. La sorella non è una persona vicina all’inquilino, quindi, se nel
          contratto ti sei riservato il consenso, non avrebbe dovuto essere accolta, e la comunicazione non è
          arrivata affatto. La diffida riguarda entrambe le cose.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          In Housio registri per ogni appartamento i singoli inquilini e il numero di persone. Quando il
          numero cambia, hai traccia di da quando nell’appartamento abitano quante persone, ed è esattamente
          il dato che ti serve per il rendiconto dell’acqua e in una lite sugli acconti.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 ottobre 2026" zdroje={META.zdroje} />
    </>
  )
}
