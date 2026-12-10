import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'podnajem',
  nadpis: 'Sublocazione in Repubblica Ceca: cos’è e quando serve il consenso del locatore',
  perex: 'Quando l’inquilino può sublocare l’appartamento senza il tuo permesso, quando no, cosa rischi con una sublocazione senza consenso e come regolarla nel contratto.',
  tema: 'kdo-bydli',
  datum: '2026-10-05',
  minut: 7,
  sekce: [
    { id: 'rozdil', nadpis: 'Locazione e sublocazione non sono la stessa cosa' },
    { id: 'souhlas', nadpis: 'Quando serve il tuo consenso' },
    { id: 'bez-souhlasu', nadpis: 'Cosa fare se l’inquilino ha sublocato senza permesso' },
    { id: 'rizika', nadpis: 'Cosa cambia nella pratica con la sublocazione' },
    { id: 'smlouva', nadpis: 'Cosa scrivere nel contratto di locazione' },
  ],
  faq: [
    {
      otazka: 'L’inquilino può sublocare una parte dell’appartamento senza il mio consenso?',
      odpoved: 'Sì, se nell’appartamento abita stabilmente lui stesso. La legge glielo consente: basta che ti comunichi l’aumento del numero di persone nell’appartamento. L’intero appartamento, o un appartamento in cui lui non abita, non può sublocarlo senza consenso scritto.',
    },
    {
      otazka: 'Posso vietare del tutto la sublocazione nel contratto?',
      odpoved: 'Il diritto di sublocare una parte dell’appartamento in cui l’inquilino abita glielo dà la legge e non si può escludere per contratto. Puoi però concordare un numero massimo ragionevole di persone nell’appartamento e l’obbligo di comunicare le variazioni.',
    },
    {
      otazka: 'Ho un rapporto diretto con il subconduttore?',
      odpoved: 'No. Il contratto ce l’hai con l’inquilino, il subconduttore è la sua controparte. Il canone te lo paga l’inquilino e dei danni nell’appartamento risponde sempre lui, anche se li ha causati il subconduttore.',
    },
    {
      otazka: 'Cosa succede alla sublocazione quando finisce la locazione?',
      odpoved: 'Finisce automaticamente insieme a essa. La sublocazione deriva dalla locazione e non può sopravviverle. Il subconduttore a quel punto occupa l’appartamento senza titolo giuridico.',
    },
    {
      otazka: 'L’alloggio a breve termine tramite piattaforma è una sublocazione?',
      odpoved: 'Di regola no: si tratta di un servizio ricettivo, non di una sublocazione. Per l’inquilino significa licenza commerciale, imposta di soggiorno e registrazione degli ospiti, e nei contratti di locazione di solito è escluso.',
    },
  ],
  zdroje: ['§ 2274–2278 del codice civile'],
}

export default function Podnajem() {
  return (
    <>
      <Perex>
        La sublocazione (podnájem) è sgradevole per il locatore soprattutto perché spesso non ne sa
        niente. Eppure la legge distingue due situazioni del tutto diverse: l’inquilino che abita
        nell’appartamento e affitta una stanza, e l’inquilino che se n’è andato e continua ad affittare
        l’appartamento a qualcun altro.
      </Perex>

      <Shrnuti>
        <li>Una parte dell’appartamento in cui abita lui stesso, l’inquilino può sublocarla anche senza il tuo consenso.</li>
        <li>L’intero appartamento, o uno in cui non abita, solo con il tuo consenso scritto.</li>
        <li>Il subconduttore non ha un rapporto diretto con te: tutto si risolve con l’inquilino.</li>
        <li>Sublocare senza il consenso necessario è una grave violazione degli obblighi dell’inquilino.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="rozdil">Locazione e sublocazione non sono la stessa cosa</H2>
      <Tabulka
        hlavicka={['', 'Locazione', 'Sublocazione']}
        radky={[
          ['Chi cede l’appartamento', 'il proprietario', 'l’inquilino'],
          ['Chi paga il canone a chi', 'l’inquilino al proprietario', 'il subconduttore all’inquilino'],
          ['Rapporto con il proprietario', 'diretto', 'nessuno'],
          ['Tutela di legge', 'forte (locazione di appartamento)', 'più debole, derivata dalla locazione'],
          ['Fine', 'con disdetta o alla scadenza', 'automaticamente con la fine della locazione'],
        ]}
      />
      <P>
        La riga più importante è l’ultima. La sublocazione non può sopravvivere alla locazione da cui
        deriva. Se <OdkazClanek slug="vypoved-z-najmu">dai disdetta alla locazione</OdkazClanek>, finisce
        anche la sublocazione, e il subconduttore che non sapeva nulla si ritrova nell’appartamento senza
        titolo giuridico.
      </P>

      <H2 id="souhlas">Quando serve il tuo consenso</H2>
      <P>
        Secondo il <Zakon>§ 2274</Zakon> l’inquilino può sublocare <strong>una parte dell’appartamento</strong> a
        un terzo anche senza il consenso del locatore, se nell’appartamento abita stabilmente lui stesso.
        Tipicamente si tratta di un coinquilino nella seconda stanza.
      </P>
      <P>
        Se vuole sublocare <strong>l’intero appartamento</strong>, oppure non ci abita, gli serve il tuo
        consenso, e deve essere scritto. Senza consenso si tratta di una violazione degli obblighi.
      </P>
      <Ramecek druh="pozor">
        <p>
          Anche nella sublocazione di una parte dell’appartamento l’inquilino deve comunicarti l’aumento
          del numero di persone, senza indebito ritardo. Questo ha un effetto pratico sugli
          <OdkazHeslo slug="zalohy-na-sluzby"> acconti per i servizi (zálohy na služby)</OdkazHeslo>, perché
          acqua e rifiuti si ripartiscono in base al numero di persone.
        </p>
      </Ramecek>

      <H2 id="bez-souhlasu">Cosa fare se l’inquilino ha sublocato senza permesso</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Verifica la situazione.</strong> L’inquilino abita ancora nell’appartamento? Se sì e si
          tratta di una stanza, il consenso non gli serve e la questione è solo la comunicazione del
          numero di persone.
        </Polozka>
        <Polozka>
          <strong>Invia una diffida scritta</strong> a porre rimedio, con un termine ragionevole. Senza di
          essa non puoi procedere oltre e in tribunale non avresti successo.
        </Polozka>
        <Polozka>
          <strong>Se l’inquilino non pone rimedio</strong>, la sublocazione senza consenso è una grave
          violazione degli obblighi, cioè un motivo di disdetta con preavviso di tre mesi.
        </Polozka>
        <Polozka>
          <strong>Non trattare il subconduttore come un inquilino.</strong> Non accettare pagamenti da lui
          e non accordarti con lui sull’uso dell’appartamento: potrebbe sembrare che tu abbia approvato
          la sublocazione.
        </Polozka>
      </Seznam>

      <H2 id="rizika">Cosa cambia nella pratica con la sublocazione</H2>
      <Seznam>
        <Polozka><strong>Più persone, consumi più alti.</strong> Acconti calcolati per una persona non bastano per tre, e a fine anno ne esce un conguaglio a debito.</Polozka>
        <Polozka><strong>Usura maggiore.</strong> Quella che per due persone è normale usura, per cinque spesso diventa un danno.</Polozka>
        <Polozka><strong>Meno chiarezza su chi c’è nell’appartamento.</strong> In caso di guasto o di revisione non sai con chi trattare.</Polozka>
        <Polozka><strong>Il deposito cauzionale copre i debiti dell’inquilino, non del subconduttore.</strong> Quest’ultimo per legge non ti deve nulla: deve all’inquilino.</Polozka>
      </Seznam>

      <H2 id="smlouva">Cosa scrivere nel contratto di locazione</H2>
      <P>
        Vietare la sublocazione di una parte dell’appartamento in cui l’inquilino abita non si può. Si
        può però definire in modo ragionevole cosa le parti si aspettano l’una dall’altra:
      </P>
      <Ramecek druh="vzor">
        <p>
          «L’appartamento è destinato ad abitazione di non più di tre persone. Il conduttore è tenuto a
          comunicare per iscritto al locatore, senza indebito ritardo, ogni variazione del numero di
          persone che vivono nell’appartamento. La sublocazione dell’intero appartamento richiede il
          previo consenso scritto del locatore. Non è ammessa la prestazione di servizi ricettivi
          nell’appartamento, compreso l’alloggio a breve termine intermediato da piattaforme online.»
        </p>
      </Ramecek>
      <P>
        L’ultima frase oggi è più importante di quella sulla sublocazione. L’alloggio a breve termine è un
        <OdkazHeslo slug="ubytovaci-sluzba"> servizio ricettivo (ubytovací služba)</OdkazHeslo>, non una
        sublocazione, e le conseguenze per il condominio e per i vicini sono del tutto diverse: le
        analizzo nell’articolo sulla <OdkazClanek slug="kratkodoby-pronajem">locazione a breve termine</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio tieni traccia, per ogni appartamento, del numero di persone e dei singoli inquilini,
          compresi partner e figli. Quando il numero cambia, la variazione si riflette negli acconti e
          nella ripartizione dell’acqua, e tu hai la prova di quante persone abitano nell’appartamento e
          da quando.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5 ottobre 2026" zdroje={META.zdroje} />
    </>
  )
}
