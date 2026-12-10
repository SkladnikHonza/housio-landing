import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'rozkaz-k-vyklizeni',
  nadpis: 'Orden de desalojo en Chequia: saca al exinquilino en semanas, no en un año',
  perex: 'Desde 2026 el juzgado puede ordenar el desalojo de un piso sin vista. Cuándo es posible, qué requerimiento enviar 14 días antes, qué adjuntar a la demanda y qué pasa si el inquilino presenta oposición.',
  tema: 'problemy',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-to-je', nadpis: 'Qué es la orden de desalojo' },
    { id: 'kdy', nadpis: 'Cuándo puedes usarla y cuándo no' },
    { id: 'vyzva', nadpis: 'Paso 1: el requerimiento de desalojo' },
    { id: 'navrh', nadpis: 'Paso 2: la solicitud al juzgado' },
    { id: 'lhuta', nadpis: 'Paso 3: 15 días para el inquilino' },
    { id: 'odpor', nadpis: 'Si el inquilino presenta oposición' },
    { id: 'chyby', nadpis: 'Errores por los que no saldrá bien' },
  ],
  faq: [
    {
      otazka: '¿Desde cuándo existe la orden de desalojo?',
      odpoved: 'Desde el 1 de enero de 2026, cuando la introdujo en el Código Procesal Civil una reforma. El juzgado la dicta sin vista, solo con base en los documentos que adjuntes a la solicitud.',
    },
    {
      otazka: '¿Con cuántos días de antelación tengo que enviar el requerimiento de desalojo?',
      odpoved: 'Debes enviar al inquilino un requerimiento por escrito al menos 14 días antes de presentar la solicitud al juzgado, a su dirección para notificaciones o a la última dirección conocida. Sin él, el juzgado no dicta la orden.',
    },
    {
      otazka: '¿Qué pasa si el inquilino presenta oposición?',
      odpoved: 'Con la oposición la orden queda anulada por completo y el juzgado tramita el asunto de forma ordinaria, con vista oral. El inquilino no tiene que motivar la oposición. El procedimiento se alarga, pero el juzgado tiene un plazo de seis meses desde su inicio para resolver.',
    },
    {
      otazka: '¿Puedo usar la orden de desalojo si el inquilino ha impugnado el preaviso ante el juzgado?',
      odpoved: 'No. Mientras está en curso el procedimiento sobre la legitimidad del preaviso, el juzgado no dicta la orden, porque la terminación del arrendamiento está en disputa. Tienes que esperar al resultado o presentar una demanda ordinaria de desalojo.',
    },
    {
      otazka: '¿Puedo reclamar también la renta impagada con la orden?',
      odpoved: 'No, la orden solo resuelve el desalojo del piso. La renta impagada y la compensación por usar el piso sin título legal las reclamas por separado, normalmente con una demanda de pago y un requerimiento de pago (platební rozkaz).',
    },
  ],
  zdroje: [
    'Ley n.º 99/1963 Col., Código Procesal Civil, en su versión vigente desde el 1 de enero de 2026',
    '§ 2286 y ss. del Código Civil',
  ],
}

export default function RozkazKVyklizeni() {
  return (
    <>
      <Perex>
        El arrendamiento ha terminado, el plazo de preaviso ha pasado y el inquilino sigue viviendo
        allí. Antes te esperaba una demanda, vistas, recursos y un año de espera durante el cual
        pagabas la hipoteca y el fondo de reparaciones de un piso en el que no podías entrar. Desde
        enero de 2026 hay un atajo: la orden de desalojo (rozkaz k vyklizení).
      </Perex>

      <Shrnuti>
        <li>El juzgado dicta la orden de desalojo sin vista cuando el arrendamiento ha terminado de forma demostrable.</li>
        <li>Al menos 14 días antes de la solicitud debes enviar al inquilino un requerimiento de desalojo por escrito.</li>
        <li>El inquilino tiene 15 días desde la notificación: mudarse o presentar oposición.</li>
        <li>Sin oposición, la orden es un título ejecutivo. Con oposición, se pasa a una vista ordinaria.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">Qué es la orden de desalojo</H2>
      <P>
        Es el equivalente del requerimiento de pago, solo que en lugar de dinero ordena abandonar el
        piso. El juzgado la dicta únicamente con base en los documentos que adjuntes, sin vista oral
        y sin práctica de pruebas. La orden se notifica al inquilino en mano y le da a elegir: mudarse
        en 15 días o, en el mismo plazo, presentar oposición (odpor).
      </P>
      <Tabulka
        hlavicka={['', 'Demanda ordinaria de desalojo', 'Orden de desalojo']}
        radky={[
          ['Vista en el juzgado', 'sí, a menudo varias', 'no'],
          ['Pruebas', 'testigos, documentos, declaraciones', 'solo los documentos adjuntos'],
          ['Tiempo típico hasta una resolución firme', 'de meses a un año', 'semanas, si no hay oposición'],
          ['Qué debe hacerse antes', 'requerimiento por las costas procesales', 'requerimiento por escrito al menos 14 días antes'],
        ]}
      />

      <H2 id="kdy">Cuándo puedes usarla y cuándo no</H2>
      <P>La orden es solo para el caso en que <strong>el arrendamiento ya ha terminado válidamente</strong> y aun así el exinquilino se queda:</P>
      <Seznam>
        <Polozka>ha vencido el plazo por el que se firmó el contrato y has requerido al inquilino que se vaya,</Polozka>
        <Polozka>ha terminado el plazo de preaviso tras tu preaviso,</Polozka>
        <Polozka>ha vencido el plazo tras un preaviso sin plazo de preaviso por incumplimiento grave, por ejemplo una deuda de tres meses,</Polozka>
        <Polozka>el arrendamiento terminó de mutuo acuerdo y el inquilino no respetó la fecha de salida.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          El juzgado <strong>no dicta</strong> la orden cuando la terminación del arrendamiento está en
          disputa. Típicamente, cuando el inquilino ha impugnado ante el juzgado la legitimidad del
          preaviso, o cuando de los documentos no queda claro que el arrendamiento haya terminado de
          verdad. Por eso todo depende de un preaviso impecable. Sus requisitos los analizo en el
          artículo sobre el <OdkazClanek slug="vypoved-z-najmu">preaviso de arrendamiento</OdkazClanek>.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Cuidado con los contratos de duración determinada. Si el plazo vence y el inquilino sigue
          viviendo allí tres meses sin que le hayas requerido que se vaya, el arrendamiento se renueva
          solo. Entonces no tienes ningún arrendamiento terminado y no obtendrás la orden.
        </p>
      </Ramecek>

      <H2 id="vyzva">Paso 1: el requerimiento de desalojo</H2>
      <P>
        Al menos <strong>14 días antes de presentar la solicitud</strong>, envía al exinquilino un
        requerimiento por escrito (výzva k vyklizení) para que deje el piso. Sin él, el juzgado no dicta la orden.
      </P>
      <Seznam>
        <Polozka>Envíalo a la <strong>dirección para notificaciones</strong> que te haya comunicado el inquilino o a la última dirección conocida.</Polozka>
        <Polozka>Por correo certificado con acuse de recibo o por buzón de datos (datová schránka). Necesitas un justificante del envío y la fecha.</Polozka>
        <Polozka>Indica el piso, el motivo y la fecha de terminación del arrendamiento, el plazo para desalojar y para entregar las llaves.</Polozka>
        <Polozka>Añade la advertencia de que, en caso contrario, solicitarás una orden de desalojo.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          <em>«El arrendamiento del piso n.º 12 del edificio Dlouhá 8, Ostrava, terminó el 31 de enero
          de 2027 por vencimiento del plazo de preaviso. Le requiero para que desaloje el piso y me
          entregue las llaves a más tardar el 15 de febrero de 2027. Si no lo hace, presentaré ante el
          juzgado una solicitud de orden de desalojo.»</em>
        </p>
      </Ramecek>

      <H2 id="navrh">Paso 2: la solicitud al juzgado</H2>
      <P>
        La solicitud se presenta ante el <strong>juzgado de distrito (okresní soud) del lugar donde está
        el piso</strong>. Como el juzgado decide solo con los documentos, no puede faltar nada:
      </P>
      <Seznam cislovany>
        <Polozka><strong>El contrato de arrendamiento</strong>, con sus adendas.</Polozka>
        <Polozka><strong>La prueba de la terminación del arrendamiento:</strong> el preaviso con acuse de recibo, el acuerdo de terminación o el contrato de duración determinada con el requerimiento de salida.</Polozka>
        <Polozka><strong>El requerimiento de desalojo</strong>, con la prueba de que se envió al menos 14 días antes de la solicitud.</Polozka>
        <Polozka><strong>Un extracto del catastro (výpis z katastru nemovitostí)</strong> que acredite que eres el propietario.</Polozka>
      </Seznam>
      <P>
        El juzgado puede dictar la orden aunque no la pidas expresamente en la demanda de desalojo, si
        los documentos bastan. Aun así, conviene escribirlo en la solicitud.
      </P>

      <H2 id="lhuta">Paso 3: 15 días para el inquilino</H2>
      <P>
        La orden se notifica en mano. Desde la notificación, el exinquilino tiene 15 días para
        desalojar el piso o presentar oposición.
      </P>
      <Seznam>
        <Polozka>
          <strong>Se muda:</strong> recibe el piso con un acta de entrega y fotos. Tienes un modelo en
          el artículo sobre el <OdkazClanek slug="predavaci-protokol">acta de entrega</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>No reacciona:</strong> la orden adquiere firmeza y es un título ejecutivo. Presentas una
          solicitud de ejecución mediante desalojo y el piso lo desaloja un agente judicial de ejecución (soudní exekutor).
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Ni siquiera con una orden firme en la mano desalojes por tu cuenta. Cambiar la cerradura o
          sacar las cosas es tomarse la justicia por su mano, algo prohibido. El desalojo lo lleva a cabo el agente de ejecución.
        </p>
      </Ramecek>

      <H2 id="odpor">Si el inquilino presenta oposición</H2>
      <P>
        La oposición no tiene que estar motivada, y con ella la orden cae por completo. El juzgado
        tramita entonces el asunto de forma ordinaria, con vista oral. Pero la reforma también ha
        acelerado esto: la resolución sobre el fondo debe llegar en seis meses desde el inicio del
        procedimiento, y a petición de las partes solo se puede aplazar una vez.
      </P>
      <P>
        No has perdido nada. Los documentos que adjuntaste te servirán también en el procedimiento
        ordinario. Por eso conviene preparar la solicitud con cuidado desde el principio.
      </P>

      <H2 id="chyby">Errores por los que no saldrá bien</H2>
      <Seznam>
        <Polozka>el requerimiento se envió menos de 14 días antes de la solicitud, o no se puede demostrar cuándo se envió,</Polozka>
        <Polozka>el preaviso no informa del derecho a presentar objeciones y, por eso, el arrendamiento no terminó,</Polozka>
        <Polozka>en un arrendamiento de duración determinada falta el requerimiento de salida y el arrendamiento se renovó,</Polozka>
        <Polozka>falta el extracto del catastro o una adenda que cambió las partes del contrato,</Polozka>
        <Polozka>el inquilino ya ha impugnado el preaviso ante el juzgado.</Polozka>
      </Seznam>
      <P>
        La orden no resuelve la renta impagada. Cómo actuar con la deuda desde el primer recordatorio
        lo explico en el artículo sobre el <OdkazClanek slug="neplatici-najemnik">inquilino moroso</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          Para la solicitud necesitas tener juntos el contrato, el preaviso y el resumen de la deuda. En
          Housio tienes en cada piso el contrato, los documentos y los pagos mes a mes, así que no buscas
          la documentación para el juzgado en los correos, sino que la descargas en un solo lugar.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 de diciembre de 2026" zdroje={META.zdroje} />
    </>
  )
}
