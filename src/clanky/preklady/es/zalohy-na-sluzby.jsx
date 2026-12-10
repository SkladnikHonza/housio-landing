import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zalohy-na-sluzby',
  nadpis: 'Anticipos por servicios en Chequia en 2027: cómo fijarlos y cuándo cambiarlos',
  perex: 'La parte regulada de la electricidad y del gas subirá ligeramente desde enero de 2027, y la liquidación de 2026 mostrará si los anticipos bastaron. Cuándo puedes cambiar los anticipos sin la firma del inquilino, cómo calcular el nuevo anticipo y cómo notificar el cambio para que sea válido.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'energie', nadpis: 'Qué pasa con los precios de la energía en 2027' },
    { id: 'kdo-plati', nadpis: 'Electricidad y gas: a cargo del inquilino o a través de ti' },
    { id: 'zakon', nadpis: 'Cuándo puedes cambiar los anticipos' },
    { id: 'vypocet', nadpis: 'Cómo calcular el nuevo anticipo' },
    { id: 'oznameni', nadpis: 'La notificación y la hoja de registro' },
    { id: 'komunikace', nadpis: 'Cómo planteárselo al inquilino' },
  ],
  faq: [
    {
      otazka: '¿Puedo subir los anticipos por servicios sin el consentimiento del inquilino?',
      odpoved: 'Sí. Según el § 4, apartado 4, de la Ley n.º 67/2013 Col., el prestador de servicios puede cambiar el anticipo mensual en la medida correspondiente al cambio del precio del servicio o por otros motivos justificados, por ejemplo al cambiar el alcance del servicio. Tienes que notificar el cambio al inquilino por escrito y justificarlo debidamente.',
    },
    {
      otazka: '¿Desde cuándo rige el nuevo importe del anticipo?',
      odpoved: 'Como pronto, desde el primer día del mes siguiente a la entrega de la notificación escrita. Si el inquilino recibe la notificación el 20 de enero, el nuevo anticipo puede regir como pronto desde el 1 de febrero. Con efecto retroactivo no se puede subir.',
    },
    {
      otazka: '¿Qué pasa si no justifico el cambio de los anticipos?',
      odpoved: 'Entonces la subida no se produce: la ley lo dice expresamente. El inquilino sigue pagando el anticipo original. Por eso, escribe una justificación concreta: cuánto ha subido el proveedor o qué mostró la liquidación, mejor con cifras.',
    },
    {
      otazka: '¿Tengo que cambiar los anticipos por la subida de la parte regulada de la energía desde enero de 2027?',
      odpoved: 'No tienes por qué. La parte regulada de la electricidad sube de media un 2,8 % y la del gas un 3,6 %, pero en el precio total influye también la tarifa del proveedor. Si los anticipos de 2026 apenas llegaron, es razonable ajustarlos. Si salió un saldo a favor del inquilino, a menudo basta con dejarlos como están.',
    },
    {
      otazka: '¿Puedo también bajar los anticipos?',
      odpoved: 'Sí, y si la liquidación muestra un gran saldo a favor del inquilino, es lo justo con él. Los anticipos deben corresponder a los costes previstos, no ser un ahorro forzoso. Notifica la bajada igual que una subida: por escrito y con el motivo.',
    },
  ],
  zdroje: [
    'Ley n.º 67/2013 Col., § 3, § 4, § 7, § 8 y § 12',
    'Oficina Reguladora de la Energía (Energetický regulační úřad), resoluciones de precios para 2027 (nota de prensa de diciembre de 2026)',
  ],
}

export default function ZalohyNaSluzby() {
  return (
    <>
      <Perex>
        Los anticipos por servicios (zálohy na služby) son la parte menos divertida del alquiler. Nadie
        se ocupa de ellos hasta que en primavera llega la liquidación con un saldo pendiente que el
        inquilino no tiene con qué pagar. Y el cambio de año es el momento ideal para ponerlos al día: la
        energía tiene precios nuevos, tienes en la mano las cifras de todo el año y la ley te permite
        ajustar los anticipos incluso sin la firma del inquilino. Solo tienes que hacerlo bien.
      </Perex>

      <Shrnuti>
        <li>La parte regulada de la electricidad sube desde enero de 2027 de media un 2,8 %, y la del gas un 3,6 %. La contribución a las renovables (POZE) sigue siendo cero.</li>
        <li>Puedes cambiar los anticipos de forma unilateral, pero solo con una notificación escrita y justificada.</li>
        <li>El nuevo anticipo rige como pronto desde el primer día del mes siguiente a la entrega de la notificación. Nunca con efecto retroactivo.</li>
        <li>Calcula el nuevo anticipo servicio por servicio, a partir de los costes reales y de las subidas conocidas.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="energie">Qué pasa con los precios de la energía en 2027</H2>
      <P>
        El precio de la electricidad y del gas tiene dos partes. La <strong>parte regulada</strong> (distribución,
        servicios del sistema y otras tarifas) la fija la Oficina Reguladora de la Energía (Energetický
        regulační úřad) y todos la pagan igual según la zona de distribución y la tarifa. La <strong>parte
        comercial</strong> (la electricidad en sí, el gas como materia prima) depende de la tarifa o del
        contrato con el proveedor.
      </P>
      <Tabulka
        hlavicka={['', 'Qué cambia desde el 1 de enero de 2027']}
        radky={[
          ['Electricidad, parte regulada para hogares', 'de media +2,8 % interanual'],
          ['Gas, parte regulada para hogares', 'de media +3,6 % interanual'],
          ['Contribución a POZE (fuentes renovables)', 'sigue siendo cero; el apoyo lo sigue pagando el Estado con cargo al presupuesto'],
          ['Parte comercial', 'según el proveedor; con precio fijo, sin cambios hasta que venza'],
        ]}
      />
      <P>
        Para la mayoría de los pisos esto supone una subida moderada, ningún salto. Pero la parte regulada
        es solo una parte de la factura. Si a tu inquilino o a ti os vence el precio fijo en 2027, el precio
        total puede moverse más de un par de puntos porcentuales en cualquier dirección. Del mismo modo, la
        calefacción de la red urbana y el agua con el alcantarillado tienen sus propias tarifas, que cambian
        según el proveedor y el municipio. Por eso no tiene sentido subir todos los anticipos en bloque «con
        la inflación». Mira qué pagas en concreto en tu piso y a quién.
      </P>

      <H2 id="kdo-plati">Electricidad y gas: a cargo del inquilino o a través de ti</H2>
      <P>
        Lo decide a nombre de quién está el <OdkazHeslo slug="odberne-misto">punto de suministro</OdkazHeslo> (odběrné místo).
      </P>
      <H3>Punto de suministro a nombre del inquilino</H3>
      <P>
        El inquilino tiene su propio contrato con el proveedor, le paga los anticipos directamente y el
        proveedor se los ajusta él mismo. Tú no tienes nada que ver. La electricidad y el gas no entran
        entonces ni en tus anticipos ni en la liquidación. Es la variante más sencilla y, en el alquiler de
        larga duración, la recomendamos. Solo anota las lecturas de los contadores en la entrega del piso en
        el{' '}
        <OdkazClanek slug="predavaci-protokol">acta de entrega</OdkazClanek>.
      </P>
      <H3>El contrato con el proveedor sigue a tu nombre</H3>
      <P>
        Los anticipos al proveedor los pagas tú y se los cobras al inquilino. La Ley n.º 67/2013 Col. no
        menciona expresamente la electricidad en la lista de servicios del <Zakon>§ 3</Zakon>, pero la lista
        es solo ejemplificativa («en particular»). Si repercutes la electricidad o el gas, indícalos en el
        contrato como un servicio con anticipo propio y, a final de año, liquídalos igual que el agua o la
        calefacción. Repercute al inquilino los costes reales según las facturas, sin ningún recargo.
      </P>
      <Ramecek druh="pozor">
        <p>
          Si la energía está a tu nombre y el proveedor te sube los anticipos desde enero, eso no se traslada
          solo al inquilino. Tienes que notificarle el nuevo anticipo con el procedimiento que se explica más
          abajo. Si no, la diferencia la pagas tú todo el año y la compensas en la liquidación, es decir, como
          pronto en la primavera de 2028.
        </p>
      </Ramecek>

      <H2 id="zakon">Cuándo puedes cambiar los anticipos</H2>
      <P>
        Las reglas están en el <Zakon>§ 4 de la Ley n.º 67/2013 Col.</Zakon> El importe de los anticipos
        primero lo pactáis el inquilino y tú en el contrato. Si no llegáis a un acuerdo, los fijas como la
        parte mensual de los costes anuales previstos según el año anterior, el último periodo de liquidación
        o los precios previstos del año en curso.
      </P>
      <P>
        Durante el año, puedes cambiar el anticipo mensual:
      </P>
      <Seznam>
        <Polozka>
          <strong>en la medida correspondiente al cambio del precio del servicio</strong>, por ejemplo si la
          empresa de calefacción o la de aguas suben precios, o si la comunidad de propietarios (SVJ) te sube
          los anticipos de calefacción,
        </Polozka>
        <Polozka>
          <strong>por otros motivos justificados</strong>; la ley pone como ejemplo el cambio del alcance o
          de la calidad del servicio.
        </Polozka>
      </Seznam>
      <P>
        Un motivo frecuente en la práctica es el cambio del número de personas en el piso, según el cual se
        reparten algunos servicios. Según el <Zakon>§ 12</Zakon>, el inquilino debe comunicártelo por escrito
        y sin demora injustificada. Lo mismo vale para un mayor consumo que haya mostrado la liquidación. La
        ley no lo menciona expresamente, así que en la notificación respáldalo siempre con cifras.
      </P>
      <P>
        Dos frases del <Zakon>§ 4, apartado 4</Zakon>, son clave en la práctica: el anticipo modificado se
        puede exigir <strong>como pronto desde el primer día del mes siguiente a la entrega de la
        notificación escrita</strong>. Y si el cambio no está debidamente justificado en la notificación,
        <strong> la subida no se produce</strong>.
      </P>
      <P>
        De ahí salen tres reglas prácticas. La notificación debe ser <strong>por escrito</strong>, debe
        estar <strong>entregada</strong> (cuenta el día en que la recibió el inquilino, no cuándo la enviaste)
        y debe tener un <strong>motivo concreto</strong>. No necesitas el consentimiento del inquilino. Pero
        subir el anticipo solo para ir sobre seguro, o usarlo como subida encubierta de la renta, no se puede.
        La renta tiene sus <OdkazClanek slug="zvyseni-najmu">propias reglas</OdkazClanek>.
      </P>

      <H2 id="vypocet">Cómo calcular el nuevo anticipo</H2>
      <P>
        La mejor base es la <OdkazClanek slug="vyuctovani-sluzeb">liquidación de
        servicios</OdkazClanek> (vyúčtování služeb) recién hecha de 2026. Si el periodo de liquidación es el
        año natural, tienes que entregársela al inquilino a más tardar el 30 de abril de 2027.
        El procedimiento:
      </P>
      <Seznam cislovany>
        <Polozka>Toma los costes reales del año <strong>servicio por servicio</strong>, no en una sola cantidad.</Polozka>
        <Polozka>Divídelos entre doce, o entre el número de meses que el inquilino vivió en el piso.</Polozka>
        <Polozka>Suma las subidas que ya conoces: nueva tarifa, nuevos anticipos de la comunidad, fin del precio fijo.</Polozka>
        <Polozka>Redondea al alza con criterio, por ejemplo a múltiplos de cincuenta coronas.</Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Piso 2+1 en una ciudad; la calefacción y el agua van a través de la comunidad de propietarios y la
          electricidad la tiene el inquilino a su nombre. Anticipos hasta ahora: 2.500 CZK al mes (calefacción 1.400, agua 700, ascensor y limpieza 250, basura 150), es decir, 30.000 CZK al año. La liquidación de 2026 mostró
          unos costes de 32.800 CZK y un saldo pendiente de 2.800 CZK. La comunidad sube desde enero de 2027 los anticipos de calefacción un 5 %.
        </p>
      </Ramecek>
      <Tabulka
        hlavicka={['Servicio', 'Costes 2026', 'Al mes', 'Nuevo anticipo 2027']}
        radky={[
          ['Calefacción y agua caliente', '18.400 CZK', '1533 CZK', '1650 CZK (+5 % y redondeo)'],
          ['Agua fría y alcantarillado', '9600 CZK', '800 CZK', '800 CZK'],
          ['Ascensor, limpieza, iluminación', '3000 CZK', '250 CZK', '250 CZK'],
          ['Recogida de basura', '1800 CZK', '150 CZK', '150 CZK'],
          ['Total', '32.800 CZK', '2733 CZK', '2850 CZK'],
        ]}
      />
      <P>
        Una diferencia de 350 CZK al mes parece desagradable, pero el inquilino sale mejor parado que con otro
        saldo pendiente de tres mil en primavera. El resultado aproximado te lo calcula también la{' '}
        <OdkazKalkulacka slug="vyuctovani-sluzeb">calculadora de la liquidación de servicios</OdkazKalkulacka>,
        que a partir de la liquidación propone directamente un nuevo anticipo. El margen para las subidas
        añádelo tú.
      </P>

      <H2 id="oznameni">La notificación y la hoja de registro</H2>
      <P>
        Cómo hacer el cambio técnicamente depende de tu contrato. Si el contrato dice que el importe de los
        anticipos figura en la <OdkazHeslo slug="evidencni-list">hoja de registro</OdkazHeslo> (evidenční list) y que
        puedes cambiarlo mediante notificación escrita, envías al inquilino una nueva hoja de registro con una
        carta de acompañamiento. Cómo debe ser la hoja y qué frase del contrato es la decisiva lo explica el artículo
        sobre la <OdkazClanek slug="evidencni-list">hoja de registro</OdkazClanek>.
      </P>
      <P>En la notificación no puede faltar:</P>
      <Seznam>
        <Polozka>la identificación del piso y del contrato de arrendamiento,</Polozka>
        <Polozka>el importe actual y el nuevo de los anticipos, desglosado por servicios,</Polozka>
        <Polozka>la fecha desde la que rige el nuevo anticipo (el primer día del mes siguiente a la entrega, o más tarde),</Polozka>
        <Polozka>el motivo del cambio con cifras, por ejemplo «liquidación de 2026 y subida del 5 % de los anticipos de calefacción por parte de la comunidad desde el 1 de enero de 2027»,</Polozka>
        <Polozka>el nuevo pago mensual total, para que el inquilino sepa cuánto enviar.</Polozka>
      </Seznam>
      <Ramecek druh="vzor">
        <p>
          «Sobre la base de la liquidación de servicios de 2026, que usted recibió el 15 de marzo de 2027, y
          de la subida de los anticipos de calefacción que nos ha fijado la comunidad de propietarios desde el
          1 de enero de 2027, conforme al § 4, apartado 4, de la Ley n.º 67/2013 Col., modifico los anticipos
          mensuales por servicios del siguiente modo: calefacción y agua caliente 1650 CZK (hasta ahora
          1400 CZK), agua fría y alcantarillado 800 CZK (hasta ahora 700 CZK); los demás servicios, sin
          cambios. El nuevo importe rige desde el 1 de abril de 2027. El pago mensual total, incluida la renta,
          asciende desde esa fecha a … CZK.»
        </p>
      </Ramecek>
      <P>
        Vigila la entrega. Lo más seguro es entregar la notificación en mano contra firma, enviarla por correo
        certificado o por correo electrónico, si el contrato admite expresamente el correo electrónico como
        forma de entrega. Si el inquilino no recibe la notificación, el nuevo anticipo no rige.
      </P>

      <H2 id="komunikace">Cómo planteárselo al inquilino</H2>
      <P>
        La ley no exige el consentimiento del inquilino, pero una buena relación sí. Algunas cosas que funcionan:
      </P>
      <Seznam>
        <Polozka>
          <strong>Envía el cambio junto con la liquidación.</strong> El inquilino ve las cifras y entiende por
          qué cambia el anticipo. Sin la liquidación, parece arbitrario.
        </Polozka>
        <Polozka>
          <strong>Muéstrale que es en su interés.</strong> Los anticipos no son ingreso tuyo; a final de año
          todo se liquida. Un anticipo más alto solo reparte el saldo pendiente entre los meses.
        </Polozka>
        <Polozka>
          <strong>Dale tiempo.</strong> Aunque el nuevo anticipo pudiera regir desde el mes que viene,
          retrasarlo un mes no cuesta nada y el inquilino tiene tiempo de cambiar su transferencia periódica.
        </Polozka>
        <Polozka>
          <strong>Bájalos cuando proceda.</strong> Tras un gran saldo a su favor, baja los anticipos. El
          inquilino lo recordará la próxima vez que los subas.
        </Polozka>
        <Polozka>
          <strong>Ofrece la documentación.</strong> El inquilino tiene derecho, en los 30 días siguientes a la
          entrega de la liquidación, a pedir que se le acrediten los costes y la forma de fijar los anticipos, y
          tú debes atenderle en un plazo de 30 días (<Zakon>§ 8</Zakon>). Si le enseñas tú mismo las facturas,
          la mayoría de las preguntas desaparecen.
        </Polozka>
      </Seznam>
      <P>
        Si el inquilino se resiste o sigue enviando la cantidad antigua, no lo conviertas enseguida en una
        disputa. Comprueba que la notificación se entregó y estaba justificada. Si es así, la diferencia es un
        anticipo adeudado y lo resuelves como cualquier otro impago. Como muy tarde, se compensa en la liquidación.
      </P>

      <Ramecek druh="housio">
        <p>
          En Housio tienes en cada alquiler el calendario de pagos con la renta y los anticipos por separado. El nuevo anticipo lo configuras en el contrato y los meses ya registrados se quedan con la cantidad original. La liquidación
          anual de servicios de Housio te muestra directamente también el nuevo anticipo recomendado. La
          notificación al inquilino, eso sí, la envías tú: Housio no envía nada a los inquilinos.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 de diciembre de 2026" zdroje={META.zdroje} />
    </>
  )
}
