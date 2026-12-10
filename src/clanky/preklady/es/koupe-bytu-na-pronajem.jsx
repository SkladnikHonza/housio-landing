import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'koupe-bytu-na-pronajem',
  nadpis: 'Comprar un piso para alquilar en Chequia: qué mirar antes que el precio',
  perex: 'Un piso que es buena compra no tiene por qué alquilarse bien. En qué se diferencia una compra de inversión de una compra para ti, qué averiguar en la comunidad de propietarios (SVJ), qué gastos accesorios calcular y dónde se pierde dinero con más frecuencia.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 10,
  sekce: [
    { id: 'jinak', nadpis: 'Para el inquilino, no para ti' },
    { id: 'naklady', nadpis: 'Lo que cuesta de verdad la compra' },
    { id: 'svj', nadpis: 'Qué averiguar sobre el edificio y la comunidad de propietarios' },
    { id: 'pravni', nadpis: 'Revisión jurídica antes de firmar' },
    { id: 'stav', nadpis: 'Estado técnico y qué compensa' },
    { id: 'vypocet', nadpis: 'Haz las cuentas antes de firmar' },
  ],
  faq: [
    {
      otazka: '¿Qué piso se alquila mejor?',
      odpoved: 'Los pisos pequeños con buen acceso al transporte y al trabajo suelen tener la mayor rentabilidad por corona invertida y el menor tiempo de búsqueda de inquilino. Los pisos grandes se alquilan peor y tardan más, porque hay menos familias que puedan permitírselos; a cambio, los inquilinos se quedan mucho tiempo.',
    },
    {
      otazka: '¿Cuánto calcular para los gastos accesorios de la compra?',
      odpoved: 'El impuesto sobre la adquisición ya no lo pagas, pero el resto sigue: la tasa administrativa por la inscripción en el catastro, la tasación para el banco, los servicios jurídicos y el depósito en custodia, la posible comisión y, sobre todo, dejar el piso en condiciones de alquilarse. En un piso antiguo suelen ser de decenas a cientos de miles.',
    },
    {
      otazka: '¿Qué es lo más importante que averiguar sobre la comunidad de propietarios?',
      odpoved: 'El estado del fondo de reparaciones, las grandes inversiones previstas y las deudas de los demás propietarios. Un cambio de ascensor o un aislamiento térmico en preparación significan o una aportación puntual o una subida de la cuota mensual, y eso sale de tu rentabilidad, no del inquilino.',
    },
    {
      otazka: '¿Compensa reformar el piso antes de alquilarlo?',
      odpoved: 'Depende de si con ello sube la renta o se acorta el tiempo de búsqueda de inquilino. Pintar y arreglar lo que no funciona compensa casi siempre. Una cocina de lujo en un piso de bloque prefabricado no suele recuperarse con la renta: el inquilino no pagará más por ella.',
    },
    {
      otazka: '¿Debo comprar el piso en la ciudad donde vivo?',
      odpoved: 'Si quieres gestionar el piso tú mismo, es una gran ventaja: las visitas, las averías y las entregas son cuestión de veinte minutos, no de un día. Con un piso en la otra punta del país, cuenta con viajar o con una empresa administradora, e inclúyela en los gastos.',
    },
  ],
  zdroje: [
    '§ 1166 y siguientes del Código Civil (propiedad horizontal)',
    'Ley n.º 256/2013 Col., del Catastro Inmobiliario',
    'Ley n.º 634/2004 Col., de Tasas Administrativas',
  ],
}

export default function KoupeBytuNaPronajem() {
  return (
    <>
      <Perex>
        En un piso para ti, lo que decide es si te va a gustar vivir en él. En un piso para alquilar,
        lo que decide es si le gustará a alguien a quien todavía no conoces, y si después de todos los
        gastos te quedará algo.
      </Perex>

      <Shrnuti>
        <li>Decide la demanda de alquiler, no tu gusto.</li>
        <li>Los gastos accesorios de la compra pueden restar medio punto a la rentabilidad.</li>
        <li>Averigua el fondo de reparaciones y las inversiones previstas de la comunidad antes de firmar.</li>
        <li>Calcula la rentabilidad neta, no la bruta, y hazlo antes del contrato de reserva.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="jinak">Para el inquilino, no para ti</H2>
      <P>
        El error más habitual en la primera compra de inversión es comprar un piso en el que te gustaría
        vivir. Pero el inquilino tiene otras prioridades, y sobre todo menos, porque no va a vivir en el
        piso veinte años.
      </P>
      <Tabulka
        hlavicka={['Lo que mira quien compra para sí', 'Lo que mira el inquilino']}
        radky={[
          ['Orientación de las ventanas, vistas', 'el precio y el trayecto al trabajo'],
          ['Vecinos y tranquilidad para años', 'si el piso está libre ya'],
          ['Su propio gusto en la cocina', 'si la cocina funciona'],
          ['Potencial de revalorización', 'nada, no le interesa'],
          ['El balcón como plus', 'el aparcamiento como plus'],
        ]}
      />
      <Seznam>
        <Polozka>
          <strong>La accesibilidad es lo que más decide.</strong> Una parada a menos de diez minutos a pie
          acorta la búsqueda de inquilino más que un baño nuevo.
        </Polozka>
        <Polozka>
          <strong>Los pisos pequeños se alquilan más rápido.</strong> Hay muchas más personas buscando un
          2+kk (dos habitaciones con cocina americana) que un 4+1. Pero en un piso pequeño los inquilinos
          cambian más a menudo, y cada cambio es un mes vacío.
        </Polozka>
        <Polozka>
          <strong>Fíjate en quién vive en la zona.</strong> Un barrio de estudiantes, familias, jubilados:
          de ahí se deduce cuánto durarán los alquileres y cada cuánto tendrás que buscar.
        </Polozka>
      </Seznam>

      <H2 id="naklady">Lo que cuesta de verdad la compra</H2>
      <P>
        El precio de compra no es lo que cuesta la compra. La buena noticia es que
        <strong> el impuesto sobre la adquisición de bienes inmuebles ya no existe</strong>: se derogó y el
        comprador no paga nada por él. Pero el resto sigue.
      </P>
      <Tabulka
        hlavicka={['Partida', 'Quién paga', 'Nota']}
        radky={[
          ['Tasa administrativa por la inscripción en el catastro', 'normalmente el comprador', 'según la tarifa de tasas administrativas'],
          ['Servicios jurídicos y depósito en custodia', 'suele repartirse', 'custodia de abogado, notarial o bancaria'],
          ['Tasación del inmueble para el banco', 'el comprador', 'con hipoteca, siempre'],
          ['Comisión de la inmobiliaria', 'según el contrato', 'comprueba quién la paga antes de firmar la reserva'],
          ['Dejarlo en condiciones de alquilarse', 'el comprador', 'la partida más subestimada'],
          ['Equipamiento', 'el comprador', 'lavadora, nevera, camas en un piso amueblado'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Las dos últimas partidas son las que deciden. Un piso «listo para entrar a vivir» siempre lo está
          según el anuncio, y tras la entrega descubres que hay que pintar, cambiar grifos y comprar
          electrodomésticos. En un piso antiguo, cuenta más bien con cientos de miles que con decenas.
        </p>
      </Ramecek>

      <H2 id="svj">Qué averiguar sobre el edificio y la comunidad de propietarios</H2>
      <P>
        Con una vivienda en un edificio no compras solo el piso, sino también una cuota de los elementos
        comunes, y con ella una parte de lo que le espera al edificio. Esta es la parte que la gente
        despacha rápido al comprar para sí y que en una inversión le pasa factura.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Estado del fondo de reparaciones.</strong> Cuánto hay y cuánto se recauda al año. Un fondo
          vacío en un edificio de los años sesenta significa que alguien tendrá que pagar, y ese alguien serás tú.
        </Polozka>
        <Polozka>
          <strong>Inversiones previstas.</strong> Las actas de las juntas de los últimos dos o tres años.
          Cambio de ascensor, tejado, aislamiento térmico, instalaciones. Una subida de la aportación al
          <OdkazHeslo slug="fond-oprav"> fondo de reparaciones</OdkazHeslo> (fond oprav) sale de tu
          rentabilidad; no se la puedes repercutir al inquilino.
        </Polozka>
        <Polozka>
          <strong>Deudas de los propietarios.</strong> Un edificio donde un tercio de los propietarios no
          paga no tiene para reparaciones, y el resto lo completa. Pregunta directamente a la junta directiva.
        </Polozka>
        <Polozka>
          <strong>Préstamo de la comunidad.</strong> Muchos edificios tienen un préstamo para la rehabilitación.
          La cuota forma parte del pago mensual y seguirá corriendo durante años.
        </Polozka>
        <Polozka>
          <strong>Normas sobre el alquiler.</strong> La <OdkazHeslo slug="svj">comunidad de propietarios</OdkazHeslo> (SVJ)
          no puede prohibirte alquilar el piso, pero el reglamento interno puede limitar el alojamiento de
          corta duración o el uso de las zonas comunes. Léelo.
        </Polozka>
      </Seznam>

      <H2 id="pravni">Revisión jurídica antes de firmar</H2>
      <P>
        Descarga tú mismo el extracto del Catastro Inmobiliario (katastr nemovitostí) y léelo entero,
        sobre todo las partes C y D de la hoja de propiedad (list vlastnictví).
      </P>
      <Tabulka
        hlavicka={['Qué buscar', 'Por qué']}
        radky={[
          ['Hipoteca o derecho de prenda', 'debe estar cancelado o resuelto mediante el depósito en custodia'],
          ['Embargo, insolvencia', 'la venta puede ser nula'],
          ['Servidumbre', 'derecho vitalicio de un tercero a vivir en el piso'],
          ['Derecho de tanteo', 'un copropietario puede tener preferencia'],
          ['Anotación de procedimiento iniciado', 'algo está pasando y aún no ha terminado'],
          ['Coincidencia de superficie y distribución', 'lo que dice el anuncio puede no estar en el catastro'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Envía el precio de compra solo a un <strong>depósito en custodia</strong> (úschova): de abogado,
          notarial o bancario. Nunca directamente al vendedor antes de la inscripción en el catastro. La
          comisión de la custodia es una fracción del precio del piso y resuelve justo la situación en que
          algo se tuerce entre la firma y la inscripción.
        </p>
      </Ramecek>

      <H2 id="stav">Estado técnico y qué compensa</H2>
      <P>
        En el alquiler rige una lógica distinta que en la vivienda propia: la inversión tiene que
        recuperarse con la renta o con un menor tiempo de búsqueda de inquilino. Si no, es un gasto, no
        una inversión.
      </P>
      <Tabulka
        hlavicka={['Intervención', '¿Se recupera?']}
        radky={[
          ['Pintar', 'casi siempre: el piso se ve distinto en las fotos y en la visita'],
          ['Arreglar lo que no funciona', 'siempre: si no, lo resolverás más caro en la primera avería'],
          ['Cambiar electrodomésticos viejos', 'normalmente sí, sobre todo en ahorro de reclamaciones'],
          ['Baño nuevo en un piso antiguo', 'a veces: sube la renta y amplía el número de interesados'],
          ['Cocina de lujo en un bloque prefabricado', 'más bien no: el inquilino no pagará más por ella'],
          ['Suelo radiante, domótica', 'no: el inquilino no lo valora'],
        ]}
      />
      <P>
        No olvides las <OdkazClanek slug="povinne-revize">revisiones obligatorias</OdkazClanek>. En un
        piso con gas necesitas informes de revisión vigentes antes de que entre el inquilino, y unas
        instalaciones viejas pueden suponer un gasto inesperado ya el primer año.
      </P>

      <H2 id="vypocet">Haz las cuentas antes de firmar</H2>
      <P>
        El contrato de reserva se firma rápido y a menudo bajo presión. Una tabla antes de firmarlo te
        ahorrará años explicando por qué no salen las cuentas.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Averigua la renta real</strong>, no la de los anuncios. Un anuncio es una oferta, no un
          trato cerrado. Cómo se determina lo explica
          el artículo <OdkazClanek slug="vyse-najemneho">sobre el importe de la renta</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Suma el precio de adquisición con todo</strong> lo del apartado de gastos.
        </Polozka>
        <Polozka>
          <strong>Suma los gastos anuales</strong>: impuesto sobre bienes inmuebles, seguro, fondo de
          reparaciones, revisiones, reserva para reparaciones, y añade los periodos sin inquilino.
        </Polozka>
        <Polozka>
          <strong>Calcula la rentabilidad neta</strong> y compárala con lo que te da una cuenta de ahorro.
          El procedimiento y las fórmulas están en el artículo
          sobre la <OdkazClanek slug="vynos-z-pronajmu">rentabilidad del alquiler</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Calcula el impuesto.</strong> Los gastos reales frente al tanto alzado los calcula la
          <OdkazKalkulacka slug="dan-z-pronajmu"> calculadora del impuesto sobre el alquiler</OdkazKalkulacka>;
          las amortizaciones, la <OdkazKalkulacka slug="odpisy-nemovitosti">calculadora de amortizaciones</OdkazKalkulacka>.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Piso 2+kk por 4.200.000 CZK, renta de 16.000 CZK. Sobre el precio de compra sale una rentabilidad bruta del 4,6 %.<br />
          Tras sumar 280.000 CZK de gastos accesorios y equipamiento, el precio de adquisición es de 4.480.000 CZK
          y la rentabilidad bruta baja al 4,3 %. Tras restar 36.000 CZK de gastos anuales, un mes vacío
          cada tres años y un impuesto de 22.608 CZK, quedan 128.059 CZK.<br />
          Rentabilidad neta: <strong>2,9 %</strong>. Puede seguir compensando, pero es una cifra distinta
          del 4,6 % con el que empezaste.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          En cuanto compres el piso, dalo de alta en Housio con el precio de compra y el coste de la
          reforma. Parece un detalle, pero son justo los datos que necesitarás para las amortizaciones
          y, algún día, para la venta, y dentro de cinco años ya no los encontrarás en ninguna parte.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 de octubre de 2026" zdroje={META.zdroje} />
    </>
  )
}
