import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'gdpr-pronajimatel',
  nadpis: 'RGPD para caseros en Chequia: qué puedes saber del inquilino y durante cuánto tiempo',
  perex: 'El casero es responsable del tratamiento de datos personales aunque tenga un solo piso. Qué puedes recopilar, con qué base jurídica, cuánto tiempo conservarlo y qué hacer si el inquilino pide la supresión.',
  tema: 'provoz',
  datum: '2026-10-05',
  minut: 8,
  sekce: [
    { id: 'spravce', nadpis: 'Sí, tú también eres responsable del tratamiento' },
    { id: 'zaklad', nadpis: 'Con qué base jurídica tratas los datos' },
    { id: 'co', nadpis: 'Qué puedes recopilar y qué ya es demasiado' },
    { id: 'jak-dlouho', nadpis: 'Cuánto tiempo conservar cada cosa' },
    { id: 'prava', nadpis: 'Los derechos del inquilino y qué hacer con ellos' },
    { id: 'prakticky', nadpis: 'Qué hacer en la práctica' },
  ],
  faq: [
    {
      otazka: '¿El RGPD se aplica también a un casero con un solo piso?',
      odpoved: 'Sí. La excepción para actividades puramente personales no cubre el alquiler: es una actividad económica. Pero el alcance de las obligaciones es proporcional a cuántos datos tratas; con un piso se trata de un par de páginas, no de un sistema de gestión.',
    },
    {
      otazka: '¿Necesito el consentimiento del inquilino para tratar sus datos?',
      odpoved: 'Por regla general no. Los datos necesarios para el contrato los tratas en base a la ejecución del contrato, y los documentos fiscales por obligación legal. Solo necesitas consentimiento para lo que vaya más allá, típicamente una copia del documento de identidad o el marketing.',
    },
    {
      otazka: '¿Necesito un contrato de encargado del tratamiento con el software en el que llevo a los inquilinos?',
      odpoved: 'Si el proveedor trata datos personales por cuenta tuya, sí. Un proveedor serio te lo facilitará a petición; en el caso de Housio se puede descargar en la web.',
    },
    {
      otazka: '¿Y si el inquilino pide que se supriman sus datos?',
      odpoved: 'El derecho de supresión no es absoluto. Mientras dure el contrato o sigan corriendo los plazos de los documentos fiscales y de posibles reclamaciones, no tienes que borrar los datos, pero sí tienes que responder y explicar por qué.',
    },
    {
      otazka: '¿Puedo fotografiar el piso con las cosas del inquilino y usarlo en el anuncio?',
      odpoved: 'Las fotos del piso con objetos personales, fotografías o documentos del inquilino no deben ir en el anuncio. Acuerda las fotos con antelación y fotografía el piso vacío o recogido, sin objetos personales.',
    },
  ],
  zdroje: ['Reglamento (UE) 2016/679 (RGPD)', 'Ley n.º 110/2019 Col., sobre el tratamiento de datos personales'],
}

export default function GdprPronajimatel() {
  return (
    <>
      <Perex>
        En cuanto anotas el nombre, el número de identificación personal (rodné číslo) y el teléfono del
        inquilino, estás tratando datos personales y eres su responsable. Eso no significa una semana de
        papeleo: con un piso se trata de unas pocas decisiones que tomas una vez y luego mantienes.
      </Perex>

      <Shrnuti>
        <li>El alquiler es una actividad económica, así que la excepción para uso personal no se aplica.</li>
        <li>Para los datos del contrato no necesitas consentimiento: basta la ejecución del contrato y la obligación legal.</li>
        <li>Copia del documento de identidad sin consentimiento, no; y casi nunca la necesitas.</li>
        <li>Borra los datos de los candidatos descartados en cuanto el piso esté alquilado.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="spravce">Sí, tú también eres responsable del tratamiento</H2>
      <P>
        El RGPD no se aplica a actividades de carácter puramente personal, pero alquilar un piso es una
        actividad económica, así que no puedes acogerte a esa excepción. El responsable del tratamiento
        (správce) es quien determina los fines y los medios del tratamiento. En el alquiler eres tú:
        decides qué sabes del inquilino y por qué.
      </P>
      <P>
        Pero el alcance de las obligaciones es proporcional a lo que tratas. Un casero con un piso no
        necesita delegado de protección de datos ni registros de actividades de tratamiento como los de
        un banco. Necesita saber
        <strong> qué</strong> tiene, <strong>por qué</strong> lo tiene y <strong>cuánto tiempo</strong> lo va a tener.
      </P>

      <H2 id="zaklad">Con qué base jurídica tratas los datos</H2>
      <Tabulka
        hlavicka={['Qué', 'Base jurídica', '¿Hace falta consentimiento?']}
        radky={[
          ['Nombre, fecha de nacimiento, dirección en el contrato', 'ejecución del contrato', 'no'],
          ['Número de cuenta e historial de pagos', 'ejecución del contrato', 'no'],
          ['Documentos fiscales y justificantes de pago', 'obligación legal', 'no'],
          ['Acreditación de ingresos antes de firmar', 'medidas precontractuales', 'no'],
          ['Copia del documento de identidad', 'consentimiento (de lo contrario la ley lo prohíbe)', 'sí'],
          ['Envío de ofertas y novedades', 'consentimiento', 'sí'],
        ]}
      />
      <P>
        Como la mayoría de los datos los tratas en base al contrato y a la ley, <strong>no le pidas
        al inquilino ningún consentimiento</strong>. Parecería un gesto amable, pero en realidad te
        complicarías la vida: el consentimiento se puede retirar en cualquier momento, y entonces no
        podrías gestionar ni siquiera el contrato que tienes firmado.
      </P>

      <H2 id="co">Qué puedes recopilar y qué ya es demasiado</H2>
      <H3>Lo necesitas</H3>
      <Seznam>
        <Polozka>Nombre y apellidos, fecha de nacimiento, domicilio de residencia permanente: para el contrato.</Polozka>
        <Polozka>Teléfono y correo electrónico: para la comunicación y las notificaciones.</Polozka>
        <Polozka>Número de cuenta: para cuadrar pagos y devolver la <OdkazHeslo slug="jistota">fianza</OdkazHeslo>.</Polozka>
        <Polozka>Número de personas en el piso: por los anticipos y el <OdkazHeslo slug="rozuctovani">reparto de costes</OdkazHeslo>.</Polozka>
      </Seznam>
      <H3>No lo necesitas</H3>
      <Seznam>
        <Polozka>El número de identificación personal, salvo que lo exija una norma concreta. No tiene cabida en el contrato de arrendamiento.</Polozka>
        <Polozka>Copia del documento de identidad, historial médico o certificado de antecedentes penales.</Polozka>
        <Polozka>Datos sobre salud, religión u opiniones políticas: son categorías especiales de datos con un régimen más estricto.</Polozka>
        <Polozka>Fotos del piso con objetos personales del inquilino.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Una cámara que apunta a las zonas comunes o a la puerta del piso es un capítulo aparte. Si graba
          un espacio por el que pasa gente, es tratamiento de datos personales con todas las de la ley,
          incluido el cartel informativo y la valoración de si es siquiera proporcionado.
        </p>
      </Ramecek>

      <H2 id="jak-dlouho">Cuánto tiempo conservar cada cosa</H2>
      <Tabulka
        hlavicka={['Documento', 'Cuánto tiempo', 'Por qué']}
        radky={[
          ['Contrato de arrendamiento y adendas', 'durante el arrendamiento y después durante los plazos de prescripción', 'posibles reclamaciones derivadas del arrendamiento'],
          ['Liquidaciones y sus justificantes', 'varios años tras la liquidación', 'reclamaciones y disputas'],
          ['Documentos fiscales', 'según la normativa fiscal; en el IVA, 10 años', 'obligación legal'],
          ['Acta de entrega y fotos', 'hasta liquidar la fianza, mejor más', 'prueba de daños'],
          ['Documentación de candidatos descartados', 'borrar tras alquilar el piso', 'no hay ningún otro motivo para conservarla'],
        ]}
      />
      <P>
        La última fila es la que más se olvida. Una carpeta con diez currículums y justificantes de
        ingresos del anuncio del año pasado es un riesgo innecesario.
      </P>

      <H2 id="prava">Los derechos del inquilino y qué hacer con ellos</H2>
      <Seznam>
        <Polozka><strong>Acceso a los datos</strong>: si lo pide, le dices qué datos suyos tienes y por qué.</Polozka>
        <Polozka><strong>Rectificación</strong> de un dato incorrecto.</Polozka>
        <Polozka><strong>Supresión</strong>, pero solo cuando no tengas otro motivo para conservarlos. Mientras dure el contrato o corran los plazos de los documentos fiscales, no tienes que borrar.</Polozka>
        <Polozka><strong>Oposición</strong> al tratamiento basado en el interés legítimo.</Polozka>
      </Seznam>
      <P>
        Hay que responder a la solicitud sin demora injustificada y, como muy tarde, en un mes. La
        respuesta puede ser también una explicación de por qué ahora no se puede suprimir; el silencio, no.
      </P>

      <H2 id="prakticky">Qué hacer en la práctica</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Redacta una nota informativa de una página</strong> y adjúntala como anexo al contrato:
          quién es el responsable, qué datos, por qué, cuánto tiempo, a quién se los cedes y qué derechos tiene el inquilino.
        </Polozka>
        <Polozka>
          <strong>Revisa qué tienes realmente.</strong> Correo, móvil, cajón, nube. Lo que no tenga
          motivo, bórralo.
        </Polozka>
        <Polozka>
          <strong>Averigua a quién cedes los datos.</strong> Administrador del edificio, gestor, software:
          con cada uno que trate datos por cuenta tuya deberías tener un <OdkazHeslo slug="svj">contrato de
          encargado del tratamiento</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>No uses para los contratos un almacenamiento público sin contraseña</strong> y no envíes
          escaneos de documentos por canales no verificados.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio tiene el contrato de encargado del tratamiento disponible para descargar y, en la página de
          seguridad, enumera todos los encargados y qué funciona dónde. Si el inquilino pide un resumen de
          sus datos, lo sacas con la exportación del inmueble; si hay que borrar la cuenta, se puede hacer
          incluso sin iniciar sesión mediante una solicitud pública.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5 de octubre de 2026" zdroje={META.zdroje} />
    </>
  )
}
