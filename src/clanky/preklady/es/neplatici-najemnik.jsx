import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'neplatici-najemnik',
  nadpis: 'Inquilino moroso en Chequia: del primer recordatorio a la ejecución, paso a paso',
  perex: 'Qué hacer la primera semana, cuándo empezar a plantearte el preaviso, cómo se calcula la deuda de tres meses y qué evitar para no pasar de perjudicado a infractor.',
  tema: 'problemy',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'tyden', nadpis: 'Primera semana: un recordatorio, no silencio' },
    { id: 'mesic', nadpis: 'Segundo mes: requerimiento por escrito y calendario de pagos' },
    { id: 'tri', nadpis: 'Tres meses de deuda: el preaviso' },
    { id: 'jistota', nadpis: 'Cuándo echar mano de la fianza' },
    { id: 'soud', nadpis: 'Demanda, requerimiento de pago y ejecución' },
    { id: 'vyklizeni', nadpis: 'La nueva orden de desalojo (desde 2026)' },
    { id: 'nesmis', nadpis: 'Lo que nunca debes hacer' },
    { id: 'prevence', nadpis: 'Cómo evitarlo con el próximo inquilino' },
  ],
  faq: [
    {
      otazka: '¿A partir de cuántos meses de deuda puedo dar un preaviso sin plazo de preaviso?',
      odpoved: 'La ley califica expresamente como incumplimiento especialmente grave de las obligaciones el impago de la renta y de los servicios durante al menos tres meses. La deuda no tiene que ser de tres meses seguidos: lo que cuenta es su importe total equivalente a tres pagos.',
    },
    {
      otazka: '¿Tengo que enviar un requerimiento antes del preaviso?',
      odpoved: 'En el preaviso sin plazo de preaviso, sí: tienes que requerir al inquilino para que ponga fin a la situación ilícita, es decir, para que pague la deuda. Sin un requerimiento acreditado, el juzgado suele anular el preaviso.',
    },
    {
      otazka: '¿Puedo compensar la deuda con la fianza durante el arrendamiento?',
      odpoved: 'La fianza garantiza principalmente las deudas al terminar el arrendamiento. Si quieres usarla antes, tienes que haber pactado en el contrato también que el inquilino la repondrá; si no, te quedarás sin garantía hasta el final del arrendamiento.',
    },
    {
      otazka: '¿Merece la pena reclamar la deuda judicialmente?',
      odpoved: 'Con una deuda de decenas de miles de coronas, normalmente sí: si ganas, la tasa judicial y los gastos de representación legal los paga el deudor. El problema no es la sentencia, sino cobrarla: con un deudor sin bienes acabarás con una sentencia firme y sin dinero.',
    },
    {
      otazka: '¿Puedo desalojar yo mismo al inquilino cuando ha terminado su arrendamiento?',
      odpoved: 'No. Incluso después de terminar el arrendamiento, el desalojo es cosa del juzgado y del agente de ejecución. Desalojar por tu cuenta, cambiar la cerradura o cortar los suministros es ilegal y te expone a indemnizar daños.',
    },
    {
      otazka: '¿Con qué rapidez puedo sacar al inquilino del piso si el arrendamiento terminó y no se va?',
      odpoved: 'Desde el 1 de enero de 2026, el juzgado puede dictar una orden de desalojo sin vista. Al menos 14 días antes de presentar la solicitud tienes que enviar al inquilino un requerimiento de desalojo por escrito. Tras la notificación de la orden, el inquilino tiene 15 días para mudarse o presentar oposición. Si no presenta oposición, la orden vale como una sentencia y pasa directamente a ejecución. Si la presenta, la orden cae y el juzgado tramita el asunto de forma ordinaria.',
    },
  ],
  zdroje: ['§ 2288 y § 2291 del Código Civil', 'Ley n.º 99/1963 Col., Código Procesal Civil, en su versión vigente desde el 1 de enero de 2026 (orden de desalojo)'],
}

export default function NeplaticiNajemnik() {
  return (
    <>
      <Perex>
        Una renta impagada no se resuelve sola, y cada mes de espera cuesta dinero. La buena noticia es
        que el procedimiento es bastante directo: solo hay que respetar el orden de los pasos; si no, el
        preaviso se cae en el juzgado y vuelves a empezar.
      </Perex>

      <Shrnuti>
        <li>Da señales de vida la primera semana, no al cabo de un mes. La mayoría de las deudas nacen del desorden, no de la mala fe.</li>
        <li>Todo por escrito y con prueba de la entrega: sin eso no tienes nada que presentar en el juzgado.</li>
        <li>Una deuda equivalente a tres pagos mensuales es un incumplimiento especialmente grave, pero antes tiene que llegar el requerimiento de subsanación.</li>
        <li>Desalojar por tu cuenta o cortar los suministros te convierte en el infractor.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="tyden">Primera semana: un recordatorio, no silencio</H2>
      <P>
        ¿El pago no ha llegado tres días después del vencimiento? Escribe. No una amenaza, solo una
        frase: el pago de octubre no ha llegado, te envío el número de cuenta y el símbolo variable
        (variabilní symbol, la referencia de pago). La mayoría de los primeros impagos son una orden
        permanente olvidada o un cambio de trabajo, y se resuelven con un solo mensaje.
      </P>
      <Ramecek druh="pozor">
        <p>
          Empezar con suavidad no significa hacerlo de manera informal. Incluso este recordatorio debe ir
          por correo o SMS, no solo por teléfono. Más adelante necesitarás demostrar que avisaste de la
          deuda repetidamente.
        </p>
      </Ramecek>

      <H2 id="mesic">Segundo mes: requerimiento por escrito y calendario de pagos</H2>
      <P>
        Cuando la deuda pasa al segundo mes, endurece la forma. Envía por correo certificado o por buzón
        de datos (datová schránka) un requerimiento de pago que contenga:
      </P>
      <Seznam>
        <Polozka>el desglose de la deuda por meses y conceptos (renta, anticipos),</Polozka>
        <Polozka>el importe total y el número de cuenta,</Polozka>
        <Polozka>un plazo de pago: lo razonable son 10 a 15 días,</Polozka>
        <Polozka>la advertencia de que, si no paga, procederás a terminar el arrendamiento y a reclamar la deuda.</Polozka>
      </Seznam>
      <P>
        Si el inquilino se comunica y tiene un plan realista, un calendario de pagos compensa: por
        escrito, con fechas exactas y con el pacto de que, si no se cumple, toda la deuda vence de golpe.
        El juzgado y la ejecución cuestan un tiempo que no tienes.
      </P>

      <H2 id="tri">Tres meses de deuda: el preaviso</H2>
      <Tabulka
        hlavicka={['Situación', 'Qué puedes hacer', 'Qué debe hacerse antes']}
        radky={[
          ['Deuda de 1–2 meses', 'requerimiento, calendario de pagos', 'nada'],
          ['Deuda de 3 meses o más', 'preaviso sin plazo de preaviso', 'un requerimiento de subsanación demostrable'],
          ['Pagos tardíos repetidos', 'preaviso con plazo de tres meses por incumplimiento grave', 'recordatorios documentados'],
        ]}
      />
      <P>
        La ley califica expresamente una deuda equivalente a tres pagos mensuales de renta y servicios
        como incumplimiento especialmente grave de las obligaciones. Aun así, antes tiene que llegar un
        requerimiento para que el inquilino ponga fin a la situación ilícita. Los requisitos del preaviso
        (sobre todo la información sin la que es nulo) los analizo
        en el artículo <OdkazClanek slug="vypoved-z-najmu">sobre el preaviso de arrendamiento</OdkazClanek>.
      </P>

      <H2 id="jistota">Cuándo echar mano de la fianza</H2>
      <P>
        La fianza (jistota) se compensa normalmente al terminar el arrendamiento. Usarla antes solo es
        posible si lo tienes pactado en el contrato, junto con la obligación del inquilino de reponerla.
        Si no, gastarás la garantía a mitad del problema y hasta el final del arrendamiento ya no tendrás nada.
      </P>
      <P>
        Cómo se liquida la fianza y qué puedes descontar de ella lo encontrarás
        en el artículo <OdkazClanek slug="jistota-kauce">sobre la fianza</OdkazClanek>.
      </P>

      <H2 id="soud">Demanda, requerimiento de pago y ejecución</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Requerimiento previo a la demanda.</strong> Se envía al menos 7 días antes de presentar
          la demanda. Sin él te arriesgas a que el juzgado no te reconozca el reembolso de las costas.
        </Polozka>
        <Polozka>
          <strong>Demanda de pago.</strong> Con una deuda clara, acreditada con el contrato y los extractos,
          el juzgado a menudo dicta un requerimiento de pago (platební rozkaz) sin vista.
        </Polozka>
        <Polozka>
          <strong>Solicitud de desalojo</strong>, si el inquilino no se ha ido tras terminar el
          arrendamiento. Desde 2026 existe para ello una orden de desalojo más rápida: mira la siguiente sección.
        </Polozka>
        <Polozka>
          <strong>Ejecución (exekuce)</strong> una vez firme la resolución: embargo del sueldo, de la cuenta,
          de bienes muebles o, en su caso, desalojo del piso.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          El dinero se sigue cobrando igual de despacio: desde el primer pago impagado hasta el cobro real
          suelen pasar meses. Por eso compensa reaccionar enseguida y no dejar que la deuda crezca hasta un
          importe que el inquilino ya nunca podrá pagar.
        </p>
      </Ramecek>

      <H2 id="vyklizeni">La nueva orden de desalojo (desde 2026)</H2>
      <P>
        Antes, desalojar a un inquilino tras terminar el arrendamiento podía llevar perfectamente un año.
        Desde el 1 de enero de 2026, el juzgado puede dictar una <strong>orden de desalojo</strong> (rozkaz
        k vyklizení): sin vista y sin una larga práctica de pruebas, de forma parecida al requerimiento de
        pago de una deuda. Solo vale cuando el arrendamiento <strong>ya ha terminado válidamente</strong>{' '}
        (por preaviso, por acuerdo o por vencimiento del plazo) y aun así el inquilino se queda.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Requerimiento de desalojo por escrito</strong> al menos 14 días antes de presentar la
          solicitud. Envíalo a la dirección para notificaciones o a la última dirección conocida, por correo
          certificado o por buzón de datos.
        </Polozka>
        <Polozka>
          <strong>Solicitud al juzgado de distrito (okresní soud)</strong> del lugar donde está el piso.
          Adjunta el contrato de arrendamiento, la prueba de la terminación del arrendamiento (preaviso con
          acuse de recibo, acuerdo), el requerimiento de desalojo y un extracto del catastro.
        </Polozka>
        <Polozka>
          <strong>15 días para el inquilino.</strong> La orden se le notifica en mano y en 15 días debe
          mudarse o presentar oposición.
        </Polozka>
        <Polozka>
          <strong>Sin oposición</strong>, la orden adquiere firmeza y se convierte en título ejecutivo: el
          agente de ejecución puede desalojar el piso. <strong>Con oposición</strong>, la orden se anula y
          el juzgado tramita el asunto en un procedimiento ordinario.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          El juzgado no dicta la orden cuando la terminación del arrendamiento está en disputa,
          típicamente cuando el inquilino ha impugnado ante el juzgado la legitimidad del preaviso. Por eso
          el preaviso importa tanto: sin errores en los requisitos y con la entrega acreditada. Cómo hacerlo
          está en el artículo <OdkazClanek slug="vypoved-z-najmu">sobre el preaviso de arrendamiento</OdkazClanek>.
        </p>
      </Ramecek>

      <H2 id="nesmis">Lo que nunca debes hacer</H2>
      <Seznam>
        <Polozka><strong>Cambiar la cerradura</strong> o impedir de cualquier otro modo que el inquilino entre.</Polozka>
        <Polozka><strong>Cortar el agua, la calefacción o la electricidad.</strong></Polozka>
        <Polozka><strong>Sacar sus cosas</strong> o retenerlas como «prenda».</Polozka>
        <Polozka><strong>Entrar en el piso sin consentimiento</strong>, salvo en caso de avería urgente.</Polozka>
        <Polozka><strong>Difundir la deuda</strong> entre los vecinos o a su empresa.</Polozka>
      </Seznam>
      <P>
        Cualquiera de estos pasos te convierte en el infractor, y el deudor que tenía que perder de
        repente tiene derecho a una indemnización por daños.
      </P>

      <H2 id="prevence">Cómo evitarlo con el próximo inquilino</H2>
      <Seznam>
        <Polozka><strong>La fianza por el importe máximo</strong> que permite la ley.</Polozka>
        <Polozka><strong>Vencimiento a principios de mes</strong>, no a finales: ganas un mes de ventaja.</Polozka>
        <Polozka><strong>Un símbolo variable para cada piso</strong>, para que quede claro quién ha pagado.</Polozka>
        <Polozka><strong>Comprobar el pago el mismo día cada mes</strong>, no una vez al trimestre.</Polozka>
        <Polozka><strong>Justificantes de ingresos</strong> antes de firmar y una consulta en el registro de insolvencias, que es público y gratuito.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio muestra en cada mes la diferencia entre lo previsto y lo que ha llegado de verdad, así que
          ves un mes impagado enseguida, no cuando lo buscas en el banco. Cuando llega el momento del
          requerimiento o de la demanda, sacas la deuda desglosada mes a mes en una sola exportación.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 de diciembre de 2026" zdroje={META.zdroje} />
    </>
  )
}
