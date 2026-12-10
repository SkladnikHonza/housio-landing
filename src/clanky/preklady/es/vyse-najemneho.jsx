import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vyse-najemneho',
  nadpis: 'Cómo fijar la renta de un piso en Chequia: ni vacío ni rentando poco',
  perex: 'Dónde averiguar cuánto se paga en la zona, cómo pasar de los precios de oferta a los reales, qué le hace un mes vacío a la rentabilidad y por qué la renta más alta no siempre compensa.',
  tema: 'najemne',
  datum: '2026-10-05',
  minut: 8,
  sekce: [
    { id: 'zdroje', nadpis: 'Dónde averiguar cuánto se paga en la zona' },
    { id: 'srovnani', nadpis: 'Cómo comparar para que tenga sentido' },
    { id: 'vynos', nadpis: 'Calcula la rentabilidad, no solo la renta' },
    { id: 'prazdno', nadpis: 'Un mes vacío cuesta más de lo que crees' },
    { id: 'rozhodnuti', nadpis: 'Entonces, ¿cuánto pedir?' },
  ],
  faq: [
    {
      otazka: '¿Dónde averiguo la renta habitual en mi zona?',
      odpoved: 'Lo más cercano a la realidad son los anuncios actuales de pisos comparables en el mismo barrio, idealmente completados con lo que realmente se pagó al alquilarlos. Los mapas de precios públicos dan un marco aproximado, pero no tienen en cuenta el estado del piso ni la planta.',
    },
    {
      otazka: '¿Debo incluir los anticipos por servicios en la renta?',
      odpoved: 'No. La renta y los anticipos van por separado en el contrato, y también en el anuncio es mejor indicarlos aparte. El interesado calcula de todos modos con el importe total, pero tú necesitas tener las partidas separadas por la liquidación y por los impuestos.',
    },
    {
      otazka: '¿Qué es la rentabilidad bruta y la neta?',
      odpoved: 'La rentabilidad bruta es la renta anual dividida entre el precio del inmueble. La neta tiene en cuenta también los costes: fondo de reparaciones, seguro, impuesto, reparaciones y meses sin inquilino. Esa diferencia es justo la que decide si la inversión compensa.',
    },
    {
      otazka: '¿Compensa cobrar menos renta a un inquilino fiable?',
      odpoved: 'A menudo sí. Un mes vacío se lleva aproximadamente un ocho por ciento de la rentabilidad anual, y cambiar de inquilino añade limpieza, anuncios y tiempo. Un inquilino estable unos puntos más barato suele salir mejor que el importe más alto posible.',
    },
    {
      otazka: '¿Puedo subir la renta justo al cabo de un año?',
      odpoved: 'Por la vía legal, como pronto un año después de la última subida y como máximo un 20 % en los últimos tres años. Con una cláusula de inflación en el contrato, rige lo que diga esta.',
    },
  ],
  zdroje: ['§ 2249 del Código Civil', 'Decreto del Gobierno n.º 453/2013 Col.'],
}

export default function VyseNajemneho() {
  return (
    <>
      <Perex>
        Una renta demasiado baja se nota enseguida; una demasiado alta, tras dos meses con el piso
        vacío. Esta guía explica cómo llegar a una cifra que se sostenga, y cómo darte cuenta de que un
        importe más alto no compensa aunque alguien lo ofrezca.
      </Perex>

      <Shrnuti>
        <li>Compárate con alquileres realmente cerrados, no solo con precios de oferta.</li>
        <li>Separa la renta de los anticipos por servicios ya desde el anuncio.</li>
        <li>Calcula la rentabilidad neta después de costes, no solo la renta.</li>
        <li>Un mes vacío se come aproximadamente un ocho por ciento de la rentabilidad anual.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="zdroje">Dónde averiguar cuánto se paga en la zona</H2>
      <Seznam>
        <Polozka>
          <strong>Anuncios actuales de pisos comparables</strong> en el mismo barrio. La fuente más
          precisa, pero ojo: son precios de oferta, no de cierre.
        </Polozka>
        <Polozka>
          <strong>Anuncios que han desaparecido.</strong> Si sigues un piso y a la semana ya no está, el
          precio estaba bien fijado. Si sigue publicado un mes y va bajando, ves el techo del mercado.
        </Polozka>
        <Polozka>
          <strong>Mapas públicos de precios del alquiler.</strong> Dan un marco aproximado para la zona,
          pero no tienen en cuenta la planta, el estado del piso ni las vistas.
        </Polozka>
        <Polozka>
          <strong>El administrador del edificio o vecinos</strong> que también alquilan. La forma más
          rápida de conocer los importes que realmente se pagan en un edificio concreto.
        </Polozka>
      </Seznam>
      <P>
        Si <OdkazClanek slug="zvyseni-najmu">subes la renta por la vía legal</OdkazClanek>,
        además tienes que acreditar la <OdkazHeslo slug="srovnatelne-najemne">renta comparable</OdkazHeslo> (srovnatelné nájemné).
        En la práctica, tres ofertas impresas de pisos comparables son base suficiente.
      </P>

      <H2 id="srovnani">Cómo comparar para que tenga sentido</H2>
      <P>
        Dos pisos 2+kk (dos habitaciones con cocina americana) en la misma calle pueden diferir en una
        quinta parte de la renta. Al comparar, ten en cuenta estas cosas:
      </P>
      <Tabulka
        hlavicka={['Qué comparar', 'Por qué importa']}
        radky={[
          ['Distribución y superficie', 'El precio por metro baja con el tamaño del piso: un estudio es lo que más renta por metro'],
          ['Planta y ascensor', 'Un cuarto piso sin ascensor puede bajar la renta hasta un diez por ciento'],
          ['Estado y equipamiento', 'Un piso amueblado y reformado es otra categoría que uno vacío'],
          ['Eficiencia energética', 'Unos anticipos altos bajan la renta, porque el interesado calcula con el importe total'],
          ['Aparcamiento y trastero', 'En el centro, la plaza de aparcamiento suele ser una partida aparte'],
          ['Accesibilidad', 'Estar a cinco minutos del metro o de una parada importa más en el alquiler que en la venta'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          El interesado no decide por la renta, sino por el <strong>importe total al mes</strong>. Un
          piso con 18.000 CZK de renta y 5500 CZK de anticipos le sale más caro que uno de 20.000 CZK
          con 3000 CZK de anticipos. Por eso tiene sentido fijar los anticipos de forma realista, no
          altos «por si acaso».
        </p>
      </Ramecek>

      <H2 id="vynos">Calcula la rentabilidad, no solo la renta</H2>
      <P>
        La rentabilidad bruta es sencilla: renta anual dividida entre el precio del inmueble. La
        rentabilidad neta es la que sirve para tomar decisiones.
      </P>
      <Ramecek druh="priklad">
        <p>
          Piso de 4.100.000 CZK, renta de 20.000 CZK al mes, es decir, 240.000 CZK al año.
          <strong> Rentabilidad bruta del 5,9 %.</strong>
        </p>
        <p>
          Costes anuales: fondo de reparaciones y administración 24.000, seguro 4000, impuesto sobre
          bienes inmuebles 1500, reparaciones y mantenimiento de media 15.000, un mes sin inquilino
          20.000. Total: 64.500 CZK.
        </p>
        <p>
          Ingreso neto de 175.500 CZK, <strong>rentabilidad neta del 4,3 %</strong>, y eso antes de impuestos.
        </p>
      </Ramecek>
      <P>
        La amortización, los intereses y otras partidas que reducen la base imponible los calculas
        en el <OdkazClanek slug="dane-z-pronajmu">cálculo del impuesto sobre el alquiler</OdkazClanek>.
      </P>

      <H2 id="prazdno">Un mes vacío cuesta más de lo que crees</H2>
      <P>
        Un piso vacío no es solo la renta que falta. Es también limpiar, hacer fotos, anunciarlo,
        enseñarlo y el tiempo dedicado a elegir, y los gastos del edificio siguen corriendo.
      </P>
      <Tabulka
        hlavicka={['Renta', 'Lo que cuesta un mes vacío', 'Qué parte de la renta anual es']}
        radky={[
          ['15.000 CZK', '15.000 CZK + gastos del edificio', 'más del 8 %'],
          ['20.000 CZK', '20.000 CZK + gastos del edificio', 'más del 8 %'],
          ['28.000 CZK', '28.000 CZK + gastos del edificio', 'más del 8 %'],
        ]}
      />
      <P>
        Un ocho por ciento es más o menos lo que ganarías subiendo la renta 1600 CZK al mes en un piso
        de veinte mil. Dicho de otro modo: si por un precio más alto el piso pasa un mes más vacío, toda
        la subida desaparece ese año.
      </P>

      <H2 id="rozhodnuti">Entonces, ¿cuánto pedir?</H2>
      <Seznam cislovany>
        <Polozka><strong>Busca cinco pisos comparables</strong> y ordénalos por el importe mensual total.</Polozka>
        <Polozka><strong>Sitúa tu piso</strong> entre ellos según estado, planta y accesibilidad, con honestidad, no según lo que hayas invertido en él.</Polozka>
        <Polozka><strong>Fija el precio cerca de la mediana</strong> si quieres alquilar rápido, o en el tercio superior si tienes tiempo para esperar.</Polozka>
        <Polozka><strong>Dale dos semanas.</strong> Si no llega ni una visita, el precio está fuera de mercado, y bajarlo a las dos semanas sale más barato que esperar dos meses.</Polozka>
        <Polozka><strong>Incluye en el contrato una <OdkazHeslo slug="inflacni-dolozka">cláusula de inflación</OdkazHeslo></strong>, para que el precio siga al mercado sin negociaciones.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio muestra para cada inmueble un resumen anual de ingresos y gastos, así que no tienes que
          componer la rentabilidad neta a partir de extractos. Si también registras los gastos y los meses
          vacíos, al cabo de un año tienes una base para decidir mejor que por intuición.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5 de octubre de 2026" zdroje={META.zdroje} />
    </>
  )
}
