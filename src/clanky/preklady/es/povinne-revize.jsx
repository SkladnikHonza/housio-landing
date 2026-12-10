import { Perex, Shrnuti, Obsah, H2, H3, P, Seznam, Polozka, Ramecek, Tabulka, OdkazClanek, OdkazHeslo, CasteDotazy, Upozorneni } from '@/components/clanek/Prvky'

export const META = {
  slug: 'povinne-revize',
  nadpis: 'Revisiones obligatorias en un piso alquilado en Chequia: electricidad, gas y chimenea',
  perex: 'Qué inspecciones deben hacerse, con qué frecuencia, quién las paga y qué pasa si falta el papel y se produce un daño. Con los intervalos y con lo que conviene poner en el contrato.',
  tema: 'provoz',
  datum: '2026-10-05',
  upraveno: '2026-12-09',
  minut: 8,
  sekce: [
    { id: 'co', nadpis: 'Qué se revisa realmente en un piso' },
    { id: 'lhuty', nadpis: 'Los intervalos que debes conocer' },
    { id: 'kdo', nadpis: 'Quién organiza la revisión y quién la paga' },
    { id: 'smlouva', nadpis: 'Qué poner en el contrato sobre las revisiones' },
    { id: 'skoda', nadpis: 'Qué pasa si falta el papel y se produce un daño' },
    { id: 'evidence', nadpis: 'Cómo controlarlo para que nada caduque' },
  ],
  faq: [
    {
      otazka: '¿Un piso alquilado tiene que tener revisión de la instalación eléctrica?',
      odpoved: 'La revisión periódica de la instalación eléctrica en los pisos se hace por regla general una vez cada cinco años. La responsabilidad es del propietario; en las instalaciones comunes del edificio la organiza la comunidad de propietarios, y en las del interior del piso, el propietario de la vivienda.',
    },
    {
      otazka: '¿Con qué frecuencia se revisa el gas?',
      odpoved: 'En la instalación receptora de gas y los aparatos de gas se hace una inspección una vez al año y una revisión de funcionamiento cada tres años. Esto se aplica también al piso que alquilas.',
    },
    {
      otazka: '¿Puede pagar la revisión el inquilino?',
      odpoved: 'El coste de revisar instalaciones que forman parte del piso lo asume por regla general el propietario: no es una reparación menor ni mantenimiento ordinario. Pactar en el contrato que ese coste pase al inquilino solo es posible dentro de los límites legales, y en las revisiones suele ser discutible.',
    },
    {
      otazka: '¿Y si el inquilino no me deja entrar en el piso para la revisión?',
      odpoved: 'El inquilino debe permitir la inspección del piso y el acceso a las instalaciones si el arrendador se lo avisa con antelación razonable. Negarse repetidamente es un incumplimiento de las obligaciones del inquilino.',
    },
    {
      otazka: '¿Cuánto tiempo guardar los informes de revisión?',
      odpoved: 'Como mínimo hasta la siguiente revisión, pero en la práctica más: ante un daño se piden incluso de varios años atrás. Un archivo digital no cuesta nada y el papel se pierde.',
    },
  ],
  zdroje: ['Decretos del Gobierno n.º 190/2022 Col. y n.º 191/2022 Col.', 'Decreto del Gobierno n.º 34/2016 Col.'],
}

export default function PovinneRevize() {
  return (
    <>
      <Perex>
        Las revisiones (revize) son una obligación silenciosa. A nadie le interesan hasta que pasa algo,
        y en el momento en que se quema un enchufe o hay una fuga de gas, el informe de revisión es el
        primer papel que quieren ver la aseguradora y los bomberos. Esta guía explica qué se revisa, con
        qué frecuencia y quién lo paga.
      </Perex>

      <Shrnuti>
        <li>Instalación eléctrica, por regla general una vez cada cinco años; gas, inspección anual y revisión cada tres años.</li>
        <li>La responsabilidad es del propietario, aunque las instalaciones las use el inquilino.</li>
        <li>El inquilino debe permitir el acceso si se lo avisas con antelación razonable.</li>
        <li>Sin informe de revisión, tras un daño es difícil demostrar que la instalación estaba en orden.</li>
      </Shrnuti>

      <Obsah sekce={META.sekce} />

      <H2 id="co">Qué se revisa realmente en un piso</H2>
      <P>
        El concepto de <OdkazHeslo slug="revize">revisión</OdkazHeslo> abarca varias inspecciones
        distintas, cada una con su normativa y sus plazos. En un piso normal se trata sobre todo de esto:
      </P>
      <Seznam>
        <Polozka><strong>Instalación eléctrica</strong>: cableado del piso, enchufes, interruptores automáticos y, en su caso, la cocina eléctrica o el termo.</Polozka>
        <Polozka><strong>Instalación de gas</strong>: la instalación receptora de gas y los aparatos: caldera, calentador, cocina de gas.</Polozka>
        <Polozka><strong>Conducto de humos</strong>: la chimenea o el conducto de evacuación de cada aparato que expulsa gases de combustión.</Polozka>
        <Polozka><strong>Pararrayos</strong> y <strong>ascensor</strong>: estos ya son cosa del edificio, es decir, de la comunidad de propietarios.</Polozka>
      </Seznam>
      <P>
        La frontera entre «piso» y «edificio» es lo que más confusión crea en la práctica. Las
        instalaciones y equipos comunes del edificio los controla la <OdkazHeslo slug="svj">comunidad de propietarios</OdkazHeslo> (SVJ);
        lo que está dentro del piso es cosa del propietario de la vivienda, es decir, tuya.
      </P>

      <H2 id="lhuty">Los intervalos que debes conocer</H2>
      <Tabulka
        hlavicka={['Instalación', 'Con qué frecuencia', 'Quién suele encargarse']}
        radky={[
          ['Instalación eléctrica del piso', 'revisión una vez cada 5 años', 'el propietario de la vivienda'],
          ['Aparatos e instalación de gas', 'inspección 1 vez al año, revisión 1 vez cada 3 años', 'el propietario de la vivienda'],
          ['Conducto de humos', 'inspección por regla general 1 vez al año', 'el propietario de la vivienda'],
          ['Pararrayos', 'según el tipo de edificio, normalmente de 2 a 4 años', 'la comunidad de propietarios'],
          ['Ascensor', 'periódicamente según la norma', 'la comunidad de propietarios'],
        ]}
      />
      <Ramecek druh="pozor">
        <p>
          Los plazos varían según el tipo de instalación, el combustible y la antigüedad del edificio, y la
          normativa ha cambiado en los últimos años. Las cifras de la tabla son las habituales para un
          piso normal; para una instalación concreta, la autoridad es el técnico revisor y la norma que le
          aplica, no esta tabla.
        </p>
      </Ramecek>

      <H2 id="kdo">Quién organiza la revisión y quién la paga</H2>
      <P>
        La responsabilidad por el estado de las instalaciones es del propietario, aunque las use a diario
        otra persona. El inquilino tiene la obligación de comunicar una avería y permitir que se repare;
        no tiene la obligación de buscar un técnico revisor.
      </P>
      <P>
        El coste de la revisión no es una reparación menor ni mantenimiento ordinario, que sí paga el
        inquilino según el Decreto del Gobierno n.º 308/2015 Col. (desde el 1 de enero de 2026, con
        límites de 1500 CZK por reparación y 150 CZK por m² al año). La revisión va más allá, así que la
        paga el propietario. La excepción suele ser una instalación que el propio inquilino ha llevado al piso.
      </P>
      <Ramecek druh="priklad">
        <p>
          La caldera de gas del piso es tuya: la inspección anual y la revisión trienal las pagas tú. El
          inquilino ha traído su propia barbacoa de gas para el balcón: esa es cosa suya y tu
          responsabilidad no llega hasta ella.
        </p>
      </Ramecek>

      <H2 id="smlouva">Qué poner en el contrato sobre las revisiones</H2>
      <P>
        No hace falta un párrafo de media página. Bastan tres frases que eviten discusiones:
      </P>
      <Ramecek druh="vzor">
        <p>
          «El arrendador se encarga, a su costa, de las revisiones e inspecciones periódicas de las
          instalaciones técnicas que forman parte del piso. El inquilino se compromete a permitir el
          acceso al piso para realizar una revisión, inspección o lectura, siempre que se le comunique con
          al menos cinco días de antelación. El inquilino está obligado a comunicar al arrendador, sin
          demora injustificada, cualquier avería en las instalaciones técnicas del piso.»
        </p>
      </Ramecek>
      <P>
        El acceso al piso es justo lo que más a menudo hace fracasar una revisión. La ley obliga al
        inquilino a permitir la inspección y el acceso a las instalaciones si se lo avisas con antelación
        razonable, pero un plazo concreto en el contrato te ahorra discutir qué es razonable.
      </P>

      <H2 id="skoda">Qué pasa si falta el papel y se produce un daño</H2>
      <Seznam>
        <Polozka>
          <strong>La aseguradora</strong> puede reducir o denegar la indemnización si se demuestra que el
          daño está relacionado con una obligación desatendida. Querrá ver el informe de revisión.
        </Polozka>
        <Polozka>
          <strong>La responsabilidad por daños</strong> a la salud o a bienes de terceros recae en el
          propietario de la instalación. En caso de incendio o intoxicación por monóxido de carbono, puede
          salir muy caro.
        </Polozka>
        <Polozka>
          <strong>Probar algo</strong> sin informe de revisión es casi imposible. Una revisión vigente, en
          cambio, demuestra que cumpliste tu obligación.
        </Polozka>
      </Seznam>
      <P>
        Además, el seguro de un piso alquilado tiene sus propios escollos; hablo de ellos
        en la entrada <OdkazHeslo slug="pojisteni-nemovitosti">seguro del inmueble alquilado</OdkazHeslo>.
      </P>

      <H2 id="evidence">Cómo controlarlo para que nada caduque</H2>
      <P>
        Las revisiones tienen una propiedad desagradable: solo te las recuerda el hecho de que ya han
        caducado. Con un piso aún se puede llevar de memoria; con cinco, ya no.
      </P>
      <Seznam cislovany>
        <Polozka>Para cada instalación, anota la fecha de la última revisión y el intervalo.</Polozka>
        <Polozka>Calcula la fecha de la siguiente y ponte un recordatorio al menos dos meses antes: los técnicos suelen tener la agenda llena.</Polozka>
        <Polozka>Guarda el informe de revisión en formato digital junto al inmueble concreto, no en el correo.</Polozka>
        <Polozka>Al cambiar de inquilino, comprueba si alguna revisión caducará durante el nuevo arrendamiento.</Polozka>
      </Seznam>

      <Ramecek druh="housio">
        <p>
          Housio tiene en cada inmueble una pestaña de Revisiones: tipo, fecha de realización, validez
          hasta e intervalo. Lo que se acerca al vencimiento te lo avisa con antelación y lo que ya ha
          caducado se marca en rojo. El informe de revisión lo subes al mismo sitio, así que ante un daño
          no tienes que buscarlo en correos antiguos.
        </p>
      </Ramecek>

      <CasteDotazy dotazy={META.faq} />
      <Upozorneni aktualizovano="9 de diciembre de 2026" zdroje={META.zdroje} />
    </>
  )
}
