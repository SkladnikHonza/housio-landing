import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'co-nelze-uctovat-najemnikovi',
  nadpis: 'Qué no puede cobrar el casero al inquilino en Chequia: fondo de reparaciones, administración, seguro',
  perex: 'El fondo de reparaciones, los honorarios del administrador, el seguro del edificio y el impuesto sobre bienes inmuebles no son servicios y no van en los anticipos del inquilino. Por qué es así, cómo dividir el recibo de la comunidad, cómo meter esos costes legalmente en la renta y qué te arriesgas si lo haces mal.',
  tema: 'najemne',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'sluzby', nadpis: 'Qué son servicios y qué son costes del propietario' },
    { id: 'zakaz', nadpis: 'Por qué no se puede «añadir a los anticipos»' },
    { id: 'predpis', nadpis: 'Cómo dividir el recibo de la comunidad' },
    { id: 'soud', nadpis: 'Qué dijo el Tribunal Supremo sobre el fondo de reparaciones' },
    { id: 'najemne', nadpis: 'Cómo reflejarlo legalmente en la renta' },
    { id: 'hrozi', nadpis: 'Qué te arriesgas si lo cobras como servicio' },
  ],
  faq: [
    {
      otazka: '¿Puede el casero pedir al inquilino el fondo de reparaciones?',
      odpoved: 'Como anticipo por servicios, no. El fondo de reparaciones es una aportación del propietario a la administración del edificio, no un servicio ligado al uso del piso. Pero el casero sí puede tener en cuenta este coste suyo en la renta que pacte con el inquilino.',
    },
    {
      otazka: '¿Entra el seguro del edificio en la liquidación de servicios?',
      odpoved: 'No. El seguro del edificio forma parte de la administración del edificio, que paga el propietario. La ley de servicios no lo incluye entre los servicios y no va en la liquidación al inquilino. El casero solo puede reflejarlo en la renta.',
    },
    {
      otazka: '¿Puedo subir la renta al inquilino si la comunidad sube el fondo de reparaciones?',
      odpoved: 'Unilateralmente, solo según las reglas de subida de la renta. O bien según una cláusula de inflación u otra cláusula del contrato, o bien mediante una propuesta según el § 2249 del Código Civil, como máximo un 20 % en tres años y hasta el nivel de la renta comparable. Si no, solo cabe un acuerdo.',
    },
    {
      otazka: '¿Puede el inquilino reclamar el fondo de reparaciones que pagó en los anticipos?',
      odpoved: 'Puede intentarlo como restitución por enriquecimiento injusto. El plazo general de prescripción es de tres años desde que se enteró, como máximo diez años. Pero el juzgado examina lo que las partes pactaron realmente, no solo cómo llamaron al pago.',
    },
    {
      otazka: '¿Quién paga las revisiones del edificio, el inquilino o el casero?',
      odpoved: 'La ley de servicios dice expresamente que las revisiones de las instalaciones y elementos del edificio no son coste de servicios. Así que no puedes meterlas en los anticipos por servicios. Las revisiones son un coste del propietario y solo pueden reflejarse en el alquiler a través de la renta.',
    },
  ],
  zdroje: [
    '§ 2247, § 2249, § 2251 y § 2257 del Código Civil (Ley n.º 89/2012 Col.)',
    '§ 2 y § 3 de la Ley n.º 67/2013 Col., de servicios relacionados con el uso de viviendas',
    '§ 10 del Reglamento del Gobierno n.º 366/2013 Col., sobre la administración del edificio y del terreno',
    'Sentencia del Tribunal Supremo de 6 de noviembre de 2025, ref. 26 Cdo 331/2025',
    '§ 629, § 638 y § 2991 del Código Civil',
  ],
}

export default function CoNelzeUctovatNajemnikovi() {
  return (
    <>
      <Perex>
        Cada mes la comunidad de propietarios te manda un recibo de unos miles de coronas y apetece
        reenviárselo entero al inquilino como «servicios». Pero parte de ese dinero son costes que
        asume el propietario y no van en los anticipos del inquilino. No significa que tengas que
        pagarlos de tu bolsillo. Solo hay que tenerlos en la casilla correcta.
      </Perex>

      <Shrnuti>
        <li>El inquilino paga solo dos cosas: la renta y los anticipos por servicios (zálohy na služby). No puedes pedirle nada más.</li>
        <li>El fondo de reparaciones (fond oprav), los honorarios del administrador, el seguro del edificio, el impuesto sobre bienes inmuebles y las revisiones no son servicios.</li>
        <li>Estos costes puedes incluirlos legalmente en la renta. Lo mejor, al firmar el contrato.</li>
        <li>En 2025 el Tribunal Supremo confirmó que el fondo de reparaciones no es un servicio, pero puede formar parte de la renta (o subarriendo) pactada.</li>
        <li>Si lo cobras como servicio, te arriesgas a una disputa por la devolución y a una liquidación errónea.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="sluzby">Qué son servicios y qué son costes del propietario</H2>
      <P>
        Los servicios relacionados con el uso del piso los enumera el <Zakon>§ 3 de la Ley n.º 67/2013 Col.</Zakon> Son
        sobre todo:
      </P>
      <Seznam>
        <Polozka>el suministro de calefacción y el suministro centralizado de agua caliente,</Polozka>
        <Polozka>el suministro de agua y la evacuación de aguas residuales,</Polozka>
        <Polozka>el funcionamiento del ascensor,</Polozka>
        <Polozka>la iluminación y la limpieza de las zonas comunes del edificio,</Polozka>
        <Polozka>la retirada de aguas residuales y la limpieza de fosas sépticas,</Polozka>
        <Polozka>la recepción de la señal de radio y televisión,</Polozka>
        <Polozka>el funcionamiento y la limpieza de chimeneas,</Polozka>
        <Polozka>la recogida de residuos urbanos.</Polozka>
      </Seznam>
      <P>
        La lista es abierta, así que podéis pactar también otros servicios. Pero tiene que ser
        realmente un servicio que consume el inquilino, no un coste de la propiedad del edificio. La
        ley lo dice expresamente en el <Zakon>§ 2, letra d)</Zakon>: no son coste de
        servicios <strong>las revisiones de las instalaciones y elementos del edificio, la amortización
        del edificio y otras partidas similares</strong>.
      </P>
      <Tabulka
        hlavicka={['Servicio, puede ir en los anticipos', 'Coste del propietario, no va en los anticipos']}
        radky={[
          ['Calefacción y agua caliente', 'Aportación al fondo de reparaciones (para la administración del edificio)'],
          ['Agua fría y alcantarillado', 'Honorarios del administrador, retribución de la junta de la comunidad'],
          ['Ascensor (funcionamiento)', 'Seguro del edificio'],
          ['Limpieza e iluminación de las zonas comunes', 'Impuesto sobre bienes inmuebles'],
          ['Recogida de residuos', 'Revisiones, amortización, reparaciones del edificio'],
          ['Antena común, chimenea', 'Costes de elaboración y entrega de la liquidación'],
        ]}
      />
      <P>
        La última partida de la derecha también viene de la ley: según el <Zakon>§ 7, apartado 4, de la Ley n.º 67/2013 Col.</Zakon>,
        los costes de elaborar y entregar la liquidación no pueden incluirse en los costes de los
        servicios. Si pagas a una empresa por la liquidación, es un coste tuyo.
      </P>

      <H2 id="zakaz">Por qué no se puede «añadir a los anticipos»</H2>
      <P>
        Lo decisivo es el <Zakon>§ 2251 del Código Civil</Zakon>. El inquilino paga la renta y, junto
        con ella, los anticipos o los costes de los servicios que tú proporcionas. Y el apartado 2
        añade que <strong>el arrendador no puede exigir al inquilino otras prestaciones</strong>, ni en
        forma de aportación ni de ningún otro modo.
      </P>
      <P>
        Así que el inquilino solo puede pagarte dos categorías de dinero:
      </P>
      <Seznam>
        <Polozka>
          <strong>La <OdkazHeslo slug="najemne">renta</OdkazHeslo></strong> (nájemné), cuyo importe
          pactáis. Es tu dinero, no liquidas nada de ella y tributas por ella.
        </Polozka>
        <Polozka>
          <strong>Los <OdkazHeslo slug="zalohy-na-sluzby">anticipos por servicios</OdkazHeslo></strong>, que
          una vez al año liquidas según los costes reales. El saldo a favor lo devuelves, el pendiente
          lo cobras.
        </Polozka>
      </Seznam>
      <P>
        El fondo de reparaciones, la administración del edificio y el seguro no son consumo del
        inquilino, sino cuidado de un bien que es tuyo. A ello pertenece también tu obligación según
        el <Zakon>§ 2257 del Código Civil</Zakon> de mantener el piso y el edificio en estado apto para
        su uso. El inquilino solo paga el mantenimiento ordinario y
        las <OdkazClanek slug="drobne-opravy">pequeñas reparaciones</OdkazClanek>.
      </P>
      <P>
        El impuesto sobre bienes inmuebles lo paga por ley el propietario. Repercutirlo al inquilino
        como pago aparte no es posible por la misma razón que el fondo de reparaciones.
      </P>

      <H2 id="predpis">Cómo dividir el recibo de la comunidad</H2>
      <P>
        El recibo de anticipos de la comunidad o del administrador suele incluir ambas cosas a la vez.
        Una parte son aportaciones a la <OdkazHeslo slug="svj">administración del edificio</OdkazHeslo> según
        el <Zakon>§ 1180 del Código Civil</Zakon> y otra parte, anticipos por servicios.
        El <Zakon>Reglamento del Gobierno n.º 366/2013 Col.</Zakon> incluye expresamente el seguro del
        edificio entre los contratos que se celebran en el marco de la administración del edificio.
      </P>
      <Ramecek druh="priklad">
        <p>
          <strong>Recibo mensual de la comunidad: 4.200 CZK.</strong>
        </p>
        <p>
          <strong>Costes del propietario:</strong> fondo de reparaciones 1.800 + honorarios del
          administrador y de la junta 250 + seguro del edificio 150 = <strong>2.200 CZK</strong>. Estos
          corren de tu cuenta, 26.400 CZK al año.
        </p>
        <p>
          <strong>Servicios:</strong> calefacción 1.200 + agua 500 + ascensor 100 + limpieza 120 +
          iluminación y antena 80 = <strong>2.000 CZK</strong>. Estos son los anticipos que pides al
          inquilino y que le liquidas una vez al año.
        </p>
        <p>
          Si el inquilino paga 15.000 CZK de renta y 2.000 CZK de anticipos, todo cuadra. El fondo de
          reparaciones y la administración van dentro de la renta según tus propios cálculos. El
          inquilino tiene claro en el contrato qué paga.
        </p>
      </Ramecek>
      <P>
        Si la comunidad cambia los anticipos por servicios, puedes cambiar los anticipos del inquilino.
        Según el <Zakon>§ 4, apartado 4, de la Ley n.º 67/2013 Col.</Zakon> se puede en la medida que
        corresponda al cambio del precio del servicio o por otros motivos justificados, y como pronto
        desde el mes siguiente a la entrega de una notificación por escrito debidamente motivada. Esta
        regla no se aplica a la subida del fondo de reparaciones, porque no es un servicio. Cómo
        preparar la liquidación lo explica el artículo sobre
        la <OdkazClanek slug="vyuctovani-sluzeb">liquidación de servicios</OdkazClanek>.
      </P>

      <H2 id="soud">Qué dijo el Tribunal Supremo sobre el fondo de reparaciones</H2>
      <P>
        El Tribunal Supremo (Nejvyšší soud) trató el tema en su sentencia de 6 de noviembre de 2025,
        ref. <strong>26 Cdo 331/2025</strong>. Se trataba del subarriendo de un piso de cooperativa. Los
        subarrendatarios pagaban, además del subarriendo, unos anticipos en los que iban escondidos el
        fondo de reparaciones y los pagos a la cooperativa por el funcionamiento del edificio. Más tarde
        los reclamaron judicialmente y los juzgados de primera y segunda instancia les dieron la razón,
        argumentando que no se trataba de servicios.
      </P>
      <P>
        El Tribunal Supremo anuló esas sentencias y devolvió el asunto para un nuevo examen. De la
        fundamentación:
      </P>
      <Seznam>
        <Polozka>
          Los pagos al fondo de reparaciones y por el funcionamiento del edificio <strong>no son
          servicios</strong> en el sentido de la Ley n.º 67/2013 Col., aunque la lista de servicios sea
          abierta.
        </Polozka>
        <Polozka>
          Si las partes lo pactan, pueden <strong>formar parte del subarriendo</strong>, no de los pagos
          por servicios.
        </Polozka>
        <Polozka>
          Una denominación incorrecta en el contrato no significa por sí sola que el pacto sea nulo.
          Lo que decide es la voluntad real de las partes, es decir, si los subarrendatarios sabían que
          pagaban el fondo de reparaciones.
        </Polozka>
      </Seznam>
      <Ramecek druh="pozor">
        <p>
          La sentencia se refiere al subarriendo de un piso de cooperativa, donde las partes tienen más
          libertad contractual. En un alquiler normal de un piso de su propietario rige además la
          prohibición de otros pagos del § 2251 del Código Civil. Por eso no saques de la sentencia que
          «si se llama mal, no pasa nada». Lo que debes sacar es que el fondo de reparaciones no va en
          los servicios y que el camino seguro es tenerlo expresamente en la renta.
        </p>
      </Ramecek>

      <H2 id="najemne">Cómo reflejarlo legalmente en la renta</H2>
      <H3>En un contrato nuevo</H3>
      <P>
        En un contrato nuevo, el importe de la renta es cuestión de acuerdo. Calcula los costes anuales
        del propietario, es decir, el fondo de reparaciones, la administración, el seguro, el impuesto
        sobre bienes inmuebles y una reserva para reparaciones, y refléjalos en la cantidad que pides.
        Cómo llegar a una cifra razonable lo analiza el artículo sobre
        el <OdkazClanek slug="vyse-najemneho">importe de la renta</OdkazClanek>, y la rentabilidad la
        compruebas en
        la <OdkazKalkulacka slug="vynos-z-pronajmu">calculadora de rentabilidad del alquiler</OdkazKalkulacka>.
      </P>
      <Ramecek druh="vzor">
        <p>
          «La renta asciende a 15.000 CZK mensuales. La renta incluye también los costes del arrendador
          por la administración del edificio, en particular la aportación al fondo de reparaciones, los
          honorarios del administrador y el seguro del edificio. Además de la renta, el inquilino paga
          anticipos mensuales por servicios de 2.000 CZK, que el arrendador liquidará conforme a la Ley
          n.º 67/2013 Col.»
        </p>
      </Ramecek>
      <P>
        No tienes que desglosar los componentes de la renta en el contrato. Si lo haces, el inquilino
        tiene claro qué paga y evitas discusiones posteriores. Pero nunca pongas el fondo de
        reparaciones en la tabla de anticipos por servicios.
      </P>
      <H3>Durante el alquiler</H3>
      <P>
        Si la comunidad sube el fondo de reparaciones con el contrato en curso, no puedes simplemente
        sumar la diferencia a los anticipos. Quedan las vías para subir la renta:
      </P>
      <Seznam>
        <Polozka>
          <strong>Una cláusula en el contrato.</strong> Según el <Zakon>§ 2248 del Código Civil</Zakon> podéis
          pactar una subida anual de la renta, normalmente según la inflación. Por eso merece la pena
          tenerla.
        </Polozka>
        <Polozka>
          <strong>Una propuesta según el § 2249 del Código Civil.</strong> Si la subida no está pactada
          ni excluida, puedes proponer por escrito una subida hasta el nivel de la renta comparable en
          la zona, pero como máximo un 20 % en tres años y como pronto 12 meses después de la última
          subida.
        </Polozka>
        <Polozka>
          <strong>Tras obras según el § 2250 del Código Civil.</strong> Si las obras mejoran de forma
          duradera el piso o el edificio o ahorran energía, podéis acordar una subida de como máximo
          el 10 % de los costes razonablemente invertidos al año.
        </Polozka>
        <Polozka>
          <strong>Un acuerdo.</strong> Explica al inquilino qué ha cambiado y firmad
          una <OdkazClanek slug="dodatek-ke-smlouve"> adenda</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        El procedimiento detallado, con los plazos, lo tienes en el artículo sobre
        la <OdkazClanek slug="zvyseni-najmu">subida de la renta</OdkazClanek>.
      </P>

      <H2 id="hrozi">Qué te arriesgas si lo cobras como servicio</H2>
      <Seznam>
        <Polozka>
          <strong>Derecho a la devolución.</strong> Lo que el inquilino pagó sin causa legal puede
          reclamarlo como enriquecimiento injusto según el <Zakon>§ 2991 del Código Civil</Zakon>. El
          plazo de prescripción es de tres años desde que se enteró o debió enterarse, pero como máximo
          diez años desde el enriquecimiento. En caso de enriquecimiento doloso, hasta quince años
          (<Zakon>§ 629 y § 638 del Código Civil</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Liquidación errónea.</strong> La liquidación de servicios (vyúčtování služeb) debe
          recoger los costes reales de cada servicio. El fondo de reparaciones no pinta nada en ella y
          el inquilino puede presentar objeciones a la liquidación según el § 8 de la Ley n.º 67/2013 Col.
        </Polozka>
        <Polozka>
          <strong>Lío con los impuestos.</strong> El dinero para el fondo de reparaciones es ingreso
          tuyo del alquiler, y el fondo de reparaciones que pagas a la comunidad es gasto tuyo. Si lo
          tienes entre los anticipos, es fácil liarse en la declaración. Cómo se deduce el fondo de
          reparaciones lo explica el artículo sobre
          los <OdkazClanek slug="vydaje-z-pronajmu">gastos reales del alquiler</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Si hasta ahora cobrabas el fondo de reparaciones en los anticipos, corrígelo a partir del
        próximo periodo de liquidación. Acuerda con el inquilino una adenda en la que el importe total
        no cambie y solo el fondo de reparaciones pase de los anticipos a la renta. El inquilino no paga
        nada más y tú tienes el contrato en regla.
      </P>

      <Ramecek druh="housio">
        <p>
          En Housio cada pago mensual tiene un desglose con la renta y los anticipos por separado. La
          liquidación anual de servicios cuenta luego solo con los anticipos y sale como documento para
          el inquilino, incluido el nuevo anticipo recomendado para el año siguiente.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 de diciembre de 2026" zdroje={META.zdroje} />
    </>
  )
}
