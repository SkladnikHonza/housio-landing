import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'podklady-pro-ucetni',
  nadpis: 'Documentación para tu contable en Chequia: cómo pasarle los alquileres del año sin caos',
  perex: 'Ingresos por piso y por mes, la renta separada de los anticipos, gastos con justificantes, amortizaciones, intereses de la hipoteca y cuotas de copropiedad. Qué necesita la contable para la declaración del alquiler, cómo reunirlo en una sola hoja de cálculo y hasta cuándo enviarlo.',
  tema: 'dane',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co-potrebuje', nadpis: 'Qué necesita saber la contable' },
    { id: 'prijmy', nadpis: 'Ingresos: la renta por un lado, los anticipos por otro' },
    { id: 'vydaje', nadpis: 'Gastos, amortizaciones e intereses' },
    { id: 'vlastnici', nadpis: 'Copropietarios y cónyuges' },
    { id: 'tabulka', nadpis: 'Cómo montar la hoja de cálculo' },
    { id: 'chyby', nadpis: 'Los errores más frecuentes' },
    { id: 'terminy', nadpis: 'Plazos y el correo a la contable' },
  ],
  faq: [
    {
      otazka: '¿Los anticipos por servicios forman parte de los ingresos del alquiler?',
      odpoved: 'Por regla general, no. Según la interpretación de la Administración Tributaria checa (instrucción GFŘ D-59), los anticipos que el casero solo reenvía a los proveedores y al cabo del año liquida con los costes reales no se incluyen en los ingresos, y los costes de esos servicios no son gasto. Es distinto con una cantidad fija por servicios sin liquidación o con servicios que prestas tú mismo.',
    },
    {
      otazka: '¿Hasta cuándo tengo que dar la documentación a la contable si la declaración la presenta un asesor fiscal?',
      odpoved: 'Con asesor, el plazo legal es de seis meses tras el final del año; para 2026, por tanto, hasta el 1 de julio de 2027. Pero la declaración tiene que presentarla de verdad el asesor al que apoderaste. La fecha para la documentación acuérdala con él; normalmente quiere tenerlo todo como muy tarde en mayo.',
    },
    {
      otazka: '¿Tiene que estar el poder del asesor en la oficina tributaria antes del 1 de abril?',
      odpoved: 'Desde 2021, ya no. El plazo ampliado se aplica cuando no presentas la declaración en el plazo ordinario y después la presenta el asesor al que apoderaste. Pero firma el poder a tiempo y no lo dejes para el último momento: el asesor tiene que contar con él.',
    },
    {
      otazka: '¿Cómo tributa el alquiler de un piso que los cónyuges tienen en gananciales?',
      odpoved: 'Los ingresos del alquiler de bienes gananciales (společné jmění manželů) tributan, según el § 9, apartado 2, de la Ley del Impuesto sobre la Renta, solo en uno de los cónyuges. Los cónyuges eligen quién será, y este declara todos los ingresos y gastos. En la copropiedad por cuotas, los ingresos y los gastos se dividen según las cuotas.',
    },
    {
      otazka: '¿Basta con mandar a la contable los extractos del banco?',
      odpoved: 'Como justificante, sí; como documentación de trabajo, no. Por el extracto no sabe qué pago corresponde a qué piso, cuánto es renta y cuánto anticipos, ni si se trata de una fianza devuelta. La contable tiene que reconstruirlo ella y tú le pagas por ello.',
    },
  ],
  zdroje: [
    '§ 9 y § 12 de la Ley n.º 586/1992 Col., del Impuesto sobre la Renta',
    '§ 136 de la Ley n.º 280/2009 Col., Código Tributario',
    'instrucción de la Dirección General de Hacienda GFŘ D-59 (interpretación sobre los anticipos por servicios en el alquiler)',
  ],
}

export default function PodkladyProUcetni() {
  return (
    <>
      <Perex>
        Tu contable te hace la declaración del alquiler en una hora o en tres. La diferencia no está en
        lo hábil que sea, sino en lo que le mandes. Una caja de tiques y un extracto de la cuenta
        significan que tendrá que buscar, preguntar y cobrártelo. Una hoja de cálculo por piso y por mes
        con los justificantes adjuntos significa que solo revisará y rellenará.
      </Perex>

      <Shrnuti>
        <li>Pon los ingresos por piso y por mes, y separa la renta de los anticipos por servicios.</li>
        <li>Gastos con justificantes, el precio de adquisición del piso para las amortizaciones y el certificado del banco con los intereses.</li>
        <li>Indica quién es el propietario y en qué cuota. En los matrimonios, cuál de los dos tributará por el alquiler.</li>
        <li>Con asesor, para la declaración de 2026 tienes hasta el 1 de julio de 2027, pero la documentación la quiere antes.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-potrebuje">Qué necesita saber la contable</H2>
      <P>
        Los ingresos del alquiler de un piso son <OdkazHeslo slug="prijem-podle-paragrafu-9">ingresos según el § 9</OdkazHeslo> de
        la Ley del Impuesto sobre la Renta. La contable necesita calcular a partir de ellos la base
        imponible parcial, y para eso tiene que saber la respuesta a unas cuantas preguntas. Cuantas más
        reciba de entrada, menos preguntará:
      </P>
      <Seznam cislovany>
        <Polozka><strong>Qué pisos</strong> alquilaste durante el año, desde cuándo y hasta cuándo. También los meses vacíos.</Polozka>
        <Polozka><strong>Cuánto te llegó realmente</strong> de renta, por piso y por mes.</Polozka>
        <Polozka><strong>Cómo resuelves los servicios:</strong> anticipos con liquidación anual, una cantidad fija, o el inquilino paga él mismo los suministros.</Polozka>
        <Polozka><strong>Qué gastos</strong> tienes y con qué los justificas.</Polozka>
        <Polozka><strong>Cuándo y por cuánto</strong> adquiriste el piso y si se amortiza. En un piso nuevo, el contrato de compraventa.</Polozka>
        <Polozka><strong>Los intereses de la hipoteca</strong> para la compra del piso, con el certificado del banco.</Polozka>
        <Polozka><strong>Quién es el propietario</strong> y si tienes un copropietario.</Polozka>
        <Polozka><strong>Qué ha cambiado</strong> respecto al año pasado: un piso nuevo, una venta, una reforma, un inquilino nuevo.</Polozka>
      </Seznam>
      <P>
        Con eso, la contable decidirá también si este año te compensa más
        la<OdkazHeslo slug="vydajovy-pausal"> deducción a tanto alzado</OdkazHeslo> del 30 % o
        los <OdkazHeslo slug="skutecne-vydaje">gastos reales</OdkazHeslo>. Sin cifras, ni ella lo sabe.
      </P>

      <H2 id="prijmy">Ingresos: la renta por un lado, los anticipos por otro</H2>
      <P>
        Se tributa por lo que te llegó realmente durante el año, no por lo que el inquilino te debía. La
        renta pagada en enero de 2027 por diciembre de 2026 forma parte de los ingresos de 2027. Por eso
        la contable necesita ver cuándo llegó de verdad el pago, no solo lo que estaba previsto.
      </P>
      <H3>Anticipos por servicios</H3>
      <P>
        Aquí surgen más dudas que en ningún otro sitio. La Administración Tributaria checa (Finanční
        správa) dice en su interpretación (instrucción GFŘ D-59) que los
        <OdkazHeslo slug="zalohy-na-sluzby"> anticipos por servicios</OdkazHeslo> (zálohy) que cobras,
        con los que pagas a los proveedores y que al cabo del año liquidas con los costes reales, no los
        incluyes en los ingresos. Los costes de esos servicios tampoco son entonces gasto tuyo. Ambas
        cosas quedan fuera de la declaración.
      </P>
      <Seznam>
        <Polozka>
          <strong>Anticipos con liquidación anual:</strong> no forman parte de los ingresos, pero la
          contable quiere ver que los tienes separados de la renta. El saldo a favor que devuelves al
          inquilino y el saldo pendiente que paga él se refieren a los servicios, no a la renta.
        </Polozka>
        <Polozka>
          <strong>Cantidad fija por servicios sin liquidación:</strong> ya no son anticipos. Normalmente
          se considera parte del ingreso, y los costes de los servicios, gasto. Cómo hacerlo exactamente
          en tu caso lo decidirá la contable.
        </Polozka>
        <Polozka>
          <strong>Servicios que prestas tú mismo</strong> (por ejemplo, limpieza o internet a un precio
          que fijas tú): según la misma instrucción, los anticipos por ellos son ingreso tuyo.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          Si en la hoja de cálculo solo tienes «llegaron 18.500 CZK», la contable no sabe cuánto es renta.
          Manda el desglose: renta 13.000 CZK, anticipos 5.500 CZK. El desglose sale de lo pactado en el
          contrato o de la <OdkazHeslo slug="evidencni-list">hoja de registro</OdkazHeslo> (evidenční list).
        </p>
      </Ramecek>
      <H3>Qué no forma parte de los ingresos</H3>
      <Seznam>
        <Polozka><strong>La fianza.</strong> Es un <OdkazHeslo slug="jistota">depósito de garantía</OdkazHeslo> (jistota) reembolsable. Solo se convierte en ingreso la parte que te quedes legítimamente, por ejemplo por renta adeudada.</Polozka>
        <Polozka><strong>Los saldos a favor devueltos</strong> por la comunidad de propietarios (SVJ) o los proveedores que corresponden al inquilino.</Polozka>
        <Polozka><strong>El pago de una deuda del año anterior</strong> sí forma parte de los ingresos, pero del año en que llegó. Anótalo junto a él para que la contable no tenga que averiguar por qué en enero te llegaron dos pagos.</Polozka>
      </Seznam>

      <H2 id="vydaje">Gastos, amortizaciones e intereses</H2>
      <P>
        Si aplicas gastos reales, un gasto sin justificante no existe. De cada uno, la contable necesita
        la fecha, el importe, a qué piso corresponde y qué fue. Típicamente:
      </P>
      <Seznam>
        <Polozka>reparaciones y mantenimiento con factura o tique,</Polozka>
        <Polozka>seguro del piso y de responsabilidad civil como propietario,</Polozka>
        <Polozka>impuesto sobre bienes inmuebles,</Polozka>
        <Polozka>pagos a la comunidad y honorarios del administrador (cuáles de los pagos a la comunidad son gasto lo valorará la contable),</Polozka>
        <Polozka>revisiones, anuncios, comisiones de la cuenta para el alquiler,</Polozka>
        <Polozka>equipamiento del piso (lavadora, nevera) con factura.</Polozka>
      </Seznam>
      <P>
        Las grandes obras son un caso aparte. Lo que es
        una<OdkazHeslo slug="technicke-zhodnoceni"> mejora técnica</OdkazHeslo> (technické zhodnocení) no
        va a gastos de una vez, sino que aumenta el precio de adquisición y se amortiza. Dónde está la
        frontera entre reparación y mejora deja que lo valore la contable. Por eso mándale la factura
        completa, no solo el total.
      </P>
      <H3>Amortizaciones</H3>
      <P>
        La <OdkazHeslo slug="odpis">amortización</OdkazHeslo> suele ser el mayor gasto, y la deducción a
        tanto alzado no la tiene en cuenta. La contable necesita el precio de adquisición del piso: el
        contrato de compraventa, los costes ligados a la adquisición y los justificantes de posteriores
        mejoras técnicas. En los años siguientes, solo la información de que no ha cambiado nada y el
        valor residual del año pasado. Si alquilas por primera vez este año, indica desde cuándo. Si
        tenías el piso antes de empezar a alquilarlo, avísale: el precio de adquisición se determina
        entonces de otra manera. Una estimación la haces en
        la <OdkazKalkulacka slug="odpisy-nemovitosti">calculadora de amortizaciones</OdkazKalkulacka>.
      </P>
      <H3>Intereses de la hipoteca</H3>
      <P>
        Solo son gasto los intereses del préstamo para la compra del piso alquilado, no la amortización
        del capital. El banco emite un certificado de los intereses pagados del año natural, normalmente
        a principios de año y a menudo solo en la banca por internet. Descárgalo y adjúntalo. Si una misma
        hipoteca financió dos pisos o también tu propia vivienda, indícalo: entonces hay que repartir los
        intereses.
      </P>

      <H2 id="vlastnici">Copropietarios y cónyuges</H2>
      <P>
        Quién es el propietario cambia quién tributa y cuánto. Díselo a la contable en la primera frase,
        no cuando te lo pregunte.
      </P>
      <Tabulka
        hlavicka={['Situación', 'Quién tributa', 'Qué necesita la contable']}
        radky={[
          ['Piso en gananciales', 'solo uno de los cónyuges, todos los ingresos y gastos', 'cuál de los dos será'],
          ['Copropiedad por cuotas (por ejemplo, hermanos)', 'cada uno por su cuota', 'el tamaño de las cuotas y si los ingresos y gastos se dividen según ellas'],
          ['El piso es solo tuyo', 'tú', 'nada más'],
        ]}
      />
      <P>
        Para los cónyuges lo dice el <Zakon>§ 9, apartado 2, de la Ley del Impuesto sobre la Renta</Zakon>:
        los ingresos del alquiler de bienes gananciales tributan solo en uno de ellos. Para los
        copropietarios rige el <Zakon>§ 12, apartado 2, de la Ley del Impuesto sobre la Renta</Zakon>: si
        no dividen los ingresos y gastos según las cuotas de copropiedad, solo pueden aplicar gastos
        acreditados, no la deducción a tanto alzado. Así que si tu hermano cobra todo el alquiler y tú
        pagas las reparaciones, díselo a la contable de antemano.
      </P>

      <H2 id="tabulka">Cómo montar la hoja de cálculo</H2>
      <P>
        Lo que mejor funciona es un solo libro con tres hojas. No tiene que ser bonito, tiene que estar
        completo.
      </P>
      <H3>Hoja 1: ingresos</H3>
      <Tabulka
        hlavicka={['Piso', 'Mes', 'Día del pago', 'Renta', 'Anticipos por servicios', 'Nota']}
        radky={[
          ['2+kk Brno', 'enero de 2026', '3 de enero', '13.000', '5.500', ''],
          ['2+kk Brno', 'febrero de 2026', '4 de febrero', '13.000', '5.500', ''],
          ['2+kk Brno', 'enero de 2026', '8 de enero', '13.000', '5.500', 'pago atrasado de diciembre de 2025, forma parte de los ingresos de 2026'],
          ['1+kk Praga', 'marzo de 2026', '5 de marzo', '11.500', '3.000', 'primer mes del alquiler'],
        ]}
      />
      <H3>Hoja 2: gastos</H3>
      <Tabulka
        hlavicka={['Piso', 'Fecha', 'Proveedor', 'Qué', 'Categoría', 'Importe', 'Justificante']}
        radky={[
          ['2+kk Brno', '14 de marzo de 2026', 'fontanero', 'cambio de grifo', 'reparación', '2.800', 'F2026-031.pdf'],
          ['2+kk Brno', '20 de mayo de 2026', 'oficina tributaria', 'impuesto sobre bienes inmuebles', 'impuesto', '1.940', 'extracto'],
          ['1+kk Praga', '1 de junio de 2026', 'aseguradora', 'seguro del piso', 'seguro', '3.200', 'poliza.pdf'],
        ]}
      />
      <H3>Hoja 3: una vez en la vida</H3>
      <P>
        El precio de adquisición y la fecha de alta de cada piso, el valor residual del año pasado, la
        hipoteca y las cuotas de los propietarios. Esta hoja cambia pocas veces, pero la contable
        necesita verla siempre.
      </P>
      <Ramecek druh="priklad">
        <p>
          Nombra los justificantes de forma que se puedan encontrar según la hoja de cálculo: <em>2026-03-14 Brno fontanero 2800.pdf</em>.
          Así la contable no tiene que abrir veinte archivos llamados <em>scan0001.pdf</em> para encontrar una factura.
        </p>
      </Ramecek>

      <H2 id="chyby">Los errores más frecuentes</H2>
      <Seznam cislovany>
        <Polozka><strong>Renta y anticipos en una sola cifra.</strong> La contable entonces o estima, o hace tributar también los anticipos.</Polozka>
        <Polozka><strong>Lo previsto en lugar de los pagos reales.</strong> Un inquilino que no pagó durante tres meses no te trajo renta y por eso no se tributa.</Polozka>
        <Polozka><strong>La fianza en los ingresos.</strong> La fianza recibida no es ingreso; la devuelta no es gasto.</Polozka>
        <Polozka><strong>Toda la cuota de la hipoteca como gasto.</strong> Solo el interés es gasto.</Polozka>
        <Polozka><strong>Compras privadas entre los gastos.</strong> Una nevera para tu propia cocina no va a gastos solo porque esté en la misma factura.</Polozka>
        <Polozka><strong>Cambios que faltan.</strong> Un piso vendido, un inquilino nuevo o una reforma de los que la contable se entera en junio.</Polozka>
        <Polozka><strong>Documentación en el último momento.</strong> El asesor tiene plazo hasta julio, pero fija sus propias fechas y en junio ya no acepta clientes nuevos.</Polozka>
      </Seznam>

      <H2 id="terminy">Plazos y el correo a la contable</H2>
      <P>
        La declaración de 2026 se presenta hasta el 1 de abril de 2027 en papel y hasta el 3 de mayo de
        2027 por vía electrónica. Si la presenta un asesor fiscal, el plazo se amplía según
        el <Zakon>§ 136, apartado 2, del Código Tributario</Zakon> a seis meses tras el final del año, es
        decir, hasta el 1 de julio de 2027.
      </P>
      <Seznam>
        <Polozka>
          <strong>Tiene que presentarla el asesor.</strong> El plazo ampliado solo se aplica a la
          declaración que presenta el asesor al que apoderaste. Por asesor se entiende aquí un asesor
          fiscal (daňový poradce) o un abogado. Una contable sin esa habilitación no te lo garantiza.
          Si solo te prepara la declaración y la presentas tú, tienes de plazo el 1 de abril o, por vía
          electrónica, el 3 de mayo.
        </Polozka>
        <Polozka>
          <strong>El poder ya no tiene que estar en la oficina antes del 1 de abril.</strong> Esa regla
          rigió hasta 2020. Hoy basta con que no presentes la declaración en el plazo ordinario y la
          presente el asesor. Aun así, firma el poder en primavera para que el asesor cuente contigo.
        </Polozka>
        <Polozka>
          <strong>Manda la documentación antes de junio.</strong> Una fecha razonable es entre marzo y
          abril. No esperes a la liquidación de servicios de la comunidad. Los anticipos que liquidas a
          los inquilinos no entran en la declaración de todos modos.
        </Polozka>
      </Seznam>
      <P>
        Por si acaso, comprueba los plazos en el calendario fiscal de la Administración Tributaria. Qué
        llega y cuándo en el cambio de año está en el artículo sobre el <OdkazClanek slug="uzaverka-roku-pronajimatele">cierre
        del año del casero</OdkazClanek>; el cálculo de la deducción a tanto alzado frente a los gastos
        reales, en el artículo sobre los <OdkazClanek slug="dane-z-pronajmu">impuestos del
        alquiler</OdkazClanek> y en la
        <OdkazKalkulacka slug="dan-z-pronajmu"> calculadora del impuesto del alquiler</OdkazKalkulacka>.
        Qué gastos puedes deducir lo analiza el artículo sobre
        los <OdkazClanek slug="vydaje-z-pronajmu">gastos reales</OdkazClanek>, y cómo fijar los
        anticipos del año siguiente, el artículo sobre
        los <OdkazClanek slug="zalohy-na-sluzby">anticipos por servicios</OdkazClanek>.
      </P>
      <Ramecek druh="vzor">
        <p>
          <strong>Asunto:</strong> Documentación para la declaración de 2026 – alquiler de pisos
        </p>
        <p>
          Buenos días: le envío la documentación de los ingresos del alquiler de 2026. Adjunto una hoja
          de cálculo con tres hojas (ingresos por piso y por mes, gastos con referencia a los
          justificantes, precios de adquisición e hipoteca), una carpeta con los justificantes y el
          certificado del banco con los intereses.
        </p>
        <p>
          Alquilo dos pisos: el 2+kk de Brno todo el año y el 1+kk de Praga desde el 1 de marzo de 2026
          (comprado en febrero; adjunto el contrato de compraventa). En los dos cobro anticipos por
          servicios y los liquido; en la hoja están separados de la renta. El piso de Brno lo tenemos mi
          mujer y yo en gananciales y tributaré yo por él. No hay más cambios respecto al año pasado.
        </p>
        <p>
          Le agradecería que comparara la deducción a tanto alzado con los gastos reales. Le envío el
          poder firmado. Si falta algo, dígamelo. Gracias.
        </p>
      </Ramecek>

      <Ramecek druh="housio">
        <p>
          Housio lleva en cada piso los pagos mensuales con un desglose en el que la renta y los
          anticipos van por separado, y los gastos con factura, proveedor y categoría. La exportación a
          Excel pone los pagos, los gastos, los contratos, los inquilinos y los seguros en hojas
          separadas, de toda la cartera o de un solo piso. Así no tienes que montar a mano la hoja de
          cálculo para la contable.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 de diciembre de 2026" zdroje={META.zdroje} />
    </>
  )
}
