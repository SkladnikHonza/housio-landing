import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'hypoteka-na-investicni-byt',
  nadpis: 'Hipoteca para un piso de inversión en Chequia: qué cambió en abril de 2026',
  perex: 'El Banco Nacional Checo recomendó a los bancos límites más estrictos para las hipotecas de inversión: LTV del 70 % y DTI de 7. Qué significa para un tercer piso, qué cuenta como hipoteca de inversión y por qué, fiscalmente, el interés no es lo mismo que la cuota.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'limity', nadpis: 'Qué límites rigen hoy' },
    { id: 'investicni', nadpis: 'Qué es una hipoteca de inversión' },
    { id: 'doporuceni', nadpis: 'Una recomendación no es una prohibición' },
    { id: 'prijem', nadpis: '¿Cuenta el banco la renta como ingreso?' },
    { id: 'dane', nadpis: 'El interés sí, la cuota no' },
    { id: 'rizika', nadpis: 'Qué temer del apalancamiento' },
  ],
  faq: [
    {
      otazka: '¿Qué límites para las hipotecas son vinculantes ahora mismo?',
      odpoved: 'Solo es vinculante el límite superior de LTV: el 80 % del valor del inmueble hipotecado y, para solicitantes menores de 36 años que financian su propia vivienda, el 90 %. Los indicadores DTI y DSTI siguen desactivados por decisión del consejo de dirección del Banco Nacional Checo, es decir, sin límite superior vinculante.',
    },
    {
      otazka: '¿Qué recomendó exactamente el Banco Nacional Checo para las hipotecas de inversión?',
      odpoved: 'En su nota de prensa del 27 de noviembre de 2025 recomendó a las entidades aplicar desde el 1 de abril de 2026 a los préstamos hipotecarios de inversión un nivel más prudente de LTV del 70 % y DTI de 7. Es una recomendación, no un decreto vinculante, pero en la práctica los bancos la siguen.',
    },
    {
      otazka: '¿Cuándo es una hipoteca de inversión según el Banco Nacional Checo?',
      odpoved: 'Según la definición de esa misma nota, se trata de un préstamo concedido para adquirir el tercer inmueble residencial o siguientes, o para adquirir un inmueble residencial destinado al alquiler. Así que no decide solo tu intención, sino también cuántos inmuebles tienes ya.',
    },
    {
      otazka: '¿Puedo deducir los intereses de la hipoteca de los ingresos por alquiler?',
      odpoved: 'Si aplicas gastos reales, sí: los intereses del préstamo para adquirir el inmueble alquilado son un gasto fiscalmente deducible. La amortización del capital no es un gasto, solo reduce la deuda. Con la deducción a tanto alzado no puedes deducir nada más, el tanto alzado lo cubre todo.',
    },
    {
      otazka: '¿Tendrá en cuenta el banco la renta que obtendré del piso?',
      odpoved: 'Normalmente en parte: los bancos suelen reconocer solo una parte de la renta esperada, y a menudo solo después de presentar un contrato de arrendamiento firmado. No cuentes con el ingreso completo de un piso sin alquilar; en el primer piso de inversión, cuenta con que tendrás que asumir el préstamo con tus otros ingresos.',
    },
    {
      otazka: '¿Debo pedir una hipoteca si tengo el importe completo del piso?',
      odpoved: 'Es una cuestión de comparar el interés con la rentabilidad, no hay una respuesta universal. Si el interés es menor que la rentabilidad neta del piso, el apalancamiento aumenta la rentabilidad de tu dinero propio. Si es mayor, la reduce. Y todo apalancamiento también amplía las pérdidas.',
    },
  ],
  zdroje: [
    'Banco Nacional Checo (ČNB), nota de prensa del 27 de noviembre de 2025 (recomendación sobre préstamos hipotecarios de inversión)',
    'Banco Nacional Checo (ČNB), fijación del límite superior de los indicadores crediticios LTV, DTI y DSTI',
    '§ 24 de la Ley del Impuesto sobre la Renta',
  ],
}

export default function HypotekaNaInvesticniByt() {
  return (
    <>
      <Perex>
        Desde abril de 2026 los bancos calculan con más rigor las hipotecas de inversión. No es una ley
        ni un decreto, es una recomendación del Banco Nacional Checo (Česká národní banka, ČNB), pero en
        la práctica los préstamos se aprueban según ella.
      </Perex>

      <Shrnuti>
        <li>Solo es vinculante un LTV del 80 % (90 % para menores de 36 años y vivienda propia).</li>
        <li>DTI y DSTI siguen desactivados, sin límite vinculante.</li>
        <li>Para las hipotecas de inversión, el ČNB recomienda un LTV del 70 % y un DTI de 7 desde el 1 de abril de 2026.</li>
        <li>De inversión = tercer piso o siguientes, o un piso destinado al alquiler.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="limity">Qué límites rigen hoy</H2>
      <Tabulka
        hlavicka={['Indicador', 'Qué mide', 'Límite vinculante']}
        radky={[
          ['LTV', 'préstamo ÷ valor del inmueble hipotecado', '80 %; para solicitantes menores de 36 años y vivienda propia, 90 %'],
          ['DTI', 'deuda total ÷ ingresos netos anuales', 'desactivado, sin límite vinculante'],
          ['DSTI', 'cuotas mensuales ÷ ingresos netos mensuales', 'desactivado, sin límite vinculante'],
        ]}
      />
      <P>
        Que DTI y DSTI no tengan límite vinculante no significa que el banco no los calcule. Los
        calcula, pero con sus propias reglas. La desactivación significa que el ČNB no le obliga a aplicarlos.
      </P>

      <H2 id="investicni">Qué es una hipoteca de inversión</H2>
      <P>
        La definición de la recomendación del ČNB es concreta y merece la pena leerla, porque no afecta
        solo a quienes se consideran «inversores». Una hipoteca de inversión es un préstamo concedido:
      </P>
      <Seznam>
        <Polozka><strong>para adquirir el tercer inmueble residencial o siguientes</strong>, o</Polozka>
        <Polozka><strong>para adquirir un inmueble residencial destinado al alquiler.</strong></Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          La primera condición es la que sorprende. ¿Tienes el piso en el que vives, la casa de campo
          de la abuela y compras un piso pequeño para que tu hija estudie? Es el tercer inmueble
          residencial, y según la recomendación el banco aplicará el límite más estricto, aunque no
          se trate de ninguna inversión.
        </p>
      </Ramecek>
      <P>
        La diferencia en la práctica: en una hipoteca normal aportas el 20 % del precio; en una de
        inversión, el 30 %. En un piso de 4.500.000 CZK son 900.000 CZK frente a 1.350.000 CZK: 450.000 CZK
        más de dinero propio.
      </P>

      <H2 id="doporuceni">Una recomendación no es una prohibición</H2>
      <P>
        En esa misma nota del 27 de noviembre de 2025, el ČNB dejó sin cambios los colchones de capital
        y publicó los límites para las hipotecas de inversión como <strong>recomendación</strong>, no
        como límite vinculante. Él mismo señaló que la obligatoriedad legal sería fundamental para la
        igualdad de condiciones en el mercado, es decir, que la preferiría.
      </P>
      <P>
        Para ti esto tiene una consecuencia práctica: <strong>los bancos son distintos</strong>. Cada uno
        aplica la recomendación a su manera y alguno puede ser más flexible. Así que tiene sentido
        preguntar en más de uno, y preguntar en concreto: «¿Consideran este préstamo de inversión según
        la recomendación del ČNB?».
      </P>

      <H2 id="prijem">¿Cuenta el banco la renta como ingreso?</H2>
      <P>
        En parte y con prudencia. Lo habitual es que el banco reconozca solo una parte de la renta
        esperada y se guarde el resto como reserva para periodos sin inquilino y gastos. Y a menudo
        quiere ver un contrato de arrendamiento firmado, no una estimación sacada de anuncios.
      </P>
      <P>
        Por eso, en el primer piso de inversión cuenta con que tendrás que asumir el préstamo con tus
        otros ingresos. Solo en el siguiente te ayudará el historial de pagos del primero, y ahí
        conviene tener los ingresos acreditados, no solo declarados.
      </P>
      <Ramecek druh="priklad">
        <p>
          Piso de 4.500.000 CZK, renta de 18.000 CZK al mes. El banco reconoce el 70 % de la renta, es
          decir, 12.600 CZK. La cuota de una hipoteca de 3.150.000 CZK (LTV del 70 %) a 25 años al 4,5 %
          es de unos 17.500 CZK. La diferencia de 4.900 CZK al mes tienes que cubrirla con tus propios
          ingresos, y eso con el piso alquilado.
        </p>
      </Ramecek>

      <H2 id="dane">El interés sí, la cuota no</H2>
      <P>
        Este es el error más común en la declaración de la renta por alquiler. La cuota de la hipoteca
        tiene dos partes y fiscalmente se comportan de forma totalmente distinta.
      </P>
      <Tabulka
        hlavicka={['Parte de la cuota', 'Fiscalmente', 'Por qué']}
        radky={[
          ['Interés', 'gasto deducible', 'es el precio del dinero prestado'],
          ['Capital', 'no es gasto', 'solo pagas la deuda, el patrimonio sigue siendo tuyo'],
          ['Comisiones de gestión del préstamo', 'gasto deducible', 'están relacionadas con la obtención del ingreso'],
          ['Seguro del inmueble', 'gasto deducible', 'está relacionado con el bien alquilado'],
        ]}
      />
      <P>
        Solo puedes deducir el interés con <OdkazHeslo slug="skutecne-vydaje">gastos reales</OdkazHeslo>.
        Con la <OdkazHeslo slug="vydajovy-pausal">deducción de gastos a tanto alzado</OdkazHeslo> todo
        está incluido en el tanto alzado y no deduces nada más, lo que en un piso con hipoteca suele
        significar que el tanto alzado no compensa. Ambas opciones las compara el
        artículo <OdkazClanek slug="dane-z-pronajmu">sobre los impuestos del alquiler</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          No lo confundas con la deducción de los intereses de un préstamo para <strong>la vivienda
          propia</strong> según el <Zakon>§ 15</Zakon>, que la gente se resta de la base imponible por
          su vivienda. En un piso que alquilas se trata de otra cosa: el interés es un gasto para obtener
          el ingreso según el <Zakon>§ 24</Zakon>.
        </p>
      </Ramecek>

      <H2 id="rizika">Qué temer del apalancamiento</H2>
      <P>
        La hipoteca amplía el resultado en ambas direcciones. Qué pasa si algo sale mal:
      </P>
      <Seznam>
        <Polozka>
          <strong>Piso vacío.</strong> La renta no llega, la cuota sí. Tres meses sin inquilino en un
          piso cuya cuota supera la renta significan sacar dinero de otra parte.
        </Polozka>
        <Polozka>
          <strong>Fin del periodo de interés fijo.</strong> El interés cambia, y la cuota también. Un
          piso que al 2,5 % daba beneficios, al 5,5 % da pérdidas, y no puedes hacer nada hasta que
          termine el periodo fijo.
        </Polozka>
        <Polozka>
          <strong>Inquilino moroso.</strong> El cobro tarda meses y la cuota corre todo ese tiempo. El
          proceso lo describe el <OdkazClanek slug="neplatici-najemnik">artículo sobre el inquilino moroso</OdkazClanek>,
          pero ni el procedimiento más rápido te devuelve el dinero de inmediato.
        </Polozka>
        <Polozka>
          <strong>Caída del precio.</strong> Con un LTV del 70 % basta una caída del 30 % para que la
          deuda iguale el valor. Al refinanciar, el banco lo verá.
        </Polozka>
      </Seznam>
      <P>
        Nada de esto es motivo para no pedir la hipoteca. Es motivo para tener un colchón: en un piso
        financiado se considera razonable tener apartadas al menos seis cuotas, más una reserva para reparaciones.
      </P>

      <Ramecek druh="housio">
        <p>
          En Housio llevas los ingresos y gastos de cada piso, incluidos los intereses y el seguro, así
          que a final de año tienes juntos los datos para los gastos reales y no tienes que reconstruirlos
          a partir de extractos. En el resumen anual ves además cuántos meses estuvo ocupado el piso.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 de octubre de 2026" zdroje={META.zdroje} />
    </>
  )
}
