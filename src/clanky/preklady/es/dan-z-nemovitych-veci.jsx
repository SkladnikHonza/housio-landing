import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dan-z-nemovitych-veci',
  nadpis: 'Impuesto sobre bienes inmuebles de un piso alquilado en Chequia: plazos y cuánto pagarás',
  perex: 'La declaración solo la presentas tras un cambio; en 2027, hasta el 1 de febrero. Tienes que pagar hasta el 31 de mayo, y un impuesto más alto en dos plazos. Cómo se calcula el impuesto de un piso, por qué desde 2024 pagas casi el doble y por qué no puedes meterlo en la liquidación del inquilino.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kdo', nadpis: 'Quién paga el impuesto y según qué situación' },
    { id: 'priznani', nadpis: 'Cuándo presentar la declaración y cuándo no' },
    { id: 'terminy', nadpis: 'Plazos en 2027' },
    { id: 'vypocet', nadpis: 'Cómo se calcula el impuesto de un piso' },
    { id: 'zmeny', nadpis: 'Qué ha cambiado desde 2024 y qué esperar en 2027' },
    { id: 'najemnik', nadpis: 'El impuesto y el inquilino' },
    { id: 'vydaj', nadpis: 'El impuesto como gasto en la declaración de la renta' },
  ],
  faq: [
    {
      otazka: '¿Tengo que presentar cada año la declaración del impuesto sobre bienes inmuebles?',
      odpoved: 'No. La declaración solo la presentas cuando cambian las circunstancias relevantes para el impuesto, típicamente cuando compras el piso, lo vendes o lo recibes por donación o herencia. Si solo cambia el tipo, el coeficiente municipal o el coeficiente de inflación, no se presenta declaración y la oficina recalcula el impuesto por su cuenta.',
    },
    {
      otazka: '¿Hasta cuándo se presenta la declaración del impuesto sobre bienes inmuebles para 2027?',
      odpoved: 'El plazo legal es el 31 de enero. En 2027, el 31 de enero cae en domingo, así que según el § 33, apartado 4, del Código Tributario el plazo se traslada al siguiente día hábil, es decir, al lunes 1 de febrero de 2027.',
    },
    {
      otazka: '¿Cuándo vence el impuesto sobre bienes inmuebles de 2027?',
      odpoved: 'Si el impuesto anual no supera los 5.000 CZK, lo pagas de una vez hasta el 31 de mayo de 2027. Un impuesto más alto se paga en dos plazos iguales, hasta el 31 de mayo y hasta el 30 de noviembre de 2027, aunque también puedes pagarlo entero de una vez en mayo.',
    },
    {
      otazka: '¿Puedo repercutir el impuesto sobre bienes inmuebles al inquilino?',
      odpoved: 'No como servicio. El impuesto no es un servicio ligado al uso del piso, no va en los anticipos ni en la liquidación, y el contribuyente es siempre el propietario. Solo puedes reflejarlo en la renta. Pero entonces es renta, por la que tributas y cuyas subidas tienen sus propias reglas.',
    },
    {
      otazka: '¿Es el impuesto sobre bienes inmuebles un gasto deducible en el alquiler?',
      odpoved: 'Sí, si en los ingresos del alquiler aplicas gastos reales. El impuesto pagado por el piso alquilado lo incluyes entre los gastos. Si usas la deducción a tanto alzado del 30 %, el impuesto ya está incluido en ella y no lo restas aparte.',
    },
    {
      otazka: 'Vendí el piso a mitad de año. ¿Quién paga el impuesto de ese año?',
      odpoved: 'Tú. El impuesto se determina según la situación a 1 de enero, así que quien era propietario ese día paga el impuesto de todo el año. El comprador paga a partir del año siguiente y presenta la declaración hasta el 31 de enero.',
    },
  ],
  zdroje: [
    'Ley n.º 338/1992 Col., del impuesto sobre bienes inmuebles, § 8, § 10, § 11, § 11f, § 12, § 13a, § 13b y § 15',
    '§ 33, apartado 4, de la Ley n.º 280/2009 Col., Código Tributario',
    'Ley n.º 349/2023 Col. (paquete de consolidación)',
    'Ministerio de Hacienda: coeficiente de inflación para 2027 (julio de 2026)',
  ],
}

export default function DanZNemovitychVeci() {
  return (
    <>
      <Perex>
        El impuesto sobre bienes inmuebles es el impuesto más pequeño que pagas como casero, y quizá
        por eso se olvida. La declaración se presenta solo una vez, luego pasan años sin nada, y cuando
        aparece un piso nuevo o una venta, nadie recuerda cómo funciona. Además, desde 2024 el impuesto
        ya no es insignificante. En un piso de una gran ciudad hoy son fácilmente cientos o unos pocos
        miles de coronas al año por cada piso.
      </Perex>

      <Shrnuti>
        <li>Lo paga el propietario según la situación a 1 de enero, aunque alquile el piso.</li>
        <li>Declaración solo tras un cambio: compra, venta, donación, herencia. Para 2027, hasta el 1 de febrero de 2027.</li>
        <li>Vencimiento el 31 de mayo de 2027; un impuesto de más de 5.000 CZK, en dos plazos (31 de mayo y 30 de noviembre).</li>
        <li>El coeficiente de inflación para 2027 sigue siendo 1,0. Pero los municipios cambian el importe con coeficientes locales.</li>
        <li>No se lo liquidas al inquilino como servicio. Con gastos reales, lo restas en el impuesto sobre la renta.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Quién paga el impuesto y según qué situación</H2>
      <P>
        El contribuyente del impuesto sobre construcciones y viviendas es el <strong>propietario</strong> (<Zakon>§ 8
        de la Ley n.º 338/1992 Col.</Zakon>). Que alquiles el piso no cambia nada. A la oficina
        tributaria (finanční úřad) le interesas tú, no el inquilino.
      </P>
      <P>
        El impuesto se determina <strong>según la situación a 1 de enero</strong> del año en cuestión (<Zakon>§ 13b</Zakon>).
        De ahí salen dos cosas que a menudo sorprenden a los caseros:
      </P>
      <Seznam>
        <Polozka>
          Si vendes el piso en marzo, el impuesto <strong>de todo el año</strong> lo pagas tú. El
          comprador empieza a pagar a partir del año siguiente. A veces se compensa en el contrato de
          compraventa, pero por ley no.
        </Polozka>
        <Polozka>
          Si compras el piso a mitad de año, ese año no pagas el impuesto. La declaración la presentas
          hasta finales de enero del año siguiente.
        </Polozka>
      </Seznam>
      <P>
        Quién es el propietario lo decide el catastro. En una compra, por tanto, cuenta la{' '}
        <OdkazHeslo slug="vklad-do-katastru">inscripción en el catastro</OdkazHeslo> (vklad), no la
        firma del contrato de compraventa. Más detalle en la entrada <OdkazHeslo slug="dan-z-nemovitych-veci">impuesto
        sobre bienes inmuebles</OdkazHeslo> de la enciclopedia.
      </P>

      <H2 id="priznani">Cuándo presentar la declaración y cuándo no</H2>
      <P>
        La declaración se presenta <strong>solo cuando algo cambia</strong>. Una vez presentada, en los
        años siguientes el impuesto se fija en el importe del último impuesto conocido y no tienes que
        hacer nada más que pagar (<Zakon>§ 13a</Zakon>).
      </P>
      <Tabulka
        hlavicka={['Situación', '¿Presentar declaración?']}
        radky={[
          ['Compraste un piso (inscripción registrada en 2026)', 'sí, hasta el 1 de febrero de 2027'],
          ['Vendiste un piso y te quedan otros inmuebles en la región', 'sí, si cambia el impuesto — compruébalo en tu oficina tributaria'],
          ['Recibiste un piso por donación o herencia', 'sí, hasta el 31 de enero del año siguiente a la adquisición'],
          ['El municipio cambió el coeficiente local', 'no, la oficina recalcula el impuesto por su cuenta'],
          ['Cambió el tipo en la ley o el coeficiente de inflación', 'no'],
          ['No cambió nada', 'no'],
        ]}
      />
      <P>
        Si en la misma demarcación de la oficina tributaria solo cambia algo, presentas una{' '}
        <strong>declaración parcial</strong> solo de la parte modificada, no todo de nuevo. La
        declaración la presentas en papel, en el formulario, o por vía electrónica a través del portal
        Moje daně.
      </P>
      <Ramecek druh="pozor">
        <p>
          <strong>Compra a caballo entre dos años.</strong> Si presentaste la solicitud de inscripción en
          diciembre, pero el catastro la registró en enero, rige un plazo especial: la declaración la
          presentas hasta el final del tercer mes siguiente al mes en que se registró la inscripción (<Zakon>§ 13a,
          apartado 11</Zakon>). Comprueba las condiciones exactas en tu oficina tributaria.
        </p>
      </Ramecek>
      <P>
        En caso de copropiedad, basta con que presente la declaración uno de los copropietarios. Pero si
        presenta la declaración solo por su parte, cada copropietario debe presentarla por separado.
      </P>

      <H2 id="terminy">Plazos en 2027</H2>
      <Tabulka
        hlavicka={['Fecha', 'Qué', 'Por qué justo ese día']}
        radky={[
          ['1 de febrero de 2027', 'declaración para 2027', 'el 31 de enero legal es domingo; el plazo pasa al lunes'],
          ['31 de mayo de 2027', 'impuesto de hasta 5.000 CZK entero; impuesto más alto, la primera mitad', '§ 15 de la ley del impuesto sobre bienes inmuebles'],
          ['30 de noviembre de 2027', 'segunda mitad del impuesto de más de 5.000 CZK', '§ 15 de la ley del impuesto sobre bienes inmuebles'],
        ]}
      />
      <P>
        El traslado del plazo se deriva del <Zakon>§ 33, apartado 4, del Código Tributario</Zakon>: si el
        último día del plazo cae en sábado, domingo o festivo, el último día es el siguiente día hábil.
        Un impuesto de más de 5.000 CZK también puedes pagarlo entero de una vez hasta el 31 de mayo.
      </P>
      <P>
        La obligación de pagar a tiempo la tienes aunque la oficina tributaria no te mande ningún recibo
        de pago. Los demás plazos del cambio de año, de las lecturas de contadores a la declaración de la
        renta, los encontrarás en el artículo{' '}
        <OdkazClanek slug="uzaverka-roku-pronajimatele">cierre del año del casero</OdkazClanek>.
      </P>

      <H2 id="vypocet">Cómo se calcula el impuesto de un piso</H2>
      <P>
        En un piso en propiedad (la ley habla de vivienda o unidad), el impuesto se compone de cinco cifras:
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Superficie útil ajustada</strong>: la superficie útil del piso por 1,22 si al piso le
          corresponde una cuota del terreno; si no, por 1,20 (<Zakon>§ 10, apartado 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Tipo</strong>: para pisos, 3,50 CZK por m² (<Zakon>§ 11, apartado 1</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Coeficiente según el tamaño del municipio</strong>: desde 1,0 en un municipio de hasta
          1.000 habitantes, pasando por 3,5 en ciudades de más de 50.000 habitantes y ciudades
          estatutarias, hasta 4,5 en Praga. El municipio puede subirlo por ordenanza una categoría, y
          Praga hasta 5,0 (<Zakon>§ 11, apartados 4 y 5</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Coeficiente local</strong>: el municipio puede fijarlo entre 0,5 y 5,0. Si no lo
          fija, es 1,0 (<Zakon>§ 12</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Coeficiente de inflación</strong>: para 2027 es 1,0 (<Zakon>§ 11f</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Piso de dos habitaciones (2+kk) con una superficie útil de 55 m² y cuota del terreno. La
          superficie ajustada es 55 × 1,22 = 67,1 m². La base es 67,1 × 3,50 CZK = 234,85 CZK y luego se
          multiplica por los coeficientes.
        </p>
      </Ramecek>
      <Tabulka
        hlavicka={['Dónde está el piso', 'Coeficientes', 'Impuesto anual (aprox.)']}
        radky={[
          ['Municipio de 8.000 habitantes, sin coeficiente local', '1,6 × 1,0', '376 CZK'],
          ['Ciudad estatutaria, sin coeficiente local', '3,5 × 1,0', '822 CZK'],
          ['Praga, sin coeficiente local', '4,5 × 1,0', '1.057 CZK'],
          ['Praga, coeficiente local 2,0', '4,5 × 2,0', '2.114 CZK'],
        ]}
      />
      <P>
        Son municipios de ejemplo. Qué coeficiente rige en el tuyo lo averiguas en la ordenanza
        municipal de obligado cumplimiento (la encontrarás en la Colección de normas de las entidades
        territoriales autónomas en sbirkapp.gov.cz) o preguntando en la oficina tributaria. Si tienes
        varios pisos, cada uno se calcula por separado y luego los impuestos se suman.
      </P>

      <H2 id="zmeny">Qué ha cambiado desde 2024 y qué esperar en 2027</H2>
      <H3>El paquete de consolidación: casi el doble</H3>
      <P>
        La Ley n.º 349/2023 Col., conocida como paquete de consolidación, multiplicó desde 2024 los tipos
        del impuesto sobre bienes inmuebles por 1,8 de media. En los pisos, el tipo pasó de 2 CZK a
        3,50 CZK por m². El mismo piso en Praga, que antes costaba 600 CZK al año, hoy con los mismos
        coeficientes cuesta más de 1.050 CZK. La recaudación del impuesto aproximadamente se duplicó
        entre 2023 y 2024.
      </P>
      <H3>Coeficiente de inflación: de momento, 1,0</H3>
      <P>
        El paquete introdujo también un coeficiente de inflación que debe subir el impuesto
        automáticamente según la subida de los precios. Se calcula a partir del índice de precios al
        consumo de mayo frente a mayo de 2023, se redondea a un decimal a la baja y no puede bajar. Para
        2024 era por ley 1,0 y el Ministerio de Hacienda anunció en julio de 2026 que <strong>también
        para 2027 sigue siendo 1,0</strong>. Así que en 2027 el impuesto no sube por la inflación. Pero
        en cuanto la inflación acumulada desde mayo de 2023 llegue al 10 %, el coeficiente saltará a 1,1
        y el impuesto subirá una décima parte de golpe.
      </P>
      <H3>Los municipios: aquí es donde se mueve este año</H3>
      <P>
        En el impuesto final, hoy lo que más pesa es el municipio. Las ordenanzas con coeficientes locales
        para 2027 los municipios las aprobaron a lo largo de 2026, así que para el año que viene ya está
        claro. Algunos municipios suben el impuesto y otros lo bajan.
        Por ejemplo, Říčany baja el coeficiente para pisos de 5,0 a 0,8, explicando que corrige un error
        de la ordenanza para 2026. El cambio del coeficiente local no tienes que comunicarlo; la oficina
        recalcula el impuesto por su cuenta. Pero revísalo cuando llegue la información de pago. Quien
        alquila en un municipio que subió el coeficiente lo notará en la rentabilidad.
      </P>

      <H2 id="najemnik">El impuesto y el inquilino</H2>
      <P>
        Una pregunta frecuente: ¿puedo poner el impuesto en la liquidación de servicios del
        inquilino? <strong>No puedes.</strong>{' '}
        Los anticipos y la liquidación se refieren solo a los servicios relacionados con el uso del piso
        según la Ley n.º 67/2013 Col., es decir, calefacción, agua, ascensor, limpieza, residuos y
        similares. El impuesto sobre bienes inmuebles no está entre ellos; es una obligación del
        propietario. Lo mismo vale para el fondo de reparaciones de la comunidad de propietarios (SVJ) o
        el seguro del piso.
      </P>
      <P>
        Lo que sí puedes es <strong>incluir el impuesto en la renta</strong>. Cuando fijas{' '}
        <OdkazClanek slug="vyse-najemneho">el importe de la renta</OdkazClanek>, el impuesto es uno de los
        costes que la renta debe cubrir. Pero ten presentes dos cosas:
      </P>
      <Seznam>
        <Polozka>
          Entonces es simplemente renta. Le aplican las{' '}
          <OdkazClanek slug="zvyseni-najmu">reglas de subida</OdkazClanek> y no puedes subirla durante
          el contrato solo porque el municipio haya subido el coeficiente.
        </Polozka>
        <Polozka>
          Cuando el inquilino «paga el impuesto», se trata de un ingreso tuyo del alquiler y tienes que
          tributar por todo él.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          El municipio subió el coeficiente local y el impuesto de tu piso pasó de 800 a 2.400 CZK al
          año. Son 133 CZK más al mes. A un contrato en curso no puedes trasladarlo, salvo que te lo
          permita una cláusula de inflación o el procedimiento legal de subida de la renta. Pero en un
          contrato nuevo o en una prórroga sí puedes incluirlo en la renta.
        </p>
      </Ramecek>

      <H2 id="vydaj">El impuesto como gasto en la declaración de la renta</H2>
      <P>
        El impuesto sobre bienes inmuebles de un piso alquilado es un gasto para obtener el ingreso del
        alquiler. Cómo se refleja en la declaración del impuesto sobre la renta depende de qué gastos
        apliques:
      </P>
      <Seznam>
        <Polozka>
          <strong>Gastos reales:</strong> el impuesto pagado lo incluyes entre los gastos junto con las
          reparaciones, el seguro, los intereses de la hipoteca o las{' '}
          <OdkazHeslo slug="odpis">amortizaciones</OdkazHeslo>. Guarda el justificante de pago.
          Ver <OdkazHeslo slug="skutecne-vydaje">gastos reales</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Deducción a tanto alzado del 30 %:</strong> el impuesto ya va «escondido» en ella y no
          lo restas aparte. Ver <OdkazHeslo slug="vydajovy-pausal">deducción a tanto alzado</OdkazHeslo>.
        </Polozka>
      </Seznam>
      <P>
        Con un solo piso, el impuesto sobre bienes inmuebles es una minucia en la declaración. Pero con
        varios pisos y gastos reales, sería una pena perderlo. Qué se puede deducir y cómo elegir entre
        la deducción a tanto alzado y los gastos reales lo explica el artículo{' '}
        <OdkazClanek slug="dane-z-pronajmu">impuestos del alquiler</OdkazClanek>. Una comparación rápida
        la hace la <OdkazKalkulacka slug="dan-z-pronajmu">calculadora del impuesto del alquiler</OdkazKalkulacka>.
      </P>

      <Ramecek druh="housio">
        <p>
          En Housio anotas en el piso el impuesto sobre bienes inmuebles pagado como gasto, con su
          categoría y justificante. A final de año lo tienes junto con los demás gastos en la exportación
          a Excel, que sirve de base para la declaración del impuesto sobre la renta.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 de diciembre de 2026" zdroje={META.zdroje} />
    </>
  )
}
