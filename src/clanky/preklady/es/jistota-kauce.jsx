import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'jistota-kauce',
  nadpis: 'Fianza del alquiler en Chequia: cuánto pedir, qué descontar y cuándo devolverla',
  perex: 'La fianza es la causa más habitual de discusión al final del alquiler. Cuánto puede ser, cómo se calculan los intereses, qué es desgaste normal y cómo demostrar que el daño lo causó el inquilino.',
  tema: 'smlouva',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kolik', nadpis: 'Cuánto puede ser la fianza' },
    { id: 'uroky', nadpis: 'Intereses de la fianza' },
    { id: 'zcoho', nadpis: 'Qué puedes descontar' },
    { id: 'opotrebeni', nadpis: 'Desgaste normal frente a daño' },
    { id: 'vraceni', nadpis: 'Cuándo y cómo devolver la fianza' },
    { id: 'spor', nadpis: 'Si no llegáis a un acuerdo' },
  ],
  faq: [
    {
      otazka: '¿Cuánto puede ser la fianza del alquiler de un piso?',
      odpoved: 'La fianza, junto con una posible penalización contractual, no puede superar en total tres mensualidades de renta. Para el cálculo se toma la renta sin los anticipos por servicios.',
    },
    {
      otazka: '¿Tengo que pagar intereses por la fianza?',
      odpoved: 'Sí. El inquilino tiene derecho a intereses de la fianza desde que la entregó, como mínimo al tipo legal. El derecho nace de la ley, aunque el contrato no diga nada.',
    },
    {
      otazka: '¿Puedo descontar de la fianza la renta impagada durante el alquiler?',
      odpoved: 'La fianza sirve para garantizar deudas y por regla general se compensa al terminar el arrendamiento. Si la usas antes, pacta en el contrato también la obligación del inquilino de reponerla; si no, te quedas sin garantía.',
    },
    {
      otazka: '¿Hasta cuándo tengo que devolver la fianza?',
      odpoved: 'Al terminar el arrendamiento, tras compensar lo que te deba el inquilino. En la práctica conviene pactar en el contrato un plazo concreto: normalmente 30 días desde la entrega del piso, o hasta la liquidación de servicios si se esperan las últimas lecturas.',
    },
    {
      otazka: '¿Puedo descontar de la fianza la pintura del piso?',
      odpoved: 'Solo si va más allá del desgaste normal, por ejemplo por haber fumado o por daños en las paredes. Pintar tras varios años de uso es mantenimiento normal y no se puede descontar de forma automática.',
    },
  ],
  zdroje: ['§ 2254 del Código Civil', 'Decreto del Gobierno n.º 308/2015 Col., en la redacción del Decreto n.º 493/2025 Col.'],
}

export default function JistotaKauce() {
  return (
    <>
      <Perex>
        La fianza (jistota, coloquialmente kauce) es la causa más habitual de discusión al final del
        alquiler. La ley tiene pocas reglas sobre ella, pero claras: un tope, intereses y la obligación
        de devolver lo que no te corresponde.
      </Perex>

      <Shrnuti>
        <li>Fianza y penalización contractual juntas, como máximo tres mensualidades de renta.</li>
        <li>Con la fianza cubres deudas de renta y de servicios y los daños que superen el desgaste normal.</li>
        <li>El inquilino tiene derecho por ley a intereses desde que entregó la fianza.</li>
        <li>Sin acta de entrega no puedes demostrar que el daño se produjo durante el alquiler.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kolik">Cuánto puede ser la fianza</H2>
      <P>
        Según el <Zakon>§ 2254</Zakon>, la fianza junto con una posible penalización contractual puede
        llegar como máximo a
        <strong> tres mensualidades de renta</strong>. Cuenta la renta, no la renta más los anticipos
        por servicios: una diferencia que en la práctica se confunde a menudo.
      </P>
      <Tabulka
        hlavicka={['Renta', 'Anticipos', 'Fianza + penalización máxima']}
        radky={[
          ['15.000 CZK', '3500 CZK', '45.000 CZK'],
          ['20.000 CZK', '4000 CZK', '60.000 CZK'],
          ['28.000 CZK', '5000 CZK', '84.000 CZK'],
        ]}
      />
      <P>
        La posibilidad de pactar una penalización contractual volvió a la ley con una reforma en vigor
        desde el 1 de julio de 2020, precisamente con este tope común. Así que si cobras la fianza
        completa de tres rentas, ya no te queda margen para una penalización contractual.
      </P>

      <H2 id="uroky">Intereses de la fianza</H2>
      <P>
        El inquilino tiene derecho a intereses de la fianza desde que la entregó, como mínimo al tipo
        legal. El derecho nace de la ley: no tiene que figurar en el contrato y no se puede excluir.
      </P>
      <Ramecek druh="pozor">
        <p>
          Los intereses se olvidan a menudo al devolver la fianza, y hoy los inquilinos saben calcularlos.
          Conviene tener la fianza en una cuenta aparte y, al devolverla, enviar un cálculo sencillo:
          importe, periodo, tipo, intereses.
        </p>
      </Ramecek>

      <H2 id="zcoho">Qué puedes descontar</H2>
      <Seznam>
        <Polozka><strong>la renta adeudada</strong> y los anticipos por servicios adeudados,</Polozka>
        <Polozka><strong>el saldo pendiente de la liquidación</strong> de servicios,</Polozka>
        <Polozka><strong>los daños en el piso y el mobiliario</strong> que superen el desgaste normal,</Polozka>
        <Polozka><strong>los gastos de retirar objetos</strong> que el inquilino dejó en el piso,</Polozka>
        <Polozka><strong>la penalización contractual</strong>, si se pactó válidamente.</Polozka>
      </Seznam>
      <P>
        Cada descuento tienes que poder justificarlo: con una factura, una foto, una lectura de
        contadores. Afirmar sin más que «el piso quedó destrozado» no se sostiene ante un tribunal.
      </P>

      <H2 id="opotrebeni">Desgaste normal frente a daño</H2>
      <Tabulka
        hlavicka={['Desgaste normal (lo asumes tú)', 'Daño (lo asume el inquilino)']}
        radky={[
          ['Pintura deslucida tras varios años', 'Gran cantidad de agujeros de tacos, paredes amarillentas por el humo'],
          ['Suelo gastado en la zona de paso', 'Suelo hundido o cortado, manchas de agua'],
          ['Juntas gastadas, grifo que gotea', 'Grifo arrancado, lavabo agrietado'],
          ['Envejecimiento natural de los muebles de cocina', 'Puertas arrancadas, encimera quemada'],
        ]}
      />
      <P>
        El mantenimiento ordinario y las reparaciones menores corren por ley a cargo del inquilino; qué
        son exactamente lo define el Decreto del Gobierno n.º 308/2015 Col. Desde el 1 de enero de 2026,
        una reparación menor es la de hasta 1500 CZK, y al año el inquilino paga como máximo 150 CZK por
        metro cuadrado del piso. Las reparaciones grandes y las sustituciones al final de la vida útil son cosa tuya.
      </P>
      <P>
        Sin un <OdkazClanek slug="predavaci-protokol">acta de entrega</OdkazClanek> con fotos no puedes
        demostrar en qué estado estaba el piso al principio, y entonces no puedes descontar casi nada.
      </P>

      <H2 id="vraceni">Cuándo y cómo devolver la fianza</H2>
      <Seznam cislovany>
        <Polozka><strong>Recibe el piso con acta</strong> y anota las lecturas de los contadores.</Polozka>
        <Polozka><strong>Calcula las deudas</strong>: renta, anticipos, saldo pendiente de la liquidación, daños acreditados.</Polozka>
        <Polozka><strong>Calcula los intereses</strong> de la fianza por el tiempo que la has tenido.</Polozka>
        <Polozka><strong>Envía una liquidación de la fianza por escrito</strong>: cuánto había, qué se descontó y por qué, cuánto se devuelve.</Polozka>
        <Polozka><strong>Transfiere el resto</strong> en el plazo que tengáis en el contrato.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Fianza de 50.000 CZK. El inquilino debe el último mes de renta, 20.000 CZK, y un saldo pendiente
          de la liquidación de 3400 CZK. El lavabo roto costó 4200 CZK según la factura. Los intereses por
          tres años suman, según el cálculo, 2100 CZK.
        </p>
        <p>
          Devuelves 50.000 − 20.000 − 3400 − 4200 + 2100 = <strong>24.500 CZK</strong>,
          y adjuntas la factura y la liquidación.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Si esperas la última liquidación de servicios, no retengas toda la fianza. Lo razonable es
          devolver la parte que claramente no hará falta y liquidar el resto tras la liquidación de
          servicios, y tener este procedimiento descrito en el contrato.
        </p>
      </Ramecek>

      <H2 id="spor">Si no llegáis a un acuerdo</H2>
      <P>
        El inquilino puede reclamar la fianza retenida como cualquier otro crédito. En una disputa así,
        la cuestión de la prueba es sencilla: gana quien tiene los papeles. El acta de entrada, el acta de
        salida, las fotos, las facturas y la liquidación de la fianza entregada.
      </P>

      <Ramecek druh="housio">
        <p>
          En Housio tienes registrados en el contrato el importe de la fianza y la fecha en que la
          recibiste, así que al terminar el arrendamiento no tienes que rebuscar en correos antiguos.
          Junto con el resumen de los pagos realmente recibidos, preparas la liquidación de la fianza en
          pocos minutos.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          ¿No quieres calcularlo a mano? Usa la <OdkazKalkulacka slug="urok-z-kauce">calculadora de intereses de la fianza</OdkazKalkulacka>:
          calcula directamente en el navegador y no envía nada a ningún sitio.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 de diciembre de 2026" zdroje={META.zdroje} />
    </>
  )
}
