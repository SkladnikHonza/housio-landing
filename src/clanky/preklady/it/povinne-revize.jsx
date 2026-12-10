import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'povinne-revize',
  nadpis: 'Revisioni obbligatorie in Repubblica Ceca: elettricità, gas e canna fumaria',
  perex: 'Quali controlli vanno fatti, con quale frequenza, chi li paga e cosa succede se manca il certificato e si verifica un danno. Con gli intervalli e con cosa scrivere nel contratto.',
  tema: 'provoz',
  datum: '2026-10-05',
  upraveno: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co', nadpis: 'Cosa si revisiona davvero in un appartamento' },
    { id: 'lhuty', nadpis: 'Gli intervalli che devi conoscere' },
    { id: 'kdo', nadpis: 'Chi organizza la revisione e chi la paga' },
    { id: 'smlouva', nadpis: 'Cosa scrivere sulle revisioni nel contratto' },
    { id: 'skoda', nadpis: 'Cosa succede se manca il certificato e si verifica un danno' },
    { id: 'evidence', nadpis: 'Come tenere traccia perché nulla scada' },
  ],
  faq: [
    {
      otazka: 'Un appartamento in affitto deve avere la revisione dell’impianto elettrico?',
      odpoved: 'La revisione periodica dell’impianto elettrico negli appartamenti si fa di regola ogni cinque anni. La responsabilità è del proprietario; per gli impianti comuni dell’edificio se ne occupa il condominio, per gli impianti all’interno dell’appartamento il proprietario dell’unità.',
    },
    {
      otazka: 'Ogni quanto si controlla il gas?',
      odpoved: 'Per l’impianto gas interno e gli apparecchi a gas si fa un controllo una volta all’anno e una revisione di esercizio ogni tre anni. Vale anche per l’appartamento che affitti.',
    },
    {
      otazka: 'La revisione può pagarla l’inquilino?',
      odpoved: 'Il costo della revisione di un impianto che fa parte dell’appartamento è di regola a carico del proprietario: non è una piccola riparazione né manutenzione ordinaria. Trasferire il costo all’inquilino nel contratto si può solo entro i limiti di legge, e per le revisioni è di solito discutibile.',
    },
    {
      otazka: 'E se l’inquilino non mi fa entrare per la revisione?',
      odpoved: 'L’inquilino deve consentire l’ispezione dell’appartamento e l’accesso agli impianti, se il locatore lo avvisa in anticipo con un preavviso ragionevole. Il rifiuto ripetuto è una violazione degli obblighi dell’inquilino.',
    },
    {
      otazka: 'Per quanto tempo conservare i rapporti di revisione?',
      odpoved: 'Almeno fino alla revisione successiva, ma in pratica più a lungo: in caso di danno si documenta anche diversi anni indietro. Un archivio digitale non costa nulla e la carta si perde.',
    },
  ],
  zdroje: ['regolamenti governativi n. 190/2022 Racc. e n. 191/2022 Racc.', 'regolamento governativo n. 34/2016 Racc.'],
}

export default function PovinneRevize() {
  return (
    <>
      <Perex>
        Le revisioni (revize) sono un obbligo silenzioso. Nessuno ci pensa finché non succede niente, e nel
        momento in cui brucia una presa o c’è una fuga di gas, il rapporto di revisione è il primo
        documento che assicurazione e vigili del fuoco vogliono vedere. Questa guida spiega cosa si
        revisiona, con quale frequenza e chi paga.
      </Perex>

      <Shrnuti>
        <li>Impianto elettrico di regola ogni cinque anni; gas: controllo ogni anno e revisione ogni tre anni.</li>
        <li>La responsabilità è del proprietario, anche se l’impianto lo usa l’inquilino.</li>
        <li>L’inquilino deve consentire l’accesso, se lo avvisi in anticipo con un preavviso ragionevole.</li>
        <li>Senza rapporto di revisione, dopo un danno è difficile dimostrare che l’impianto era in ordine.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">Cosa si revisiona davvero in un appartamento</H2>
      <P>
        Sotto il termine <OdkazHeslo slug="revize">revisione</OdkazHeslo> rientrano diversi controlli, ognuno
        con norme e scadenze proprie. In un appartamento normale si tratta soprattutto di questi:
      </P>
      <Seznam>
        <Polozka><strong>Impianto elettrico</strong>: linee nell’appartamento, prese, interruttori automatici, eventualmente fornello elettrico o boiler.</Polozka>
        <Polozka><strong>Impianto gas</strong>: impianto gas interno e apparecchi, cioè caldaia, scaldabagno, fornello a gas.</Polozka>
        <Polozka><strong>Scarico dei fumi</strong>: canna fumaria o condotto fumi di ogni apparecchio che scarica i fumi da qualche parte.</Polozka>
        <Polozka><strong>Parafulmine</strong> e <strong>ascensore</strong>: questi riguardano l’edificio, cioè il condominio.</Polozka>
      </Seznam>
      <P>
        Il confine tra «appartamento» ed «edificio» è proprio ciò che nella pratica crea più confusione. Gli
        impianti e le dotazioni comuni dell’edificio li segue il <OdkazHeslo slug="svj">condominio
        (společenství vlastníků, SVJ)</OdkazHeslo>; ciò che sta dentro l’appartamento spetta al proprietario
        dell’unità, cioè a te.
      </P>

      <H2 id="lhuty">Gli intervalli che devi conoscere</H2>
      <Tabulka
        hlavicka={['Impianto', 'Frequenza', 'Chi se ne occupa di solito']}
        radky={[
          ['Impianto elettrico nell’appartamento', 'revisione ogni 5 anni', 'proprietario dell’unità'],
          ['Apparecchi e impianto gas', 'controllo 1 volta all’anno, revisione 1 volta ogni 3 anni', 'proprietario dell’unità'],
          ['Scarico dei fumi', 'controllo di regola 1 volta all’anno', 'proprietario dell’unità'],
          ['Parafulmine', 'secondo il tipo di edificio, di solito da 2 a 4 anni', 'condominio'],
          ['Ascensore', 'periodicamente secondo la norma', 'condominio'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Le scadenze variano in base al tipo di impianto, al combustibile e all’età dell’edificio, e le
          norme negli ultimi anni sono cambiate. I numeri della tabella sono quelli abituali per un
          appartamento normale: per un impianto specifico fanno fede il tecnico revisore e la norma che vi
          si applica, non questa tabella.
        </p>
      </Ramecek>

      <H2 id="kdo">Chi organizza la revisione e chi la paga</H2>
      <P>
        La responsabilità per lo stato dell’impianto è del proprietario, anche se a usarlo ogni giorno è
        qualcun altro. L’inquilino ha l’obbligo di segnalare un guasto e di consentirne la riparazione; non
        ha l’obbligo di trovare il tecnico revisore.
      </P>
      <P>
        Il costo della revisione non è una piccola riparazione né manutenzione ordinaria: quelle le paga
        l’inquilino secondo il regolamento governativo n. 308/2015 Racc. (dal 1° gennaio 2026 con i limiti
        di 1.500 CZK per riparazione e 150 CZK al m² all’anno). La revisione va oltre, quindi la paga il
        proprietario. Fa eccezione di solito l’impianto che l’inquilino ha portato da sé
        nell’appartamento.
      </P>
      <Ramecek druh="priklad">
        <p>
          La caldaia a gas nell’appartamento è tua: il controllo annuale e la revisione triennale li paghi
          tu. L’inquilino ha portato un suo barbecue a gas sul balcone: quello è affar suo e la tua
          responsabilità non arriva fin lì.
        </p>
      </Ramecek>

      <H2 id="smlouva">Cosa scrivere sulle revisioni nel contratto</H2>
      <P>
        Non serve un paragrafo di mezza pagina. Bastano tre frasi che evitano discussioni:
      </P>
      <Ramecek druh="vzor">
        <p>
          «Il locatore provvede a proprie spese alle revisioni e ai controlli periodici degli impianti
          tecnici che fanno parte dell’appartamento. Il conduttore si impegna a consentire l’accesso
          all’appartamento per l’esecuzione di revisioni, controlli o letture, se gli viene comunicato
          con almeno cinque giorni di anticipo. Il conduttore è tenuto a segnalare al locatore senza
          indebito ritardo qualsiasi guasto agli impianti tecnici dell’appartamento.»
        </p>
      </Ramecek>
      <P>
        L’accesso all’appartamento è proprio il motivo per cui le revisioni più spesso saltano. La legge
        impone all’inquilino di consentire l’ispezione e l’accesso agli impianti se lo avvisi in anticipo
        con un preavviso ragionevole, ma un termine preciso nel contratto ti risparmia la discussione su
        cosa sia ragionevole.
      </P>

      <H2 id="skoda">Cosa succede se manca il certificato e si verifica un danno</H2>
      <Seznam>
        <Polozka>
          <strong>L’assicurazione</strong> può ridurre o rifiutare l’indennizzo se si dimostra che il danno è
          legato a un obbligo trascurato. Vorrà vedere il rapporto di revisione.
        </Polozka>
        <Polozka>
          <strong>La responsabilità per i danni</strong> alla salute o ai beni di terzi ricade sul proprietario
          dell’impianto. In caso di incendio o di intossicazione da monossido di carbonio può costare
          carissimo.
        </Polozka>
        <Polozka>
          <strong>Le prove</strong>, senza rapporto di revisione, sono quasi impossibili. Una revisione valida,
          al contrario, dimostra che hai adempiuto all’obbligo.
        </Polozka>
      </Seznam>
      <P>
        L’assicurazione di un appartamento in affitto ha poi le sue insidie: ne parlo nella voce
        <OdkazHeslo slug="pojisteni-nemovitosti"> assicurazione dell’immobile in affitto</OdkazHeslo>.
      </P>

      <H2 id="evidence">Come tenere traccia perché nulla scada</H2>
      <P>
        Le revisioni hanno una caratteristica sgradevole: si fanno ricordare da sole solo quando sono già
        scadute. Con un appartamento si riesce ancora a tenerle a mente, con cinque no.
      </P>
      <Seznam cislovany>
        <Polozka>Per ogni impianto annota la data dell’ultima revisione e l’intervallo.</Polozka>
        <Polozka>Calcola la data della prossima e imposta un promemoria almeno due mesi prima: i tecnici hanno spesso l’agenda piena.</Polozka>
        <Polozka>Salva il rapporto di revisione in formato digitale insieme all’immobile a cui si riferisce, non nelle e-mail.</Polozka>
        <Polozka>Al cambio di inquilino controlla se qualche revisione scade durante la nuova locazione.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio ha per ogni immobile la scheda Revisioni: tipo, data di esecuzione, validità fino a e
          intervallo. Ciò che si avvicina alla scadenza viene segnalato in anticipo e ciò che è già scaduto
          è evidenziato in rosso. Il rapporto di revisione lo carichi nello stesso punto, così in caso di
          danno non devi cercarlo in vecchie e-mail.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 dicembre 2026" zdroje={META.zdroje} />
    </>
  )
}
