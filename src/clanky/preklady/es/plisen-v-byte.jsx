import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'plisen-v-byte',
  nadpis: 'Moho en un piso alquilado en Chequia: quién tiene la culpa y cómo resolverlo',
  perex: 'El moho es una de las disputas más frecuentes entre casero e inquilino. Unas veces la culpa es del edificio y otras, de la forma de vivir. Cómo saber de qué caso se trata, qué dice la ley, cómo documentar el moho y cómo evitar una disputa por la fianza.',
  tema: 'provoz',
  datum: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'pricina', nadpis: 'De dónde sale el moho' },
    { id: 'kdo', nadpis: 'Quién responde por él' },
    { id: 'oznameni', nadpis: 'El inquilino debe avisar del moho' },
    { id: 'dokumentace', nadpis: 'Cómo documentar el moho' },
    { id: 'sleva', nadpis: 'Rebaja de la renta y reparación a tu cuenta' },
    { id: 'kauce', nadpis: 'El moho y la disputa por la fianza' },
    { id: 'prevence', nadpis: 'Prevención y qué poner en el contrato' },
  ],
  faq: [
    {
      otazka: '¿Quién paga la eliminación del moho en un piso alquilado?',
      odpoved: 'Depende de la causa. Si el moho surgió por un defecto del piso o del edificio, por ejemplo filtraciones, ventanas que no cierran bien o un puente térmico, lo elimina el casero. Si surgió por un mal uso, típicamente un piso poco ventilado y poco caldeado, las consecuencias las asume el inquilino.',
    },
    {
      otazka: '¿Puede el inquilino pedir una rebaja de la renta por el moho?',
      odpoved: 'Sí, si se trata de un defecto esencial que debe subsanar el casero, el inquilino lo comunicó a tiempo y el casero no lo subsanó sin demora injustificada y debidamente. Si el inquilino no comunicó el defecto sin demora injustificada, pierde el derecho al reembolso de los costes.',
    },
    {
      otazka: '¿Puedo descontar dinero de la fianza por el moho?',
      odpoved: 'Solo si el responsable del moho es el inquilino y causó un daño que va más allá del desgaste normal. Tienes que poder demostrarlo, idealmente con un acta de entrega con fotos de la entrada y de la salida. El moho por un defecto del edificio no se puede descontar de la fianza.',
    },
    {
      otazka: '¿Y si el moho lo causa un defecto en las zonas comunes del edificio?',
      odpoved: 'Frente al inquilino lo resuelves tú, porque tú respondes ante él del estado del piso. Pero la reparación del tejado, la fachada o las bajantes tienes que conseguirla de la comunidad de propietarios o del administrador del edificio. Avísales por escrito y adjunta fotos.',
    },
    {
      otazka: '¿Basta con pintar el moho con pintura antimoho?',
      odpoved: 'Como primeros auxilios, sí; como solución, no. Si la causa persiste, el moho volverá. Primero averigua de dónde viene la humedad y solo después repara y pinta. Con un moho que se repite merece la pena que lo valore un experto.',
    },
  ],
  zdroje: [
    '§ 2208, § 2219, § 2254, § 2257, § 2264, § 2265, § 2267 y § 2293 del Código Civil (Ley n.º 89/2012 Col.)',
    'folleto del Defensor del Pueblo checo «Plíseň v bytě a jiné (stavební) závady» (Moho en el piso y otros defectos (de construcción))',
  ],
}

export default function PlisenVByte() {
  return (
    <>
      <Perex>
        El inquilino te manda la foto de una esquina negra en el dormitorio y te pregunta cuándo vas a
        venir a arreglarlo. Tú piensas que bastaría con ventilar más. ¿Quién tiene razón? A veces él,
        a veces tú y a menudo un poco los dos. El moho no es cuestión de opinión, sino de causa. Y esa
        causa hay que averiguarla antes de empezar a discutir por dinero.
      </Perex>

      <Shrnuti>
        <li>El moho por un defecto del piso o del edificio (filtraciones, ventanas que no cierran bien, puente térmico) te toca a ti.</li>
        <li>El moho por un mal uso (poca ventilación y calefacción, tender la ropa dentro) le toca al inquilino.</li>
        <li>El inquilino debe avisar del defecto sin demora injustificada; si no, pierde el reembolso de los costes y, en su caso, también la rebaja.</li>
        <li>Sin fotos y sin acta de entrega perderás cualquier disputa por la fianza.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="pricina">De dónde sale el moho</H2>
      <P>
        El moho necesita humedad. Esta entra en el piso por dos vías: desde fuera, por el estado del
        edificio, o desde dentro, por cómo se vive en el piso. El Defensor del Pueblo checo (veřejný
        ochránce práv) lo resume igual en su folleto: la causa suelen ser tanto defectos de
        construcción como un uso incorrecto del piso.
      </P>
      <Tabulka
        hlavicka={['Defecto del piso o del edificio', 'Forma de uso']}
        radky={[
          ['filtraciones por el tejado, el balcón o desde el vecino', 'poca ventilación, sobre todo en invierno'],
          ['juntas defectuosas alrededor de las ventanas, tuberías con fugas', 'calefacción insuficiente, calefacción apagada en parte del piso'],
          ['puentes térmicos, mal aislamiento del edificio', 'tender la ropa dentro del piso sin ventilar'],
          ['muros húmedos, aislamiento de los cimientos dañado', 'muebles pegados a un muro exterior frío'],
          ['ventilación del baño que no funciona', 'cocinar y ducharse sin extracción'],
        ]}
      />
      <P>
        Unas cuantas pistas que ayudan a intuir la causa incluso antes de llamar a un experto:
      </P>
      <Seznam>
        <Polozka>
          <strong>Dónde está el moho.</strong> Una esquina de un muro exterior, el derrame de las
          ventanas o un punto bajo el techo en el último piso apuntan más bien a un puente térmico o a
          filtraciones. El moho detrás de un armario o donde se tiende la ropa apunta más bien al uso.
        </Polozka>
        <Polozka>
          <strong>Si ya había estado antes en el piso.</strong> Si aparece con cada inquilino en el
          mismo sitio, el problema está probablemente en el edificio.
        </Polozka>
        <Polozka>
          <strong>Si ha cambiado algo en el piso.</strong> Unas ventanas nuevas de PVC sin ventilar o
          unas rejillas de ventilación tapadas pueden convertir un piso antes seco en uno húmedo.
        </Polozka>
        <Polozka>
          <strong>Cómo se vive en el piso.</strong> Cuatro personas en un estudio (1+kk) con un
          tendedero en el salón generan más humedad que una persona que solo va a dormir.
        </Polozka>
      </Seznam>

      <H2 id="kdo">Quién responde por él</H2>
      <P>
        La base está en el <Zakon>§ 2257</Zakon> del Código Civil. Durante el alquiler, el arrendador
        mantiene el piso y el edificio en estado apto para su uso. El inquilino hace y paga solo el
        mantenimiento ordinario y las pequeñas reparaciones relacionadas con el uso del piso.
      </P>
      <H3>Moho por un defecto del piso o del edificio</H3>
      <P>
        Si el moho lo causan filtraciones, un puente térmico o una ventana que no cierra bien, se trata
        de un defecto que debes subsanar tú, y en un plazo razonable después de que el inquilino te lo
        haya comunicado (<Zakon>§ 2265, apartado 1</Zakon>). Si la causa está en las zonas comunes del
        edificio, por ejemplo en el tejado o la fachada, frente al inquilino sigues respondiendo tú.
        Pero la reparación tienes que conseguirla de la{' '}
        <OdkazHeslo slug="svj">comunidad de propietarios</OdkazHeslo> (SVJ) o del administrador del
        edificio.
      </P>
      <H3>Moho por un mal uso</H3>
      <P>
        El inquilino debe usar el piso debidamente y conforme al contrato (<Zakon>§ 2255</Zakon>). Si el
        moho surgió porque no ventilaba ni caldeaba el piso, se trata de un daño del que responde él.
        Debe repararlo él mismo. Si no lo hace, lo reparas tú a su costa (<Zakon>§ 2267</Zakon>).
      </P>
      <Ramecek druh="pozor">
        <p>
          Muchos casos son mitad y mitad. El piso tiene un punto débil junto a la ventana y además el
          inquilino ventila poco. Sin una cosa o la otra, el moho no habría aparecido. Aquí compensa más
          un acuerdo que una disputa: tú reparas el punto débil, el inquilino ajusta la ventilación y el
          coste de pintar os lo repartís.
        </p>
      </Ramecek>

      <H2 id="oznameni">El inquilino debe avisar del moho</H2>
      <P>
        El inquilino tiene la obligación de comunicar el defecto directamente por ley (<Zakon>§ 2264, apartado 1</Zakon>):
      </P>
      <Seznam>
        <Polozka>
          un defecto que hay que subsanar sin demora, por ejemplo una filtración, lo
          comunica <strong>de inmediato</strong>,
        </Polozka>
        <Polozka>
          otro defecto que impide vivir con normalidad lo comunica <strong>sin demora injustificada</strong>.
        </Polozka>
      </Seznam>
      <P>
        Ante una filtración, debe además hacer lo que razonablemente se puede esperar para que no se
        produzcan más daños. Por ejemplo, poner un cubo bajo el techo que gotea y llamarte. Esos costes
        se los reembolsas, si no causó él el defecto (<Zakon>§ 2264, apartado 2</Zakon>).
      </P>
      <P>
        ¿Y si el inquilino calla? Si no comunicó el defecto sin demora injustificada después de que,
        con la diligencia debida, pudiera haberlo descubierto, no tiene derecho al reembolso de los
        costes. Y si luego lo subsana él mismo, tampoco tiene derecho a una rebaja de la renta
        (<Zakon>§ 2265, apartado 3</Zakon>). Un moho que se extendió en silencio por la pared durante
        un año le toca, al menos en parte, a él, aunque su causa fuera un defecto del edificio.
      </P>

      <H2 id="dokumentace">Cómo documentar el moho</H2>
      <P>
        Una disputa por moho se decide según quién tenga mejores pruebas. En cuanto te enteres del moho:
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Acuerda una visita.</strong> Si la anuncias con antelación razonable, el inquilino debe
          permitírtela en la medida necesaria, igual que el acceso para una reparación
          (<Zakon>§ 2219, apartado 1</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Haz fotos con fecha.</strong> La habitación entera, para que se vea dónde está el
          moho, y un detalle con algo que sirva de escala. Fotografía también el entorno: el
          tendedero, los muebles junto a la pared, el estado de las ventanas, las rejillas de
          ventilación.
        </Polozka>
        <Polozka>
          <strong>Mide la humedad.</strong> Un higrómetro doméstico normal no prueba nada por sí solo,
          pero medir repetidamente a la misma hora da una idea de cómo se vive en el piso.
        </Polozka>
        <Polozka>
          <strong>Apunta lo que os dijisteis.</strong> Un correo breve tras la visita: qué viste, qué
          harás tú, qué debe hacer el inquilino y para cuándo. Un rastro por escrito vale más que el
          mejor de los recuerdos.
        </Polozka>
        <Polozka>
          <strong>Con un moho que se repite, llama a un experto.</strong> Un estudio técnico de
          construcción o una imagen termográfica muestran los puentes térmicos y las filtraciones.
          Cuesta dinero, pero en una disputa pesa más que tu foto o que lo que afirme el inquilino.
        </Polozka>
      </Seznam>
      <P>
        Pero el documento más valioso surge antes de que haya moho. Es
        el <OdkazClanek slug="predavaci-protokol">acta de entrega</OdkazClanek> con fotos de la
        entrada. Si en ella tienes esquinas limpias y derrames secos, tienes la prueba de en qué estado
        recibió el piso el inquilino.
      </P>

      <H2 id="sleva">Rebaja de la renta y reparación a tu cuenta</H2>
      <P>
        Si se trata de un defecto que debes subsanar tú y no lo subsanas sin demora injustificada y
        debidamente, el inquilino puede subsanarlo él mismo y pedir el reembolso de los costes
        justificados o, en su caso, una rebaja de la renta. Esto no vale si el defecto no es esencial
        (<Zakon>§ 2265, apartado 2</Zakon>). El procedimiento general ante defectos comunicados está en
        el artículo sobre <OdkazClanek slug="zavady-a-opravy">averías y reparaciones</OdkazClanek>.
      </P>
      <Seznam>
        <Polozka>
          <strong>Compensación.</strong> El inquilino puede compensar lo que te reclama con la renta,
          como máximo hasta el importe de una mensualidad (<Zakon>§ 2208, apartado 2</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Seis meses.</strong> El inquilino debe ejercer el derecho en seis meses desde que
          descubrió o pudo descubrir el defecto. Si no llega a tiempo y tú objetas que lo ejerce tarde,
          el juzgado no se lo reconocerá (<Zakon>§ 2208, apartado 3</Zakon>).
        </Polozka>
        <Polozka>
          <strong>Importe de la rebaja.</strong> Para las viviendas, la ley no fija un porcentaje. Depende
          de cuánto limita el defecto la vida en el piso: no es lo mismo moho en una esquina del baño que
          un dormitorio inhabitable.
        </Polozka>
        <Polozka>
          <strong>Caso extremo.</strong> Si no subsanas el defecto ni siquiera en un plazo adicional y se
          trata de un incumplimiento grave de tus obligaciones, el inquilino puede resolver el alquiler
          sin plazo de preaviso (<Zakon>§ 2266</Zakon>).
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          La renta es de 16.000 CZK. En enero el inquilino avisa de moho en el dormitorio bajo el
          tejado, porque hay filtraciones. La reparación del tejado la esperas de la comunidad durante
          tres meses y mientras tanto el dormitorio casi no se puede usar. Un acuerdo razonable sería,
          por ejemplo, una rebaja de 2.000 CZK al mes hasta la reparación, es decir, 6.000 CZK. Ponerse
          de acuerdo y tenerlo en un correo sale más barato que esperar a ver si el inquilino empieza a
          descontárselo de la renta por su cuenta.
        </p>
      </Ramecek>

      <H2 id="kauce">El moho y la disputa por la fianza</H2>
      <P>
        Al terminar el alquiler devuelves la <OdkazHeslo slug="jistota">fianza</OdkazHeslo> (jistota) y
        descuentas de ella lo que el inquilino te deba del alquiler (<Zakon>§ 2254, apartado 2</Zakon>).
        El inquilino debe devolverte el piso en el estado en que lo recibió, salvo el desgaste normal y
        los defectos que debías subsanar tú (<Zakon>§ 2293, apartado 1</Zakon>).
      </P>
      <P>
        De ahí salen dos reglas:
      </P>
      <Seznam>
        <Polozka>
          <strong>El moho por un defecto del edificio no lo descuentas de la fianza.</strong> Es un
          defecto que debías subsanar tú, y la ley lo excluye expresamente.
        </Polozka>
        <Polozka>
          <strong>El moho por una ventilación descuidada sí puedes descontarlo,</strong> pero solo si
          puedes demostrar tres cosas: que no estaba al entrar, que surgió por el uso y cuánto costó
          eliminarlo. Es decir, el acta con fotos, el registro de la visita y la factura.
        </Polozka>
      </Seznam>
      <P>
        Una pintura desgastada tras años de vida en el piso es <OdkazHeslo slug="bezne-opotrebeni">desgaste
        normal</OdkazHeslo>. Un moho que el inquilino no resolvió ni comunicó durante años, ya no. Qué
        descontar de la fianza y cómo lo explicamos en detalle en el artículo sobre
        la <OdkazClanek slug="jistota-kauce">fianza</OdkazClanek>.
      </P>

      <H2 id="prevence">Prevención y qué poner en el contrato</H2>
      <H3>Qué puedes hacer tú</H3>
      <Seznam>
        <Polozka>Haz revisar y reparar los puntos débiles conocidos antes de que entre el siguiente inquilino.</Polozka>
        <Polozka>Vigila la ventilación del baño y la cocina. Un extractor que funcione es más barato que volver a pintar.</Polozka>
        <Polozka>Con ventanas nuevas, cuenta con que el piso necesitará más ventilación y díselo al inquilino.</Polozka>
        <Polozka>Al entregar el piso al inquilino, enséñale dónde están los rincones de riesgo y dale unas instrucciones sencillas sobre ventilación y calefacción.</Polozka>
      </Seznam>
      <H3>Qué poner en el contrato</H3>
      <Seznam>
        <Polozka>
          <strong>Cómo usar el piso.</strong> Ventilar con regularidad, caldear todas las habitaciones en
          la temporada de calefacción, no tender la ropa sin ventilar. Es una concreción del uso debido,
          no una obligación nueva.
        </Polozka>
        <Polozka>
          <strong>Cómo y dónde avisar de los defectos.</strong> Por ejemplo, por correo con foto. La
          obligación legal de comunicar el defecto rige igualmente, pero un canal pactado ayuda a
          demostrar en una disputa cuándo se habló del defecto.
        </Polozka>
        <Polozka>
          <strong>Acceso para inspecciones.</strong> Con cuánta antelación anunciarás la visita. Así
          concretáis la regla legal del «plazo razonable».
        </Polozka>
      </Seznam>
      <P>
        Pero con el contrato no trasladas al inquilino la responsabilidad por los defectos del edificio.
        Los pactos que recortan los derechos del inquilino de una vivienda no se tienen en cuenta
        (<Zakon>§ 2235, apartado 1</Zakon>). La frase «del moho responde siempre el inquilino» no te
        ayudará ante el juzgado. Qué más va en el contrato lo encontrarás en el artículo sobre
        el <OdkazClanek slug="najemni-smlouva">contrato de arrendamiento</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          En Housio guardas en cada inmueble documentos y notas, así que el acta de entrega, las fotos de
          la visita y el informe del experto los tienes en un solo lugar. Las facturas por eliminar el
          moho las apuntas en los gastos del piso concreto y, al terminar el alquiler, preparas en
          Housio la liquidación de la fianza.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 de diciembre de 2026" zdroje={META.zdroje} />
    </>
  )
}
