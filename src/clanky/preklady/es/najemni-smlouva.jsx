import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'najemni-smlouva',
  nadpis: 'Contrato de alquiler de piso en Chequia: qué debe incluir y qué prohíbe la ley',
  perex: 'Requisitos obligatorios, el tope de la fianza y de la penalización contractual, las cláusulas que no se tienen en cuenta y lo que conviene añadir. Con una estructura para revisar el contrato en diez minutos.',
  tema: 'smlouva',
  datum: '2026-10-01',
  upraveno: '2026-12-09',
  minut: 10,
  sekce: [
    { id: 'povinne', nadpis: 'Qué debe incluir el contrato' },
    { id: 'navic', nadpis: 'Lo que la ley no exige, pero a ti te interesa' },
    { id: 'jistota', nadpis: 'Fianza y penalización contractual: un tope común' },
    { id: 'nesmi', nadpis: 'Cláusulas que no se tienen en cuenta' },
    { id: 'doba', nadpis: 'Duración determinada, indefinida y prórroga automática' },
    { id: 'predani', nadpis: 'Entrega del piso y contadores' },
    { id: 'kontrola', nadpis: 'Lista de comprobación antes de firmar' },
  ],
  faq: [
    {
      otazka: '¿El contrato de alquiler tiene que ser por escrito?',
      odpoved: 'Sí, la ley exige la forma escrita para el arrendamiento de un piso. Si el contrato no está por escrito, pero el inquilino usa el piso de buena fe durante al menos tres años, el arrendador no puede alegar la nulidad por falta de forma. En la práctica, con un acuerdo verbal siempre pierde quien no tiene nada con qué probarlo.',
    },
    {
      otazka: '¿Puedo prohibir al inquilino empadronarse en el piso?',
      odpoved: 'No. La residencia permanente (trvalý pobyt) es un dato de registro y prohibirla en el contrato de alquiler no tiene efectos. Empadronarse no da ningún derecho sobre el piso, y al terminar el alquiler la dirección se cambia con independencia de lo que diga el contrato.',
    },
    {
      otazka: '¿Puedo limitar el número de personas en el piso?',
      odpoved: 'Sí, puedes pactar un número razonable de personas en relación con el tamaño del piso. Lo que no puedes es prohibir al inquilino que acoja a una persona cercana; eso sí, debe informarte sin demora injustificada de la incorporación de un nuevo miembro del hogar.',
    },
    {
      otazka: '¿Qué pasa si el inquilino firma algo que la ley prohíbe?',
      odpoved: 'Esa cláusula no se tiene en cuenta; la firma no cambia nada. El resto del contrato, sin embargo, sigue siendo válido, así que una frase defectuosa no tumba todo el contrato.',
    },
    {
      otazka: '¿Puedo pactar en el contrato que el inquilino pague las pequeñas reparaciones?',
      odpoved: 'El mantenimiento ordinario y las pequeñas reparaciones (drobné opravy) corren por ley a cargo del inquilino aunque no se pacte. Qué es una pequeña reparación y qué es mantenimiento ordinario lo define el Decreto del Gobierno n.º 308/2015 Col. Desde el 1 de enero de 2026 rigen nuevos límites: una pequeña reparación hasta 1.500 CZK y, al año, como máximo 150 CZK por m² del piso. En el contrato, remite al decreto «en su redacción vigente», no a una cantidad fija: en los contratos antiguos con la cifra de mil coronas escrita es discutible si no sigue valiendo esa.',
    },
  ],
  zdroje: ['§ 2235 y siguientes del Código Civil', 'Decreto del Gobierno n.º 308/2015 Col., en la redacción del Decreto n.º 493/2025 Col.'],
}

export default function NajemniSmlouva() {
  return (
    <>
      <Perex>
        El contrato de alquiler de un piso no tiene por qué ser complicado. Pero sí debe tener unas
        cuantas cosas sin las cuales el acuerdo es difícil de probar, y no puede contener cláusulas que
        la ley simplemente no tiene en cuenta, aunque el inquilino las firme.
      </Perex>

      <Shrnuti>
        <li>El contrato debe ser por escrito y dejar claro quién, qué, por cuánto y por cuánto tiempo.</li>
        <li>La fianza y la penalización contractual juntas no pueden superar tres mensualidades de renta.</li>
        <li>Prohibir el empadronamiento, la renuncia a derechos del inquilino y causas de desahucio más allá de la ley no tienen efecto.</li>
        <li>El alquiler de duración determinada se prorroga automáticamente tras tres meses de silencio.</li>
        <li>El acta de entrega no es obligatoria, pero es el seguro más barato que tienes.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="povinne">Qué debe incluir el contrato</H2>
      <P>
        El arrendamiento de vivienda lo regulan los <Zakon>§ 2235 y siguientes del Código Civil</Zakon> (Ley n.º 89/2012 Col.)
        y el contrato debe ser por escrito. El mínimo imprescindible:
      </P>
      <Seznam>
        <Polozka>
          <strong>Las partes.</strong> Nombre, fecha de nacimiento y dirección de ambas partes. Si el
          arrendador es una empresa, su denominación, número de identificación (IČO) y domicilio social. Si
          hay varios copropietarios, todos ellos o quien tenga poder para actuar.
        </Polozka>
        <Polozka>
          <strong>Objeto del arrendamiento.</strong> Identificación exacta del piso: número de la unidad,
          dirección, planta, distribución, superficie útil y lo que pertenece al piso (sótano, plaza de
          aparcamiento, trastero, equipamiento).
        </Polozka>
        <Polozka>
          <strong>La renta.</strong> Una cantidad concreta o, al menos, la forma de determinarla. Indica la
          renta y los anticipos por servicios (zálohy na služby) por separado: lo necesitas para la
          liquidación y para los impuestos.
        </Polozka>
        <Polozka>
          <strong>Servicios y anticipos.</strong> Qué servicios proporcionas, cuáles son los anticipos y
          cómo se liquidarán. Lo que no está en el contrato no se lo puedes cobrar después al inquilino.
        </Polozka>
        <Polozka>
          <strong>Duración del arrendamiento.</strong> De duración determinada con una fecha concreta, o
          indefinida. Si el contrato no lo indica, el arrendamiento es indefinido.
        </Polozka>
        <Polozka>
          <strong>Vencimiento y forma de pago.</strong> Qué día, a qué cuenta y con qué símbolo variable
          (variabilní symbol). Sin símbolo variable, con varios pisos es difícil saber quién ha pagado qué.
        </Polozka>
      </Seznam>

      <H2 id="navic">Lo que la ley no exige, pero a ti te interesa</H2>
      <Tabulka
        hlavicka={['Cláusula', 'Por qué compensa']}
        radky={[
          ['Número de personas en el piso', 'Determina los anticipos de agua y basura y te da una idea de quién vive en el piso'],
          ['Lectura de los contadores en la entrega', 'Sin ella, la primera liquidación se hace a ojo'],
          ['Normas sobre animales domésticos', 'No se puede prohibir tener un animal, pero sí pactar condiciones y limpieza'],
          ['Consentimiento para el subarriendo', 'Sin él, el inquilino puede subarrendar parte del piso sin que lo sepas, si él mismo vive en el piso'],
          ['Contacto para averías', 'Ahorra daños cuando revienta la bajante un domingo por la noche'],
          ['Remisión a la hoja de registro', 'Permite cambiar los anticipos sin una adenda al contrato'],
        ]}
      />
      <P>
        La última fila es más importante de lo que parece. Sin la frase de que el importe de los
        anticipos se fija en la hoja de registro (evidenční list), cada cambio de anticipos tienes que
        hacerlo con una adenda. Lo explico en detalle
        en el artículo <OdkazClanek slug="evidencni-list">sobre la hoja de registro</OdkazClanek>.
      </P>

      <H2 id="jistota">Fianza y penalización contractual: un tope común</H2>
      <P>
        La ley permite la fianza (jistota, coloquialmente kauce), pero limita su importe. Según el <Zakon>§ 2254</Zakon>, la
        fianza <em>junto con la penalización contractual</em> puede llegar como máximo a tres
        mensualidades de renta. La posibilidad de pactar una penalización contractual volvió a la ley con
        una reforma en vigor desde el 1 de julio de 2020, precisamente con este tope común.
      </P>
      <Ramecek druh="priklad">
        <p>
          Renta de 20.000 CZK. La fianza y la penalización contractual juntas no pueden superar
          <strong> 60.000 CZK</strong>. Si pides una fianza de 50.000 CZK, para penalizaciones
          contractuales te quedan 10.000 CZK de margen.
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>Con la fianza cubres deudas de renta y de servicios y los daños que superen el desgaste normal.</Polozka>
        <Polozka>Al terminar el arrendamiento la devuelves, descontando lo que el inquilino te deba legítimamente.</Polozka>
        <Polozka>El inquilino tiene derecho por ley a intereses de la fianza desde que la entregó, aunque el contrato no diga nada.</Polozka>
      </Seznam>
      <P>
        Más sobre qué puedes descontar y cuándo tienes que devolverla, lo encontrarás
        en el artículo <OdkazClanek slug="jistota-kauce">sobre la fianza</OdkazClanek>.
      </P>

      <H2 id="nesmi">Cláusulas que no se tienen en cuenta</H2>
      <P>
        El inquilino no puede renunciar de antemano a los derechos que le da la ley. Una cláusula así no
        tiene efecto, se haya firmado o no. En la práctica, se trata sobre todo de esto:
      </P>
      <Seznam>
        <Polozka><strong>Prohibir empadronarse en el piso.</strong></Polozka>
        <Polozka><strong>Prohibir acoger en el hogar a una persona cercana.</strong> Puedes pactar un número razonable de personas, pero no prohibir a los allegados.</Polozka>
        <Polozka><strong>Renunciar al reembolso de los gastos</strong> que el inquilino haya tenido por reparaciones necesarias que tú no hiciste ni siquiera tras requerírtelo.</Polozka>
        <Polozka><strong>Causas de desahucio más allá de la ley</strong> o un plazo de preaviso más corto del que la ley permite.</Polozka>
        <Polozka><strong>Penalizaciones contractuales por encima del tope común</strong> con la fianza.</Polozka>
        <Polozka><strong>Obligar al inquilino a pagar todas las reparaciones</strong>, incluidas las que por ley corresponden al arrendador.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Una cláusula sin efecto no tumba todo el contrato: el resto sigue valiendo. El problema llega
          cuando te apoyas en esa cláusula. Típicamente, cuando rescindes el arrendamiento por una causa
          que está en el contrato, pero que la ley no reconoce.
        </p>
      </Ramecek>

      <H2 id="doba">Duración determinada, indefinida y prórroga automática</H2>
      <H3>Arrendamiento de duración determinada</H3>
      <P>
        Termina al vencer el plazo. Cuidado con la prórroga automática: si el inquilino sigue usando el
        piso al menos tres meses después del día en que debía terminar el arrendamiento y tú no le
        requieres por escrito que lo abandone, el arrendamiento se renueva por el mismo periodo, pero
        como máximo por dos años.
      </P>
      <H3>Arrendamiento indefinido</H3>
      <P>
        El inquilino puede rescindirlo sin indicar motivo con un plazo de preaviso de tres meses. Tú
        necesitas una causa legal, y la notificación de rescisión (výpověď) debe incluir la información
        sobre el derecho a presentar objeciones ante el tribunal; si no, es nula. Explico todo el
        procedimiento en el artículo <OdkazClanek slug="vypoved-z-najmu">sobre la rescisión del arrendamiento</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Un contrato de duración determinada no protege contra un mal inquilino: durante el plazo pactado
          tampoco puedes rescindirlo así como así. La única ventaja es que algún día termina solo.
        </p>
      </Ramecek>

      <H2 id="predani">Entrega del piso y contadores</H2>
      <P>
        El acta de entrega (předávací protokol) no es una obligación legal, pero es el seguro más barato
        que tienes. Anota en ella la fecha, las lecturas de todos los contadores, el número de llaves
        entregadas, el estado del equipamiento, y adjunta fotos. Sin ella, al cabo de un año es difícil
        demostrar que el arañazo de la puerta no estaba. La guía detallada está
        en el artículo <OdkazClanek slug="predavaci-protokol">sobre el acta de entrega</OdkazClanek>.
      </P>

      <H2 id="kontrola">Lista de comprobación antes de firmar</H2>
      <Seznam>
        <Polozka>¿Son correctos el nombre, la fecha de nacimiento y la dirección de ambas partes?</Polozka>
        <Polozka>¿Está el piso descrito de forma que no se pueda confundir?</Polozka>
        <Polozka>¿Está la renta separada de los anticipos por servicios?</Polozka>
        <Polozka>¿Se indica qué servicios cubren los anticipos?</Polozka>
        <Polozka>¿Está claro desde cuándo y hasta cuándo dura el arrendamiento?</Polozka>
        <Polozka>¿La fianza con la penalización contractual no supera tres mensualidades de renta?</Polozka>
        <Polozka>¿Remite el contrato a la hoja de registro y a las pequeñas reparaciones?</Polozka>
        <Polozka>¿Lleva el contrato como anexo el acta de entrega con las lecturas de los contadores?</Polozka>
        <Polozka>¿Lo han firmado todos los copropietarios y todos los inquilinos?</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          En Housio llevas los contratos vinculados a un inmueble y a un inquilino concretos: fecha de
          firma, vigencia, fianza y desglose de renta y anticipos. El panel te avisa con antelación de los
          contratos que vencen, así que un arrendamiento de duración determinada no pasa a la prórroga
          automática solo porque se te olvidó. El archivo del contrato lo subes al mismo sitio, así que no
          tienes que buscarlo en el correo.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 de diciembre de 2026" zdroje={META.zdroje} />
    </>
  )
}
