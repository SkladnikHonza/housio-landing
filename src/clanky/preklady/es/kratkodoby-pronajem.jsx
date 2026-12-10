import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'kratkodoby-pronajem',
  nadpis: 'Alquiler de corta duración y Airbnb en Chequia: todo lo que debes cumplir',
  perex: 'Por qué el alquiler de corta duración tributa de forma distinta al alquiler clásico, qué supone la tasa de estancia, cuándo te conviertes en persona identificada a efectos del IVA y qué registros tienes que llevar.',
  tema: 'dane',
  datum: '2026-10-01',
  minut: 10,
  sekce: [
    { id: 'rozdil', nadpis: 'Arrendamiento o servicio de alojamiento' },
    { id: 'zivnost', nadpis: 'Licencia de actividad' },
    { id: 'dane', nadpis: 'Impuestos y cotizaciones' },
    { id: 'dph', nadpis: 'IVA y persona identificada' },
    { id: 'poplatek', nadpis: 'Tasa de estancia' },
    { id: 'evidence', nadpis: 'Registro de huéspedes y extranjeros' },
    { id: 'dum', nadpis: 'Comunidad de propietarios y vecinos' },
    { id: 'vyplati', nadpis: '¿Compensa frente al alquiler de larga duración?' },
  ],
  faq: [
    {
      otazka: '¿Puedo tributar los ingresos de Airbnb según el § 9, como arrendamiento?',
      odpoved: 'Por regla general no. En cuanto prestas junto con el alojamiento servicios como limpieza, cambio de ropa de cama o entrega de llaves a los huéspedes, se trata de un servicio de alojamiento según el § 7, es decir, de un ingreso por actividad independiente con todo lo que ello implica.',
    },
    {
      otazka: '¿Cuánto es la tasa de estancia?',
      odpoved: 'El tipo máximo es de 50 CZK por persona y por cada día de estancia iniciado, salvo el día de llegada. El tipo concreto lo fija el municipio mediante ordenanza, así que puede ser distinto en cada ciudad; y la tasa no es un ingreso tuyo: solo la cobras e ingresas.',
    },
    {
      otazka: '¿Tengo que ser sujeto pasivo del IVA?',
      odpoved: 'Pasas a ser sujeto pasivo solo al superar el umbral de facturación. Pero te conviertes en persona identificada prácticamente en cuanto recibes un servicio del extranjero, por ejemplo la comisión de Airbnb o Booking.com. Entonces presentas la declaración del IVA por los servicios recibidos sin ser sujeto pasivo.',
    },
    {
      otazka: '¿Tengo que comunicar los huéspedes a la Policía de Extranjería?',
      odpoved: 'El alojador lleva un libro de registro y comunica los extranjeros a la Policía de Extranjería en el plazo establecido. Las plataformas no lo hacen por ti.',
    },
    {
      otazka: '¿Puede la comunidad de propietarios prohibirme el alquiler de corta duración?',
      odpoved: 'Por sí sola no puede prohibirlo, pero puede aprobar normas para el uso de las zonas comunes y reclamar la compensación de los mayores costes. Los conflictos por alquileres de corta duración en edificios de viviendas son frecuentes: mira los estatutos antes de empezar.',
    },
  ],
  zdroje: ['§ 7 de la Ley del Impuesto sobre la Renta', 'Ley n.º 565/1990 Col., de tasas locales', 'Ley n.º 326/1999 Col., de residencia de extranjeros'],
}

export default function KratkodobyPronajem() {
  return (
    <>
      <Perex>
        El alquiler de corta duración parece un alquiler, pero jurídica y fiscalmente es otra cosa: un
        servicio de alojamiento (ubytovací služba). La diferencia se nota en el registro de licencias de
        actividades, en la declaración de la renta, en el IVA y en lo que tienes que comunicar al municipio
        y a la policía.
      </Perex>

      <Shrnuti>
        <li>El alojamiento de corta duración tributa según el § 7 como actividad independiente, no según el § 9 como arrendamiento.</li>
        <li>Se pagan por él cotizaciones a la seguridad social y al seguro de salud, a diferencia del alquiler clásico.</li>
        <li>La tasa de estancia la cobras a los huéspedes y la ingresas al municipio: el tipo máximo es de 50 CZK por persona y noche.</li>
        <li>La comisión de una plataforma extranjera te convierte en persona identificada a efectos del IVA.</li>
        <li>Llevas un libro de registro y comunicas los extranjeros a la Policía de Extranjería.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="rozdil">Arrendamiento o servicio de alojamiento</H2>
      <P>
        Lo decisivo es la finalidad y lo que ofreces además de la vivienda. El arrendamiento sirve para
        satisfacer una necesidad de vivienda: la persona vive allí. El servicio de alojamiento es un
        alojamiento temporal con servicios.
      </P>
      <Tabulka
        hlavicka={['', 'Arrendamiento de vivienda', 'Servicio de alojamiento']}
        radky={[
          ['Finalidad', 'vivienda', 'alojamiento temporal'],
          ['Duración', 'meses y años', 'días y semanas'],
          ['Servicios', 'solo energía y gastos del edificio', 'limpieza, ropa de cama, entrega de llaves, recepción'],
          ['Tributa según', '§ 9', '§ 7'],
          ['Cotizaciones', 'no se pagan', 'seguridad social y seguro de salud'],
          ['Licencia de actividad', 'no hace falta', 'hace falta'],
        ]}
      />

      <H2 id="zivnost">Licencia de actividad</H2>
      <P>
        Para prestar servicios de alojamiento necesitas una licencia de actividad (živnostenské
        oprávnění). Se comunica en la oficina de licencias de actividad (živnostenský úřad) y es una
        actividad libre, así que no necesitas cualificación profesional, pero sí tenerla antes de empezar
        a recibir huéspedes.
      </P>

      <H2 id="dane">Impuestos y cotizaciones</H2>
      <P>
        Los ingresos por servicios de alojamiento son ingresos por actividad independiente según el <Zakon>§ 7</Zakon>.
        Eso significa:
      </P>
      <Seznam>
        <Polozka>impuesto sobre la renta sobre el beneficio, con posibilidad de gastos a tanto alzado según el tipo de actividad,</Polozka>
        <Polozka><strong>cotizaciones a la seguridad social y al seguro de salud</strong>, que en el arrendamiento según el § 9 no se pagan,</Polozka>
        <Polozka>declaraciones resumen para la Administración de la Seguridad Social y para la aseguradora de salud,</Polozka>
        <Polozka>en algunos casos, también la posibilidad del impuesto a tanto alzado (paušální daň), si cumples las condiciones.</Polozka>
      </Seznam>
      <P>
        Precisamente las cotizaciones suelen ser lo que acerca el rendimiento del alquiler de corta duración
        al de larga duración más de lo que la gente espera. La comparación de regímenes fiscales en el
        alquiler clásico la analizo en el artículo <OdkazClanek slug="dane-z-pronajmu">sobre el impuesto del alquiler</OdkazClanek>.
      </P>

      <H2 id="dph">IVA y persona identificada</H2>
      <P>
        Pasas a ser sujeto pasivo del IVA solo al superar el umbral de facturación. Pero mucho antes te
        conviertes en
        <strong> persona identificada</strong> (identifikovaná osoba): basta con recibir un servicio de un
        sujeto pasivo establecido en otro Estado. La comisión de Airbnb o Booking.com es exactamente un
        servicio así.
      </P>
      <Ramecek druh="pozor">
        <p>
          La persona identificada no es sujeto pasivo: no ingresa IVA por su propio alojamiento y no tiene
          derecho a deducción. Pero sí debe registrarse y declarar e ingresar el impuesto por los servicios
          extranjeros recibidos. Esto es lo que más se olvida, y se liquida con carácter retroactivo.
        </p>
      </Ramecek>
      <P>
        Además, en el marco de las normas europeas, las plataformas comunican los datos de los alojadores
        a la administración tributaria. Cuenta con que los ingresos de la plataforma son visibles.
      </P>

      <H2 id="poplatek">Tasa de estancia</H2>
      <P>
        La tasa de estancia (poplatek z pobytu) la paga el huésped; tú solo la cobras y la ingresas al
        municipio. El tipo máximo es de
        <strong> 50 CZK por persona y por cada día de estancia iniciado</strong>, salvo el día de llegada;
        el importe concreto lo fija el municipio mediante ordenanza y puede ser más bajo.
      </P>
      <Seznam>
        <Polozka>llevas un libro de registro según la ordenanza municipal,</Polozka>
        <Polozka>ingresas la tasa en los plazos que fija la ordenanza,</Polozka>
        <Polozka>la tasa <strong>no es un ingreso tuyo</strong>: no va en la declaración de la renta.</Polozka>
      </Seznam>
      <P>
        Algunos grupos de huéspedes están exentos de la tasa. Compruébalo en la ordenanza de tu municipio:
        los tipos y las exenciones varían de una ciudad a otra.
      </P>

      <H2 id="evidence">Registro de huéspedes y extranjeros</H2>
      <Seznam>
        <Polozka><strong>Libro de registro</strong> (domovní kniha): nombre, fecha de nacimiento, documento, duración de la estancia, dirección.</Polozka>
        <Polozka><strong>Comunicación de extranjeros</strong> a la Policía de Extranjería (cizinecká policie) en el plazo establecido desde el alojamiento.</Polozka>
        <Polozka><strong>Conservación de los registros</strong> durante el tiempo que establece la normativa.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          La plataforma no comunica nada por ti. Las inspecciones de alquileres de corta duración suelen
          centrarse precisamente en el registro de huéspedes y en la tasa de estancia, porque es fácil
          contrastarlos con el calendario público de ocupación.
        </p>
      </Ramecek>

      <H2 id="dum">Comunidad de propietarios y vecinos</H2>
      <P>
        El alquiler de corta duración sobrecarga las zonas comunes del edificio más que la vivienda
        habitual. La comunidad de propietarios (SVJ) no puede prohibírtelo por sí sola, pero puede aprobar
        normas de uso de las zonas comunes y exigir la compensación de los mayores costes; y los vecinos
        pueden defenderse frente a molestias que superen lo razonable según las circunstancias.
      </P>
      <P>
        Consejo práctico: lee los estatutos y las normas del edificio antes de comprar una cerradura con código.
      </P>

      <H2 id="vyplati">¿Compensa frente al alquiler de larga duración?</H2>
      <Ramecek druh="priklad">
        <p>
          Piso en el centro de una capital regional. <strong>A largo plazo</strong>, 20.000 CZK al mes, es
          decir, 240.000 CZK al año, con un mínimo de trabajo y sin cotizaciones.
        </p>
        <p>
          <strong>A corto plazo</strong>, con una ocupación del 60 % y 1800 CZK por noche, son
          aproximadamente 394.000 CZK brutos. Resta la comisión de la plataforma, la limpieza entre
          huéspedes, la ropa de cama, los consumibles, el mayor desgaste, las cotizaciones y tu tiempo, y la
          diferencia suele quedarse en decenas de miles, no en el doble.
        </p>
      </Ramecek>
      <P>
        El alquiler de corta duración tiene sentido en una ubicación atractiva donde la ocupación sea de
        verdad alta, y para alguien que se lo tome como un negocio a tiempo completo. Como forma de «sacar
        un poco más» del piso, no suele compensar.
      </P>

      <Ramecek druh="housio">
        <p>
          Housio permite cambiar el modo de un inmueble a alquiler de corta duración y registrar cada
          estancia: llegada, salida, número de huéspedes, precio por noche, limpieza y tasa local. A partir
          de ahí ves la facturación y la ocupación, y las descargas con una sola exportación cuando haga
          falta justificar las cifras.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 de octubre de 2026" zdroje={META.zdroje} />
    </>
  )
}
