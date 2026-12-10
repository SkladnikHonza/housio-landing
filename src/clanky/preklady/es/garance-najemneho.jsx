import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'garance-najemneho',
  nadpis: 'Renta garantizada por el Estado en Chequia: ¿compensa alquilar con garantía?',
  perex: 'Desde 2026 rige la ley de apoyo a la vivienda y con ella la vivienda con garantía: un proveedor autorizado responde por la renta, los servicios y los daños si alquilas a un hogar en necesidad de vivienda. Cómo funciona de verdad, cuánto cubre la garantía, qué trampas tiene y cómo empezar.',
  tema: 'najemne',
  datum: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'co-to-je', nadpis: 'Qué es la vivienda con garantía' },
    { id: 'kdo-ruci', nadpis: 'Quién responde por ti: no el punto de contacto, sino el proveedor' },
    { id: 'rozsah', nadpis: 'Qué cubre la garantía y cuánto' },
    { id: 'podminky', nadpis: 'Condiciones: tope de renta y duración de los contratos' },
    { id: 'postup', nadpis: 'Paso a paso' },
    { id: 'plusy-minusy', nadpis: 'Ventajas e inconvenientes para un pequeño casero' },
  ],
  faq: [
    {
      otazka: '¿Me garantiza la renta directamente el Estado?',
      odpoved: 'No directamente. Responde por ti el proveedor autorizado con el que firmas un contrato de colaboración. Puede ser un municipio, un proveedor de servicios sociales o una inmobiliaria o empresa de administración de fincas autorizada por la región. El Estado financia a los proveedores con aportaciones a través de la región.',
    },
    {
      otazka: '¿Cuánto cubre la garantía?',
      odpoved: 'La ley fija un mínimo: en total, al menos el doble de la renta máxima admisible vigente al firmar el contrato de colaboración. Con el proveedor podéis pactar más. La garantía cubre solo la parte de la deuda que no cubran la fianza o un seguro.',
    },
    {
      otazka: '¿Puedo pedir por el piso una renta de mercado?',
      odpoved: 'Solo hasta la renta máxima admisible. La calcula el Ministerio de Desarrollo Regional a partir de los precios de oferta o del mapa de precios de alquiler, al menos una vez al año, y la publica en su web. El primer año del alquiler no puedes subir la renta y, mientras dure el contrato de colaboración, no puede superar el tope.',
    },
    {
      otazka: '¿Por cuánto tiempo me comprometo?',
      odpoved: 'En la vivienda con garantía, el contrato de colaboración se firma por al menos dos años o por tiempo indefinido, y el contrato de arrendamiento por tiempo determinado de al menos un año. En la vivienda en subarriendo, alquilas el piso al proveedor por tiempo determinado de al menos dos años.',
    },
    {
      otazka: '¿Qué pasa si el inquilino no paga y no se lo comunico al proveedor?',
      odpoved: 'El contrato de colaboración debe obligarte a comunicar los retrasos en el pago y las quejas como muy tarde en 15 días. Si no llegas a tiempo, la garantía se reduce en el importe que el inquilino debía. Vigilar los pagos es, por tanto, una condición, no una recomendación.',
    },
    {
      otazka: '¿Dónde averiguo quién ofrece la vivienda con garantía en mi distrito?',
      odpoved: 'En el punto de contacto para la vivienda, que desde septiembre de 2026 está en el ayuntamiento de cada municipio con competencias ampliadas, y en Praga en las oficinas de los distritos municipales. La autorización a los proveedores la concede la oficina regional, así que la región también tiene la información.',
    },
  ],
  zdroje: [
    'Ley n.º 175/2025 Col., de apoyo a la vivienda, en particular el § 9 y los § 41 a § 53',
    'Ley n.º 129/2026 Col., reforma de la ley de apoyo a la vivienda (vigente desde el 1 de septiembre de 2026)',
    'Ministerio de Desarrollo Regional (MMR): guía paso a paso «Bydlení s garancí»; página «Zákon o podpoře bydlení» en mmr.gov.cz',
    '§ 2295 del Código Civil',
  ],
}

export default function GaranceNajemneho() {
  return (
    <>
      <Perex>
        «El Estado te garantizará la renta.» Así se ha escrito sobre la ley de apoyo a la vivienda
        desde que surgió su primer borrador. La realidad es algo más complicada. La garantía existe,
        pero no la da una oficina pública y no la consigues con cualquier inquilino. Aquí tienes cómo
        funciona la vivienda con garantía desde 2026, qué sacas de ella y cuándo compensa.
      </Perex>

      <Shrnuti>
        <li>La ley de apoyo a la vivienda (zákon o podpoře bydlení), n.º 175/2025 Col., rige desde el 1 de enero de 2026, y la gran reforma n.º 129/2026 Col., desde el 1 de septiembre de 2026.</li>
        <li>La garantía no la da el punto de contacto, sino un proveedor autorizado: un municipio, un servicio social o una inmobiliaria o empresa de administración de fincas.</li>
        <li>La garantía cubre la renta, los servicios, los daños y la indemnización por un piso no desalojado, en total al menos el doble de la renta máxima admisible.</li>
        <li>Lo pagas con una renta más baja (el tope), un compromiso más largo y la obligación de comunicar las deudas en 15 días.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">Qué es la vivienda con garantía</H2>
      <P>
        La ley de apoyo a la vivienda introduce varias «medidas de apoyo a la vivienda» para hogares
        en necesidad de vivienda (bytová nouze). Dos de ellas, que el Ministerio de Desarrollo Regional
        (Ministerstvo pro místní rozvoj, MMR) llama en conjunto <strong>vivienda con garantía</strong> (bydlení
        s garancí), cuentan con pisos privados:
      </P>
      <Tabulka
        hlavicka={['', 'Vivienda con garantía de pago', 'Vivienda en subarriendo']}
        radky={[
          ['A quién alquilas', 'directamente al hogar inscrito en el registro', 'al proveedor, que subarrienda el piso al hogar'],
          ['Tus contratos', 'contrato de colaboración con el proveedor + contrato de arrendamiento con el hogar', 'contrato de arrendamiento con el proveedor'],
          ['Quién te paga la renta', 'el inquilino directamente o a través del proveedor (según lo pactado)', 'el proveedor'],
          ['Duración mínima', 'colaboración 2 años, alquiler por tiempo determinado de al menos 1 año', 'alquiler al proveedor por tiempo determinado de al menos 2 años'],
          ['Tu seguridad', 'la garantía del proveedor', 'el inquilino es el proveedor, no el hogar'],
        ]}
      />
      <P>
        El inquilino no es cualquiera. Se trata de un hogar que tiene inscrita en el registro la
        necesidad de una medida de apoyo a la vivienda. Desde septiembre de 2026 decide sobre la
        inscripción la Oficina de Empleo de la República Checa (Úřad práce ČR), y antes hay un
        asesoramiento en el punto de contacto para la vivienda. Además, al hogar suele acompañarle
        una asistencia en la vivienda: un trabajador social que trabaja con él a largo plazo para que
        conserve la vivienda.
      </P>

      <H2 id="kdo-ruci">Quién responde por ti: no el punto de contacto, sino el proveedor</H2>
      <P>
        Aquí es donde más se confunden las cosas. El <strong>punto de contacto para la vivienda</strong> (kontaktní
        místo pro bydlení) es el ayuntamiento de un municipio con competencias ampliadas (obec
        s rozšířenou působností); desde el 1 de septiembre de 2026, de todos ellos, y en Praga, 22
        oficinas de distritos municipales. Asesora a cualquiera que tenga un problema de vivienda y
        coordina las medidas de apoyo. Pero no gestiona pisos por sí mismo y no te garantiza la renta.
      </P>
      <P>
        Responde por ti el <strong>proveedor</strong> (poskytovatel), es decir, una persona autorizada
        por la oficina regional. Según la ley puede ser un proveedor registrado de servicios sociales,
        una inmobiliaria o empresa de administración de fincas con al menos tres años de experiencia
        en el sector, un municipio, un distrito municipal o una región. Las autorizaciones de mayor
        alcance (a partir de 11 pisos) las tienen los municipios, las regiones y los proveedores con
        experiencia.
      </P>
      <P>
        Para ello, el proveedor recibe de la región <strong>aportaciones</strong> con dinero del Estado
        y con ellas cubre también los impagos y los daños. La «garantía del Estado» es, por tanto, una
        garantía del proveedor que financia el Estado. Para ti tiene una consecuencia práctica: la
        garantía es tan sólida como el proveedor con el que firmas.
      </P>
      <Ramecek druh="pozor">
        <p>
          Como casero particular no puedes apuntarte al sistema por tu cuenta. El piso lo inscribe en
          el registro de pisos el proveedor, con tu consentimiento por escrito. Sin un proveedor en tu
          distrito no hay garantía.
        </p>
      </Ramecek>

      <H2 id="rozsah">Qué cubre la garantía y cuánto</H2>
      <P>
        El contrato de colaboración obliga al proveedor a pagarte las deudas de la persona apoyada
        (<Zakon>§ 42 de la ley de apoyo a la vivienda</Zakon>):
      </P>
      <Seznam>
        <Polozka><strong>la renta,</strong></Polozka>
        <Polozka><strong>los costes de los servicios</strong> (anticipos, saldo pendiente de la liquidación),</Polozka>
        <Polozka>
          <strong>la indemnización según el § 2295 del Código Civil</strong>, es decir, una cantidad
          equivalente a la renta por el tiempo en que el inquilino no entregó el piso tras terminar el
          alquiler,
        </Polozka>
        <Polozka><strong>los daños en el piso o en su equipamiento.</strong></Polozka>
      </Seznam>
      <H3>Importe de la garantía</H3>
      <P>
        La ley fija solo un mínimo: en total, <strong>al menos el doble de la renta máxima
        admisible</strong> vigente el día de la firma del contrato de colaboración. Puedes pactar más
        con el proveedor, depende de sus condiciones. Además, la garantía se aplica solo a la parte de
        la deuda que no cubran la <OdkazClanek slug="jistota-kauce">fianza</OdkazClanek> o un seguro.
        El proveedor responde también por las deudas surgidas durante el contrato aunque este ya haya
        terminado.
      </P>
      <Ramecek druh="priklad">
        <p>
          Piso de 50 m² en un distrito donde la renta máxima admisible sale a 260 CZK/m² (la cifra es
          solo ilustrativa; la real la publica el MMR). El tope de renta es de 13.000 CZK. La garantía
          mínima legal es de 26.000 CZK. El inquilino deja de pagar, la deuda de tres meses es de
          39.000 CZK y tienes una fianza de 26.000 CZK. Primero se compensa la fianza y los 13.000 CZK
          restantes los paga el proveedor.
        </p>
      </Ramecek>
      <H3>Ojo con los 15 días</H3>
      <P>
        Si el inquilino te paga directamente a ti, el contrato de colaboración debe obligarte a
        comunicar al proveedor cada retraso en el pago y cada queja <strong>como muy tarde en 15
        días</strong> (<Zakon>§ 43</Zakon>). Si no llegas a tiempo, la garantía se reduce en el importe
        que el inquilino debía. En 15 días tienes que comunicar también cualquier cambio de la renta.
        Quien revisa los pagos una vez cada trimestre pierde parte de la garantía.
      </P>

      <H2 id="podminky">Condiciones: tope de renta y duración de los contratos</H2>
      <H3>Renta máxima admisible</H3>
      <P>
        Al firmar el contrato, la renta no puede superar la <strong>renta máxima admisible</strong> (nejvyšší
        přípustné nájemné) (<Zakon>§ 9</Zakon>). Se calcula como la superficie útil del piso
        multiplicada por el dato de renta que el Ministerio de Desarrollo Regional fija al menos una
        vez al año a partir de los precios de oferta de alquileres o del mapa de precios de alquiler
        del Ministerio de Hacienda. Los datos son por demarcaciones de municipios con competencias
        ampliadas y por categorías de tamaño de piso; Praga tiene un único dato. Los publica el MMR en
        su web.
      </P>
      <P>
        El tope debe acercarse a la renta habitual en la zona. Pero con un piso por encima de la media
        del mercado obtendrás menos de lo que sacarías libremente. Compáralo con lo que muestra el
        artículo sobre el <OdkazClanek slug="vyse-najemneho">importe de la renta</OdkazClanek>.
      </P>
      <H3>Subidas de la renta</H3>
      <Seznam>
        <Polozka>el <strong>primer año del alquiler</strong> no puedes subir la renta,</Polozka>
        <Polozka>durante todo el contrato de colaboración la renta no puede superar la renta máxima admisible,</Polozka>
        <Polozka>
          por lo demás, rigen las reglas habituales de <OdkazClanek slug="zvyseni-najmu">subida de la renta</OdkazClanek> según
          el Código Civil.
        </Polozka>
      </Seznam>
      <H3>El piso y la duración de los contratos</H3>
      <Seznam>
        <Polozka>el piso debe cumplir unos estándares funcionales básicos y pasar una inspección in situ,</Polozka>
        <Polozka>no puedes tener deudas del fondo de reparaciones ni de servicios con la comunidad de propietarios (SVJ) o el administrador del edificio,</Polozka>
        <Polozka>la ubicación del piso no debe agravar la exclusión social en la zona,</Polozka>
        <Polozka>
          contrato de colaboración de al menos 2 años o por tiempo indefinido, y alquiler
          por <OdkazHeslo slug="doba-urcita">tiempo determinado</OdkazHeslo> de al menos 1 año,
        </Polozka>
        <Polozka>en la vivienda en subarriendo, alquiler al proveedor por tiempo determinado de al menos 2 años.</Polozka>
      </Seznam>

      <H2 id="postup">Paso a paso</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Averigua quién ofrece la vivienda con garantía en tu distrito.</strong> Pregunta en el
          punto de contacto para la vivienda del ayuntamiento del municipio con competencias ampliadas
          o en la oficina regional, que concede las autorizaciones.
        </Polozka>
        <Polozka>
          <strong>Acuerda las condiciones.</strong> ¿Vivienda con garantía de pago o vivienda en
          subarriendo? ¿Qué importe de garantía, quién se encarga de las reparaciones, el inquilino te
          paga directamente a ti o a través del proveedor? Todo eso debe regularlo el contrato de
          colaboración.
        </Polozka>
        <Polozka>
          <strong>Inscripción del piso en el registro.</strong> La presenta el proveedor con tu
          consentimiento por escrito, fotos y datos del piso. Acreditas que no tienes deudas con la
          comunidad. Después se revisan los documentos y se inspecciona el piso in situ. En ese momento
          el piso no tiene por qué estar vacío.
        </Polozka>
        <Polozka>
          <strong>Selección del hogar.</strong> El proveedor te busca gratis un inquilino del
          registro, en colaboración con el punto de contacto y la asistencia.
        </Polozka>
        <Polozka>
          <strong>Firma de los contratos.</strong> El contrato de colaboración con el proveedor y el
          contrato de arrendamiento con el hogar o, en la vivienda en subarriendo, el contrato de
          arrendamiento con el proveedor. Revisa también los requisitos habituales
          del <OdkazClanek slug="najemni-smlouva">contrato de arrendamiento</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>El alquiler en marcha.</strong> Vigilas los pagos y en 15 días comunicas retrasos y
          quejas. El proveedor te informa en 15 días de los problemas de los que se entere por otra
          vía, y de la tramitación de las quejas en 5 días hábiles.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          El sistema es nuevo. Los proveedores solicitan la autorización desde enero de 2026 y el
          propio ministerio contaba con que los primeros hogares se mudarían a los pisos como pronto en
          septiembre de 2026. Por eso, en muchos distritos el proveedor acaba de empezar o aún no
          existe. Las condiciones concretas, que más allá de la ley varían según el proveedor, pide que
          te las confirmen por escrito.
        </p>
      </Ramecek>

      <H2 id="plusy-minusy">Ventajas e inconvenientes para un pequeño casero</H2>
      <Tabulka
        hlavicka={['Qué ganas', 'Qué das a cambio']}
        radky={[
          ['garantía por la renta, los servicios, los daños y el piso no desalojado', 'renta como máximo hasta el tope, el primer año sin subidas'],
          ['el proveedor te busca inquilino gratis', 'no eliges inquilino con total libertad: se trata de un hogar en necesidad de vivienda'],
          ['una asistencia que resuelve los problemas con el hogar antes de que se conviertan en deuda', 'compromiso de al menos 1 a 2 años'],
          ['en la vivienda en subarriendo tratas solo con el proveedor', 'obligación de comunicar retrasos y quejas en 15 días; si no, la garantía se reduce'],
          ['alquiler estable sin buscar nuevos inquilinos', 'la garantía tiene tope; con un daño grande puede no bastar'],
        ]}
      />
      <H3>Cuándo tiene sentido</H3>
      <Seznam>
        <Polozka>el piso es más bien normal y la renta de mercado no se aleja mucho del tope,</Polozka>
        <Polozka>está vacío o en él cambian a menudo los inquilinos,</Polozka>
        <Polozka>quieres un alquiler estable durante años y no te importa colaborar con un trabajador social,</Polozka>
        <Polozka>en el distrito trabaja un proveedor en el que confías.</Polozka>
      </Seznam>
      <H3>Cuándo mejor no</H3>
      <Seznam>
        <Polozka>un piso de alta gama, en el que el tope rebaja mucho la renta,</Polozka>
        <Polozka>un piso que en menos de dos años necesitarás para ti o para venderlo,</Polozka>
        <Polozka>no tienes capacidad para vigilar los pagos y comunicar las deudas a tiempo.</Polozka>
      </Seznam>
      <P>
        Decidas lo que decidas, lo básico sigue igual: <OdkazClanek slug="provereni-najemnika">comprobar
        al inquilino</OdkazClanek>, tener una fianza razonable y saber qué hacer
        cuando <OdkazClanek slug="neplatici-najemnik">el inquilino no paga</OdkazClanek>. La garantía
        reduce el riesgo, pero no gestiona el piso por ti.
      </P>

      <Ramecek druh="housio">
        <p>
          El plazo de 15 días para comunicar una deuda es justo donde se pierde la garantía. Housio te
          lleva en cada alquiler el calendario de pagos y el historial de la deuda mes a mes y, en los
          planes de pago, te avisa por correo cuando no llega la renta. Para comunicárselo al proveedor
          tienes las cifras a mano.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 de diciembre de 2026" zdroje={META.zdroje} />
    </>
  )
}
