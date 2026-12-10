import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazKalkulacka, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'spolecny-najem',
  nadpis: 'Arrendamiento conjunto en Chequia: varios inquilinos en el contrato y uno se va',
  perex: 'Tres estudiantes en un mismo contrato parecen una garantía: pagan unos por otros. Hasta que uno se va y los otros dos dicen que no piensan pagar por él. Qué dice de verdad la ley y cómo prevenirlo.',
  tema: 'kdo-bydli',
  datum: '2026-10-07',
  minut: 8,
  sekce: [
    { id: 'co-to-je', nadpis: 'Qué significa el arrendamiento conjunto' },
    { id: 'dluh', nadpis: 'Quién te debe cuando uno no paga' },
    { id: 'odchod', nadpis: 'Uno de los inquilinos se quiere ir' },
    { id: 'vypoved', nadpis: 'El preaviso en el arrendamiento conjunto' },
    { id: 'manzele', nadpis: 'Los cónyuges son un caso especial' },
    { id: 'smlouva', nadpis: 'Qué pactar de antemano' },
  ],
  faq: [
    {
      otazka: '¿Puedo reclamar toda la renta a uno solo de los coarrendatarios?',
      odpoved: 'Solo si pactasteis en el contrato una obligación solidaria. La ley dice que los coarrendatarios tienen los mismos derechos y obligaciones y que se aplican por analogía las disposiciones sobre la sociedad civil; de ahí se deduce más bien una obligación dividida. Sin un pacto expreso, a cada inquilino le reclamas su parte, no el total.',
    },
    {
      otazka: '¿Cómo sale del contrato uno de los coarrendatarios?',
      odpoved: 'Por acuerdo de todas las partes, es decir, con una adenda que firmáis tú y todos los inquilinos. No puede salir del arrendamiento conjunto por su cuenta: el arrendamiento es uno y se aplica a todos. Un preaviso unilateral termina el arrendamiento entero, no solo una parte.',
    },
    {
      otazka: '¿Puede un nuevo compañero de piso adherirse al contrato?',
      odpoved: 'Sí. La ley lo prevé expresamente: también se convierte en coarrendatario quien se adhiere al contrato con el consentimiento de las partes. En la práctica significa una adenda firmada por ti y por todos los inquilinos actuales.',
    },
    {
      otazka: '¿A quién devuelvo la fianza si los inquilinos se van de uno en uno?',
      odpoved: 'La fianza la recibiste una vez y la devuelves una vez, al final del arrendamiento. A quién exactamente, pactadlo ya en el contrato; si no, al final tendrás que resolver una disputa entre personas con las que no tienes nada que ver. Lo más sencillo es fijar una única cuenta para la devolución.',
    },
    {
      otazka: '¿Tengo que dar el preaviso a todos los coarrendatarios?',
      odpoved: 'Sí. El arrendamiento es uno, así que el preaviso debe notificarse a cada uno de ellos. Si a uno no se le notifica, el preaviso no es válido, y el plazo de tres meses solo vuelve a contar tras la notificación correcta a todos.',
    },
    {
      otazka: '¿Es más ventajoso el arrendamiento conjunto que un inquilino con subarrendatarios?',
      odpoved: 'Para ti, normalmente sí: tienes una relación contractual con cada persona que vive en el piso, y cada una responde de lo que usa. Con un único inquilino con subarrendatarios solo tienes relación con él y todo lo resuelves a través de él.',
    },
  ],
  zdroje: ['§ 2270 y § 2271 del Código Civil', '§ 745 y § 2272 del Código Civil'],
}

export default function SpolecnyNajem() {
  return (
    <>
      <Perex>
        El arrendamiento conjunto (společný nájem) parece un seguro: si uno no paga, lo pagan los demás.
        Pero eso no se desprende por sí solo de la ley. Tienes que pactarlo, y la mayoría de los
        contratos no lo hacen.
      </Perex>

      <Shrnuti>
        <li>El arrendamiento conjunto surge cuando firman el contrato varias personas.</li>
        <li>La obligación solidaria no se deriva de la ley: debe figurar en el contrato.</li>
        <li>Un inquilino solo puede irse mediante acuerdo, no por su cuenta.</li>
        <li>El preaviso debe recibirlo cada uno de ellos; si no, no es válido.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-to-je">Qué significa el arrendamiento conjunto</H2>
      <P>
        Según el <Zakon>§ 2270</Zakon>, son coarrendatarios (společní nájemci) todos los que firman el
        contrato de arrendamiento con el casero. Lo mismo vale para quien más tarde se adhiere al
        contrato con el consentimiento de las partes. El <Zakon>§ 2271</Zakon> añade que los
        coarrendatarios tienen los mismos derechos y obligaciones y que se aplican por analogía las
        disposiciones sobre la sociedad civil.
      </P>
      <P>
        Lo importante es lo que de ahí <strong>no</strong> se desprende: que cada uno te deba la renta
        entera. De la aplicación por analogía de las reglas de la sociedad civil se deduce más bien que
        participan a partes iguales. Así que si tres estudiantes pagan 21.000 CZK y uno deja de enviar
        sus 7.000 CZK, sin más no tienes derecho a exigir a los otros dos que paguen la diferencia.
      </P>
      <Ramecek druh="pozor">
        <p>
          Este es el error más común en los pisos de estudiantes. El casero cree que tiene tres
          deudores por el importe total y en realidad tiene tres deudores por un tercio cada uno.
          Se corrige con una sola frase en el contrato: mira el último capítulo.
        </p>
      </Ramecek>

      <H2 id="dluh">Quién te debe cuando uno no paga</H2>
      <Tabulka
        hlavicka={['', 'Sin pacto en el contrato', 'Con obligación solidaria']}
        radky={[
          ['A quién reclamas', 'a cada uno su parte', 'a cualquiera, la deuda completa'],
          ['Si uno desaparece', 'su parte se la reclamas a él', 'pagan los demás, tú no te ocupas de quién'],
          ['Liquidación entre los inquilinos', 'no te afecta', 'no te afecta'],
          ['Fianza', 'cubre la deuda de todos en conjunto', 'cubre la deuda de todos en conjunto'],
        ]}
      />
      <P>
        La diferencia práctica es enorme y se nota justo cuando uno de los inquilinos deja de estar
        localizable. El procedimiento ante una deuda lo describe el
        artículo <OdkazClanek slug="neplatici-najemnik">sobre el inquilino moroso</OdkazClanek>;
        en un arrendamiento conjunto, comprueba dos veces a quién envías exactamente el requerimiento.
      </P>

      <H2 id="odchod">Uno de los inquilinos se quiere ir</H2>
      <P>
        Esto le pasa a casi todo piso compartido. Y la ley no tiene respuesta: el arrendamiento es uno
        y no se puede «dar de baja» de él.
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Acuerdo de todas las partes.</strong> La única vía limpia. Una adenda en la que el
          inquilino que se va sale del contrato y los demás siguen en el arrendamiento, firmada por ti y
          por todos. Qué debe contener la adenda lo analiza el <OdkazClanek slug="dodatek-ke-smlouve">artículo sobre las adendas</OdkazClanek>.
        </Polozka>
        <Polozka>
          <strong>Adhesión de un sustituto.</strong> El nuevo compañero de piso se convierte en
          coarrendatario si todos están de acuerdo. Es la misma adenda, solo con una firma más. Ojo:
          al nuevo inquilino tienes que <OdkazClanek slug="provereni-najemnika">verificarlo</OdkazClanek> igual
          que al primero; no es una formalidad.
        </Polozka>
        <Polozka>
          <strong>No firmas nada.</strong> Entonces el inquilino que se va sigue siendo inquilino a
          todos los efectos: sigue obligado a pagar y sigue teniendo derecho a usar el piso. Suele ser
          incómodo para todos y normalmente acaba con el preaviso de todo el arrendamiento.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          Tres inquilinos, contrato de dos años. Al cabo de un año, uno se va de Erasmus y quiere salir
          del contrato. Lo correcto: una adenda en la que él sale, entra un cuarto, y la firman los
          cuatro más tú. Lo incorrecto: el que se va te manda un correo diciendo «desde septiembre ya no
          vivo ahí». Con eso no pasa nada: sigue siendo inquilino y siguen corriendo sus obligaciones
          del contrato.
        </p>
      </Ramecek>

      <H2 id="vypoved">El preaviso en el arrendamiento conjunto</H2>
      <P>
        El arrendamiento es uno, así que el preaviso (výpověď) afecta a todos. De ahí se derivan dos
        cosas por las que los preavisos caen en los juzgados:
      </P>
      <Seznam>
        <Polozka>
          <strong>Tienes que notificarlo a cada uno.</strong> No basta con echar un sobre en el buzón
          del piso. Cada coarrendatario debe recibir el preaviso, y tú tienes que poder demostrarlo.
          Si no se lo notificas a uno, el preaviso no produce efecto alguno.
        </Polozka>
        <Polozka>
          <strong>El requerimiento de subsanación, también a cada uno.</strong> En un preaviso por
          incumplimiento de obligaciones, el requerimiento previo por escrito es requisito. Para él
          vale lo mismo. Más detalles en el artículo <OdkazClanek slug="vypoved-z-najmu">sobre el preaviso de arrendamiento</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        El plazo de preaviso también aquí es de tres meses y corre desde el primer día del mes siguiente
        a la notificación, a la notificación al <strong>último</strong> de los inquilinos.
      </P>

      <H2 id="manzele">Los cónyuges son un caso especial</H2>
      <P>
        En el caso de los cónyuges, el arrendamiento conjunto se regula en otro lugar. Si uno de los
        cónyuges firma el contrato de arrendamiento durante el matrimonio, según el <Zakon>§ 745</Zakon> surge
        un derecho de arrendamiento conjunto para ambos, aunque en el contrato solo firme uno.
      </P>
      <P>
        Para ti significa que el otro cónyuge es inquilino aunque no lo hayas visto nunca: el preaviso y
        los requerimientos tienes que notificárselos a ambos. Los cónyuges pueden pactar otra cosa, pero
        ese pacto tienes que tenerlo documentado; si no, cuenta con que los inquilinos son dos.
      </P>

      <H2 id="smlouva">Qué pactar de antemano</H2>
      <P>
        El arrendamiento conjunto es mejor para ti que un único inquilino con subarrendatarios: tienes
        relación con cada persona que vive en el piso. Pero todo depende de tres frases en el contrato.
      </P>
      <Ramecek druh="vzor">
        <p>
          «Los arrendatarios quedan obligados de forma conjunta y solidaria; el arrendador tiene derecho
          a exigir el cumplimiento de la totalidad de la deuda a cualquiera de ellos. Cualquier cambio en
          las personas de los arrendatarios, incluida la adhesión de otro arrendatario y la salida de
          alguno de ellos, solo será posible mediante adenda por escrito firmada por todas las partes
          contratantes. A la terminación del arrendamiento, la fianza se devolverá a la cuenta n.º …,
          con independencia de quién la haya depositado.»
        </p>
      </Ramecek>
      <Seznam>
        <Polozka>
          <strong>La obligación solidaria</strong> es la más importante. Sin ella, a cada uno solo le
          reclamas su parte.
        </Polozka>
        <Polozka>
          <strong>Cambios solo mediante adenda</strong>: te da la palanca para poder verificar al nuevo
          compañero de piso antes de que se convierta en inquilino.
        </Polozka>
        <Polozka>
          <strong>Una sola cuenta para devolver la fianza.</strong> Si no, al final del arrendamiento
          tendrás que resolver una disputa que no te incumbe. Cómo se devuelve la fianza y qué se puede
          descontar de ella lo analiza el artículo <OdkazClanek slug="jistota-kauce">sobre la fianza</OdkazClanek>;
          los intereses que se le suman al final del arrendamiento los calcula la <OdkazKalkulacka slug="urok-z-kauce">calculadora
          de intereses de la fianza</OdkazKalkulacka>.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          En Housio llevas en un mismo contrato a todos los inquilinos y sus contactos, así que, al
          enviar un requerimiento o un preaviso, sabes a quién hay que notificarlo. Los pagos y la fianza
          quedan vinculados al contrato, no a una sola persona, y cuando cambia el grupo de compañeros
          de piso, el historial sigue siendo localizable.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="7 de octubre de 2026" zdroje={META.zdroje} />
    </>
  )
}
