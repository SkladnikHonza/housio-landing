import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vydaje-z-pronajmu',
  nadpis: 'Gastos reales del alquiler en Chequia: qué deducir y qué justificantes guardar',
  perex: 'Cuándo los gastos reales ganan a la deducción a tanto alzado del 30 %, qué puedes restar exactamente de la renta, qué pasa con el fondo de reparaciones y la mejora técnica, cuánto tiempo guardar los justificantes y qué hacer si tienes varios pisos o sois dos propietarios.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'kdy', nadpis: 'Cuándo compensan los gastos reales' },
    { id: 'seznam', nadpis: 'Qué puedes deducir' },
    { id: 'fond-oprav', nadpis: 'Fondo de reparaciones: gasto ya al pagarlo' },
    { id: 'oprava', nadpis: 'Reparación o mejora técnica' },
    { id: 'doklady', nadpis: 'Registros y cuánto tiempo guardar los justificantes' },
    { id: 'vice-bytu', nadpis: 'Varios pisos, cónyuges y copropietarios' },
  ],
  faq: [
    {
      otazka: '¿Puedo aplicar la deducción a tanto alzado en un piso y los gastos reales en otro?',
      odpoved: 'No. Los ingresos del alquiler según el § 9 forman una sola base imponible parcial, y la forma de aplicar los gastos la eliges para todos los inmuebles alquilados a la vez. Puedes cambiarla para el año siguiente, pero no con efecto retroactivo en una declaración ya presentada.',
    },
    {
      otazka: '¿Es la aportación al fondo de reparaciones un gasto deducible?',
      odpoved: 'Sí. Según la instrucción GFŘ D-59, los pagos del propietario de una vivienda para gastos de funcionamiento, es decir, al fondo de reparaciones y a la cuenta de la comunidad, son gasto deducible en el momento del pago para quien no lleva contabilidad. Pero la parte destinada a una mejora técnica se aplica solo mediante amortizaciones.',
    },
    {
      otazka: '¿Dónde está la frontera entre reparación y mejora técnica?',
      odpoved: 'Una reparación devuelve la cosa a su estado original. Una mejora técnica es una ampliación en altura, una ampliación, una obra de modificación, una reconstrucción o una modernización. Si los gastos en ella superan en total los 80.000 CZK en un mismo bien, no van a gastos de inmediato, sino que aumentan el precio de adquisición y se amortizan.',
    },
    {
      otazka: '¿Cuánto tiempo tengo que guardar los tiques de las reparaciones?',
      odpoved: 'Como mínimo hasta el final del plazo para determinar el impuesto del año en cuestión. Ese plazo es de tres años desde que vence el plazo para presentar la declaración y, en determinadas circunstancias, se amplía, como máximo hasta diez años. Los documentos de la compra del piso y de las mejoras técnicas guárdalos durante todo el periodo de amortización.',
    },
    {
      otazka: 'Alquilamos un piso con mi mujer en gananciales. ¿Quién presenta la declaración?',
      odpoved: 'Los ingresos del alquiler de bienes gananciales tributan, según el § 9, apartado 2, de la Ley del Impuesto sobre la Renta, solo en uno de los cónyuges. Este declara todo el ingreso y todos los gastos. Cuál de los dos será lo decidís vosotros; el otro cónyuge no declara el alquiler.',
    },
  ],
  zdroje: [
    '§ 9, § 12, § 26, apartado 8, y § 33 de la Ley n.º 586/1992 Col., del Impuesto sobre la Renta',
    'instrucción GFŘ D-59, parte relativa al § 9, apartado 3',
    '§ 97, apartado 5, y § 148 del Código Tributario (Ley n.º 280/2009 Col.)',
  ],
}

export default function VydajeZPronajmu() {
  return (
    <>
      <Perex>
        La deducción a tanto alzado es cómoda: restas el 30 % y no justificas nada. Pero quien tiene
        hipoteca, amortiza el piso o este año ha cambiado la caldera paga con ella más impuesto del
        necesario. Este artículo profundiza solo en los gastos. Lo básico, es decir, cuándo presentar la
        declaración y cómo funciona el § 9, lo encontrarás en el artículo sobre
        los <OdkazClanek slug="dane-z-pronajmu">impuestos del alquiler</OdkazClanek>.
      </Perex>

      <Shrnuti>
        <li>Los gastos reales (skutečné výdaje) compensan en cuanto superan el 30 % de los ingresos. Con hipoteca y amortizaciones, casi siempre.</li>
        <li>La aportación al fondo de reparaciones es gasto del año en que la pagas. La excepción es la parte que va a una mejora técnica.</li>
        <li>Las obras de más de 80.000 CZK que revalorizan el piso no se restan de inmediato, sino que se amortizan.</li>
        <li>Guarda los justificantes al menos tres años después del plazo de la declaración. Los de las amortizaciones, durante todo el periodo de amortización.</li>
        <li>La deducción a tanto alzado y los gastos reales no se pueden combinar en pisos distintos. Eliges una vez para todos.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Cuándo compensan los gastos reales</H2>
      <P>
        Según el <Zakon>§ 9, apartado 4, de la Ley del Impuesto sobre la Renta</Zakon>, en lugar de los
        gastos acreditados puedes restar el 30 % de los ingresos del alquiler, como máximo 600.000 CZK
        al año. La regla es, por tanto, sencilla: si tus gastos reales del año superan el 30 % de la
        renta, compensa aplicarlos.
      </P>
      <P>
        La deducción a tanto alzado (výdajový paušál) tiene dos trampas de las que se habla poco:
      </P>
      <Seznam>
        <Polozka>
          <strong>Lo cubre absolutamente todo.</strong> Según el <Zakon>§ 9, apartado 5, de la Ley del
          Impuesto sobre la Renta</Zakon>, incluye todos los gastos relacionados con el alquiler. No
          puedes sumarle los intereses ni una reparación grande.
        </Polozka>
        <Polozka>
          <strong>Las amortizaciones de los años con tanto alzado se pierden.</strong> Según
          el <Zakon>§ 26, apartado 8, de la Ley del Impuesto sobre la Renta</Zakon>, en un año con tanto
          alzado solo las llevas a efectos de registro. Ese año de amortización se pierde y el periodo de
          amortización no se alarga por él.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          <strong>Piso de dos habitaciones (2+kk) con un precio de adquisición de 2.000.000 CZK sin cuota del terreno, renta de 15.000 CZK al mes, es decir, 180.000 CZK al año.</strong>
        </p>
        <p>
          <strong>Tanto alzado:</strong> gastos 54.000 CZK, base imponible 126.000 CZK, impuesto del 15 % = 18.900 CZK.
        </p>
        <p>
          <strong>Gastos reales:</strong> amortización (lineal, 3,4 % a partir del segundo año) 68.000 + intereses de la hipoteca 40.000 + fondo de reparaciones
          18.000 + reparaciones 6.000 + seguro 3.000 + impuesto sobre bienes inmuebles 1.200 = 136.200 CZK.
          Base imponible 43.800 CZK, impuesto del 15 % = 6.570 CZK.
        </p>
        <p>
          La diferencia supera los 12.000 CZK en un solo año. Pero sin hipoteca y sin amortización, los
          gastos reales serían solo 28.200 CZK y el tanto alzado ganaría con claridad.
        </p>
      </Ramecek>
      <P>
        Tus propias cifras puedes probarlas en la <OdkazKalkulacka slug="dan-z-pronajmu">calculadora del
        impuesto del alquiler</OdkazKalkulacka> y la amortización, calcularla en
        la <OdkazKalkulacka slug="odpisy-nemovitosti">calculadora de amortizaciones</OdkazKalkulacka>.
        Ojo: la forma elegida ya no se puede cambiar con efecto retroactivo en una declaración presentada.
      </P>

      <H2 id="seznam">Qué puedes deducir</H2>
      <P>
        En general, es gasto lo que has invertido para obtener, asegurar y mantener los ingresos del
        alquiler. En un piso normal se trata sobre todo de esto:
      </P>
      <Tabulka
        hlavicka={['Gasto', 'A qué prestar atención']}
        radky={[
          ['Intereses de la hipoteca o del préstamo para el piso alquilado', 'Solo los intereses, no la amortización del capital. El certificado te lo manda el banco cada año.'],
          ['Amortización del piso', 'Quinto grupo de amortización, 30 años. El terreno no se amortiza.'],
          ['Aportaciones al fondo de reparaciones y a la administración del edificio', 'Gasto al pagarlas, salvo la parte destinada a una mejora técnica. Más abajo, más detalle.'],
          ['Reparaciones y mantenimiento que pagas tú', 'No las pequeñas reparaciones que paga el inquilino.'],
          ['Seguro del piso y de responsabilidad civil', 'Solo el seguro que se refiere al piso alquilado.'],
          ['Impuesto sobre bienes inmuebles', 'Por el piso alquilado, en el año del pago.'],
          ['Honorarios del administrador, comisión de la inmobiliaria, anuncios', 'Si se refieren al alquiler, no a la venta del piso.'],
          ['Comisiones de la cuenta del alquiler, desplazamientos al piso, franqueo', 'Tienes que poder acreditar la relación con el alquiler.'],
        ]}
      />
      <H3>Qué no es gasto</H3>
      <Seznam>
        <Polozka>
          <strong>Los servicios repercutidos al inquilino.</strong> Si cobras anticipos por el agua, la
          calefacción o la limpieza y los liquidas según los costes reales, según la instrucción GFŘ D-59
          no son ni ingreso ni gasto tuyo. Así que no los pongas en los gastos, aunque la comunidad de
          propietarios (SVJ) te los cobre a ti.
        </Polozka>
        <Polozka>
          <strong>La amortización del capital del préstamo.</strong> El dinero de la compra del piso se
          refleja en los gastos a través de las amortizaciones.
        </Polozka>
        <Polozka>
          <strong>Equipamiento y obras para uso propio.</strong> Si parte del año vives tú en el piso,
          los gastos se reducen proporcionalmente.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Los intereses de la hipoteca no puedes deducirlos dos veces. La deducción de intereses de la
          base imponible según el{' '}
          <Zakon>§ 15 de la Ley del Impuesto sobre la Renta</Zakon> está pensada para la vivienda propia,
          y si usas el piso para alquilarlo, según la ley solo se puede aplicar proporcionalmente. Los
          intereses del periodo de alquiler van a los gastos del alquiler, y solo con gastos reales. Con
          el tanto alzado no te sirven de nada.
        </p>
      </Ramecek>

      <H2 id="fond-oprav">Fondo de reparaciones: gasto ya al pagarlo</H2>
      <P>
        Sobre el <OdkazHeslo slug="fond-oprav">fondo de reparaciones</OdkazHeslo> (fond oprav) siguen
        circulando muchos consejos contradictorios. Antes sí se decía que el gasto era solo la
        reparación que la comunidad pagaba con el fondo. Hoy rige la instrucción de la Dirección General
        de Hacienda (Generální finanční ředitelství) <strong>GFŘ D-59</strong>, en concreto su parte
        relativa al <Zakon>§ 9, apartado 3</Zakon>:
      </P>
      <Seznam>
        <Polozka>
          Los pagos del propietario de una vivienda para gastos de funcionamiento, es decir, al fondo de
          reparaciones y a la cuenta de la comunidad, son para el contribuyente sin contabilidad
          un <strong>gasto deducible en el momento del pago</strong>. El fondo de reparaciones pagado en
          2026 va en la declaración de 2026.
        </Polozka>
        <Polozka>
          Si los pagos o una parte de ellos se destinan a una <strong>mejora técnica</strong> de las zonas
          comunes, por ejemplo el aislamiento térmico o un ascensor nuevo, son gasto solo después de
          terminarla, y a través de las amortizaciones.
        </Polozka>
        <Polozka>
          Si el dinero que ya aplicaste como gasto de funcionamiento acaba usándose para una mejora
          técnica, reduces tus gastos en el año en que se terminó la mejora. Tu parte en ella aumenta el
          precio de adquisición del piso.
        </Polozka>
      </Seznam>
      <P>
        En la práctica, esto significa estar atento a lo que aprueba la comunidad. Si la junta vota un
        aislamiento térmico financiado con el fondo, es una señal de que te afecta el punto sobre la
        reducción de gastos. El administrador suele decirte qué parte de la obra corresponde a tu
        vivienda.
      </P>
      <Ramecek druh="pozor">
        <p>
          El recibo de la comunidad mezcla dos cosas distintas: las aportaciones a la administración del
          edificio, que son coste tuyo como propietario, y los anticipos por servicios, que repercutes al
          inquilino. A los gastos solo va la primera parte. Por qué el fondo de reparaciones no va en los
          anticipos del inquilino lo analizo en el artículo
          sobre <OdkazClanek slug="co-nelze-uctovat-najemnikovi">lo que el casero no puede cobrar al
          inquilino</OdkazClanek>.
        </p>
      </Ramecek>

      <H2 id="oprava">Reparación o mejora técnica</H2>
      <P>
        Aquí es donde más se falla en las declaraciones. Una reparación la restas entera en el año en que
        la pagaste. Una <OdkazHeslo slug="technicke-zhodnoceni">mejora técnica</OdkazHeslo> (technické
        zhodnocení) se diluye en amortizaciones durante décadas.
      </P>
      <Tabulka
        hlavicka={['', 'Reparación', 'Mejora técnica']}
        radky={[
          ['Qué ocurre', 'Se elimina un desgaste o un daño; la cosa vuelve a su estado original.', 'Ampliación en altura, ampliación, obra de modificación, reconstrucción o modernización.'],
          ['Ejemplo', 'Cambiar un lavabo rajado por uno similar, un enlucido nuevo, reparar la cubierta del tejado.', 'Reformar el baño cambiando la distribución, instalaciones nuevas, aislamiento térmico, aire acondicionado.'],
          ['Fiscalmente', 'Gasto en el año del pago.', 'Por encima de 80.000 CZK aumenta el precio de adquisición y se amortiza.'],
        ]}
      />
      <P>
        El <Zakon>§ 33 de la Ley del Impuesto sobre la Renta</Zakon> define la <strong>reconstrucción</strong> como
        una intervención que cambia la finalidad o los parámetros técnicos del bien, y
        la <strong>modernización</strong> como la ampliación del equipamiento o de la utilidad. El límite
        de 80.000 CZK se calcula en total para cada bien, es decir, para el piso. Si los gastos en la
        mejora no superan los 80.000 CZK, puedes elegir: restarlos de inmediato como gasto o sumarlos al
        precio de adquisición y amortizarlos.
      </P>
      <Ramecek druh="priklad">
        <p>
          Entre dos inquilinos cambias en el baño la bañera por otra del mismo tamaño, pones azulejos
          nuevos en lugar de los agrietados y pintas. En total, 70.000 CZK. Es una reparación y la restas
          entera este año.
        </p>
        <p>
          Si sustituyeras la bañera por un plato de ducha, movieras el lavabo e hicieras instalaciones
          nuevas por 150.000 CZK, cambian los parámetros técnicos y se trata de una mejora técnica. Llega
          a los gastos solo a través de las amortizaciones, repartidas en lo que queda del periodo de
          amortización del piso.
        </p>
      </Ramecek>
      <P>
        En las obras de construcción, la frontera suele ser discutible. Por eso pide que las facturas
        mixtas se desglosen por partidas, para poder separar lo que es reparación y lo que es mejora. En
        una obra grande puedes pedir a la oficina tributaria una <strong>valoración vinculante</strong> (závazné
        posouzení) según el <Zakon>§ 33a de la Ley del Impuesto sobre la Renta</Zakon> sobre si se trata
        de una mejora técnica. Así tendrás seguridad antes de enviar la declaración.
      </P>

      <H2 id="doklady">Registros y cuánto tiempo guardar los justificantes</H2>
      <P>
        Quien aplica gastos reales debe llevar, según el <Zakon>§ 9, apartado 6, de la Ley del Impuesto
        sobre la Renta</Zakon>:
      </P>
      <Seznam>
        <Polozka>un registro de ingresos y gastos en orden cronológico,</Polozka>
        <Polozka>un registro de los bienes que amortiza,</Polozka>
        <Polozka>un registro de la dotación y el uso de la reserva para reparaciones, si la dota,</Polozka>
        <Polozka>en el año en que termina el alquiler, un registro de créditos y deudas.</Polozka>
      </Seznam>
      <P>
        No tiene por qué ser nada complicado; basta con una hoja de cálculo clara. Pero para cada gasto
        necesitas un justificante en el que se vea qué, cuándo, por cuánto y para qué piso.
      </P>
      <H3>Cuánto tiempo guardar los justificantes</H3>
      <P>
        Según el <Zakon>§ 97, apartado 5, del Código Tributario</Zakon>, los registros y justificantes se
        guardan hasta que vence el plazo para determinar el impuesto. Ese plazo, según
        el <Zakon>§ 148 del Código Tributario</Zakon>, es de tres años y empieza a correr el día en que
        venció el plazo para presentar la declaración. En determinadas circunstancias, por ejemplo tras
        una declaración complementaria o durante una inspección fiscal, se amplía, pero como máximo hasta
        diez años.
      </P>
      <Tabulka
        hlavicka={['Justificante', 'Cuántos años guardarlo']}
        radky={[
          ['Facturas de reparaciones, seguro, impuesto sobre bienes inmuebles, fondo de reparaciones', 'Al menos 3 años después del plazo de presentación de la declaración; mejor, más.'],
          ['Certificado del banco con los intereses', 'Igual que los demás gastos de ese año.'],
          ['Contrato de compraventa, documentos del precio de adquisición y de las mejoras técnicas', 'Durante todo el periodo de amortización y después hasta el final del plazo del último año de amortización.'],
          ['Contratos de arrendamiento, extractos con la renta', 'Al menos 3 años después del plazo de presentación de la declaración.'],
        ]}
      />
      <P>
        En las amortizaciones se trata en la práctica de décadas, porque el piso se amortiza en 30 años y
        tienes que poder acreditar el precio de adquisición en cualquier momento de ese periodo. Las
        copias electrónicas bastan si son legibles y completas.
      </P>

      <H2 id="vice-bytu">Varios pisos, cónyuges y copropietarios</H2>
      <H3>Varios pisos</H3>
      <P>
        Todos los ingresos del alquiler según el § 9 forman una sola base imponible parcial. Por
        eso <strong>no se puede aplicar la deducción a tanto alzado en un piso y los gastos reales en
        otro</strong>. Eliges una vez para todo. Si un piso tiene hipoteca y el otro está pagado, decide
        la suma. Aun así, registra los gastos por piso. Cuando vayas a vender uno o a valorar si compensa,
        lo necesitarás.
      </P>
      <H3>Cónyuges en gananciales</H3>
      <P>
        Si el piso forma parte de los bienes gananciales (společné jmění manželů), los ingresos del
        alquiler tributan según el{' '}
        <Zakon>§ 9, apartado 2, de la Ley del Impuesto sobre la Renta</Zakon> <strong>solo en uno de los
        cónyuges</strong>. Este declara todo el ingreso y todos los gastos. El alquiler no se divide a
        medias entre los cónyuges.
      </P>
      <H3>Copropiedad por cuotas</H3>
      <P>
        Si tienes el piso, por ejemplo, con un hermano o con tu pareja sin estar casados, cada uno tributa
        por su parte. Según el <Zakon>§ 12, apartado 2, de la Ley del Impuesto sobre la Renta</Zakon>: si
        no dividís los ingresos y gastos según las cuotas de copropiedad, solo podéis aplicar los gastos
        en su importe acreditado, es decir, no con el tanto alzado. Lo más sencillo es dividirlo todo
        según las cuotas que figuran en la hoja de propiedad del catastro (list vlastnictví).
      </P>
      <Ramecek druh="priklad">
        <p>
          Dos hermanos tienen un piso a medias. Renta de 200.000 CZK al año, gastos reales de 90.000 CZK.
          Cada uno declara 100.000 CZK de ingresos y 45.000 CZK de gastos. Si acordaran que el mayor se
          queda con el 60 % de la renta pero los gastos se siguen dividiendo a medias, perderían la
          posibilidad del tanto alzado.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          En Housio anotas los gastos en el piso concreto con su factura y categoría y, a final de año, los
          descargas en Excel junto con los pagos recibidos. Sirve como base para la declaración o para la
          contable, sobre todo si tienes varios pisos.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 de diciembre de 2026" zdroje={META.zdroje} />
    </>
  )
}
