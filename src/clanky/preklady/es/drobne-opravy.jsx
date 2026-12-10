import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'drobne-opravy',
  nadpis: 'Pequeñas reparaciones en el alquiler en Chequia desde 2026: límites y quién paga',
  perex: 'Desde enero de 2026 el inquilino paga las pequeñas reparaciones de hasta 1.500 CZK y, al año, como máximo 150 CZK por metro cuadrado del piso. Qué cuenta como pequeña reparación, cómo controlar el tope anual y cuándo pagas ya tú.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'zmena', nadpis: 'Qué cambió el 1 de enero de 2026' },
    { id: 'udrzba', nadpis: 'Mantenimiento ordinario: siempre el inquilino' },
    { id: 'vycet', nadpis: 'Pequeñas reparaciones según la lista' },
    { id: 'castka', nadpis: 'Pequeñas reparaciones según el importe' },
    { id: 'strop', nadpis: 'El tope anual y cómo calcularlo' },
    { id: 'smlouva', nadpis: 'Qué hacer con esto en el contrato' },
    { id: 'pronajimatel', nadpis: 'Lo que sigue corriendo de tu cuenta' },
  ],
  faq: [
    {
      otazka: '¿Cuál es el límite de una pequeña reparación desde 2026?',
      odpoved: 'Una reparación que el reglamento no enumera expresamente es pequeña cuando su coste no supera 1.500 CZK. Hasta 2025 eran 1.000 CZK. Las reparaciones relacionadas de una misma cosa que se suceden en el tiempo se suman.',
    },
    {
      otazka: '¿Cuál es el límite anual de pequeñas reparaciones por piso?',
      odpoved: 'Como máximo 150 CZK por metro cuadrado de superficie útil por año natural; antes eran 100 CZK. En un piso de 60 m² son 9.000 CZK al año. Lo que supera el tope ya no es una pequeña reparación y lo paga el casero.',
    },
    {
      otazka: '¿Paga el inquilino también el desplazamiento del técnico?',
      odpoved: 'Sí. Los gastos de desplazamiento no cuentan para el límite y el inquilino los paga aparte. Desde 2026 el reglamento lo dice expresamente también para el tope anual.',
    },
    {
      otazka: '¿Se aplican los nuevos límites también a los contratos firmados antes de 2026?',
      odpoved: 'Si el contrato remite al reglamento del Gobierno, los nuevos límites se aplican automáticamente. Si en él figura un importe fijo, por ejemplo «pequeñas reparaciones hasta 1.000 CZK», es discutible si sigue valiendo ese. La reforma no tiene disposiciones transitorias, así que conviene aclararlo con una adenda.',
    },
    {
      otazka: '¿Quién paga la reparación de un radiador o de las tuberías de la calefacción?',
      odpoved: 'El casero. El reglamento excluye expresamente de las pequeñas reparaciones las de radiadores y tuberías de la calefacción central, así que el inquilino no las paga, sea cual sea el importe.',
    },
  ],
  zdroje: [
    '§ 2257 del Código Civil',
    'Reglamento del Gobierno n.º 308/2015 Col., en la redacción del Reglamento n.º 493/2025 Col. (vigente desde el 1 de enero de 2026)',
  ],
}

export default function DrobneOpravy() {
  return (
    <>
      <Perex>
        Gotea el grifo, no funciona un enchufe, se ha roto una manilla. ¿Quién lo paga? En el alquiler
        de un piso no se decide charlando con un café, sino según un reglamento del Gobierno, que el
        1 de enero de 2026 cambió por primera vez en diez años. Los límites han subido a la mitad más,
        y quien tenga en el contrato los importes antiguos debería prestar atención.
      </Perex>

      <Shrnuti>
        <li>Desde 2026, es pequeña reparación (drobná oprava) toda reparación de hasta 1.500 CZK, además de las reparaciones enumeradas sea cual sea su precio.</li>
        <li>Al año, el inquilino paga pequeñas reparaciones como máximo hasta 150 CZK por m² del piso. Lo que pase de ahí lo pagas tú.</li>
        <li>El desplazamiento del técnico lo paga el inquilino aparte y no cuenta para el límite.</li>
        <li>En el contrato, remite al reglamento en su versión vigente, no a un importe fijo.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="zmena">Qué cambió el 1 de enero de 2026</H2>
      <Tabulka
        hlavicka={['', 'Hasta finales de 2025', 'Desde el 1 de enero de 2026']}
        radky={[
          ['Límite de una reparación', '1.000 CZK', '1.500 CZK'],
          ['Tope anual por piso', '100 CZK/m²', '150 CZK/m²'],
          ['Piso de 50 m²: tope anual', '5.000 CZK', '7.500 CZK'],
          ['Desplazamiento del técnico', 'inquilino, fuera del límite', 'inquilino, fuera del límite (ahora expresamente también para el tope)'],
        ]}
      />
      <P>
        La reforma tiene el número 493/2025 Col. y modifica el reglamento original n.º 308/2015 Col. La
        lista de pequeñas reparaciones sigue igual. Solo cambiaron los importes y algunas formulaciones.
        La reforma no tiene disposiciones transitorias, así que los nuevos límites se aplican desde enero
        a todas las reparaciones.
      </P>

      <H2 id="udrzba">Mantenimiento ordinario: siempre el inquilino</H2>
      <P>
        Antes de llegar a las reparaciones, recuerda que el mantenimiento ordinario (běžná údržba) lo
        paga siempre el inquilino y sin límite. Incluye pintar, reparar el enlucido, empapelar, limpiar
        suelos y azulejos, desatascar desagües hasta las bajantes, revisar el detector de humo incluido
        el cambio de pila, o la limpieza periódica de la cocina, la campana extractora o la caldera.
      </P>
      <Ramecek druh="priklad">
        <p>
          El inquilino se muda tras cuatro años y las paredes están sucias. Pintar es mantenimiento
          ordinario, pero la pintura deslucida después de años es también <OdkazHeslo slug="bezne-opotrebeni">desgaste
          normal</OdkazHeslo>, que no puedes descontar de la fianza. Solo se pueden descontar los daños
          que van más allá del uso normal: agujeros de decenas de tacos, garabatos, moho por no ventilar.
        </p>
      </Ramecek>

      <H2 id="vycet">Pequeñas reparaciones según la lista</H2>
      <P>
        Estas reparaciones las paga el inquilino <strong>sin importar cuánto cuesten</strong>. Eso sí,
        deben caber en el tope anual. La lista está en el § 4 del reglamento; en resumen:
      </P>
      <Seznam>
        <Polozka><strong>Suelos:</strong> reparación de las capas superiores y de los revestimientos, cambio de umbrales y rodapiés.</Polozka>
        <Polozka><strong>Puertas y ventanas:</strong> sus piezas, herrajes, manillas, cerraduras incluida la apertura electrónica, persianas y estores dentro del piso.</Polozka>
        <Polozka><strong>Electricidad:</strong> interruptores, enchufes, diferenciales, timbres, porteros automáticos, tomas de datos y de TV, bombillas y fuentes de luz.</Polozka>
        <Polozka><strong>Agua y gas:</strong> llaves de paso y grifería (salvo la llave general del piso), sifones, separadores de grasa.</Polozka>
        <Polozka><strong>Contadores:</strong> reparación y verificación de contadores de agua y de calor del piso, detectores de humo y termostatos.</Polozka>
        <Polozka><strong>Cocina y baño:</strong> grifos, duchas, calentadores de agua, lavabos, bañeras, fregaderos, cisternas, cocinas, hornos, campanas, muebles de cocina y armarios empotrados.</Polozka>
        <Polozka><strong>Calefacción en el piso:</strong> estufas, calderas individuales, conductos de humo, valvulería de regulación y termostatos de la calefacción individual.</Polozka>
        <Polozka><strong>Pequeños componentes</strong> de todo lo de los dos últimos puntos.</Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          <strong>Los radiadores y las tuberías de la calefacción central no son pequeñas
          reparaciones</strong>, aunque cuesten unos cientos de coronas. Los paga siempre el casero o,
          en su caso, la comunidad de propietarios (SVJ).
        </p>
      </Ramecek>

      <H2 id="castka">Pequeñas reparaciones según el importe</H2>
      <P>
        Todo lo que no está en la lista es pequeña reparación si su coste no supera 1.500 CZK. Ojo con
        dos reglas:
      </P>
      <Seznam>
        <Polozka>
          <strong>Las reparaciones relacionadas se suman.</strong> Si una misma cosa se repara varias
          veces seguidas y las reparaciones están relacionadas, cuenta la suma. Así que no se puede
          dividir una reparación de 2.400 CZK en dos facturas de 1.200 CZK.
        </Polozka>
        <Polozka>
          <strong>El desplazamiento no cuenta.</strong> Una reparación de 1.400 CZK más 500 CZK por la
          visita sigue siendo pequeña reparación. La visita la paga el inquilino aparte.
        </Polozka>
      </Seznam>
      <H3>Ejemplo</H3>
      <Ramecek druh="priklad">
        <p>
          El lavavajillas de un piso de 55 m² deja de bombear. El lavavajillas no está en la lista del
          § 4, así que decide el importe. Cambiar la bomba cuesta 1.300 CZK y la visita 450 CZK. Es una
          pequeña reparación y el inquilino paga 1.750 CZK. Si la reparación costara 1.900 CZK, la pagas
          entera tú. No se divide en 1.500 CZK para el inquilino y el resto para ti.
        </p>
      </Ramecek>

      <H2 id="strop">El tope anual y cómo calcularlo</H2>
      <P>
        La suma de todas las pequeñas reparaciones de un año natural no puede superar 150 CZK por metro
        cuadrado de superficie útil. Lo que supera el tope ya no es pequeña reparación y lo paga el casero.
      </P>
      <Zakon>
        En la superficie útil cuentan el piso y los espacios que usa solo el inquilino, por ejemplo el
        trastero. Los trasteros que no son una habitación, así como los balcones, logias y terrazas,
        cuentan solo por la mitad.
      </Zakon>
      <Tabulka
        hlavicka={['Piso', 'Superficie computable', 'Tope anual 2026']}
        radky={[
          ['Estudio (1+kk), 30 m²', '30 m²', '4.500 CZK'],
          ['2+1, 55 m² + balcón de 6 m²', '58 m²', '8.700 CZK'],
          ['3+1, 75 m² + trastero de 4 m² (no es habitación)', '77 m²', '11.550 CZK'],
        ]}
      />
      <P>
        En la práctica, el tope rara vez se supera. Pero cuando el inquilino avisa de la tercera
        reparación del año, conviene tener a mano cuánto ha pagado ya este año. Si no, acabarás en una
        disputa en la que ninguno de los dos tiene cifras.
      </P>

      <H2 id="smlouva">Qué hacer con esto en el contrato</H2>
      <Seznam>
        <Polozka>
          <strong>Remite al reglamento «en su versión vigente».</strong> Así los límites se actualizan
          solos con cada reforma y no tienes que cambiar el contrato.
        </Polozka>
        <Polozka>
          <strong>Un importe fijo en un contrato antiguo es un riesgo.</strong> Si tienes escrito
          «pequeñas reparaciones hasta 1.000 CZK», es discutible si no sigue valiendo ese. La reforma no
          lo resuelve. Lo más seguro es una
          <OdkazClanek slug="dodatek-ke-smlouve"> adenda</OdkazClanek> que remita al reglamento.
        </Polozka>
        <Polozka>
          <strong>No puedes trasladar al inquilino más de lo que permite la ley.</strong> Un pacto de
          que el inquilino paga todas las reparaciones de hasta 5.000 CZK le perjudica y no se aplica.
        </Polozka>
        <Polozka>
          <strong>Pacta cómo se avisan las averías.</strong> El inquilino está obligado a comunicar un
          defecto sin demora injustificada. El contrato puede decir dónde y cómo, por ejemplo por correo
          con una foto.
        </Polozka>
      </Seznam>
      <P>
        La lista completa de lo que debe incluir el contrato está en el artículo sobre
        el <OdkazClanek slug="najemni-smlouva">contrato de arrendamiento</OdkazClanek>.
      </P>

      <H2 id="pronajimatel">Lo que sigue corriendo de tu cuenta</H2>
      <Seznam>
        <Polozka>las reparaciones de más de 1.500 CZK que no están en la lista,</Polozka>
        <Polozka>todo lo que supera el tope anual,</Polozka>
        <Polozka>los radiadores y las tuberías de la calefacción central,</Polozka>
        <Polozka>la sustitución de cosas al final de su vida útil, por ejemplo un termo o una nevera viejos,</Polozka>
        <Polozka>
          las <OdkazClanek slug="povinne-revize">revisiones obligatorias</OdkazClanek> del gas, la
          electricidad y los conductos de humos.
        </Polozka>
      </Seznam>
      <P>
        Las reparaciones que pagas tú son en el alquiler un gasto fiscalmente deducible, si aplicas
        gastos reales. Así que guarda las facturas. Más en el artículo sobre
        los <OdkazClanek slug="dane-z-pronajmu">impuestos del alquiler</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          En Housio anotas en cada piso los gastos, incluidas las reparaciones con su factura. A final de
          año ves qué corrió de tu cuenta y qué de la del inquilino, y los datos para la declaración salen
          en una sola exportación.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 de diciembre de 2026" zdroje={META.zdroje} />
    </>
  )
}
