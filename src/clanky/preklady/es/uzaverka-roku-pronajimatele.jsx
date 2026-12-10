import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'uzaverka-roku-pronajimatele',
  nadpis: 'Cierre del año del casero en Chequia: qué hacer en diciembre y enero (2026/2027)',
  perex: 'Lecturas de contadores a 31 de diciembre, inflación y subida de la renta, impuesto sobre bienes inmuebles, documentación para la declaración y liquidación de servicios antes de que acabe abril. Todos los plazos del cambio de año en un solo sitio.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 7,
  sekce: [
    { id: 'terminy', nadpis: 'Plazos del primer semestre de 2027' },
    { id: 'prosinec', nadpis: 'Antes del 31 de diciembre' },
    { id: 'leden', nadpis: 'En enero' },
    { id: 'jaro', nadpis: 'De febrero a abril' },
    { id: 'plan', nadpis: 'Planifica el año 2027' },
  ],
  faq: [
    {
      otazka: '¿Hasta cuándo tengo que entregar al inquilino la liquidación de servicios de 2026?',
      odpoved: 'Como muy tarde en los cuatro meses siguientes al final del periodo de liquidación. Si el periodo de liquidación es el año natural, la fecha es el 30 de abril de 2027. El saldo a favor o pendiente se salda después en los cuatro meses siguientes a la entrega de la liquidación.',
    },
    {
      otazka: '¿Cuándo se presenta la declaración de la renta de 2026?',
      odpoved: 'En papel hasta el 1 de abril de 2027, por vía electrónica hasta el 3 de mayo de 2027 (el 1 de mayo es sábado y festivo, y el 2 de mayo, domingo) y con asesor fiscal hasta el 1 de julio de 2027. Por si acaso, comprueba la fecha en el calendario fiscal de la Administración Tributaria checa (Finanční správa).',
    },
    {
      otazka: '¿Tengo que presentar cada año la declaración del impuesto sobre bienes inmuebles?',
      odpoved: 'No, solo si algo ha cambiado, típicamente tras comprar o vender un piso. Para el año 2027 el plazo es el 1 de febrero de 2027, porque el 31 de enero cae en domingo. El impuesto vence el 31 de mayo de 2027.',
    },
    {
      otazka: '¿Cuándo puedo subir la renta según la inflación de 2026?',
      odpoved: 'Según la cláusula de inflación del contrato, en cuanto la Oficina Checa de Estadística (ČSÚ) publique en enero de 2027 la tasa media anual de inflación de 2026, y a partir de la fecha que fije la cláusula. Sin cláusula, rige el procedimiento legal: propuesta al inquilino y tope del 20 % en tres años.',
    },
  ],
  zdroje: [
    'Ley n.º 67/2013 Col., § 7 y § 8',
    '§ 136 y § 33 de la Ley n.º 280/2009 Col., Código Tributario',
    'Ley n.º 338/1992 Col., del impuesto sobre bienes inmuebles',
    '§ 2248 y § 2249 del Código Civil',
  ],
}

export default function UzaverkaRokuPronajimatele() {
  return (
    <>
      <Perex>
        El cambio de año es la época más intensa para el casero. En cuatro meses coinciden las lecturas,
        la inflación, dos impuestos y la liquidación de servicios. Nada de eso es complicado; solo hay que
        no dejar pasar los plazos. Aquí lo tienes todo en el orden en que llega.
      </Perex>

      <Shrnuti>
        <li>31 de diciembre: lecturas de contadores y resumen cerrado de ingresos y gastos de 2026.</li>
        <li>Enero: inflación de 2026, aviso de subida de la renta, declaración del impuesto sobre bienes inmuebles antes del 1 de febrero.</li>
        <li>1 de abril en papel, 3 de mayo por vía electrónica: declaración del impuesto sobre la renta de 2026.</li>
        <li>30 de abril: liquidación de servicios de 2026 entregada a los inquilinos.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="terminy">Plazos del primer semestre de 2027</H2>
      <Tabulka
        hlavicka={['Fecha', 'Qué', 'A quién afecta']}
        radky={[
          ['31 de diciembre de 2026', 'lecturas de contadores de agua y de calefacción', 'a quien liquida servicios por año natural'],
          ['mediados de enero', 'la ČSÚ publica la inflación media de 2026', 'a quien tiene cláusula de inflación'],
          ['1 de febrero de 2027', 'declaración del impuesto sobre bienes inmuebles', 'solo a quien en 2026 compró, vendió o reformó'],
          ['1 de abril de 2027', 'declaración del impuesto sobre la renta en papel', 'a los caseros por encima del umbral de declaración'],
          ['30 de abril de 2027', 'entregar la liquidación de servicios de 2026', 'a quien cobra anticipos por servicios'],
          ['3 de mayo de 2027', 'declaración del impuesto sobre la renta por vía electrónica', 'a quien presenta por buzón de datos o por el portal'],
          ['31 de mayo de 2027', 'vencimiento del impuesto sobre bienes inmuebles', 'a todos los propietarios'],
          ['1 de julio de 2027', 'declaración con asesor fiscal', 'a quien presenta a través de un asesor fiscal o abogado'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Cuando el último día de un plazo cae en fin de semana o festivo, se traslada al siguiente día
          hábil. Por eso este año es el 1 de febrero en lugar del 31 de enero y el 3 de mayo en lugar del
          1 de mayo. Por si acaso, comprueba las fechas en el calendario fiscal de la Administración
          Tributaria (Finanční správa).
        </p>
      </Ramecek>

      <H2 id="prosinec">Antes del 31 de diciembre</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Lecturas de contadores.</strong> Si liquidas los servicios por año natural, lee los
          contadores de agua y de calefacción a 31 de diciembre y hazles una foto con fecha. La foto te
          ahorra discutir cada metro cúbico. Más en la entrada <OdkazHeslo slug="odecet-meridel">lectura de contadores</OdkazHeslo>.
        </Polozka>
        <Polozka>
          <strong>Revisa los pagos de todo el año.</strong> Cada mes y cada piso: lo previsto frente a lo
          que llegó. Un impago de marzo se reclama fácil en abril; en enero del año siguiente, ya cuesta más.
        </Polozka>
        <Polozka>
          <strong>Reúne los justificantes de gastos.</strong> Facturas de reparaciones, seguro, fondo de
          reparaciones, intereses de la hipoteca. Si aplicas gastos reales, sin justificante no hay gasto.
          Qué cuenta y qué no está en el artículo sobre los <OdkazClanek slug="vydaje-z-pronajmu">gastos reales</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Reparaciones menores.</strong> El tope anual se calcula por año natural. En enero, para el
          inquilino vuelve a empezar de cero. Los límites desde 2026 están en el artículo
          sobre las <OdkazClanek slug="drobne-opravy">reparaciones menores</OdkazClanek>.
        </Polozka>
      </Seznam>

      <H2 id="leden">En enero</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Inflación y subida de la renta.</strong> Si tienes en el contrato una
          <OdkazHeslo slug="inflacni-dolozka"> cláusula de inflación</OdkazHeslo> (inflační doložka), espera a la
          tasa media anual de inflación que la ČSÚ publica a mediados de enero. Después comunica al
          inquilino por escrito el nuevo importe y la fecha desde la que rige, exactamente según la
          cláusula. Sin cláusula, rige el procedimiento legal.
          Analizo ambos casos en el artículo <OdkazClanek slug="zvyseni-najmu">sobre la subida de la renta</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Impuesto sobre bienes inmuebles.</strong> La declaración solo se presenta si hay cambios,
          por ejemplo si en 2026 compraste un piso. El plazo es el 1 de febrero de 2027. Si no ha cambiado
          nada, no presentas nada y solo pagas antes del 31 de mayo. Los municipios pueden cambiar el
          coeficiente local, así que el importe puede variar aunque no hayas presentado nada. Más en el artículo
          sobre el <OdkazClanek slug="dan-z-nemovitych-veci">impuesto sobre bienes inmuebles</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Anticipos por servicios para 2027.</strong> En enero cambian los precios de la energía.
          Si sabes que los anticipos no alcanzarán, ajústalos ya, no después de la liquidación. Cómo
          calcular y comunicar el nuevo anticipo está en el artículo sobre los <OdkazClanek slug="zalohy-na-sluzby">anticipos por servicios</OdkazClanek>.
        </Polozka>
      </Seznam>

      <H2 id="jaro">De febrero a abril</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Declaración del impuesto sobre la renta de 2026.</strong> Decide entre la deducción a
          tanto alzado del 30 % y los gastos reales, suma los ingresos piso por piso y presenta la
          declaración antes del 1 de abril, o del 3 de mayo por vía electrónica. El procedimiento está en
          el artículo sobre los <OdkazClanek slug="dane-z-pronajmu">impuestos
          del alquiler</OdkazClanek>; qué entregar a tu gestora, en el artículo
          sobre la <OdkazClanek slug="podklady-pro-ucetni">documentación para la gestoría</OdkazClanek>; y puedes calcularlo
          con la <OdkazKalkulacka slug="dan-z-pronajmu">calculadora del impuesto sobre el alquiler</OdkazKalkulacka>.
        </Polozka>
        <Polozka>
          <strong>Liquidación de servicios antes del 30 de abril.</strong> Costes reales frente a
          anticipos, repartidos según los contadores. El inquilino tiene 30 días para presentar objeciones
          y el saldo a favor o pendiente se salda en los cuatro meses siguientes a la entrega. Te ayudará la
          <OdkazKalkulacka slug="vyuctovani-sluzeb"> calculadora de la liquidación</OdkazKalkulacka>.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          La liquidación de la comunidad de propietarios (SVJ) a menudo no te llega hasta marzo o abril. No
          esperes al último día con los inquilinos. El plazo del 30 de abril rige para ti aunque el
          administrador del edificio te haya enviado los datos tarde.
        </p>
      </Ramecek>

      <H2 id="plan">Planifica el año 2027</H2>
      <Seznam>
        <Polozka>
          <strong>Revisiones:</strong> calcula cuáles vencen en 2027 y pide cita al técnico al menos con
          dos meses de antelación. El resumen está en el artículo
          sobre las <OdkazClanek slug="povinne-revize">revisiones obligatorias</OdkazClanek>.
        </Polozka>
        <Polozka><strong>Fin de los contratos de duración determinada:</strong> para cada uno, apunta cuándo decidirás si lo prorrogas. Tres meses de silencio tras el vencimiento suponen la renovación del arrendamiento.</Polozka>
        <Polozka><strong>Aniversario del seguro:</strong> el seguro del piso o de responsabilidad civil normalmente se cambia o se cancela en la fecha de renovación. Qué debe asegurar un casero está en el artículo sobre el <OdkazClanek slug="pojisteni-pronajimaneho-bytu">seguro del piso alquilado</OdkazClanek>.</Polozka>
        <Polozka><strong>Fianzas:</strong> comprueba que en cada contrato tienes anotados el importe y la fecha de recepción.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio guarda para cada piso los cargos previstos, los pagos, los gastos, las revisiones, los
          seguros y el fin de los contratos. Así, en el cambio de año no tienes que reunir nada: el resumen
          anual y la documentación para la gestoría los descargas con una sola exportación. De los contratos
          que vencen y de las rentas impagadas, Housio te avisa por correo electrónico.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 de diciembre de 2026" zdroje={META.zdroje} />
    </>
  )
}
