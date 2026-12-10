import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'trvaly-pobyt-najemnika',
  nadpis: 'Residencia permanente del inquilino en Chequia: si puede tenerla, quién consta y cómo anularla',
  perex: 'El inquilino puede registrar su residencia permanente en el piso aunque tú no des tu consentimiento: le basta el contrato de arrendamiento. Qué significa para ti, cómo averiguar quién consta en la dirección y cómo anular la residencia permanente de un antiguo inquilino que se mudó y no la cambió.',
  tema: 'kdo-bydli',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-znamena', nadpis: 'Qué significa la residencia permanente y qué no' },
    { id: 'prihlaseni', nadpis: 'El registro: basta el contrato de arrendamiento' },
    { id: 'kdo-je-hlasen', nadpis: 'Cómo averiguar quién consta en la dirección' },
    { id: 'zruseni', nadpis: 'Anular la residencia permanente tras el fin del alquiler' },
    { id: 'posta-exekutor', nadpis: 'Correo y agente ejecutor en la dirección del antiguo inquilino' },
    { id: 'smlouva', nadpis: 'Qué pactar en el contrato' },
  ],
  faq: [
    {
      otazka: '¿Puede el inquilino registrar su residencia permanente sin el consentimiento del casero?',
      odpoved: 'Sí. En la oficina de registro le basta con presentar un documento que acredite su derecho a usar el piso, normalmente el contrato de arrendamiento. Tu consentimiento solo lo necesita quien no tiene ese documento, por ejemplo la pareja del inquilino que no figura en el contrato.',
    },
    {
      otazka: '¿Da la residencia permanente al inquilino derecho a vivir en el piso?',
      odpoved: 'No. La ley del registro de población dice expresamente que del registro de la residencia permanente no se deriva ningún derecho sobre el inmueble ni frente a su propietario. Si puede vivir en el piso lo decide el contrato de arrendamiento, no un dato del registro de población.',
    },
    {
      otazka: '¿Cómo averiguo quién tiene la residencia permanente en mi piso?',
      odpoved: 'Con una solicitud por escrito en la oficina de registro, es decir, en el ayuntamiento que corresponde a la dirección del edificio. La oficina comunica al propietario del inmueble el nombre y la fecha de nacimiento de los ciudadanos checos registrados en la dirección. La tasa es de 30 CZK por la primera página del extracto y 10 CZK por cada página adicional. Pero el registro asigna la residencia al edificio, no a un piso concreto.',
    },
    {
      otazka: '¿Cuánto cuesta anular la residencia permanente de un antiguo inquilino?',
      odpoved: 'La tasa administrativa es de 100 CZK por cada persona incluida en la solicitud. La solicitud la presentas en la oficina de registro y tienes que acreditar que el alquiler terminó y que la persona realmente no usa el piso.',
    },
    {
      otazka: '¿Puede el agente ejecutor embargar mis cosas en un piso donde el deudor tiene la residencia permanente?',
      odpoved: 'El agente ejecutor puede inventariar bienes muebles en el lugar donde se encuentra el deudor. Si inventaría tus cosas, tienes 30 días desde que te enteraste del inventario para pedir que se excluyan. La propiedad la acreditas, por ejemplo, con un contrato de compraventa o una factura.',
    },
    {
      otazka: '¿Puedo prohibir al inquilino en el contrato que registre su residencia permanente?',
      odpoved: 'De forma eficaz, no. Para el registro, la oficina solo necesita un documento que acredite el derecho a usar el piso, y eso es el contrato de arrendamiento. Es más sensato pactar que el inquilino, al terminar el alquiler, registre sin demora su residencia en otro sitio.',
    },
  ],
  zdroje: [
    '§ 10 y § 12 de la Ley n.º 133/2000 Col., del registro de población',
    'Ley n.º 634/2004 Col., de tasas administrativas (tasa por la anulación del dato del lugar de residencia permanente)',
    'Portal de la Administración Pública (Portál veřejné správy): comunicación de datos a solicitud del propietario del inmueble; anulación del dato del lugar de residencia permanente a solicitud',
    '§ 68 de la Ley n.º 120/2001 Col., Código de Ejecución',
  ],
}

export default function TrvalyPobytNajemnika() {
  return (
    <>
      <Perex>
        El inquilino se mudó hace un año, pero a la dirección del piso le siguen llegando cartas del
        banco y un día llamó a la puerta un agente ejecutor. La residencia permanente es una de las
        cosas peor entendidas del alquiler: los caseros le tienen más miedo del necesario y, sin
        embargo, se olvidan de resolverla al terminar el alquiler. Qué significa de verdad la
        residencia permanente, quién puede tenerla y cómo quitársela de encima.
      </Perex>

      <Shrnuti>
        <li>La residencia permanente (trvalý pobyt) es un dato del registro. No da al inquilino ningún derecho a quedarse en el piso.</li>
        <li>Para registrarla le basta el contrato de arrendamiento; no necesita tu consentimiento.</li>
        <li>Quién consta en la dirección te lo comunica, a solicitud por escrito, la oficina de registro. Pero el registro se lleva por edificio, no por piso.</li>
        <li>Tras el fin del alquiler puedes solicitar la anulación de la residencia permanente. La tasa es de 100 CZK por persona.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-znamena">Qué significa la residencia permanente y qué no</H2>
      <P>
        La residencia permanente es la dirección que un ciudadano tiene inscrita en el registro de
        población. Las autoridades notifican a esa dirección y según ella se determina, por ejemplo,
        la oficina competente o la sección electoral. Cada persona puede tener un solo lugar de
        residencia permanente, y debe estar en un edificio con número de inscripción o de registro
        destinado a vivienda, alojamiento o recreo.
      </P>
      <P>
        Para el casero, lo más importante es una frase de la ley. El <Zakon>§ 10, apartado 2</Zakon>, de
        la ley del registro de población dice que del registro de la residencia permanente <strong>no se
        deriva ningún derecho sobre el inmueble ni frente a su propietario</strong>.
      </P>
      <Tabulka
        hlavicka={['La residencia permanente del inquilino…', 'Sí o no']}
        radky={[
          ['le da derecho a vivir en el piso tras el fin del alquiler', 'no, eso lo decide solo el contrato de arrendamiento'],
          ['te impide vender el piso o volver a alquilarlo', 'no'],
          ['significa que respondes de sus deudas', 'no'],
          ['atrae a la dirección su correo, cartas oficiales y, en su caso, al agente ejecutor', 'sí'],
          ['desaparece sola cuando el inquilino se muda', 'no, hasta que se registre en otro sitio o la anules tú'],
        ]}
      />
      <P>
        El miedo a que un inquilino con residencia permanente «no se pueda desalojar» es, por tanto,
        infundado. Si el alquiler termina y el inquilino no se va, lo resuelves igual que con cualquier
        otra persona, por ejemplo con una <OdkazClanek slug="rozkaz-k-vyklizeni">orden de desalojo</OdkazClanek>.
        La residencia permanente no cambia nada.
      </P>

      <H2 id="prihlaseni">El registro: basta el contrato de arrendamiento</H2>
      <P>
        Quien registra su residencia permanente en la oficina de registro (ohlašovna) debe acreditar
        que tiene derecho sobre el piso. Según el <Zakon>§ 10, apartado 6</Zakon>, hay tres
        posibilidades:
      </P>
      <Seznam>
        <Polozka><strong>es el propietario</strong>, algo que la oficina puede comprobar en el catastro,</Polozka>
        <Polozka>
          <strong>tiene un documento que acredita su derecho a usar el piso</strong>; en el caso del
          inquilino, un <OdkazHeslo slug="najemni-smlouva">contrato de arrendamiento</OdkazHeslo> válido,
        </Polozka>
        <Polozka>
          <strong>tiene el consentimiento de la persona autorizada</strong>, con firma legalizada o
          confirmado directamente en el formulario de registro ante el funcionario.
        </Polozka>
      </Seznam>
      <P>
        Así que el inquilino que figura en el contrato se registra solo y no tiene que preguntarte. Tu
        consentimiento no hace falta. Es distinto con las personas que no figuran en el contrato, por
        ejemplo la pareja o un hijo adulto del inquilino. Esas necesitan el consentimiento de la
        «persona autorizada», y para este fin lo es también el propio inquilino, porque usa el piso
        legítimamente.
      </P>
      <Ramecek druh="pozor">
        <p>
          Por eso puede ocurrir que en la dirección de tu piso conste alguien de quien no sabes nada. La
          ley obliga a la oficina de registro a comunicar al propietario del inmueble, en 15 días, el
          cambio en el número de personas registradas con el consentimiento de la persona autorizada.
          Pero el registro asigna la residencia al edificio, no al piso, y quien en un bloque de pisos
          solo es dueño de una vivienda, en la práctica a menudo no se entera del registro.
        </p>
      </Ramecek>
      <P>
        Quién puede vivir en el piso con el inquilino y cuándo debe comunicártelo lo analiza el
        artículo <OdkazClanek slug="clenove-domacnosti">Quién puede vivir en el piso</OdkazClanek>. La
        obligación de comunicarlo según el Código Civil rige con independencia de si esa persona ha
        registrado su residencia permanente.
      </P>

      <H2 id="kdo-je-hlasen">Cómo averiguar quién consta en la dirección</H2>
      <P>
        El propietario del inmueble puede pedir por escrito a la oficina de registro que le comunique
        quién tiene la residencia permanente en la dirección del inmueble (<Zakon>§ 10, apartado 8</Zakon>).
        La oficina de registro es el ayuntamiento que corresponde a la dirección del edificio; en las
        ciudades más grandes, la oficina del distrito municipal.
      </P>
      <Seznam>
        <Polozka><strong>Forma:</strong> solicitud libre por escrito con el nombre, la fecha de nacimiento y la dirección del solicitante y la indicación de la oficina de registro.</Polozka>
        <Polozka><strong>Presentación:</strong> en persona, por correo postal, por buzón de datos (datová schránka) o por correo electrónico con firma electrónica reconocida.</Polozka>
        <Polozka><strong>Acreditar la propiedad:</strong> no hace falta si la oficina la comprueba gratis en el catastro.</Polozka>
        <Polozka><strong>Qué recibes:</strong> nombre, apellidos y fecha de nacimiento de cada ciudadano checo registrado.</Polozka>
        <Polozka><strong>Tasa:</strong> 30 CZK por la primera página del extracto y 10 CZK por cada página adicional empezada.</Polozka>
        <Polozka><strong>Entrega:</strong> el extracto enviado por correo se entrega en mano al destinatario.</Polozka>
      </Seznam>
      <H3>La trampa: el registro conoce el edificio, no el piso</H3>
      <P>
        Hoy la residencia permanente se registra en la dirección del edificio, no en una vivienda
        concreta. En una casa unifamiliar es sencillo. Pero en un piso de un bloque, el extracto muestra
        a todos los registrados en todo el edificio y, según el Defensor del Pueblo, que advirtió del
        problema en enero de 2026, en la práctica solo puede pedir el extracto de un bloque de pisos el
        representante de la <OdkazHeslo slug="svj">comunidad de propietarios</OdkazHeslo> (SVJ). El
        propietario de una vivienda a menudo no llega por sí mismo a sus datos.
      </P>
      <P>
        El Ministerio de Hacienda y el Ministerio de Desarrollo Regional preparan la introducción de
        una unidad de registro propia, «piso», en el registro de direcciones, gracias a la cual se podría
        registrar la residencia en un piso concreto. Pero a finales de 2026 no está en funcionamiento y
        no se conoce la fecha. Hasta entonces, el mejor camino es ponerse de acuerdo con la junta de la
        comunidad o preguntar directamente en la oficina de registro cómo proceden con vuestro edificio.
      </P>
      <Ramecek druh="pozor">
        <p>
          El extracto solo incluye a <strong>ciudadanos checos</strong>. Si en la dirección constan
          extranjeros, la oficina de registro no lo sabe. Para eso tienes que dirigirte al Departamento
          de Política de Asilo y Migración (odbor azylové a migrační politiky) del Ministerio del
          Interior.
        </p>
      </Ramecek>

      <H2 id="zruseni">Anular la residencia permanente tras el fin del alquiler</H2>
      <P>
        La residencia permanente no «se da de baja». Se extingue cuando la persona se registra en otra
        dirección. Si el antiguo inquilino no lo hace, seguirá registrado en tu piso aunque pasen años.
        Entonces puedes presentar una solicitud de anulación del dato del lugar de residencia permanente
        según el <Zakon>§ 12 de la ley del registro de población</Zakon>.
      </P>
      <H3>Deben cumplirse las dos condiciones a la vez</H3>
      <Seznam cislovany>
        <Polozka><strong>El derecho de uso se ha extinguido</strong>, es decir, el alquiler terminó (por vencimiento del plazo, por resolución, por acuerdo).</Polozka>
        <Polozka><strong>La persona realmente no usa el piso</strong>: no vive allí ni tiene allí sus cosas.</Polozka>
      </Seznam>
      <P>
        La solicitud puede presentarla el propietario del piso o del edificio. Las dos condiciones
        tienes que <strong>acreditarlas tú</strong>; la oficina de registro no las averigua por su
        cuenta. Decide en un procedimiento administrativo y el antiguo inquilino es parte en él.
      </P>
      <H3>Qué adjuntar</H3>
      <Seznam>
        <Polozka>
          un documento del fin del alquiler: un contrato por tiempo determinado ya vencido, una
          <OdkazClanek slug="vypoved-z-najmu"> carta de resolución</OdkazClanek> entregada o un acuerdo
          de terminación del alquiler,
        </Polozka>
        <Polozka>
          una prueba de que no usa el piso: el <OdkazClanek slug="predavaci-protokol">acta de
          entrega</OdkazClanek> firmada con las llaves devueltas, un nuevo contrato de arrendamiento con
          otra persona o, en su caso, declaraciones juradas de los vecinos o del nuevo inquilino,
        </Polozka>
        <Polozka>un documento de propiedad, si la oficina no puede comprobarla gratis en el catastro,</Polozka>
        <Polozka>la tasa administrativa de <strong>100 CZK por cada persona</strong> incluida en la solicitud.</Polozka>
      </Seznam>
      <P>
        Si la oficina de registro estima la solicitud, traslada la residencia permanente de esa persona
        a la dirección de la sede de la oficina, con la indicación «dirección de la oficina». Las
        notificaciones oficiales las recoge entonces allí. La solicitud se puede presentar en cualquier
        momento; no hay plazo.
      </P>
      <Ramecek druh="priklad">
        <p>
          El alquiler del piso terminó el 31 de mayo; el inquilino y su pareja entregaron las llaves y
          firmaron el acta de entrega. En septiembre descubres que los dos siguen registrados en la
          dirección. Presentas una sola solicitud para ambas personas, adjuntas el contrato por tiempo
          determinado hasta el 31 de mayo, el acta de entrega y el nuevo contrato de arrendamiento desde
          junio. Pagas una tasa de 200 CZK.
        </p>
      </Ramecek>

      <H2 id="posta-exekutor">Correo y agente ejecutor en la dirección del antiguo inquilino</H2>
      <P>
        Mientras no anules la residencia permanente, la dirección de tu piso es, para las autoridades,
        los bancos y los acreedores, la dirección de esa persona. En la práctica significa:
      </P>
      <Seznam>
        <Polozka>
          <strong>Cartas en el buzón.</strong> No abras ni tires el correo ajeno. Devuélvelo con la nota
          «el destinatario se ha mudado» o «destinatario desconocido».
        </Polozka>
        <Polozka>
          <strong>El agente ejecutor.</strong> El agente ejecutor judicial (soudní exekutor) puede
          inventariar bienes muebles allí donde se encuentra el deudor, y la residencia permanente es
          su primera pista. No te quitará el piso, pero sí puede inventariar los muebles y
          electrodomésticos que son tuyos.
        </Polozka>
        <Polozka>
          <strong>Defensa:</strong> si el agente ejecutor inventaría tus cosas, le presentas una solicitud
          de exclusión del bien del inventario en <strong>30 días</strong> desde el día en que te
          enteraste del inventario (<Zakon>§ 68 del Código de Ejecución</Zakon>). La propiedad la
          acreditas con facturas, un contrato de compraventa o el inventario del equipamiento en el acta
          de entrega. Si el agente ejecutor no la estima, queda una demanda de tercería ante el juzgado.
        </Polozka>
      </Seznam>
      <P>
        La mejor defensa es, además, rápida: anular la residencia permanente justo al terminar el
        alquiler y guardar los documentos de lo que es tuyo en el piso.
      </P>

      <H2 id="smlouva">Qué pactar en el contrato</H2>
      <P>
        Prohibir al inquilino registrar su residencia permanente no tiene sentido. La oficina de
        registro solo necesita el contrato de arrendamiento y una prohibición en el contrato no le
        interesa. Lo que sí tiene sentido es regular qué pasa al final del alquiler y tener pruebas para
        una posible solicitud de anulación.
      </P>
      <Ramecek druh="vzor">
        <p>
          «El inquilino está obligado a comunicar por escrito al arrendador cada persona que registre
          su residencia permanente en la dirección del piso. A más tardar en los 30 días siguientes al
          fin del alquiler, el inquilino está obligado a cambiar el lugar de residencia permanente suyo
          y de todas las personas que se registraron en la dirección del piso con su consentimiento. Si
          no lo hace, abonará al arrendador las tasas administrativas relacionadas con la solicitud de
          anulación del dato del lugar de residencia permanente.»
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>Inventario del equipamiento.</strong> En el acta de entrega al inicio del alquiler,
          anota el equipamiento que es tuyo. También sirve frente al agente ejecutor.
        </Polozka>
        <Polozka>
          <strong>Contacto tras el fin del alquiler.</strong> Pide al inquilino que se va su nueva
          dirección o al menos un correo. Facilita la liquidación de servicios y la devolución de
          la<OdkazHeslo slug="jistota"> fianza</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Acuerdo de terminación del alquiler.</strong> Si el alquiler termina por acuerdo,
          escribe en él la fecha de entrega del piso y, expresamente, que en esa fecha el inquilino dejó
          de usar el piso. Así la oficina de registro tiene las dos condiciones en un solo papel.
        </Polozka>
      </Seznam>
      <P>
        Piénsate bien una penalización contractual por no cambiar la residencia: el contrato con el
        inquilino es un contrato de consumo y una penalización desproporcionada no se sostiene. El
        reembolso de las tasas efectivamente pagadas es más seguro.
      </P>

      <Ramecek druh="housio">
        <p>
          En Housio tienes en cada inquilino sus contactos y su dirección permanente, y los antiguos
          inquilinos no se borran al terminar el alquiler. Si al cabo de un año tienes que anular una
          residencia permanente o te llega una carta de un agente ejecutor, encontrarás en el piso el
          historial de inquilinos, los contratos y los documentos que necesitas para la solicitud.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 de diciembre de 2026" zdroje={META.zdroje} />
    </>
  )
}
