import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vynos-z-pronajmu',
  nadpis: 'Rendimento di un appartamento in affitto in Repubblica Ceca: come calcolarlo bene',
  perex: 'Il rendimento lordo ti dice che l’appartamento rende il cinque per cento. Tolto ciò che si paga davvero, spesso ne resta la metà. Come calcolare il rendimento netto, cosa rientra nei costi e perché il rendimento sul capitale proprio è un numero diverso dal rendimento sul prezzo dell’appartamento.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 9,
  sekce: [
    { id: 'hruby', nadpis: 'Il rendimento lordo e perché da solo non basta' },
    { id: 'cisty', nadpis: 'Rendimento netto: cosa va sottratto' },
    { id: 'kapital', nadpis: 'Rendimento sul capitale proprio' },
    { id: 'neobsazenost', nadpis: 'Metti in conto che l’appartamento a volte resterà vuoto' },
    { id: 'zhodnoceni', nadpis: 'La rivalutazione non è rendimento finché non vendi' },
    { id: 'srovnani', nadpis: 'Con cosa confrontare il rendimento' },
  ],
  faq: [
    {
      otazka: 'Qual è un buon rendimento per un appartamento?',
      odpoved: 'Un numero universale non esiste e chi lo afferma sta vendendo qualcosa. Il confronto sensato è con l’alternativa senza rischio: se un conto deposito o un titolo di Stato ti dà più o meno quanto il rendimento netto dell’appartamento, per il rischio e il lavoro non prendi nulla in più. La differenza tra i due è ciò che la locazione ti paga per il disturbo.',
    },
    {
      otazka: 'Devo includere nel rendimento la rata del mutuo?',
      odpoved: 'Nel rendimento netto sul prezzo dell’immobile no: quello deve misurare l’immobile, non il modo in cui è finanziato. Nel rendimento sul capitale proprio sì, ma solo la quota interessi; la restituzione del capitale non è un costo, è solo uno spostamento di denaro dal conto al patrimonio.',
    },
    {
      otazka: 'Tra i costi rientrano anche gli ammortamenti?',
      odpoved: 'Nel calcolo fiscale sì, in quello di cassa no. L’ammortamento riduce l’imposta, ma dal conto non ti esce nessun denaro. Per valutare se l’appartamento conviene, ragiona soprattutto in denaro; l’ammortamento poi aggiungilo come risparmio fiscale.',
    },
    {
      otazka: 'Come calcolo il rendimento se l’appartamento lo sto ancora comprando?',
      odpoved: 'Nel prezzo d’acquisto includi anche i costi accessori: la tassa per l’iscrizione al catasto (vklad do katastru), la perizia, i servizi legali, la provvigione e soprattutto i costi per rendere l’appartamento affittabile. Senza di essi il rendimento risulta ottimistico di un intero punto percentuale.',
    },
    {
      otazka: 'Ha senso calcolare il rendimento di un appartamento che possiedo da anni?',
      odpoved: 'Sì, ma non sul prezzo d’acquisto originale. Calcola sul valore di mercato di oggi: è la somma che hai davvero immobilizzata nell’appartamento. Un appartamento comprato dieci anni fa può mostrare un bel rendimento sul prezzo di allora e uno modesto su quello di oggi, ed è proprio il secondo numero a decidere se tenerlo ancora.',
    },
  ],
  zdroje: ['Calcolo proprio; le aliquote e i termini utilizzati si basano sulle norme fiscali ceche in vigore alla data dell’aggiornamento.'],
}

export default function VynosZPronajmu() {
  return (
    <>
      <Perex>
        «Quell’appartamento rende il sei per cento.» Quasi sempre è il rendimento lordo, cioè il canone
        annuo diviso per il prezzo. I numeri che restano dopo imposte, assicurazione, fondo riparazioni e
        un mese vuoto hanno tutt’altro aspetto.
      </Perex>

      <Shrnuti>
        <li>Rendimento lordo = canone annuo ÷ prezzo d’acquisto inclusi i costi accessori.</li>
        <li>Il rendimento netto sottrae tutto ciò che ti esce dal conto.</li>
        <li>Lo sfitto non è sfortuna, ma una voce di bilancio.</li>
        <li>La rivalutazione non è un reddito finché non vendi.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="hruby">Il rendimento lordo e perché da solo non basta</H2>
      <P>
        Il rendimento lordo è il numero più semplice che puoi avere su un appartamento:
      </P>
      <Ramecek druh="priklad">
        <p>
          Appartamento da 4.500.000 CZK, canone di 18.000 CZK al mese senza servizi.<br />
          Canone annuo 216.000 CZK ÷ 4.500.000 CZK = <strong>4,8 % di rendimento lordo</strong>.
        </p>
      </Ramecek>
      <P>
        Due cose su cui questo numero si gonfia più spesso. Primo: nel prezzo si conta solo il prezzo di
        compravendita, non quanto l’acquisto è costato davvero. Secondo: nel canone si includono anche gli
        acconti per i servizi (zálohy na služby), che però non sono un tuo reddito: li incassi soltanto e a
        fine anno ne
        <OdkazClanek slug="vyuctovani-sluzeb"> fai il rendiconto</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Nel prezzo d’acquisto rientrano anche i costi accessori: la tassa per l’iscrizione al catasto,
          la perizia per la banca, i servizi legali, l’eventuale provvigione e soprattutto quanto hai
          dovuto investire nell’appartamento prima di poterlo affittare. In un appartamento più vecchio
          sono spesso centinaia di migliaia di corone e spostano il rendimento di mezzo punto percentuale
          e anche di più.
        </p>
      </Ramecek>

      <H2 id="cisty">Rendimento netto: cosa va sottratto</H2>
      <P>
        Il rendimento netto tiene conto di ciò che ti esce davvero dal conto. L’elenco non è lungo, ma
        quasi nessuno lo ha completo:
      </P>
      <Tabulka
        hlavicka={['Voce', 'Tipicamente all’anno', 'Nota']}
        radky={[
          ['Imposta sugli immobili (daň z nemovitých věcí)', 'da centinaia a qualche migliaio di CZK', 'la paga il proprietario, le aliquote sono aumentate dal 2024'],
          ['Assicurazione dell’immobile', 'qualche migliaio di CZK', 'spesa fiscalmente deducibile'],
          ['Contributo al fondo riparazioni', 'da migliaia a decine di migliaia di CZK', 'per un’unità in un’associazione dei proprietari (SVJ), a carico del proprietario'],
          ['Riparazioni e manutenzione', 'difficile da stimare, accantona', 'la voce più sottovalutata'],
          ['Revisioni', 'da centinaia a migliaia di CZK', 'gas, impianto elettrico, canna fumaria'],
          ['Sfitto', 'vedi sotto', 'mettilo in conto, anche se quest’anno non c’è stato'],
          ['Imposta sul reddito', '15 % della base imponibile', 'dopo aver dedotto le spese o il forfait'],
        ]}
      />
      <P>
        Il rendimento netto lo calcoli quindi come <strong>(canone annuo − costi annui) ÷ prezzo d’acquisto</strong>.
        Dall’esempio sopra: 216.000 CZK di canone, 38.000 CZK di costi, imposta di 26.700 CZK sulla
        differenza: restano 151.300 CZK, cioè il <strong>3,4 % di rendimento netto</strong>. Del 4,8 % è
        sparito quasi un terzo.
      </P>
      <P>
        L’imposta esatta che pagherai dipende dal fatto che applichi le spese effettive o il
        <OdkazHeslo slug="vydajovy-pausal"> forfait delle spese</OdkazHeslo>. Entrambe le varianti, una
        accanto all’altra, le calcola il <OdkazKalkulacka slug="dan-z-pronajmu">calcolatore dell’imposta sull’affitto</OdkazKalkulacka>;
        il contesto lo spiega l’<OdkazClanek slug="dane-z-pronajmu">articolo sulle tasse sull’affitto</OdkazClanek>.
      </P>

      <H2 id="kapital">Rendimento sul capitale proprio</H2>
      <P>
        Due domande diverse, due numeri diversi:
      </P>
      <Seznam>
        <Polozka>
          <strong>Conviene quell’appartamento?</strong> → rendimento sull’intero prezzo d’acquisto, a
          prescindere da come è finanziato. Misura l’immobile.
        </Polozka>
        <Polozka>
          <strong>Mi conviene metterci i miei soldi?</strong> → rendimento sul capitale proprio, cioè su
          quanto hai messo di tasca tua nell’appartamento. Misura il tuo investimento.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Stesso appartamento da 4.500.000 CZK, mutuo di 3.000.000 CZK, soldi propri 1.500.000 CZK.
          Interessi annui 135.000 CZK (4,5 %). Il reddito netto dopo costi e imposta era di 151.300 CZK,
          dopo gli interessi restano 16.300 CZK.<br />
          Rendimento sul capitale proprio: 16.300 ÷ 1.500.000 = <strong>1,1 %</strong>.<br />
          Allo stesso tempo però gli inquilini in un anno ti hanno ripagato una parte del capitale del
          mutuo, e quella ti resta nel patrimonio.
        </p>
      </Ramecek>
      <P>
        È ciò che la leva fa in entrambe le direzioni. Quando il tasso d’interesse è più basso del
        rendimento netto dell’immobile, il mutuo aumenta il rendimento dei tuoi soldi. Quando è più alto,
        lo riduce, e può portarlo anche sotto zero. Limiti e condizioni li
        spiega l’<OdkazClanek slug="hypoteka-na-investicni-byt">articolo sul mutuo per un appartamento da investimento</OdkazClanek>.
      </P>

      <H2 id="neobsazenost">Metti in conto che l’appartamento a volte resterà vuoto</H2>
      <P>
        Tra due inquilini c’è quasi sempre un buco: periodo di preavviso, pulizie, tinteggiatura,
        annuncio, visite, firma. Un mese è una stima ottimistica.
      </P>
      <P>
        Un mese vuoto all’anno significa che arrivano 11 canoni invece di 12, cioè un reddito più basso
        dell’8,3 %. Nell’esempio sopra trasforma il 3,4 % di rendimento netto in 3,1 %. E questo è il caso
        in cui non va storto nulla.
      </P>
      <Ramecek druh="pozor">
        <p>
          Non calcolare lo sfitto come «quest’anno non è successo, quindi zero». Calcolalo come media: se
          gli inquilini cambiano ogni tre anni e il cambio dura un mese, è un mese su 36, cioè circa il
          2,8 % all’anno, stabilmente.
        </p>
      </Ramecek>

      <H2 id="zhodnoceni">La rivalutazione non è rendimento finché non vendi</H2>
      <P>
        Un appartamento comprato per 3.000.000 CZK che oggi vale 4.500.000 CZK ti ha fatto guadagnare
        1.500.000 CZK. Sulla carta. Finché non vendi non è un reddito: non ci si vive e non ci si paga la
        riparazione del tetto.
      </P>
      <P>
        In più non è tutto tuo. Se il reddito dalla vendita non sarà esente, lo tasserai, e lì conta
        quando hai acquisito l’appartamento.
        Lo spiega l’<OdkazClanek slug="dan-pri-prodeji-bytu">articolo sull’imposta alla vendita di un appartamento</OdkazClanek>.
      </P>
      <P>
        Includere la rivalutazione nel rendimento della locazione significa quindi mescolare due cose
        diverse. L’affitto è un reddito regolare con costi regolari. La rivalutazione è una voce una
        tantum e incerta, che si manifesta una volta sola, oppure no.
      </P>

      <H2 id="srovnani">Con cosa confrontare il rendimento</H2>
      <P>
        Il numero da solo non dice nulla. Ha senso solo nel confronto, e non con un altro appartamento, ma
        con l’alternativa che hai.
      </P>
      <Seznam>
        <Polozka>
          <strong>Con il tasso senza rischio.</strong> Un conto deposito o un titolo di Stato non costano
          nulla e non richiedono tempo. La differenza tra loro e il rendimento netto dell’appartamento è
          ciò che la locazione ti paga per il rischio e il lavoro. Se la differenza è zero, lo fai gratis.
        </Polozka>
        <Polozka>
          <strong>Con il tuo tempo.</strong> L’affitto non è un reddito passivo. Visite, rendiconti,
          revisioni, riparazioni, ogni tanto una lite. Se fai tutto da solo, sono qualche decina di ore
          all’anno, e nel rendimento non sono conteggiate.
        </Polozka>
        <Polozka>
          <strong>Con lo stato dell’appartamento.</strong> Un appartamento che fra cinque anni avrà
          bisogno di un bagno e di finestre nuove non ha il rendimento che mostra la tabella. Ce l’ha più
          basso di quella ristrutturazione, solo che non è ancora pagata.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          In Housio vedi per ogni appartamento entrate e uscite dell’anno una accanto all’altra e in più
          l’occupazione: esattamente i numeri da cui si calcola il rendimento netto. Non devi cercarli in
          banca e nella cartella delle fatture e non devi stimare quanti mesi l’appartamento è rimasto vuoto.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 ottobre 2026" zdroje={META.zdroje} />
    </>
  )
}
