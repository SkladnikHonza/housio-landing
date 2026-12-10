import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'provereni-najemnika',
  nadpis: 'Cómo verificar a un inquilino en Chequia antes de firmar (y qué no puedes hacer)',
  perex: 'Qué puedes comprobar gratis, qué puedes pedir que te acrediten, por qué no puedes copiar el DNI sin consentimiento y cómo es una verificación correcta que no espante a los buenos candidatos.',
  tema: 'smlouva',
  datum: '2026-10-05',
  upraveno: '2026-12-09',
  minut: 9,
  sekce: [
    { id: 'proc', nadpis: 'Por qué hacerlo aunque la persona te parezca de fiar' },
    { id: 'zdarma', nadpis: 'Qué compruebas gratis en diez minutos' },
    { id: 'doklady', nadpis: 'Qué puedes pedir que te acrediten' },
    { id: 'obcanka', nadpis: 'El documento de identidad: mirarlo sí, copiarlo sin consentimiento no' },
    { id: 'gdpr', nadpis: 'Qué hacer con los datos de los que no eliges' },
    { id: 'signaly', nadpis: 'Señales de alarma en la visita' },
    { id: 'postup', nadpis: 'Un proceso que no espanta a los candidatos serios' },
  ],
  faq: [
    {
      otazka: '¿Puedo pedirle al candidato un certificado de ingresos?',
      odpoved: 'Sí, acreditar los ingresos es una petición legítima: necesitas saber si podrá pagar el alquiler. Pero no puedes exigírselo a alguien con quien ya tienes contrato, y no debes guardar el certificado más tiempo del necesario.',
    },
    {
      otazka: '¿Puedo fotocopiar el documento de identidad?',
      odpoved: 'Solo con el consentimiento demostrable de su titular. La ley de documentos de identidad prohíbe copiarlo sin consentimiento. Tienen una excepción, por ejemplo, los intermediarios inmobiliarios en virtud de la normativa contra el blanqueo de capitales; un casero normal no la tiene.',
    },
    {
      otazka: '¿Dónde averiguo si el candidato tiene embargos?',
      odpoved: 'El registro de insolvencias es público y gratuito. El registro central de embargos es de pago y la consulta sobre una persona concreta cuesta unas pocas coronas. Pero ambos solo te muestran lo que ya está en el sistema.',
    },
    {
      otazka: '¿Puedo rechazar a un candidato sin dar motivos?',
      odpoved: 'Puedes elegir a tu inquilino. Lo que no puedes es rechazar a alguien por un motivo que prohíbe la ley antidiscriminación, es decir, por raza, origen étnico, sexo, edad, discapacidad, religión u orientación sexual.',
    },
    {
      otazka: '¿Merece la pena exigir un avalista?',
      odpoved: 'Con candidatos jóvenes sin historial de ingresos suele ser más sensato que una fianza más alta, que la ley de todos modos limita a tres veces la renta mensual. La declaración del avalista debe hacerse por escrito y el avalista tiene que saber a qué se compromete.',
    },
  ],
  zdroje: ['Ley n.º 328/1999 Col., de documentos de identidad', 'Reglamento General de Protección de Datos (RGPD)', 'Ley n.º 198/2009 Col., ley antidiscriminación'],
}

export default function ProvereniNajemnika() {
  return (
    <>
      <Perex>
        La forma más barata de evitar un <OdkazClanek slug="neplatici-najemnik">inquilino
        moroso</OdkazClanek> es no firmar con él. Verificarlo no es trabajo de detective: la mayor
        parte lo compruebas gratis en diez minutos. Solo hay que saber dónde está el límite a
        partir del cual el casero prudente pasa a ser el que infringe la ley.
      </Perex>

      <Shrnuti>
        <li>El registro de insolvencias es público y gratuito; el de embargos cuesta unas coronas.</li>
        <li>Puedes pedir que acrediten sus ingresos, pero no copiar el DNI sin consentimiento.</li>
        <li>Borra los datos de los candidatos descartados en cuanto alquiles el piso.</li>
        <li>Elegir puedes; discriminar, no.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="proc">Por qué hacerlo aunque la persona te parezca de fiar</H2>
      <P>
        Desde el primer pago impagado hasta el desalojo pasan meses, incluso con la nueva orden de desalojo. Todo ese tiempo pagas el fondo de reparaciones,
        la energía y la hipoteca, mientras en el piso vive alguien que no te paga nada. Diez minutos
        mirando registros son, en comparación, un seguro barato.
      </P>
      <P>
        Además, la verificación también protege a la otra parte. Si el candidato sabe de antemano
        que apenas podrá con la renta y la energía, se ahorra una mudanza y tú, meses sin cobrar.
      </P>

      <H2 id="zdarma">Qué compruebas gratis en diez minutos</H2>
      <Tabulka
        hlavicka={['Dónde', 'Qué averiguas', 'Cuánto cuesta']}
        radky={[
          ['Registro de insolvencias (insolvenční rejstřík, justice.cz)', 'Procedimientos de insolvencia en curso o concluidos', 'gratis'],
          ['Registro central de embargos (Centrální evidence exekucí)', 'Embargos abiertos contra esa persona', 'unas pocas coronas por consulta'],
          ['Catastro (katastr nemovitostí)', 'Si el candidato es propietario del inmueble que menciona', 'gratis (consulta)'],
          ['Registro mercantil (obchodní rejstřík)', 'Si es empresario: la empresa, sus cargos y las cuentas anuales', 'gratis'],
          ['Buscador', 'Información pública que él mismo haya publicado', 'gratis'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Un registro limpio no significa que todo esté en orden: solo muestra lo que ya ha llegado
          al sistema. Una deuda con el casero anterior del año pasado no aparece en ningún registro.
        </p>
      </Ramecek>

      <H2 id="doklady">Qué puedes pedir que te acrediten</H2>
      <Seznam>
        <Polozka><strong>Certificado de ingresos</strong> de la empresa o, si es autónomo, la declaración de la renta. Es una petición legítima: necesitas saber si podrá pagar el alquiler.</Polozka>
        <Polozka><strong>Extracto bancario</strong> con la nómina entrante. El candidato puede tachar todo lo demás; a ti solo te interesan los ingresos regulares.</Polozka>
        <Polozka><strong>Referencias del casero anterior</strong>: un contacto y su permiso para que preguntes.</Polozka>
        <Polozka><strong>Un avalista</strong> en el caso de candidatos sin historial de ingresos, típicamente estudiantes.</Polozka>
      </Seznam>
      <P>
        Una regla práctica para la relación entre ingresos y alquiler: el coste mensual total de la
        vivienda, incluidos los
        <OdkazHeslo slug="zalohy-na-sluzby"> anticipos por servicios</OdkazHeslo>, no debería superar
        aproximadamente entre un tercio y un cuarenta por ciento de los ingresos netos del hogar. No es
        una norma legal, solo experiencia: por encima de ese límite basta un gasto imprevisto para que
        el alquiler quede en segundo plano.
      </P>

      <H2 id="obcanka">El documento de identidad: mirarlo sí, copiarlo sin consentimiento no</H2>
      <P>
        Para el contrato necesitas el nombre, la fecha de nacimiento y la dirección. Puedes copiar a
        mano esos datos del documento y comprobar la identidad a simple vista. <strong>Pero hacer una
        copia o una foto del documento de identidad (občanský průkaz) solo puedes con el consentimiento
        demostrable de su titular</strong>: de lo contrario, la ley de documentos de identidad lo prohíbe.
      </P>
      <P>
        Tienen una excepción las entidades sujetas a la normativa contra el blanqueo de capitales,
        como los intermediarios inmobiliarios. Un casero que alquila su propio piso no está entre ellas.
      </P>
      <Ramecek druh="pozor">
        <p>
          Un consentimiento «marcando una casilla en un correo» no es un consentimiento demostrable. Y
          aunque lo tuvieras, sigue valiendo que solo puedes conservar la copia mientras la necesites
          para algo, lo que después de firmar el contrato normalmente ya no ocurre.
        </p>
      </Ramecek>

      <H2 id="gdpr">Qué hacer con los datos de los que no eliges</H2>
      <P>
        En cuanto recopilas nombres, teléfonos, ingresos y referencias, estás tratando datos personales
        y eres su responsable. Con el inquilino elegido tienes la base jurídica en el contrato. Pero con
        los candidatos descartados no tienes ningún motivo para seguir guardando sus papeles.
      </P>
      <Seznam>
        <Polozka>Una vez alquilado el piso, <strong>borra</strong> los currículos, certificados de ingresos y fotos de documentos de los candidatos descartados.</Polozka>
        <Polozka>Guarda como mucho el nombre y el contacto, y solo si el candidato te dijo que puedes escribirle la próxima vez.</Polozka>
        <Polozka>No compartas los datos de los candidatos con nadie, ni siquiera en un grupo inmobiliario de una red social.</Polozka>
      </Seznam>
      <P>
        Lo explico con más detalle en el artículo <OdkazClanek slug="gdpr-pronajimatel">RGPD para caseros</OdkazClanek>.
      </P>

      <H2 id="signaly">Señales de alarma en la visita</H2>
      <Seznam>
        <Polozka><strong>Prisas.</strong> «Necesito mudarme mañana y pago en efectivo medio año por adelantado» es un clásico que acaba mal.</Polozka>
        <Polozka><strong>Negarse a presentar cualquier documento</strong> sin explicación. Acreditar los ingresos no es un insulto.</Polozka>
        <Polozka><strong>Incoherencias en la historia</strong>: un trabajo en el correo y otro distinto en la visita.</Polozka>
        <Polozka><strong>Respuestas evasivas sobre cuántas personas vivirán en el piso.</strong> El número de personas influye en los anticipos y en el desgaste.</Polozka>
        <Polozka><strong>Presión para firmar sin acta de entrega</strong> o para dejar «los papeles para después».</Polozka>
      </Seznam>
      <P>
        Ninguna de ellas por sí sola significa un problema. Dos o más juntas ya merecen atención.
      </P>

      <H2 id="postup">Un proceso que no espanta a los candidatos serios</H2>
      <Seznam cislovany>
        <Polozka><strong>Escribe en el anuncio lo que vas a pedir.</strong> A quien le moleste no vendrá, y os ahorraréis tiempo los dos.</Polozka>
        <Polozka><strong>En la visita pregunta cosas prácticas</strong>: quién vivirá en el piso, desde cuándo, por cuánto tiempo y dónde trabaja.</Polozka>
        <Polozka><strong>Después de la visita consulta los registros</strong> del candidato con el que quieres seguir. No de todos: no tienes motivo para ello.</Polozka>
        <Polozka><strong>Pide los documentos solo cuando ya te hayas decidido.</strong> No recojas papeles de diez personas.</Polozka>
        <Polozka><strong>Haz un <OdkazClanek slug="predavaci-protokol">acta de entrega</OdkazClanek></strong> y el contrato según la <OdkazClanek slug="najemni-smlouva">lista de comprobación</OdkazClanek>.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Puedes elegir a tu inquilino libremente. Lo que no puedes es rechazar a alguien por su raza,
          origen étnico, sexo, edad, discapacidad, religión u orientación sexual: lo prohíbe la ley
          antidiscriminación (antidiskriminační zákon).
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          En cuanto el inquilino firma, tienes en Housio en un solo lugar su contacto, el contrato, la
          fianza y el calendario de pagos, y desde el primer mes ves si paga a tiempo. Es precisamente
          ese control periódico, y no la verificación antes de firmar, lo que detecta antes un problema.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 de diciembre de 2026" zdroje={META.zdroje} />
    </>
  )
}
