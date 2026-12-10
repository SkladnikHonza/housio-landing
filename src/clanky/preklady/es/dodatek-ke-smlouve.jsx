import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'dodatek-ke-smlouve',
  nadpis: 'Adenda al contrato de alquiler en Chequia: cuándo la necesitas y qué incluir',
  perex: 'Qué se puede cambiar con una simple notificación, qué solo con una adenda y qué no se puede cambiar ni con la firma de ambas partes. Con modelo y con la lista de cambios en los que más se olvida la adenda.',
  tema: 'smlouva',
  datum: '2026-10-05',
  minut: 7,
  sekce: [
    { id: 'kdy', nadpis: 'Cuándo necesitas una adenda y cuándo no' },
    { id: 'co-patri', nadpis: 'Qué debe incluir la adenda' },
    { id: 'vzor', nadpis: 'Cómo es una adenda' },
    { id: 'nejde', nadpis: 'Lo que no cambias con una adenda ni aunque se firme' },
    { id: 'chyby', nadpis: 'Los errores más frecuentes' },
  ],
  faq: [
    {
      otazka: '¿La adenda tiene que ser por escrito?',
      odpoved: 'Sí. El contrato de arrendamiento de un piso debe constar por escrito, y su modificación debe tener la misma forma. Un acuerdo verbal sobre una renta más alta es muy difícil de probar ante un tribunal.',
    },
    {
      otazka: '¿Necesito una adenda para cambiar los anticipos por servicios?',
      odpoved: 'Si el contrato remite a la hoja de registro y permite cambiar los anticipos mediante notificación por escrito, no necesitas adenda. Sin esa cláusula, sí.',
    },
    {
      otazka: '¿Cómo prorrogar un arrendamiento de duración determinada?',
      odpoved: 'Con una adenda con la nueva fecha de fin, firmada antes de que venza el plazo original. Si el plazo vence y el inquilino sigue viviendo en el piso tres meses sin que le hayas requerido el desalojo, el arrendamiento se renueva solo, por el mismo periodo y como máximo por dos años.',
    },
    {
      otazka: '¿Puedo subir la renta con una adenda?',
      odpoved: 'Por acuerdo de ambas partes sí, y es la vía más rápida. Si el inquilino no está de acuerdo, no hay adenda y queda el procedimiento legal: propuesta, plazo de dos meses y un tope del veinte por ciento en tres años.',
    },
    {
      otazka: '¿Cuántas adendas puede tener un contrato?',
      odpoved: 'Las que hagan falta, pero a partir de la tercera conviene plantearse un contrato nuevo. Las adendas numeradas que se sobrescriben unas a otras son una fuente habitual de disputas sobre qué es lo que rige en realidad.',
    },
  ],
  zdroje: ['§ 2235 y ss. del Código Civil', '§ 564 del Código Civil'],
}

export default function DodatekKeSmlouve() {
  return (
    <>
      <Perex>
        La adenda (dodatek) es la forma más sencilla de cambiar un contrato firmado y, a la vez, lo que
        más se olvida. La mitad de las disputas entre casero e inquilino se deben a que las partes
        acordaron algo de palabra y al cabo de un año cada una lo recuerda de otra manera.
      </Perex>

      <Shrnuti>
        <li>La adenda debe constar por escrito y estar firmada por ambas partes.</li>
        <li>Los anticipos por servicios se pueden cambiar sin adenda si el contrato lo prevé con una hoja de registro.</li>
        <li>Con una adenda solo subes la renta de mutuo acuerdo; sin consentimiento rige el procedimiento legal.</li>
        <li>A partir de la tercera adenda es más limpio redactar un contrato nuevo.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdy">Cuándo necesitas una adenda y cuándo no</H2>
      <Tabulka
        hlavicka={['Cambio', '¿Basta una notificación?', '¿Hace falta adenda?']}
        radky={[
          ['Importe de los anticipos por servicios', 'sí, si el contrato lo prevé', 'si no, sí'],
          ['Importe de la renta por acuerdo', 'no', 'sí'],
          ['Prórroga de la duración determinada', 'no', 'sí'],
          ['Cambio del número de personas en el piso', 'lo notifica el inquilino', 'no'],
          ['Cambio de la cuenta bancaria del arrendador', 'sí, notificación por escrito', 'no'],
          ['Incorporación de otro inquilino', 'no', 'sí'],
          ['Cambio del importe de la fianza', 'no', 'sí'],
        ]}
      />
      <P>
        La primera fila es la que más trabajo ahorra. Si el contrato incluye una cláusula según la cual
        el importe de los anticipos se fija en la
        <OdkazHeslo slug="evidencni-list"> hoja de registro</OdkazHeslo> y el arrendador puede
        cambiarlo mediante notificación por escrito y motivada, no tienes que ir a buscar una firma tras cada liquidación.
      </P>

      <H2 id="co-patri">Qué debe incluir la adenda</H2>
      <Seznam>
        <Polozka><strong>Identificación del contrato original</strong>: fecha de firma y partes, para que quede claro qué se modifica.</Polozka>
        <Polozka><strong>Número de orden de la adenda.</strong></Polozka>
        <Polozka><strong>El artículo exacto que se modifica</strong> y su nueva redacción completa, no solo «cambia el importe».</Polozka>
        <Polozka><strong>Fecha de efecto</strong> del cambio.</Polozka>
        <Polozka><strong>Una frase que diga que el resto de cláusulas no cambia.</strong></Polozka>
        <Polozka><strong>Firmas de ambas partes</strong> y fecha de la firma.</Polozka>
      </Seznam>

      <H2 id="vzor">Cómo es una adenda</H2>
      <Ramecek druh="vzor">
        <p><strong>Adenda n.º 1 al contrato de arrendamiento de 14 de marzo de 2025</strong></p>
        <p>
          Partes: [arrendador] y [inquilino], que el 14 de marzo de 2025 celebraron un contrato de
          arrendamiento del piso n.º 4, Opavská 3, Krnov. Acuerdan la siguiente modificación:
        </p>
        <p>
          El artículo III, apartado 1, del contrato queda redactado así: «La renta asciende a 21.500 CZK
          mensuales y se abonará siempre antes del día 15 del mes natural correspondiente en la cuenta
          del arrendador n.º 123456789/0800.»
        </p>
        <p>
          Esta modificación entra en vigor el 1 de enero de 2027. Las demás cláusulas del contrato no
          cambian. La adenda se extiende en dos ejemplares idénticos, uno para cada parte.
        </p>
      </Ramecek>

      <H2 id="nejde">Lo que no cambias con una adenda ni aunque se firme</H2>
      <P>
        La adenda sigue siendo un contrato, así que no puede saltarse lo que la ley prohíbe en el
        arrendamiento de vivienda:
      </P>
      <Seznam>
        <Polozka>Acortar el <OdkazHeslo slug="vypovedni-doba">plazo de preaviso</OdkazHeslo> legal o añadir causas de resolución más allá de las legales.</Polozka>
        <Polozka>Subir la <OdkazHeslo slug="jistota">fianza</OdkazHeslo>, junto con la penalización contractual, por encima de tres mensualidades de renta.</Polozka>
        <Polozka>Excluir el derecho del inquilino a los intereses de la fianza.</Polozka>
        <Polozka>Prohibir el empadronamiento permanente o que acoja en el hogar a una persona cercana.</Polozka>
      </Seznam>
      <P>
        Estas cláusulas se tienen por no puestas aunque el inquilino las firme. Pero el resto de la
        adenda no cae por ello: sigue siendo válido.
      </P>

      <H2 id="chyby">Los errores más frecuentes</H2>
      <Seznam cislovany>
        <Polozka><strong>Acuerdo verbal.</strong> «Lo hablamos por teléfono» es dificilísimo de probar al cabo de un año.</Polozka>
        <Polozka><strong>Adenda sin fecha de efecto.</strong> Luego las partes discuten desde cuándo rige el nuevo importe.</Polozka>
        <Polozka><strong>Cambio descrito solo por la diferencia.</strong> En lugar de «la renta sube 1500 CZK», escribe la nueva redacción completa del artículo.</Polozka>
        <Polozka><strong>Prórroga firmada después de vencer el plazo.</strong> Si el inquilino siguió viviendo allí entretanto y tú no le requeriste que desalojara, el arrendamiento pudo renovarse solo a los tres meses (por el mismo plazo, como máximo por dos años) y la adenda regula entonces algo distinto de lo que crees.</Polozka>
        <Polozka><strong>Adenda que modifica un artículo ya cambiado por otra adenda.</strong> Remite siempre a la redacción vigente.</Polozka>
      </Seznam>
      <P>
        Si quieres subir la renta sin el consentimiento del inquilino, no hay adenda y hay que seguir la
        vía legal; la explico en el artículo <OdkazClanek slug="zvyseni-najmu">Cómo subir la renta</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          En Housio llevas el contrato en el inmueble concreto, con su vigencia y el desglose de pagos.
          Cuando una adenda cambia la renta a partir de una fecha, registras el nuevo importe y los pagos
          mensuales se recalculan según él; los meses anteriores se quedan con el importe original, así
          que tus registros reflejan lo que realmente rigió.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5 de octubre de 2026" zdroje={META.zdroje} />
    </>
  )
}
