import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'vynos-z-pronajmu',
  nadpis: 'Rentabilidad de un piso en alquiler en Chequia: cómo calcularla sin engañarte',
  perex: 'La rentabilidad bruta te dice que el piso da un cinco por ciento. Tras restar lo que de verdad pagas, suele quedar la mitad. Cómo calcular la rentabilidad neta, qué entra en los gastos y por qué la rentabilidad del capital propio es otra cifra distinta de la rentabilidad sobre el precio del piso.',
  tema: 'investice',
  datum: '2026-10-07',
  minut: 9,
  sekce: [
    { id: 'hruby', nadpis: 'La rentabilidad bruta y por qué no basta por sí sola' },
    { id: 'cisty', nadpis: 'Rentabilidad neta: qué hay que restar' },
    { id: 'kapital', nadpis: 'Rentabilidad del capital propio' },
    { id: 'neobsazenost', nadpis: 'Cuenta con que el piso estará vacío a veces' },
    { id: 'zhodnoceni', nadpis: 'La revalorización no es rentabilidad hasta que vendes' },
    { id: 'srovnani', nadpis: 'Con qué comparar la rentabilidad' },
  ],
  faq: [
    {
      otazka: '¿Qué rentabilidad es buena para un piso?',
      odpoved: 'No existe una cifra universal, y quien la afirma está vendiendo algo. La comparación con sentido es frente a la alternativa sin riesgo: si una cuenta de ahorro o un bono del Estado te da algo parecido a la rentabilidad neta del piso, no estás cobrando nada extra por el riesgo y el trabajo. La diferencia entre ambos es lo que el alquiler te paga por las molestias.',
    },
    {
      otazka: '¿Debo incluir la cuota de la hipoteca en la rentabilidad?',
      odpoved: 'En la rentabilidad neta sobre el precio del inmueble, no: esa debe medir el inmueble, no la forma de financiarlo. En la rentabilidad del capital propio, sí, pero solo la parte de intereses; la amortización del capital no es un gasto, solo un traspaso de dinero de la cuenta al patrimonio.',
    },
    {
      otazka: '¿Las amortizaciones contables entran en los gastos?',
      odpoved: 'En el cálculo fiscal, sí; en el de caja, no. La amortización reduce el impuesto, pero no sale dinero de tu cuenta. Para valorar si el piso compensa, calcula sobre todo con dinero; la amortización súmala después como ahorro fiscal.',
    },
    {
      otazka: '¿Cómo calculo la rentabilidad si todavía estoy comprando el piso?',
      odpoved: 'Incluye en el precio de adquisición también los gastos accesorios: la tasa de inscripción en el catastro, la tasación, los servicios jurídicos, la comisión y, sobre todo, lo que cuesta dejar el piso en condiciones de alquilarse. Sin ellos, la rentabilidad sale optimista en un punto porcentual entero.',
    },
    {
      otazka: '¿Tiene sentido calcular la rentabilidad de un piso que tengo desde hace años?',
      odpoved: 'Sí, pero no sobre el precio de compra original. Calcula sobre el valor de mercado actual: esa es la cantidad que realmente tienes inmovilizada en el piso. Un piso comprado hace diez años puede mostrar una rentabilidad preciosa sobre el precio de entonces y nada del otro mundo sobre el de hoy, y es esta segunda cifra la que decide si conviene seguir teniéndolo.',
    },
  ],
  zdroje: ['Cálculo propio; los tipos y plazos utilizados se basan en la normativa fiscal checa vigente a la fecha de actualización.'],
}

export default function VynosZPronajmu() {
  return (
    <>
      <Perex>
        «Ese piso da un seis por ciento». Casi siempre es la rentabilidad bruta, es decir, la renta
        anual dividida entre el precio. Las cifras que quedan después del impuesto, el seguro, el fondo
        de reparaciones y un mes vacío son muy distintas.
      </Perex>

      <Shrnuti>
        <li>Rentabilidad bruta = renta anual ÷ precio de adquisición con gastos accesorios incluidos.</li>
        <li>La rentabilidad neta resta todo lo que sale de tu cuenta.</li>
        <li>Los periodos sin inquilino no son mala suerte, sino una partida del presupuesto.</li>
        <li>La revalorización no es un ingreso hasta que vendes.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="hruby">La rentabilidad bruta y por qué no basta por sí sola</H2>
      <P>
        La rentabilidad bruta es la cifra más sencilla que puedes tener de un piso:
      </P>
      <Ramecek druh="priklad">
        <p>
          Piso de 4.500.000 CZK, renta de 18.000 CZK al mes sin servicios.<br />
          Renta anual 216.000 CZK ÷ 4.500.000 CZK = <strong>4,8 % de rentabilidad bruta</strong>.
        </p>
      </Ramecek>
      <P>
        Hay dos cosas que inflan esta cifra con más frecuencia. La primera: en el precio solo se cuenta
        el precio de compra, no lo que la compra costó de verdad. La segunda: en la renta se incluyen
        también los anticipos por servicios (zálohy na služby), que no son ingreso tuyo: solo los cobras y
        a final de año haces su
        <OdkazClanek slug="vyuctovani-sluzeb"> liquidación</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          En el precio de adquisición entran también los gastos accesorios: la tasa de inscripción en el
          catastro (katastr nemovitostí), la tasación para el banco, los servicios jurídicos, la posible
          comisión y, sobre todo, lo que tuviste que meter en el piso antes de poder alquilarlo. En un
          piso antiguo suelen ser cientos de miles y mueven la rentabilidad medio punto o más.
        </p>
      </Ramecek>

      <H2 id="cisty">Rentabilidad neta: qué hay que restar</H2>
      <P>
        La rentabilidad neta cuenta con lo que realmente sale de tu cuenta. La lista no es larga, pero
        casi nadie la tiene completa:
      </P>
      <Tabulka
        hlavicka={['Partida', 'Normalmente al año', 'Nota']}
        radky={[
          ['Impuesto sobre bienes inmuebles', 'de cientos a unos pocos miles', 'lo paga el propietario; los tipos subieron desde 2024'],
          ['Seguro del inmueble', 'unos pocos miles', 'gasto fiscalmente deducible'],
          ['Aportación al fondo de reparaciones', 'de miles a decenas de miles', 'en una vivienda dentro de una comunidad de propietarios (SVJ), la paga el propietario'],
          ['Reparaciones y mantenimiento', 'difícil de estimar, reserva dinero', 'la partida más subestimada'],
          ['Revisiones', 'de cientos a miles', 'gas, electricidad, chimenea'],
          ['Periodos sin inquilino', 'ver más abajo', 'cuenta con ellos aunque este año no hubiera'],
          ['Impuesto sobre la renta', '15 % de la base', 'tras restar los gastos o el tanto alzado'],
        ]}
      />
      <P>
        La rentabilidad neta se calcula entonces como <strong>(renta anual − gastos anuales) ÷ precio de adquisición</strong>.
        Con el ejemplo anterior: 216.000 CZK de renta, 38.000 CZK de gastos, un impuesto de 26.700 CZK sobre
        la diferencia; quedan 151.300 CZK, es decir, un <strong>3,4 % de rentabilidad neta</strong>. Del 4,8 %
        ha desaparecido casi un tercio.
      </P>
      <P>
        El impuesto exacto que pagarás depende de si aplicas los gastos reales o el
        <OdkazHeslo slug="vydajovy-pausal"> tanto alzado de gastos</OdkazHeslo> (výdajový paušál). Las dos variantes,
        una al lado de la otra, las calcula la <OdkazKalkulacka slug="dan-z-pronajmu">calculadora del impuesto sobre el alquiler</OdkazKalkulacka>;
        el contexto lo explica el <OdkazClanek slug="dane-z-pronajmu">artículo sobre los impuestos del alquiler</OdkazClanek>.
      </P>

      <H2 id="kapital">Rentabilidad del capital propio</H2>
      <P>
        Dos preguntas distintas, dos cifras distintas:
      </P>
      <Seznam>
        <Polozka>
          <strong>¿Compensa ese piso?</strong> → rentabilidad sobre todo el precio de adquisición,
          sin importar cómo se financie. Mide el inmueble.
        </Polozka>
        <Polozka>
          <strong>¿Me compensa meter mi dinero en él?</strong> → rentabilidad del capital propio,
          es decir, de lo que pusiste de tu bolsillo. Mide tu inversión.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          El mismo piso de 4.500.000 CZK, hipoteca de 3.000.000 CZK, dinero propio 1.500.000 CZK.
          Intereses en un año: 135.000 CZK (4,5 %). Los ingresos netos tras gastos e impuesto fueron
          151.300 CZK; tras los intereses quedan 16.300 CZK.<br />
          Rentabilidad del capital propio: 16.300 ÷ 1.500.000 = <strong>1,1 %</strong>.<br />
          Pero, al mismo tiempo, los inquilinos te han amortizado en un año parte del capital del préstamo,
          y eso se queda en tu patrimonio.
        </p>
      </Ramecek>
      <P>
        Esto es lo que hace el apalancamiento, en ambos sentidos. Cuando el interés es menor que la
        rentabilidad neta del inmueble, la hipoteca sube la rentabilidad de tu dinero. Cuando es mayor,
        la baja, y puede llevarla incluso por debajo de cero. Los límites y las condiciones los
        explica el <OdkazClanek slug="hypoteka-na-investicni-byt">artículo sobre la hipoteca para un piso de inversión</OdkazClanek>.
      </P>

      <H2 id="neobsazenost">Cuenta con que el piso estará vacío a veces</H2>
      <P>
        Entre dos inquilinos casi siempre hay un hueco: el plazo de preaviso, la limpieza, la pintura,
        el anuncio, las visitas, la firma. Un mes es una estimación optimista.
      </P>
      <P>
        Un mes vacío al año significa que llegan 11 rentas en lugar de 12, es decir, un 8,3 % menos de
        ingresos. Con el ejemplo anterior, la rentabilidad neta del 3,4 % se queda en el 3,1 %. Y eso en
        el caso de que no se estropee nada.
      </P>
      <Ramecek druh="pozor">
        <p>
          No cuentes los periodos sin inquilino como «este año no ha pasado, así que cero». Cuéntalos como
          media: si cambias de inquilino cada tres años y el cambio dura un mes, es un mes de cada
          36, es decir, alrededor de un 2,8 % al año de forma permanente.
        </p>
      </Ramecek>

      <H2 id="zhodnoceni">La revalorización no es rentabilidad hasta que vendes</H2>
      <P>
        Un piso que compraste por 3.000.000 CZK y que hoy vale 4.500.000 CZK te ha hecho ganar
        1.500.000 CZK. Sobre el papel. Mientras no vendas, no es un ingreso: no se puede vivir de ello
        ni pagar con ello la reparación del tejado.
      </P>
      <P>
        Además, no es todo tuyo. Si el ingreso de la venta no está exento, tributará,
        y ahí lo decisivo es cuándo adquiriste el piso.
        Lo explica el <OdkazClanek slug="dan-pri-prodeji-bytu">artículo sobre el impuesto al vender un piso</OdkazClanek>.
      </P>
      <P>
        Contar la revalorización dentro de la rentabilidad del alquiler es, por tanto, mezclar dos cosas
        distintas. El alquiler es un ingreso periódico con gastos periódicos. La revalorización es una
        partida puntual e incierta que se materializa una vez… o no.
      </P>

      <H2 id="srovnani">Con qué comparar la rentabilidad</H2>
      <P>
        Una cifra por sí sola no dice nada. Tiene sentido solo al compararla, y no con otro piso, sino
        con la alternativa que tienes.
      </P>
      <Seznam>
        <Polozka>
          <strong>Con el tipo sin riesgo.</strong> Una cuenta de ahorro o un bono del Estado no cuestan
          nada ni te quitan tiempo. La diferencia entre ellos y la rentabilidad neta del piso es lo que el
          alquiler te paga por el riesgo y el trabajo. Si la diferencia es cero, lo haces gratis.
        </Polozka>
        <Polozka>
          <strong>Con tu propio tiempo.</strong> El alquiler no es un ingreso pasivo. Visitas, liquidaciones,
          revisiones, reparaciones, alguna disputa. Si lo haces tú, son unas cuantas decenas de horas al año,
          y no están incluidas en esa rentabilidad.
        </Polozka>
        <Polozka>
          <strong>Con el estado del piso.</strong> Un piso que dentro de cinco años necesitará baño nuevo
          y ventanas no tiene la rentabilidad que muestra la tabla. La tiene menor en lo que cueste esa
          reforma, solo que todavía sin pagar.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          En Housio ves en cada piso los ingresos y los gastos del año uno al lado del otro, y además la
          ocupación: justo las cifras con las que se calcula la rentabilidad neta. No tienes que buscarlas
          en el banco ni en la carpeta de facturas, ni estimar cuántos meses estuvo vacío el piso.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 de octubre de 2026" zdroje={META.zdroje} />
    </>
  )
}
