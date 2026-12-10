import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'clenove-domacnosti',
  nadpis: 'Quién puede vivir en un piso alquilado en Chequia: convivientes y visitas',
  perex: 'El inquilino entró a vivir solo y hoy en el piso son cinco. Qué dice la ley, cuándo puedes reservarte el consentimiento, dónde está el límite entre una visita y un miembro del hogar y qué tiene que ver todo esto con la liquidación de gastos.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'pravo', nadpis: 'El inquilino tiene derecho a acoger a quien quiera' },
    { id: 'souhlas', nadpis: 'Cuándo puedes reservarte el consentimiento' },
    { id: 'pocet', nadpis: 'Cuántas personas siguen siendo razonables' },
    { id: 'navsteva', nadpis: 'Visita, compañero de piso o subarrendatario' },
    { id: 'zalohy', nadpis: 'Por qué no es una mera formalidad: anticipos y desgaste' },
    { id: 'smlouva', nadpis: 'Qué pactar en el contrato' },
  ],
  faq: [
    {
      otazka: '¿Puede el inquilino irse a vivir con su pareja sin preguntarme?',
      odpoved: 'Sí. La ley da al inquilino derecho a acoger en su hogar a quien quiera, y en el caso de una persona cercana no puedes reservarte el consentimiento. Pero debe comunicarte sin demora injustificada que ha aumentado el número de personas en el piso; si no lo hace en dos meses, se considera que ha incumplido gravemente su obligación.',
    },
    {
      otazka: '¿Puedo prohibir en el contrato que viva alguien más en el piso?',
      odpoved: 'Prohibirlo del todo, no. Pero puedes reservarte en el contrato el consentimiento para la incorporación de un nuevo miembro del hogar; eso no se aplica a las personas cercanas ni a los casos dignos de especial consideración. El consentimiento para acoger a una persona que no sea cercana debe darse por escrito.',
    },
    {
      otazka: '¿Cuántas personas pueden vivir en el piso?',
      odpoved: 'La ley no da ninguna cifra. Tienes derecho a exigir que el número de personas sea adecuado al tamaño del piso y que todas puedan vivir en él en condiciones normales de comodidad e higiene. Cuatro adultos en un estudio no cumplen esa condición; dos adultos y dos niños en un 3+1, sí.',
    },
    {
      otazka: '¿Un compañero de piso es un subarrendatario?',
      odpoved: 'Depende de si le paga al inquilino por el alojamiento. Si paga, se trata de un subarriendo de parte del piso, que el inquilino puede hacer sin tu consentimiento si él mismo vive en el piso de forma permanente. Si no paga y solo vive allí, es un miembro del hogar. Para ti la diferencia está sobre todo en qué puedes pedir que se acredite.',
    },
    {
      otazka: '¿Tiene que avisarme el inquilino si alguien se va del piso?',
      odpoved: 'Sí, la reducción del número de miembros del hogar debe comunicarla sin demora injustificada, igual que el aumento. En la práctica se olvida con más frecuencia, y va en beneficio del inquilino, porque los anticipos de agua y basura se calculan por persona.',
    },
    {
      otazka: '¿Qué pasa si el inquilino fallece?',
      odpoved: 'El arrendamiento pasa al miembro del hogar que vivía en el piso en la fecha del fallecimiento y no tiene vivienda propia. A los parientes cercanos, automáticamente; a los demás, solo con tu consentimiento. El arrendamiento transmitido así termina como muy tarde en dos años, salvo que esa persona tuviera al menos setenta años en la fecha de la transmisión.',
    },
  ],
  zdroje: ['§ 2272 y § 2273 del Código Civil', '§ 2279 del Código Civil', '§ 22, apartado 1, del Código Civil'],
}

export default function CleneDomacnosti() {
  return (
    <>
      <Perex>
        Alquilaste el piso a una persona y al cabo de un año viven allí cinco. ¿Es un incumplimiento del
        contrato o mala suerte para ti? La respuesta es ambas cosas, según quiénes sean esas personas y
        si el inquilino te habló de ellas.
      </Perex>

      <Shrnuti>
        <li>El inquilino tiene derecho a acoger en su hogar a quien quiera, y a comunicártelo.</li>
        <li>Puedes reservarte el consentimiento, pero nunca para personas cercanas.</li>
        <li>Puedes limitar el número de personas a lo adecuado al tamaño del piso, no a tu antojo.</li>
        <li>No comunicarlo en dos meses es un incumplimiento grave de una obligación.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="pravo">El inquilino tiene derecho a acoger a quien quiera</H2>
      <P>
        El <Zakon>§ 2272</Zakon> empieza con una frase que sorprende a casi todos los caseros: «El
        arrendatario tiene derecho a acoger en su hogar a cualquier persona». No ha alquilado el piso
        solo para él, lo ha alquilado para vivir, y con quién vive es asunto suyo.
      </P>
      <P>
        Pero la ley añade una obligación: el inquilino debe comunicarte el aumento del número de
        personas que viven en el piso <strong>sin demora injustificada</strong>. Si no lo hace ni en
        los dos meses siguientes al cambio, se considera que ha incumplido gravemente su obligación, y
        eso ya es motivo de preaviso.
      </P>
      <Ramecek druh="pozor">
        <p>
          Fíjate en qué es incumplimiento y qué no. El incumplimiento no es que alguien se haya mudado.
          El incumplimiento es que nadie te lo dijo. Así que, cuando escribas un requerimiento, no le
          reproches al inquilino la presencia de su pareja: repróchale la obligación de comunicación
          incumplida.
        </p>
      </Ramecek>

      <H2 id="souhlas">Cuándo puedes reservarte el consentimiento</H2>
      <P>
        El segundo apartado del § 2272 te da una herramienta: en el contrato puedes reservarte el
        consentimiento para la incorporación de un nuevo miembro al hogar del inquilino. Pero tiene dos
        límites fijos.
      </P>
      <Seznam>
        <Polozka>
          <strong>No se aplica a una persona cercana (osoba blízká).</strong> Pareja, padre o madre,
          hermano, hijo, nieto: para ellos no puedes exigir consentimiento, aunque figure en el contrato.
          El círculo de personas cercanas lo define el <Zakon>§ 22</Zakon>: parientes en línea directa,
          hermanos, cónyuge o pareja registrada y, además, las personas que conviven de forma permanente.
        </Polozka>
        <Polozka>
          <strong>No se aplica a los casos dignos de especial consideración.</strong> La ley no los
          enumera. En la práctica se trata de situaciones como acoger a una persona dependiente o acoger
          temporalmente a alguien en apuros.
        </Polozka>
      </Seznam>
      <P>
        Para cualquier otra persona (un compañero de clase, un amigo, un compañero de trabajo) sí puedes
        exigir consentimiento. Y debe darse <strong>por escrito</strong>. Un consentimiento por teléfono
        o tácito no tiene valor jurídico para una persona que no sea cercana.
      </P>

      <H2 id="pocet">Cuántas personas siguen siendo razonables</H2>
      <P>
        El tercer apartado es el que genera disputas. Tienes derecho a exigir que en el piso viva solo
        un número de personas <strong>adecuado al tamaño del piso</strong> y que no impida que todas
        puedan vivir en condiciones normales de comodidad e higiene.
      </P>
      <P>
        En la ley no hay ninguna cifra, ni la habrá: se valora caso por caso. Lo que se desprende en la
        práctica de la redacción:
      </P>
      <Tabulka
        hlavicka={['Situación', 'Cómo acabará probablemente']}
        radky={[
          ['2 adultos + 2 niños en un 3+1', 'sin problema'],
          ['4 adultos sin parentesco en un 2+1', 'discutible, depende de la superficie y la distribución'],
          ['3 adultos en un estudio', 'probablemente inadecuado'],
          ['En el contrato «como máximo 1 persona» en un 3+1', 'nulo: la limitación no es adecuada al tamaño del piso'],
        ]}
      />
      <P>
        La última fila es importante. Un pacto que limita el número de personas muy por debajo de la
        capacidad del piso no lo reconocerá un juzgado, porque elude el derecho del inquilino a acoger
        en su hogar a quien quiera.
      </P>

      <H2 id="navsteva">Visita, compañero de piso o subarrendatario</H2>
      <P>
        Tres situaciones distintas, tres reglas distintas. Si las confundes, escribirás un requerimiento
        equivocado.
      </P>
      <Tabulka
        hlavicka={['', 'Visita', 'Miembro del hogar', 'Subarrendatario']}
        radky={[
          ['Cuánto tiempo', 'de días a semanas', 'de forma permanente', 'de forma permanente'],
          ['Paga por el alojamiento', 'no', 'no', 'sí, al inquilino'],
          ['Tu consentimiento', 'nunca', 'puedes reservártelo (no para personas cercanas)', 'para parte del piso no; para el piso entero sí'],
          ['Comunicar el número de personas', 'no', 'sí', 'sí'],
        ]}
      />
      <P>
        El límite entre una visita larga y un miembro del hogar no está en la ley y en la práctica se
        valora según si esa persona <strong>vive</strong> allí: tiene allí sus cosas, recibe correo,
        duerme allí habitualmente. Los detalles del subarriendo los analiza un
        <OdkazClanek slug="podnajem"> artículo aparte sobre el subarriendo</OdkazClanek>.
      </P>

      <H2 id="zalohy">Por qué no es una mera formalidad: anticipos y desgaste</H2>
      <P>
        La obligación de comunicar no es burocracia por la burocracia. De ella depende dinero.
      </P>
      <Seznam>
        <Polozka>
          <strong>El agua, el alcantarillado y la basura se reparten por persona.</strong> Si en el
          piso se duplica discretamente el número de personas, los anticipos fijados para una dejan de
          bastar, y a final de año queda un saldo pendiente que se cobra peor que un anticipo más alto.
          El procedimiento lo analiza el <OdkazClanek slug="vyuctovani-sluzeb">artículo sobre la liquidación de servicios</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>El desgaste crece más rápido que de forma lineal.</strong> Lo que con dos personas es
          <OdkazHeslo slug="bezne-opotrebeni"> desgaste normal</OdkazHeslo>, con cinco suele ser ya un
          daño que se puede descontar de la fianza.
        </Polozka>
        <Polozka>
          <strong>En caso de avería necesitas saber con quién tratar.</strong> Y para la revisión del gas
          necesitas entrar en el piso: con alguien que nunca ha oído hablar de ti cuesta más ponerse de acuerdo.
        </Polozka>
      </Seznam>

      <H2 id="smlouva">Qué pactar en el contrato</H2>
      <P>
        Solo tiene sentido una cosa: reservarte el consentimiento donde la ley lo permita, fijar un
        número de personas adecuado y recordar la obligación de comunicar. Más no vas a sacar.
      </P>
      <Ramecek druh="vzor">
        <p>
          «El piso está destinado a la vivienda de un máximo de tres personas. El arrendatario está
          obligado a comunicar por escrito al arrendador, sin demora injustificada, cualquier cambio en
          el número de personas que viven en el piso, incluida su reducción. Para la incorporación de un
          nuevo miembro al hogar del arrendatario que no sea persona cercana al arrendatario se requiere
          el consentimiento previo por escrito del arrendador.»
        </p>
      </Ramecek>
      <Ramecek druh="priklad">
        <p>
          El inquilino vive solo en un 2+kk. En mayo se muda con él su novia y en julio, la hermana de
          ella. De la novia te escribió el inquilino al día siguiente: no hay nada que resolver, es una
          persona cercana y se comunicó a tiempo. De la hermana no dijo nada. En agosto te enteras durante
          una revisión. La hermana no es persona cercana al inquilino, así que, si te reservaste el
          consentimiento en el contrato, no debería haberse incorporado, y además la comunicación no llegó
          nunca. El requerimiento apunta a ambas cosas.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          En Housio llevas en cada piso a los distintos inquilinos y el número de personas. Cuando el
          número cambia, tienes constancia de desde cuándo viven cuántas personas en el piso, y ese es
          justo el dato que necesitas acreditar en la liquidación del agua y en una disputa sobre los anticipos.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 de octubre de 2026" zdroje={META.zdroje} />
    </>
  )
}
