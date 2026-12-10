import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'pojisteni-pronajimaneho-bytu',
  nadpis: 'Seguro de un piso en alquiler en Chequia: inmueble, equipamiento y responsabilidad',
  perex: 'Qué asegura la comunidad de propietarios y qué tienes que asegurar tú, por qué decirle a la aseguradora que alquilas, cómo funciona la responsabilidad como propietario, qué puedes exigir al inquilino, si se puede asegurar el impago de la renta y cómo dar de baja la póliza a tiempo.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'svj', nadpis: 'Qué asegura el edificio y qué aseguras tú' },
    { id: 'byt', nadpis: 'Seguro del piso y del equipamiento' },
    { id: 'odpovednost', nadpis: 'La responsabilidad del arrendador' },
    { id: 'najemnik', nadpis: 'El seguro del inquilino en el contrato' },
    { id: 'najemne', nadpis: '¿Se puede asegurar el impago de la renta?' },
    { id: 'vypoved', nadpis: 'Vencimiento, cambio y baja de la póliza' },
    { id: 'dane', nadpis: 'La prima del seguro en los impuestos' },
  ],
  faq: [
    {
      otazka: '¿Basta para un piso en alquiler con el seguro del edificio que paga la comunidad de propietarios?',
      odpoved: 'Normalmente, no. La póliza de la comunidad de propietarios (SVJ) protege sobre todo el edificio y sus elementos comunes. Lo que hay dentro del piso, tu equipamiento y tu responsabilidad por daños a los vecinos no tienen por qué estar cubiertos automáticamente. El alcance lo sabrás por la póliza de la comunidad, que puedes pedir a la junta directiva o al administrador.',
    },
    {
      otazka: '¿Tengo que comunicar a la aseguradora que alquilo el piso?',
      odpoved: 'Si la aseguradora te lo preguntó al contratar, o así figura en el contrato, sí. El Código Civil obliga a comunicar sin demora injustificada cualquier cambio de circunstancias que aumente el riesgo asegurado. Si no lo comunicas, la aseguradora puede rescindir el seguro o reducir la indemnización.',
    },
    {
      otazka: '¿Puedo exigir al inquilino que tenga un seguro de responsabilidad civil?',
      odpoved: 'Puedes incluirlo en el contrato, y en la práctica es habitual. La ley no lo regula expresamente y la jurisprudencia al respecto no es uniforme, así que tómalo como un complemento. El inquilino puede cancelar la póliza más adelante o dejar de pagarla, así que pide el justificante no solo al firmar, sino por ejemplo una vez al año.',
    },
    {
      otazka: '¿Cómo doy de baja el seguro del piso?',
      odpoved: 'Lo más habitual es al final del periodo del seguro, normalmente en el vencimiento anual. La baja debe llegar a la aseguradora al menos seis semanas antes; si no, el seguro dura un periodo más. Además, se puede rescindir en los dos meses siguientes a la firma del contrato con un preaviso de ocho días, y en los tres meses siguientes a la comunicación de un siniestro con un preaviso de un mes.',
    },
    {
      otazka: '¿El seguro de un piso en alquiler es un gasto deducible?',
      odpoved: 'Sí, si aplicas los gastos reales. La prima del seguro del piso alquilado y de su equipamiento es uno de los gastos habituales del alquiler. Con el tanto alzado no se deduce nada más, porque el 30 % cubre todos los gastos. Una póliza que cubra también tu vida privada, que la valore tu contable.',
    },
  ],
  zdroje: [
    '§ 2790 a 2793 y § 2803 a 2807 del Código Civil (cambio del riesgo asegurado, extinción del seguro)',
    '§ 2854 del Código Civil (infraseguro)',
    '§ 10, apartado 1, del Decreto del Gobierno n.º 366/2013 Col., sobre la regulación de determinadas cuestiones relacionadas con la administración del edificio y del terreno',
    '§ 9 de la Ley n.º 586/1992 Col., del Impuesto sobre la Renta',
  ],
}

export default function PojisteniPronajimanehoBytu() {
  return (
    <>
      <Perex>
        En tu propio piso basta con una póliza y un poco de suerte. En un piso en alquiler vive otra
        persona, tu equipamiento lo usa un desconocido y, cuando el agua se filtra al piso de abajo, te
        preguntan a ti. Aquí el seguro no se resuelve con un solo contrato. Hay que saber qué cubre el
        edificio, qué cubres tú y qué el inquilino, y dónde quedan huecos entre medias.
      </Perex>

      <Shrnuti>
        <li>La póliza de la comunidad de propietarios protege sobre todo el edificio y los elementos comunes. El interior del piso, el equipamiento y la responsabilidad los resuelves tú.</li>
        <li>Dile a la aseguradora que alquilas el piso. Si no, te arriesgas a la rescisión o a una indemnización menor.</li>
        <li>El seguro de responsabilidad civil como propietario del inmueble cubre los daños que el piso cause a otros.</li>
        <li>Puedes exigir al inquilino un seguro de responsabilidad civil, pero vigila que de verdad lo tenga.</li>
        <li>La póliza se da de baja normalmente en el vencimiento anual. La baja debe llegar al menos seis semanas antes.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="svj">Qué asegura el edificio y qué aseguras tú</H2>
      <P>
        En un edificio de viviendas, la comunidad de propietarios (SVJ) se ocupa del seguro del edificio. El
        decreto sobre la administración de edificios lo menciona expresamente entre los contratos que celebra
        la persona responsable de la administración del edificio <Zakon>§ 10, apdo. 1, del Decreto del Gobierno n.º 366/2013 Col.</Zakon>.
        Lo pagas con tus aportaciones a la administración del edificio. Pero qué cubre exactamente lo
        determina la póliza concreta, y esta varía de un edificio a otro.
      </P>
      <Tabulka
        hlavicka={['Qué', 'Normalmente lo asegura', 'Nota']}
        radky={[
          ['Tejado, fachada, pasillos, ascensor, instalaciones comunes', 'la comunidad (seguro del edificio)', 'lo pagas con las aportaciones a la administración'],
          ['El interior del piso: suelos, alicatados, puertas interiores, elementos empotrados', 'tú, con el seguro de la vivienda', 'depende de la póliza de la comunidad; compruébalo'],
          ['Tu equipamiento: muebles de cocina, electrodomésticos, mobiliario', 'tú, con el seguro de hogar o de equipamiento', 'la póliza de la comunidad puede no cubrirlo'],
          ['Daños que el piso cause a los vecinos', 'tú, con el seguro de responsabilidad civil como propietario', 'inundación, incendio, caída de objetos'],
          ['Las cosas del inquilino y su responsabilidad', 'el inquilino', 'tu póliza no llega a ellas'],
        ]}
      />
      <P>
        Pide la póliza del edificio a la junta directiva o al administrador. Busca en ella si asegura todo el
        edificio, incluidas las viviendas, o solo los elementos comunes, por qué valor y cuál es la franquicia.
        Solo entonces sabes qué tienes que asegurar tú. En una casa unifamiliar o en un piso fuera de una
        comunidad de propietarios, todo depende de ti.
      </P>

      <H2 id="byt">Seguro del piso y del equipamiento</H2>
      <P>
        El seguro de la vivienda cubre los elementos constructivos del piso: paredes, suelos, ventanas,
        puertas, instalaciones dentro del piso. El seguro de hogar o de equipamiento cubre los bienes muebles.
        En el alquiler, se trata de lo que el arrendador deja en el piso: electrodomésticos, muebles, cocina.
        Dónde está exactamente la frontera lo determinan las condiciones del seguro. Los muebles de cocina
        pueden ser unas veces elemento constructivo y otras, equipamiento.
      </P>
      <H3>Di que alquilas</H3>
      <P>
        Las aseguradoras preguntan por el alquiler porque cambia el riesgo. Un piso asegurado como vivienda
        propia y luego alquilado es justo el caso en que han cambiado las circunstancias indicadas en el
        contrato. La ley obliga a comunicar ese cambio sin demora injustificada <Zakon>§ 2790 del Código Civil</Zakon>. Si
        no lo haces, la aseguradora puede rescindir el seguro y, en caso de daño, reducir la indemnización{' '}
        <Zakon>§ 2793 del Código Civil</Zakon>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Revisa las condiciones del seguro también desde el otro lado: algunas pólizas de hogar dan por hecho
          que en el piso vives tú. Un piso alquilado a largo plazo puede entonces no cumplir las condiciones
          sobre las que se basó el contrato. Pregunta a la aseguradora por escrito y guarda la respuesta.
        </p>
      </Ramecek>
      <H3>Infraseguro</H3>
      <P>
        La suma asegurada debe corresponder a lo que costaría reparar el piso o volver a comprar el
        equipamiento. Si es menor, la aseguradora reduce la indemnización en la misma proporción <Zakon>§ 2854 del Código Civil</Zakon>,
        salvo que el contrato diga otra cosa.
      </P>
      <Ramecek druh="priklad">
        <p>
          El equipamiento del piso vale hoy 400.000 CZK, pero está asegurado por 200.000 CZK, porque así se
          fijó hace diez años. En un incendio se produce un daño de 100.000 CZK. El seguro cubre la mitad del
          valor, así que la aseguradora paga 50.000 CZK. El resto corre de tu cuenta, aunque el daño estaba muy
          por debajo de la suma asegurada.
        </p>
      </Ramecek>
      <P>
        Por eso, revisa la suma asegurada en cada vencimiento, tras una reforma y tras una compra importante
        de equipamiento. Algunos contratos tienen indexación automática o una cláusula de que no se aplica el
        infraseguro. Vale la pena saber si el tuyo la tiene.
      </P>

      <H2 id="odpovednost">La responsabilidad del arrendador</H2>
      <P>
        El seguro de responsabilidad civil como propietario del inmueble cubre el daño que tu piso cause a
        otra persona. Típicamente, revienta la toma de agua y se filtra al piso de abajo, un incendio se
        extiende del piso a los vecinos o se cae un trozo del balcón. Como propietario, respondes del estado
        del piso aunque no vivas en él.
      </P>
      <Seznam>
        <Polozka>
          <strong>No es la responsabilidad civil de la vida privada.</strong> Esa cubre lo que causas tú como
          persona. En el alquiler necesitas la responsabilidad como propietario de ese inmueble concreto. A
          menudo se contrata como parte del seguro de la vivienda, pero no de forma automática.
        </Polozka>
        <Polozka>
          <strong>Límite de indemnización.</strong> La inundación de varios pisos o un daño a la salud llegan
          rápido a los millones. Un límite bajo es un falso ahorro.
        </Polozka>
        <Polozka>
          <strong>El daño desde el piso causado por el inquilino</strong> lo cubre en primer lugar su seguro de
          responsabilidad civil. Si paga también el tuyo depende de quién responda del daño. Por eso compensa
          que ambas partes estén aseguradas.
        </Polozka>
      </Seznam>
      <P>
        En caso de daño, la aseguradora a menudo quiere comprobar que las instalaciones estaban en orden. Aquí
        vienen bien los informes de revisión del gas y de la electricidad. Cuáles son obligatorios lo explica el artículo
        sobre las <OdkazClanek slug="povinne-revize">revisiones obligatorias</OdkazClanek>.
      </P>

      <H2 id="najemnik">El seguro del inquilino en el contrato</H2>
      <P>
        El inquilino asegura sus cosas, es decir, su hogar, y su responsabilidad. Tu póliza no llega a sus
        cosas y la suya no cubre tu equipamiento, salvo que tenga contratado aparte un seguro de responsabilidad
        por daños a bienes arrendados. Pero eso solo lo ofrece una parte de las aseguradoras.
      </P>
      <H3>¿Puedes exigirle un seguro al inquilino?</H3>
      <P>
        La ley no regula esta obligación. Una cláusula en el contrato según la cual el inquilino contratará un
        seguro de responsabilidad civil y lo acreditará cuando se le pida es habitual en la práctica. Por
        ejemplo, los juristas de la organización de consumidores dTest la consideran razonable, porque el seguro
        también interesa al inquilino. La jurisprudencia al respecto no es uniforme, y una cláusula que impone
        al inquilino una obligación manifiestamente desproporcionada no se tiene en cuenta <Zakon>§ 2239 del Código Civil</Zakon>. Por eso:
      </P>
      <Seznam>
        <Polozka>formúlalo de forma objetiva: seguro de responsabilidad civil por daños con un límite razonable y acreditación cuando se pida,</Polozka>
        <Polozka>no le asocies sanciones severas: la disputa giraría entonces precisamente en torno a la proporcionalidad,</Polozka>
        <Polozka>pide el justificante al firmar y luego, por ejemplo, una vez al año: la póliza se puede cancelar o dejar de pagar en cualquier momento,</Polozka>
        <Polozka>cuenta con que el seguro no cubre ni el desgaste normal ni los daños intencionados.</Polozka>
      </Seznam>
      <P>
        El seguro del inquilino no sustituye a la <OdkazClanek slug="jistota-kauce">fianza</OdkazClanek>{' '}
        ni a tu propio seguro. Es una capa más. Cómo plantear todo el contrato lo encontrarás en el artículo
        sobre el <OdkazClanek slug="najemni-smlouva">contrato de alquiler</OdkazClanek>.
      </P>

      <H2 id="najemne">¿Se puede asegurar el impago de la renta?</H2>
      <P>
        En el mercado checo encontrarás la cobertura complementaria de pérdida de rentas. Pero, según las
        condiciones de seguro públicamente disponibles, cubre la situación en la que el piso, tras un daño
        asegurado, como un incendio o una inundación, no se puede usar y tú pierdes la renta. Normalmente paga
        durante un número limitado de meses o hasta un límite. Según esas condiciones, no se aplica al
        inquilino que simplemente deja de pagar.
      </P>
      <P>
        Un seguro contra impagos habitualmente disponible para pequeños arrendadores no lo hemos encontrado. Si
        alguien te lo ofrece, lee las condiciones: qué es un siniestro, tras cuántos meses paga, cuál es el
        periodo de carencia y qué tienes que hacer tú antes de que pague la aseguradora. Contra el impago te
        protege con más fiabilidad la <OdkazClanek slug="provereni-najemnika">verificación del inquilino</OdkazClanek>,
        la fianza y una reacción rápida. Qué hacer cuando el inquilino ya no paga lo explica el artículo
        sobre el <OdkazClanek slug="neplatici-najemnik">inquilino moroso</OdkazClanek>.
      </P>

      <H2 id="vypoved">Vencimiento, cambio y baja de la póliza</H2>
      <P>
        Una póliza de duración indefinida con prima anual no se puede dar de baja en cualquier momento. La ley
        ofrece estas posibilidades:
      </P>
      <Tabulka
        hlavicka={['Cuándo', 'Cómo', 'Cuándo termina el seguro']}
        radky={[
          ['al final del periodo del seguro (normalmente el vencimiento anual)', 'baja entregada al menos 6 semanas antes', 'al final del periodo; si se entrega tarde, al final del siguiente'],
          ['en los 2 meses siguientes a la firma del contrato', 'baja', 'a los 8 días'],
          ['en los 3 meses siguientes a la comunicación de un siniestro', 'baja', 'al cabo de 1 mes'],
          ['en cualquier momento', 'acuerdo con la aseguradora', 'según el acuerdo'],
        ]}
      />
      <P>
        Se basa en los <Zakon>§ 2805 y 2807 del Código Civil</Zakon>. Una póliza de duración determinada con
        prórroga automática no se prorroga si la rechazas al menos seis semanas antes de que termine{' '}
        <Zakon>§ 2803 del Código Civil</Zakon>. El contrato concreto puede tener otros motivos, por ejemplo un cambio de la prima.
      </P>
      <Ramecek druh="pozor">
        <p>
          La nueva póliza debería empezar a regir como muy tarde el día en que termine la antigua. Un piso sin
          seguro aunque sea una semana es un riesgo innecesario. Apunta en el calendario la fecha de la baja dos
          meses antes del vencimiento, para tener tiempo de comparar ofertas.
        </p>
      </Ramecek>
      <P>
        Si no pagas la prima, la aseguradora te enviará un requerimiento y te dará al menos un mes. Después, el
        seguro se extingue <Zakon>§ 2804 del Código Civil</Zakon>. No lo uses como forma de deshacerte de la póliza:
        la prima adeudada del periodo transcurrido sigue debiéndose y el piso puede quedarse sin seguro antes de
        lo que esperas. El vencimiento afecta también a la responsabilidad civil y al hogar; cada póliza puede
        tener uno distinto.
      </P>

      <H2 id="dane">La prima del seguro en los impuestos</H2>
      <P>
        Si en los ingresos por alquiler aplicas
        los <OdkazHeslo slug="skutecne-vydaje">gastos reales</OdkazHeslo>, la prima del seguro del piso
        alquilado, de su equipamiento y de la responsabilidad como propietario es un gasto habitual. Guarda
        la póliza y el justificante de pago. Con el
        <OdkazHeslo slug="vydajovy-pausal"> tanto alzado del 30 %</OdkazHeslo> (výdajový paušál), la prima no se
        deduce aparte: el tanto alzado cubre todos los gastos.
      </P>
      <Seznam>
        <Polozka>
          <strong>Una póliza para varias cosas a la vez</strong>, por ejemplo el piso en alquiler y tu propia
          vivienda, o también la responsabilidad civil de la vida privada: en los gastos entra solo la parte
          relativa al alquiler. Cómo determinarla, que lo valore tu contable.
        </Polozka>
        <Polozka>
          <strong>Indemnización del seguro:</strong> si la aseguradora te pagó por un daño en el piso, envía a
          tu contable, además de la factura de la reparación, el justificante de la indemnización, para que sepa
          cómo tratarlo.
        </Polozka>
      </Seznam>
      <P>
        Más sobre los gastos del alquiler en el artículo sobre los <OdkazClanek slug="vydaje-z-pronajmu">gastos
        reales</OdkazClanek>, sobre los <OdkazClanek slug="dane-z-pronajmu">impuestos
        del alquiler</OdkazClanek> y en la entrada <OdkazHeslo slug="pojisteni-nemovitosti">seguro del
        inmueble alquilado</OdkazHeslo>.
      </P>

      <Ramecek druh="housio">
        <p>
          En Housio anotas las pólizas de cada piso: cuál corresponde a cada piso, cuánto cuesta al año y
          cuándo vence. En la exportación a Excel, el seguro está en una hoja aparte, así que lo tienes a mano
          también para tu contable.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 de diciembre de 2026" zdroje={META.zdroje} />
    </>
  )
}
