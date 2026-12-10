import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'predavaci-protokol',
  nadpis: 'Acta de entrega del piso en Chequia: qué poner para no necesitarla',
  perex: 'Un papel no obligatorio que decide las disputas por la fianza. Qué anotar, cómo hacer las fotos, por qué las lecturas de los contadores importan más que describir las paredes y cómo es el acta al devolver el piso.',
  tema: 'smlouva',
  datum: '2026-10-01',
  minut: 7,
  sekce: [
    { id: 'proc', nadpis: 'Por qué hacerla si no es obligatoria' },
    { id: 'co', nadpis: 'Qué debe incluir el acta' },
    { id: 'meridla', nadpis: 'Contadores: la línea más importante del acta' },
    { id: 'fotky', nadpis: 'Cómo hacer fotos que sirvan de algo' },
    { id: 'konec', nadpis: 'El acta al devolver el piso' },
    { id: 'chyby', nadpis: 'Qué evitar' },
  ],
  faq: [
    {
      otazka: '¿Es obligatoria el acta de entrega?',
      odpoved: 'No, la ley no la exige. Pero en la práctica decide las disputas por la fianza y por la liquidación: sin ella no puedes demostrar en qué estado estaba el piso al principio ni cuáles eran las lecturas de los contadores.',
    },
    {
      otazka: '¿Y si el inquilino se niega a firmar el acta?',
      odpoved: 'Sin firma el acta pesa menos, pero no es papel mojado: haz fotos con fecha e invita a un testigo. Que se niegue a firmar ya es en sí una señal de que quizá no te conviene seguir adelante con el alquiler.',
    },
    {
      otazka: '¿Tiene que formar parte del contrato?',
      odpoved: 'No es necesario, pero es práctico. Como anexo del contrato queda claro a qué se refiere, y el inquilino la firma junto con el contrato.',
    },
    {
      otazka: '¿Cuánto tiempo guardar el acta y las fotos?',
      odpoved: 'Como mínimo hasta liquidar la fianza y los servicios tras el fin del arrendamiento, mejor más. Las disputas por daños pueden surgir incluso tiempo después, y un archivo digital no cuesta nada.',
    },
  ],
  zdroje: ['práctica según los § 2235 y ss. del Código Civil'],
}

export default function PredavaciProtokol() {
  return (
    <>
      <Perex>
        El acta de entrega (předávací protokol) es un papel no obligatorio que decide la mayoría de las
        disputas por la fianza. Si la tienes, casi nunca la necesitas, porque no hay nada que discutir.
        Si no la tienes, pagas tú.
      </Perex>

      <Shrnuti>
        <li>Sin acta no puedes demostrar que el daño se produjo durante el alquiler, y no puedes descontarlo de la fianza.</li>
        <li>Las lecturas de los contadores importan más que describir las paredes: sin ellas, la primera liquidación es una estimación.</li>
        <li>Haz fotos con fecha, del conjunto y del detalle, y adjúntalas al acta.</li>
        <li>Haz la misma acta también al devolver el piso.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="proc">Por qué hacerla si no es obligatoria</H2>
      <P>
        Al final del arrendamiento se resuelven dos preguntas: cuánta agua y calefacción consumió el
        inquilino y qué rompió en el piso. Las dos se responden con el acta del primer día. Sin ella es
        palabra contra palabra, y como la carga de la prueba recae en quien quiere descontar algo de la
        fianza (jistota), pierdes tú.
      </P>
      <P>
        Son quince minutos de trabajo al entregar el piso. No es una formalidad para abogados: es el
        documento con el que se calcula el dinero.
      </P>

      <H2 id="co">Qué debe incluir el acta</H2>
      <Seznam>
        <Polozka><strong>Fecha y hora de la entrega</strong> y quién estuvo presente.</Polozka>
        <Polozka><strong>Identificación del piso</strong> y del contrato al que se refiere el acta.</Polozka>
        <Polozka><strong>Lecturas de todos los contadores</strong>, con sus números de serie.</Polozka>
        <Polozka><strong>Número de llaves entregadas</strong> del piso, del portal, del buzón, del trastero y de posibles llaveros electrónicos.</Polozka>
        <Polozka><strong>Inventario</strong>: electrodomésticos con su modelo, muebles, iluminación.</Polozka>
        <Polozka><strong>Estado de las habitaciones</strong>, breve y concreto, incluidos los defectos ya existentes.</Polozka>
        <Polozka><strong>Estado de limpieza y pintura</strong>: cuándo se pintó el piso por última vez, estado de los suelos.</Polozka>
        <Polozka><strong>Firmas de ambas partes</strong> y una nota de que las fotos forman parte del anexo.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Los defectos existentes también van en el acta. Si anotas «baldosa agrietada en el baño», te
          proteges a ti y al inquilino, y al final del alquiler no os la disputaréis.
        </p>
      </Ramecek>

      <H2 id="meridla">Contadores: la línea más importante del acta</H2>
      <Tabulka
        hlavicka={['Contador', 'Qué anotar', 'Por qué']}
        radky={[
          ['Agua fría', 'lectura en m³ + número de serie', 'reparto del agua y del alcantarillado'],
          ['Agua caliente', 'lectura en m³ + número de serie', 'el agua caliente se reparte aparte'],
          ['Electricidad', 'lectura + número del contador + EAN', 'cambio de titular del punto de suministro'],
          ['Gas', 'lectura + número del contador + EIC', 'cambio de titular del punto de suministro'],
          ['Calefacción / repartidores', 'lectura de los repartidores de costes', 'reparto proporcional de los costes de calefacción'],
        ]}
      />
      <P>
        Si el punto de suministro va directamente a nombre del inquilino, gestiona el cambio de titular
        con el proveedor el mismo día de la entrega; si no, te llegará una factura por energía que ha
        consumido otra persona.
      </P>

      <H2 id="fotky">Cómo hacer fotos que sirvan de algo</H2>
      <Seznam>
        <Polozka><strong>Cada habitación desde una esquina</strong>, para que se vea el conjunto.</Polozka>
        <Polozka><strong>Detalle de cada defecto anotado</strong>, y una foto desde más lejos para que quede claro dónde está.</Polozka>
        <Polozka><strong>Pantallas de los contadores</strong>, de forma que se lean las cifras y el número de serie.</Polozka>
        <Polozka><strong>Electrodomésticos con su placa de características.</strong></Polozka>
        <Polozka><strong>Sin filtros ni retoques</strong>: originales con la fecha en que se tomaron.</Polozka>
      </Seznam>
      <P>
        Guarda las fotos donde puedas encontrarlas dentro de tres años. El móvil se pierde y el correo se borra.
      </P>

      <H2 id="konec">El acta al devolver el piso</H2>
      <P>
        El mismo procedimiento, pero al revés. Recibe el piso en persona y con acta, anota las lecturas
        de los contadores y el estado del piso, recoge todas las llaves y añade lo que haya que reparar o
        liquidar.
      </P>
      <Seznam cislovany>
        <Polozka>Recorre el piso según el acta de entrada, punto por punto.</Polozka>
        <Polozka>Fotografía los mismos sitios que al principio.</Polozka>
        <Polozka>Anota las lecturas finales de los contadores y comunícalas a los proveedores.</Polozka>
        <Polozka>Apunta lo que va más allá del desgaste normal y haz que el inquilino lo firme.</Polozka>
        <Polozka>Indica en el acta cuándo y cómo liquidarás la <OdkazClanek slug="jistota-kauce">fianza</OdkazClanek>.</Polozka>
      </Seznam>

      <H2 id="chyby">Qué evitar</H2>
      <Seznam>
        <Polozka><strong>Frases genéricas.</strong> «El piso está en buen estado» no demuestra nada.</Polozka>
        <Polozka><strong>Faltan los números de serie de los contadores.</strong> Sin ellos no se sabe si el contador se cambió.</Polozka>
        <Polozka><strong>Acta sin firmas.</strong> Un papel sin firmar vale la mitad ante un tribunal.</Polozka>
        <Polozka><strong>Fotos sin fecha.</strong> Siempre se puede alegar que se hicieron después.</Polozka>
        <Polozka><strong>Un solo ejemplar.</strong> Lo firmáis los dos y cada uno se lleva el suyo.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          En Housio subes el acta y las fotos al inmueble concreto, así que no tienes que buscarlas en
          un correo de hace dos años. Las lecturas de los contadores se registran como lecturas a partir
          de las cuales se calcula luego la <OdkazClanek slug="vyuctovani-sluzeb">liquidación</OdkazClanek>,
          y todo sale en una sola exportación cuando haga falta demostrar algo.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 de octubre de 2026" zdroje={META.zdroje} />
    </>
  )
}
