import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'drobne-opravy',
  nadpis: 'Piccole riparazioni in affitto in Repubblica Ceca dal 2026: nuovi limiti e chi paga',
  perex: 'Da gennaio 2026 l’inquilino paga le piccole riparazioni fino a 1.500 CZK e al massimo 150 CZK all’anno per metro quadrato dell’appartamento. Cosa conta come piccola riparazione, come tenere d’occhio il tetto annuo e quando paghi tu.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'zmena', nadpis: 'Cosa è cambiato dal 1° gennaio 2026' },
    { id: 'udrzba', nadpis: 'Manutenzione ordinaria: sempre l’inquilino' },
    { id: 'vycet', nadpis: 'Piccole riparazioni per elenco' },
    { id: 'castka', nadpis: 'Piccole riparazioni per importo' },
    { id: 'strop', nadpis: 'Il tetto annuo e come calcolarlo' },
    { id: 'smlouva', nadpis: 'Cosa scrivere nel contratto' },
    { id: 'pronajimatel', nadpis: 'Cosa resta a carico tuo' },
  ],
  faq: [
    {
      otazka: 'Qual è dal 2026 il limite di una piccola riparazione?',
      odpoved: 'Una riparazione che il regolamento non elenca espressamente è piccola se il suo costo non supera 1.500 CZK. Fino al 2025 erano 1.000 CZK. Le riparazioni collegate della stessa cosa, che si susseguono nel tempo, si sommano.',
    },
    {
      otazka: 'Qual è il limite annuo delle piccole riparazioni per appartamento?',
      odpoved: 'Al massimo 150 CZK per metro quadrato di superficie per anno solare, prima erano 100 CZK. Per un appartamento di 60 m² sono 9.000 CZK all’anno. Ciò che supera il tetto non è più una piccola riparazione e lo paga il locatore.',
    },
    {
      otazka: 'L’inquilino paga anche il trasferimento del tecnico?',
      odpoved: 'Sì. I costi di trasferimento non rientrano nel limite e l’inquilino li paga in aggiunta. Dal 2026 il regolamento lo dice espressamente anche per il tetto annuo.',
    },
    {
      otazka: 'I nuovi limiti valgono anche per i contratti conclusi prima del 2026?',
      odpoved: 'Se il contratto rimanda al regolamento governativo, i nuovi limiti valgono automaticamente. Se contiene un importo fisso, per esempio «piccole riparazioni fino a 1.000 CZK», è controverso se valga ancora quello. La riforma non ha disposizioni transitorie, quindi conviene chiarirlo con un’integrazione.',
    },
    {
      otazka: 'Chi paga la riparazione di un termosifone o delle tubature del riscaldamento?',
      odpoved: 'Il locatore. Il regolamento esclude espressamente dalle piccole riparazioni quelle dei termosifoni e delle tubature del riscaldamento centralizzato, quindi l’inquilino non le paga, a prescindere dall’importo.',
    },
  ],
  zdroje: [
    '§ 2257 del codice civile',
    'regolamento governativo n. 308/2015 Racc., come modificato dal regolamento n. 493/2025 Racc. (in vigore dal 1° gennaio 2026)',
  ],
}

export default function DrobneOpravy() {
  return (
    <>
      <Perex>
        Il rubinetto gocciola, una presa non funziona, si è rotta una maniglia. Chi paga? Nella
        locazione di un appartamento non lo decide un accordo davanti a un caffè, ma un regolamento
        governativo, che dal 1° gennaio 2026 è cambiato per la prima volta in dieci anni. I limiti sono
        aumentati della metà, e chi ha nel contratto i vecchi importi farebbe bene a drizzare le orecchie.
      </Perex>

      <Shrnuti>
        <li>Dal 2026 è piccola riparazione (drobná oprava) ogni riparazione fino a 1.500 CZK, più quelle elencate a prescindere dal prezzo.</li>
        <li>L’inquilino paga le piccole riparazioni al massimo fino a 150 CZK all’anno per m² dell’appartamento. Il resto lo paghi tu.</li>
        <li>Il trasferimento del tecnico lo paga l’inquilino in aggiunta e non rientra nel limite.</li>
        <li>Nel contratto rimanda al regolamento nella versione vigente, non a un importo fisso.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="zmena">Cosa è cambiato dal 1° gennaio 2026</H2>
      <Tabulka
        hlavicka={['', 'Fino alla fine del 2025', 'Dal 1° gennaio 2026']}
        radky={[
          ['Limite di una singola riparazione', '1.000 CZK', '1.500 CZK'],
          ['Tetto annuo per appartamento', '100 CZK/m²', '150 CZK/m²'],
          ['Appartamento di 50 m²: tetto annuo', '5.000 CZK', '7.500 CZK'],
          ['Trasferimento del tecnico', 'inquilino, fuori limite', 'inquilino, fuori limite (ora espressamente anche per il tetto)'],
        ]}
      />
      <P>
        La riforma ha il numero 493/2025 Racc. e modifica l’originario regolamento n. 308/2015 Racc.
        L’elenco delle piccole riparazioni è rimasto lo stesso. Sono cambiati solo gli importi e qualche
        formulazione. La riforma non ha disposizioni transitorie, quindi i nuovi limiti valgono da
        gennaio per tutte le riparazioni.
      </P>

      <H2 id="udrzba">Manutenzione ordinaria: sempre l’inquilino</H2>
      <P>
        Prima di arrivare alle riparazioni, ricorda che la manutenzione ordinaria la paga sempre
        l’inquilino, senza limiti. Ne fanno parte la tinteggiatura, la riparazione degli intonaci, la
        posa della carta da parati, la pulizia di pavimenti e rivestimenti, la pulizia degli scarichi
        intasati fino alle colonne verticali, il controllo del rilevatore di fumo compresa la sostituzione
        della batteria, o la pulizia periodica di fornello, cappa o caldaia.
      </P>
      <Ramecek druh="priklad">
        <p>
          L’inquilino se ne va dopo quattro anni e le pareti sono ingrigite. La tinteggiatura è
          manutenzione ordinaria, ma una pittura ingrigita dopo anni è anche <OdkazHeslo slug="bezne-opotrebeni">normale
          usura</OdkazHeslo>, che non puoi trattenere dalla cauzione. Puoi trattenere solo i danni oltre
          l’uso normale: buchi di decine di tasselli, scarabocchi, muffa dovuta a una ventilazione trascurata.
        </p>
      </Ramecek>

      <H2 id="vycet">Piccole riparazioni per elenco</H2>
      <P>
        Queste riparazioni le paga l’inquilino <strong>a prescindere da quanto costano</strong>. Devono
        però rientrare nel tetto annuo. L’elenco è nel § 4 del regolamento, in sintesi:
      </P>
      <Seznam>
        <Polozka><strong>Pavimenti:</strong> riparazione degli strati superficiali e dei rivestimenti, sostituzione di soglie e battiscopa.</Polozka>
        <Polozka><strong>Porte e finestre:</strong> singole parti, ferramenta, maniglie, serrature compresa l’apertura elettronica, tapparelle e veneziane all’interno dell’appartamento.</Polozka>
        <Polozka><strong>Impianto elettrico:</strong> interruttori, prese, salvavita, campanelli, citofoni, prese dati e TV, lampadine e fonti luminose.</Polozka>
        <Polozka><strong>Acqua e gas:</strong> valvole di chiusura e raccorderia (tranne la valvola principale dell’appartamento), sifoni, separatori di grasso.</Polozka>
        <Polozka><strong>Contatori:</strong> riparazione e verifica dei contatori d’acqua e di calore dell’appartamento, dei rilevatori di fumo e dei termostati.</Polozka>
        <Polozka><strong>Cucina e bagno:</strong> rubinetti, docce, scaldabagni, lavandini, vasche, lavelli, sciacquoni, fornelli, forni, cappe, mobili della cucina e armadi a muro.</Polozka>
        <Polozka><strong>Riscaldamento nell’appartamento:</strong> stufe, caldaie autonome, canne fumarie, valvole di regolazione e termostati del riscaldamento autonomo.</Polozka>
        <Polozka><strong>Piccoli componenti</strong> di tutte le cose degli ultimi due punti.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Termosifoni e tubature del riscaldamento centralizzato non sono piccole riparazioni</strong>,
          nemmeno quando costano poche centinaia di corone. Li paga sempre il locatore, eventualmente il
          condominio (SVJ).
        </p>
      </Ramecek>

      <H2 id="castka">Piccole riparazioni per importo</H2>
      <P>
        Tutto ciò che non è nell’elenco è piccola riparazione se il costo non supera 1.500 CZK.
        Attenzione a due regole:
      </P>
      <Seznam>
        <Polozka>
          <strong>Le riparazioni collegate si sommano.</strong> Se la stessa cosa viene riparata più volte
          di seguito e le riparazioni sono collegate, conta la loro somma. Non si può quindi dividere una
          riparazione da 2.400 CZK in due fatture da 1.200 CZK.
        </Polozka>
        <Polozka>
          <strong>Il trasferimento non si conta.</strong> Una riparazione da 1.400 CZK più 500 CZK di
          uscita è ancora una piccola riparazione. L’uscita la paga l’inquilino in aggiunta.
        </Polozka>
      </Seznam>
      <H3>Esempio</H3>
      <Ramecek druh="priklad">
        <p>
          La lavastoviglie in un appartamento di 55 m² smette di scaricare. La lavastoviglie non è
          nell’elenco del § 4, quindi decide l’importo. La sostituzione della pompa costa 1.300 CZK e
          l’uscita 450 CZK. È una piccola riparazione e l’inquilino paga 1.750 CZK. Se la riparazione
          costasse 1.900 CZK, la pagheresti tutta tu. Non si divide in 1.500 CZK per l’inquilino e il resto per te.
        </p>
      </Ramecek>

      <H2 id="strop">Il tetto annuo e come calcolarlo</H2>
      <P>
        La somma di tutte le piccole riparazioni in un anno solare non può superare 150 CZK per metro
        quadrato di superficie. Ciò che supera il tetto non è più una piccola riparazione e lo paga il locatore.
      </P>
      <Zakon>
        Nella superficie si conta l’appartamento e i locali che usa solo l’inquilino, per esempio la
        cantina. Le cantine che non sono un vano, e balconi, logge e terrazze si contano solo per metà.
      </Zakon>
      <Tabulka
        hlavicka={['Appartamento', 'Superficie computabile', 'Tetto annuo 2026']}
        radky={[
          ['1+kk (monolocale), 30 m²', '30 m²', '4.500 CZK'],
          ['2+1, 55 m² + balcone 6 m²', '58 m²', '8.700 CZK'],
          ['3+1, 75 m² + cantina 4 m² (non è un vano)', '77 m²', '11.550 CZK'],
        ]}
      />
      <P>
        Nella pratica il tetto si supera di rado. Ma quando l’inquilino segnala la terza riparazione
        dell’anno, conviene avere sottomano quanto ha già pagato quest’anno. Altrimenti finisci in una
        lite in cui nessuno dei due ha i numeri.
      </P>

      <H2 id="smlouva">Cosa scrivere nel contratto</H2>
      <Seznam>
        <Polozka>
          <strong>Rimanda al regolamento «nella versione vigente».</strong> Così i limiti si aggiornano
          da soli a ogni riforma e non devi modificare il contratto.
        </Polozka>
        <Polozka>
          <strong>Un importo fisso in un vecchio contratto è un rischio.</strong> Se c’è scritto «piccole
          riparazioni fino a 1.000 CZK», è controverso se non valga ancora quello. La riforma non lo
          chiarisce. Più sicura è
          un’<OdkazClanek slug="dodatek-ke-smlouve"> integrazione</OdkazClanek> con il rimando al regolamento.
        </Polozka>
        <Polozka>
          <strong>All’inquilino non puoi trasferire più di quanto consente la legge.</strong> Un patto per
          cui l’inquilino paga tutte le riparazioni fino a 5.000 CZK va a suo svantaggio e non si applica.
        </Polozka>
        <Polozka>
          <strong>Concorda come si segnalano le riparazioni.</strong> L’inquilino ha l’obbligo di comunicare
          un difetto senza indebito ritardo. Il contratto può dire dove e come, per esempio via e-mail con una foto.
        </Polozka>
      </Seznam>
      <P>
        L’elenco completo di ciò che va nel contratto è nell’articolo
        sul <OdkazClanek slug="najemni-smlouva">contratto di locazione</OdkazClanek>.
      </P>

      <H2 id="pronajimatel">Cosa resta a carico tuo</H2>
      <Seznam>
        <Polozka>le riparazioni oltre 1.500 CZK che non sono nell’elenco,</Polozka>
        <Polozka>tutto ciò che supera il tetto annuo,</Polozka>
        <Polozka>termosifoni e tubature del riscaldamento centralizzato,</Polozka>
        <Polozka>la sostituzione di cose a fine vita, per esempio un vecchio boiler o frigorifero,</Polozka>
        <Polozka>
          le <OdkazClanek slug="povinne-revize">revisioni obbligatorie</OdkazClanek> di gas, impianto
          elettrico e condotti dei fumi.
        </Polozka>
      </Seznam>
      <P>
        Le riparazioni che paghi tu sono, per la locazione, una spesa fiscalmente deducibile, se applichi
        le spese effettive. Conserva quindi le fatture. Di più nell’articolo
        sulle <OdkazClanek slug="dane-z-pronajmu">imposte sulla locazione</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          In Housio registri per ogni appartamento le spese, comprese le riparazioni con la fattura. A fine
          anno vedi cosa è andato a carico tuo e cosa dell’inquilino, e i dati per la dichiarazione escono
          con un unico export.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 dicembre 2026" zdroje={META.zdroje} />
    </>
  )
}
