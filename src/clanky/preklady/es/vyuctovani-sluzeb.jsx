import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni, OdkazKalkulacka } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vyuctovani-sluzeb',
  nadpis: 'Liquidación de gastos del alquiler en Chequia: plazos, justificantes y 50 CZK/día',
  perex: 'Cuándo debe entregarse la liquidación, qué debe incluir, cuánto tiempo tiene el inquilino para objetar y cuánto cuesta retrasarse. Según la Ley n.º 67/2013 Col., con un ejemplo calculado.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 9,
  sekce: [
    { id: 'co', nadpis: 'Qué se liquida y qué no' },
    { id: 'lhuty', nadpis: 'Cuatro plazos que debes conocer' },
    { id: 'jak', nadpis: 'Cómo preparar la liquidación paso a paso' },
    { id: 'obsah', nadpis: 'Qué debe incluir la liquidación' },
    { id: 'namitky', nadpis: 'Objeciones y consulta de los justificantes' },
    { id: 'pokuta', nadpis: 'Penalización de 50 CZK por día' },
    { id: 'zalohy', nadpis: 'Cambio de los anticipos para el año siguiente' },
  ],
  faq: [
    {
      otazka: '¿Qué pasa si no llego a hacer la liquidación en cuatro meses?',
      odpoved: 'La obligación no desaparece: tienes que hacer la liquidación aunque sea con retraso. Pero el inquilino adquiere derecho a una penalización de 50 CZK por cada día de retraso iniciado, salvo que hayáis pactado otro importe en el contrato. Puede compensarla con el saldo pendiente.',
    },
    {
      otazka: '¿Tengo que enseñarle al inquilino las facturas de los proveedores?',
      odpoved: 'Sí, si te lo pide por escrito en los 30 días siguientes a la entrega de la liquidación. Tienes que acreditar los costes de cada servicio, el método de reparto y cómo se fijaron los anticipos, y permitirle hacer copias. Para atender la petición tienes 30 días.',
    },
    {
      otazka: '¿Qué pasa si el inquilino no paga el saldo pendiente?',
      odpoved: 'El saldo pendiente vence en el plazo pactado en la liquidación, como muy tarde en cuatro meses desde su entrega. Después es una deuda como cualquier otra: puedes compensarla con la fianza y reclamarla. Además, la deuda por servicios cuenta a la hora de valorar si el inquilino incumple sus obligaciones de forma especialmente grave.',
    },
    {
      otazka: '¿Puedo subir los anticipos sin el consentimiento del inquilino?',
      odpoved: 'Sí, cuando cambia el precio del servicio, el consumo o el número de personas. Tienes que comunicar el cambio por escrito y justificarlo, normalmente con la última liquidación. No hace falta una adenda al contrato si el contrato permite fijar los anticipos.',
    },
    {
      otazka: '¿Se puede pactar un pago a tanto alzado en lugar de la liquidación?',
      odpoved: 'La ley admite el pago a tanto alzado por servicios, pero solo mediante acuerdo por escrito y con limitaciones, sobre todo en la calefacción y el agua caliente, que por regla general deben repartirse según contadores. Antes de aceptar un tanto alzado, haz que te revisen las condiciones; un tanto alzado mal pactado no te libra de la obligación de liquidar.',
    },
  ],
  zdroje: ['Ley n.º 67/2013 Col., § 6 a § 13'],
}

export default function VyuctovaniSluzeb() {
  return (
    <>
      <Perex>
        La liquidación de los servicios (vyúčtování služeb) tiene plazos fijos, y si no los cumples te
        arriesgas a una penalización por cada día de retraso. Las reglas están en la <Zakon>Ley n.º 67/2013 Col.</Zakon> Las
        disputas por la liquidación están entre las más frecuentes entre casero e inquilino, y casi
        siempre se deben a que faltan justificantes o no se cumplió un plazo.
      </Perex>

      <Shrnuti>
        <li>Debes entregar la liquidación en los 4 meses siguientes al final del periodo de liquidación.</li>
        <li>El inquilino tiene 30 días para objetar y para pedir los justificantes; tú tienes 30 días para ambas cosas.</li>
        <li>El saldo a favor o en contra se salda en los 4 meses siguientes a la entrega de la liquidación.</li>
        <li>Por el retraso se genera un derecho a 50 CZK por cada día iniciado.</li>
        <li>La renta no se liquida: solo los anticipos por servicios.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">Qué se liquida y qué no</H2>
      <P>
        Por servicios se entienden las prestaciones vinculadas al uso del piso: suministro de calefacción
        y agua caliente, agua fría, alcantarillado, iluminación y limpieza de las zonas comunes, recogida
        de basura, funcionamiento del ascensor, chimeneas y, en su caso, otros que acordéis.
      </P>
      <Tabulka
        hlavicka={['Se liquida', 'No se liquida']}
        radky={[
          ['Anticipos de calefacción y agua caliente', 'La renta: es un importe fijo'],
          ['Anticipos de agua fría y alcantarillado', 'La fianza (jistota): se devuelve por separado'],
          ['Limpieza, ascensor, iluminación de zonas comunes', 'La energía contratada directamente a nombre del inquilino'],
          ['Recogida de basura', 'El fondo de reparaciones, si es un coste tuyo como propietario'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Lo que no está pactado en el contrato como servicio no puedes cobrárselo al inquilino, tampoco
          en la liquidación. Por eso la lista de servicios debe ir directamente en el <OdkazClanek slug="najemni-smlouva">contrato de arrendamiento</OdkazClanek>,
          no aparecer por primera vez en la liquidación.
        </p>
      </Ramecek>

      <H2 id="lhuty">Cuatro plazos que debes conocer</H2>
      <Tabulka
        hlavicka={['Plazo', 'Qué hay que hacer', 'Desde cuándo corre']}
        radky={[
          ['4 meses', 'entregar la liquidación al inquilino', 'desde el final del periodo de liquidación'],
          ['30 días', 'el inquilino puede pedir los justificantes y presentar objeciones', 'desde la entrega de la liquidación'],
          ['30 días', 'tú debes aportar los justificantes y resolver las objeciones', 'desde la recepción de la petición u objeciones'],
          ['4 meses', 'saldar el saldo a favor o en contra', 'desde la entrega de la liquidación'],
        ]}
      />
      <P>
        Si el periodo de liquidación es el año natural, eso significa: la liquidación de 2026 debe estar
        en manos del inquilino como muy tarde <strong>a finales de abril de 2027</strong> y el dinero se
        salda como muy tarde a finales de agosto de 2027.
      </P>
      <Ramecek druh="pozor">
        <p>
          El plazo se cuenta desde la <strong>entrega</strong>, no desde el envío. Envía la liquidación de
          forma que puedas demostrar la entrega: por correo certificado, por buzón de datos (datová
          schránka) o con firma de recibido. Si el inquilino afirma que no recibió nada, la carga de la
          prueba recae en quien debía entregarla.
        </p>
      </Ramecek>

      <H2 id="jak">Cómo preparar la liquidación paso a paso</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Reúne las facturas</strong> de los proveedores de todo el periodo y la liquidación de la
          comunidad de propietarios (společenství vlastníků) o de la cooperativa, si el piso está en un
          edificio así.
        </Polozka>
        <Polozka>
          <strong>Reparte los costes.</strong> Lo que se mide, repártelo según los contadores. Lo que no
          se mide, según la clave pactada: lo más habitual es el número de personas o la superficie. Para
          la calefacción y el agua caliente producida de forma centralizada, la ley tiene reglas propias
          sobre la proporción entre el componente básico y el de consumo.
        </Polozka>
        <Polozka>
          <strong>Resta los anticipos pagados</strong> en ese periodo. Ojo: los que el inquilino
          <em> pagó realmente</em>, no los que debía pagar.
        </Polozka>
        <Polozka>
          <strong>Calcula el saldo a favor o en contra</strong> y escribe cuándo y cómo se saldará.
        </Polozka>
        <Polozka>
          <strong>Entrégala de forma demostrable</strong> y apunta la fecha de entrega: desde ella corren
          todos los demás plazos.
        </Polozka>
      </Seznam>

      <H2 id="obsah">Qué debe incluir la liquidación</H2>
      <Seznam>
        <Polozka>identificación del piso, del inquilino y del periodo de liquidación,</Polozka>
        <Polozka>para cada servicio, el coste real y el método de reparto,</Polozka>
        <Polozka>el consumo según los contadores allí donde se reparte con ellos,</Polozka>
        <Polozka>la suma de los anticipos que el inquilino pagó en el periodo,</Polozka>
        <Polozka>el saldo resultante a favor o en contra,</Polozka>
        <Polozka>la fecha y la forma de liquidarlo.</Polozka>
      </Seznam>
      <P>
        Un único importe global de «servicios 55.600 CZK» no es una liquidación. Tiene que verse cuánto
        costó la calefacción, cuánto el agua y con qué criterio se repartió.
      </P>

      <Ramecek druh="priklad">
        <p>
          Anticipos de 4.000 CZK al mes, es decir, 48.000 CZK al año. Costes reales de 55.600 CZK:
          calefacción 31.000, agua fría 9.800, agua caliente 8.300, zonas comunes y basura 6.500.
        </p>
        <p>
          El saldo pendiente es de <strong>7.600 CZK</strong>. Entregas la liquidación el 20 de abril, así
          que el pago debe hacerse como muy tarde el 20 de agosto. A la vez, es una señal para subir el
          anticipo a unos
          <strong> 4.650 CZK</strong>, para que no se repita el año que viene.
        </p>
      </Ramecek>

      <H2 id="namitky">Objeciones y consulta de los justificantes</H2>
      <P>
        En los 30 días siguientes a la entrega de la liquidación, el inquilino puede pedirte por escrito
        que acredites los costes de cada servicio, el método de reparto, cómo se fijaron los anticipos y
        cómo se hizo la liquidación, y que le permitas hacer copias de los justificantes. Debes atender
        esta petición en los 30 días siguientes a recibirla.
      </P>
      <P>
        Las objeciones sobre el método y el contenido de la liquidación las presenta el inquilino también
        en los 30 días siguientes a la entrega de la liquidación o, en su caso, a la aportación de los
        justificantes. <strong>Si no las presenta en ese plazo, se considera que está de acuerdo con la
        liquidación.</strong> Las objeciones presentadas a tiempo debes resolverlas en 30 días.
      </P>

      <H2 id="pokuta">Penalización de 50 CZK por día</H2>
      <P>
        Si no cumples una obligación legal (típicamente, no entregas la liquidación a tiempo o no aportas
        los justificantes), la otra parte adquiere derecho a una penalización de <strong>50 CZK por cada
        día de retraso iniciado</strong>, salvo que hayáis pactado otro importe en el contrato.
      </P>
      <Ramecek druh="priklad">
        <p>
          La liquidación debía entregarse el 30 de abril y la enviaste el 31 de julio. Son 92 días de
          retraso, es decir, <strong>4.600 CZK</strong>. El inquilino puede compensarlos con el saldo
          pendiente de 7.600 CZK, así que solo te pagará 3.000 CZK.
        </p>
      </Ramecek>
      <P>
        La penalización funciona en ambos sentidos: también la paga el inquilino si no comunica un cambio
        en el número de personas o no acredita lo que debe.
      </P>

      <H2 id="zalohy">Cambio de los anticipos para el año siguiente</H2>
      <P>
        La liquidación es el mejor momento para ajustar los anticipos a la realidad. Puedes cambiarlos
        cuando cambia el precio del servicio, el consumo o el número de personas en el piso. Comunica el
        cambio por escrito y justifícalo: basta con remitir a la última liquidación. Anota el nuevo
        importe en la <OdkazClanek slug="evidencni-list">hoja de registro del alquiler</OdkazClanek>, si el
        contrato remite a ella; así no necesitas una adenda. Cómo calcular el nuevo anticipo lo explica el
        artículo sobre los <OdkazClanek slug="zalohy-na-sluzby">anticipos por servicios</OdkazClanek>.
      </P>
      <P>
        La renta es otra cosa y se cambia con su propio procedimiento: mira el
        artículo <OdkazClanek slug="zvyseni-najmu">sobre la subida de la renta</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio lleva en cada piso los anticipos y los pagos realmente recibidos mes a mes, así que la
          base para la liquidación se va formando sobre la marcha en lugar de en una sola tarde de abril.
          Ves la diferencia entre lo previsto y lo pagado en cada mes, y si el anticipo se queda corto de
          forma continuada, te das cuenta antes de que acabe el año.
        </p>
      </Ramecek>

      <Ramecek druh="vzor">
        <p>
          ¿No quieres calcularlo a mano? Usa la <OdkazKalkulacka slug="vyuctovani-sluzeb">calculadora de liquidación de servicios</OdkazKalkulacka>:
          calcula directamente en el navegador y no envía nada a ninguna parte.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 de octubre de 2026" zdroje={META.zdroje} />
    </>
  )
}
