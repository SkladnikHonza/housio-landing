import { Perex, Shrnuti, Obsah, H2, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'prehled-v-pronajmech',
  nadpis: 'Cómo no perder el control de tus alquileres cuando tienes cada vez más pisos',
  perex: 'Con un piso basta la memoria; con tres, ya no. Qué hay que tener bajo control, dónde se pierde el control con más frecuencia, qué sistema mínimo funciona incluso en Excel y cuándo Excel deja de bastar.',
  tema: 'provoz',
  datum: '2026-10-08',
  minut: 9,
  sekce: [
    { id: 'co-hlidat', nadpis: 'Cuatro cosas que tienes que tener bajo control' },
    { id: 'kde-se-ztrati', nadpis: 'Dónde se pierde el control con más frecuencia' },
    { id: 'minimum', nadpis: 'Un sistema mínimo que funciona incluso en Excel' },
    { id: 'kdy-nestaci', nadpis: 'Cuándo Excel deja de bastar' },
    { id: 'housio', nadpis: 'Cómo lo resuelve Housio' },
    { id: 'nedela', nadpis: 'Lo que Housio no hace' },
  ],
  faq: [
    {
      otazka: '¿A partir de cuántos pisos compensa una aplicación?',
      odpoved: 'El punto de inflexión suele estar entre el tercer y el quinto piso: ahí la memoria deja de bastar y empiezan los errores con los plazos. Con un piso, una aplicación es más comodidad que necesidad; con diez, Excel es un riesgo. Pero también influye si alquilas tú solo o con alguien más.',
    },
    {
      otazka: '¿Qué es lo que más se olvida?',
      odpoved: 'El fin de un contrato de alquiler de duración determinada y la vigencia de la revisión del gas. Ambos tienen consecuencias de entre tres meses y un año, y ambos se notan cuando ya es tarde. Lo segundo más habitual es el plazo para entregar la liquidación de servicios (vyúčtování služeb): si se incumple, nace el derecho a una penalización de cincuenta coronas por cada día.',
    },
    {
      otazka: '¿Basta con llevar el registro en Excel?',
      odpoved: 'Con uno o dos pisos, sí, si tienes un único archivo y una única carpeta para los justificantes. El problema llega con más pisos, con más años y, sobre todo, cuando trabaja con ello más de una persona: ahí empiezan las versiones y nadie sabe qué archivo es el válido.',
    },
    {
      otazka: '¿Housio es gratis?',
      odpoved: 'Un inmueble con un inquilino es gratis sin límite de tiempo y sin tarjeta, incluidos contratos, seguros y gastos. Para más inmuebles hay planes de pago: Basic cubre hasta 15 inmuebles y Pro hasta 25. Los precios actuales están en la web.',
    },
    {
      otazka: '¿Puedo sacar mis datos de Housio si me voy?',
      odpoved: 'Sí, puedes exportar a Excel toda la cartera o un inmueble concreto: pagos, gastos, contratos, inquilinos, seguros y revisiones, cada uno en su propia hoja. Sin ningún plazo de preaviso para los datos.',
    },
  ],
  zdroje: ['Experiencia propia con el funcionamiento de Housio y con el alquiler; los plazos legales del texto remiten a los artículos correspondientes de la guía.'],
}

export default function PrehledVPronajmech() {
  return (
    <>
      <Perex>
        Alquilar un piso es un pasatiempo. Tres pisos son un trabajo a tiempo parcial y diez, una
        pequeña empresa. Nadie anuncia el paso de una fase a otra: lo notas cuando se te escapa algo.
      </Perex>

      <Shrnuti>
        <li>Hay que vigilar plazos, dinero, justificantes y el estado del piso.</li>
        <li>Lo que más caro sale son los plazos olvidados, no las rentas impagadas.</li>
        <li>Un sistema mínimo lo puedes montar incluso en Excel, pero tiene que ser uno solo.</li>
        <li>Excel falla con más años, más pisos y más personas.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co-hlidat">Cuatro cosas que tienes que tener bajo control</H2>
      <P>
        Lo lleves donde lo lleves, siempre se trata de lo mismo. Cuando falta uno de los cuatro pilares,
        se nota siempre en el peor momento.
      </P>
      <Tabulka
        hlavicka={['Qué', 'En concreto', 'Qué pasa si no lo vigilas']}
        radky={[
          ['Plazos', 'fin del contrato, revisiones, seguro, liquidación', 'plazos vencidos, penalizaciones, alquiler prorrogado'],
          ['Dinero', 'lo exigido, lo que llegó, gastos con justificantes', 'no sabes si el piso es rentable y pagas impuestos de más'],
          ['Justificantes', 'contrato, acta, facturas, informes de revisión', 'en una disputa o una inspección te quedas con las manos vacías'],
          ['Estado del piso', 'fotos en la entrega, lecturas de contadores', 'no puedes distinguir el desgaste de un daño'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          La partida más cara de esta tabla no es el dinero, sino los plazos. Una renta impagada se puede
          reclamar; un plazo de preaviso perdido en un contrato de duración determinada significa que el
          alquiler sigue corriendo y tú esperas meses más.
        </p>
      </Ramecek>

      <H2 id="kde-se-ztrati">Dónde se pierde el control con más frecuencia</H2>
      <Seznam>
        <Polozka>
          <strong>En la cabeza.</strong> Con un piso funciona de maravilla. El error llega en cuanto se
          suma el segundo, porque el cerebro recuerda <em>una</em> fecha de fin de contrato, no dos.
        </Polozka>
        <Polozka>
          <strong>En el correo.</strong> El contrato está adjunto en algún correo de 2023, el acta de
          entrega la mandó el inquilino por WhatsApp y la factura de la reparación está entre las fotos.
          Nada de eso aparece cuando lo necesitas en una hora.
        </Polozka>
        <Polozka>
          <strong>En las versiones de Excel.</strong> El clásico <em>pisos_2026_final_corregido_v3.xlsx</em>.
          Mientras trabajas tú solo y en un ordenador, funciona. En cuanto se suma tu pareja o tu
          contable, nadie sabe qué archivo es el válido.
        </Polozka>
        <Polozka>
          <strong>Entre años.</strong> La tabla de este año la tienes, la del año pasado está en algún
          sitio, la de hace dos años no la encuentras. Y justo al vender un piso o en una inspección de
          Hacienda (finanční úřad) necesitas años atrás.
        </Polozka>
      </Seznam>

      <H2 id="minimum">Un sistema mínimo que funciona incluso en Excel</H2>
      <P>
        Antes de pensar en la herramienta, aclara el sistema. Este funciona y se puede montar en una
        hora con cualquier cosa:
      </P>
      <Seznam cislovany>
        <Polozka>
          <strong>Un solo sitio, no cinco.</strong> Un archivo y una carpeta para los justificantes,
          dividida por inmuebles. No por años, no por tipos: por pisos. Las preguntas que te llegan
          son siempre sobre un piso concreto.
        </Polozka>
        <Polozka>
          <strong>Renta y anticipos por separado.</strong> No una sola cantidad. Los anticipos por
          servicios (zálohy na služby) no son ingreso tuyo: solo los cobras y a final de año haces su
          <OdkazClanek slug="vyuctovani-sluzeb"> liquidación</OdkazClanek>. Mezclados, no se pueden
          liquidar ni tributar correctamente.
        </Polozka>
        <Polozka>
          <strong>Un justificante para cada gasto.</strong> Foto de la factura al momento, no por la
          noche. Sin justificante no puedes deducir el gasto ni defenderlo en una inspección.
        </Polozka>
        <Polozka>
          <strong>Una lista de plazos con fechas, no con sensaciones.</strong> El fin de cada contrato,
          la vigencia de cada <OdkazClanek slug="povinne-revize">revisión</OdkazClanek> y de cada seguro.
          Y pon el recordatorio con tres meses de antelación: el preaviso es de tres meses y un aviso
          más corto no sirve de nada.
        </Polozka>
        <Polozka>
          <strong>Fotos en cada entrega.</strong> Al entrar y al devolver el piso, con las lecturas de
          los contadores. Es el seguro más barato que tienes en el alquiler y decide en una disputa
          sobre la <OdkazClanek slug="jistota-kauce">fianza</OdkazClanek>.
        </Polozka>
      </Seznam>
      <P>
        Si tienes esto, vas por delante de la mayoría de los arrendadores, lo lleves con lo que lo lleves.
      </P>

      <H2 id="kdy-nestaci">Cuándo Excel deja de bastar</H2>
      <P>
        Excel es un buen comienzo, y te mentiría quien dijera lo contrario. Deja de bastar en momentos
        concretos, no «en general»:
      </P>
      <Tabulka
        hlavicka={['Situación', 'Por qué Excel no da abasto']}
        radky={[
          ['Más de cinco pisos', 'la tabla deja de ser clara y se tarda más en buscar que en anotar'],
          ['Trabaja más de una persona', 'versiones de archivos; nadie sabe cuál es el válido'],
          ['Quieres los justificantes junto a los registros', 'Excel no guarda archivos, se quedan en una carpeta aparte'],
          ['Necesitas vigilar plazos', 'la tabla no te recuerda nada por sí sola'],
          ['Quieres emitir un recibo o una factura', 'se escribe a mano y en cada uno se puede cometer un error'],
          ['Años anteriores', 'o tienes diez archivos o uno caótico'],
        ]}
      />
      <P>
        Si no te ves en ninguna fila, quédate con Excel. En serio. Cambiar de herramienta sin motivo
        solo es trabajo extra.
      </P>

      <H2 id="housio">Cómo lo resuelve Housio</H2>
      <P>
        Housio es la aplicación que estamos construyendo en torno a este problema: esto es lo que cubre
        de esos cuatro pilares y cómo.
      </P>
      <Seznam>
        <Polozka>
          <strong>Todo junto al piso, no por tipo de registro.</strong> Cada inmueble tiene una ficha
          con pestañas: inquilinos, contratos, pagos, gastos, energía, seguros, revisiones, documentos.
          A la pregunta «cuánto me costó el año pasado el piso de Michálkovice» se responde desde un
          solo sitio.
        </Polozka>
        <Polozka>
          <strong>Los plazos se ven solos.</strong> Los contratos que vencen y las revisiones caducadas
          o próximas destacan en el resumen sin que tengas que hacer clic.
        </Polozka>
        <Polozka>
          <strong>Renta y anticipos por separado desde el principio.</strong> Lo exigido sale del contrato
          y frente a ello se anota lo que realmente llegó. La diferencia se ve a primera vista.
        </Polozka>
        <Polozka>
          <strong>Los documentos se imprimen a partir de los datos que ya tienes.</strong> Recibo de pago
          de la renta, factura, liquidación anual de servicios, justificante de recepción
          y de devolución de la <OdkazClanek slug="jistota-kauce">fianza</OdkazClanek> con el desglose de
          descuentos e intereses. No se reescribe nada, así que el documento no puede decir algo distinto
          de lo registrado.
        </Polozka>
        <Polozka>
          <strong>Exportación a Excel en cualquier momento.</strong> Toda la cartera o un solo inmueble,
          por hojas. Para tu contable, para un copropietario o simplemente porque quieres tener tus datos.
        </Polozka>
        <Polozka>
          <strong>Acceso para el propietario y para el equipo.</strong> El dueño del piso que te lo ha
          confiado puede ver por sí mismo la ocupación y el resultado, sin ver tus otros pisos.
        </Polozka>
      </Seznam>
      <Ramecek druh="priklad">
        <p>
          El escenario más habitual por el que la gente se abre una cuenta en Housio no es «quiero una
          aplicación moderna». Es este: en marzo están con la declaración de la renta, tienen los ingresos
          en el banco, los gastos en tres carpetas y parte de las facturas en fotos del móvil, y se
          prometen que el año que viene no será así.
        </p>
      </Ramecek>

      <H2 id="nedela">Lo que Housio no hace</H2>
      <P>
        Esta es la parte que la mayoría de los textos de producto se saltan, y sin embargo decide si la
        herramienta tiene sentido para ti.
      </P>
      <Seznam>
        <Polozka>
          <strong>No concilia los pagos del banco.</strong> No tenemos conexión con el banco; los pagos se
          anotan. Mientras no la tengamos de verdad, no la prometeremos.
        </Polozka>
        <Polozka>
          <strong>No ofrece modelos de contrato.</strong> Un modelo que no ha revisado un abogado es, ante
          un tribunal, más un riesgo que una ayuda. Housio registra los contratos y trabaja con sus cifras;
          no sustituye a un abogado.
        </Polozka>
        <Polozka>
          <strong>No gestiona reservas.</strong> En el alquiler de corta duración registra las estancias y
          puede importar la ocupación del calendario de Airbnb o Booking.com, pero no es un sistema de reservas.
        </Polozka>
        <Polozka>
          <strong>No toma decisiones por ti.</strong> Si una obra es una
          <OdkazHeslo slug="technicke-zhodnoceni"> mejora técnica</OdkazHeslo> (technické zhodnocení), si
          rescindir el contrato y qué tipo de interés aplicar a la fianza: eso queda en tus manos y en las
          de tu asesor. Housio te da la base.
        </Polozka>
        <Polozka>
          <strong>No es un programa de contabilidad.</strong> No trabaja con el IVA ni lleva contabilidad
          por partida doble. Si alquilas locales no residenciales como sujeto pasivo del IVA, necesitas
          otra cosa.
        </Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          En Housio, un inmueble es gratis para siempre y sin tarjeta: suficiente para comprobar si te
          encaja antes de pasar ahí toda tu cartera. Y si no, lo exportas todo a Excel y te vas.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="8 de octubre de 2026" zdroje={META.zdroje} />
    </>
  )
}
