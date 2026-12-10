import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'zavady-a-opravy',
  nadpis: 'Averías en un piso alquilado en Chequia: qué reparas tú, en qué plazo y qué paga el inquilino',
  perex: 'Gotea el termo, no funciona la calefacción, se ha rajado una baldosa. Quién organiza la reparación, quién la paga y con qué rapidez tienes que actuar. Qué dice el Código Civil sobre la obligación de mantenimiento, la rebaja de la renta, las emergencias y la entrada en el piso, y cómo documentarlo todo.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'kdo', nadpis: 'Quién repara qué' },
    { id: 'oznameni', nadpis: 'Cómo y cuándo debe avisar el inquilino de una avería' },
    { id: 'lhuta', nadpis: 'En qué plazo tienes que reparar' },
    { id: 'nekonas', nadpis: 'Si no reparas: reparación por el inquilino y rebaja' },
    { id: 'havarie', nadpis: 'Emergencias y entrada en el piso' },
    { id: 'zavinil', nadpis: 'Cuando la avería la causó el inquilino' },
    { id: 'dokumentace', nadpis: 'Comunicación y documentación' },
  ],
  faq: [
    {
      otazka: '¿En qué plazo debe el casero reparar una avería en el piso?',
      odpoved: 'La ley no fija un plazo concreto. El casero subsana el defecto «en un plazo razonable» después de que el inquilino se lo haya comunicado. Qué es razonable depende de la avería: una calefacción que no funciona en enero no es lo mismo que una baldosa rajada en el balcón.',
    },
    {
      otazka: '¿Puede el inquilino reparar la avería por su cuenta y mandarme la factura?',
      odpoved: 'Sí, si tras avisar el casero no la subsanó sin demora injustificada y debidamente. Entonces puede subsanar el defecto él mismo y pedir el reembolso de los costes justificados o una rebaja de la renta. No vale para defectos no esenciales ni para defectos que el inquilino no comunicó a tiempo.',
    },
    {
      otazka: '¿Puede el inquilino descontarse la reparación de la renta?',
      odpoved: 'Puede compensar su derecho con la renta, como máximo hasta el importe de una mensualidad. Debe ejercer el derecho en seis meses desde que descubrió o pudo descubrir el defecto; si no, el juzgado no se lo reconocerá si el casero lo objeta.',
    },
    {
      otazka: '¿Puedo entrar en el piso sin el inquilino en caso de emergencia?',
      odpoved: 'La ley dice que no hace falta aviso previo cuando es necesario evitar un daño o hay peligro en la demora. Aun así, intenta localizar al inquilino y entra en el piso idealmente con un testigo. En una emergencia grave, llama a los bomberos.',
    },
    {
      otazka: '¿Quién paga una reparación que causó el inquilino?',
      odpoved: 'El inquilino. Los daños de los que es responsable debe repararlos él. Si no lo hace, los repara el casero a costa del inquilino. El importe no pagado el casero puede descontarlo de la fianza al terminar el alquiler.',
    },
  ],
  zdroje: [
    '§ 2208, § 2210, § 2219, § 2235, § 2257, § 2264 a § 2267 y § 2269 del Código Civil (Ley n.º 89/2012 Col.)',
    'Reglamento del Gobierno n.º 308/2015 Col., en la redacción del Reglamento n.º 493/2025 Col.',
  ],
}

export default function ZavadyAOpravy() {
  return (
    <>
      <Perex>
        Una llamada el sábado por la noche: «Nos gotea el termo.» O un correo el lunes: «No funciona
        el enchufe de la cocina.» Las averías forman parte del alquiler y no se pueden evitar. Lo que
        sí se puede es saber de antemano qué te toca a ti y qué al inquilino, con qué rapidez tienes
        que actuar y qué pasa si no lo haces.
      </Perex>

      <Shrnuti>
        <li>El piso y el edificio los mantienes tú en estado apto para su uso. El inquilino paga solo el mantenimiento ordinario y las pequeñas reparaciones (drobné opravy).</li>
        <li>El inquilino debe avisar de la avería: si es urgente, de inmediato; las demás, sin demora injustificada.</li>
        <li>Tienes que reparar en un plazo razonable. Si no lo haces, el inquilino puede repararlo él a tu cuenta o pedir una rebaja.</li>
        <li>Lo que rompió el inquilino lo repara él, o lo reparas tú a su costa.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="kdo">Quién repara qué</H2>
      <P>
        La regla está en el <Zakon>§ 2257</Zakon> del Código Civil. Durante el alquiler, el arrendador
        mantiene el piso y el edificio en estado apto para su uso. El inquilino hace y
        paga <strong>solo</strong> el mantenimiento ordinario y las pequeñas reparaciones relacionadas
        con el uso del piso. Todo lo demás es tuyo.
      </P>
      <Tabulka
        hlavicka={['Quién', 'Qué', 'Ejemplos']}
        radky={[
          ['Inquilino', 'mantenimiento ordinario', 'pintar, limpiar desagües, cambiar la pila del detector de humo, limpiar la campana'],
          ['Inquilino', 'pequeñas reparaciones según la lista del reglamento', 'manillas, cerraduras, interruptores, enchufes, sifones, grifos y duchas'],
          ['Inquilino', 'otras reparaciones de hasta 1.500 CZK', 'reparación del lavavajillas o la lavadora, si cuesta hasta el límite'],
          ['Tú', 'todo lo que pase de ahí', 'cambio del termo, reparación de instalaciones, radiadores, ventanas, reparación de más de 1.500 CZK'],
          ['Tú', 'pequeñas reparaciones por encima del tope anual', 'lo que supere 150 CZK por m² de superficie útil al año'],
        ]}
      />
      <P>
        Los límites rigen desde el 1 de enero de 2026 según el Reglamento del Gobierno n.º 308/2015 Col.
        en la redacción de la reforma n.º 493/2025 Col. Qué es exactamente una pequeña reparación, cómo
        se calcula el tope anual y por qué los radiadores nunca le tocan al inquilino lo analizamos en
        el artículo sobre las <OdkazClanek slug="drobne-opravy">pequeñas reparaciones</OdkazClanek>.
      </P>
      <Ramecek druh="pozor">
        <p>
          Con el contrato no le cargas más al inquilino. Los pactos que recortan los derechos del
          inquilino de una vivienda no se tienen en cuenta (<Zakon>§ 2235, apartado 1</Zakon>). La frase
          «el inquilino paga todas las reparaciones» no vale, y las reparaciones fuera del marco legal
          las sigues pagando tú.
        </p>
      </Ramecek>

      <H2 id="oznameni">Cómo y cuándo debe avisar el inquilino de una avería</H2>
      <P>
        El inquilino tiene por ley la obligación de avisar de las averías (<Zakon>§ 2264, apartado 1</Zakon>):
      </P>
      <Seznam>
        <Polozka>
          un daño o defecto que hay que subsanar sin demora lo comunica <strong>de inmediato</strong>.
          Típicamente, sale agua, hay una fuga de gas, chispea la electricidad,
        </Polozka>
        <Polozka>
          otro defecto que impide vivir con normalidad lo comunica <strong>sin demora injustificada</strong>.
        </Polozka>
      </Seznam>
      <P>
        Ante un defecto urgente, el inquilino debe además hacer lo que razonablemente se puede esperar
        de él para que no se produzcan más daños: cerrar el agua, bajar el automático. Los costes
        razonablemente invertidos se los reembolsas, salvo que la avería la causara él mismo
        (<Zakon>§ 2264, apartado 2</Zakon>).
      </P>
      <P>
        Avisar tarde tiene consecuencias para el inquilino. Quien no comunica un defecto sin demora
        injustificada después de que, con la diligencia debida, pudiera haberlo descubierto, no tiene
        derecho al reembolso de los costes. Y si luego lo repara él mismo, tampoco tiene derecho a una
        rebaja de la renta (<Zakon>§ 2265, apartado 3</Zakon>).
      </P>
      <P>
        La ley no prescribe de qué forma hay que avisar del defecto. Por eso pon en el contrato dónde
        y cómo: un correo con foto para las averías normales, el teléfono para las emergencias. Así
        podrás demostrar más adelante cuándo te enteraste de la avería.
      </P>

      <H2 id="lhuta">En qué plazo tienes que reparar</H2>
      <P>
        El arrendador subsana el daño o defecto «en un plazo razonable» después de que el inquilino se
        lo haya comunicado (<Zakon>§ 2265, apartado 1</Zakon>). La ley no da un plazo fijo en días. Lo
        razonable se valora según cuánto limita la avería la vida en el piso y con qué rapidez se puede
        reparar de forma realista.
      </P>
      <Tabulka
        hlavicka={['Avería', 'Reacción razonable']}
        radky={[
          ['Fuga de agua o de gas, sin electricidad en todo el piso', 'de inmediato, ese mismo día'],
          ['No funciona la calefacción o el agua caliente en invierno', 'en días, no en semanas'],
          ['Nevera o lavadora averiada, cocina que no funciona', 'en cuestión de días o de pocas semanas'],
          ['Defecto estético, baldosa rajada, ventana que roza', 'tranquilamente en semanas, previo acuerdo'],
        ]}
      />
      <P>
        La tabla es una orientación práctica, no una norma legal. Si el técnico no tiene fecha o hay
        que esperar una pieza, díselo por escrito al inquilino. Lo razonable lo valora el juzgado según
        las circunstancias, y un esfuerzo documentado por reparar rápido juega a tu favor.
      </P>
      <H3>Las reparaciones necesarias el inquilino debe tolerarlas</H3>
      <P>
        Una reparación que no se puede aplazar hasta después de terminar el alquiler debe tolerarla el
        inquilino, aunque le cause molestias (<Zakon>§ 2210, apartado 1</Zakon>). Pero si dura un tiempo
        desproporcionado o dificulta el uso más de lo habitual, el inquilino tiene derecho a una rebaja
        de la renta según la duración y el alcance de la reparación (<Zakon>§ 2210, apartado 2</Zakon>).
        Así que reformar el baño durante tres semanas normalmente no pasa sin rebaja.
      </P>

      <H2 id="nekonas">Si no reparas: reparación por el inquilino y rebaja</H2>
      <P>
        Si no subsanas el defecto sin demora injustificada y debidamente, el inquilino puede subsanarlo
        él mismo y pedir el reembolso de los costes justificados o, en su caso, una rebaja de la renta.
        Esto no vale cuando el defecto no es esencial (<Zakon>§ 2265, apartado 2</Zakon>).
      </P>
      <Seznam>
        <Polozka>
          <strong>Compensación con la renta.</strong> Lo que el inquilino te reclama puede compensarlo
          con la renta, como máximo hasta el importe de la renta de un mes (<Zakon>§ 2208, apartado 2</Zakon>).
          Así que no esperes recibir la renta completa tras una avería sin resolver.
        </Polozka>
        <Polozka>
          <strong>Plazo de seis meses.</strong> El inquilino debe ejercer el derecho en seis meses desde
          que descubrió o pudo descubrir el defecto. Si lo hace más tarde y tú lo objetas, el juzgado no
          se lo reconocerá (<Zakon>§ 2208, apartado 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Resolución sin plazo de preaviso.</strong> Si no subsanas el defecto ni siquiera en un
          plazo adicional, el inquilino no lo causó y se trata de un incumplimiento grave de tus
          obligaciones, puede resolver el alquiler sin plazo de preaviso (<Zakon>§ 2266</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          En noviembre el inquilino avisa de que el termo no funciona. Tú lo vas aplazando dos semanas.
          El inquilino llama a un fontanero, la reparación cuesta 4.800 CZK y de la renta de 15.000 CZK
          paga solo 10.200 CZK, explicando que se ha compensado la reparación. La reparación supera los
          1.500 CZK y el termo no es una pequeña reparación según la lista, así que te toca a ti. El
          inquilino avisó a tiempo y tú no actuaste. La compensación es correcta y lo más probable es
          que perdieras el pleito.
        </p>
      </Ramecek>
      <P>
        La rebaja de la renta no tiene en la ley un porcentaje fijo. Decide cuánto y durante cuánto
        tiempo limita el defecto la vida en el piso. Lo más barato es acordarla tú mismo y tener el
        acuerdo por escrito, por ejemplo en un correo.
      </P>

      <H2 id="havarie">Emergencias y entrada en el piso</H2>
      <P>
        Normalmente tienes que avisar al inquilino de una visita o una reparación con antelación
        razonable. Entonces debe permitirte, en la medida necesaria, la visita y el acceso para la
        reparación o el mantenimiento (<Zakon>§ 2219, apartado 1</Zakon>). No hace falta aviso previo
        cuando es necesario evitar un daño o hay peligro en la demora. Si las reparaciones causan al
        inquilino molestias más que insignificantes, tiene derecho a una rebaja
        (<Zakon>§ 2219, apartado 2</Zakon>).
      </P>
      <Seznam cislovany>
        <Polozka>Llama al inquilino. Aunque el aviso no sea necesario, su presencia es lo más seguro para ambas partes.</Polozka>
        <Polozka>Si no lo localizas y sale agua del piso o huele a gas, llama a los bomberos o al servicio de urgencias del suministrador.</Polozka>
        <Polozka>Si entras en el piso solo, llévate un testigo, por ejemplo un vecino, y limítate a lo imprescindible.</Polozka>
        <Polozka>Fotografíalo todo y escribe enseguida al inquilino qué pasó, cuándo estuviste en el piso y qué hiciste.</Polozka>
      </Seznam>
      <P>
        Fuera de una emergencia, no entres en el piso sin el consentimiento del inquilino, aunque
        tengas llaves. Mientras dura el alquiler, el piso es su hogar. Ayuda también
        el <Zakon>§ 2269</Zakon>: si el inquilino va a estar fuera más de dos meses y el piso será de
        difícil acceso, debe comunicártelo y designar a una persona que garantice la entrada en caso de
        necesidad. Si no designa a nadie, esa persona es el arrendador.
      </P>
      <P>
        Ante una emergencia, merece la pena revisar el <OdkazHeslo slug="pojisteni-nemovitosti">seguro
        del inmueble</OdkazHeslo>. Una inundación al vecino o una tubería rota suelen estar cubiertas,
        pero la aseguradora querrá fotos y un aviso rápido.
      </P>

      <H2 id="zavinil">Cuando la avería la causó el inquilino</H2>
      <P>
        Un lavabo roto por la caída de un frasco, un agujero quemado en la encimera, un desagüe atascado
        de grasa. No son defectos que tengas que reparar tú. Los daños de los que es responsable el
        inquilino debe repararlos él. Si no lo hace, los reparas tú a su costa (<Zakon>§ 2267</Zakon>).
      </P>
      <Seznam>
        <Polozka>Primero pide por escrito al inquilino que repare el daño y dale un plazo razonable.</Polozka>
        <Polozka>Si no actúa, encarga la reparación y mándale la factura con un requerimiento de pago.</Polozka>
        <Polozka>
          Lo que no pague puedes descontarlo al terminar el alquiler de
          la <OdkazHeslo slug="jistota">fianza</OdkazHeslo> (jistota). Más en el artículo sobre
          la <OdkazClanek slug="jistota-kauce">fianza y su devolución</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Ojo con la diferencia entre un daño y el <OdkazHeslo slug="bezne-opotrebeni">desgaste normal</OdkazHeslo>.
        Si la lavadora deja de funcionar tras diez años, el inquilino no tiene la culpa y la nueva la
        compras tú. Quién tiene la culpa de la avería se prueba en el pleito. Sin fotos del estado del
        piso al entrar, es tu palabra contra la suya.
      </P>

      <H2 id="dokumentace">Comunicación y documentación</H2>
      <P>
        La mayoría de las disputas por reparaciones no surgen por el dinero, sino porque cada parte
        recuerda de otra manera quién dijo qué y cuándo. Unos cuantos hábitos que te ahorrarán nervios:
      </P>
      <Seznam>
        <Polozka>
          <strong>Responde enseguida, aunque aún no tengas solución.</strong> «Gracias, lo tengo, mañana
          llamo al fontanero» es una prueba de que actúas.
        </Polozka>
        <Polozka>
          <strong>Acuerda las citas por escrito.</strong> Un SMS o un correo con la fecha y la hora de
          llegada del técnico cumple el aviso previo del § 2219.
        </Polozka>
        <Polozka>
          <strong>Guarda las facturas y las fotos de antes y después de la reparación.</strong> Te
          servirán en una disputa por la fianza y también para los impuestos, porque las reparaciones
          que pagas tú son fiscalmente deducibles si aplicas gastos reales. Más en el artículo sobre
          los <OdkazClanek slug="dane-z-pronajmu">impuestos del alquiler</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>En las pequeñas reparaciones, vigila el tope anual.</strong> Cuando el inquilino paga
          su tercera pequeña reparación del año, necesitas saber cuánto ha pagado ya.
        </Polozka>
        <Polozka>
          <strong>Una avería que se repite, resuélvela de raíz.</strong> La tercera reparación del mismo
          termo en un año es una señal para cambiarlo, no para otra reparación.
        </Polozka>
      </Seznam>
      <P>
        El procedimiento para avisar de defectos, el acceso al piso y las pequeñas reparaciones ponlos
        en el contrato. Qué más no puede faltar en él lo encontrarás en el artículo sobre
        el <OdkazClanek slug="najemni-smlouva">contrato de arrendamiento</OdkazClanek>. Un capítulo
        aparte de las averías es el moho, al que dedicamos el
        artículo <OdkazClanek slug="plisen-v-byte">Moho en un piso alquilado</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          En Housio anotas en cada piso los gastos con su factura y categoría, así que sabes cuánto te
          han costado las reparaciones. En el inmueble guardas documentos y notas con tareas, por
          ejemplo «encargar al deshollinador», y en la pestaña de revisiones ves cuándo toca el
          siguiente control.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 de diciembre de 2026" zdroje={META.zdroje} />
    </>
  )
}
