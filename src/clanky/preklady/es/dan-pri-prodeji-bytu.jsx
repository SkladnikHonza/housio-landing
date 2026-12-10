import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dan-pri-prodeji-bytu',
  nadpis: 'Impuestos al vender un piso en Chequia: cinco años, diez o ninguno',
  perex: 'En 2021 el plazo de tenencia pasó de cinco a diez años, pero solo para los pisos adquiridos desde entonces. Para los anteriores sigue valiendo el de cinco. Cuándo está exento el ingreso por la venta, qué hacer si no cumples el plazo y cómo se calcula la base imponible.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 9,
  sekce: [
    { id: 'tri-cesty', nadpis: 'Tres vías hacia la exención' },
    { id: 'casovy-test', nadpis: 'El plazo de tenencia: cinco o diez años' },
    { id: 'bydliste', nadpis: 'Dos años de residencia' },
    { id: 'bytova-potreba', nadpis: 'Dinero destinado a tu propia vivienda' },
    { id: 'zaklad', nadpis: 'Si no estás exento: cómo se calcula el impuesto' },
    { id: 'chyby', nadpis: 'Cuatro errores que cuestan cientos de miles' },
  ],
  faq: [
    {
      otazka: '¿A mi piso se le aplica el plazo de cinco o el de diez años?',
      odpoved: 'Lo decide la fecha de adquisición de la propiedad. A los inmuebles adquiridos hasta el 31 de diciembre de 2020 se les aplica el plazo original de cinco años; a los adquiridos desde el 1 de enero de 2021, el de diez. Así se desprende de la disposición transitoria de la Ley n.º 386/2020 Col.',
    },
    {
      otazka: '¿Desde cuándo se cuenta el plazo: desde la firma del contrato o desde el catastro?',
      odpoved: 'Desde la adquisición de la propiedad, es decir, desde los efectos jurídicos de la inscripción en el catastro. Estos se producen en la fecha de presentación de la solicitud de inscripción, no en la fecha en que resolvió el catastro. La fecha de firma del contrato de compraventa por sí sola no es decisiva.',
    },
    {
      otazka: '¿Tengo que incluir la venta en la declaración aunque esté exenta?',
      odpoved: 'El ingreso exento no se incluye en la declaración. Pero ojo con la obligación de comunicar los ingresos exentos de más de 5 millones de coronas: la cumples con una comunicación aparte a la oficina tributaria (finanční úřad), no con la declaración.',
    },
    {
      otazka: '¿Se sigue pagando el impuesto sobre la adquisición de inmuebles?',
      odpoved: 'No. Lo derogó la Ley n.º 386/2020 Col., y también se extinguieron las obligaciones cuyo plazo de declaración venció a partir del 31 de marzo de 2020. Así que el comprador no paga nada de aquel cuatro por ciento del precio.',
    },
    {
      otazka: '¿Qué pasa si vendo el piso con pérdidas?',
      odpoved: 'La pérdida por la venta de un inmueble según el § 10 no se puede aplicar contra otros tipos de ingresos. Solo se puede compensar con otro ingreso del mismo tipo en el mismo año, es decir, con la ganancia de otra venta.',
    },
    {
      otazka: '¿Se acorta el plazo si heredé el piso?',
      odpoved: 'En una herencia de un pariente en línea directa o del cónyuge, el plazo se acorta en el tiempo durante el cual el causante fue propietario del inmueble de forma demostrable. Con otros causantes no se acorta.',
    },
  ],
  zdroje: [
    '§ 4, apartado 1, letras a) y b), de la Ley del Impuesto sobre la Renta',
    'Ley n.º 386/2020 Col. (derogación del impuesto sobre la adquisición, disposiciones transitorias)',
    '§ 10 y § 38v de la Ley del Impuesto sobre la Renta',
  ],
}

export default function DanPriProdejiBytu() {
  return (
    <>
      <Perex>
        La mayoría de las ventas de pisos están exentas de impuestos. Pero «la mayoría» es un consuelo
        pobre cuando justo tú no entras en ella: en un piso de cinco millones se trata de cientos de
        miles de coronas.
      </Perex>

      <Shrnuti>
        <li>Adquirido hasta finales de 2020 → plazo de tenencia de 5 años. Desde 2021 → 10 años.</li>
        <li>Dos años de residencia en el piso eximen con independencia del plazo de tenencia.</li>
        <li>Destinar el dinero a tu propia vivienda exime aunque no se cumpla el plazo.</li>
        <li>El impuesto sobre la adquisición de inmuebles se derogó; el comprador no paga nada.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="tri-cesty">Tres vías hacia la exención</H2>
      <P>
        La ley ofrece tres motivos independientes por los que no tienes que tributar por el ingreso de
        la venta. Basta con cumplir uno de ellos.
      </P>
      <Tabulka
        hlavicka={['Vía', 'Condición', 'Dónde está en la ley']}
        radky={[
          ['Plazo de tenencia', 'has sido propietario 5 o 10 años, según la fecha de adquisición', '§ 4, apdo. 1, letra b)'],
          ['Residencia', 'has tenido tu residencia en el piso los últimos 2 años antes de la venta', '§ 4, apdo. 1, letra a)'],
          ['Necesidad de vivienda', 'destinas el dinero a cubrir tu propia necesidad de vivienda', '§ 4, apdo. 1, letras a) y b)'],
        ]}
      />
      <P>
        En un piso de inversión en el que nunca has vivido y cuyo dinero quieres usar en otra cosa, solo
        queda una: el plazo de tenencia (časový test). Por eso es del que más se habla.
      </P>

      <H2 id="casovy-test">El plazo de tenencia: cinco o diez años</H2>
      <P>
        Hasta 2020, el plazo de tenencia era de cinco años. La Ley n.º 386/2020 Col. lo amplió a diez
        años desde el 1 de enero de 2021. Lo esencial es lo que dice su disposición transitoria: a un
        inmueble adquirido
        <strong> antes</strong> de la entrada en vigor del cambio se le aplica la exención según la redacción anterior.
      </P>
      <Ramecek druh="priklad">
        <p>
          Piso comprado en septiembre de 2019 → se aplica el plazo de cinco años; desde septiembre de 2024 la venta está exenta.<br />
          Piso comprado en febrero de 2021 → se aplica el plazo de diez años; estará exento a partir de febrero de 2031.<br />
          Dos vecinos, pisos casi iguales, cinco años de diferencia.
        </p>
      </Ramecek>
      <P>
        El plazo se cuenta desde la <strong>adquisición de la propiedad</strong>, que en un inmueble
        inscrito en el catastro es el día en que se produjeron los efectos jurídicos de la inscripción,
        es decir, el día en que se presentó la solicitud de inscripción. No el día de la firma del
        contrato de compraventa ni el día en que resolvió el catastro.
      </P>
      <Ramecek druh="pozor">
        <p>
          El <Zakon>§ 4</Zakon> tiene en ambos plazos una excepción que se suele olvidar: la exención no se
          aplica a los inmuebles que están o estuvieron en el periodo relevante afectos al patrimonio
          empresarial. En el plazo de cinco años son 2 años desde su desafectación; en el de diez, 10 años
          antes de la venta. Si tuviste el piso afecto a tu patrimonio empresarial como autónomo (OSVČ),
          tenlo en cuenta por separado.
        </p>
      </Ramecek>

      <H2 id="bydliste">Dos años de residencia</H2>
      <P>
        La segunda vía se refiere a la vivienda propia: si has tenido en el piso tu <strong>residencia
        durante al menos 2 años inmediatamente antes de la venta</strong>, el ingreso está exento
        independientemente de cuánto tiempo seas propietario.
      </P>
      <P>
        La residencia (bydliště) no es lo mismo que el domicilio permanente inscrito en la administración
        (trvalý pobyt). Es el lugar donde realmente vives con intención de quedarte; el domicilio
        permanente es solo una de las pruebas. La oficina tributaria también mira adónde te llega el
        correo, dónde tienes los contratos de energía y dónde has vivido realmente.
      </P>
      <P>
        En un piso de inversión, esta vía normalmente no entra en juego. La menciono porque resulta útil
        cuando estás decidiendo cuál de dos pisos vender.
      </P>

      <H2 id="bytova-potreba">Dinero destinado a tu propia vivienda</H2>
      <P>
        La tercera vía es el freno de emergencia: aunque no cumplas el plazo, el ingreso está exento si
        <strong> destinas el dinero obtenido a cubrir tu propia necesidad de vivienda</strong> (vlastní
        bytová potřeba).
      </P>
      <Seznam>
        <Polozka>
          <strong>Debe tratarse de tu propia necesidad de vivienda</strong>, no de un piso para tus hijos
          o tus padres, ni de otro piso de inversión.
        </Polozka>
        <Polozka>
          <strong>El destino del dinero está sujeto a plazos</strong> y hay que comunicarlo a la oficina
          tributaria. Este es el punto en el que compensa una consulta con un asesor fiscal antes de
          firmar el contrato de compraventa, no en marzo al hacer la declaración.
        </Polozka>
        <Polozka>
          <strong>Amortizar la hipoteca</strong> de tu propia vivienda se considera necesidad de vivienda.
          Amortizar la hipoteca de un piso alquilado, no.
        </Polozka>
      </Seznam>

      <H2 id="zaklad">Si no estás exento: cómo se calcula el impuesto</H2>
      <P>
        El ingreso no exento por la venta de un inmueble se incluye entre los demás ingresos
        según el <Zakon>§ 10</Zakon>. La base imponible es la diferencia entre ingresos y gastos.
      </P>
      <Tabulka
        hlavicka={['Qué se resta', 'Observación']}
        radky={[
          ['El precio de compra por el que adquiriste el piso', 'en los heredados y donados se procede de otra forma'],
          ['Los gastos de reparación y mantenimiento demostrables', 'hay que tener justificantes'],
          ['Las mejoras técnicas', 'una reforma que aumentó el valor'],
          ['Los gastos relacionados con la venta', 'comisión, tasación pericial, servicios jurídicos'],
          ['Las amortizaciones, si amortizaste el piso', 'no son una partida adicional: al contrario, el precio de adquisición se reduce en las amortizaciones aplicadas'],
        ]}
      />
      <P>
        La última fila es importante en los pisos de inversión. Si
        <OdkazHeslo slug="odpis"> amortizaste</OdkazHeslo> el piso y con ello redujiste el impuesto
        sobre el alquiler, al vender se nota: solo restas el valor residual, no el precio de adquisición
        completo. Así, el ahorro fiscal de las amortizaciones se devuelve en parte.
      </P>
      <P>
        El resultado tributa al tipo que corresponda a tu base total: 15 % y, por encima del límite
        legal, 23 %. Una venta puntual de un piso puede llevar la base al tipo más alto, y esa es
        justo la situación en la que compensa preguntar a un asesor de antemano.
      </P>

      <H2 id="chyby">Cuatro errores que cuestan cientos de miles</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Contar el plazo desde la firma del contrato.</strong> Se cuenta desde los efectos
          jurídicos de la inscripción. Unas semanas deciden si estás dentro o fuera.
        </Polozka>
        <Polozka>
          <strong>No conocer la regla de la venta futura.</strong> La ley también regula el caso en que la
          venta se realiza después de cumplirse el plazo, pero el <strong>contrato de compraventa
          futura</strong> se firmó antes. La exención no se aplica a ese ingreso. Así que retrasar dos meses
          la firma del contrato de reserva puede no bastar.
        </Polozka>
        <Polozka>
          <strong>Tirar los justificantes de la reforma.</strong> Las facturas del baño nuevo reducen la
          base imponible. Sin ellas pagarás por toda la diferencia. Guárdalas durante todo el tiempo que
          tengas el piso.
        </Polozka>
        <Polozka>
          <strong>Olvidar comunicar el ingreso exento.</strong> El ingreso exento de más de 5 millones de
          coronas se comunica a la oficina tributaria según el <Zakon>§ 38v</Zakon>, aunque no tribute.
          Si no lo haces, te arriesgas a una multa.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Una buena noticia para terminar: <strong>el impuesto sobre la adquisición de inmuebles ya no
          existe.</strong> Lo derogó la Ley n.º 386/2020 Col., así que el comprador no paga nada de aquel
          cuatro por ciento del precio. Si alguien te lo menciona en una venta, trabaja con información
          desfasada.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          En Housio tienes en cada piso el precio de adquisición, el coste de la reforma y las facturas de
          reparaciones adjuntas, es decir, justo lo que restas del ingreso al vender. La exportación a Excel
          lo convierte en documentación para tu asesor fiscal en unos segundos, en lugar de una tarde entre
          archivadores.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 de octubre de 2026" zdroje={META.zdroje} />
    </>
  )
}
