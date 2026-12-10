import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dane-z-pronajmu',
  nadpis: 'Impuesto por alquilar un piso en Chequia: ¿30 % a tanto alzado o gastos reales?',
  perex: 'Calculado sobre un piso concreto: cuándo compensa el tanto alzado, cuándo ganan las amortizaciones y los intereses de la hipoteca, cuáles son los plazos de la declaración y qué guardar todo el año.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 11,
  sekce: [
    { id: 'kdy', nadpis: 'Cuándo tienes que presentar la declaración y hasta cuándo' },
    { id: 'paragraf', nadpis: 'Alquiler según el § 9, no actividad económica' },
    { id: 'pausal', nadpis: 'Tanto alzado del 30 % con un tope de 600.000 CZK' },
    { id: 'skutecne', nadpis: 'Gastos reales: qué puedes deducir' },
    { id: 'odpisy', nadpis: 'Amortizaciones: la partida que el tanto alzado nunca alcanza' },
    { id: 'srovnani', nadpis: 'Comparación sobre un mismo piso' },
    { id: 'omyly', nadpis: 'Cuatro errores que cuestan dinero' },
    { id: 'doklady', nadpis: 'Qué guardar todo el año' },
  ],
  faq: [
    {
      otazka: '¿Se pagan cotizaciones sociales y de salud por el alquiler?',
      odpoved: 'No. Los ingresos por alquiler según el § 9 no entran en las bases de cotización de la seguridad social ni del seguro de salud. Precisamente por eso no suele compensar llevar el alquiler como actividad económica (živnost): ahí sí podrías tener que cotizar.',
    },
    {
      otazka: '¿Puedo alternar cada año entre el tanto alzado y los gastos reales?',
      odpoved: 'El método se elige para todo el periodo impositivo y no se puede cambiar dentro del año. Entre un año y otro sí puedes cambiar, pero el cambio tiene efectos fiscales, normalmente un ajuste de la base imponible. Calcúlalo antes, idealmente con un asesor fiscal.',
    },
    {
      otazka: '¿Durante cuánto tiempo se amortiza un piso?',
      odpoved: 'Los pisos y los edificios de viviendas pertenecen al quinto grupo de amortización, es decir, 30 años. Con la amortización lineal, el primer año se aplica un porcentaje menor del valor de adquisición y los años siguientes un importe fijo.',
    },
    {
      otazka: '¿Tributa la renta que el inquilino no ha pagado?',
      odpoved: 'Si eres persona física con ingresos según el § 9, tributa lo que realmente cobraste en ese año. La renta exigida pero no pagada no tributa. Si el inquilino la paga más tarde, tributa en el año en que llegó el pago.',
    },
    {
      otazka: '¿Necesito licencia de actividad para alquilar un piso?',
      odpoved: 'Para un alquiler normal de larga duración, no. Pero en cuanto añades a la vivienda servicios como limpieza, cambio de ropa de cama o recepción, típicamente en el alquiler de corta duración por plataformas, se trata de un servicio de alojamiento, que sí exige licencia de actividad (živnostenské oprávnění).',
    },
  ],
  zdroje: ['§ 9 y § 38g de la Ley del Impuesto sobre la Renta', 'información de la Administración Tributaria checa (Finanční správa)'],
}

export default function DaneZPronajmu() {
  return (
    <>
      <Perex>
        Los ingresos por alquilar un piso tributan según el <Zakon>§ 9 de la Ley del Impuesto sobre la Renta</Zakon> (zákon
        o daních z příjmů). La decisión que más dinero te cuesta es una sola: aplicar el tanto alzado
        del 30 % (paušál) o los gastos reales. En un piso con hipoteca, la diferencia puede ser de
        decenas de miles al año.
      </Perex>

      <Shrnuti>
        <li>Por el alquiler según el § 9 no se pagan cotizaciones sociales ni de salud.</li>
        <li>El tanto alzado es el 30 % de los ingresos, como máximo 600.000 CZK: se aprovecha entero hasta 2 millones de ingresos al año.</li>
        <li>Los gastos reales casi siempre ganan si tienes hipoteca o amortizas.</li>
        <li>Tributa lo que realmente cobraste, no lo que exigiste.</li>
        <li>El plazo es de tres meses tras el fin del año; por vía electrónica, cuatro; con asesor, seis.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Cuándo tienes que presentar la declaración y hasta cuándo</H2>
      <P>
        Hay dos umbrales que lo deciden:
      </P>
      <Seznam>
        <Polozka>
          <strong>¿Tienes un empleo</strong> y, además, ingresos por alquiler de más de <strong>20.000 CZK</strong> al
          año? Presentas la declaración y tu empleador no te hará la liquidación anual.
        </Polozka>
        <Polozka>
          <strong>¿No tienes empleo</strong>? Decide el ingreso anual total: la declaración se presenta
          si supera <strong>50.000 CZK</strong>.
        </Polozka>
      </Seznam>
      <Tabulka
        hlavicka={['Cómo la presentas', 'Plazo', 'Para quién']}
        radky={[
          ['En papel', '3 meses tras el fin del año (normalmente el 1 de abril)', 'Quien no tiene buzón de datos (datová schránka)'],
          ['Por vía electrónica', '4 meses (normalmente a principios de mayo)', 'Por buzón de datos o a través del portal'],
          ['Con asesor fiscal', '6 meses (normalmente el 1 de julio)', 'El poder hay que presentarlo a tiempo'],
        ]}
      />
      <P>
        Si el plazo cae en fin de semana o festivo, pasa al siguiente día hábil; por eso el plazo
        electrónico es unas veces el 2 de mayo y otras el 4.
      </P>

      <H2 id="paragraf">Alquiler según el § 9, no actividad económica</H2>
      <P>
        El alquiler normal de un piso de larga duración es un ingreso por arrendamiento según el § 9.
        No es una actividad empresarial, no necesitas licencia de actividad y no pagas cotizaciones
        por ello. La frontera se mueve en el momento en que añades servicios a la vivienda: limpieza,
        cambio de ropa de cama, recepción, estancias cortas de huéspedes. Entonces ya es un servicio
        de alojamiento según el § 7 con todas sus consecuencias, como explico
        en el artículo <OdkazClanek slug="kratkodoby-pronajem">sobre el alquiler de corta duración</OdkazClanek>.
      </P>

      <H2 id="pausal">Tanto alzado del 30 % con un tope de 600.000 CZK</H2>
      <P>
        De los ingresos restas el 30 %, pero como máximo 600.000 CZK al año. El tope se aprovecha entero
        con unos ingresos de 2 millones de coronas al año; por encima de ese umbral el tanto alzado ya no
        crece. No tienes que justificar nada ni guardar recibos, y solo llevas un registro de ingresos.
      </P>
      <P>
        El tanto alzado tiene sentido en un piso sin hipoteca, heredado o pagado hace tiempo, en el
        que el año pasado no hiciste reparaciones. En cuanto tienes amortización o intereses, suele perder.
      </P>

      <H2 id="skutecne">Gastos reales: qué puedes deducir</H2>
      <Seznam>
        <Polozka><strong>Amortizaciones</strong> del piso: la partida más grande, ver más abajo.</Polozka>
        <Polozka><strong>Intereses de la hipoteca</strong> para la compra del piso alquilado (el capital no, solo los intereses).</Polozka>
        <Polozka><strong>Reparaciones y mantenimiento</strong>: pintura, reparación de la caldera, cambio de un grifo.</Polozka>
        <Polozka><strong>Seguro</strong> del inmueble y de responsabilidad civil.</Polozka>
        <Polozka><strong>Impuesto sobre bienes inmuebles</strong> (daň z nemovitých věcí) del piso alquilado.</Polozka>
        <Polozka><strong>Aportaciones al fondo de reparaciones</strong> (fond oprav) en la medida en que sean gastos de reparación y administración.</Polozka>
        <Polozka><strong>Honorarios del administrador</strong>, comisión inmobiliaria por intermediar el alquiler, anuncios.</Polozka>
        <Polozka><strong>Comisiones bancarias</strong> de la cuenta destinada al alquiler, correo, desplazamientos al piso.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Una mejora técnica (technické zhodnocení) no es una reparación.</strong> Una cocina nueva,
          el aislamiento térmico o la reforma del baño no se llevan a gastos de una vez: aumentan el valor
          de adquisición y se amortizan. El umbral son 80.000 CZK por periodo impositivo y por bien.
        </p>
      </Ramecek>
      <P>
        El análisis detallado de cada partida y de los justificantes está en el artículo
        sobre los <OdkazClanek slug="vydaje-z-pronajmu">gastos reales del alquiler</OdkazClanek>.
      </P>

      <H2 id="odpisy">Amortizaciones: la partida que el tanto alzado nunca alcanza</H2>
      <P>
        El piso pertenece al quinto grupo de amortización, así que se amortiza en 30 años. El valor de
        adquisición es el precio de compra del piso; el valor del terreno no se amortiza, de modo que en
        una casa unifamiliar hay que dividir el precio.
      </P>
      <Ramecek druh="priklad">
        <p>
          Piso comprado por 2.400.000 CZK. Con amortización lineal, la amortización anual de los años
          siguientes ronda los <strong>80.000 CZK</strong>. En esa cantidad se reduce cada año tu base
          imponible sin que pagues nada: el dinero lo gastaste al comprar.
        </p>
      </Ramecek>
      <P>
        Si compraste el piso bastante antes de empezar a alquilarlo, hay reglas especiales para
        determinar el valor de adquisición. Esa es justo una pregunta para tu contable: la diferencia en
        la amortización puede ser considerable, y un valor de adquisición mal fijado te acompaña los treinta años.
      </P>

      <H2 id="srovnani">Comparación sobre un mismo piso</H2>
      <Ramecek druh="priklad">
        <p>
          <strong>Renta de 20.000 CZK al mes, es decir, 240.000 CZK al año.</strong>
        </p>
        <p>
          <strong>Tanto alzado:</strong> gastos 72.000 CZK, base imponible 168.000 CZK, impuesto del 15 % =
          <strong> 25.200 CZK</strong>.
        </p>
        <p>
          <strong>Gastos reales:</strong> amortización 80.000 + intereses de la hipoteca 48.000 + reparaciones 25.000
          + seguro 4.000 + impuesto sobre bienes inmuebles 1.500 = 158.500 CZK. Base imponible 81.500 CZK,
          impuesto del 15 % = <strong>12.225 CZK</strong>.
        </p>
        <p>
          Diferencia: <strong>12.975 CZK al año</strong>, casi siete mensualidades de renta en diez años.
        </p>
      </Ramecek>
      <P>
        El tipo del impuesto es del 15 % para la parte de la base imponible de hasta 36 veces el salario
        medio y del 23 % por encima de ese umbral. Con un solo piso alquilado no sueles llegar al tipo
        superior, salvo que además tengas un salario alto.
      </P>

      <H2 id="omyly">Cuatro errores que cuestan dinero</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Los anticipos por servicios (zálohy na služby) no son ingreso tuyo</strong> si solo los
          cobras, pagas con ellos a los proveedores y a final de año haces la liquidación. El ingreso es la renta.
        </Polozka>
        <Polozka>
          <strong>La fianza (jistota) no es un ingreso</strong>: es un depósito reembolsable. Pasa a ser
          ingreso solo cuando te quedas legítimamente con una parte.
        </Polozka>
        <Polozka>
          <strong>La renta impagada no tributa.</strong> Tributa lo que realmente cobraste en ese año.
        </Polozka>
        <Polozka>
          <strong>El tanto alzado no significa no llevar registros.</strong> Igualmente tienes que poder
          acreditar tus ingresos, normalmente con un extracto bancario.
        </Polozka>
      </Seznam>

      <H2 id="doklady">Qué guardar todo el año</H2>
      <Seznam>
        <Polozka>resumen de los pagos recibidos por meses y por pisos,</Polozka>
        <Polozka>facturas de reparaciones y mantenimiento con fecha y proveedor,</Polozka>
        <Polozka>la liquidación anual de servicios y la liquidación de la comunidad de propietarios (SVJ),</Polozka>
        <Polozka>el certificado del banco sobre los intereses pagados,</Polozka>
        <Polozka>las pólizas de seguro y el justificante de pago del impuesto sobre bienes inmuebles,</Polozka>
        <Polozka>la escritura de compraventa y los justificantes de las mejoras técnicas, por las amortizaciones.</Polozka>
      </Seznam>
      <P>
        Los justificantes se conservan mucho tiempo: en los pagos relacionados con el IVA, diez años desde
        el final del periodo impositivo en que se realizó el pago. En la práctica, eso significa no borrar nada.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio permite descargar un único libro con todo lo que tienes del inmueble durante todo el
          tiempo: pagos recibidos por meses, gastos con proveedores y categorías, contratos, seguros y
          revisiones. Así tu contable recibe la base para la declaración con un clic, en lugar de
          reconstruirla a partir de correos y extractos bancarios. Y como se registra lo que realmente
          llegó, las cifras cuadran con lo que debe tributar.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          ¿No quieres calcularlo a mano? Usa la <OdkazKalkulacka slug="dan-z-pronajmu">calculadora del impuesto sobre el alquiler</OdkazKalkulacka>:
          calcula directamente en el navegador y no envía nada a ninguna parte.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 de octubre de 2026" zdroje={META.zdroje} />
    </>
  )
}
