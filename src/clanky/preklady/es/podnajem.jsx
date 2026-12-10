import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, Zakon, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'podnajem',
  nadpis: 'Subarriendo en Chequia: en qué se diferencia del alquiler y cuándo necesita tu permiso',
  perex: 'Cuándo puede el inquilino subarrendar el piso sin tu permiso, cuándo no, qué arriesgas con un subarriendo sin consentimiento y cómo regularlo en el contrato.',
  tema: 'kdo-bydli',
  datum: '2026-10-05',
  minut: 7,
  sekce: [
    { id: 'rozdil', nadpis: 'Arrendamiento y subarriendo no son lo mismo' },
    { id: 'souhlas', nadpis: 'Cuándo hace falta tu consentimiento' },
    { id: 'bez-souhlasu', nadpis: 'Qué hacer si el inquilino ha subarrendado sin permiso' },
    { id: 'rizika', nadpis: 'Qué cambia en la práctica con el subarriendo' },
    { id: 'smlouva', nadpis: 'Qué poner en el contrato de arrendamiento' },
  ],
  faq: [
    {
      otazka: '¿Puede el inquilino subarrendar parte del piso sin mi consentimiento?',
      odpoved: 'Sí, si él mismo vive en el piso de forma permanente. La ley se lo permite: basta con que te notifique el aumento del número de personas en el piso. El piso entero, o un piso en el que él no vive, no puede subarrendarlo sin consentimiento por escrito.',
    },
    {
      otazka: '¿Puedo prohibir del todo el subarriendo en el contrato?',
      odpoved: 'El derecho a subarrendar parte del piso en el que vive el propio inquilino se lo da la ley y no se puede excluir por contrato. Pero sí puedes pactar un número máximo razonable de personas en el piso y la obligación de notificar los cambios.',
    },
    {
      otazka: '¿Tengo relación directa con el subarrendatario?',
      odpoved: 'No. Tu contrato es con el inquilino; el subarrendatario es su parte contractual. La renta te la paga el inquilino, y de los daños en el piso responde también él, aunque los haya causado el subarrendatario.',
    },
    {
      otazka: '¿Qué pasa con el subarriendo cuando termina el arrendamiento?',
      odpoved: 'Termina automáticamente con él. El subarriendo deriva del arrendamiento y no puede sobrevivirle. A partir de ahí el subarrendatario ocupa el piso sin título jurídico.',
    },
    {
      otazka: '¿El alojamiento de corta duración a través de una plataforma es subarriendo?',
      odpoved: 'Por regla general no: es un servicio de alojamiento, no un subarriendo. Para el inquilino implica una licencia de actividad, la tasa de estancia y el registro de huéspedes, y en el contrato de arrendamiento suele estar excluido.',
    },
  ],
  zdroje: ['§ 2274 a § 2278 del Código Civil'],
}

export default function Podnajem() {
  return (
    <>
      <Perex>
        Lo desagradable del subarriendo (podnájem) para el casero es sobre todo que a menudo no se
        entera. Y eso que la ley distingue dos situaciones totalmente distintas: el inquilino que vive en
        el piso y alquila una habitación, y el inquilino que se ha mudado y sigue alquilando el piso a otra persona.
      </Perex>

      <Shrnuti>
        <li>Parte del piso en el que vive el propio inquilino puede subarrendarla incluso sin tu consentimiento.</li>
        <li>El piso entero, o uno en el que no vive, solo con tu consentimiento por escrito.</li>
        <li>El subarrendatario no tiene relación directa contigo: todo lo tratas con el inquilino.</li>
        <li>Subarrendar sin el consentimiento necesario es un incumplimiento grave de las obligaciones del inquilino.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="rozdil">Arrendamiento y subarriendo no son lo mismo</H2>
      <Tabulka
        hlavicka={['', 'Arrendamiento', 'Subarriendo']}
        radky={[
          ['Quién cede el piso', 'el propietario', 'el inquilino'],
          ['A quién se paga la renta', 'el inquilino al propietario', 'el subarrendatario al inquilino'],
          ['Relación con el propietario', 'directa', 'ninguna'],
          ['Protección legal', 'fuerte (arrendamiento de vivienda)', 'más débil, derivada del arrendamiento'],
          ['Fin', 'por resolución con preaviso o al vencer el plazo', 'automáticamente al terminar el arrendamiento'],
        ]}
      />
      <P>
        La fila más importante es la última. El subarriendo no puede sobrevivir al arrendamiento del que
        deriva. Si <OdkazClanek slug="vypoved-z-najmu">resuelves el arrendamiento</OdkazClanek>, termina
        también el subarriendo, y el subarrendatario que no sabía nada se encuentra en el piso sin título jurídico.
      </P>

      <H2 id="souhlas">Cuándo hace falta tu consentimiento</H2>
      <P>
        Según el <Zakon>§ 2274</Zakon>, el inquilino puede subarrendar <strong>parte del piso</strong> a
        un tercero incluso sin el consentimiento del arrendador, siempre que él mismo viva en el piso de
        forma permanente. Lo típico es un compañero de piso en la otra habitación.
      </P>
      <P>
        Si quiere subarrendar <strong>el piso entero</strong>, o no vive en él, necesita tu
        consentimiento, y tiene que ser por escrito. Sin él, incumple sus obligaciones.
      </P>
      <Ramecek druh="pozor">
        <p>
          Incluso al subarrendar parte del piso, el inquilino debe notificarte el aumento del número de
          personas en el piso sin demora injustificada. Esto tiene un efecto práctico en los
          <OdkazHeslo slug="zalohy-na-sluzby"> anticipos por servicios</OdkazHeslo>, porque el agua y la
          basura se reparten por personas.
        </p>
      </Ramecek>

      <H2 id="bez-souhlasu">Qué hacer si el inquilino ha subarrendado sin permiso</H2>
      <Seznam cislovany>
        <Polozka>
          <strong>Comprueba la situación.</strong> ¿Sigue viviendo el inquilino en el piso? Si es así y
          se trata de una habitación, no necesita consentimiento y solo tienes que resolver la
          notificación del número de personas.
        </Polozka>
        <Polozka>
          <strong>Envía un requerimiento por escrito</strong> para que lo corrija en un plazo razonable.
          Sin él no puedes seguir adelante y ante un tribunal no prosperarías.
        </Polozka>
        <Polozka>
          <strong>Si el inquilino no lo corrige</strong>, el subarriendo sin consentimiento es un
          incumplimiento grave de sus obligaciones, es decir, una causa de resolución con un preaviso de tres meses.
        </Polozka>
        <Polozka>
          <strong>No trates al subarrendatario como si fuera el inquilino.</strong> No aceptes pagos suyos
          ni acuerdes con él el uso del piso; podría dar la impresión de que has aprobado el subarriendo.
        </Polozka>
      </Seznam>

      <H2 id="rizika">Qué cambia en la práctica con el subarriendo</H2>
      <Seznam>
        <Polozka><strong>Más gente, más consumo.</strong> Los anticipos calculados para una persona no cuadran con tres y a final de año hay saldo pendiente.</Polozka>
        <Polozka><strong>Más desgaste.</strong> Lo que con dos personas es desgaste normal, con cinco ya suele ser un daño.</Polozka>
        <Polozka><strong>Menos control sobre quién vive en el piso.</strong> Ante una avería o una revisión no sabes con quién tratar.</Polozka>
        <Polozka><strong>La fianza cubre las deudas del inquilino, no las del subarrendatario.</strong> Este legalmente no te debe nada: le debe al inquilino.</Polozka>
      </Seznam>

      <H2 id="smlouva">Qué poner en el contrato de arrendamiento</H2>
      <P>
        Prohibir el subarriendo de parte del piso en el que vive el inquilino no se puede. Pero sí se
        puede delimitar razonablemente qué espera cada parte:
      </P>
      <Ramecek druh="vzor">
        <p>
          «El piso está destinado a vivienda de un máximo de tres personas. El inquilino está obligado a
          notificar por escrito al arrendador, sin demora injustificada, cualquier cambio en el número de
          personas que viven en el piso. La cesión del piso entero en subarriendo requiere el
          consentimiento previo y por escrito del arrendador. No se permite la prestación de servicios de
          alojamiento en el piso, incluido el alojamiento de corta duración intermediado por plataformas de internet.»
        </p>
      </Ramecek>
      <P>
        La última frase es hoy más importante que la del subarriendo. El alojamiento de corta duración es
        un <OdkazHeslo slug="ubytovaci-sluzba"> servicio de alojamiento</OdkazHeslo> (ubytovací služba), no
        un subarriendo, y sus efectos en el edificio y en los vecinos son completamente distintos; los
        analizo en el artículo sobre el <OdkazClanek slug="kratkodoby-pronajem">alquiler de corta duración</OdkazClanek>.
      </P>

      <Ramecek druh="housio">
        <p>
          En Housio llevas para cada piso el número de personas y cada inquilino, incluidas parejas e
          hijos. Cuando el número cambia, se refleja en los anticipos y en el reparto del agua, y tienes
          constancia de desde cuándo vive cuánta gente en el piso.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="5 de octubre de 2026" zdroje={META.zdroje} />
    </>
  )
}
