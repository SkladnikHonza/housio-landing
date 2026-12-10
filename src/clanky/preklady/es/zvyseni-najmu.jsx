import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zvyseni-najmu',
  nadpis: 'Cómo subir la renta en Chequia en 2026: cláusula de inflación y procedimiento legal',
  perex: 'Cuándo basta con notificarlo, cuándo necesitas el consentimiento del inquilino, por qué existe un tope del veinte por ciento en tres años y cuánto tarda toda la subida. Con un modelo de propuesta y cinco errores que tumban la subida.',
  tema: 'najemne',
  datum: '2026-10-01',
  minut: 9,
  sekce: [
    { id: 'kdy', nadpis: 'Cuándo puedo subir la renta' },
    { id: 'dolozka', nadpis: 'Cláusula de inflación: cómo redactarla y cómo calcular con ella' },
    { id: 'postup', nadpis: 'El procedimiento del § 2249 paso a paso' },
    { id: 'strop', nadpis: 'El tope del 20 % en tres años y la regla de una vez al año' },
    { id: 'soud', nadpis: 'Si el inquilino no está de acuerdo o no contesta' },
    { id: 'zalohy', nadpis: 'Los anticipos por servicios se cambian de otra forma' },
    { id: 'chyby', nadpis: 'Cinco errores por los que la subida no vale' },
  ],
  faq: [
    {
      otazka: '¿Puedo subir la renta en un contrato de duración determinada?',
      odpoved: 'Sí. El procedimiento del § 2249 y la cláusula de inflación funcionan igual en el arrendamiento de duración determinada que en el indefinido. La única diferencia es que, con un contrato corto de un año, normalmente compensa esperar y pactar la nueva renta directamente en el siguiente contrato.',
    },
    {
      otazka: '¿Tiene que estar de acuerdo el inquilino con la subida?',
      odpoved: 'No puedes subirle la renta de forma unilateral. Pero si en dos meses no responde a tu propuesta escrita dando su consentimiento, tienes otros tres meses para pedir al tribunal que fije él mismo la renta. El tribunal la fijará hasta el nivel habitual en la zona.',
    },
    {
      otazka: '¿Cada cuánto puedo subir la renta?',
      odpoved: 'Una propuesta presentada antes de que pase un año desde la última subida no se tiene en cuenta. En la práctica, pues, una vez cada doce meses, y siempre solo hasta el tope del veinte por ciento sumando los últimos tres años.',
    },
    {
      otazka: '¿Y si el inquilino no reacciona a la propuesta?',
      odpoved: 'El silencio se considera desacuerdo, no consentimiento. Pasados los dos meses, empieza a correr el plazo de tres meses para acudir al tribunal. Si lo dejas pasar, tienes que empezar de nuevo con una nueva propuesta.',
    },
    {
      otazka: '¿Rige el tope del 20 % también con una cláusula de inflación?',
      odpoved: 'No. El tope va ligado al procedimiento legal. Si en el contrato tenéis pactado cómo cambia la renta, se sigue el contrato y el § 2249 no se aplica. Por eso una cláusula bien redactada es más ventajosa para el arrendador.',
    },
  ],
  zdroje: ['§ 2249 y § 2250 del Código Civil', 'Decreto del Gobierno n.º 453/2013 Col.'],
}

export default function ZvyseniNajmu() {
  return (
    <>
      <Perex>
        La renta no se sube escribiéndole al inquilino una cantidad más alta en el siguiente recibo.
        Todo depende de una sola cosa: si tienes una cláusula de inflación (inflační doložka) en el
        contrato. Si no la tienes, rige el procedimiento exacto del Código Civil, con sus plazos, su
        tope y sus consecuencias si lo incumples.
      </Perex>

      <Shrnuti>
        <li>La cláusula de inflación del contrato prevalece sobre la ley y no tiene el tope del veinte por ciento.</li>
        <li>Sin cláusula necesitas una propuesta escrita, dos meses para la respuesta y paciencia: la nueva renta rige como pronto desde el tercer mes.</li>
        <li>La subida, sumada a las subidas de los últimos tres años, no puede superar el 20 %.</li>
        <li>Una nueva propuesta solo puedes presentarla un año después de la anterior.</li>
        <li>Los anticipos por servicios no tienen que ver con la renta y se cambian por separado.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Cuándo puedo subir la renta</H2>
      <P>
        Todo depende de lo que diga tu contrato. Hay tres posibilidades y cada una lleva a un sitio distinto.
      </P>
      <Tabulka
        hlavicka={['Qué dice el contrato', 'Qué rige', 'Cuánto tarda']}
        radky={[
          ['Cláusula de inflación', 'Se sigue la cláusula; el procedimiento legal no se aplica', 'Notificación y listo'],
          ['Nada sobre subidas', 'Rige el § 2249: propuesta, plazos, tope del 20 %', 'Al menos 3 meses'],
          ['Las subidas están excluidas', 'No puedes subirla unilateralmente, solo por acuerdo', 'Según el acuerdo'],
        ]}
      />
      <P>
        Ojo con algo que muchos arrendadores pasan por alto: la cláusula de subida no tiene por qué
        llevar el título de «cláusula de inflación». Basta cualquier frase sobre cómo cambia la renta con
        el tiempo, y ya se sigue esa frase.
      </P>

      <H2 id="dolozka">Cláusula de inflación: cómo redactarla y cómo calcular con ella</H2>
      <P>
        La cláusula de inflación es el camino más limpio. El inquilino sabe de antemano lo que le espera,
        tú no tienes que negociar nada y no te afecta el tope del veinte por ciento. Una cláusula bien
        redactada siempre nombra cuatro cosas.
      </P>
      <Seznam>
        <Polozka><strong>Según qué</strong> se sube: lo más habitual, según el índice de precios al consumo que publica la Oficina Checa de Estadística (Český statistický úřad, ČSÚ).</Polozka>
        <Polozka><strong>De qué periodo</strong> se toma el índice: normalmente la tasa de inflación del año natural anterior.</Polozka>
        <Polozka><strong>Desde cuándo</strong> rige la nueva cantidad: desde enero o desde el aniversario del contrato.</Polozka>
        <Polozka><strong>Cómo se comunica al inquilino</strong>: por escrito, indicando el cálculo.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          «La renta se incrementará cada año a 1 de enero en la tasa de inflación expresada como el
          incremento del índice medio de precios al consumo del año natural anterior, publicada por la
          Oficina Checa de Estadística. El arrendador comunicará por escrito al arrendatario el nuevo
          importe de la renta a más tardar el 31 de enero, incluido el cálculo. Si no se produce dicha
          comunicación, la renta permanecerá sin cambios».
        </p>
      </Ramecek>
      <Ramecek druh="priklad">
        <p>
          Renta de 20.000 CZK, inflación del año anterior del 3,1 % (la cifra es solo ilustrativa; la
          real la publica la ČSÚ). La nueva renta es 20.000 × 1,031 = <strong>20.620 CZK</strong>.
        </p>
        <p>
          Los anticipos por servicios no cambian con esto: se rigen por el consumo real, no por la inflación.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Una cláusula que solo dice «la renta subirá cada año con la inflación» suele ser en la práctica
          fuente de disputas: no está claro de qué inflación se trata, de qué periodo ni desde cuándo rige
          la nueva renta. En caso de disputa, una cláusula poco clara se interpreta más bien a favor del
          inquilino como parte más débil.
        </p>
      </Ramecek>

      <H2 id="postup">El procedimiento del § 2249 paso a paso</H2>
      <P>
        ¿No tienes cláusula? La ley no te permite subir la renta de forma unilateral, pero te da un camino
        para llegar a una renta más alta incluso sin el consentimiento del inquilino. Solo que lleva
        tiempo y tiene reglas.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Averigua la renta comparable.</strong> Solo puedes proponer, como máximo, la cantidad
          habitual en ese lugar y momento para pisos comparables. El criterio de comparabilidad lo describe
          el Decreto del Gobierno n.º 453/2013 Col.; en la práctica basta con imprimir tres ofertas actuales
          de la misma zona, tamaño y estado y adjuntarlas a la propuesta.
        </Polozka>
        <Polozka>
          <strong>Redacta una propuesta escrita.</strong> Debe indicar claramente el <em>importe concreto</em> de
          la nueva renta y acreditar que se cumplen las condiciones. Una propuesta que no indica el importe o
          no acredita las condiciones no se tiene en cuenta, así que no pone en marcha ningún plazo.
        </Polozka>
        <Polozka>
          <strong>Entrégala de forma demostrable.</strong> Por correo certificado, por buzón de datos (datová
          schránka) o contra firma. Desde la entrega corren todos los plazos, así que necesitas saber
          exactamente cuándo llegó.
        </Polozka>
        <Polozka>
          <strong>Espera dos meses.</strong> Es el tiempo que tiene el inquilino para responder por escrito.
          Si está de acuerdo, la nueva renta rige a partir del tercer mes natural después de recibir la propuesta.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          La propuesta le llega al inquilino el 10 de febrero. El plazo para responder corre hasta el 10 de abril.
          Si está de acuerdo, la nueva renta rige <strong>desde el 1 de mayo</strong>, es decir, desde el tercer
          mes natural después de recibir la propuesta. Desde la propuesta hasta el primer pago más alto pasa
          casi un trimestre.
        </p>
      </Ramecek>

      <H2 id="strop">El tope del 20 % en tres años y la regla de una vez al año</H2>
      <P>
        Dos límites que se pasan por alto con más frecuencia:
      </P>
      <Seznam>
        <Polozka>
          <strong>La subida propuesta, sumada a las subidas de los últimos tres años, no puede superar el 20 %.</strong>{' '}
          El objetivo es evitar que se atraiga al inquilino con una renta baja y luego se la disparen de golpe.
        </Polozka>
        <Polozka>
          <strong>Una propuesta presentada antes de que pase un año desde la última subida no se tiene en cuenta.</strong>{' '}
          Así que puedes subirla como máximo una vez cada doce meses.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          La renta es de 20.000 CZK. Hace dos años la subiste desde 18.000 CZK. Por seguridad, calcula el tope
          del 20 % sobre la renta anterior a esa subida: 18.000 × 1,2 = 21.600 CZK. Así que este año puedes proponer
          como máximo <strong>21.600 CZK</strong>, y solo si eso es lo que se paga por pisos comparables de la zona.
        </p>
        <p>
          Dentro de un año, aquella subida antigua dejará de contar en la ventana de tres años y el margen
          volverá a abrirse.
        </p>
      </Ramecek>

      <H2 id="soud">Si el inquilino no está de acuerdo o no contesta</H2>
      <P>
        El silencio no es consentimiento. Si en dos meses el inquilino no te comunica por escrito que está
        de acuerdo, tienes <strong>otros tres meses</strong> para pedir al tribunal que fije la renta.
        El tribunal la fijará hasta el nivel habitual en la zona, y su resolución tiene efecto retroactivo.
      </P>
      <P>
        El plazo de tres meses es de caducidad. Si lo dejas pasar, todo el procedimiento vuelve a empezar
        con una nueva propuesta, y mientras tanto también corre la regla del año.
      </P>
      <Ramecek druh="pozor">
        <p>
          Nunca subas la renta simplemente enviando un recibo más alto. El inquilino seguirá pagándote la
          cantidad original con todo derecho y la diferencia no podrás reclamársela. Peor aún: se crea la
          apariencia de una deuda en la que podrías basar una rescisión nula del arrendamiento.
        </p>
      </Ramecek>

      <H2 id="zalohy">Los anticipos por servicios se cambian de otra forma</H2>
      <P>
        Los anticipos por agua, calefacción o electricidad (zálohy na služby) no tienen que ver con la
        subida de la renta. Puedes cambiarlos por separado cuando cambia el precio del servicio, el consumo
        o el número de personas en el piso; típicamente, tras una liquidación que muestra que el anticipo
        actual no bastaba. Basta con notificar el cambio por escrito y justificarlo, normalmente remitiendo
        precisamente a la última liquidación.
      </P>
      <P>
        Lo explico en detalle en el artículo <OdkazClanek slug="vyuctovani-sluzeb">Liquidación de servicios</OdkazClanek>,
        donde también están los plazos y la penalización por retraso. Lo práctico es anotar el nuevo importe
        de los anticipos en la <OdkazClanek slug="evidencni-list">hoja de registro</OdkazClanek> (evidenční list),
        que se puede cambiar sin adenda al contrato.
      </P>

      <H2 id="chyby">Cinco errores por los que la subida no vale</H2>
      <Seznam cislovany>
        <Polozka><strong>Una propuesta sin cantidad concreta.</strong> «Subo según la inflación» no basta: tiene que haber una cifra.</Polozka>
        <Polozka><strong>Renta comparable sin acreditar.</strong> Sin documentación, la propuesta no se tiene en cuenta.</Polozka>
        <Polozka><strong>Una subida por encima del tope.</strong> El veinte por ciento se cuenta sobre tres años hacia atrás, no sobre uno.</Polozka>
        <Polozka><strong>Dos propuestas seguidas.</strong> Antes de un año desde la subida anterior, la propuesta no se tiene en cuenta.</Polozka>
        <Polozka><strong>Entrega sin acreditar.</strong> Un correo electrónico sin confirmación no se sostiene ante un tribunal y los plazos no te corren.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio guarda en cada inmueble el historial de la renta según los contratos. Cuando anotas un
          nuevo importe desde una fecha concreta, los pagos mensuales se recalculan solos: los meses
          anteriores se quedan con la cantidad original y los nuevos se calculan con la nueva. No tienes
          que reescribir nada hacia atrás ni recordar desde cuándo rige qué. Desde el mismo sitio sacas
          también la base para la liquidación o para tu contable.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 de octubre de 2026" zdroje={META.zdroje} />
    </>
  )
}
