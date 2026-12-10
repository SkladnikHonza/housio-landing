import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vypoved-z-najmu',
  nadpis: 'Resolución del alquiler de un piso en Chequia: causas, plazos y requisitos',
  perex: 'Cuándo basta un preaviso de tres meses, cuándo se puede terminar el arrendamiento de inmediato y por qué la mayoría de las resoluciones son nulas por una sola frase que falta. Con procedimiento y modelo.',
  tema: 'problemy',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 10,
  sekce: [
    { id: 'kdo', nadpis: 'Quién puede resolver el contrato y en qué condiciones' },
    { id: 'duvody', nadpis: 'Causas de resolución con preaviso de tres meses' },
    { id: 'okamzita', nadpis: 'Resolución sin plazo de preaviso' },
    { id: 'nalezitosti', nadpis: 'Qué debe contener la resolución' },
    { id: 'namitky', nadpis: 'Las objeciones del inquilino y el tribunal' },
    { id: 'vyklizeni', nadpis: 'Qué pasa si el inquilino no se va' },
    { id: 'chyby', nadpis: 'Los errores más frecuentes' },
  ],
  faq: [
    {
      otazka: '¿Puedo resolver un arrendamiento de duración determinada?',
      odpoved: 'Solo por causas legales, igual que en un arrendamiento de duración indefinida. Pero la causa «necesito el piso para mí o para un familiar» no se aplica a la duración determinada: está reservada al arrendamiento de duración indefinida.',
    },
    {
      otazka: '¿Tengo que advertir de algo al inquilino antes de la resolución?',
      odpoved: 'Si incumple sus obligaciones, sí. Antes de una resolución sin plazo de preaviso debes requerir al inquilino que ponga fin a la conducta indebida o a la situación ilícita. Sin requerimiento, el tribunal por regla general anula la resolución.',
    },
    {
      otazka: '¿Desde cuándo corre el plazo de preaviso?',
      odpoved: 'El plazo de preaviso de tres meses corre desde el primer día del mes natural siguiente al mes en que la resolución llegó a la otra parte. Una resolución entregada el 20 de mayo supone, por tanto, el fin del arrendamiento el 31 de agosto.',
    },
    {
      otazka: '¿Y si el inquilino no recoge la resolución?',
      odpoved: 'Lo que cuenta es que llegue, no que se recoja. Un envío entregado en la dirección del piso por regla general se considera recibido aunque el destinatario no lo recoja. Por eso es importante enviarlo a la dirección correcta y acreditar la entrega.',
    },
    {
      otazka: '¿Puedo cambiarle la cerradura al inquilino o cortarle el agua?',
      odpoved: 'No. Es tomarse la justicia por su mano, algo que la ley no permite, y te pone en el papel de quien vulnera el derecho, incluida la indemnización de daños. El desalojo lo resuelve el tribunal y después el agente ejecutor judicial.',
    },
  ],
  zdroje: ['§ 2286 a § 2296 del Código Civil'],
}

export default function VypovedZNajmu() {
  return (
    <>
      <Perex>
        La resolución del arrendamiento de un piso (výpověď z nájmu) es una de las pocas cosas en las que un
        error formal cuesta tres meses. La ley protege al inquilino como parte más débil y le da derecho a
        que un tribunal revise la resolución; por eso las causas y los requisitos están fijados con precisión.
      </Perex>

      <Shrnuti>
        <li>El inquilino puede resolver un arrendamiento de duración indefinida sin causa; tú siempre necesitas una causa legal.</li>
        <li>La resolución debe ser por escrito, indicar la causa e informar del derecho a presentar objeciones; si no, es nula.</li>
        <li>El plazo de preaviso es de tres meses y corre desde el primer día del mes siguiente.</li>
        <li>Con una deuda de al menos tres meses se puede resolver sin plazo de preaviso, pero solo tras requerir que se corrija.</li>
        <li>El inquilino tiene dos meses para pedir al tribunal que revise la resolución.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Quién puede resolver el contrato y en qué condiciones</H2>
      <Tabulka
        hlavicka={['', 'Inquilino', 'Arrendador']}
        radky={[
          ['Duración indefinida', 'sin causa, 3 meses', 'solo por causa legal, 3 meses'],
          ['Duración determinada', 'ante un cambio sustancial de circunstancias', 'solo por causa legal'],
          ['Incumplimiento especialmente grave', '—', 'sin plazo de preaviso, tras requerir que se corrija'],
        ]}
      />
      <P>
        La resolución siempre debe llegar a la otra parte por escrito. Rige el principio de recepción: lo
        que cuenta es el momento en que el envío entró en la esfera del destinatario, no cuándo lo recogió.
      </P>

      <H2 id="duvody">Causas de resolución con preaviso de tres meses</H2>
      <P>
        Según el <Zakon>§ 2288</Zakon>, puedes resolver el arrendamiento si:
      </P>
      <Seznam>
        <Polozka><strong>el inquilino ha incumplido gravemente su obligación</strong>: típicamente deudas de renta o de servicios, no comunicar un subarriendo, dañar el piso;</Polozka>
        <Polozka><strong>ha sido condenado por un delito doloso</strong> cometido contra el arrendador, un miembro de su hogar, una persona que vive en el edificio o contra bienes ajenos en el edificio;</Polozka>
        <Polozka><strong>el piso debe desalojarse</strong> porque, por razones de interés público, hay que disponer de él de forma que ya no pueda seguir usándose;</Polozka>
        <Polozka><strong>existe otra causa de gravedad similar</strong> para resolver el arrendamiento.</Polozka>
      </Seznam>
      <P>
        En el arrendamiento <strong>de duración indefinida</strong> puedes además resolver si necesitas el
        piso para ti, para tu cónyuge tras un divorcio o para un pariente en línea directa o un hermano.
        Ojo: después tienes que usar realmente el piso para ese fin; si no, el inquilino tiene derecho a
        una indemnización.
      </P>

      <H2 id="okamzita">Resolución sin plazo de preaviso</H2>
      <P>
        Según el <Zakon>§ 2291</Zakon>, puedes resolver el arrendamiento sin plazo de preaviso si el
        inquilino incumple sus obligaciones <strong>de forma especialmente grave</strong>. La propia ley enumera:
      </P>
      <Seznam>
        <Polozka>el impago de la renta y de los gastos por servicios durante <strong>al menos tres meses</strong>,</Polozka>
        <Polozka>dañar el piso o el edificio de forma grave o irreparable,</Polozka>
        <Polozka>causar otros daños o molestias graves al arrendador o a las personas que viven en el edificio,</Polozka>
        <Polozka>usar el piso sin autorización de otra forma o para otro fin distinto del pactado.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Primero el requerimiento, después la resolución.</strong> Antes de una resolución sin plazo
          de preaviso debes requerir al inquilino que ponga fin a la conducta indebida o a la situación
          ilícita. Sin un requerimiento acreditable, el tribunal por regla general anula la resolución,
          aunque la deuda exista de verdad.
        </p>
      </Ramecek>
      <P>
        La deuda de tres meses no tiene que ser consecutiva: lo que cuenta es una deuda total equivalente a
        tres pagos mensuales. El procedimiento práctico con un moroso lo describo
        en el artículo <OdkazClanek slug="neplatici-najemnik">sobre el inquilino que no paga</OdkazClanek>.
      </P>

      <H2 id="nalezitosti">Qué debe contener la resolución</H2>
      <Seznam cislovany>
        <Polozka><strong>Forma escrita</strong> e identificación de ambas partes y del piso.</Polozka>
        <Polozka><strong>Una causa de resolución concreta</strong> descrita con los hechos, no solo una referencia al artículo. «Deuda de renta de junio a agosto de 2026 por importe de 60.000 CZK» es una descripción de hechos; «incumplimiento grave de las obligaciones», no.</Polozka>
        <Polozka><strong>Información sobre el derecho a presentar objeciones</strong> y a pedir al tribunal que revise si la resolución está justificada. <strong>Sin esta información, la resolución es nula</strong>: es el motivo más frecuente por el que caen las resoluciones.</Polozka>
        <Polozka><strong>Firma</strong> y entrega acreditable.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          «Información: tiene derecho a presentar objeciones contra esta resolución y a solicitar al
          tribunal que revise si está justificada, en el plazo de dos meses desde el día en que se le
          entregó la resolución.»
        </p>
      </Ramecek>

      <H2 id="namitky">Las objeciones del inquilino y el tribunal</H2>
      <P>
        El inquilino tiene derecho, en los dos meses siguientes a la entrega de la resolución, a pedir al
        tribunal que revise si la resolución está justificada. Hasta que el tribunal decida, el
        arrendamiento sigue su curso según el plazo de preaviso: la resolución no se suspende, pero si el
        tribunal falla a favor del inquilino, el arrendamiento continúa.
      </P>
      <P>
        En la práctica, esto significa que no conviene contar con una fecha de desalojo antes de que pase
        ese plazo de dos meses.
      </P>

      <H2 id="vyklizeni">Qué pasa si el inquilino no se va</H2>
      <Seznam cislovany>
        <Polozka><strong>Requerimiento escrito de desalojo</strong> con fecha y advertencia de indemnización por usar el piso sin título jurídico. Envíalo al menos 14 días antes de presentar la demanda.</Polozka>
        <Polozka><strong>Demanda de desalojo</strong> ante el tribunal de distrito del lugar del piso. Desde el 1 de enero de 2026 el tribunal puede dictar una orden de desalojo sin vista; el inquilino tiene entonces 15 días para irse o para oponerse. Analizo el procedimiento en el artículo <OdkazClanek slug="neplatici-najemnik">sobre el inquilino que no paga</OdkazClanek>.</Polozka>
        <Polozka><strong>Ejecución del desalojo</strong>, que lleva a cabo un agente ejecutor judicial (soudní exekutor) tras una orden o sentencia firme.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Cambiar la cerradura, cortar el agua o sacar sus cosas es tomarse la justicia por su mano, y no
          está permitido. Te pone en la posición de quien vulnera el derecho, y a la deuda del inquilino le
          sumas tu propia responsabilidad por daños.
        </p>
      </Ramecek>

      <H2 id="chyby">Los errores más frecuentes</H2>
      <Seznam>
        <Polozka>falta la información sobre el derecho a presentar objeciones,</Polozka>
        <Polozka>causa formulada de forma genérica, sin describir los hechos,</Polozka>
        <Polozka>resolución sin requerimiento previo para que se corrija,</Polozka>
        <Polozka>una causa de resolución que figura en el contrato pero que la ley no reconoce,</Polozka>
        <Polozka>entrega no acreditada: un correo electrónico sin confirmación no se sostiene ante un tribunal,</Polozka>
        <Polozka>contar el plazo de preaviso desde el día de la entrega en lugar de desde el primer día del mes siguiente.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio guarda para cada contrato los cargos previstos y los pagos realmente recibidos, mes a mes.
          Cuando llega la hora de resolver, tienes la deuda acreditada mes a mes en lugar de hacer cálculos
          a partir de extractos, y el panel te avisa de los meses impagados antes de que se conviertan en tres.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 de diciembre de 2026" zdroje={META.zdroje} />
    </>
  )
}
