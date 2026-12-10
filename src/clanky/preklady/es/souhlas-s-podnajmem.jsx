import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'souhlas-s-podnajmem',
  nadpis: 'Consentimiento al subarriendo en Chequia: si callas un mes, has aceptado',
  perex: 'El inquilino te pidió por escrito permiso para subarrendar y lo dejaste para más tarde. Al cabo de un mes el consentimiento se considera dado, aunque no hayas firmado nada. Cómo funciona el plazo, cuándo no corre y qué escribir si quieres dar tu consentimiento, pero con condiciones.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 7,
  sekce: [
    { id: 'lhuta', nadpis: 'Un mes de silencio equivale a consentimiento' },
    { id: 'kdy-nebezi', nadpis: 'Cuándo no corre el plazo' },
    { id: 'odmitnout', nadpis: 'Cómo denegar el consentimiento' },
    { id: 'podminky', nadpis: 'Consentimiento con condiciones' },
    { id: 'co-dal', nadpis: 'Qué vigilar en un subarriendo' },
  ],
  faq: [
    {
      otazka: '¿De verdad se considera dado el consentimiento si no respondo a la solicitud?',
      odpoved: 'Sí. Según el § 2275, apartado 2, del Código Civil, el consentimiento se considera dado si el arrendador no se pronuncia sobre la solicitud escrita en el plazo de un mes. La excepción es cuando en el contrato de arrendamiento se pactó la prohibición del subarriendo.',
    },
    {
      otazka: '¿La solicitud de consentimiento tiene que ser por escrito?',
      odpoved: 'Sí, la ley exige la forma escrita tanto para la solicitud como para el consentimiento. Una solicitud verbal, por tanto, no activa el plazo de un mes; pero confiar en ello es arriesgado, porque el correo electrónico suele considerarse forma escrita.',
    },
    {
      otazka: '¿Puedo prohibir del todo el subarriendo en el contrato?',
      odpoved: 'La prohibición del subarriendo se puede pactar y tiene el efecto de desactivar la regla del consentimiento tácito. Pero no se aplica al subarriendo de parte del piso en el que el propio inquilino vive de forma permanente: ese derecho se lo da la ley directamente.',
    },
    {
      otazka: '¿Desde cuándo se cuenta el mes?',
      odpoved: 'Desde la recepción de la solicitud, no desde su envío. Si el inquilino te manda la solicitud por correo electrónico, el plazo corre desde que entró en tu esfera, es decir, en la práctica desde que llegó al buzón, no desde que la leíste.',
    },
    {
      otazka: '¿Y si doy mi consentimiento y el subarrendatario destroza el piso?',
      odpoved: 'Te responde el inquilino, no el subarrendatario. Con el subarrendatario no tienes relación contractual, así que el daño lo tratas con el inquilino y puedes cobrarlo de la fianza. Esto es así tanto si diste el consentimiento como si no.',
    },
  ],
  zdroje: ['§ 2274 a § 2278 del Código Civil'],
}

export default function SouhlasSPodnajmem() {
  return (
    <>
      <Perex>
        La mayoría de los caseros no sabe que tiene que responder a una solicitud de subarriendo
        (podnájem). La ley responde por ellos, y responde que sí.
      </Perex>

      <Shrnuti>
        <li>Tanto la solicitud como el consentimiento deben constar por escrito.</li>
        <li>Si no respondes en un mes, el consentimiento se considera dado.</li>
        <li>Una prohibición del subarriendo pactada en el contrato desactiva esta regla.</li>
        <li>El subarriendo de parte del piso en el que vive el inquilino no requiere consentimiento en absoluto.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="lhuta">Un mes de silencio equivale a consentimiento</H2>
      <P>
        El <Zakon>§ 2275</Zakon>, apartado 2, es breve y tiene un desenlace incómodo para el casero: la
        solicitud de consentimiento y el propio consentimiento requieren forma escrita, y si el
        arrendador no se pronuncia sobre la solicitud en el plazo de un mes, <strong>el consentimiento se considera dado</strong>.
      </P>
      <P>
        O sea, no es que tengas derecho a callar. En este caso, callar es consentir.
      </P>
      <Ramecek druh="priklad">
        <p>
          El 3 de marzo te llega un correo: «Me he mudado a Brno por trabajo y me gustaría subarrendar el
          piso a un compañero hasta el final del arrendamiento. Solicito tu consentimiento.» No respondes
          porque quieres pensarlo, y luego se te olvida.<br />
          El 4 de abril el consentimiento ya está dado. El inquilino puede subarrendar el piso y tú no
          puedes hacer nada: ya no puedes reprocharle un subarriendo sin consentimiento.
        </p>
      </Ramecek>
      <Ramecek druh="pozor">
        <p>
          El plazo corre desde la <strong>recepción</strong> de la solicitud, no desde que tú la leas. Un
          correo que llega a un buzón que miras cada dos semanas activa el plazo igualmente.
        </p>
      </Ramecek>

      <H2 id="kdy-nebezi">Cuándo no corre el plazo</H2>
      <Tabulka
        hlavicka={['Situación', '¿Corre el plazo de un mes?']}
        radky={[
          ['Solicitud de subarriendo del piso entero, sin prohibición en el contrato', 'sí: silencio = consentimiento'],
          ['En el contrato se pactó la prohibición del subarriendo', 'no: el silencio no implica consentimiento'],
          ['Subarriendo de parte del piso, el inquilino vive en él', 'no se requiere consentimiento en absoluto'],
          ['Solicitud verbal', 'la ley exige la forma escrita'],
        ]}
      />
      <P>
        La segunda fila es la razón por la que compensa tener la prohibición del subarriendo en el
        contrato, aunque sepas que probablemente darás tu consentimiento. No se trata de impedir el
        subarriendo, sino de que lo decida tu respuesta y no el calendario.
      </P>
      <P>
        La tercera fila recuerda lo que la prohibición nunca cubre: el subarriendo de parte del piso en el
        que el propio inquilino vive de forma permanente se lo permite directamente el <Zakon>§ 2274</Zakon>.
        Las diferencias entre ambas situaciones las analiza el <OdkazClanek slug="podnajem">artículo sobre el subarriendo</OdkazClanek>.
      </P>

      <H2 id="odmitnout">Cómo denegar el consentimiento</H2>
      <P>
        La ley no te obliga a motivar la negativa. Basta con pronunciarte dentro del plazo, y por escrito.
        Desde el punto de vista práctico, sin embargo, motivarla compensa: reduce la probabilidad de que
        el inquilino lo haga de todos modos.
      </P>
      <Ramecek druh="vzor">
        <p>
          «En relación con su solicitud de 3 de marzo de 2026 de consentimiento para ceder el piso en
          subarriendo, le comunico que no otorgo mi consentimiento. El contrato de arrendamiento se
          celebró en atención a su persona y no contempla la cesión del piso a un tercero. Le advierto
          de que ceder el piso en subarriendo sin el consentimiento del arrendador constituye, según el
          § 2276 del Código Civil, un incumplimiento grave de las obligaciones del inquilino.»
        </p>
      </Ramecek>
      <P>
        Envíalo de forma que puedas acreditar la entrega. Si es por correo electrónico, guarda el mensaje
        enviado; si es por carta, mándala certificada.
      </P>

      <H2 id="podminky">Consentimiento con condiciones</H2>
      <P>
        Entre el «sí» y el «no» hay una tercera opción que la gente no aprovecha: el consentimiento para
        una persona concreta y en condiciones concretas. Suele ser más sensato que negarse: un inquilino
        que se ha mudado va a usar el piso de una forma u otra.
      </P>
      <Ramecek druh="vzor">
        <p>
          «Otorgo mi consentimiento para ceder el piso en subarriendo al Sr. Jan Novák, nacido el …, hasta
          el fin del arrendamiento. El consentimiento se refiere exclusivamente a la persona indicada; el
          subarriendo a otra persona requiere un nuevo consentimiento. El inquilino sigue siendo
          responsable ante el arrendador del cumplimiento de todas las obligaciones del contrato de
          arrendamiento, incluido el pago de la renta y la indemnización de daños. El inquilino entregará
          al arrendador una copia del contrato de subarriendo en un plazo de 14 días desde su celebración.»
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>Una persona concreta.</strong> Un consentimiento genérico «al subarriendo» te quita el
          control sobre quién irá pasando por el piso.
        </Polozka>
        <Polozka>
          <strong>Limitado a la duración del arrendamiento.</strong> De todos modos, según el
          <Zakon>§ 2277</Zakon>, el subarriendo termina con el arrendamiento, pero por escrito queda más
          claro, sobre todo para el subarrendatario, que verá el contrato.
        </Polozka>
        <Polozka>
          <strong>Entrega del contrato de subarriendo.</strong> Sabrás por cuánto se vive en tu piso y
          quién está en él.
        </Polozka>
      </Seznam>

      <H2 id="co-dal">Qué vigilar en un subarriendo</H2>
      <Seznam>
        <Polozka>
          <strong>Los anticipos por servicios.</strong> Si cambia el número de personas, dejan de cuadrar.
          El agua y la basura las
          <OdkazHeslo slug="rozuctovani"> repartes</OdkazHeslo> por personas, y un saldo pendiente se
          cobra peor que un anticipo más alto.
        </Polozka>
        <Polozka>
          <strong>La fianza cubre las deudas del inquilino.</strong> El subarrendatario legalmente no te
          debe nada: le debe al inquilino. De la <OdkazClanek slug="jistota-kauce">fianza</OdkazClanek> descuentas,
          por tanto, lo que debe el inquilino, incluidos los daños causados por el subarrendatario.
        </Polozka>
        <Polozka>
          <strong>No trates al subarrendatario como si fuera el inquilino.</strong> No aceptes pagos
          directamente de él ni acuerdes con él las condiciones de uso. Podría dar la impresión de que
          entre vosotros ha surgido una relación de arrendamiento.
        </Polozka>
        <Polozka>
          <strong>El alojamiento de corta duración no es subarriendo.</strong> Es un servicio de
          alojamiento con otras obligaciones y en el contrato de arrendamiento se excluye por separado;
          consulta el <OdkazClanek slug="kratkodoby-pronajem">artículo sobre el alquiler de corta duración</OdkazClanek>.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Guarda el consentimiento al subarriendo y el contrato de subarriendo junto al contrato de
          arrendamiento en Housio. Dentro de dos años, cuando haya que aclarar quién vivía realmente en el
          piso y desde cuándo, será el único sitio donde lo encuentres.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 de octubre de 2026" zdroje={META.zdroje} />
    </>
  )
}
