import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'evidencni-list',
  nadpis: 'Hoja de registro del alquiler en Chequia: para qué sirve y qué debe incluir',
  perex: 'El único anexo del contrato que puedes cambiar sin adenda, siempre que el contrato remita a él correctamente. Qué incluir, cuándo emitir uno nuevo y qué cláusula del contrato lo decide todo.',
  tema: 'najemne',
  datum: '2026-10-01',
  minut: 6,
  sekce: [
    { id: 'co', nadpis: 'Qué es y por qué llevarla' },
    { id: 'veta', nadpis: 'La cláusula del contrato sin la que es solo papel' },
    { id: 'obsah', nadpis: 'Qué debe incluir la hoja de registro' },
    { id: 'kdy', nadpis: 'Cuándo emitir una nueva' },
    { id: 'doruceni', nadpis: 'Cómo entregarla' },
  ],
  faq: [
    {
      otazka: '¿Es obligatoria la hoja de registro?',
      odpoved: 'No. En los arrendamientos regidos por el Código Civil no tiene base legal: viene de la época de la renta regulada. Es un anexo voluntario del contrato, pero en la práctica resulta muy útil.',
    },
    {
      otazka: '¿Puedo subir la renta con ella?',
      odpoved: 'La hoja de registro solo recoge el importe que has pactado o impuesto válidamente. La subida de la renta tiene sus propias reglas y emitir una hoja nueva no la sube por sí solo.',
    },
    {
      otazka: '¿Tiene que firmarla el inquilino?',
      odpoved: 'En la primera hoja conviene la firma de ambas partes, porque forma parte del contrato. Para cambios posteriores de los anticipos basta una notificación por escrito con el motivo, si el contrato lo permite.',
    },
    {
      otazka: '¿Qué diferencia hay entre la hoja de registro y el calendario de pagos?',
      odpoved: 'La hoja de registro es un documento pactado para el piso. El calendario de pagos (předpis plateb) es lo que se deriva de ella para un mes concreto. En tus registros es práctico tener ambos: la hoja como documento y el calendario como la cifra con la que comparas los pagos reales.',
    },
  ],
  zdroje: ['práctica según la Ley n.º 67/2013 Col. y los § 2235 y ss. del Código Civil'],
}

export default function EvidencniList() {
  return (
    <>
      <Perex>
        La hoja de registro del alquiler (evidenční list nájemného) ya no tiene base legal: viene de la
        época de la renta regulada. Aun así, muchos caseros la siguen usando, y con razón: es el único
        anexo del contrato que puedes cambiar sin adenda.
      </Perex>

      <Shrnuti>
        <li>No es obligatoria, pero te ahorra una adenda al contrato cada vez que cambian los anticipos.</li>
        <li>Solo funciona si el contrato remite a ella expresamente.</li>
        <li>Los anticipos deben ir desglosados por servicio, no en un único importe.</li>
        <li>Con ella no subes la renta: eso tiene su propio procedimiento.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">Qué es y por qué llevarla</H2>
      <P>
        La hoja de registro es un resumen de una página donde, para un piso concreto, se desglosan la
        renta, cada anticipo por servicios (zálohy na služby) y el número de personas con el que se
        calculan los anticipos. El contrato de arrendamiento remite a ella y así pasa a formar parte del contrato.
      </P>
      <P>
        La ventaja es puramente práctica. Cuando cambia el precio del agua o se muda al piso otra
        persona, no tienes que firmar una adenda al contrato: emites una nueva hoja de registro con fecha
        de efecto, se la envías al inquilino y queda acreditado desde cuándo rigen qué anticipos.
      </P>

      <H2 id="veta">La cláusula del contrato sin la que es solo papel</H2>
      <Ramecek druh="vzor">
        <p>
          «El importe de la renta y de los anticipos por servicios figura en la hoja de registro, que
          constituye un anexo de este contrato. El arrendador está facultado para modificar el importe de
          los anticipos por servicios en caso de cambio del precio del servicio, del volumen de consumo o
          del número de personas que usan el piso; comunicará el nuevo importe al inquilino por escrito,
          indicando el motivo, al menos con un mes natural de antelación a su entrada en vigor.»
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          Sin una cláusula así, la nueva hoja de registro es solo papel y tendrás que cambiar los
          anticipos mediante una adenda firmada por el inquilino. Si se niega a firmarla, siguen rigiendo
          los anticipos originales.
        </p>
      </Ramecek>

      <H2 id="obsah">Qué debe incluir la hoja de registro</H2>
      <Tabulka
        hlavicka={['Elemento', 'Por qué está ahí']}
        radky={[
          ['Identificación del piso', 'Dirección, número de unidad, superficie útil: para repartir costes por superficie'],
          ['Inquilino y número de personas', 'El agua y la basura se reparten según el número de personas'],
          ['La renta por separado', 'Separada de los anticipos, por los impuestos y la liquidación'],
          ['Anticipos por cada servicio', 'Un único importe global no permite liquidar'],
          ['Pago mensual total', 'Lo que tiene que transferir el inquilino'],
          ['Fecha de efecto', 'Desde cuándo rigen los nuevos importes'],
        ]}
      />
      <Ramecek druh="priklad">
        <p><strong>Hoja de registro a 1 de enero de 2026 — piso 2+kk (dos habitaciones con cocina americana), Opavská 3, Krnov, 2 personas, 54 m²</strong></p>
        <p>
          Renta 20.000 · calefacción 1800 · agua caliente 800 · agua fría 600 · electricidad de zonas
          comunes 150 · basura 200 · ascensor y limpieza 450
        </p>
        <p>
          Total mensual <strong>24.000 CZK</strong>, a pagar antes del día 15 de cada mes.
          Los anticipos corresponden a la liquidación de 2025 incrementada en un 8 %.
        </p>
      </Ramecek>
      <P>
        Desglosar los anticipos es más importante de lo que parece. Si en la hoja solo pone «anticipos
        4000 CZK», no tienes de dónde partir en la <OdkazClanek slug="vyuctovani-sluzeb">liquidación</OdkazClanek> y
        el inquilino tiene todo el derecho a preguntar cuánto de eso fue a calefacción.
      </P>

      <H2 id="kdy">Cuándo emitir una nueva</H2>
      <Seznam>
        <Polozka>tras la liquidación anual, cuando los anticipos claramente no alcanzan o son innecesariamente altos,</Polozka>
        <Polozka>cuando cambia el número de personas en el piso,</Polozka>
        <Polozka>cuando cambia el precio del proveedor o los anticipos que fija la comunidad de propietarios (SVJ),</Polozka>
        <Polozka>cuando cambia la renta; pero ojo, <OdkazClanek slug="zvyseni-najmu">la subida tiene sus propias reglas</OdkazClanek> y la hoja de registro solo la recoge.</Polozka>
      </Seznam>

      <H2 id="doruceni">Cómo entregarla</H2>
      <P>
        Por escrito y de forma que puedas acreditar la entrega: por correo certificado, por buzón de
        datos (datová schránka) o con firma de recibí en la segunda copia. Dale al inquilino un plazo
        razonable, normalmente desde el inicio del mes siguiente, nunca con efecto retroactivo. Y escribe
        siempre el motivo del cambio: «porque sí» no es un motivo; «según la liquidación de 2025 resultó
        un saldo pendiente de 7600 CZK», sí.
      </P>

      <Ramecek druh="housio">
        <p>
          En Housio registras la renta y cada anticipo del inmueble como una plantilla de alquiler. A
          partir de ella se compone el calendario de pagos de cada mes, así que la hoja de registro y la
          liquidación se basan en las mismas cifras que los pagos mensuales. Cuando cambias los anticipos,
          los nuevos rigen desde la fecha que indiques; los meses anteriores se quedan tal como fueron en realidad.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="1 de octubre de 2026" zdroje={META.zdroje} />
    </>
  )
}
